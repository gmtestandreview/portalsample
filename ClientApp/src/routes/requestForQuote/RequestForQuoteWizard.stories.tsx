import { http, HttpResponse } from 'msw/http';
import { expect, screen, waitFor, within } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import RequestForQuote from '.';
import { withPortalProviders } from '../../storybook/storybookHarness';
import { instrumentAndRequestSaveValidation } from './validation';

const APPLICATION_ID = 'RFQ-2024-000777';
const BASE = `/request-for-quote/${APPLICATION_ID}`;

const organisationValues = {
  abn: '12345678901',
  name: 'Calibration Services Pty Ltd',
  businessOrTradingName: 'Calibration Services',
  branchOrLocationName: 'Sydney Laboratory',
  organisationCount: 1,
  isPrincipalContact: 'Yes',
  currentContact: {
    title: 'Ms',
    firstName: 'Taylor',
    lastName: 'Nguyen',
    email: 'taylor.nguyen@example.com',
  },
  contact: {},
};

const instrumentValues = {
  hasSerialNumber: 'Yes',
  serialNumber: 'SN-100',
  manufacturer: 'Fluke',
  model: '1524',
  description: 'Reference thermometer',
  numberOfItems: 2,
  measurementCategory: 'electrical',
  instrumentOrArtefactType: 'digital-thermometer',
  preferredInstrumentOrArtefactAvailabilityDate: '2099-06-01T00:00:00Z',
  previousQuoteOrReportNumber: 'Q230123',
  testingAndCalibrationRequirements: 'Calibrate across the field range',
  measurementReportAndCertificateRequired: 'MeasurementReportOnly',
};

const summaryValues = {
  organisationAndContact: {
    ...organisationValues,
    isPrincipalContact: 'No',
    contact: {
      title: 'Other',
      titleOther: 'Dr',
      firstName: 'Sam',
      lastName: 'Lee',
      email: 'sam.lee@example.com',
      businessPhone: '02 1234 5678',
    },
  },
  instrumentAndRequest: {
    ...instrumentValues,
    preferredInstrumentOrArtefactAvailabilityDate: '2099-06-01T00:00:00Z',
  },
};

interface WizardObservations {
  organisationBodies: unknown[];
  instrumentBodies: unknown[];
  submitBodies: unknown[];
}

const state: { observed: WizardObservations } = {
  observed: { organisationBodies: [], instrumentBodies: [], submitBodies: [] },
};

const resetObservations = () => {
  state.observed = {
    organisationBodies: [],
    instrumentBodies: [],
    submitBodies: [],
  };
};

const statuses = (...values: string[]) =>
  http.get('/api/request-for-quote/:id/step-statuses', () =>
    HttpResponse.json(values.map((status) => ({ status }))),
  );

const savedBody =
  (
    sink: unknown[],
    respond: () => Response = () => new HttpResponse(null, { status: 204 }),
  ) =>
  async ({ request }: { request: Request }) => {
    sink.push(await request.json());
    return respond();
  };

const wizardHandlers = (
  organisation: Record<string, unknown> = organisationValues,
  instrument: Record<string, unknown> = instrumentValues,
) => [
  http.get('/api/request-for-quote/:id/organisation-and-contact', () =>
    HttpResponse.json(organisation),
  ),
  http.put(
    '/api/request-for-quote/:id/organisation-and-contact',
    savedBody(state.observed.organisationBodies),
  ),
  http.get('/api/request-for-quote/:id/instrument-and-request', () =>
    HttpResponse.json(instrument),
  ),
  http.put(
    '/api/request-for-quote/:id/instrument-and-request',
    savedBody(state.observed.instrumentBodies),
  ),
  http.get('/api/request-for-quote/:id/summary', () =>
    HttpResponse.json(summaryValues),
  ),
  http.put(
    '/api/request-for-quote/:id/submit',
    savedBody(state.observed.submitBodies),
  ),
];

const meta = preview.meta({
  title: 'Routes/RequestForQuote/Wizard',
  component: RequestForQuote,
  decorators: [withPortalProviders],
  beforeEach: () => {
    resetObservations();
    return resetObservations;
  },
  parameters: {
    layout: 'fullscreen',
    docs: { story: { inline: false } },
    portal: {
      authenticated: true,
      routePath: '/request-for-quote/:id/*',
      initialEntries: [`${BASE}/organisation-and-contact`],
      destinationRoutes: [
        { path: '/', element: <h1>Exit destination</h1> },
        {
          path: '/request-for-quote-success/:id',
          element: <h1>Submitted destination</h1>,
        },
        { path: '/not-found', element: <h1>Not found destination</h1> },
        { path: '/server-error', element: <h1>Server error destination</h1> },
      ],
    },
  },
});

export const OrganisationStepSavesAndMovesOn = meta.story({
  beforeEach({ msw }) {
    msw.use(statuses('NotStarted', 'NotStarted', 'NotStarted'));
    msw.use(...wizardHandlers());
  },
  play: async ({ canvas, userEvent }) => {
    await expect(
      await canvas.findByText('Calibration Services Pty Ltd'),
    ).toBeVisible();
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Save and next' }),
    );

    await expect(
      await canvas.findByRole('heading', {
        name: 'Instrument/artefact details',
      }),
    ).toBeVisible();
    await expect(state.observed.organisationBodies).toHaveLength(1);
    await expect(state.observed.organisationBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: true,
      formStep: organisationValues,
    });
  },
});

export const OrganisationStepSaveAndExitSavesDraft = meta.story({
  beforeEach({ msw }) {
    msw.use(statuses('NotStarted', 'NotStarted', 'NotStarted'));
    msw.use(...wizardHandlers());
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText('Calibration Services Pty Ltd');
    await userEvent.click(
      await canvas.findByRole('button', {
        name: 'Save and exit',
        hidden: true,
      }),
    );

    await expect(
      await canvas.findByRole('heading', { name: 'Exit destination' }),
    ).toBeVisible();
    await expect(state.observed.organisationBodies).toHaveLength(1);
    await expect(state.observed.organisationBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: false,
      formStep: organisationValues,
    });
  },
});

export const DifferentContactRequiresContactDetails = meta.story({
  beforeEach({ msw }) {
    msw.use(statuses('NotStarted', 'NotStarted', 'NotStarted'));
    msw.use(
      ...wizardHandlers({
        ...organisationValues,
        isPrincipalContact: 'No',
        contact: {},
      }),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText('Calibration Services Pty Ltd');
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Save and next' }),
    );

    await expect(
      await canvas.findByRole('link', { name: /First name/ }),
    ).toBeVisible();
    await expect(state.observed.organisationBodies).toHaveLength(0);

    // Each missing contact field shows its message inline and is marked invalid.
    const requiredContactFields = [
      ['First name', /First name is required/],
      ['Last name', /Last name is required/],
      ['Email', /Email address is required/],
    ] as const;

    await Promise.all(
      requiredContactFields.map(async ([label, message]) => {
        const field = canvas.getByLabelText(label, { exact: false });

        await waitFor(() =>
          expect(field).toHaveAttribute('aria-invalid', 'true'),
        );
        await expect(field).toHaveAccessibleDescription(message);
      }),
    );
  },
});

/**
 * With several branches the user must answer the branch radio; the answer is
 * not required when the organisation has a single branch (the other stories).
 */
export const BranchAnswerIsRequiredForAnOrganisationWithSeveralBranches =
  meta.story({
    beforeEach({ msw }) {
      msw.use(statuses('NotStarted', 'NotStarted', 'NotStarted'));
      msw.use(
        ...wizardHandlers({ ...organisationValues, organisationCount: 2 }),
      );
    },
    play: async ({ canvas, userEvent }) => {
      await canvas.findByText('Calibration Services Pty Ltd');
      await userEvent.click(
        await canvas.findByRole('button', { name: 'Save and next' }),
      );

      await expect(
        await canvas.findByRole('link', { name: /correct branch\/location/ }),
      ).toBeVisible();
      const branchGroup = canvas.getByRole('radiogroup', {
        name: /correct branch or location/,
      });

      await waitFor(() =>
        expect(branchGroup).toHaveAttribute('aria-invalid', 'true'),
      );
      await expect(branchGroup).toHaveAccessibleDescription(
        /Please confirm this is the correct branch\/location\./,
      );
      await expect(state.observed.organisationBodies).toHaveLength(0);

      await userEvent.click(
        canvas.getByRole('radio', { name: /Yes, this is the correct/ }),
      );
      await userEvent.click(
        canvas.getByRole('button', { name: 'Save and next' }),
      );

      await expect(
        await canvas.findByRole('heading', {
          name: 'Instrument/artefact details',
        }),
      ).toBeVisible();
      await expect(state.observed.organisationBodies).toHaveLength(1);
    },
  });

export const InstrumentStepSavesPayloadWithApiDate = meta.story({
  parameters: {
    portal: { initialEntries: [`${BASE}/instrument-and-request`] },
  },
  beforeEach({ msw }) {
    msw.use(statuses('Completed', 'NotStarted', 'NotStarted'));
    msw.use(...wizardHandlers());
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByRole('heading', { name: 'Instrument/artefact details' });
    await waitFor(() =>
      expect(canvas.getByLabelText('Manufacturer')).toHaveValue('Fluke'),
    );
    const availabilityDate = canvas.getByRole('group', {
      name: 'Preferred Instrument/artefact availability date (optional)',
    });
    await expect(
      within(availabilityDate).getByRole('spinbutton', { name: /day/ }),
    ).toHaveAttribute('aria-valuetext', '01');
    await expect(
      within(availabilityDate).getByRole('spinbutton', { name: /month/ }),
    ).toHaveAttribute('aria-valuetext', '06 – June');
    await expect(
      within(availabilityDate).getByRole('spinbutton', { name: /year/ }),
    ).toHaveAttribute('aria-valuetext', '2099');
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and next' }),
    );

    await expect(
      await canvas.findByRole('heading', { name: 'Summary and submit' }),
    ).toBeVisible();
    await expect(state.observed.instrumentBodies).toEqual([
      {
        applicationId: APPLICATION_ID,
        isCompletingStep: true,
        formStep: {
          ...instrumentValues,
          preferredInstrumentOrArtefactAvailabilityDate:
            '2099-06-01T00:00:00.000Z',
        },
      },
    ]);
  },
});

export const InstrumentDraftKeepsBlankOptionalFields = meta.story({
  parameters: {
    portal: { initialEntries: [`${BASE}/instrument-and-request`] },
  },
  beforeEach({ msw }) {
    msw.use(statuses('Completed', 'NotStarted', 'NotStarted'));
    msw.use(
      ...wizardHandlers(organisationValues, {
        ...instrumentValues,
        description: '',
        numberOfItems: null,
        testingAndCalibrationRequirements: '',
      }),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByRole('heading', {
      name: 'Instrument/artefact details',
    });
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and exit', hidden: true }),
    );

    await expect(
      await canvas.findByRole('heading', { name: 'Exit destination' }),
    ).toBeVisible();
    await expect(state.observed.instrumentBodies[0]).toHaveProperty(
      'isCompletingStep',
      false,
    );
    await expect(state.observed.instrumentBodies[0]).not.toHaveProperty(
      'formStep.description',
    );
    await expect(state.observed.instrumentBodies[0]).not.toHaveProperty(
      'formStep.numberOfItems',
    );
    await expect(state.observed.instrumentBodies[0]).not.toHaveProperty(
      'formStep.testingAndCalibrationRequirements',
    );
    const nullableDraft = await instrumentAndRequestSaveValidation.validate({
      numberOfItems: null,
    });
    await expect(Reflect.get(nullableDraft, 'numberOfItems')).toBeNull();
  },
});

export const InstrumentCategoryChangeResetsTypeAndLocksOnNoMeasurement =
  meta.story({
    parameters: {
      portal: { initialEntries: [`${BASE}/instrument-and-request`] },
    },
    beforeEach({ msw }) {
      msw.use(statuses('Completed', 'NotStarted', 'NotStarted'));
      msw.use(...wizardHandlers());
    },
    play: async ({ canvas, userEvent }) => {
      await canvas.findByRole('heading', {
        name: 'Instrument/artefact details',
      });
      const category = canvas.getByRole('button', {
        name: /Measurement category/,
      });
      await expect(
        canvas.getByRole('button', { name: /Instrument\/artefact type/ }),
      ).toHaveTextContent('Digital thermometer');

      await userEvent.click(category);
      await userEvent.click(
        await screen.findByRole('option', { name: 'Mass' }),
      );
      await expect(
        canvas.getByRole('button', { name: /Instrument\/artefact type/ }),
      ).toHaveTextContent('Please select');

      await userEvent.click(category);
      await userEvent.click(
        await screen.findByRole('option', {
          name: 'No measurement category available',
        }),
      );
      const readOnlyType = await canvas.findByRole('textbox', {
        name: 'Instrument/artefact type',
      });

      await expect(readOnlyType).toHaveAttribute('readonly');
      await expect(readOnlyType).toHaveValue(
        'No instrument/artefact type available',
      );

      await userEvent.click(
        canvas.getByRole('button', { name: 'Save and exit', hidden: true }),
      );
      await waitFor(() =>
        expect(state.observed.instrumentBodies).toHaveLength(1),
      );
      await expect(state.observed.instrumentBodies[0]).toEqual({
        applicationId: APPLICATION_ID,
        isCompletingStep: false,
        formStep: {
          ...instrumentValues,
          measurementCategory: 'no-measurement',
          instrumentOrArtefactType: 'no-instrument',
          preferredInstrumentOrArtefactAvailabilityDate:
            '2099-06-01T00:00:00.000Z',
        },
      });
    },
  });

/** Changing the category clears the type while keeping its contextual help. */
export const CategoryChangeClearsInstrumentTypeAndKeepsHelp = meta.story({
  parameters: {
    portal: { initialEntries: [`${BASE}/instrument-and-request`] },
  },
  beforeEach({ msw }) {
    msw.use(statuses('Completed', 'NotStarted', 'NotStarted'));
    msw.use(...wizardHandlers());
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByRole('heading', { name: 'Instrument/artefact details' });
    const category = canvas.getByRole('button', {
      name: /Measurement category/,
    });
    const type = canvas.getByRole('button', {
      name: /Instrument\/artefact type/,
    });
    await expect(type).toHaveTextContent('Digital thermometer');

    await userEvent.click(category);
    await userEvent.click(await screen.findByRole('option', { name: 'Mass' }));

    await waitFor(() =>
      expect(type).toHaveAccessibleDescription(/Digital Thermometer/),
    );

    await userEvent.click(category);
    await userEvent.click(
      await screen.findByRole('option', { name: 'Electrical' }),
    );

    await waitFor(() =>
      expect(
        canvas.getByRole('button', { name: /Instrument\/artefact type/ }),
      ).toHaveAccessibleDescription(/Digital Thermometer/),
    );
    await expect(
      canvas.getByRole('button', { name: /Instrument\/artefact type/ }),
    ).toHaveTextContent('Please select');
  },
});

export const SerialNumberIsHiddenAndOmittedWhenNotAvailable = meta.story({
  parameters: {
    portal: { initialEntries: [`${BASE}/instrument-and-request`] },
  },
  beforeEach({ msw }) {
    msw.use(statuses('Completed', 'NotStarted', 'NotStarted'));
    msw.use(...wizardHandlers());
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByRole('heading', { name: 'Instrument/artefact details' });
    await waitFor(() =>
      expect(canvas.getByLabelText('Serial number')).toHaveValue('SN-100'),
    );

    await userEvent.click(canvas.getByRole('radio', { name: 'No' }));
    await expect(canvas.queryByLabelText('Serial number')).toBeNull();

    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and next' }),
    );
    await waitFor(() =>
      expect(state.observed.instrumentBodies).toHaveLength(1),
    );
    await expect(state.observed.instrumentBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: true,
      formStep: {
        ...instrumentValues,
        // toEqual treats undefined as absent: the key must be omitted.
        serialNumber: undefined,
        hasSerialNumber: 'No',
        preferredInstrumentOrArtefactAvailabilityDate:
          '2099-06-01T00:00:00.000Z',
      },
    });
  },
});

export const InstrumentStepBlocksInvalidSubmit = meta.story({
  parameters: {
    portal: { initialEntries: [`${BASE}/instrument-and-request`] },
  },
  beforeEach({ msw }) {
    msw.use(statuses('Completed', 'NotStarted', 'NotStarted'));
    msw.use(
      ...wizardHandlers(organisationValues, {
        ...instrumentValues,
        manufacturer: '',
        preferredInstrumentOrArtefactAvailabilityDate: '2001-01-01T00:00:00Z',
      }),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByRole('heading', { name: 'Instrument/artefact details' });
    await waitFor(() =>
      expect(canvas.getByLabelText('Model')).toHaveValue('1524'),
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and next' }),
    );

    await expect(
      await canvas.findByRole('link', { name: /Manufacturer/ }),
    ).toBeVisible();
    await expect(
      await canvas.findByRole('link', { name: /earlier than today/ }),
    ).toBeVisible();
    await expect(state.observed.instrumentBodies).toHaveLength(0);

    // The errors stay inline on their fields after the lookups have settled.
    const manufacturer = canvas.getByLabelText('Manufacturer');

    await waitFor(() =>
      expect(manufacturer).toHaveAttribute('aria-invalid', 'true'),
    );
    await expect(manufacturer).toHaveAccessibleDescription(
      /Enter a manufacturer\./,
    );

    const availability = canvas.getByRole('group', {
      name: 'Preferred Instrument/artefact availability date (optional)',
    });
    const dateSegments = within(availability);

    // The date input flags the error with Bootstrap's invalid class, not
    // aria-invalid (unchanged from the earlier date picker).
    await expect(dateSegments.getByRole('presentation')).toHaveClass(
      'is-invalid',
    );
    await expect(availability).toHaveAccessibleDescription(
      /Cannot select a date earlier than today/,
    );
  },
});

export const SummaryShowsAnswersAndSubmitsAfterConfirmation = meta.story({
  parameters: { portal: { initialEntries: [`${BASE}/summary`] } },
  beforeEach({ msw }) {
    msw.use(statuses('Completed', 'Completed', 'NotStarted'));
    msw.use(...wizardHandlers());
  },
  play: async ({ canvas, userEvent }) => {
    // The summary form mounts with empty values under the loading overlay and fills
    // them once the step has loaded, so wait for loaded data rather than for a heading
    // that is always rendered.
    await expect(await canvas.findByText('Sam')).toBeInTheDocument();
    await expect(
      await canvas.findByText('Request details'),
    ).toBeInTheDocument();
    await expect(canvas.getByText('Dr')).toBeInTheDocument();
    await expect(canvas.getByText('Fluke')).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
    await userEvent.click(
      within(await within(document.body).findByRole('dialog')).getByRole(
        'button',
        { name: 'Yes, submit' },
      ),
    );

    await expect(
      await canvas.findByRole('heading', { name: 'Submitted destination' }),
    ).toBeVisible();
    await expect(state.observed.submitBodies).toHaveLength(1);
    await expect(state.observed.submitBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: true,
      formStep: summaryValues,
    });
  },
});

export const SummaryLoadFailureRedirectsToNotFound = meta.story({
  parameters: { portal: { initialEntries: [`${BASE}/summary`] } },
  beforeEach({ msw }) {
    msw.use(statuses('Completed', 'Completed', 'NotStarted'));
    msw.use(...wizardHandlers());
    msw.use(
      http.get('/api/request-for-quote/:id/summary', () =>
        HttpResponse.json({}, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('heading', { name: 'Server error destination' }),
    ).toBeVisible();
  },
});

export const SummarySubmitFailureStillCompletesTheWorkflow = meta.story({
  parameters: { portal: { initialEntries: [`${BASE}/summary`] } },
  beforeEach({ msw }) {
    msw.use(statuses('Completed', 'Completed', 'NotStarted'));
    msw.use(
      http.put('/api/request-for-quote/:id/submit', () => HttpResponse.error()),
      ...wizardHandlers(),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await expect(await canvas.findByText('Sam')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
    await userEvent.click(
      within(await within(document.body).findByRole('dialog')).getByRole(
        'button',
        { name: 'Yes, submit' },
      ),
    );

    await expect(
      await canvas.findByRole('heading', { name: 'Submitted destination' }),
    ).toBeVisible();
    await expect(state.observed.submitBodies).toHaveLength(0);
  },
});

export const BackLinkReturnsToPreviousStep = meta.story({
  parameters: {
    portal: { initialEntries: [`${BASE}/instrument-and-request`] },
  },
  beforeEach({ msw }) {
    msw.use(statuses('Completed', 'NotStarted', 'NotStarted'));
    msw.use(...wizardHandlers());
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByRole('heading', { name: 'Instrument/artefact details' });
    await userEvent.click(canvas.getByRole('link', { name: 'Back' }));

    await expect(
      await canvas.findByRole('heading', { name: 'Organisation details' }),
    ).toBeVisible();
  },
});

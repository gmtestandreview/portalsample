import { http, HttpResponse } from 'msw/http';
import { useState } from 'react';
import { useMsal } from '@azure/msal-react';
import { expect, waitFor, within } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import type { AccountDetails } from '../../authentication/accountContext';
import {
  PatternApprovalRequiredValueOptions,
  PatternApprovalRequiredValues,
  Title,
  YesNo,
} from '../../api/web-api-client';
import { ErrorType } from '../../components/forms/WizardForm/types';
import ApplicationForTypeApproval from '.';
import summaryAndSubmitProps from './summaryAndSubmitProps';
import applicationAndInstrumentProps from './applicationAndInstrumentProps';
import { withPortalProviders } from '../../storybook/storybookHarness';

/**
 * Characterization of the type-approval wizard: exact save/submit payloads, hidden
 * fields, reset/untouch behaviour and inline validation. These stories were written
 * and run against the previous shell first and must pass unchanged on the RHF shell.
 *
 * Recorded deviations from the previous shell (controller-approved): missing contact fields show
 * inline errors (`DifferentContactShowsInlineErrors`), and pressing Enter on free text
 * in the certificate lookup keeps the typed `certificateNumber` but no longer sends a
 * free-text `certificateNumberId` (`VariationCertificateLookupEnterKeepsTextWithoutId`).
 */
const APPLICATION_ID = 'TA-2024-000555';
const BASE = `/ta/${APPLICATION_ID}`;

const orgValues = {
  abn: '12345678901',
  name: 'Gauge Makers Pty Ltd',
  businessOrTradingName: 'Gauge Makers',
  branchOrLocationName: 'Melbourne',
  organisationCount: 1,
  isManufacturer: YesNo.Yes,
  isPrincipalContact: YesNo.Yes,
  isPrincipalInvoiceContact: YesNo.Yes,
  currentContact: {
    title: Title.Ms,
    firstName: 'Taylor',
    lastName: 'Nguyen',
    email: 'taylor.nguyen@example.com',
  },
  contact: {},
  invoiceContact: {},
};

const categories = [
  { id: 'cat-weigh', label: 'Weighing instruments' },
  { id: 'cat-meter', label: 'Utility meters' },
  { id: 'cat-none', label: 'No measurement' },
];

const instrumentTypes = [
  { id: 'type-scale', label: 'Non-automatic scale', parentId: 'cat-weigh' },
  { id: 'type-belt', label: 'Belt weigher', parentId: 'cat-weigh' },
  { id: 'type-elec', label: 'Electricity meter', parentId: 'cat-meter' },
  { id: 'type-none', label: 'No instrument', parentId: 'cat-none' },
];

const certificateOptions = [
  { id: 'cert-1', lookupName: 'S 1/6A/91B' },
  { id: 'cert-2', lookupName: 'S 2/6A/92C' },
];

const applicationValues = {
  patternApprovalType: PatternApprovalRequiredValues.NewCertificate,
  newSubOptions: [PatternApprovalRequiredValueOptions.CertificateofApproval],
  instrumentCategory: 'cat-weigh',
  instrumentType: 'type-scale',
  make: 'Acme',
  model: 'A-100',
  summary: 'A new scale',
};

const documentsValues = {
  form: {
    documents: [
      {
        id: 'doc-1',
        attachmentName: 'drawing.pdf',
        attachmentCategory: 'Drawings',
        attachmentMimeType: 'application/pdf',
        attachmentSize: '12 KB',
      },
    ],
  },
};

const summaryValues = {
  organisationAndContact: orgValues,
  applicationAndInstrument: applicationValues,
  supportingDocuments: documentsValues,
};

const summaryProbeAccount: AccountDetails = {
  organisation: 'Storybook Organisation',
  trading: 'Storybook Trading Name',
  branch: 'Sydney',
  homeAccountId: 'storybook-account',
  abn: '12345678901',
  userAcceptedTermsOfUse: true,
  accountCreationCompleted: true,
  accountContactCompleted: true,
  currentTermsVersion: '1',
  organisationIsCompleted: true,
  isDefaultOrganisation: true,
  showBranchSelector: false,
};

const SummaryPropsProbe = () => {
  const { instance } = useMsal();
  const [message, setMessage] = useState('Ready');
  const props = summaryAndSubmitProps(
    APPLICATION_ID,
    [],
    instance,
    summaryProbeAccount,
    [],
    'Pattern/type approval',
  );
  const displayValues = {
    organisationAndContact: {
      contact: { title: Title.Other },
      invoiceContact: { title: Title.Other },
    },
    applicationAndInstrument: {
      newSubOptions: [PatternApprovalRequiredValueOptions.OIMLCertificate],
    },
  };
  const hiddenFields =
    props.hidingFields && typeof props.hidingFields === 'object'
      ? props.hidingFields
      : undefined;
  const organisationRules =
    hiddenFields?.organisationAndContact &&
    typeof hiddenFields.organisationAndContact === 'object'
      ? hiddenFields.organisationAndContact
      : undefined;
  const contactRules =
    organisationRules?.contact && typeof organisationRules.contact === 'object'
      ? organisationRules.contact
      : undefined;
  const invoiceContactRules =
    organisationRules?.invoiceContact &&
    typeof organisationRules.invoiceContact === 'object'
      ? organisationRules.invoiceContact
      : undefined;
  const applicationRules =
    hiddenFields?.applicationAndInstrument &&
    typeof hiddenFields.applicationAndInstrument === 'object'
      ? hiddenFields.applicationAndInstrument
      : undefined;
  const contactTitleRule = contactRules?.titleOther;
  const invoiceTitleRule = invoiceContactRules?.titleOther;
  const oimlRule = applicationRules?.isApplOIMLHide;
  const visibilityResults = [
    typeof contactTitleRule === 'function'
      ? contactTitleRule(displayValues)
      : undefined,
    typeof invoiceTitleRule === 'function'
      ? invoiceTitleRule(displayValues)
      : undefined,
    typeof oimlRule === 'function' ? oimlRule(displayValues) : undefined,
  ].join(',');

  return (
    <section>
      <output aria-label='Summary props result'>{message}</output>
      <output aria-label='Error redirect'>
        {props.getRedirectionLocationOnError?.(500, ErrorType.Load)}
      </output>
      <output aria-label='Summary display rules'>{visibilityResults}</output>
      <button
        type='button'
        onClick={() => {
          void Promise.resolve(props.loadStepValues()).catch(
            (error: unknown) => {
              setMessage(
                error instanceof Error ? error.message : 'Load failed',
              );
            },
          );
        }}
      >
        Load summary without accounts
      </button>
      <button
        type='button'
        onClick={() => {
          void Promise.resolve(
            props.onSaveAndNext?.(summaryValues, true),
          ).catch((error: unknown) => {
            setMessage(
              error instanceof Error ? error.message : 'Submit failed',
            );
          });
        }}
      >
        Submit summary without accounts
      </button>
    </section>
  );
};

const ApplicationPropsProbe = () => {
  const { instance } = useMsal();
  const [message, setMessage] = useState('Ready');
  const props = applicationAndInstrumentProps(
    APPLICATION_ID,
    [],
    instance,
    summaryProbeAccount,
    [],
    'Pattern/type approval',
  );

  const showError = (error: unknown, action: string) => {
    setMessage(error instanceof Error ? error.message : `${action} failed`);
  };

  return (
    <section>
      <output aria-label='Application props result'>{message}</output>
      <button
        type='button'
        onClick={() => {
          void Promise.resolve(props.loadStepValues()).catch(
            (error: unknown) => {
              showError(error, 'Load');
            },
          );
        }}
      >
        Load application props
      </button>
      <button
        type='button'
        onClick={() => {
          void Promise.resolve(
            props.onSaveAndNext?.(applicationValues, true),
          ).catch((error: unknown) => {
            showError(error, 'Save');
          });
        }}
      >
        Save application props
      </button>
    </section>
  );
};

interface WizardObservations {
  organisationBodies: unknown[];
  applicationBodies: unknown[];
  documentBodies: unknown[];
  submitBodies: unknown[];
}

const state: { observed: WizardObservations } = {
  observed: {
    organisationBodies: [],
    applicationBodies: [],
    documentBodies: [],
    submitBodies: [],
  },
};

const resetObservations = () => {
  state.observed = {
    organisationBodies: [],
    applicationBodies: [],
    documentBodies: [],
    submitBodies: [],
  };
};

const statuses = (...values: string[]) =>
  http.get('/api/request-for-pattern-approval/:id/step-statuses', () =>
    HttpResponse.json(values.map((status) => ({ status }))),
  );

const savedBody =
  (sink: unknown[]) =>
  async ({ request }: { request: Request }) => {
    sink.push(await request.json());
    return new HttpResponse(null, { status: 204 });
  };

const wizardHandlers = ({
  organisation = orgValues,
  application = applicationValues,
  documents = documentsValues,
}: {
  organisation?: Record<string, unknown>;
  application?: Record<string, unknown>;
  documents?: Record<string, unknown>;
} = {}) => [
  http.get('/api/lookup', ({ request }) => {
    const lookupType = new URL(request.url).searchParams.get('LookupType');
    return HttpResponse.json(
      lookupType === 'PAPortalCategory' ? categories : instrumentTypes,
    );
  }),
  http.get('/api/lookup/all-info-panel-content', () => HttpResponse.json([])),
  http.get('/api/lookup/nmi-application', () =>
    HttpResponse.json(certificateOptions),
  ),
  http.get(
    '/api/request-for-pattern-approval/:id/organisation-and-contact',
    () => HttpResponse.json(organisation),
  ),
  http.put(
    '/api/request-for-pattern-approval/:id/organisation-and-contact',
    savedBody(state.observed.organisationBodies),
  ),
  http.get(
    '/api/request-for-pattern-approval/:id/application-and-instrument',
    () => HttpResponse.json(application),
  ),
  http.put(
    '/api/request-for-pattern-approval/:id/application-and-instrument',
    savedBody(state.observed.applicationBodies),
  ),
  http.get('/api/request-for-pattern-approval/:id/supporting-documents', () =>
    HttpResponse.json(documents),
  ),
  http.put(
    '/api/request-for-pattern-approval/:id/supporting-documents',
    savedBody(state.observed.documentBodies),
  ),
  http.get('/api/request-for-pattern-approval/:id/summary', () =>
    HttpResponse.json(summaryValues),
  ),
  http.put(
    '/api/request-for-pattern-approval/:id/submit',
    savedBody(state.observed.submitBodies),
  ),
];

const meta = preview.meta({
  title: 'Routes/TypeApproval/Wizard',
  component: ApplicationForTypeApproval,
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
      routePath: '/ta/:id/*',
      initialEntries: [`${BASE}/organisation-details`],
      destinationRoutes: [
        { path: '/', element: <h1>Exit destination</h1> },
        {
          path: '/ta/type-approval-success/:id',
          element: <h1>Submitted destination</h1>,
        },
        { path: '/not-found', element: <h1>Not found destination</h1> },
        { path: '/server-error', element: <h1>Server error destination</h1> },
      ],
    },
  },
});

interface RoleQueries {
  getByRole: (role: string, options?: { name: RegExp }) => HTMLElement;
}

const waitForOrganisationLoaded = async (canvas: RoleQueries) => {
  await waitFor(() =>
    expect(canvas.getByRole('radio', { name: /^Manufacturer/ })).toBeChecked(),
  );
};

const orgSteps = ['NotStarted', 'NotStarted', 'NotStarted', 'NotStarted'];
const appSteps = ['Completed', 'NotStarted', 'NotStarted', 'NotStarted'];

export const OrganisationStepSavesAndMovesOn = meta.story({
  beforeEach({ msw }) {
    msw.use(statuses(...orgSteps));
    msw.use(...wizardHandlers());
  },
  play: async ({ canvas, userEvent }) => {
    await waitForOrganisationLoaded(canvas);
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Save and next' }),
    );

    await expect(
      await canvas.findByRole('heading', { name: 'Application details' }),
    ).toBeVisible();
    await expect(state.observed.organisationBodies).toHaveLength(1);
    await expect(state.observed.organisationBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: true,
      formStep: orgValues,
    });
  },
});

export const OrganisationStepSaveAndExitSavesDraft = meta.story({
  beforeEach({ msw }) {
    msw.use(statuses(...orgSteps));
    msw.use(...wizardHandlers());
  },
  play: async ({ canvas, userEvent }) => {
    await waitForOrganisationLoaded(canvas);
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
      formStep: orgValues,
    });
  },
});

const agentValues = {
  ...orgValues,
  isManufacturer: 'No',
  authorisedAgent: { manufacturerName: 'Agent Co', abn: '11223344556' },
};

export const AuthorisedAgentFieldsFollowOrganisationType = meta.story({
  beforeEach({ msw }) {
    msw.use(statuses(...orgSteps));
    msw.use(...wizardHandlers({ organisation: agentValues }));
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() =>
      expect(
        canvas.getByRole('radio', { name: /^Authorised Agent/ }),
      ).toBeChecked(),
    );
    await expect(canvas.getByLabelText('Manufacturer name')).toHaveValue(
      'Agent Co',
    );
    await expect(canvas.getByLabelText('Company Identifier')).toHaveValue(
      '11 223 344 556',
    );

    await userEvent.click(canvas.getByRole('radio', { name: /^Manufacturer/ }));
    await expect(canvas.queryByLabelText('Manufacturer name')).toBeNull();

    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and exit', hidden: true }),
    );
    await waitFor(() =>
      expect(state.observed.organisationBodies).toHaveLength(1),
    );
    await expect(state.observed.organisationBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: false,
      // Hidden agent fields are not stripped from the payload.
      formStep: { ...agentValues, isManufacturer: 'Yes' },
    });
  },
});

export const AuthorisedAgentPayloadKeepsAgentFields = meta.story({
  beforeEach({ msw }) {
    msw.use(statuses(...orgSteps));
    msw.use(...wizardHandlers({ organisation: agentValues }));
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() =>
      expect(
        canvas.getByRole('radio', { name: /^Authorised Agent/ }),
      ).toBeChecked(),
    );
    await userEvent.type(canvas.getByLabelText('Manufacturer name'), ' Ltd');
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and exit', hidden: true }),
    );
    await waitFor(() =>
      expect(state.observed.organisationBodies).toHaveLength(1),
    );
    await expect(state.observed.organisationBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: false,
      formStep: {
        ...agentValues,
        authorisedAgent: {
          manufacturerName: 'Agent Co Ltd',
          abn: '11223344556',
        },
      },
    });
  },
});

export const DifferentContactRequiresContactDetails = meta.story({
  beforeEach({ msw }) {
    msw.use(statuses(...orgSteps));
    msw.use(
      ...wizardHandlers({
        organisation: { ...orgValues, isPrincipalContact: 'No', contact: {} },
      }),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() =>
      expect(
        canvas.getAllByRole('radio', { name: /A different contact person/ })[0],
      ).toBeChecked(),
    );
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Save and next' }),
    );

    await expect(
      await canvas.findByRole('link', { name: /First name/ }),
    ).toBeVisible();
    await expect(state.observed.organisationBodies).toHaveLength(0);
    await expect(
      await canvas.findByRole('link', { name: /Last name/ }),
    ).toBeVisible();
    await expect(
      await canvas.findByRole('link', { name: /Email/ }),
    ).toBeVisible();
  },
});

/**
 * RHF deviation from the previous shell, which showed these fields in the error summary only:
 * each missing contact field now also carries `aria-invalid` and an accessible
 * description naming the problem.
 */
export const DifferentContactShowsInlineErrors = meta.story({
  beforeEach({ msw }) {
    msw.use(statuses(...orgSteps));
    msw.use(
      ...wizardHandlers({
        organisation: { ...orgValues, isPrincipalContact: 'No', contact: {} },
      }),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() =>
      expect(
        canvas.getAllByRole('radio', { name: /A different contact person/ })[0],
      ).toBeChecked(),
    );
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Save and next' }),
    );
    await canvas.findByRole('link', { name: /First name/ });

    await waitFor(async () => {
      await Promise.all(
        (
          [
            ['First name', /First name/i],
            ['Last name', /Last name/i],
            ['Email', /Email/i],
          ] as const
        ).map(async ([label, message]) => {
          const field = canvas.getAllByLabelText(label, { exact: false })[0];

          await expect(field).toHaveAttribute('aria-invalid', 'true');
          await expect(field).toHaveAccessibleDescription(message);
        }),
      );
    });
  },
});

export const ApplicationStepSavesPayloadWithSubOptions = meta.story({
  parameters: {
    portal: { initialEntries: [`${BASE}/application-details`] },
  },
  beforeEach({ msw }) {
    msw.use(statuses(...appSteps));
    msw.use(...wizardHandlers());
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByRole('heading', { name: 'Instrument details' });
    await waitFor(() =>
      expect(canvas.getByLabelText('Instrument make (optional)')).toHaveValue(
        'Acme',
      ),
    );
    await expect(
      canvas.getByRole('checkbox', {
        name: /NMI Pattern Approval Certificate/,
      }),
    ).toBeChecked();
    await userEvent.click(
      canvas.getByRole('checkbox', { name: /Conversion Certificate/ }),
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and next' }),
    );

    await expect(
      await canvas.findByRole('heading', { name: 'Supporting documents' }),
    ).toBeVisible();
    await expect(state.observed.applicationBodies).toEqual([
      {
        applicationId: APPLICATION_ID,
        isCompletingStep: true,
        formStep: {
          ...applicationValues,
          newSubOptions: ['CertificateofApproval', 'ConversionCertificate'],
        },
      },
    ]);
  },
});

export const CategoryChangeResetsTypeAndLocksOnNoMeasurement = meta.story({
  parameters: {
    portal: { initialEntries: [`${BASE}/application-details`] },
  },
  beforeEach({ msw }) {
    msw.use(statuses(...appSteps));
    msw.use(...wizardHandlers());
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByRole('heading', { name: 'Instrument details' });
    await waitFor(() =>
      expect(
        canvas.getByLabelText('Select the type of your instrument'),
      ).toHaveValue('type-scale'),
    );

    await userEvent.selectOptions(
      canvas.getByLabelText('Select the category of your instrument'),
      'cat-meter',
    );
    await expect(
      canvas.getByLabelText('Select the type of your instrument'),
    ).toHaveValue('');

    await userEvent.selectOptions(
      canvas.getByLabelText('Select the category of your instrument'),
      'cat-none',
    );
    const lockedType = await canvas.findByRole('textbox', {
      name: 'Select the type of your instrument',
    });

    await expect(lockedType).toHaveAttribute('readonly');
    await expect(lockedType).toHaveValue('No instrument');

    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and exit', hidden: true }),
    );
    await waitFor(() =>
      expect(state.observed.applicationBodies).toHaveLength(1),
    );
    await expect(state.observed.applicationBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: false,
      formStep: {
        ...applicationValues,
        instrumentCategory: 'cat-none',
        instrumentType: 'type-none',
      },
    });
  },
});

/**
 * Changing the category clears the type and untouches it, so a message shown for
 * the touched, empty type goes away until the field is touched again.
 */
export const CategoryChangeUntouchesInstrumentType = meta.story({
  parameters: {
    portal: { initialEntries: [`${BASE}/application-details`] },
  },
  beforeEach({ msw }) {
    msw.use(statuses(...appSteps));
    msw.use(...wizardHandlers());
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByRole('heading', { name: 'Instrument details' });
    await waitFor(() =>
      expect(
        canvas.getByLabelText('Select the type of your instrument'),
      ).toHaveValue('type-scale'),
    );

    await userEvent.selectOptions(
      canvas.getByLabelText('Select the category of your instrument'),
      'cat-meter',
    );
    await userEvent.click(
      canvas.getByLabelText('Select the type of your instrument'),
    );
    await userEvent.tab();
    const typeSelect = canvas.getByLabelText(
      'Select the type of your instrument',
    );

    await waitFor(() =>
      expect(typeSelect).toHaveAccessibleDescription(/instrument type/i),
    );

    await userEvent.selectOptions(
      canvas.getByLabelText('Select the category of your instrument'),
      'cat-weigh',
    );

    await waitFor(() =>
      expect(
        canvas.getByLabelText('Select the type of your instrument'),
      ).not.toHaveAccessibleDescription(/instrument type/i),
    );
    await expect(
      canvas.getByLabelText('Select the type of your instrument'),
    ).toHaveValue('');
  },
});

/**
 * Pinned legacy quirk (design Q3): after a failed submit, picking another
 * application type calls `resetForm({errors:{}, touched:{}})`, which clears the
 * errors but also reverts every value (including the chosen type) to the loaded
 * values. The RHF shell must match until a change is approved.
 */
export const ApplicationTypeChangeAfterFailedSubmitResetsToLoadedValues =
  meta.story({
    parameters: {
      portal: { initialEntries: [`${BASE}/application-details`] },
    },
    beforeEach({ msw }) {
      msw.use(statuses(...appSteps));
      msw.use(...wizardHandlers());
    },
    play: async ({ canvas, userEvent }) => {
      await canvas.findByRole('heading', { name: 'Instrument details' });
      await waitFor(() =>
        expect(canvas.getByLabelText('Summary of application')).toHaveValue(
          'A new scale',
        ),
      );
      await userEvent.clear(canvas.getByLabelText('Summary of application'));
      await userEvent.click(
        canvas.getByRole('button', { name: 'Save and next' }),
      );

      await expect(
        await canvas.findByRole('link', { name: /Summary/ }),
      ).toBeVisible();
      await expect(state.observed.applicationBodies).toHaveLength(0);

      await userEvent.click(
        canvas.getByRole('radio', {
          name: /Variation or request a minor edit/,
        }),
      );

      await waitFor(() =>
        expect(canvas.queryByRole('link', { name: /Summary/ })).toBeNull(),
      );
      await expect(
        canvas.getByRole('radio', { name: /New Certificate of Approval/ }),
      ).toBeChecked();
      await expect(canvas.getByLabelText('Summary of application')).toHaveValue(
        'A new scale',
      );
    },
  });

/** Without a failed submit the chosen type simply replaces the old one. */
export const ApplicationTypeChangeBeforeSubmitKeepsOtherValues = meta.story({
  parameters: {
    portal: { initialEntries: [`${BASE}/application-details`] },
  },
  beforeEach({ msw }) {
    msw.use(statuses(...appSteps));
    msw.use(...wizardHandlers());
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByRole('heading', { name: 'Instrument details' });
    await waitFor(() =>
      expect(canvas.getByLabelText('Summary of application')).toHaveValue(
        'A new scale',
      ),
    );
    await userEvent.click(canvas.getByRole('radio', { name: /Other options/ }));
    await expect(
      canvas.getByRole('radio', { name: /Other options/ }),
    ).toBeChecked();
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and exit', hidden: true }),
    );
    await waitFor(() =>
      expect(state.observed.applicationBodies).toHaveLength(1),
    );
    await expect(state.observed.applicationBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: false,
      formStep: { ...applicationValues, patternApprovalType: 'OtherApproval' },
    });
  },
});

export const NewApplicationDefaultsToNewCertificateInPayload = meta.story({
  parameters: {
    portal: { initialEntries: [`${BASE}/application-details`] },
  },
  beforeEach({ msw }) {
    msw.use(statuses(...appSteps));
    msw.use(...wizardHandlers({ application: {} }));
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByRole('heading', { name: 'Instrument details' });
    await expect(
      canvas.getByRole('radio', { name: /New Certificate of Approval/ }),
    ).toBeChecked();
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and exit', hidden: true }),
    );
    await waitFor(() =>
      expect(state.observed.applicationBodies).toHaveLength(1),
    );
    await expect(state.observed.applicationBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: false,
      formStep: { patternApprovalType: 'NewCertificate' },
    });
  },
});

export const VariationCertificateLookupSavesNumberAndId = meta.story({
  parameters: {
    portal: { initialEntries: [`${BASE}/application-details`] },
  },
  beforeEach({ msw }) {
    msw.use(statuses(...appSteps));
    msw.use(
      ...wizardHandlers({
        application: {
          patternApprovalType: 'Variation',
          varSubOptions: ['VariationtoanExistingCoA'],
          summary: 'Add a model',
        },
      }),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByRole('heading', {
      name: 'Variation details',
      hidden: true,
    });
    await userEvent.type(canvas.getByLabelText('Certificate number'), 'S 1/6A');
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and exit', hidden: true }),
    );
    await waitFor(() =>
      expect(state.observed.applicationBodies).toHaveLength(1),
    );
    await expect(state.observed.applicationBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: false,
      formStep: {
        patternApprovalType: 'Variation',
        varSubOptions: ['VariationtoanExistingCoA'],
        summary: 'Add a model',
        certificateNumber: 'S 1/6A',
      },
    });
  },
});

/**
 * Recorded deviation: the previous shell committed Enter on free text as the certificate id too.
 * The RHF lookup keeps the typed text only; an id is sent only for a chosen suggestion.
 */
export const VariationCertificateLookupEnterKeepsTextWithoutId = meta.story({
  parameters: {
    portal: { initialEntries: [`${BASE}/application-details`] },
  },
  beforeEach({ msw }) {
    msw.use(statuses(...appSteps));
    msw.use(
      ...wizardHandlers({
        application: {
          patternApprovalType: 'Variation',
          varSubOptions: ['VariationtoanExistingCoA'],
          summary: 'Add a model',
        },
      }),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByRole('heading', {
      name: 'Variation details',
      hidden: true,
    });
    await userEvent.type(
      canvas.getByLabelText('Certificate number'),
      'S 1/6A{Enter}',
    );
    // Enter submits the step (Save and next) with the typed text and no id.
    await waitFor(() =>
      expect(state.observed.applicationBodies).toHaveLength(1),
    );
    await expect(state.observed.applicationBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: true,
      formStep: {
        patternApprovalType: 'Variation',
        varSubOptions: ['VariationtoanExistingCoA'],
        summary: 'Add a model',
        certificateNumber: 'S 1/6A',
      },
    });
  },
});

const docSteps = ['Completed', 'Completed', 'NotStarted', 'NotStarted'];
const summarySteps = ['Completed', 'Completed', 'Completed', 'NotStarted'];

export const SupportingDocumentsStepSavesLoadedDocuments = meta.story({
  parameters: {
    portal: { initialEntries: [`${BASE}/supporting-documents`] },
  },
  beforeEach({ msw }) {
    msw.use(statuses(...docSteps));
    msw.use(...wizardHandlers());
  },
  play: async ({ canvas, userEvent }) => {
    await expect(await canvas.findByText('drawing.pdf')).toBeVisible();
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and exit', hidden: true }),
    );
    await waitFor(() => expect(state.observed.documentBodies).toHaveLength(1));
    await expect(state.observed.documentBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: false,
      formStep: documentsValues,
    });
  },
});

export const UploadFailureShowsExternalError = meta.story({
  parameters: {
    portal: { initialEntries: [`${BASE}/supporting-documents`] },
  },
  beforeEach({ msw }) {
    msw.use(statuses(...docSteps));
    msw.use(...wizardHandlers());
    msw.use(
      http.get('/api/progress', () => HttpResponse.json('')),
      http.post('/api/request-for-pattern-approval/add-documents', () =>
        HttpResponse.json({ title: 'Upload failed.' }, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByRole('heading', { name: 'Supporting documents' });
    const file = new File(['document'], 'supporting-document.pdf', {
      type: 'application/pdf',
    });

    await userEvent.upload(
      canvas.getByTestId('drag-upload-form.documents'),
      file,
    );

    await expect(
      await canvas.findByText('A server error occurred. Please try again.'),
    ).toBeVisible();
  },
});

export const SummaryPropsMissingAccountsAndDisplayRules = meta.story({
  render: () => <SummaryPropsProbe />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByLabelText('Error redirect')).toHaveTextContent(
      '/not-found',
    );
    await expect(
      canvas.getByLabelText('Summary display rules'),
    ).toHaveTextContent('false,false,true');

    await userEvent.click(
      canvas.getByRole('button', { name: 'Load summary without accounts' }),
    );
    await expect(
      canvas.getByLabelText('Summary props result'),
    ).toHaveTextContent(
      `There are no accounts available to load PA summary. Id: ${APPLICATION_ID}`,
    );

    await userEvent.click(
      canvas.getByRole('button', { name: 'Submit summary without accounts' }),
    );
    await expect(
      canvas.getByLabelText('Summary props result'),
    ).toHaveTextContent(
      `There are no accounts available to submit PA summary. Id: ${APPLICATION_ID}`,
    );
  },
});

export const ApplicationPropsMissingAccounts = meta.story({
  render: () => <ApplicationPropsProbe />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', {
        name: 'Load application props',
      }),
    );
    await expect(
      canvas.getByLabelText('Application props result'),
    ).toHaveTextContent(
      `There are no accounts available to load PA application and instrument details. Id: ${APPLICATION_ID}`,
    );

    await userEvent.click(
      canvas.getByRole('button', {
        name: 'Save application props',
      }),
    );
    await expect(
      canvas.getByLabelText('Application props result'),
    ).toHaveTextContent(
      `There are no accounts available to save PA application and instrument details. Id: ${APPLICATION_ID}`,
    );
  },
});

/**
 * Pinned legacy behaviour: the wizard step does not block "Save and next" when no
 * document has been uploaded (the required-document message is only raised by the
 * upload controls themselves), so the empty list is saved and the summary opens.
 */
export const SupportingDocumentsStepWithoutDocumentsStillSaves = meta.story({
  parameters: {
    portal: { initialEntries: [`${BASE}/supporting-documents`] },
  },
  beforeEach({ msw }) {
    msw.use(statuses(...docSteps));
    msw.use(...wizardHandlers({ documents: { form: { documents: [] } } }));
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByRole('heading', { name: 'Supporting documents' });
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Save and next' }),
    );

    await expect(
      await canvas.findByRole('heading', { name: 'Summary and submit' }),
    ).toBeVisible();
    await expect(state.observed.documentBodies).toEqual([
      {
        applicationId: APPLICATION_ID,
        isCompletingStep: true,
        formStep: {},
      },
    ]);
  },
});

/**
 * Pinned legacy behaviour: the acceptance rules are `boolean().oneOf([true])`, which
 * passes an acceptance that was never touched, so an untouched summary submits after
 * the confirmation dialog and the payload carries no acceptance flags.
 */
export const SummarySubmitsAfterConfirmation = meta.story({
  parameters: { portal: { initialEntries: [`${BASE}/summary`] } },
  beforeEach({ msw }) {
    msw.use(statuses(...summarySteps));
    msw.use(...wizardHandlers());
  },
  play: async ({ canvas, userEvent }) => {
    await expect(await canvas.findByText('Acme')).toBeInTheDocument();

    await userEvent.click(
      await canvas.findByRole('button', { name: 'Submit' }),
    );
    await waitFor(async () =>
      expect(
        await within(document.body).findByText(
          'Are you sure you want to submit this request?',
        ),
      ).toBeVisible(),
    );
    await expect(state.observed.submitBodies).toHaveLength(0);

    await userEvent.click(
      await within(document.body).findByRole('button', {
        name: 'Yes, submit',
      }),
    );

    await expect(
      await canvas.findByRole('heading', { name: 'Submitted destination' }),
    ).toBeVisible();
    await expect(state.observed.submitBodies).toHaveLength(1);
    // The loaded summary also carries the instrument lookup lists, which the form
    // sends back as part of the step.
    await expect(state.observed.submitBodies[0]).toMatchObject({
      applicationId: APPLICATION_ID,
      isCompletingStep: true,
      formStep: summaryValues,
    });
    await expect(state.observed.submitBodies[0]).not.toHaveProperty(
      'formStep.acceptNMIP106',
    );
  },
});

export const SummaryRejectsAnAcceptanceThatWasUnticked = meta.story({
  parameters: { portal: { initialEntries: [`${BASE}/summary`] } },
  beforeEach({ msw }) {
    msw.use(statuses(...summarySteps));
    msw.use(...wizardHandlers());
  },
  play: async ({ canvas, userEvent }) => {
    await expect(await canvas.findByText('Acme')).toBeInTheDocument();

    const nmiP106 = await canvas.findByRole('checkbox', {
      name: /I have read NMI P 106/,
    });

    await userEvent.click(nmiP106);
    await userEvent.click(nmiP106);
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));

    await expect(
      (
        await canvas.findAllByText(
          /You must accept NMI P 106 before submitting/,
        )
      )[0],
    ).toBeVisible();
    await expect(
      within(document.body).queryByText(
        'Are you sure you want to submit this request?',
      ),
    ).toBeNull();
    await expect(state.observed.submitBodies).toHaveLength(0);
  },
});

export const BackLinkReturnsToPreviousStep = meta.story({
  parameters: {
    portal: { initialEntries: [`${BASE}/application-details`] },
  },
  beforeEach({ msw }) {
    msw.use(statuses(...appSteps));
    msw.use(...wizardHandlers());
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByRole('heading', { name: 'Instrument details' });
    await waitFor(() =>
      expect(canvas.getByLabelText('Summary of application')).toHaveValue(
        'A new scale',
      ),
    );
    await userEvent.click(canvas.getByRole('link', { name: 'Back' }));
    await expect(
      await canvas.findByRole(
        'radio',
        { name: /^Manufacturer/ },
        { timeout: 5000 },
      ),
    ).toBeVisible();
    await expect(
      canvas.queryByRole('heading', { name: 'Instrument details' }),
    ).toBeNull();
  },
});

export const SummaryLoadFailureShowsServerError = meta.story({
  parameters: { portal: { initialEntries: [`${BASE}/summary`] } },
  beforeEach({ msw }) {
    msw.use(statuses(...summarySteps));
    msw.use(...wizardHandlers());
    msw.use(
      http.get('/api/request-for-pattern-approval/:id/summary', () =>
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

export const SummarySubmitFailureKeepsTheSummaryOpen = meta.story({
  parameters: { portal: { initialEntries: [`${BASE}/summary`] } },
  beforeEach({ msw }) {
    msw.use(statuses(...summarySteps));
    msw.use(...wizardHandlers());
    msw.use(
      http.put('/api/request-for-pattern-approval/:id/submit', () =>
        HttpResponse.json({}, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText('Acme');
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
    await userEvent.click(
      await within(document.body).findByRole('button', { name: 'Yes, submit' }),
    );
    await expect(
      await canvas.findByRole('heading', { name: 'Summary and submit' }),
    ).toBeVisible();
    await expect(state.observed.submitBodies).toHaveLength(0);
  },
});

export const OrganisationSaveFailureRoutesToNotFound = meta.story({
  beforeEach({ msw }) {
    msw.use(statuses(...orgSteps));
    msw.use(...wizardHandlers());
    msw.use(
      http.put(
        '/api/request-for-pattern-approval/:id/organisation-and-contact',
        () => new HttpResponse(null, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await waitForOrganisationLoaded(canvas);
    await userEvent.click(
      await canvas.findByRole('button', {
        name: 'Save and exit',
        hidden: true,
      }),
    );

    await expect(
      await canvas.findByRole('heading', { name: 'Not found destination' }),
    ).toBeVisible();
  },
});

export const ApplicationLoadFailureRoutesToServerError = meta.story({
  parameters: { portal: { initialEntries: [`${BASE}/application-details`] } },
  beforeEach({ msw }) {
    msw.use(statuses(...appSteps));
    msw.use(...wizardHandlers());
    msw.use(
      http.get(
        '/api/request-for-pattern-approval/:id/application-and-instrument',
        () => new HttpResponse(null, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('heading', { name: 'Server error destination' }),
    ).toBeVisible();
  },
});

export const ApplicationSaveFailureRoutesToServerError = meta.story({
  parameters: { portal: { initialEntries: [`${BASE}/application-details`] } },
  beforeEach({ msw }) {
    msw.use(statuses(...appSteps));
    msw.use(...wizardHandlers());
    msw.use(
      http.put(
        '/api/request-for-pattern-approval/:id/application-and-instrument',
        () => new HttpResponse(null, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await expect(
      await canvas.findByRole('heading', { name: 'Instrument details' }),
    ).toBeVisible();
    await waitFor(() =>
      expect(canvas.getByLabelText('Summary of application')).toHaveValue(
        'A new scale',
      ),
    );
    await userEvent.click(
      await canvas.findByRole('button', {
        name: 'Save and exit',
        hidden: true,
      }),
    );

    await expect(
      await canvas.findByRole('heading', { name: 'Server error destination' }),
    ).toBeVisible();
  },
});

export const SupportingDocumentsLoadFailureRoutesToNotFound = meta.story({
  parameters: { portal: { initialEntries: [`${BASE}/supporting-documents`] } },
  beforeEach({ msw }) {
    msw.use(statuses(...docSteps));
    msw.use(...wizardHandlers());
    msw.use(
      http.get(
        '/api/request-for-pattern-approval/:id/supporting-documents',
        () => new HttpResponse(null, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('heading', { name: 'Not found destination' }),
    ).toBeVisible();
  },
});

export const SupportingDocumentsSaveFailureRoutesToNotFound = meta.story({
  parameters: { portal: { initialEntries: [`${BASE}/supporting-documents`] } },
  beforeEach({ msw }) {
    msw.use(statuses(...docSteps));
    msw.use(...wizardHandlers());
    msw.use(
      http.put(
        '/api/request-for-pattern-approval/:id/supporting-documents',
        () => new HttpResponse(null, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByRole('heading', { name: 'Supporting documents' });
    await userEvent.click(
      await canvas.findByRole('button', {
        name: 'Save and exit',
        hidden: true,
      }),
    );

    await expect(
      await canvas.findByRole('heading', { name: 'Not found destination' }),
    ).toBeVisible();
  },
});

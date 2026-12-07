import preview from '../../../../.storybook/preview';
import { expect, screen, waitFor } from 'storybook/test';
import { useFormContext, useWatch } from 'react-hook-form';
import {
  PatternApprovalRequiredValueOptions,
  PatternApprovalRequiredValues,
} from '../../api/web-api-client';
import { withPortalProviders } from '../../storybook/storybookHarness';
import ApplicationAndInstrument from './applicationAndInstrument';

const defaultStepValues = {
  patternApprovalType: PatternApprovalRequiredValues.NewCertificate,
  instrumentCategory: 'mass',
  instrumentType: 'balance',
  instrumentCategoryLookup: [
    { id: 'mass', label: 'Mass' },
    { id: 'no-measurement', label: 'No measurement' },
    { label: 'Unidentified category' },
  ],
  instrumentTypeLookup: [
    { id: 'balance', label: 'Analytical balance', parentId: 'mass' },
    { id: 'no-instrument', label: 'No instrument', parentId: 'no-measurement' },
    { id: 'empty-label', parentId: 'mass' },
    { label: 'Instrument without an ID', parentId: 'mass' },
  ],
  instrumentTypeContent: [],
  certNameOptions: [],
  newSubOptions: [PatternApprovalRequiredValueOptions.CertificateofApproval],
  varSubOptions: [],
  othSubOptions: [],
  isApplNewHide: false,
  isApplNewInstrumentHide: false,
  isApplVariationHide: true,
  isApplOtherHide: true,
  isApplOIMLHide: false,
  make: 'NMI Instruments',
  model: 'Mass 1',
  summary: 'A representative application summary.',
};

const stepParameters = (overrides: Record<string, unknown>) => ({
  portal: {
    rhf: {
      defaultValues: {
        applicationAndInstrument: { ...defaultStepValues, ...overrides },
      },
    },
  },
});

interface InstrumentSelectionHarnessValues {
  applicationAndInstrument: {
    instrumentCategory?: string;
    instrumentType?: string;
    newSubOptions?: string | string[];
  };
}

const SubmittedApplicationForm = () => {
  const { handleSubmit } = useFormContext();
  const submitForm = handleSubmit(() => undefined);
  return (
    <>
      <button
        type='button'
        onClick={() => {
          void submitForm();
        }}
      >
        Attempt submit
      </button>
      <ApplicationAndInstrument
        name='applicationAndInstrument'
        isSummary={false}
      />
    </>
  );
};

const MissingInstrumentTypesForm = () => {
  const { setValue } = useFormContext();
  return (
    <>
      <button
        type='button'
        onClick={() => {
          setValue('applicationAndInstrument.instrumentTypeLookup', undefined);
        }}
      >
        Remove instrument types
      </button>
      <ApplicationAndInstrument
        name='applicationAndInstrument'
        isSummary={false}
      />
    </>
  );
};

const SummarySelectionForm = () => {
  const { setValue } = useFormContext<InstrumentSelectionHarnessValues>();
  const instrumentCategory = useWatch<
    InstrumentSelectionHarnessValues,
    'applicationAndInstrument.instrumentCategory'
  >({
    name: 'applicationAndInstrument.instrumentCategory',
  });
  return (
    <>
      <button
        type='button'
        onClick={() => {
          setValue('applicationAndInstrument.instrumentCategory', '');
          setValue('applicationAndInstrument.instrumentType', undefined);
          setValue(
            'applicationAndInstrument.newSubOptions',
            'unrecognized-option',
          );
        }}
      >
        Clear instrument selection
      </button>
      <output>
        {instrumentCategory === '' ? 'No category' : instrumentCategory}
      </output>
      <ApplicationAndInstrument name='applicationAndInstrument' isSummary />
    </>
  );
};

const EmptyCategoryEditForm = () => {
  const { setValue } = useFormContext<InstrumentSelectionHarnessValues>();
  const instrumentCategory = useWatch<
    InstrumentSelectionHarnessValues,
    'applicationAndInstrument.instrumentCategory'
  >({
    name: 'applicationAndInstrument.instrumentCategory',
  });
  return (
    <>
      <button
        type='button'
        onClick={() => {
          setValue('applicationAndInstrument.instrumentCategory', '');
        }}
      >
        Clear category
      </button>
      <output>
        {instrumentCategory === '' ? 'No category' : instrumentCategory}
      </output>
      <ApplicationAndInstrument
        name='applicationAndInstrument'
        isSummary={false}
      />
    </>
  );
};

/**
 * `ApplicationAndInstrument` is the application/instrument step of the type-approval
 * wizard. It captures the application type and instrument category/type (sourced from
 * lookups held in the form values), plus instrument and variation details. Seeding the
 * `patternApprovalType` initial value keeps the step out of its data-loading branch.
 */
const meta = preview.meta({
  title: 'Routes/TypeApproval/ApplicationAndInstrument',
  component: ApplicationAndInstrument,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'fullscreen',
    portal: {
      authenticated: true,
      initialEntries: ['/ta/PA-1/application-details'],
      rhf: {
        defaultValues: {
          applicationAndInstrument: defaultStepValues,
        },
      },
    },
  },
  args: {
    name: 'applicationAndInstrument',
    isSummary: false,
  },
});

export const EditStep = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(
      await canvas.findByRole('heading', { name: 'Instrument details' }),
    ).toBeInTheDocument();
    const category = canvas.getByRole('button', {
      name: /Select the category of your instrument/,
    });
    const instrumentType = canvas.getByRole('button', {
      name: /Select the type of your instrument/,
    });

    await expect(category).toHaveTextContent('Mass');
    await expect(instrumentType).toHaveTextContent('Analytical balance');
    await userEvent.click(category);
    await userEvent.click(
      await screen.findByRole('option', { name: 'No measurement' }),
    );
    await waitFor(() => expect(category).toHaveTextContent('No measurement'));
  },
});

export const NoMeasurementCategoryUsesDefaultInstrument = meta.story({
  parameters: stepParameters({
    instrumentCategory: 'no-measurement',
    instrumentType: 'no-instrument',
  }),
  play: async ({ canvas, userEvent }) => {
    await expect(
      await canvas.findByRole('heading', { name: 'Instrument details' }),
    ).toBeVisible();
    const category = canvas.getByRole('button', {
      name: /Select the category of your instrument/,
    });
    const instrumentType = canvas.getByRole('textbox', {
      name: 'Select the type of your instrument',
    });
    await expect(category).toHaveTextContent('No measurement');
    await expect(instrumentType).toHaveValue('No instrument');
    await userEvent.click(category);
    await userEvent.click(await screen.findByRole('option', { name: 'Mass' }));
    await waitFor(() => expect(category).toHaveTextContent('Mass'));
  },
});

export const ChangingApplicationTypeKeepsTheSelectedRadio = meta.story({
  play: async ({ canvas, userEvent }) => {
    const variation = canvas.getByRole('radio', {
      name: 'Variation or request a minor edit',
    });
    await userEvent.click(variation);
    await expect(variation).toBeChecked();
  },
});

export const ChangingApplicationTypeAfterSubmitResetsTheForm = meta.story({
  parameters: stepParameters({}),
  render: () => <SubmittedApplicationForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Attempt submit' }),
    );
    await userEvent.click(
      canvas.getByRole('radio', { name: 'Variation or request a minor edit' }),
    );

    await waitFor(() =>
      expect(
        canvas.getByRole('radio', {
          name: 'New Certificate of Approval (CoA)',
        }),
      ).toBeChecked(),
    );
  },
});

export const HandlesMissingInstrumentTypeLookup = meta.story({
  parameters: stepParameters({}),
  render: () => <MissingInstrumentTypesForm />,
  play: async ({ canvas, userEvent }) => {
    await expect(
      await canvas.findByRole('heading', { name: 'Instrument details' }),
    ).toBeVisible();
    await userEvent.click(
      canvas.getByRole('button', { name: 'Remove instrument types' }),
    );
    await waitFor(() =>
      expect(
        canvas.queryByRole('option', { name: 'Analytical balance' }),
      ).not.toBeInTheDocument(),
    );
  },
});

export const MalformedLookupFallsBackToEmptyOptions = meta.story({
  parameters: stepParameters({
    instrumentCategoryLookup: [{ id: 'invalid', label: 42 }],
    instrumentTypeLookup: [],
  }),
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('heading', { name: 'Instrument details' }),
    ).toBeVisible();
    await expect(
      canvas.getByLabelText('Select the category of your instrument'),
    ).toHaveValue('');
  },
});

export const SummaryNewCertificate = meta.story({
  args: { isSummary: true },
  parameters: stepParameters({
    newSubOptions: [
      PatternApprovalRequiredValueOptions.CertificateofApproval,
      PatternApprovalRequiredValueOptions.VariationtoanExistingCoA,
    ],
    instrumentCategory: '',
  }),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText('New Certificate of Approval (CoA)'),
    ).toBeVisible();
    await expect(canvas.getByText('Applying for')).toBeVisible();
  },
});

export const SummaryVariationWithoutSubOptions = meta.story({
  args: { isSummary: true },
  parameters: stepParameters({
    patternApprovalType: PatternApprovalRequiredValues.Variation,
    varSubOptions: [],
    instrumentCategory: '',
  }),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText('Variation or request a minor edit'),
    ).toBeVisible();
    await expect(canvas.getByText('Applying for')).toBeVisible();
  },
});

export const SummaryOtherWithUnknownSubOption = meta.story({
  args: { isSummary: true },
  parameters: stepParameters({
    patternApprovalType: PatternApprovalRequiredValues.OtherApproval,
    othSubOptions: ['unrecognized-option'],
    instrumentCategory: '',
  }),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Other options')).toBeVisible();
    await expect(canvas.getByText('Applying for')).toBeVisible();
  },
});

export const SummaryWithoutInstrumentSelection = meta.story({
  args: { isSummary: true },
  parameters: stepParameters({}),
  render: () => <SummarySelectionForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Clear instrument selection' }),
    );
    await waitFor(() => expect(canvas.getByText('No category')).toBeVisible());
  },
});

export const EditStepWithoutCategory = meta.story({
  parameters: stepParameters({}),
  render: () => <EmptyCategoryEditForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Clear category' }),
    );
    await waitFor(() => expect(canvas.getByText('No category')).toBeVisible());
  },
});

export const SummaryWithUnprefixedFields = meta.story({
  args: { name: '', isSummary: true },
  parameters: {
    portal: {
      rhf: {
        defaultValues: { ...defaultStepValues, instrumentCategory: '' },
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText('New Certificate of Approval (CoA)'),
    ).toBeVisible();
  },
});

export const SummaryWithoutApplicationType = meta.story({
  args: { isSummary: true },
  parameters: stepParameters({
    patternApprovalType: '',
    instrumentCategory: '',
    newSubOptions: 'unrecognized-option',
  }),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Not selected')).toBeVisible();
  },
});

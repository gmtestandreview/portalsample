import preview from '../../../../../.storybook/preview';
import {
  FormProvider,
  useForm,
  useFormContext,
  useWatch,
} from 'react-hook-form';
import { expect, screen, within } from 'storybook/test';
import { withPortalProviders } from '../../../storybook/storybookHarness';
import RhfCertificateNumberLookup from './index';
import { getCertificateSuggestions } from './certificateSuggestions';

const certificateOptions = [
  { id: 'certificate-2', lookupName: 'Alpine Sensor' },
  { id: 'certificate-1', lookupName: 'Alpha Meter' },
];

const CertificateValueProbe = () => {
  const { control } = useFormContext<{
    certificateNumber: string;
    certificateId: string;
  }>();
  const certificateNumber = useWatch({ control, name: 'certificateNumber' });
  const certificateId = useWatch({ control, name: 'certificateId' });

  return (
    <output aria-label='Selected certificate'>
      {certificateNumber}|{certificateId}
    </output>
  );
};

const CertificateLookupWithoutOptions = (
  args: React.ComponentProps<typeof RhfCertificateNumberLookup>,
) => {
  const methods = useForm({
    defaultValues: { certificateNumber: '', certificateId: '' },
  });

  return (
    <FormProvider {...methods}>
      <RhfCertificateNumberLookup {...args} />
    </FormProvider>
  );
};

const meta = preview.meta({
  title: 'Components/Inputs/RhfCertificateNumberLookup',
  component: RhfCertificateNumberLookup,
  decorators: [withPortalProviders],
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          certificateNumber: '',
          certificateId: '',
          certNameOptions: certificateOptions,
        },
      },
    },
  },
  args: {
    name: 'certificateNumber',
    idName: 'certificateId',
    label: 'Certificate number',
    optionsFieldName: 'lookupName',
  },
  render: (args) => (
    <>
      <RhfCertificateNumberLookup {...args} />
      <CertificateValueProbe />
    </>
  ),
});

export const FiltersAndOrdersSuggestions = meta.story({
  render: () => (
    <>
      <RhfCertificateNumberLookup
        name='certificateNumber'
        idName='certificateId'
        label='Certificate number'
        optionsFieldName='lookupName'
      />
      <CertificateValueProbe />
      <output>Certificate suggestions are filtered and sorted.</output>
    </>
  ),
  play: async ({ canvas }) => {
    const baseOptions = [
      { id: '2', lookupName: 'Alpine Sensor', type: 'electrical' },
      { id: '1', lookupName: 'Alpha Meter', type: 'electrical' },
      { id: '3', lookupName: 'Beta Meter', type: 'electrical' },
      { id: '4', lookupName: 'Alchemical Scale', type: 'mass' },
    ];
    const startsWith = getCertificateSuggestions({
      inputValue: 'Al',
      options: baseOptions,
      optionsFieldName: 'lookupName',
      matchType: 'startsWith',
      maxResults: 2,
      parentName: 'category',
      parentValue: 'ELECTRICAL',
      parentOptionsName: 'type',
    });

    await expect(canvas.getByText(/filtered and sorted/)).toBeVisible();
    await expect(startsWith.map((item) => item.lookupName)).toEqual([
      'Alpha Meter',
      'Alpine Sensor',
    ]);

    const includes = getCertificateSuggestions({
      inputValue: 'nmi',
      options: [
        null,
        5,
        {},
        { lookupName: 42 },
        { lookupName: 'NMI Certificate' },
        { lookupName: 'Certificate NMI' },
      ],
      optionsFieldName: 'lookupName',
      matchType: 'includes',
      maxResults: 5,
      parentName: undefined,
      parentValue: 'ignored',
      parentOptionsName: 'type',
    });

    await expect(includes.map((item) => item.lookupName)).toEqual([
      'Certificate NMI',
      'NMI Certificate',
    ]);
    await expect(
      getCertificateSuggestions({
        inputValue: 'a',
        options: baseOptions,
        optionsFieldName: 'lookupName',
        matchType: 'includes',
        maxResults: 5,
        parentName: undefined,
        parentValue: undefined,
        parentOptionsName: undefined,
      }),
    ).toEqual([]);

    const endsWith = getCertificateSuggestions({
      inputValue: 'lab',
      options: [
        { id: '5', lookupName: 'Metrology Lab' },
        { id: '6', lookupName: 'Calibration Room' },
      ],
      optionsFieldName: 'lookupName',
      matchType: 'endsWith',
      maxResults: 5,
      parentName: 'region',
      parentValue: undefined,
      parentOptionsName: 'type',
    });

    await expect(endsWith.map((item) => item.lookupName)).toEqual([
      'Metrology Lab',
    ]);

    await expect(
      getCertificateSuggestions({
        inputValue: 'meter',
        options: baseOptions,
        optionsFieldName: undefined,
        matchType: 'includes',
        maxResults: 5,
        parentName: undefined,
        parentValue: undefined,
        parentOptionsName: undefined,
      }),
    ).toEqual([]);
  },
});

export const SelectsASuggestionAndStoresItsId = meta.story({
  play: async ({ canvas, userEvent: storyUserEvent }) => {
    const combobox = canvas.getByRole('combobox');
    await storyUserEvent.type(combobox, 'Al');
    const option = await screen.findByRole('option', { name: /Alpha Meter/ });
    await storyUserEvent.click(option);
    await expect(
      canvas.getByLabelText('Selected certificate'),
    ).toHaveTextContent('Alpha Meter|certificate-1');
  },
});

export const EscapeDismissesSuggestionsUntilTheSearchChanges = meta.story({
  play: async ({ canvas, userEvent: storyUserEvent }) => {
    const combobox = canvas.getByRole('combobox');
    await storyUserEvent.type(combobox, 'Al');
    await screen.findByRole('option', { name: /Alpha Meter/ });
    await storyUserEvent.keyboard('{Escape}');
    await expect(screen.queryByRole('option')).not.toBeInTheDocument();
    await storyUserEvent.type(combobox, 'p');
    await expect(
      await screen.findByRole('option', { name: /Alpha Meter/ }),
    ).toBeVisible();
  },
});

export const SummaryDisplaysTheSelectedCertificate = meta.story({
  args: { isSummary: true },
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          certificateNumber: 'NMI 123',
          certificateId: 'certificate-1',
          certNameOptions: certificateOptions,
        },
      },
    },
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('NMI 123')).toBeVisible();
  },
});

export const UsesFallbacksForOptionalLookupProps = meta.story({
  render: (args) => <CertificateLookupWithoutOptions {...args} />,
  args: {
    label: undefined,
    optionsFieldName: undefined,
    placeholder: 'Search certificates',
    inlineHelpTitle: 'Certificate help',
    inlineHelp: 'Enter at least two characters.',
  },
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          certificateNumber: '',
          certificateId: '',
          certNameOptions: undefined,
        },
      },
    },
  },
  play: async ({ canvas, userEvent: storyUserEvent }) => {
    const combobox = canvas.getByRole('combobox', {
      name: 'Certificate number',
    });
    await expect(combobox).toHaveAttribute(
      'placeholder',
      'Search certificates',
    );
    await expect(canvas.getByText('Certificate help')).toBeVisible();
    await storyUserEvent.type(combobox, 'Al');
    await expect(combobox).toHaveValue('Al');
    await expect(screen.queryByRole('option')).not.toBeInTheDocument();
  },
});

export const MapsRecordsWithoutLookupNamesOrIds = meta.story({
  args: { optionsFieldName: 'display' },
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          certificateNumber: '',
          certificateId: '',
          certNameOptions: [{ display: 'Alpine Sensor' }],
        },
      },
    },
  },
  play: async ({ canvas, userEvent: storyUserEvent }) => {
    await storyUserEvent.type(canvas.getByRole('combobox'), 'Al');
    await expect(await screen.findByRole('option')).toBeVisible();
  },
});

import preview from '../../../../../.storybook/preview';
import { useForm, FormProvider } from 'react-hook-form';
import { expect, screen, userEvent } from 'storybook/test';
import RhfOrganisationNameLookup from './index';
import { getFilteredSuggestions } from './suggestionUtils';
import { omitKeys } from '../../../utils/omitKeys';

interface LookupValues {
  businessOrTradingName: string;
  measurementCategory: string;
  orgNameOptions: Record<string, unknown>[] | null | undefined;
}

interface LookupStoryProps extends React.ComponentProps<
  typeof RhfOrganisationNameLookup
> {
  provideOptions?: boolean;
}

const LookupStory = ({ provideOptions = true, ...props }: LookupStoryProps) => {
  const methods = useForm<LookupValues>({
    defaultValues: {
      businessOrTradingName: '',
      measurementCategory: 'electrical',
      ...(provideOptions
        ? {
            orgNameOptions: [
              {
                tradingName: 'Acme Instruments',
                measurementCategory: 'electrical',
              },
              {
                tradingName: 'Acme Measurement Services',
                measurementCategory: 'mass',
              },
              { tradingName: 42 },
              { name: 'Acme Missing Trading Name' },
            ],
          }
        : { orgNameOptions: null }),
    },
  });

  return (
    <FormProvider {...methods}>
      <form>
        <RhfOrganisationNameLookup {...props} />
      </form>
    </FormProvider>
  );
};

const meta = preview.meta({
  title: 'Components/Inputs/RhfOrganisationNameLookup',
  component: RhfOrganisationNameLookup,
  render: (args) => <LookupStory {...args} />,
  args: {
    name: 'businessOrTradingName',
    label: 'Business or trading name',
    placeholder: 'Enter the business or trading name',
    optionsFieldName: 'tradingName',
  },
});

export const Default = meta.story({
  play: async () => {
    const input = screen.getByRole('combobox', {
      name: 'Business or trading name',
    });
    await userEvent.type(input, 'Acme');

    const firstSuggestion = await screen.findByRole('option', {
      name: /Acme Instruments/,
    });
    await expect(firstSuggestion).toBeVisible();
    await userEvent.click(firstSuggestion);

    await expect(input).toHaveValue('Acme Instruments');
  },
});

export const PrefixMatching = meta.story({
  args: { matchType: 'startsWith' },
  play: async () => {
    const input = screen.getByRole('combobox', {
      name: 'Business or trading name',
    });
    await userEvent.type(input, 'Ac');

    await expect(
      await screen.findByRole('option', { name: /Acme Instruments/ }),
    ).toBeVisible();
  },
});

export const SuffixMatching = meta.story({
  args: { matchType: 'endsWith' },
  play: async () => {
    const input = screen.getByRole('combobox', {
      name: 'Business or trading name',
    });
    await userEvent.type(input, 'ces');

    await expect(
      await screen.findByRole('option', { name: /Acme Measurement Services/ }),
    ).toBeVisible();
    await expect(
      screen.queryByRole('option', { name: /Acme Instruments/ }),
    ).toBeNull();
  },
});

export const ParentOptionsFilterSuggestions = meta.story({
  args: {
    parentName: 'measurementCategory',
    parentOptionsName: 'measurementCategory',
  },
  play: async () => {
    const input = screen.getByRole('combobox', {
      name: 'Business or trading name',
    });
    await userEvent.type(input, 'Acme');

    await expect(
      await screen.findByRole('option', { name: /Acme Instruments/ }),
    ).toBeVisible();
    await expect(
      screen.queryByRole('option', { name: /Acme Measurement Services/ }),
    ).toBeNull();
  },
});

export const ShortSearchTermShowsNoSuggestions = meta.story({
  play: async () => {
    const input = screen.getByRole('combobox', {
      name: 'Business or trading name',
    });
    await userEvent.type(input, 'A');

    await expect(input).toHaveValue('A');
    await expect(screen.queryByRole('option')).toBeNull();
    await expect(
      getFilteredSuggestions({
        inputValue: 'A',
        options: [],
        optionsFieldName: 'tradingName',
      }),
    ).toEqual([]);
  },
});

export const EscapeDismissesTheCurrentSuggestions = meta.story({
  play: async () => {
    const input = screen.getByRole('combobox', {
      name: 'Business or trading name',
    });
    await userEvent.type(input, 'Acme');
    await screen.findByRole('option', { name: /Acme Instruments/ });
    await userEvent.keyboard('{Escape}');

    await expect(screen.queryByRole('listbox')).toBeNull();
    await expect(input).toHaveValue('Acme');
  },
});

export const MissingOptionsShowNoSuggestions = meta.story({
  render: () => (
    <LookupStory
      provideOptions={false}
      name='businessOrTradingName'
      label='Business or trading name'
      optionsFieldName='tradingName'
    />
  ),
  play: async () => {
    const input = screen.getByRole('combobox', {
      name: 'Business or trading name',
    });
    await userEvent.type(input, 'Acme');
    await expect(input).toHaveValue('Acme');
    await expect(screen.queryByRole('option')).toBeNull();
  },
});

export const UsesDefaultLabel = meta.story({
  render: (args) => {
    return <LookupStory {...omitKeys(args, 'label')} />;
  },
  play: async () => {
    await expect(
      screen.getByRole('combobox', { name: 'Organisation name' }),
    ).toBeVisible();
  },
});

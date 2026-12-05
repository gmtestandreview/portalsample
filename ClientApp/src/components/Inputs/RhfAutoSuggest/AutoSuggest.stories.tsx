import preview from '../../../../../.storybook/preview';
import { expect, fn, mocked, screen, userEvent, within } from 'storybook/test';
import RhfAutoSuggest from './index';
import RhfAutoSuggestContainer from './RhfAutoSuggestContainer';
import { withPortalProviders } from '../../../storybook/storybookHarness';

const meta = preview.meta({
  title: 'Components/Inputs/AutoSuggest',
  component: RhfAutoSuggest,
  subcomponents: { RhfAutoSuggestContainer },
  decorators: [withPortalProviders],
});

export const WithSuggestions = meta.story({
  args: {
    name: 'suburb',
    label: 'Suburb',
    getOptions: () =>
      Promise.resolve([
        { id: 'opt-1', displayText: 'Sydney NSW', value: 'sydney-nsw' },
        {
          id: 'opt-2',
          displayText: 'Sydney Olympic Park NSW',
          value: 'sydney-olympic-park-nsw',
        },
        {
          id: 'opt-3',
          displayText: 'Sydney Airport NSW',
          value: 'sydney-airport-nsw',
        },
      ]),
    onSelectedOption: fn(),
    placeholder: 'Type to search...',
  },
  parameters: {
    portal: {
      rhf: {
        defaultValues: { suburb: '' },
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();
    const input = canvas.getByRole('combobox', { name: /suburb/i });
    await user.type(input, 'syd');
    const combobox = canvas.getByRole('combobox');

    await expect(combobox).toBeVisible();
    // Typing kicks off the async getOptions; asserting only that the combobox is still
    // visible passes before the results arrive, so React Aria opened its popover and
    // committed the option list after the story had ended. Queried through `screen`
    // rather than `canvas` because the popover renders in a portal, outside the canvas.
    // The accessible name carries the positional announcement AutoSuggestOptions builds,
    // "<displayText> (<n> of <total>)", not the bare display text.
    await expect(
      await screen.findByRole('option', {
        name: 'Sydney Olympic Park NSW (2 of 3)',
      }),
    ).toBeVisible();

    // Escape closes the suggestion list. Asserting it also leaves the combobox settled
    // before Storybook unmounts the story: left open, React Aria committed a
    // ComboBoxInner update during the next story in the file.
    await user.keyboard('{Escape}');

    await expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  },
});

export const EmptyState = meta.story({
  args: {
    name: 'suburb',
    label: 'Suburb',
    getOptions: () => Promise.resolve([]),
    onSelectedOption: fn(),
    placeholder: 'Type to search...',
  },
  parameters: {
    portal: {
      rhf: {
        defaultValues: { suburb: '' },
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();
    const input = canvas.getByRole('combobox', { name: /suburb/i });
    await user.type(input, 'xyz');

    await expect(input).toHaveValue('xyz');

    const noResult = await canvas.findByText(/no matches found/i);

    await expect(noResult).toBeVisible();
  },
});

export const SearchFailure = meta.story({
  args: {
    name: 'suburb',
    label: 'Suburb',
    getOptions: () => Promise.reject(new Error('Lookup failed')),
    onSelectedOption: fn(),
    placeholder: 'Type to search...',
  },
  parameters: {
    portal: {
      rhf: {
        defaultValues: { suburb: '' },
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(
      canvas.getByRole('combobox', { name: /suburb/i }),
      'xyz',
    );

    await expect(
      await canvas.findByText('Results could not be fetched'),
    ).toBeVisible();
  },
});

export const Loading = meta.story({
  name: 'Loading (AutoSuggestContainer)',
  args: {
    name: 'suburb',
    label: 'Suburb (loading state)',
    getOptions: () => Promise.resolve([]),
    onSelectedOption: fn(),
    placeholder: 'Loading...',
  },
  argTypes: {
    id: { table: { disable: true } },
    getOptions: { table: { disable: true } },
    selectedOption: { table: { disable: true } },
    inlineHelp: { table: { disable: true } },
  },
  parameters: {
    portal: {
      rhf: {
        defaultValues: { suburb: '' },
      },
    },
  },
  render: () => (
    <RhfAutoSuggestContainer
      name='suburb'
      label='Suburb (loading state)'
      options={[]}
      loading={true}
      onSearchTermChange={fn()}
      onCancel={fn()}
      onSelectedOption={fn()}
      placeholder='Loading...'
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const loadingText = canvas.getByText(/loading options/i);

    await expect(loadingText).toBeVisible();
  },
});

export const IgnoresFailureFromSupersededSearch = meta.story({
  args: {
    name: 'suburb',
    label: 'Suburb',
    getOptions: fn(),
    onSelectedOption: fn(),
    placeholder: 'Type to search...',
  },
  parameters: {
    portal: { rhf: { defaultValues: { suburb: '' } } },
  },
  play: async ({ args, canvas, userEvent }) => {
    let rejectFirst: ((reason: Error) => void) | undefined;
    mocked(args.getOptions)
      .mockImplementationOnce(
        () =>
          new Promise((_resolve, reject) => {
            rejectFirst = reject;
          }),
      )
      .mockResolvedValueOnce([
        { id: 'current', displayText: 'Current suburb', value: 'current' },
      ]);
    const input = canvas.getByRole('combobox', { name: /suburb/i });
    await userEvent.type(input, 'syd');
    await expect(args.getOptions).toHaveBeenCalledTimes(1);
    await userEvent.type(input, 'n');
    await expect(args.getOptions).toHaveBeenCalledTimes(2);
    await expect(
      await screen.findByRole('option', { name: 'Current suburb (1 of 1)' }),
    ).toBeVisible();
    rejectFirst?.(new Error('Superseded search failed'));
    await expect(canvas.queryByText('Results could not be fetched')).toBeNull();
  },
});

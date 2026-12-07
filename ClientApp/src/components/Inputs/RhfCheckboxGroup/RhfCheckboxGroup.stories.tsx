import { expect, fn } from 'storybook/test';
import preview from '../../../../../.storybook/preview';
import { withPortalProviders } from '../../../storybook/storybookHarness';
import RhfCheckboxGroup from './index';

const meta = preview.meta({
  title: 'Inputs/RhfCheckboxGroup',
  component: RhfCheckboxGroup,
  decorators: [withPortalProviders],
  parameters: {
    portal: { rhf: { defaultValues: { subjects: ['mass'] } } },
  },
  args: {
    name: 'subjects',
    legend: 'Subjects',
    options: [
      {
        value: 'mass',
        label: 'Mass',
        id: 'mass-choice',
        descriptor: 'Mass reference',
      },
      { value: 'volume', label: 'Volume' },
      { value: 'time', label: 'Time', disabled: true },
    ],
  },
});

export const SelectionAndRemoval = meta.story({
  args: { onChange: fn() },
  play: async ({ canvas, userEvent, args }) => {
    const mass = canvas.getByRole('checkbox', { name: /mass/i });
    const volume = canvas.getByRole('checkbox', { name: /volume/i });

    await expect(mass).toBeChecked();
    await expect(canvas.getByText('Mass reference')).toBeVisible();
    await expect(volume).not.toBeChecked();
    await userEvent.click(volume);
    await expect(volume).toBeChecked();
    await expect(args.onChange).toHaveBeenCalledWith(['mass', 'volume']);
    await userEvent.click(mass);
    await expect(mass).not.toBeChecked();
    await expect(args.onChange).toHaveBeenLastCalledWith(['volume']);
    await expect(
      canvas.getByRole('checkbox', { name: /time/i }),
    ).toBeDisabled();
  },
});

export const SelectionWithoutCallback = meta.story({
  args: { onChange: undefined },
  play: async ({ canvas, userEvent }) => {
    const volume = canvas.getByRole('checkbox', { name: /volume/i });
    await userEvent.click(volume);
    await expect(volume).toBeChecked();
  },
});

export const NonArrayValueStartsUnselected = meta.story({
  parameters: {
    portal: { rhf: { defaultValues: { subjects: 'mass' } } },
  },
  args: { onChange: undefined },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('checkbox', { name: /mass/i }),
    ).not.toBeChecked();
  },
});

export const SummaryModeHidesTheGroup = meta.story({
  args: { isSummary: true },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('group', { name: 'Subjects' })).toBeNull();
    await expect(canvas.queryByRole('checkbox')).toBeNull();
  },
});

export default meta;

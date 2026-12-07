import preview from '../../../../../.storybook/preview';
import { expect, fn, within } from 'storybook/test';
import { withPortalProviders } from '../../../storybook/storybookHarness';
import RhfRadioButton from './index';

const onChange = fn();

const meta = preview.meta({
  title: 'Components/Inputs/RhfRadioButton',
  component: RhfRadioButton,
  decorators: [withPortalProviders],
  parameters: {
    portal: { rhf: { defaultValues: { contactChoice: 'same' } } },
  },
  args: {
    label: 'Use the saved contact',
    value: 'same',
    id: 'saved-contact',
    name: 'contactChoice',
    onChange,
  },
});

export const Selected = meta.story({
  parameters: {
    portal: { rhf: { defaultValues: { contactChoice: 'different' } } },
  },
  play: async ({ canvas, userEvent }) => {
    const radio = canvas.getByRole('radio', { name: 'Use the saved contact' });

    await expect(radio).not.toBeChecked();
    await userEvent.click(radio);
    await expect(radio).toBeChecked();
    await expect(onChange).toHaveBeenCalledWith('same');
  },
});

export const WithDescriptorAndSubform = meta.story({
  args: {
    descriptor: 'Choose this option to reuse the existing contact.',
    subFormField: <input aria-label='Existing contact email' />,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText('Choose this option to reuse the existing contact.'),
    ).toBeVisible();
    await expect(canvas.getByLabelText('Existing contact email')).toBeVisible();
    await expect(
      canvas.getByRole('radio', { name: /use the saved contact/i }),
    ).toHaveAttribute('aria-controls', 'saved-contact-sub-field');
  },
});

export const UnmatchedStoredValue = meta.story({
  parameters: {
    portal: { rhf: { defaultValues: { contactChoice: { legacy: true } } } },
  },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('radio', {
        name: 'Use the saved contact',
      }),
    ).not.toBeChecked();
  },
});

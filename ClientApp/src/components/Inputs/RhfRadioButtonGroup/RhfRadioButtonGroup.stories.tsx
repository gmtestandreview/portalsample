import preview from '../../../../../.storybook/preview';
import { within, expect, fn, userEvent } from 'storybook/test';
import RhfRadioButtonGroup from '.';
import { withPortalProviders } from '../../../storybook/storybookHarness';

/**
 * React Hook Form counterpart of `RadioButtonGroup`. It must render inside a
 * `FormProvider`; the portal harness supplies one through the `portal.rhf`
 * story parameter.
 */
const meta = preview.meta({
  title: 'Components/Inputs/RhfRadioButtonGroup',
  component: RhfRadioButtonGroup,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'padded',
    portal: {
      rhf: { defaultValues: { contactOption: 'same' } },
    },
  },
  args: {
    legend: 'Invoice contact',
    name: 'contactOption',
    id: 'invoice-contact-option',
    options: [
      {
        id: 'contact-same',
        label: 'Use the request contact',
        value: 'same',
      },
      {
        id: 'contact-different',
        label: 'Use a different contact',
        value: 'different',
      },
    ],
  },
});

export const Default = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();

    await expect(
      canvas.getByLabelText('Use the request contact'),
    ).toBeChecked();

    await user.click(canvas.getByLabelText('Use a different contact'));

    await expect(
      canvas.getByLabelText('Use a different contact'),
    ).toBeChecked();
    await expect(
      canvas.getByLabelText('Use the request contact'),
    ).not.toBeChecked();
  },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByLabelText('Use the request contact'),
    ).toBeDisabled();
    await expect(
      canvas.getByLabelText('Use a different contact'),
    ).toBeDisabled();
  },
});

export const WithInlineHelp = meta.story({
  args: { inlineHelp: 'Invoices are emailed to the chosen contact.' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByText('Invoices are emailed to the chosen contact.'),
    ).toHaveAttribute('id', 'help-invoice-contact-option');
    await expect(
      canvas.getByTestId('fs-invoice-contact-option'),
    ).toHaveAttribute('aria-describedby', 'help-invoice-contact-option');
  },
});

const observeChange = fn();

export const ChangeCallbackReceivesOptionValue = meta.story({
  args: { onChange: observeChange },
  beforeEach() {
    observeChange.mockClear();
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByLabelText('Use a different contact'));
    await expect(observeChange).toHaveBeenCalledWith('different');
  },
});

export const OptionDescriptorAndSubform = meta.story({
  args: {
    options: [
      {
        id: 'contact-same',
        label: 'Use the request contact',
        value: 'same',
      },
      {
        id: 'contact-different',
        label: 'Use a different contact',
        value: 'different',
        descriptor: 'Enter an alternate invoice contact.',
        subFormField: <input aria-label='Alternate invoice email' />,
      },
    ],
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText('Enter an alternate invoice contact.'),
    ).toBeVisible();
    await expect(
      canvas.getByRole('radio', { name: /use a different contact/i }),
    ).toHaveAttribute('aria-controls', 'contact-different-sub-field');
    await expect(
      canvas.getByLabelText('Alternate invoice email'),
    ).toBeInTheDocument();
  },
});

export const OptionCanBeDisabledIndividually = meta.story({
  args: {
    options: [
      { id: 'contact-same', label: 'Use the request contact', value: 'same' },
      {
        id: 'contact-different',
        label: 'Use a different contact',
        value: 'different',
        disabled: true,
      },
    ],
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByLabelText('Use a different contact'),
    ).toBeDisabled();
  },
});

export const SummaryShowsSelectedLabel = meta.story({
  args: { isSummary: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Invoice contact')).toBeVisible();
    await expect(canvas.getByText('Use the request contact')).toBeVisible();
  },
});

export const SummaryWithoutValueIsHidden = meta.story({
  args: { isSummary: true },
  parameters: {
    portal: { rhf: { defaultValues: { contactOption: '' } } },
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText('Invoice contact')).not.toBeInTheDocument();
  },
});

export const SummaryWithUnknownValueUsesFallback = meta.story({
  args: { isSummary: true },
  parameters: {
    portal: { rhf: { defaultValues: { contactOption: 'legacy' } } },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Invoice contact')).toBeVisible();
    await expect(canvas.getByText('No details added')).toBeVisible();
  },
});

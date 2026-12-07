import preview from '../../../../../.storybook/preview';
import { within, expect } from 'storybook/test';
import RhfTextReadOnly from '.';
import { withPortalProviders } from '../../../storybook/storybookHarness';

/** Shows a read-only field using the current React Hook Form value. */
const meta = preview.meta({
  title: 'Components/Inputs/RhfTextReadOnly',
  component: RhfTextReadOnly,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'padded',
    portal: {
      rhf: { defaultValues: { reference: 'NMI-2026-0142' } },
    },
  },
  args: {
    label: 'Reference number',
    name: 'reference',
  },
});

export const Default = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByLabelText('Reference number')).toHaveValue(
      'NMI-2026-0142',
    );
    await expect(canvas.getByLabelText('Reference number')).toHaveAttribute(
      'readOnly',
    );
  },
});

export const WithInlineHelp = meta.story({
  args: { inlineHelp: 'The value is set when the request is created.' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByText('The value is set when the request is created.'),
    ).toBeInTheDocument();
    await expect(
      canvas.getByLabelText('Reference number'),
    ).toHaveAccessibleDescription(
      'The value is set when the request is created.',
    );
  },
});

export const Summary = meta.story({
  args: { isSummary: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByText('NMI-2026-0142')).toBeInTheDocument();
    await expect(canvas.queryByRole('textbox')).not.toBeInTheDocument();
  },
});

import preview from '../../../../../.storybook/preview';
import { expect, userEvent } from 'storybook/test';
import RhfTextAreaInput from '.';
import { withPortalProviders } from '../../../storybook/storybookHarness';

const meta = preview.meta({
  component: RhfTextAreaInput,
  tags: ['!autodocs'],
  decorators: [withPortalProviders],
  parameters: {
    portal: { rhf: { defaultValues: { notes: '  Fragile items  ' } } },
  },
  args: { label: 'Packaging notes', name: 'notes', maxCharacters: 8 },
});

export const HandlesExceededAndTrimmedValues = meta.story({
  play: async ({ canvas }) => {
    const notes = canvas.getByRole('textbox', { name: 'Packaging notes' });
    await expect(canvas.getByText('13 of 8 characters used')).toBeVisible();
    await userEvent.click(notes);
    await userEvent.tab();
    await expect(notes).toHaveValue('Fragile items');
    await userEvent.clear(notes);
    await userEvent.type(notes, 'Careful');
    await userEvent.tab();
    await expect(canvas.getByText('7 of 8 characters used')).toBeVisible();
  },
});

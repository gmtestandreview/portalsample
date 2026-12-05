import preview from '../../../../../.storybook/preview';
import { expect, userEvent } from 'storybook/test';
import RhfTextInput from '.';
import { withPortalProviders } from '../../../storybook/storybookHarness';

const meta = preview.meta({
  component: RhfTextInput,
  tags: ['!autodocs'],
  decorators: [withPortalProviders],
  parameters: {
    portal: {
      rhf: { defaultValues: { organisationName: '  Acme Pty Ltd  ' } },
    },
  },
  args: { label: 'Organisation name', name: 'organisationName' },
});

export const TrimsPaddedValueOnBlur = meta.story({
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Organisation name' });
    await userEvent.click(input);
    await userEvent.tab();
    await expect(input).toHaveValue('Acme Pty Ltd');
  },
});

import preview from '../../../../../.storybook/preview';
import { expect, userEvent } from 'storybook/test';
import RhfTextReadOnly from '.';
import { withPortalProviders } from '../../../storybook/storybookHarness';

const meta = preview.meta({
  component: RhfTextReadOnly,
  tags: ['!autodocs'],
  decorators: [withPortalProviders],
  parameters: {
    portal: { rhf: { defaultValues: { count: 42, blank: '' } } },
  },
});

export const CoversNumericValueAndInlineDetails = meta.story({
  render: () => (
    <>
      <RhfTextReadOnly label='Item count' name='count' value='' type='' />
      <RhfTextReadOnly
        label='Reference'
        name='blank'
        inlineHelp='This reference is fixed.'
        inlineHelpTitle='Reference details'
      />
    </>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Item count')).toHaveValue('42');
    await userEvent.click(canvas.getByText('Reference details'));
    await expect(canvas.getByText('This reference is fixed.')).toBeVisible();
  },
});

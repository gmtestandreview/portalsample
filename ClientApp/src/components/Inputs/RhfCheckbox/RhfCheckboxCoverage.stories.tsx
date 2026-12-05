import preview from '../../../../../.storybook/preview';
import { expect } from 'storybook/test';
import RhfCheckbox from '.';
import { withPortalProviders } from '../../../storybook/storybookHarness';

const meta = preview.meta({
  component: RhfCheckbox,
  tags: ['!autodocs'],
  decorators: [withPortalProviders],
  parameters: {
    portal: { rhf: { defaultValues: { accepted: true, details: true } } },
  },
});

export const CoversCheckedSummaryDescriptorAndSubform = meta.story({
  render: () => (
    <>
      <RhfCheckbox label='Accepted' name='accepted' isSummary />
      <RhfCheckbox
        label='Has details'
        name='details'
        descriptor='Additional details are required.'
        subFormField={<input aria-label='Additional detail' />}
      />
    </>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Yes')).toBeVisible();
    await expect(
      canvas.getByText('Additional details are required.'),
    ).toBeVisible();
    await expect(canvas.getByLabelText('Additional detail')).toBeVisible();
  },
});

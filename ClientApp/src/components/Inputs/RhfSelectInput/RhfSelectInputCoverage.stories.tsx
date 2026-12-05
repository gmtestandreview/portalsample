import preview from '../../../../../.storybook/preview';
import { expect } from 'storybook/test';
import RhfSelectInput from '.';
import { withPortalProviders } from '../../../storybook/storybookHarness';

const OPTIONS = [{ displayText: 'Certificate', value: 1 }];

const meta = preview.meta({
  component: RhfSelectInput,
  tags: ['!autodocs'],
  decorators: [withPortalProviders],
  parameters: {
    portal: { rhf: { defaultValues: { empty: '', readOnly: 1 } } },
  },
});

export const CoversEmptySummaryAndReadOnlyFallback = meta.story({
  render: () => (
    <>
      <RhfSelectInput
        label='Empty summary'
        name='empty'
        options={OPTIONS}
        isSummary
      />
      <RhfSelectInput
        label='Read-only value'
        name='readOnly'
        options={[]}
        readOnly
      />
    </>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.queryByText('Empty summary')).not.toBeInTheDocument();
    await expect(canvas.getByLabelText('Read-only value')).toHaveValue('1');
  },
});

import preview from '../../../../../.storybook/preview';
import { expect } from 'storybook/test';
import FormBannerSlot from '.';
import { withPortalProviders } from '../../../storybook/storybookHarness';

const meta = preview.meta({
  component: FormBannerSlot,
  tags: ['!autodocs'],
  decorators: [withPortalProviders],
});

export const OmitsHiddenBanner = meta.story({
  args: { showBanner: false, title: 'Hidden banner' },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('banner')).not.toBeInTheDocument();
  },
});

export const UsesProvidedBanner = meta.story({
  args: { banner: <div>Provided form banner</div>, showBanner: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Provided form banner')).toBeVisible();
  },
});

export const HidesSaveDraftWhenDisabled = meta.story({
  args: { showBanner: true, canSaveDraft: false, title: 'Request details' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Request details')).toBeVisible();
    await expect(
      canvas.queryByRole('button', { name: 'Save and exit' }),
    ).not.toBeInTheDocument();
  },
});

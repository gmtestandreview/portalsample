import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { withPortalProviders } from '../storybook/storybookHarness';
import PublicLayout from './publicLayout';

const meta = preview.meta({
  component: PublicLayout,
  decorators: [withPortalProviders],
});

export const ShowsPublicPortalChrome = meta.story({
  play: async ({ canvas }) => {
    await expect(await canvas.findByTestId('nmi-header')).toBeVisible();
    await expect(canvas.getByTestId('nmi-footer')).toBeVisible();
  },
});

import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { withPortalProviders } from '../storybook/storybookHarness';
import AuthenticatedLayout from './authenticatedLayout';

const meta = preview.meta({
  component: AuthenticatedLayout,
  decorators: [withPortalProviders],
});

export const ShowsAuthenticatedPortalChrome = meta.story({
  parameters: { portal: { authenticated: true } },
  play: async ({ canvas }) => {
    await expect(await canvas.findByTestId('nmi-header')).toBeVisible();
    await expect(canvas.getByTestId('nmi-footer')).toBeVisible();
  },
});

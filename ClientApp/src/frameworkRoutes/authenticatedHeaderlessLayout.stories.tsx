import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { withPortalProviders } from '../storybook/storybookHarness';
import AuthenticatedHeaderlessLayout from './authenticatedHeaderlessLayout';

const meta = preview.meta({
  component: AuthenticatedHeaderlessLayout,
  decorators: [withPortalProviders],
});

export const HidesPortalChrome = meta.story({
  parameters: { portal: { authenticated: true } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByTestId('nmi-header')).toBeNull();
    await expect(canvas.queryByTestId('nmi-footer')).toBeNull();
  },
});

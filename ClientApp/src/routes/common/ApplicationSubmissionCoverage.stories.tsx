import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { ApplicationType } from '../../api/web-api-client';
import { withPortalProviders } from '../../storybook/storybookHarness';
import ApplicationSubmission from './ApplicationSubmission';

const meta = preview.meta({
  component: ApplicationSubmission,
  decorators: [withPortalProviders],
  args: {
    action: {
      type: 'copy',
      applicationType: ApplicationType.QuoteRequest,
      sourceId: undefined,
    },
    redirectTo: (id: string) => `/request-for-quote/${id}`,
    lifecycle: 'wait-for-account',
  },
});

export const CopyWithoutSourceIdKeepsLoading = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Loading...')).toBeVisible();
  },
});

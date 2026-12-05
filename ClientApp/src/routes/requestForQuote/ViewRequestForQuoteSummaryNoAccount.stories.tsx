import { expect } from 'storybook/test';
import { http, HttpResponse } from 'msw/http';
import preview from '../../../../.storybook/preview';
import { withPortalProviders } from '../../storybook/storybookHarness';
import ViewRequestForQuoteSummary from './viewRequestForQuoteSummary';

const meta = preview.meta({
  component: ViewRequestForQuoteSummary,
  decorators: [withPortalProviders],
  parameters: {
    portal: {
      authenticated: false,
      routePath: '/request-for-quote/:id/view-summary/*',
      initialEntries: ['/request-for-quote/RFQ-1/view-summary'],
    },
  },
  args: { isSubmitted: true },
});

export const NoSignedInAccountKeepsTheSummaryLoading = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Loading...')).toBeVisible();
  },
});

export const StatusFailureKeepsTheSummaryLoading = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/request-for-quote/:id/step-statuses', () =>
        HttpResponse.json({ title: 'Server error' }, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Loading...')).toBeVisible();
  },
});

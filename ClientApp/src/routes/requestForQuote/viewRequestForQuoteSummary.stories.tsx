import preview from '../../../../.storybook/preview';
import { http, HttpResponse } from 'msw/http';
import { within, expect } from 'storybook/test';
import { withPortalProviders } from '../../storybook/storybookHarness';
import ViewRequestForQuoteSummary from './viewRequestForQuoteSummary';

/**
 * `ViewRequestForQuoteSummary` is the read-only summary of a submitted request-for-quote,
 * presented inside the wizard shell. It loads the request's step statuses before
 * rendering the summary; until those statuses resolve it shows a full-screen busy
 * overlay. In Storybook the step-status API is not served, so the story documents that
 * loading state.
 */
const meta = preview.meta({
  title: 'Routes/RequestForQuote/ViewRequestForQuoteSummary',
  component: ViewRequestForQuoteSummary,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'fullscreen',
    portal: {
      authenticated: true,
      routePath: '/request-for-quote/:id/view-summary/*',
      initialEntries: ['/request-for-quote/QR-1/view-summary'],
    },
  },
  args: {
    isSubmitted: true,
  },
});

export const Loading = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByText('Loading...')).toBeVisible();
  },
});

export const LoadedSummaryShowsDashboardNavigation = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/request-for-quote/:id/step-statuses', () =>
        HttpResponse.json([{ status: 'Completed' }]),
      ),
      http.get('/api/request-for-quote/:id/view-summary', () =>
        HttpResponse.json({}),
      ),
    );
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('link', { name: 'Back to dashboard' }),
    ).toBeVisible();
  },
});

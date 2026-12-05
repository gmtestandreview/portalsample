import { http, HttpResponse } from 'msw/http';
import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import RequestForQuote from '.';
import { withPortalProviders } from '../../storybook/storybookHarness';

const APPLICATION_ID = 'RFQ-2024-000777';

const meta = preview.meta({
  component: RequestForQuote,
  decorators: [withPortalProviders],
  parameters: {
    portal: {
      routePath: '/request-for-quote/:id/*',
      initialEntries: [
        `/request-for-quote/${APPLICATION_ID}/organisation-and-contact`,
      ],
      destinationRoutes: [
        { path: '/not-found', element: <h1>Not found destination</h1> },
      ],
    },
  },
});

export const InvalidApplicationIdNavigatesToNotFound = meta.story({
  parameters: {
    portal: {
      initialEntries: [
        '/request-for-quote/invalid_id/organisation-and-contact',
      ],
    },
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('heading', { name: 'Not found destination' }),
    ).toBeVisible();
  },
});

export const MissingMsalAccountKeepsTheWizardLoading = meta.story({
  parameters: {
    portal: {
      authenticated: false,
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Loading...')).toBeVisible();
  },
});

export const StatusRequestFailureNavigatesToNotFound = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/request-for-quote/:id/step-statuses', () =>
        HttpResponse.json({ title: 'Server error' }, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('heading', { name: 'Not found destination' }),
    ).toBeVisible();
  },
});

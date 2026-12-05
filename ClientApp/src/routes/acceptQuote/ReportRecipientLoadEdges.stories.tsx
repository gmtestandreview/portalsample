import preview from '../../../../.storybook/preview';
import { http, HttpResponse } from 'msw';
import { expect } from 'storybook/test';
import ReportRecipient from './reportRecipient';
import { withPortalProviders } from '../../storybook/storybookHarness';

const meta = preview.meta({
  component: ReportRecipient,
  decorators: [withPortalProviders],
  parameters: { layout: 'padded' },
});

export const WithoutQuoteId = meta.story({
  args: { isSummary: true },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { name: 'Report recipient organisation' }),
    ).toBeVisible();
  },
});

export const RequestFails = meta.story({
  args: { id: 'quote-error', isSummary: true },
  beforeEach: ({ msw }) => {
    msw.use(
      http.get('/api/accept-quote/quote-error/report-recipient', () =>
        HttpResponse.json({}, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { name: 'Report recipient organisation' }),
    ).toBeVisible();
  },
});

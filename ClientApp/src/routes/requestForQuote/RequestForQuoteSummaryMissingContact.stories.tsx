import { http, HttpResponse } from 'msw/http';
import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import RequestForQuoteSummary from './requestForQuoteSummary';
import { withPortalProviders } from '../../storybook/storybookHarness';

const meta = preview.meta({
  component: RequestForQuoteSummary,
  decorators: [withPortalProviders],
  parameters: {
    portal: {
      accountDetails: { givenName: '', familyName: '', email: '' },
      routePath: '/request-for-quote/:id/view-summary',
      initialEntries: ['/request-for-quote/RFQ-1/view-summary'],
      rhf: {
        defaultValues: { organisationAndContact: {}, instrumentAndRequest: {} },
      },
    },
  },
  args: { isSubmitted: false },
});

export const IncompleteAccountContactIsOmitted = meta.story({
  beforeEach({ msw }) {
    msw.use(http.get('/api/lookup', () => HttpResponse.json([])));
  },
  play: async ({ canvas }) => {
    // Only the first accordion panel is open by default, so gate on its heading.
    await expect(
      await canvas.findByRole('heading', { name: 'Contact' }),
    ).toBeVisible();
    await expect(canvas.queryByText('taylor.nguyen@example.com')).toBeNull();
  },
});

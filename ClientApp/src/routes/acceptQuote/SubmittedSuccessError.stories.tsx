import preview from '../../../../.storybook/preview';
import { http, HttpResponse } from 'msw';
import { expect } from 'storybook/test';
import { withPortalProviders } from '../../storybook/storybookHarness';
import SubmittedSuccess from './submittedSuccess';

const meta = preview.meta({
  component: SubmittedSuccess,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'fullscreen',
    portal: {
      routePath: '/submitted-success/:id',
      initialEntries: ['/submitted-success/quote-error'],
    },
  },
});

export const PaymentDetailsFailureKeepsConfirmationVisible = meta.story({
  beforeEach: ({ msw }) => {
    msw.use(
      http.get('/api/accept-quote/quote-error/payment-details', () =>
        HttpResponse.json({}, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', {
        name: 'Your accepted quote has been successfully submitted',
      }),
    ).toBeVisible();
  },
});

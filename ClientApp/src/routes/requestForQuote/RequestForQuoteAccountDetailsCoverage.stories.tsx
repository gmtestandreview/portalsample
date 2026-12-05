import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import RequestForQuote from '.';
import { AccountStateCtx } from '../../authentication/accountContext';
import { withPortalProviders } from '../../storybook/storybookHarness';

const APPLICATION_ID = 'RFQ-2024-000777';
const accountStateWithoutDetails = { isLoading: false, details: undefined };

const RequestForQuoteWithoutAccountDetails = () => (
  <AccountStateCtx.Provider value={accountStateWithoutDetails}>
    <RequestForQuote />
  </AccountStateCtx.Provider>
);

const meta = preview.meta({
  component: RequestForQuoteWithoutAccountDetails,
  decorators: [withPortalProviders],
  parameters: {
    portal: {
      routePath: '/request-for-quote/:id/*',
      initialEntries: [
        `/request-for-quote/${APPLICATION_ID}/organisation-and-contact`,
      ],
    },
  },
});

export const MissingAccountDetailsKeepsTheWizardLoading = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Loading...')).toBeVisible();
  },
});

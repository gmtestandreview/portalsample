import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import OrganisationAndContact from './organisationAndContact';
import type { AccountDispatchContext } from '../../authentication/accountContext';
import { withPortalProviders } from '../../storybook/storybookHarness';

const APPLICATION_ID = 'RFQ-2024-000777';
const observed = { show: false, applicationId: '', pathname: '' };
const openBranchSelector: AccountDispatchContext['setShowRFQSelectModal'] = (
  show,
  applicationId,
  pathname,
) => {
  observed.show = show;
  observed.applicationId = applicationId;
  observed.pathname = pathname;
};

const meta = preview.meta({
  component: OrganisationAndContact,
  decorators: [withPortalProviders],
  beforeEach: () => {
    observed.show = false;
    observed.applicationId = '';
    observed.pathname = '';
  },
  parameters: {
    portal: {
      routePath: '/request-for-quote/:id/*',
      initialEntries: [
        `/request-for-quote/${APPLICATION_ID}/organisation-and-contact`,
      ],
      accountDispatch: { setShowRFQSelectModal: openBranchSelector },
      rhf: {
        defaultValues: {
          abn: '12345678901',
          name: 'Calibration Services Pty Ltd',
          businessOrTradingName: 'Calibration Services',
          branchOrLocationName: 'Sydney Laboratory',
          organisationCount: 2,
          isCorrectBranchOrLocation: 'No',
          isPrincipalContact: 'Yes',
          currentContact: {
            firstName: 'Taylor',
            lastName: 'Nguyen',
            email: 'taylor.nguyen@example.com',
          },
          contact: {},
        },
      },
    },
  },
});

export const ChangeBranchOpensTheSelector = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Change branch/location' }),
    );
    await expect(observed).toEqual({
      show: true,
      applicationId: APPLICATION_ID,
      pathname: `/request-for-quote/${APPLICATION_ID}/organisation-and-contact`,
    });
  },
});

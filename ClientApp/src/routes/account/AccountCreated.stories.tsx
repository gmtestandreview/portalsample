import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import AccountCreated from './created';
import { withPortalProviders } from '../../storybook/storybookHarness';
import {
  clearDashboardNotification,
  getDashboardNotification,
  setDashboardNotification,
} from '../../storage/notification';
import { NotificationSeverity } from '../../storage/types';

const meta = preview.meta({
  title: 'Routes/Account/AccountCreated',
  component: AccountCreated,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'fullscreen',
    portal: {
      initialEntries: ['/success-creating-account'],
    },
  },
});

export const ReturnsToServicesAndClearsDashboardNotification = meta.story({
  beforeEach() {
    setDashboardNotification({
      message: 'Previous dashboard notification',
      severity: NotificationSeverity.Information,
    });
    return clearDashboardNotification;
  },
  play: async ({ canvas }) => {
    const servicesLink = await canvas.findByRole('link', {
      name: 'Go to Services We Offer',
    });

    await expect(servicesLink).toHaveAttribute('href', '/services-we-offer');
    await expect(
      canvas.getByText(/create and manage services/iu),
    ).toBeVisible();
    await expect(getDashboardNotification()).toBeUndefined();
  },
});

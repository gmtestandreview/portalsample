import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import {
  clearBranchModalNotification,
  clearDashboardInfoNotification,
  clearDashboardNotification,
  clearGetStartedNotification,
  clearManageAccessNotification,
  clearReportingNotification,
  getBranchModalNotification,
  getDashboardInfoNotification,
  getDashboardNotification,
  getGetStartedNotification,
  getManageAccessNotification,
  getReportingNotification,
  setBranchModalNotification,
  setDashboardInfoNotification,
  setDashboardNotification,
  setGetStartedNotification,
  setManageAccessNotification,
  setReportingNotification,
} from './notification';
import { NotificationSeverity, type Notification } from './types';

const notificationCases = [
  {
    get: getBranchModalNotification,
    set: setBranchModalNotification,
    clear: clearBranchModalNotification,
  },
  {
    get: getDashboardNotification,
    set: setDashboardNotification,
    clear: clearDashboardNotification,
  },
  {
    get: getManageAccessNotification,
    set: setManageAccessNotification,
    clear: clearManageAccessNotification,
  },
  {
    get: getReportingNotification,
    set: setReportingNotification,
    clear: clearReportingNotification,
  },
  {
    get: getGetStartedNotification,
    set: setGetStartedNotification,
    clear: clearGetStartedNotification,
  },
  {
    get: getDashboardInfoNotification,
    set: setDashboardInfoNotification,
    clear: clearDashboardInfoNotification,
  },
];

const assertNotificationCase = async (
  notificationCase: (typeof notificationCases)[number],
  value: Notification,
) => {
  const previous = notificationCase.get();
  try {
    notificationCase.set(value);
    await expect(notificationCase.get()).toEqual(value);
    notificationCase.clear();
    await expect(notificationCase.get()).toBeUndefined();
  } finally {
    if (previous) {
      notificationCase.set(previous);
    } else {
      notificationCase.clear();
    }
  }
};

const assertNotificationCache = async () => {
  const value: Notification = {
    message: 'Coverage notification',
    severity: NotificationSeverity.Information,
  };

  await Promise.all(
    notificationCases.map((notificationCase) =>
      assertNotificationCase(notificationCase, value),
    ),
  );
};

const meta = {
  component: () => (
    <output>Notification cache paths are checked in play.</output>
  ),
  title: 'Storage/Notification cache',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const CoversNotificationCache: Story = {
  play: assertNotificationCache,
};

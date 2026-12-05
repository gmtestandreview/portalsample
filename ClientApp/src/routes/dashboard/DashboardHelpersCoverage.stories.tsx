import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import {
  setInfoNotification,
  setNotification,
  showDashboardMessage,
} from './dashboardShared';

const EmptyDashboardMessages = () => (
  <>
    {showDashboardMessage(null)}
    {setNotification()}
    {setInfoNotification()}
    <p>No dashboard notifications are pending.</p>
  </>
);

const meta = preview.meta({ component: EmptyDashboardMessages });

export const EmptyNotifications = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText('No dashboard notifications are pending.'),
    ).toBeVisible();
  },
});

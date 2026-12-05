import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { clearDashboardInfoNotification } from '../../storage/notification';
import { setInfoNotification } from './dashboardShared';

const EmptyInfoNotification = () => <>{setInfoNotification()}</>;

const meta = preview.meta({
  component: EmptyInfoNotification,
  beforeEach: () => {
    clearDashboardInfoNotification();
  },
});

export const NoInfoNotificationRendersNothing = meta.story({
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
    await expect(canvasElement).toBeEmptyDOMElement();
  },
});

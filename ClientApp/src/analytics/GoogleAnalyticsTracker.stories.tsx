import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import GoogleAnalytics from './GoogleAnalyticsTracker';

const meta = preview.meta({
  component: GoogleAnalytics,
  args: {
    children: <p>Analytics wrapped content</p>,
    anonymizeIp: true,
    testMode: true,
    sendPageView: false,
  },
});

export const RendersContentWithoutPageView = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Analytics wrapped content')).toBeVisible();
  },
});

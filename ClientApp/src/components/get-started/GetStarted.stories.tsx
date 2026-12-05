import preview from '../../../../.storybook/preview';
import { useEffect } from 'react';
import type { ComponentType } from 'react';
import { useLocation } from 'react-router';
import { expect } from 'storybook/test';
import GetStarted from './get-started';
import {
  setGetStartedNotification,
  clearGetStartedNotification,
} from '../../storage/notification';
import { NotificationSeverity } from '../../storage/types';
import { withPortalProviders } from '../../storybook/storybookHarness';

const NotificationDecorator = (Story: ComponentType) => {
  setGetStartedNotification({
    message: 'Your Digital ID has been disconnected. Log in again to continue.',
    severity: NotificationSeverity.Information,
  });

  useEffect(() => {
    return () => {
      clearGetStartedNotification();
    };
  }, []);

  return <Story />;
};

const AuthenticatedLandingPath = () => {
  const { pathname } = useLocation();
  return (
    <>
      <GetStarted />
      <output>{pathname}</output>
    </>
  );
};

const meta = preview.meta({
  title: 'Routes/Home/GetStarted',
  component: GetStarted,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'fullscreen',
    portal: {
      authenticated: false,
      initialEntries: ['/'],
    },
  },
});

export const PublicLanding = meta.story();

export const WithInformationBanner = meta.story({
  decorators: [NotificationDecorator],
});

export const RedirectsAuthenticatedUsers = meta.story({
  parameters: { portal: { authenticated: true, initialEntries: ['/'] } },
  render: () => <AuthenticatedLandingPath />,
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('/dashboard')).toBeVisible();
  },
});

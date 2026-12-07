import preview from '../../../.storybook/preview';
import { InteractionStatus } from '@azure/msal-browser';
import { expect, fn, waitFor, within } from 'storybook/test';
import { withPortalProviders } from '../storybook/storybookHarness';
import AuthenticatedElement from './AuthenticatedElement';

const clearActiveAccount = fn();

const routeErrorParameters = (status: number) => ({
  portal: {
    authenticated: true,
    initialEntries: ['/route-error'],
    routePath: '/protected',
    destinationRoutes: [
      {
        path: '/route-error',
        element: <p>Route error source</p>,
        loader: () => {
          throw Object.assign(
            new Error(status === 404 ? 'Not Found' : 'Server Error'),
            {
              data: null,
              internal: false,
              status,
              statusText: status === 404 ? 'Not Found' : 'Server Error',
            },
          );
        },
      },
      { path: '/not-found', element: <h1>Not found destination</h1> },
      { path: '/server-error', element: <h1>Server error destination</h1> },
    ],
    msalContext: {
      instance: {
        acquireTokenSilent: () =>
          Promise.reject(new Error('Token unavailable')),
        acquireTokenRedirect: () =>
          Promise.reject(new Error('Redirect failed')),
        setActiveAccount: clearActiveAccount,
      },
    },
  },
});

const meta = preview.meta({
  title: 'Authentication/AuthenticatedElement',
  component: AuthenticatedElement,
  decorators: [withPortalProviders],
});

export const ShowsAuthenticatedContent = meta.story({
  parameters: {
    portal: { authenticated: true, initialEntries: ['/protected'] },
  },
  render: () => (
    <AuthenticatedElement>
      <p>Protected account content</p>
    </AuthenticatedElement>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      await within(canvasElement).findByText('Protected account content'),
    ).toBeVisible();
  },
});

export const RendersWithoutPortalChrome = meta.story({
  parameters: { portal: { authenticated: true } },
  render: () => (
    <AuthenticatedElement displayHeaderAndFooter={false}>
      <p>Headerless protected content</p>
    </AuthenticatedElement>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      await within(canvasElement).findByText('Headerless protected content'),
    ).toBeVisible();
  },
});

export const ShowsLoginProgressWhileMsalStarts = meta.story({
  parameters: {
    portal: {
      authenticated: true,
      msalContext: { inProgress: InteractionStatus.Startup },
    },
  },
  render: () => (
    <AuthenticatedElement>
      <p>Protected account content</p>
    </AuthenticatedElement>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      await within(canvasElement).findByText('Logging in...'),
    ).toBeVisible();
  },
});

export const RedirectsAfterAuthenticationFailure = meta.story({
  parameters: {
    portal: {
      authenticated: true,
      msalContext: {
        instance: {
          acquireTokenSilent: () =>
            Promise.reject(new Error('Token unavailable')),
          acquireTokenRedirect: () =>
            Promise.reject(new Error('Redirect failed')),
          setActiveAccount: clearActiveAccount,
        },
      },
    },
  },
  beforeEach: () => clearActiveAccount.mockClear(),
  render: () => (
    <AuthenticatedElement>
      <p>Protected account content</p>
    </AuthenticatedElement>
  ),
  play: async ({ canvas }) => {
    await waitFor(() => expect(clearActiveAccount).toHaveBeenCalledWith(null));
    await expect(canvas.queryByText('Protected account content')).toBeNull();
  },
});

export const RouteNotFoundRedirectsToNotFound = meta.story({
  parameters: routeErrorParameters(404),
  beforeEach: () => clearActiveAccount.mockClear(),
  render: () => (
    <AuthenticatedElement>
      <p>Protected route error content</p>
    </AuthenticatedElement>
  ),
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('heading', { name: 'Not found destination' }),
    ).toBeVisible();
    await waitFor(() => expect(clearActiveAccount).toHaveBeenCalledWith(null));
  },
});

export const OtherRouteErrorsRedirectToServerError = meta.story({
  parameters: routeErrorParameters(500),
  beforeEach: () => clearActiveAccount.mockClear(),
  render: () => (
    <AuthenticatedElement>
      <p>Protected route error content</p>
    </AuthenticatedElement>
  ),
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('heading', { name: 'Server error destination' }),
    ).toBeVisible();
    await waitFor(() => expect(clearActiveAccount).toHaveBeenCalledWith(null));
  },
});

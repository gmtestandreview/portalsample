import preview from '../../../../.storybook/preview';
import ErrorDisplay from '../../components/ErrorBoundary/ErrorDisplay';
import { HttpStatusCode } from '../../types';
import { withPortalProviders } from '../../storybook/storybookHarness';
import {
  createAuthenticatedErrorRoute,
  createPreconditionErrorRoute,
} from './errorRoute';

const AuthenticatedNotFound = createAuthenticatedErrorRoute(
  HttpStatusCode.NotFound,
);
const PreconditionFailed = createPreconditionErrorRoute(
  HttpStatusCode.PreconditionFailed,
);

const meta = preview.meta({
  title: 'FrameworkRoutes/Errors/ErrorRoute',
  component: ErrorDisplay,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'fullscreen',
    portal: {
      authenticated: true,
    },
  },
});

export const AuthenticatedError = meta.story({
  render: () => <AuthenticatedNotFound />,
});

export const PreconditionError = meta.story({
  render: () => <PreconditionFailed />,
});

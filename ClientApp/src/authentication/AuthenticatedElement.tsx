import { InteractionType } from '@azure/msal-browser';
import { MsalAuthenticationTemplate, useMsal } from '@azure/msal-react';
import type { MsalAuthenticationResult } from '@azure/msal-react';
import { isRouteErrorResponse, Navigate, useRouteError } from 'react-router';
import { SeverityLevel } from '@microsoft/applicationinsights-common';
import { authRequest } from './authConfig';
import type { AuthenticatedElementProps } from './types';
import BlockUISpinner from '../components/BlockUISpinner';
import PreConditions from '../routes/preConditions/PreConditions';
import ErrorBoundary from '../components/ErrorBoundary';
import { ai } from '../instrumentation/AppInsightsService';
import AppLogger from '../instrumentation/AppLogger';

const Loading = () => (
  <BlockUISpinner>
    <p>Logging in...</p>
  </BlockUISpinner>
);

const RedirectToHome = ({ error: msalError }: MsalAuthenticationResult) => {
  const { instance } = useMsal();
  const routeError = useRouteError();
  if (isRouteErrorResponse(routeError)) {
    AppLogger.trace(
      `Router error ${routeError.statusText}`,
      SeverityLevel.Error,
    );
    instance.setActiveAccount(null);
    return routeError.status === 404 ? (
      <Navigate to='/not-found' />
    ) : (
      <Navigate to='/server-error' />
    );
  }

  AppLogger.error('MSAL Error', msalError as Error);
  instance.setActiveAccount(null);
  return <Navigate to='/' />;
};

const AuthenticatedElement = ({
  children,
  displayHeaderAndFooter = true,
}: Readonly<AuthenticatedElementProps>) => (
  <PreConditions displayHeaderAndFooter={displayHeaderAndFooter}>
    <MsalAuthenticationTemplate
      interactionType={InteractionType.Redirect}
      authenticationRequest={authRequest}
      loadingComponent={Loading}
      errorComponent={RedirectToHome}
    >
      <ErrorBoundary appInsights={ai.reactPlugin}>{children}</ErrorBoundary>
    </MsalAuthenticationTemplate>
  </PreConditions>
);

export default AuthenticatedElement;

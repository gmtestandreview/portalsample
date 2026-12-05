import type { ReactNode } from 'react';
import { SeverityLevel } from '@microsoft/applicationinsights-common';
import type { ReactPlugin } from '@microsoft/applicationinsights-react-js';
import { ErrorBoundary as ReactErrorBoundary } from 'react-error-boundary';
import type { FallbackProps } from 'react-error-boundary';
import type { ProblemDetails } from '../../api/web-api-client';
import ErrorDisplay from './ErrorDisplay';
import { HttpStatusCode } from '../../types';

export interface ErrorBoundaryProps {
  // Nullable by contract: createTelemetryService returns a null reactPlugin
  // whenever the App Insights connection string is missing or dummy, so every
  // environment without telemetry configured passes null here.
  appInsights: ReactPlugin | null;
  children: ReactNode;
}

const ErrorFallback = ({ error }: Readonly<FallbackProps>) => {
  const details = error as ProblemDetails;
  const status = details.status ?? HttpStatusCode.InternalServerError;
  return <ErrorDisplay status={status} />;
};

/** Catches rendering errors in child components and displays a fallback. */
const ErrorBoundary = ({
  appInsights,
  children,
}: Readonly<ErrorBoundaryProps>) => (
  <ReactErrorBoundary
    FallbackComponent={ErrorFallback}
    onError={(error, info) => {
      // The boundary is the last line of defence - it must render its
      // fallback even when there is nowhere to report the exception.
      // react-error-boundary v6 types the caught value as `unknown`, but
      // trackException requires an Error, so normalise non-Error throws.
      const exception =
        error instanceof Error ? error : new Error(String(error));
      appInsights?.getAppInsights().trackException({
        exception,
        severityLevel: SeverityLevel.Error,
        properties: { ...info },
      });
    }}
  >
    {children}
  </ReactErrorBoundary>
);

export default ErrorBoundary;

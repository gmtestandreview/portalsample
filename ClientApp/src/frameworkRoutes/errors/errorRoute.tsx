import ErrorDisplay from '../../components/ErrorBoundary/ErrorDisplay';
import PreConditions from '../../routes/preConditions/PreConditions';
import type { HttpStatusCode } from '../../types';

// Each factory binds the returned component to a named const so it keeps a
// stable `.name` (React DevTools, error stacks); a bare returned arrow is anonymous.
export const createAuthenticatedErrorRoute = (status: HttpStatusCode) => {
  const AuthenticatedErrorRoute = () => <ErrorDisplay status={status} />;
  return AuthenticatedErrorRoute;
};

export const createPreconditionErrorRoute = (status: HttpStatusCode) => {
  const PreconditionErrorRoute = () => (
    <PreConditions displayHeaderAndFooter>
      <ErrorDisplay status={status} />
    </PreConditions>
  );
  return PreconditionErrorRoute;
};

import type { ReactNode } from 'react';
import { Navigate } from 'react-router';
import getUnexpectedErrorRoute from '../common/errorRoutes';
import { showDashboardMessage } from './dashboardShared';
import { DashboardPageLayout } from './dashboard.sections';

interface DashboardRouteProps {
  errorStatus: {
    hasError: boolean;
    status: number;
  };
  isModalOpen: boolean;
  dashboardMessage: React.JSX.Element | null;
  dashboardInfoMessage: React.JSX.Element | null;
  organisationSummary: ReactNode;
  renderContent: () => ReactNode;
}

export const renderDashboardRoute = ({
  errorStatus,
  isModalOpen,
  dashboardMessage,
  dashboardInfoMessage,
  organisationSummary,
  renderContent,
}: DashboardRouteProps) => {
  if (errorStatus.hasError) {
    return <Navigate to={getUnexpectedErrorRoute(errorStatus.status)} />;
  }

  return (
    <DashboardPageLayout
      isModalOpen={isModalOpen}
      dashboardMessage={showDashboardMessage(dashboardMessage)}
      dashboardInfoMessage={showDashboardMessage(dashboardInfoMessage)}
      organisationSummary={organisationSummary}
    >
      {renderContent()}
    </DashboardPageLayout>
  );
};

import preview from '../../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { DashboardTab } from '../../components/SearchFilter/types';
import { PaDashboardItemStatus } from '../common/enums';
import { RequestTabContent } from './dashboard-ta.sections';

const meta = preview.meta({
  title: 'Routes/Dashboard/Request tab content',
  component: () => (
    <RequestTabContent
      requests={[
        {
          referenceId: 'PA-2024-0001',
          portalReferenceId: 'P-0001',
          title: 'Coverage request',
          status: PaDashboardItemStatus.PaDraft,
          statusDetail: 'Draft',
          summary: 'A draft request shown without saved filters.',
          appliedFor: 'Class II',
          assessedAs: '',
          lastUpdated: '2024-03-28T09:00:00Z',
          unreadMessageCount: 0,
        },
      ]}
      isModalOpen={false}
      isDataLoading={false}
      userAcceptedTermsOfUse
      currentPage={1}
      totalPages={1}
      activeTab={DashboardTab.Requests}
      initialFilters={undefined}
      setDeleteSuccess={fn()}
      onPageChange={fn()}
    />
  ),
});

export const UsesActiveTabWithoutSavedFilters = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { name: 'Coverage request' }),
    ).toBeVisible();
  },
});

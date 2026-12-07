import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { DashboardTab } from '../../components/SearchFilter/types';
import { PatternApprovalDashboard } from './types';

interface DashboardTypesPreviewProps {
  initial?: Partial<PatternApprovalDashboard>;
}

const DashboardTypesPreview = ({ initial }: DashboardTypesPreviewProps) => {
  const dashboard = new PatternApprovalDashboard(initial);
  return <output>{JSON.stringify(dashboard)}</output>;
};

const meta = preview.meta({ component: DashboardTypesPreview });

export const UsesDefaultFilterValues = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText(/"filterStatusType":"allStatuses"/),
    ).toBeVisible();
    await expect(canvas.getByText(/"filterActiveTab":"drafts"/)).toBeVisible();
  },
});

export const PreservesProvidedFilterValues = meta.story({
  args: {
    initial: {
      filterStatusType: 'Completed',
      filterYearType: '2024',
      filterSortOrder: 'ascending',
      filtersChanged: true,
      filterCurrentPage: 4,
      filterActiveTab: DashboardTab.Requests,
      filterSearchText: 'Scale',
    },
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText(/"filterStatusType":"Completed"/),
    ).toBeVisible();
    await expect(
      canvas.getByText(/"filterActiveTab":"requests"/),
    ).toBeVisible();
  },
});

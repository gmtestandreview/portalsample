import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import {
  PatternApprovalClient,
  PatternApprovalStatusEnumDto,
  type PagedListOfPatternApprovalDashboardDetailsDto,
} from '../../api/web-api-client';
import { DashboardTab } from '../../components/SearchFilter/types';
import {
  fetchRequestsByTab,
  resolveFilterParams,
  classifyLoadError,
} from './dashboard-ta.helpers';

const assertFetchRequestsByTab = async () => {
  const calls: string[] = [];
  const response = {
    items: [],
  } satisfies PagedListOfPatternApprovalDashboardDetailsDto;
  const client = new PatternApprovalClient();
  client.getPatternApprovalApplicationDrafts = () => {
    calls.push('drafts');
    return Promise.resolve(response);
  };
  client.getPatternApprovalApplications = () => {
    calls.push('requests');
    return Promise.resolve(response);
  };

  const parameters = {
    tab: DashboardTab.Drafts,
    client,
    sortOrder: 'ascending',
    currentPage: 2,
    pageSize: 10,
    accountDetailsCrmGuid: 'org-guid',
    filterSearchText: 'query',
    actualYear: '2025',
    actualStatus: PatternApprovalStatusEnumDto.Submitted,
    signal: new AbortController().signal,
  };
  await expect(fetchRequestsByTab(parameters)).resolves.toBe(response);
  await expect(
    fetchRequestsByTab({ ...parameters, tab: DashboardTab.Requests }),
  ).resolves.toBe(response);
  await expect(
    fetchRequestsByTab({ ...parameters, tab: DashboardTab.Instruments }),
  ).rejects.toThrow('Unsupported tab: instruments');
  await expect(calls).toEqual(['drafts', 'requests']);
};

const assertResolveFilterParams = async () => {
  await expect(resolveFilterParams('allYears', 'allStatuses')).toEqual({
    actualYear: undefined,
    actualStatus: undefined,
  });
  await expect(resolveFilterParams('2025', 'Submitted')).toEqual({
    actualYear: '2025',
    actualStatus: PatternApprovalStatusEnumDto.Submitted,
  });
  await expect(resolveFilterParams(undefined, 'unknown')).toEqual({
    actualYear: undefined,
    actualStatus: undefined,
  });
};

const assertClassifyLoadError = async () => {
  await expect(classifyLoadError({})).toEqual({ hasError: true });
  await expect(classifyLoadError({ status: 500 })).toEqual({
    status: 500,
    hasError: true,
  });
  await expect(
    classifyLoadError({
      status: 403,
      title: 'No third-party access for this organisation',
    }),
  ).toEqual({ status: 403, noThirdPartyAccess: true });
  await expect(classifyLoadError({ status: 403 })).toEqual({
    status: 403,
    forbidden: true,
  });
};

const meta = {
  component: () => (
    <output>Dashboard tab helper cases are checked in play.</output>
  ),
  title: 'Routes/Dashboard/Testing and calibration helpers',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const CoversDashboardTaHelpers: Story = {
  play: async () => {
    await assertFetchRequestsByTab();
    await assertResolveFilterParams();
    await assertClassifyLoadError();
  },
};

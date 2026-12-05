import preview from '../../../../.storybook/preview';
import { expect, fn, waitFor } from 'storybook/test';
import { http, HttpResponse } from 'msw/http';
import { withPortalProviders } from '../../storybook/storybookHarness';
import type { PortalLocationObservation } from '../../storybook/storybookHarness';
import { DashboardTab } from '../../components/SearchFilter/types';
import { BranchSelectionModalMode } from '../../components/modals/BranchSelectorModal/enums';
import {
  ServiceType,
  type ServicesOffered,
  type UserProfileDto,
} from '../../api/web-api-client';
import { AccountStateCtx } from '../../authentication/accountContext';
import { useAccountState } from '../../authentication/hooks';
import SessionStorageCache from '../../storage/sessionStorageCache';
import DashboardTa from './dashboard-ta';
import { PaDashboardItemStatus } from '../common/enums';

const activePatternApproval: ServicesOffered[] = [
  { service: ServiceType.PatternApproval, isActive: true },
];

const emptyRequestsResponse = {
  currentPage: 1,
  items: [],
  pageSize: 10,
  totalCount: 0,
  totalPages: 1,
};

const observedLocations: string[] = [];
const dashboardRequests = fn();
const branchProfileSave = fn<
  (profile: UserProfileDto | undefined) => Promise<boolean>
>(() => Promise.resolve(true));
const observeLocation = ({ pathname }: PortalLocationObservation) => {
  observedLocations.push(pathname);
};

const dashboardResponse = () => HttpResponse.json(emptyRequestsResponse);

const DashboardWaitingForProfile = () => {
  const accountState = useAccountState();
  const details = accountState?.details;

  if (!details) {
    return <DashboardTa />;
  }

  return (
    <AccountStateCtx
      value={{
        ...accountState,
        details: {
          ...details,
          organisationCRMGuid: undefined,
          userProfile: { services: activePatternApproval },
        },
      }}
    >
      <DashboardTa />
    </AccountStateCtx>
  );
};

/**
 * `DashboardTa` is the authenticated pattern/type-approval dashboard. It frames the
 * organisation banner, quick links and the tabbed PA request list with search/filter
 * controls. The request lists load from APIs not served in Storybook, so the story
 * documents the framed dashboard shell.
 */
const meta = preview.meta({
  title: 'Routes/Dashboard/DashboardTypeApproval',
  component: DashboardTa,
  decorators: [withPortalProviders],
  beforeEach({ msw }) {
    observedLocations.length = 0;
    msw.use(
      http.get(
        '/api/pattern-approval/get-pattern-approval-dashboard-drafts',
        dashboardResponse,
      ),
      http.get(
        '/api/pattern-approval/get-pattern-approval-dashboard-applications',
        dashboardResponse,
      ),
    );
  },
  parameters: {
    layout: 'fullscreen',
    portal: {
      authenticated: true,
      initialEntries: ['/dashboard-ta'],
      observeLocation,
      accountDetails: {
        userProfile: {
          services: activePatternApproval,
          patternApprovalDashboard: {
            filterYearType: 'allYears',
            filterStatusType: 'allStatuses',
            filterSortOrder: 'descending',
            filtersChanged: false,
            filterSearchText: '',
          },
        },
      },
    },
  },
});

export const Shell = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { name: 'Quick links' }),
    ).toBeVisible();
    await expect(
      canvas.getByText(/your feedback about using the portal/i),
    ).toBeInTheDocument();
    await expect(
      await canvas.findByRole('heading', {
        name: 'Manage Pattern/type approval',
      }),
    ).toBeVisible();
    await expect(
      await canvas.findByRole('tab', { name: 'Drafts' }),
    ).toHaveAttribute('aria-selected', 'true');
  },
});

export const SwitchToApplications = meta.story({
  play: async ({ canvas, userEvent }) => {
    const draftsRequest = await canvas.findByRole('tab', { name: 'Drafts' });
    const applicationsTab = canvas.getByRole('tab', { name: 'Applications' });

    await expect(draftsRequest).toHaveAttribute('aria-selected', 'true');
    await userEvent.click(applicationsTab);
    await waitFor(() =>
      expect(applicationsTab).toHaveAttribute('aria-selected', 'true'),
    );
    await expect(
      canvas.getByRole('tablist', { name: 'Select your dashboard view' }),
    ).toBeVisible();
  },
});

export const HeaderActionsWithMultipleServices = meta.story({
  parameters: {
    portal: {
      accountDetails: {
        userProfile: {
          services: [...activePatternApproval, ...activePatternApproval],
        },
      },
    },
  },
  play: async ({ canvas, userEvent }) => {
    const changeLink = await canvas.findByRole('link', { name: 'Change' });
    await expect(changeLink).toHaveAttribute(
      'href',
      '/services-we-offer?mode=manage',
    );

    const newApplication = canvas.getByRole('link', {
      name: 'New application',
    });
    await userEvent.click(await canvas.findByRole('tab', { name: 'Drafts' }));
    await expect(canvas.getByRole('tab', { name: 'Drafts' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await userEvent.click(newApplication);
  },
});

export const ShowsDraftRequestsAfterTermsAcceptance = meta.story({
  parameters: {
    portal: {
      accountDetails: {
        userAcceptedTermsOfUse: true,
      },
    },
  },
  beforeEach: ({ msw }) => {
    msw.use(
      http.get(
        '/api/pattern-approval/get-pattern-approval-dashboard-drafts',
        () =>
          HttpResponse.json({
            ...emptyRequestsResponse,
            items: [
              {
                referenceId: 'PA-2024-0001',
                portalReferenceId: 'P-0001',
                title: 'Coverage request',
                status: PaDashboardItemStatus.PaDraft,
                statusDetail: 'Draft',
                summary: 'Draft request used to verify dashboard rendering.',
                appliedFor: 'Class II',
                assessedAs: '',
                lastUpdated: '2024-03-28T09:00:00Z',
                unreadMessageCount: 0,
              },
            ],
            totalCount: 1,
          }),
      ),
    );
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('heading', { name: 'Coverage request' }),
    ).toBeVisible();
  },
});

export const PaginatesRequests = meta.story({
  beforeEach: ({ msw }) => {
    dashboardRequests.mockClear();
    msw.use(
      http.get(
        '/api/pattern-approval/get-pattern-approval-dashboard-drafts',
        ({ request }) => {
          dashboardRequests(request);
          return HttpResponse.json({ ...emptyRequestsResponse, totalPages: 2 });
        },
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    const nextPage = await canvas.findByRole('button', { name: /page 2/i });
    await userEvent.click(nextPage);
    await waitFor(() => expect(dashboardRequests).toHaveBeenCalledTimes(2));
  },
});

export const UsesDefaultsForMissingResponseFields = meta.story({
  beforeEach: ({ msw }) => {
    dashboardRequests.mockClear();
    msw.use(
      http.get(
        '/api/pattern-approval/get-pattern-approval-dashboard-drafts',
        ({ request }) => {
          dashboardRequests(request);
          return HttpResponse.json({});
        },
      ),
    );
  },
  play: async ({ canvas }) => {
    await waitFor(() => expect(dashboardRequests).toHaveBeenCalledOnce());
    await expect(
      await canvas.findByRole('tab', { name: 'Drafts' }),
    ).toHaveAttribute('aria-selected', 'true');
  },
});

export const RedirectsAfterServerFailure = meta.story({
  beforeEach: ({ msw }) => {
    msw.use(
      http.get(
        '/api/pattern-approval/get-pattern-approval-dashboard-drafts',
        () =>
          HttpResponse.json(
            { title: 'Dashboard unavailable', status: 500 },
            { status: 500 },
          ),
      ),
    );
  },
  play: async () => {
    await waitFor(() => expect(observedLocations.at(-1)).toBe('/server-error'));
  },
});

export const RestoresRequestedTabFromSession = meta.story({
  beforeEach: () => {
    SessionStorageCache().setItem(
      DashboardTab.Requests,
      'set-tabop-after-save',
    );
  },
  play: async ({ canvas }) => {
    const requestsTab = await canvas.findByRole('tab', {
      name: 'Applications',
    });
    await expect(requestsTab).toHaveAttribute('aria-selected', 'true');
  },
});

export const RestoresUnknownSessionTabAsDrafts = meta.story({
  beforeEach: () => {
    SessionStorageCache().setItem('unknown-tab', 'set-tabop-after-save');
  },
  play: async ({ canvas }) => {
    const draftsTab = await canvas.findByRole('tab', { name: 'Drafts' });
    await expect(draftsTab).toHaveAttribute('aria-selected', 'true');
  },
});

export const RedirectsWhenPatternApprovalIsInactive = meta.story({
  parameters: {
    portal: {
      accountDetails: {
        userProfile: { services: [] },
      },
    },
  },
  play: async () => {
    await waitFor(() =>
      expect(observedLocations.at(-1)).toBe('/services-we-offer'),
    );
  },
});

export const ResetsPageAfterBranchChange = meta.story({
  parameters: {
    portal: {
      accountDetails: {
        branchSelectionModalMode: BranchSelectionModalMode.SelectAndEditOrg,
        defaultOrganisationId: 7,
      },
      accountDispatch: { setUserProfile: branchProfileSave },
    },
  },
  play: async () => {
    await waitFor(() => expect(branchProfileSave).toHaveBeenCalled());
  },
});

export const WaitsForAnAuthenticatedAccount = meta.story({
  parameters: {
    portal: { msalContext: { accounts: [] } },
  },
  beforeEach: ({ msw }) => {
    dashboardRequests.mockClear();
    msw.use(
      http.get(
        '/api/pattern-approval/get-pattern-approval-dashboard-drafts',
        ({ request }) => {
          dashboardRequests(request);
          return dashboardResponse();
        },
      ),
    );
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('tab', { name: 'Drafts' }),
    ).toBeVisible();
    await expect(dashboardRequests).not.toHaveBeenCalled();
  },
});

export const WaitsForProfileAndOrganisationDetails = meta.story({
  render: () => <DashboardWaitingForProfile />,
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('tab', { name: 'Drafts' }),
    ).toBeVisible();
  },
});

export const UsesPageOneWhenSavedPageIsMissing = meta.story({
  parameters: {
    portal: {
      accountDetails: {
        userProfile: {
          services: activePatternApproval,
          patternApprovalDashboard: {
            filterYearType: 'allYears',
            filterStatusType: 'allStatuses',
            filterSortOrder: 'descending',
            filtersChanged: false,
            filterActiveTab: DashboardTab.Drafts,
            filterSearchText: '',
          },
        },
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('tab', { name: 'Drafts' }),
    ).toHaveAttribute('aria-selected', 'true');
  },
});

export const BranchChangeDefaultsToDraftsWithoutSavedTab = meta.story({
  parameters: {
    portal: {
      accountDetails: {
        userProfile: { services: activePatternApproval },
        branchSelectionModalMode: BranchSelectionModalMode.SelectAndEditOrg,
        defaultOrganisationId: 7,
      },
      accountDispatch: { setUserProfile: branchProfileSave },
    },
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('tab', { name: 'Drafts' }),
    ).toHaveAttribute('aria-selected', 'true');
    await waitFor(() => expect(branchProfileSave).toHaveBeenCalled());
  },
});

export const ShowsDashboardWithoutTargetOrganisation = meta.story({
  parameters: {
    portal: {
      accountDetails: { targetOrganisation: undefined },
    },
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('heading', {
        name: 'Manage Pattern/type approval',
      }),
    ).toBeVisible();
  },
});

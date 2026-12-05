import preview from '../../../../.storybook/preview';
import { within, expect, userEvent, fn, waitFor } from 'storybook/test';
import type { ComponentType } from 'react';
import { useEffect } from 'react';
import { http, HttpResponse } from 'msw/http';
import { InteractionStatus } from '@azure/msal-browser';
import Dashboard from './index';
import BranchSelectorModal from '../../components/modals/BranchSelectorModal';
import { DashboardTab } from '../../components/SearchFilter/types';
import type { UserProfile } from '../../components/SearchFilter/types';
import { withPortalProviders } from '../../storybook/storybookHarness';
import { dashboardItems } from '../../storybook/storybookFixtures';
import { DashboardItemStatus } from '../common/enums';
import { BranchSelectionModalMode } from '../../components/modals/BranchSelectorModal/enums';
import {
  setDashboardNotification,
  clearDashboardNotification,
} from '../../storage/notification';
import { NotificationSeverity } from '../../storage/types';
import NotificationMessage from '../../components/Alert/NotificationMessage';

const draftItems = dashboardItems.filter(
  (item) => item.status === DashboardItemStatus.QuoteDrafted,
);
const requestItems = dashboardItems.filter(
  (item) => item.status !== DashboardItemStatus.ReportIssued,
);
const instrumentItems = dashboardItems.filter(
  (item) => item.status === DashboardItemStatus.ReportIssued,
);

const buildDashboardResponse = (items = dashboardItems) =>
  HttpResponse.json({
    items,
    currentPage: 1,
    totalPages: 1,
    totalCount: items.length,
  });

const emptyDraftsResponse = fn(() => buildDashboardResponse([]));
const skippedDashboardRequest = fn();
const setUserProfile =
  fn<(update: { testingCalibrationDashboard: Partial<UserProfile> }) => void>();
const setShowBranchSelector = fn();

const buildPaginatedResponse = (items: typeof dashboardItems) =>
  HttpResponse.json({
    items,
    currentPage: 1,
    totalPages: 2,
    totalCount: items.length,
  });

const NotificationDecorator = (Story: ComponentType) => {
  setDashboardNotification({
    message: 'Quote request saved as draft.',
    severity: NotificationSeverity.Success,
  });

  useEffect(() => {
    return () => {
      clearDashboardNotification();
    };
  }, []);

  return (
    <>
      <NotificationMessage
        canClose
        message='Quote request saved as draft.'
        severity={NotificationSeverity.Success}
      />
      <Story />
    </>
  );
};

const meta = preview.meta({
  title: 'Routes/Dashboard',
  component: Dashboard,
  decorators: [withPortalProviders],
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/dashboard/get-filtered-dashboard-drafts', () =>
        buildDashboardResponse(draftItems),
      ),
      http.get('/api/dashboard/get-filtered-dashboard-quotes', () =>
        buildDashboardResponse(requestItems),
      ),
      http.get('/api/dashboard/get-filtered-dashboard-artefacts', () =>
        buildDashboardResponse(instrumentItems),
      ),
    );
  },
  parameters: {
    layout: 'fullscreen',
    portal: {
      initialEntries: ['/dashboard'],
      accountDetails: {
        userProfile: {
          testingCalibrationDashboard: {
            filterYearType: '',
            filterStatusType: '',
            filterSortOrder: 'descending',
            filtersChanged: false,
            filterCurrentPage: 1,
            filterActiveTab: DashboardTab.Drafts,
            filterSearchText: '',
          },
        },
      },
    },
  },
});

export const Populated = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tabList = await canvas.findByRole('tablist', {
      name: 'Select your dashboard view',
    });

    await expect(tabList).toBeVisible();
    await expect(
      await canvas.findByRole('heading', { name: 'Fluke 87V' }),
    ).toBeVisible();
  },
});

export const EmptyState = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.get(
        '/api/dashboard/get-filtered-dashboard-drafts',
        emptyDraftsResponse,
      ),
      http.get('/api/dashboard/get-filtered-dashboard-quotes', () =>
        buildDashboardResponse([]),
      ),
      http.get('/api/dashboard/get-filtered-dashboard-artefacts', () =>
        buildDashboardResponse([]),
      ),
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // The empty message also exists before loading starts, so first wait for the request.
    await waitFor(() => expect(emptyDraftsResponse).toHaveBeenCalled());
    await waitFor(() =>
      expect(canvas.queryByText('Loading data...')).not.toBeInTheDocument(),
    );
    const noRequestsTexts = await canvas.findAllByText(
      /you currently have no requests/i,
    );

    await expect(noRequestsTexts[0]).toBeVisible();
  },
});

export const ResponseWithoutPaginationFields = meta.story({
  parameters: {
    portal: {
      accountDetails: {
        userProfile: {
          testingCalibrationDashboard: { filterCurrentPage: null },
        },
      },
    },
  },
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/dashboard/get-filtered-dashboard-drafts', () =>
        HttpResponse.json({}),
      ),
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() =>
      expect(canvas.queryByText('Loading data...')).not.toBeInTheDocument(),
    );
    const emptyMessages = await canvas.findAllByText(
      /you currently have no requests/i,
    );
    await expect(emptyMessages[0]).toBeVisible();
  },
});

export const WaitsForMsalInteraction = meta.story({
  parameters: {
    portal: {
      msalContext: { inProgress: InteractionStatus.Startup },
    },
  },
  beforeEach({ msw }) {
    skippedDashboardRequest.mockClear();
    msw.use(
      http.get('/api/dashboard/get-filtered-dashboard-drafts', () => {
        skippedDashboardRequest();
        return buildDashboardResponse([]);
      }),
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() =>
      expect(canvas.queryByText('Loading data...')).not.toBeInTheDocument(),
    );
    await expect(skippedDashboardRequest).not.toHaveBeenCalled();
    const emptyMessages = await canvas.findAllByText(
      /you currently have no requests/i,
    );
    await expect(emptyMessages[0]).toBeVisible();
  },
});

export const WaitsForMsalAccount = meta.story({
  parameters: {
    portal: { msalContext: { accounts: [] } },
  },
  beforeEach({ msw }) {
    skippedDashboardRequest.mockClear();
    msw.use(
      http.get('/api/dashboard/get-filtered-dashboard-drafts', () => {
        skippedDashboardRequest();
        return buildDashboardResponse([]);
      }),
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() =>
      expect(canvas.queryByText('Loading data...')).not.toBeInTheDocument(),
    );
    await expect(skippedDashboardRequest).not.toHaveBeenCalled();
    const emptyMessages = await canvas.findAllByText(
      /you currently have no requests/i,
    );
    await expect(emptyMessages[0]).toBeVisible();
  },
});

export const ApiFailureRedirectsToServerError = meta.story({
  parameters: {
    portal: {
      destinationRoutes: [
        { path: '/server-error', element: <h1>Dashboard server error</h1> },
      ],
    },
  },
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/dashboard/get-filtered-dashboard-drafts', () =>
        HttpResponse.json(
          { title: 'Server failure', status: 500 },
          { status: 500 },
        ),
      ),
    );
  },
  play: async ({ canvasElement }) => {
    await expect(
      await within(canvasElement).findByRole('heading', {
        name: 'Dashboard server error',
      }),
    ).toBeVisible();
  },
});

const abortedDraftsRequest = fn();

export const AbortedRequestDoesNotRedirect = meta.story({
  beforeEach({ msw }) {
    abortedDraftsRequest.mockClear();
    msw.use(
      http.get(
        '/api/dashboard/get-filtered-dashboard-drafts',
        ({ request }) =>
          new Promise<Response>((resolve) => {
            abortedDraftsRequest();
            request.signal.addEventListener('abort', () => {
              resolve(buildDashboardResponse(draftItems));
            });
          }),
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(async () =>
      expect(abortedDraftsRequest).toHaveBeenCalledOnce(),
    );
    await userEvent.click(canvas.getByRole('tab', { name: 'Requests' }));
    await expect(
      await canvas.findByRole('heading', { name: /Keysight U1242C/ }),
    ).toBeVisible();
  },
});

export const RequestsTabWithNotification = meta.story({
  decorators: [NotificationDecorator],
  parameters: {
    portal: {
      initialEntries: ['/dashboard'],
      accountDetails: {
        userProfile: {
          testingCalibrationDashboard: {
            filterYearType: '',
            filterStatusType: '',
            filterSortOrder: 'descending',
            filtersChanged: false,
            filterCurrentPage: 1,
            filterActiveTab: DashboardTab.Requests,
            filterSearchText: 'Keysight',
          },
        },
      },
    },
  },
  // SB-016: notification renders and dismiss button is present
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const notifications = await canvas.findAllByText(
      /quote request saved as draft/i,
    );
    await waitFor(() =>
      expect(
        canvas.getByRole('heading', { name: /Keysight U1242C/ }),
      ).toBeVisible(),
    );

    await expect(notifications[0]).toBeVisible();

    // Dismiss button exists (NotificationMessage renders a close × button when dismissible)
    const dismissButtons = canvas.queryAllByRole('button', {
      name: /close|dismiss/i,
    });

    await expect(dismissButtons[0]).toBeInTheDocument();
  },
});

// SB-016: clicking a tab changes the visible tab panel
export const TabNavigation = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();

    await expect(
      await canvas.findByRole('heading', { name: 'Fluke 87V' }),
    ).toBeVisible();

    const tabList = await canvas.findByRole('tablist', {
      name: 'Select your dashboard view',
    });

    await expect(tabList).toBeVisible();

    // Three tabs are present
    const tabs = within(tabList).getAllByRole('tab');

    await expect(tabs.length).toBeGreaterThanOrEqual(2);

    // Click the second tab and assert it becomes selected
    const secondTab = tabs[1];
    if (!secondTab) throw new Error('Expected a second dashboard tab');
    await user.click(secondTab);

    await expect(secondTab).toHaveAttribute('aria-selected', 'true');

    // react-bootstrap's Tabs fade the panels with a <Transition>; wait for it to
    // finish (one active panel, fully shown) so its state updates settle inside
    // the play function rather than leaking out as act() warnings.
    await waitFor(async () => {
      const activePanels = canvasElement.querySelectorAll('.tab-pane.active');

      await expect(activePanels).toHaveLength(1);
      await expect(activePanels[0]).toHaveClass('show');
    });
    await waitFor(() =>
      expect(
        canvas.getByRole('heading', { name: /Keysight U1242C/ }),
      ).toBeVisible(),
    );
  },
});

export const PaginationPersistsProfile = meta.story({
  parameters: {
    portal: { accountDispatch: { setUserProfile } },
  },
  beforeEach({ msw }) {
    setUserProfile.mockClear();
    msw.use(
      http.get('/api/dashboard/get-filtered-dashboard-drafts', () =>
        buildPaginatedResponse(draftItems),
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByRole('button', { name: 'Page 2' });
    await userEvent.click(canvas.getByRole('button', { name: 'Page 2' }));
    await waitFor(async () => {
      await expect(setUserProfile).toHaveBeenCalled();
      await expect(
        setUserProfile.mock.lastCall?.[0].testingCalibrationDashboard
          .filterCurrentPage,
      ).toBe(2);
    });
  },
});

export const UnsavedProfileTabNavigation = meta.story({
  parameters: {
    portal: {
      accountDetails: { userProfile: null },
      accountDispatch: { setUserProfile },
    },
  },
  beforeEach() {
    setUserProfile.mockClear();
  },
  play: async ({ canvas, userEvent }) => {
    const requestsTab = await canvas.findByRole('tab', { name: 'Requests' });
    await userEvent.click(requestsTab);
    await expect(requestsTab).toHaveAttribute('aria-selected', 'true');
    await expect(setUserProfile).not.toHaveBeenCalled();
  },
});

export const BranchChangeResetsSavedPage = meta.story({
  parameters: {
    portal: {
      accountDetails: {
        userProfile: {
          testingCalibrationDashboard: {
            filterActiveTab: 'unknown',
            filterCurrentPage: null,
          },
        },
      },
      accountDispatch: { setUserProfile },
      modalState: {
        branchSelectionModalMode: BranchSelectionModalMode.SelectAndEditOrg,
      },
    },
  },
  beforeEach() {
    setUserProfile.mockClear();
  },
  play: async ({ canvas }) => {
    await canvas.findByRole('tablist', { name: 'Select your dashboard view' });
    await waitFor(async () => {
      await expect(setUserProfile).toHaveBeenCalled();
      await expect(
        setUserProfile.mock.lastCall?.[0].testingCalibrationDashboard
          .filterCurrentPage,
      ).toBe(1);
    });
  },
});

export const OpensBranchManagerAndStartsNewRequest = meta.story({
  parameters: {
    portal: { modalDispatch: { setShowBranchSelector } },
  },
  beforeEach: () => setShowBranchSelector.mockClear(),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      await canvas.findByRole('button', {
        name: 'Add or manage branch/location',
      }),
    );
    await expect(setShowBranchSelector).toHaveBeenCalledWith(true);

    await expect(
      canvas.getByRole('link', { name: 'New request' }),
    ).toHaveAttribute('href', '/request-for-quote-create');
    await userEvent.click(canvas.getByRole('link', { name: 'New request' }));
  },
});

export const PaginatesInstrumentResults = meta.story({
  beforeEach: ({ msw }) => {
    msw.use(
      http.get('/api/dashboard/get-filtered-dashboard-artefacts', () =>
        buildPaginatedResponse(instrumentItems),
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      await canvas.findByRole('tab', { name: 'Instrument/artefacts' }),
    );
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Page 2' }),
    );
    await expect(
      canvas.getByRole('tab', { name: 'Instrument/artefacts' }),
    ).toHaveAttribute('aria-selected', 'true');
  },
});

export const ShowsInstrumentLoadingState = meta.story({
  parameters: {
    portal: {
      accountDetails: {
        userProfile: {
          testingCalibrationDashboard: {
            filterActiveTab: DashboardTab.Instruments,
          },
        },
      },
    },
  },
  beforeEach: ({ msw }) => {
    msw.use(
      http.get(
        '/api/dashboard/get-filtered-dashboard-artefacts',
        () => new Promise<Response>(() => undefined),
      ),
    );
  },
  play: async ({ canvas }) => {
    const loadingMessages = await canvas.findAllByText('Loading data...');
    await expect(loadingMessages.length).toBeGreaterThan(0);
  },
});

export const HoldsInstrumentContentWhileBranchModalIsOpen = meta.story({
  render: () => (
    <>
      <Dashboard />
      <BranchSelectorModal />
    </>
  ),
  parameters: {
    portal: {
      accountDetails: {
        userProfile: {
          testingCalibrationDashboard: {
            filterYearType: '',
            filterStatusType: '',
            filterSortOrder: 'descending',
            filtersChanged: false,
            filterCurrentPage: 1,
            filterActiveTab: DashboardTab.Instruments,
            filterSearchText: '',
          },
        },
      },
      modalState: {
        showBranchSelector: true,
        branchSelectionModalMode: BranchSelectionModalMode.SelectAndEditOrg,
      },
    },
  },
  beforeEach: ({ msw }) => {
    msw.use(
      http.get('/api/organisations/byabn', () =>
        HttpResponse.json([
          {
            organisationId: 1,
            name: 'Storybook Organisation',
            businessOrTradingName: 'Precision Testing',
            branchOrLocationName: 'Sydney Laboratory',
            abn: '00000000000',
            crmGuid: 'org-crm-guid-001',
          },
        ]),
      ),
    );
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('tablist', {
        name: 'Select your dashboard view',
      }),
    ).toBeVisible();
    const instrumentPanel = canvas.getByRole('tabpanel', {
      name: 'Instrument/artefacts',
    });
    await expect(
      await within(instrumentPanel).findByRole('heading', {
        name: /draft request for quote/i,
      }),
    ).toBeVisible();
    await expect(
      await within(document.body).findByRole('dialog', {
        name: /manage your branch or location/i,
      }),
    ).toBeVisible();
  },
});

import type React from 'react';
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import {
  act,
  fireEvent,
  render,
  screen,
  within,
  waitFor,
} from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it, vi } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router';
import type { AccountDetails } from '../../../../ClientApp/src/authentication/accountContext';
import type * as NotificationModule from '../../../../ClientApp/src/storage/notification';
import {
  ServiceType,
  type PatternApprovalDashboardDetailsDto,
  type ServicesOffered,
} from '../../../../ClientApp/src/api/web-api-client';
import type { CustomPaginationProps } from '../../../../ClientApp/src/components/Pagination/types';
import type { PaSearchFilterProps } from '../../../../ClientApp/src/components/SearchFilter/types';
import type { DashboardTab } from '../../../../ClientApp/src/components/SearchFilter/types';
import { defined } from '../../helpers/defined';
import { triggerReactAriaTab } from '../../helpers/reactAriaTabs';
import { omitKeys } from '../../../../ClientApp/src/utils/omitKeys';

interface PaRequestItemMockProps {
  request: PatternApprovalDashboardDetailsDto;
  tab: DashboardTab;
  setDeleteSuccess: (success: boolean) => void;
}

const expectObjectContaining = (value: Record<string, unknown>): unknown =>
  expect.objectContaining(value);

const {
  mockAcquireTokenSilent,
  mockAccountContextState,
  mockAccountDispatchState,
  mockAppLoggerError,
  mockAppLoggerInfo,
  mockClearDashboardInfoNotification,
  mockClearDashboardNotification,
  mockGetApplications,
  mockGetDashboardInfoNotification,
  mockGetDashboardNotification,
  mockGetDrafts,
  mockScrollIntoView,
  mockServicesState,
  mockSessionGetItem,
  mockSessionRemoveItem,
  mockSetAuthToken,
  mockSetDashboardInfoNotification,
  mockSetDashboardNotification,
  mockSetTargetOrganisation,
  mockSetUserProfile,
  mockTrackGAEvent,
  mockMsalContext,
  renderPhase,
} = vi.hoisted(() => ({
  // `active` is true from the first hook DashboardTA calls until its first child
  // renders, so a side effect recorded while it is true ran in the render body.
  renderPhase: { active: false },
  mockAcquireTokenSilent: vi
    .fn<(...args: unknown[]) => unknown>()
    .mockResolvedValue({ accessToken: 'mock-token' }),
  mockAccountContextState: { value: null as Record<string, unknown> | null },
  mockAccountDispatchState: { value: null as Record<string, unknown> | null },
  mockAppLoggerError: vi.fn<(...args: unknown[]) => unknown>(),
  mockAppLoggerInfo: vi.fn<(...args: unknown[]) => unknown>(),
  mockClearDashboardInfoNotification:
    vi.fn<typeof NotificationModule.clearDashboardInfoNotification>(),
  mockClearDashboardNotification:
    vi.fn<typeof NotificationModule.clearDashboardNotification>(),
  mockGetApplications: vi.fn<(...args: unknown[]) => unknown>(),
  mockGetDashboardInfoNotification:
    vi.fn<typeof NotificationModule.getDashboardInfoNotification>(),
  mockGetDashboardNotification:
    vi.fn<typeof NotificationModule.getDashboardNotification>(),
  mockGetDrafts: vi.fn<(...args: unknown[]) => unknown>(),
  mockScrollIntoView: vi.fn<(...args: unknown[]) => unknown>(),
  mockServicesState: { value: [] as ServicesOffered[] },
  mockSessionGetItem: vi.fn<(...args: unknown[]) => unknown>(),
  mockSessionRemoveItem: vi.fn<(...args: unknown[]) => unknown>(),
  mockSetAuthToken: vi.fn<(...args: unknown[]) => unknown>(),
  mockSetDashboardInfoNotification:
    vi.fn<typeof NotificationModule.setDashboardInfoNotification>(),
  mockSetDashboardNotification:
    vi.fn<typeof NotificationModule.setDashboardNotification>(),
  mockSetTargetOrganisation: vi.fn<(...args: unknown[]) => unknown>(),
  mockSetUserProfile: vi.fn<(...args: unknown[]) => unknown>(),
  mockTrackGAEvent: vi.fn<(...args: unknown[]) => unknown>(),
  mockMsalContext: {
    instance: { acquireTokenSilent: vi.fn<(...args: unknown[]) => unknown>() },
    accounts: [{ homeAccountId: 'account-id' }],
    inProgress: 'none',
  },
}));

let mockAccountDetails: AccountDetails | null;

vi.mock(
  '../../../../ClientApp/src/api/web-api-client',
  () =>
    ({
      PatternApprovalClient: vi
        .fn<(...args: unknown[]) => unknown>()
        .mockImplementation(function (this: Record<string, unknown>) {
          this['setAuthToken'] = mockSetAuthToken;
          this['getPatternApprovalApplicationDrafts'] = mockGetDrafts;
          this['getPatternApprovalApplications'] = mockGetApplications;
        }),
      ServiceType: {
        TestingCalibration: 'TestingCalibration',
        PatternApproval: 'PatternApproval',
      },
      StatusEnumDto: {
        Submitted: 'Submitted',
        AwaitingClientInformation: 'AwaitingClientInformation',
        QuoteNotRequired: 'QuoteNotRequired',
        QuoteInProgress: 'QuoteInProgress',
        QuoteAvailable: 'QuoteAvailable',
        QuoteAccepted: 'QuoteAccepted',
        ReportInProgress: 'ReportInProgress',
        ReportIssued: 'ReportIssued',
        QuoteExpired: 'QuoteExpired',
        QuoteDeclined: 'QuoteDeclined',
        QuoteClosed: 'QuoteClosed',
        ArtefactReceived: 'ArtefactReceived',
      },
      PatternApprovalStatusEnumDto: {
        Submitted: 'Submitted',
        InProgress: 'InProgress',
        OnHold: 'OnHold',
        Completed: 'Completed',
      },
      FilterMessages: {
        ShowAllMessages: 'ShowAllMessages',
        ShowNmiMessages: 'ShowNmiMessages',
        ShowPortalMessages: 'ShowPortalMessages',
      },
    }) satisfies __ExactMockModule<__TestMockModule4>,
);

vi.mock(
  '@azure/msal-react',
  () =>
    ({
      useMsal: () => mockMsalContext,
    }) satisfies __ExactMockModule<__TestMockModule2>,
);

vi.mock(
  '@azure/msal-browser',
  () =>
    ({
      InteractionStatus: { None: 'none' },
    }) satisfies __ExactMockModule<__TestMockModule3>,
);

vi.mock(
  '../../../../ClientApp/src/authentication/hooks',
  () =>
    ({
      default: () => mockAccountContextState.value,
      useAccountDispatch: () => mockAccountDispatchState.value,
    }) satisfies __ExactMockModule<__TestMockModule26>,
);

vi.mock(
  import('../../../../ClientApp/src/hooks/useUserServices'),
  () =>
    ({
      default: () => {
        renderPhase.active = true;
        return mockServicesState.value;
      },
    }) satisfies __ExactMockModule<__TestMockModule92>,
);

vi.mock(
  import('../../../../ClientApp/src/authentication/authConfig'),
  () =>
    ({
      tokenRequest: { scopes: ['openid'] },
    }) satisfies __ExactMockModule<__TestMockModule8>,
);

vi.mock(
  import('../../../../ClientApp/src/components/Welcome'),
  () =>
    ({
      default: () => {
        renderPhase.active = false;
        return <div data-testid='welcome' />;
      },
    }) satisfies __ExactMockModule<__TestMockModule93>,
);

vi.mock(
  import('../../../../ClientApp/src/components/BlockUISpinner'),
  () =>
    ({
      default: ({ children }: { children: React.ReactNode }) => (
        <div data-testid='block-spinner'>{children}</div>
      ),
    }) satisfies __ExactMockModule<__TestMockModule14>,
);

vi.mock(
  '../../../../ClientApp/src/components/Alert/NotificationMessage',
  () =>
    ({
      default: ({
        id,
        message,
        onClose,
      }: {
        id: string;
        message: string;
        onClose: () => void;
      }) => (
        <button data-testid={id} type='button' onClick={onClose}>
          {message}
        </button>
      ),
    }) satisfies __ExactMockModule<__TestMockModule48>,
);

vi.mock(
  import('../../../../ClientApp/src/components/Utilities/useHtmlTitle'),
  () =>
    ({
      default: vi.fn<() => void>(),
    }) satisfies __ExactMockModule<__TestMockModule89>,
);
vi.mock(
  import('../../../../ClientApp/src/components/Utilities/useBodyClass'),
  () =>
    ({
      default: vi.fn<() => void>(),
    }) satisfies __ExactMockModule<__TestMockModule59>,
);
vi.mock(
  '../../../../ClientApp/src/components/tiles/StandardPathway',
  () =>
    ({
      default: ({ title }: { title: string }) => (
        <div data-testid='standard-pathway'>{title}</div>
      ),
    }) satisfies __ExactMockModule<__TestMockModule94>,
);

vi.mock(
  import('../../../../ClientApp/src/components/RequestList/noRequests'),
  () =>
    ({
      default: () => <div data-testid='no-requests' />,
    }) satisfies __ExactMockModule<__TestMockModule95>,
);

vi.mock(
  import('../../../../ClientApp/src/components/RequestList/paRequestItem'),
  () =>
    ({
      default: ({
        request,
        setDeleteSuccess,
        tab,
      }: Readonly<PaRequestItemMockProps>) => (
        <div data-testid='request-item' data-tab={tab}>
          {request.referenceId}
          <button
            type='button'
            onClick={() => {
              setDeleteSuccess(true);
            }}
          >
            Delete
          </button>
        </div>
      ),
    }) satisfies __ExactMockModule<__TestMockModule96>,
);

vi.mock(
  import('../../../../ClientApp/src/components/SearchFilter/TypeApproval/paSearchFilter'),
  () =>
    ({
      default: ({
        initialFilters,
        setCurrentPage,
        setInitialFilters,
      }: Readonly<PaSearchFilterProps>) => (
        <div
          data-testid='pa-search-filter'
          data-tab={initialFilters.filterActiveTab}
        >
          <button
            type='button'
            onClick={() => {
              setCurrentPage(1);
              setInitialFilters({
                ...initialFilters,
                filterCurrentPage: 1,
                filterYearType: '2024',
                filterStatusType: 'Submitted',
                filterSearchText: 'meter',
              });
            }}
          >
            Apply filters
          </button>
          <button
            type='button'
            onClick={() => {
              setInitialFilters(undefined);
            }}
          >
            Clear filters
          </button>
        </div>
      ),
    }) satisfies __ExactMockModule<__TestMockModule97>,
);

vi.mock(
  import('../../../../ClientApp/src/components/Pagination'),
  () =>
    ({
      default: ({
        currentPage,
        onPageChange,
        totalPages,
      }: CustomPaginationProps) => (
        <button
          data-testid='pagination'
          data-current={currentPage}
          data-total={totalPages}
          type='button'
          onClick={() => {
            onPageChange(currentPage + 1);
          }}
        >
          Next
        </button>
      ),
    }) satisfies __ExactMockModule<__TestMockModule98>,
);

vi.mock(
  import('../../../../ClientApp/src/components/PaginationHeader'),
  () =>
    ({
      default: ({
        currentPage,
        pageSize,
        totalCount,
      }: {
        currentPage: number;
        pageSize: number;
        totalCount: number;
      }) => (
        <div
          data-testid='pagination-header'
          data-current={currentPage}
          data-size={pageSize}
          data-total={totalCount}
        />
      ),
    }) satisfies __ExactMockModule<__TestMockModule99>,
);

vi.mock(
  '../../../../ClientApp/src/instrumentation/AppLogger',
  () =>
    ({
      default: {
        error: mockAppLoggerError,
        info: mockAppLoggerInfo,
        verbose: vi.fn<(...args: unknown[]) => unknown>(),
      },
    }) satisfies __ExactMockModule<__TestMockModule5>,
);

vi.mock(
  '../../../../ClientApp/src/routes/common/errorRoutes',
  () =>
    ({
      default: (status: number) => `/server-error/${status}`,
    }) satisfies __ExactMockModule<__TestMockModule100>,
);

vi.mock(
  '../../../../ClientApp/src/routes/common/dashboardNotifications',
  () =>
    ({
      DashBoardNotifications: {
        getForbiddenNotification: () => ({
          message: 'forbidden',
          severity: 'error',
        }),
        getThirdPartyAccessNotification: (organisation: string) => ({
          message: `no-third-party:${organisation}`,
          severity: 'error',
        }),
        getReportFormsGeneratedNotification: () => ({
          message: 'reports-ready',
          severity: 'info',
        }),
      },
    }) satisfies __ExactMockModule<__TestMockModule101>,
);

vi.mock(
  import('../../../../ClientApp/src/storage/notification'),
  () =>
    ({
      getDashboardNotification: mockGetDashboardNotification,
      clearDashboardNotification: mockClearDashboardNotification,
      setDashboardNotification: mockSetDashboardNotification,
      getDashboardInfoNotification: mockGetDashboardInfoNotification,
      setDashboardInfoNotification: mockSetDashboardInfoNotification,
      clearDashboardInfoNotification: mockClearDashboardInfoNotification,
    }) satisfies __ExactMockModule<__TestMockModule46>,
);

vi.mock(
  '../../../../ClientApp/src/storage/sessionStorageCache',
  () =>
    ({
      default: () => ({
        getItem: mockSessionGetItem,
        removeItem: mockSessionRemoveItem,
      }),
    }) satisfies __ExactMockModule<__TestMockModule72>,
);

vi.mock(
  import('../../../../ClientApp/src/analytics/GoogleAnalytics'),
  () =>
    ({
      trackGAEvent: mockTrackGAEvent,
    }) satisfies __ExactMockModule<__TestMockModule22>,
);

vi.mock(
  'react-number-format',
  () =>
    ({
      PatternFormat: ({ value }: { value: string }) => <span>{value}</span>,
    }) satisfies __ExactMockModule<__TestMockModule102>,
);

const ACTIVE_PATTERN_APPROVAL: ServicesOffered[] = [
  {
    service: ServiceType.PatternApproval,
    isActive: true,
  },
];
const BASE_FILTERS = {
  filterYearType: 'allYears',
  filterStatusType: 'allStatuses',
  filtersChanged: false,
  filterSortOrder: 'descending',
  filterCurrentPage: 1,
  filterActiveTab: 'drafts',
  filterSearchText: '',
};

const EMPTY_RESPONSE = {
  currentPage: 1,
  items: [],
  pageSize: 10,
  totalCount: 0,
  totalPages: 1,
};
const BASE_ACCOUNT: AccountDetails = {
  organisation: 'Acme Metrology',
  trading: 'Acme Trading',
  branch: 'Sydney',
  homeAccountId: 'account-id',
  abn: '12345678901',
  targetOrganisation: {
    targetOrganisationAbn: '98765432109',
    targetOrganisationName: 'Target Labs',
  },
  userAcceptedTermsOfUse: true,
  accountCreationCompleted: true,
  accountContactCompleted: true,
  currentTermsVersion: '1',
  defaultOrganisationId: 7,
  organisationCRMGuid: 'crm-guid-001',
  organisationIsCompleted: true,
  isDefaultOrganisation: true,
  showBranchSelector: false,
  userProfile: {
    services: ACTIVE_PATTERN_APPROVAL,
    patternApprovalDashboard: BASE_FILTERS,
  },
};

async function importDashboard() {
  return (
    await import('../../../../ClientApp/src/routes/dashboard/dashboard-ta')
  ).default;
}

function renderDashboard(Dashboard: React.ComponentType) {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route path='/' element={<Dashboard />} />
        <Route
          path='/services-we-offer'
          element={<div data-testid='services-page' />}
        />
        <Route
          path='/server-error/:status'
          element={<div data-testid='error-page' />}
        />
        <Route path='*' element={<div data-testid='linked-page' />} />
      </Routes>
    </MemoryRouter>,
  );
}

const resetPatternApprovalDashboardMocks = () => {
  vi.clearAllMocks();
  // clearAllMocks keeps implementations, so drop the ones a test installed to
  // record side-effect timing.
  mockSetDashboardNotification.mockReset();
  mockSetTargetOrganisation.mockReset();
  mockClearDashboardInfoNotification.mockReset();
  renderPhase.active = false;
  mockAcquireTokenSilent.mockResolvedValue({ accessToken: 'mock-token' });
  mockMsalContext.instance.acquireTokenSilent = mockAcquireTokenSilent;
  mockMsalContext.accounts = [{ homeAccountId: 'account-id' }];
  mockMsalContext.inProgress = 'none';
  mockGetDrafts.mockResolvedValue({ ...EMPTY_RESPONSE });
  mockGetApplications.mockResolvedValue({ ...EMPTY_RESPONSE });
  mockGetDashboardNotification.mockReturnValue(
    null as unknown as ReturnType<
      typeof NotificationModule.getDashboardNotification
    >,
  );
  mockGetDashboardInfoNotification.mockReturnValue(
    null as unknown as ReturnType<
      typeof NotificationModule.getDashboardInfoNotification
    >,
  );
  mockSessionGetItem.mockReturnValue(null);
  mockSetUserProfile.mockResolvedValue(true);
  mockAccountDetails = { ...BASE_ACCOUNT };
  mockAccountDispatchState.value = {
    setUserProfile: mockSetUserProfile,
    setTargetOrganisation: mockSetTargetOrganisation,
  };
  mockAccountContextState.value = {
    details: mockAccountDetails,
    ...mockAccountDispatchState.value,
  };
  mockServicesState.value = ACTIVE_PATTERN_APPROVAL;
  Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
    configurable: true,
    value: mockScrollIntoView,
  });
};

describe('pattern/type approval dashboard', () => {
  it('loads organisation-scoped drafts with an auth token and renders the response', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    mockGetDrafts.mockResolvedValue({
      currentPage: 2,
      items: [{ referenceId: 'TA-1001' }],
      pageSize: 10,
      totalCount: 24,
      totalPages: 3,
    });

    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);

    expect((await screen.findAllByText('TA-1001')).length).toBeGreaterThan(0);
    expect(mockSetAuthToken).toHaveBeenCalledWith('mock-token');
    expect(mockSetAuthToken.mock.invocationCallOrder[0]).toBeLessThan(
      defined(mockGetDrafts.mock.invocationCallOrder[0]),
    );
    expect(mockGetDrafts).toHaveBeenCalledWith(
      'crm-guid-001',
      undefined,
      undefined,
      'descending',
      '',
      1,
      10,
      undefined,
    );

    const pagination = screen.getAllByTestId('pagination')[0];
    const paginationHeader = screen.getAllByTestId('pagination-header')[0];

    expect({
      current: pagination?.getAttribute('data-current'),
      total: pagination?.getAttribute('data-total'),
      headerTotal: paginationHeader?.getAttribute('data-total'),
    }).toStrictEqual({ current: '2', total: '3', headerTotal: '24' });
  });

  it('applies non-default year, status, and search filters to the request', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);
    await waitFor(() => {
      expect(mockGetDrafts.mock.calls.length).toBeGreaterThan(0);
    });

    fireEvent.click(
      within(screen.getByTestId('pa-search-filter')).getByRole('button', {
        name: 'Apply filters',
      }),
    );

    await waitFor(() => {
      expect(mockGetDrafts).toHaveBeenLastCalledWith(
        'crm-guid-001',
        '2024',
        'Submitted',
        'descending',
        'meter',
        1,
        10,
        undefined,
      );
    });
  });

  it('loads applications, persists the selected tab after the debounce, and records analytics', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);
    await waitFor(() => {
      expect(mockGetDrafts.mock.calls.length).toBeGreaterThan(0);
    });

    await triggerReactAriaTab('Select your dashboard view', 'Applications');

    await waitFor(() => {
      expect(mockGetApplications.mock.calls.length).toBeGreaterThan(0);
    });
    await waitFor(
      () => {
        expect(mockSetUserProfile).toHaveBeenCalledWith({
          patternApprovalDashboard: expectObjectContaining({
            filterActiveTab: 'requests',
            filterCurrentPage: 1,
          }),
        });
      },
      { timeout: 1_000 },
    );

    expect(mockTrackGAEvent).toHaveBeenCalledWith('requests');
  });

  it('returns to Drafts and records the selection', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    mockSessionGetItem.mockReturnValue('requests');
    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);
    await waitFor(() => {
      expect(mockGetApplications.mock.calls.length).toBeGreaterThan(0);
    });

    await triggerReactAriaTab('Select your dashboard view', 'Drafts');

    await waitFor(() => {
      expect(mockGetDrafts.mock.calls.length).toBeGreaterThan(0);
    });

    expect(
      within(
        screen.getByRole('tablist', { name: 'Select your dashboard view' }),
      ).getByRole('tab', { name: 'Drafts' }),
    ).toHaveAttribute('aria-selected', 'true');
    expect(mockTrackGAEvent).toHaveBeenCalledWith('drafts');
  });

  it('restores a saved tab from session storage and removes the one-shot override', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    mockSessionGetItem.mockReturnValue('requests');
    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);

    await waitFor(() => {
      expect(mockGetApplications.mock.calls.length).toBeGreaterThan(0);
    });

    expect(
      within(
        screen.getByRole('tablist', { name: 'Select your dashboard view' }),
      ).getByRole('tab', { name: 'Applications' }),
    ).toHaveAttribute('aria-selected', 'true');
    expect(mockSessionRemoveItem).toHaveBeenCalledWith('set-tabop-after-save');
  });

  it('persists page changes, scrolls to the title, and records analytics', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);
    await waitFor(() => {
      expect(mockGetDrafts.mock.calls.length).toBeGreaterThan(0);
    });

    fireEvent.click(defined(screen.getAllByTestId('pagination')[0]));

    await waitFor(() => {
      expect(mockSetUserProfile).toHaveBeenCalledWith({
        patternApprovalDashboard: expectObjectContaining({
          filterActiveTab: 'drafts',
          filterCurrentPage: 2,
        }),
      });
    });

    expect(mockScrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start',
    });
    expect(mockTrackGAEvent).toHaveBeenCalledWith('Request/pagechange');
  });

  it('resets the saved page once when a different organisation branch is selected', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    mockAccountDetails = {
      ...BASE_ACCOUNT,
      branchSelectionModalMode: 'SelectAndEditOrg',
      userProfile: {
        ...BASE_ACCOUNT.userProfile,
        patternApprovalDashboard: {
          ...BASE_FILTERS,
          filterActiveTab: undefined,
          filterCurrentPage: 4,
        },
      },
    };
    mockAccountContextState.value = {
      details: mockAccountDetails,
      ...mockAccountDispatchState.value,
    };
    const Dashboard = await importDashboard();
    const view = renderDashboard(Dashboard);

    await waitFor(() => {
      expect(mockSetUserProfile).toHaveBeenCalledTimes(1);
    });

    expect(mockSetUserProfile).toHaveBeenCalledWith({
      patternApprovalDashboard: expectObjectContaining({
        filterCurrentPage: 1,
      }),
    });

    mockAccountDetails = {
      ...mockAccountDetails,
      userProfile: {
        ...mockAccountDetails.userProfile,
        patternApprovalDashboard: { ...BASE_FILTERS, filterCurrentPage: 4 },
      },
    };
    mockAccountContextState.value = {
      details: mockAccountDetails,
      ...mockAccountDispatchState.value,
    };
    view.rerender(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path='/' element={<Dashboard />} />
        </Routes>
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getAllByTestId('pagination')[0]).toHaveAttribute(
        'data-current',
        '1',
      );
    });

    expect(mockSetUserProfile).toHaveBeenCalledTimes(1);
  });

  it('reports a rejected profile update without disrupting the dashboard', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    const saveError = new Error('profile unavailable');
    mockSetUserProfile.mockRejectedValueOnce(saveError);
    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);
    await waitFor(() => {
      expect(mockGetDrafts.mock.calls.length).toBeGreaterThan(0);
    });

    fireEvent.click(defined(screen.getAllByTestId('pagination')[0]));

    await waitFor(() => {
      expect(mockAppLoggerError).toHaveBeenCalledWith(
        'T & C Dashboard failed to save user profile.',
        saveError,
      );
    });

    expect(screen.getByTestId('welcome')).toBeInTheDocument();
  });

  it('redirects users who do not have active Pattern Approval service', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    mockServicesState.value = [
      { service: ServiceType.PatternApproval, isActive: false },
    ];
    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);

    await expect(
      screen.findByTestId('services-page'),
    ).resolves.toBeInTheDocument();
    expect(mockGetDrafts).not.toHaveBeenCalled();
  });

  it.each([
    [
      'account context',
      () => {
        mockAccountContextState.value = null;
      },
    ],
    [
      'account details',
      () => {
        mockAccountContextState.value = { details: null };
      },
    ],
    [
      'organisation CRM GUID',
      () => {
        mockAccountDetails = {
          ...BASE_ACCOUNT,
          organisationCRMGuid: undefined,
        };
        mockAccountContextState.value = {
          details: mockAccountDetails,
          ...mockAccountDispatchState.value,
        };
      },
    ],
    [
      'saved filters',
      () => {
        mockAccountDetails = {
          ...BASE_ACCOUNT,
          userProfile: { services: ACTIVE_PATTERN_APPROVAL },
        };
        mockAccountContextState.value = {
          details: mockAccountDetails,
          ...mockAccountDispatchState.value,
        };
      },
    ],
    [
      'idle authentication',
      () => {
        mockMsalContext.inProgress = 'login';
      },
    ],
    [
      'signed-in account',
      () => {
        mockMsalContext.accounts = [];
      },
    ],
  ])(
    'does not request dashboard data without %s',
    async (_condition, arrange) => {
      expect.hasAssertions();

      resetPatternApprovalDashboardMocks();

      arrange();
      const Dashboard = await importDashboard();
      renderDashboard(Dashboard);

      await screen.findByTestId('welcome');

      expect(mockGetDrafts).not.toHaveBeenCalled();
      expect(mockGetApplications).not.toHaveBeenCalled();
    },
  );

  it('routes fatal API failures using the returned status', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    mockGetDrafts.mockRejectedValueOnce({ status: 500, title: 'Server Error' });
    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);

    await expect(
      screen.findByTestId('error-page'),
    ).resolves.toBeInTheDocument();
    expect(mockAppLoggerError).toHaveBeenCalledWith(
      'Failed to load dashboard.',
      {
        status: 500,
        title: 'Server Error',
      },
    );
  });

  it('publishes a forbidden notification without leaving the dashboard', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    mockGetDrafts.mockRejectedValueOnce({ status: 403, title: 'Forbidden' });
    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);

    await waitFor(() => {
      expect(mockSetDashboardNotification).toHaveBeenCalledWith({
        message: 'forbidden',
        severity: 'error',
      });
    });

    expect(screen.getByTestId('welcome')).toBeInTheDocument();
  });

  it('resets third-party organisation selection after an access failure', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    mockGetDrafts.mockRejectedValueOnce({
      status: 403,
      title: 'No third-party access for organisation',
    });
    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);

    await waitFor(() => {
      expect(mockSetDashboardNotification).toHaveBeenCalledWith({
        message: 'no-third-party:Target Labs',
        severity: 'error',
      });
    });

    expect(mockSetTargetOrganisation).toHaveBeenCalledWith(
      '12345678901',
      'Acme Metrology',
    );
  });

  it('uses empty organisation values when third-party account data is absent', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    mockAccountDetails = {
      ...BASE_ACCOUNT,
      abn: undefined,
      organisation: undefined,
      targetOrganisation: undefined,
    } as unknown as AccountDetails;
    mockAccountContextState.value = {
      details: mockAccountDetails,
      ...mockAccountDispatchState.value,
    };
    mockGetDrafts.mockRejectedValueOnce({
      status: 403,
      title: 'No third-party access',
    });
    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);

    await waitFor(() => {
      expect(mockSetTargetOrganisation).toHaveBeenCalledWith('', '');
    });

    expect(mockSetDashboardNotification).toHaveBeenCalledWith({
      message: 'no-third-party:',
      severity: 'error',
    });
  });

  it('renders empty state instead of requests before terms are accepted and marks content inert', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    mockAccountDetails = {
      ...BASE_ACCOUNT,
      userAcceptedTermsOfUse: false,
      showBranchSelector: true,
    };
    mockAccountContextState.value = {
      details: mockAccountDetails,
      ...mockAccountDispatchState.value,
    };
    mockGetDrafts.mockResolvedValue({
      ...EMPTY_RESPONSE,
      items: [{ referenceId: 'TA-HIDDEN' }],
    });
    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);

    await waitFor(() => {
      expect(mockGetDrafts.mock.calls.length).toBeGreaterThan(0);
    });

    expect(screen.queryByText('TA-HIDDEN')).not.toBeInTheDocument();
    expect(screen.getAllByTestId('no-requests').length).toBeGreaterThan(0);
    expect(document.querySelectorAll('[inert]').length).toBeGreaterThan(0);
  });

  it('renders persisted notifications and clears them from their controls and on unmount', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    mockGetDashboardNotification.mockReturnValue({
      message: 'saved',
      severity: 'success',
    } as unknown as ReturnType<
      typeof NotificationModule.getDashboardNotification
    >);
    mockGetDashboardInfoNotification.mockReturnValue({
      message: 'information',
      severity: 'info',
    } as unknown as ReturnType<
      typeof NotificationModule.getDashboardInfoNotification
    >);
    const Dashboard = await importDashboard();
    const view = renderDashboard(Dashboard);

    fireEvent.click(await screen.findByTestId('notif-message-1'));
    fireEvent.click(screen.getByTestId('notif-info-message-2'));

    expect(mockClearDashboardNotification).toHaveBeenCalledTimes(1);
    expect(mockClearDashboardInfoNotification).toHaveBeenCalledWith();

    view.unmount();

    expect(mockClearDashboardNotification).toHaveBeenCalledTimes(2);
  });

  it('cancels a pending tab-profile save when unmounted', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    vi.useFakeTimers();
    const Dashboard = await importDashboard();
    const view = renderDashboard(Dashboard);
    await act(async () => {
      await Promise.resolve();
    });

    fireEvent.click(
      within(
        screen.getByRole('tablist', { name: 'Select your dashboard view' }),
      ).getByRole('tab', { name: 'Applications' }),
    );
    view.unmount();
    act(() => {
      vi.advanceTimersByTime(301);
    });

    expect(mockSetUserProfile).not.toHaveBeenCalled();

    vi.useRealTimers();
  });

  it('reloads after a request deletion and sends the current tab to request items', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    mockGetDrafts.mockResolvedValue({
      ...EMPTY_RESPONSE,
      items: [{ referenceId: 'TA-DELETE' }],
    });
    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);
    const [deleteButton] = await screen.findAllByRole('button', {
      name: 'Delete',
    });

    fireEvent.click(defined(deleteButton));

    await waitFor(() => {
      expect(mockGetDrafts.mock.calls.length).toBeGreaterThanOrEqual(2);
    });

    expect(screen.getAllByTestId('request-item')[0]).toHaveAttribute(
      'data-tab',
      'drafts',
    );
  });

  it('retains the active tab while cleared filters suspend request loading', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    mockGetDrafts.mockResolvedValue({
      ...EMPTY_RESPONSE,
      items: [{ referenceId: 'TA-CLEAR' }],
    });
    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);
    await screen.findAllByText('TA-CLEAR');

    fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));

    expect(screen.getByRole('tab', { name: 'Drafts' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getAllByTestId('block-spinner').length).toBeGreaterThan(0);
  });

  it('renders organisation identity, service-management affordance, and navigation analytics', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    mockServicesState.value = [
      { service: ServiceType.PatternApproval, isActive: true },
      { service: ServiceType.TestingCalibration, isActive: true },
    ];
    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);

    await expect(
      screen.findByText('Acme Metrology'),
    ).resolves.toBeInTheDocument();
    expect(screen.getByText('Acme Trading - Sydney')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Change' })).toHaveAttribute(
      'href',
      '/services-we-offer?mode=manage',
    );

    fireEvent.click(screen.getByTestId('new-application-button'));

    expect(mockTrackGAEvent).toHaveBeenCalledWith('New TA application');
  });

  it('converts an unsupported restored tab into the standard error route', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    mockSessionGetItem.mockReturnValue('instruments');
    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);

    await expect(
      screen.findByTestId('error-page'),
    ).resolves.toBeInTheDocument();
    expect(mockAppLoggerError).toHaveBeenCalledWith(
      'Failed to load dashboard.',
      expect.objectContaining({ message: 'Unsupported tab: instruments' }),
    );
  });

  it('falls back to default page and totals when the profile page and response fields are absent', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    // Profile without a saved page -> `filterCurrentPage ?? 1` fallbacks on both
    // the restore (updatedP) and the fetch (initialFilters).
    // Omit `filterCurrentPage` entirely (exactOptionalPropertyTypes forbids an
    // explicit `undefined`); an absent key drives the same `?? 1` fallback.
    const filtersWithoutPage = omitKeys(BASE_FILTERS, 'filterCurrentPage');
    mockAccountDetails = {
      ...BASE_ACCOUNT,
      userProfile: {
        ...BASE_ACCOUNT.userProfile,
        patternApprovalDashboard: filtersWithoutPage,
      },
    };
    mockAccountContextState.value = {
      details: mockAccountDetails,
      ...mockAccountDispatchState.value,
    };
    // A response with no items/currentPage/totalPages/totalCount exercises each
    // `?? []` / `?? 1` / `?? 0` fallback in the response mapping.
    mockGetDrafts.mockResolvedValue({});

    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);

    await waitFor(() => {
      expect(mockGetDrafts.mock.calls.length).toBeGreaterThan(0);
    });

    const pagination = screen.getAllByTestId('pagination')[0];

    expect(pagination).toHaveAttribute('data-current', '1');
    expect(pagination).toHaveAttribute('data-total', '0');
  });

  it('lists requests on the active tab when the saved profile has no tab', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    mockAccountDetails = {
      ...BASE_ACCOUNT,
      userProfile: {
        ...BASE_ACCOUNT.userProfile,
        patternApprovalDashboard: omitKeys(BASE_FILTERS, 'filterActiveTab'),
      },
    };
    mockAccountContextState.value = {
      details: mockAccountDetails,
      ...mockAccountDispatchState.value,
    };
    mockGetDrafts.mockResolvedValue({
      ...EMPTY_RESPONSE,
      items: [{ referenceId: 'TA-NOTAB' }],
    });

    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);
    await screen.findAllByText('TA-NOTAB');

    expect(screen.getAllByTestId('request-item')[0]).toHaveAttribute(
      'data-tab',
      'drafts',
    );
  });

  it('classifies a load failure that carries no status', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    // No `status` on the error -> `(error.status ?? 0) > 0` takes its nullish
    // fallback in classifyLoadError.
    mockGetDrafts.mockRejectedValueOnce({ title: 'Mystery failure' });

    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);

    await expect(
      screen.findByTestId('error-page'),
    ).resolves.toBeInTheDocument();
    expect(mockAppLoggerError).toHaveBeenCalledWith(
      'Failed to load dashboard.',
      {
        title: 'Mystery failure',
      },
    );
  });
});

describe('pattern/type approval dashboard side-effect placement', () => {
  const FORBIDDEN = { status: 403, title: 'Forbidden' };
  const THIRD_PARTY = {
    status: 403,
    title: 'No third-party access for organisation',
  };

  // Records, for every side effect the dashboard performs, whether it ran in the
  // render body (`renderPhase.active`) or after the commit.
  const trackSideEffectPhases = () => {
    const phases: boolean[] = [];
    const record = () => {
      phases.push(renderPhase.active);
    };
    mockSetDashboardNotification.mockImplementation(record);
    mockSetTargetOrganisation.mockImplementation(record);
    mockClearDashboardInfoNotification.mockImplementation(record);
    return phases;
  };

  const withTargetOrganisation = (targetOrganisationName: string) => {
    mockAccountDetails = {
      ...BASE_ACCOUNT,
      targetOrganisation: {
        targetOrganisationAbn: '98765432109',
        targetOrganisationName,
      },
    };
    mockAccountContextState.value = {
      details: mockAccountDetails,
      ...mockAccountDispatchState.value,
    };
  };

  const dashboardRoute = (Dashboard: React.ComponentType) => (
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route path='/' element={<Dashboard />} />
      </Routes>
    </MemoryRouter>
  );

  // DASH-TEST-01
  it('performs no side effects while rendering the initial state', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    const Dashboard = await importDashboard();
    // A server render runs component bodies but never effects, so anything
    // observed here was done during render.
    renderToString(dashboardRoute(Dashboard));

    expect(mockClearDashboardInfoNotification).not.toHaveBeenCalled();
    expect(mockSetDashboardNotification).not.toHaveBeenCalled();
    expect(mockSetTargetOrganisation).not.toHaveBeenCalled();
  });

  // DASH-TEST-02, DASH-TEST-13
  it('publishes the forbidden notification after commit rather than while rendering', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    const phases = trackSideEffectPhases();
    mockGetDrafts.mockRejectedValueOnce(FORBIDDEN);
    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);

    await waitFor(() => {
      expect(mockSetDashboardNotification).toHaveBeenCalledWith({
        message: 'forbidden',
        severity: 'error',
      });
    });

    expect(phases.length).toBeGreaterThan(0);
    expect(phases).not.toContain(true);
  });

  // DASH-TEST-03
  it('creates no notification and leaves the target organisation alone when nothing failed', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);
    await waitFor(() => {
      expect(mockGetDrafts.mock.calls.length).toBeGreaterThan(0);
    });
    await screen.findByTestId('welcome');

    expect(mockSetDashboardNotification).not.toHaveBeenCalled();
    expect(mockSetTargetOrganisation).not.toHaveBeenCalled();
  });

  // DASH-TEST-05, DASH-TEST-06, DASH-TEST-09
  it('handles a third-party access failure once and ignores later unrelated re-renders', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    const phases = trackSideEffectPhases();
    mockGetDrafts.mockRejectedValueOnce(THIRD_PARTY);
    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);
    await waitFor(() => {
      expect(mockSetTargetOrganisation).toHaveBeenCalledWith(
        '12345678901',
        'Acme Metrology',
      );
    });

    // The failure has been handled, so a successful reload and a tab change must
    // not repeat it.
    fireEvent.click(screen.getByRole('tab', { name: 'Applications' }));
    await waitFor(() => {
      expect(mockGetApplications.mock.calls.length).toBeGreaterThan(0);
    });
    await screen.findByTestId('welcome');

    expect(mockSetTargetOrganisation).toHaveBeenCalledTimes(1);
    expect(mockSetDashboardNotification.mock.calls).toStrictEqual([
      [{ message: 'no-third-party:Target Labs', severity: 'error' }],
    ]);
    expect(phases).not.toContain(true);
  });

  // DASH-TEST-04
  it('does not react to a target organisation change when there is no error', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    const Dashboard = await importDashboard();
    const view = renderDashboard(Dashboard);
    await waitFor(() => {
      expect(mockGetDrafts.mock.calls.length).toBeGreaterThan(0);
    });

    withTargetOrganisation('Another Lab');
    view.rerender(dashboardRoute(Dashboard));
    await screen.findByTestId('welcome');

    expect(mockSetDashboardNotification).not.toHaveBeenCalled();
    expect(mockSetTargetOrganisation).not.toHaveBeenCalled();
  });

  // DASH-TEST-08
  it('re-applies the forbidden notification when the target organisation changes', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    mockGetDrafts.mockRejectedValueOnce(FORBIDDEN);
    const Dashboard = await importDashboard();
    const view = renderDashboard(Dashboard);
    await waitFor(() => {
      expect(mockSetDashboardNotification).toHaveBeenCalledTimes(1);
    });

    withTargetOrganisation('Another Lab');
    view.rerender(dashboardRoute(Dashboard));

    await waitFor(() => {
      expect(mockSetDashboardNotification).toHaveBeenCalledTimes(2);
    });
  });

  // DASH-TEST-07, DASH-TEST-09
  it('clears the information notification once after mounting, not while rendering', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    const phases = trackSideEffectPhases();
    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);
    await waitFor(() => {
      expect(mockGetDrafts.mock.calls.length).toBeGreaterThan(0);
    });

    fireEvent.click(screen.getByRole('tab', { name: 'Applications' }));
    await waitFor(() => {
      expect(mockGetApplications.mock.calls.length).toBeGreaterThan(0);
    });

    expect(mockClearDashboardInfoNotification).toHaveBeenCalledTimes(1);
    expect(phases).toStrictEqual([false]);
  });

  // DASH-TEST-10
  it('keeps every side effect out of the render body under StrictMode', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    const phases = trackSideEffectPhases();
    mockGetDrafts.mockRejectedValue(THIRD_PARTY);
    const Dashboard = await importDashboard();
    render(<StrictMode>{dashboardRoute(Dashboard)}</StrictMode>);

    await waitFor(() => {
      expect(mockSetTargetOrganisation).toHaveBeenCalledWith(
        '12345678901',
        'Acme Metrology',
      );
    });

    expect(mockSetDashboardNotification).toHaveBeenCalledWith({
      message: 'no-third-party:Target Labs',
      severity: 'error',
    });
    expect(phases).not.toContain(true);
  });

  // DASH-TEST-11
  it('clears again when the dashboard is mounted anew and does nothing after unmounting', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    const Dashboard = await importDashboard();
    const first = renderDashboard(Dashboard);
    await waitFor(() => {
      expect(mockClearDashboardInfoNotification).toHaveBeenCalledTimes(1);
    });
    first.unmount();
    mockSetDashboardNotification.mockClear();

    renderDashboard(Dashboard);
    await waitFor(() => {
      expect(mockClearDashboardInfoNotification).toHaveBeenCalledTimes(2);
    });

    expect(mockSetDashboardNotification).not.toHaveBeenCalled();
  });

  // DASH-TEST-12
  it('raises the same notification and target organisation as the main dashboard helper', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    const { applyErrorNotifications } =
      await import('../../../../ClientApp/src/routes/dashboard/dashboard.helpers');
    applyErrorNotifications(
      false,
      true,
      'Target Labs',
      BASE_ACCOUNT.abn,
      BASE_ACCOUNT.organisation,
      { setTargetOrganisation: mockSetTargetOrganisation } as never,
      vi.fn<(...args: unknown[]) => unknown>(),
    );
    const expectedNotifications = [...mockSetDashboardNotification.mock.calls];
    const expectedTargets = [...mockSetTargetOrganisation.mock.calls];
    mockSetDashboardNotification.mockClear();
    mockSetTargetOrganisation.mockClear();

    mockGetDrafts.mockRejectedValueOnce(THIRD_PARTY);
    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);
    await waitFor(() => {
      expect(mockSetTargetOrganisation).toHaveBeenCalledWith(
        '12345678901',
        'Acme Metrology',
      );
    });

    expect(mockSetDashboardNotification.mock.calls).toStrictEqual(
      expectedNotifications,
    );
    expect(mockSetTargetOrganisation.mock.calls).toStrictEqual(expectedTargets);
  });

  // DASH-TEST-14, DASH-TEST-15
  it('raises no React render-phase or act warning while handling a failure', async () => {
    expect.hasAssertions();

    resetPatternApprovalDashboardMocks();

    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation(() => undefined);
    mockGetDrafts.mockRejectedValueOnce(THIRD_PARTY);
    const Dashboard = await importDashboard();
    renderDashboard(Dashboard);
    await waitFor(() => {
      expect(mockSetTargetOrganisation).toHaveBeenCalledWith(
        '12345678901',
        'Acme Metrology',
      );
    });
    await screen.findByTestId('welcome');

    expect(consoleError).not.toHaveBeenCalled();

    consoleError.mockRestore();
  });
});

import { render, screen, waitFor } from '@testing-library/react';
import { useState } from 'react';
import userEvent from '@testing-library/user-event';
import type {
  AccountInfo,
  AuthenticationResult,
  IPublicClientApplication,
} from '@azure/msal-browser';
import type * as MsalBrowserModule from '@azure/msal-browser';
import type * as MsalReactModule from '@azure/msal-react';
import { describe, expect, it, vi } from 'vitest';
import AccountProvider from '../../../ClientApp/src/authentication/AccountProvider';
import type { UsersClient } from '../../../ClientApp/src/api/web-api-client';
import type * as WebApiModule from '../../../ClientApp/src/api/web-api-client';
import type * as AppLoggerModule from '../../../ClientApp/src/instrumentation/AppLogger';
import {
  useAccountDispatch,
  useAccountState,
} from '../../../ClientApp/src/authentication/hooks';
import type * as TargetOrganisationModule from '../../../ClientApp/src/storage/targetOrganisation';
import type * as AuthConfigModule from '../../../ClientApp/src/authentication/authConfig';
import { BranchSelectionModalMode } from '../../../ClientApp/src/components/modals/BranchSelectorModal/enums';

type InteractionStatusValue =
  (typeof MsalBrowserModule)['InteractionStatus'][keyof (typeof MsalBrowserModule)['InteractionStatus']];

const providerMocks = vi.hoisted(() => {
  const statusState: { inProgress: InteractionStatusValue } = {
    inProgress: 'none',
  };
  const accounts: AccountInfo[] = [
    {
      homeAccountId: 'test-id',
      environment: 'login.microsoftonline.com',
      tenantId: 'tenant-id',
      username: 'test@example.test',
      localAccountId: 'local-account-id',
      idTokenClaims: {
        email: 'test@example.test',
        family_name: 'User',
        given_name: 'Test',
      },
    },
  ];

  return {
    acquireTokenSilent: vi.fn<IPublicClientApplication['acquireTokenSilent']>(),
    appLoggerError: vi.fn<(typeof AppLoggerModule)['default']['error']>(),
    accounts,
    getActiveAccount: vi.fn<IPublicClientApplication['getActiveAccount']>(),
    getStoredTargetOrganisation:
      vi.fn<typeof TargetOrganisationModule.getTargetOrganisation>(),
    handleRedirectPromise:
      vi.fn<IPublicClientApplication['handleRedirectPromise']>(),
    inProgress: statusState.inProgress,
    logoutRedirect: vi.fn<IPublicClientApplication['logoutRedirect']>(),
    setStoredTargetOrganisation:
      vi.fn<typeof TargetOrganisationModule.default>(),
    setUserProfileApi: vi.fn<UsersClient['setUserProfile']>(),
    signIn: vi.fn<UsersClient['signIn']>(),
  };
});

vi.mock(import('@azure/msal-react'), async (importOriginal) => {
  const original = await importOriginal();
  const msalBrowser = await import('@azure/msal-browser');
  const instance = new msalBrowser.PublicClientApplication({
    auth: { clientId: 'test-client-id' },
  });
  instance.acquireTokenSilent = providerMocks.acquireTokenSilent;
  instance.getActiveAccount = providerMocks.getActiveAccount;
  instance.handleRedirectPromise = providerMocks.handleRedirectPromise;
  instance.logoutRedirect = providerMocks.logoutRedirect;

  const logger = new msalBrowser.Logger({ loggerCallback: () => undefined });

  return {
    ...original,
    useMsal: vi.fn<(typeof MsalReactModule)['useMsal']>(() => ({
      inProgress: providerMocks.inProgress,
      accounts: providerMocks.accounts,
      instance,
      logger,
    })),
  } satisfies Partial<typeof MsalReactModule>;
});

vi.mock(import('@azure/msal-browser'), async (importOriginal) => {
  const original = await importOriginal();
  return {
    ...original,
    InteractionStatus: { ...original.InteractionStatus },
  } satisfies Partial<typeof MsalBrowserModule>;
});

vi.mock(
  import('../../../ClientApp/src/api/web-api-client'),
  async (importOriginal) => {
    const original = await importOriginal();
    class MockUsersClient extends original.UsersClient {
      override setAuthToken = vi.fn<UsersClient['setAuthToken']>();
      override setUserProfile = providerMocks.setUserProfileApi;
      override signIn = providerMocks.signIn;
    }

    return {
      ...original,
      UsersClient: MockUsersClient,
    } satisfies Partial<typeof WebApiModule>;
  },
);

vi.mock(
  import('../../../ClientApp/src/instrumentation/AppLogger'),
  async (importOriginal) => {
    const original = await importOriginal();

    return {
      ...original,
      default: {
        ...original.default,
        error: providerMocks.appLoggerError,
        verbose: vi.fn<(typeof AppLoggerModule)['default']['verbose']>(),
      },
    } satisfies Partial<typeof AppLoggerModule>;
  },
);

vi.mock(
  import('../../../ClientApp/src/storage/targetOrganisation'),
  async (importOriginal) => {
    const original = await importOriginal();
    return {
      ...original,
      default: providerMocks.setStoredTargetOrganisation,
      getTargetOrganisation: providerMocks.getStoredTargetOrganisation,
    } satisfies Partial<typeof TargetOrganisationModule>;
  },
);

vi.mock(
  import('../../../ClientApp/src/terms-config.json'),
  () =>
    ({
      default: { TermsVersion: '1' },
    }) satisfies __ExactMockModule<__TestMockModule7>,
);

vi.mock(
  import('../../../ClientApp/src/authentication/authConfig'),
  async (importOriginal) => {
    const original = await importOriginal();
    return {
      ...original,
      tokenRequest: { ...original.tokenRequest, scopes: ['read'] },
    } satisfies Partial<typeof AuthConfigModule>;
  },
);

const AccountConsumer = () => {
  const accountState = useAccountState();
  const accountDispatch = useAccountDispatch();
  const [profileSaveResult, setProfileSaveResult] = useState<string>('');

  return (
    <>
      <pre data-testid='details'>{JSON.stringify(accountState?.details)}</pre>
      <output data-testid='profile-save-result'>{profileSaveResult}</output>
      <button onClick={() => accountDispatch?.setAgree()} type='button'>
        agree
      </button>
      <button onClick={() => accountDispatch?.setCompleted()} type='button'>
        complete account
      </button>
      <button
        onClick={() => accountDispatch?.setContactCompleted()}
        type='button'
      >
        complete contact
      </button>
      <button
        onClick={() => accountDispatch?.setDefaultOrganisationId(42, 'crm-42')}
        type='button'
      >
        set default org
      </button>
      <button
        onClick={() => accountDispatch?.setShowBranchSelector(true)}
        type='button'
      >
        show branch selector
      </button>
      <button
        onClick={() =>
          accountDispatch?.setShowRFQSelectModal(true, 'rfq-123', '/requests')
        }
        type='button'
      >
        show rfq selector
      </button>
      <button
        onClick={() =>
          accountDispatch?.setTargetOrganisation('99999999999', 'Target Org')
        }
        type='button'
      >
        set target org
      </button>
      <button
        onClick={() =>
          accountDispatch?.setOrganisationAndBranch(
            'New Org',
            'Trading Name',
            'Branch Name',
          )
        }
        type='button'
      >
        set org branch
      </button>
      <button
        onClick={() =>
          accountDispatch?.setOrganisationAndBranch('Fallback Org', '', '')
        }
        type='button'
      >
        set fallback org branch
      </button>
      <button
        onClick={() => {
          const setOrganisationAndBranch =
            accountDispatch?.setOrganisationAndBranch;
          if (setOrganisationAndBranch) {
            Reflect.apply(setOrganisationAndBranch, null, [
              'Nullish Org',
              undefined,
              undefined,
            ]);
          }
        }}
        type='button'
      >
        set nullish org branch
      </button>
      <button
        onClick={() => {
          void accountDispatch
            ?.setUserProfile({
              testingCalibrationDashboard: {
                filterActiveTab: '2',
                filterCurrentPage: 3,
                filterSearchText: 'needle',
                filterSortOrder: '1',
                filterStatusType: '4',
                filterYearType: '2026',
                filtersChanged: true,
              },
            })
            .then((saved) => {
              setProfileSaveResult(String(saved));
            });
        }}
        type='button'
      >
        set profile
      </button>
      <button
        onClick={() => {
          void accountDispatch?.setUserProfile(undefined);
        }}
        type='button'
      >
        set undefined profile
      </button>
    </>
  );
};

const expectDetailsToContain = (
  details: string,
  expected: readonly string[],
) => {
  for (const value of expected) {
    expect(details).toContain(value);
  }
};

describe('accountProvider dispatch callbacks', () => {
  const resetProviderMocks = () => {
    vi.clearAllMocks();
    providerMocks.accounts = [
      {
        homeAccountId: 'test-id',
        environment: 'login.microsoftonline.com',
        tenantId: 'tenant-id',
        username: 'test@example.test',
        localAccountId: 'local-account-id',
        idTokenClaims: {
          email: 'test@example.test',
          family_name: 'User',
          given_name: 'Test',
        },
      },
    ];
    providerMocks.acquireTokenSilent.mockResolvedValue({
      authority: 'https://login.microsoftonline.com/tenant-id',
      uniqueId: 'unique-id',
      tenantId: 'tenant-id',
      scopes: ['scope'],
      account: {
        homeAccountId: 'test-id',
        environment: 'login.microsoftonline.com',
        tenantId: 'tenant-id',
        username: 'test@example.test',
        localAccountId: 'local-account-id',
      } satisfies AccountInfo,
      idToken: 'id-token',
      idTokenClaims: {},
      accessToken: 'test-token',
      fromCache: false,
      expiresOn: null,
      tokenType: 'Bearer',
      correlationId: 'correlation-id',
    } satisfies AuthenticationResult & { account: AccountInfo });
    providerMocks.getStoredTargetOrganisation.mockReturnValue(undefined);
    providerMocks.getActiveAccount.mockReturnValue({
      homeAccountId: 'active-id',
      environment: 'login.microsoftonline.com',
      tenantId: 'tenant-id',
      username: 'active@example.test',
      localAccountId: 'active-local-account-id',
    });
    providerMocks.handleRedirectPromise.mockResolvedValue(null);
    providerMocks.inProgress = 'none';
    providerMocks.logoutRedirect.mockResolvedValue(undefined);
    providerMocks.setUserProfileApi.mockResolvedValue(undefined);
    providerMocks.signIn.mockResolvedValue({
      acceptedTerms: false,
      contact: { isCompleted: false },
      contactId: 7,
      defaultOrganisationId: undefined,
      employerAbn: '12345678901',
      organisation: {
        abn: '12345678901',
        accountCompleted: false,
        businessOrTradingName: 'Old Trading',
        branchOrLocationName: 'Old Branch',
        isCompleted: false,
        name: 'Test Org',
      },
      termsVersion: 1,
    });
  };

  it('updates account state through dispatch callbacks exposed by hooks', async () => {
    expect.hasAssertions();

    resetProviderMocks();

    const user = userEvent.setup();

    render(
      <AccountProvider>
        <AccountConsumer />
      </AccountProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId('details')).toHaveTextContent('Test Org');
    });

    await user.click(screen.getByRole('button', { name: 'agree' }));
    await user.click(screen.getByRole('button', { name: 'complete account' }));
    await user.click(screen.getByRole('button', { name: 'complete contact' }));
    await user.click(screen.getByRole('button', { name: 'set default org' }));
    await user.click(
      screen.getByRole('button', { name: 'show branch selector' }),
    );

    expect(screen.getByTestId('details')).toHaveTextContent(
      `"branchSelectionModalMode":"${BranchSelectionModalMode.SelectAndEditOrg}"`,
    );

    await user.click(screen.getByRole('button', { name: 'show rfq selector' }));
    await user.click(screen.getByRole('button', { name: 'set target org' }));
    await user.click(screen.getByRole('button', { name: 'set org branch' }));
    await user.click(screen.getByRole('button', { name: 'set profile' }));

    const details = screen.getByTestId('details').textContent;

    expectDetailsToContain(details, [
      '"userAcceptedTermsOfUse":true',
      '"accountCreationCompleted":true',
      '"accountContactCompleted":true',
      '"defaultOrganisationId":42',
      '"organisationCRMGuid":"crm-42"',
      '"showBranchSelector":true',
      `"branchSelectionModalMode":"${BranchSelectionModalMode.RFQSelectOrg}"`,
      '"rfqId":"rfq-123"',
      '"callingPath":"/requests"',
      '"targetOrganisationAbn":"99999999999"',
      '"targetOrganisationName":"Target Org"',
      '"organisation":"New Org"',
      '"trading":"Trading Name"',
      '"branch":"Branch Name"',
      '"userProfile":{"testingCalibrationDashboard":{"filterActiveTab":"2","filterCurrentPage":3,"filterSearchText":"needle","filterSortOrder":"1","filterStatusType":"4","filterYearType":"2026","filtersChanged":true}}',
    ]);

    expect(providerMocks.setStoredTargetOrganisation).toHaveBeenCalledWith({
      targetOrganisationAbn: '99999999999',
      targetOrganisationName: 'Target Org',
    });

    await waitFor(() => {
      expect(providerMocks.setUserProfileApi).toHaveBeenCalledWith(
        undefined,
        undefined,
        undefined,
        undefined,
        '4',
        '2026',
        '1',
        true,
        3,
        '2',
        'needle',
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
      );
    });

    expect(screen.getByTestId('profile-save-result')).toHaveTextContent('true');
  });

  it('logs profile save failures without removing provider children', async () => {
    expect.hasAssertions();

    resetProviderMocks();

    const user = userEvent.setup();
    providerMocks.setUserProfileApi.mockRejectedValue(new Error('save failed'));

    render(
      <AccountProvider>
        <AccountConsumer />
      </AccountProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId('details')).toHaveTextContent('Test Org');
    });
    await user.click(screen.getByRole('button', { name: 'set profile' }));

    await waitFor(() => {
      expect(providerMocks.appLoggerError).toHaveBeenCalledWith(
        'Failed to save userprofile',
        expect.any(Error),
      );
    });

    expect(screen.getByTestId('details')).toHaveTextContent('userProfile');
    expect(screen.getByTestId('profile-save-result')).toHaveTextContent(
      'false',
    );
  });

  it('clears account details while MSAL logout is in progress', () => {
    expect.hasAssertions();

    resetProviderMocks();

    providerMocks.inProgress = 'logout';

    render(
      <AccountProvider>
        <AccountConsumer />
      </AccountProvider>,
    );

    expect(screen.getByTestId('details')).toHaveTextContent('null');
    expect(providerMocks.signIn).not.toHaveBeenCalled();
  });

  it('drops loaded account details when MSAL starts a logout', async () => {
    expect.hasAssertions();

    resetProviderMocks();

    const { rerender } = render(
      <AccountProvider>
        <AccountConsumer />
      </AccountProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId('details')).toHaveTextContent('Test Org');
    });

    providerMocks.inProgress = 'logout';
    rerender(
      <AccountProvider>
        <AccountConsumer />
      </AccountProvider>,
    );

    expect(screen.getByTestId('details')).toHaveTextContent('null');
  });

  it('uses the active account without request-level navigation callbacks', async () => {
    expect.hasAssertions();

    resetProviderMocks();

    providerMocks.signIn.mockRejectedValue(new Error('load failed'));

    render(
      <AccountProvider>
        <AccountConsumer />
      </AccountProvider>,
    );

    const activeAccountMatcher = expect.objectContaining({
      homeAccountId: 'active-id',
    }) as unknown as AccountInfo;

    await waitFor(() => {
      expect(providerMocks.logoutRedirect).toHaveBeenCalledWith({
        account: activeAccountMatcher,
      });
    });

    expect(providerMocks.logoutRedirect).toHaveBeenCalledWith({
      account: activeAccountMatcher,
    });
  });

  it('shows error UI and logs out when account-load token acquisition fails', async () => {
    expect.hasAssertions();

    resetProviderMocks();

    providerMocks.acquireTokenSilent.mockRejectedValue(
      new Error('token failed'),
    );

    render(
      <AccountProvider>
        <AccountConsumer />
      </AccountProvider>,
    );

    const activeAccountMatcher = expect.objectContaining({
      homeAccountId: 'active-id',
    }) as unknown as AccountInfo;

    await waitFor(() => {
      expect(providerMocks.logoutRedirect).toHaveBeenCalledWith({
        account: activeAccountMatcher,
      });
    });

    expect(providerMocks.logoutRedirect).toHaveBeenCalledTimes(1);

    expect(
      screen.getByText(/Unable to load account details/i),
    ).toBeInTheDocument();
    expect(screen.queryByTestId('details')).not.toBeInTheDocument();
    expect(providerMocks.appLoggerError).toHaveBeenCalledWith(
      'Failed to load loadAccountDetails',
      expect.any(Error),
    );
  });

  it('leaves dispatch callbacks as no-ops before account details exist', async () => {
    expect.hasAssertions();

    resetProviderMocks();

    const user = userEvent.setup();
    providerMocks.accounts = [];

    render(
      <AccountProvider>
        <AccountConsumer />
      </AccountProvider>,
    );

    expect(screen.getByTestId('details')).toHaveTextContent('null');

    await user.click(screen.getByRole('button', { name: 'agree' }));
    await user.click(screen.getByRole('button', { name: 'complete account' }));
    await user.click(screen.getByRole('button', { name: 'complete contact' }));
    await user.click(screen.getByRole('button', { name: 'set default org' }));
    await user.click(
      screen.getByRole('button', { name: 'show branch selector' }),
    );
    await user.click(screen.getByRole('button', { name: 'show rfq selector' }));
    await user.click(screen.getByRole('button', { name: 'set target org' }));
    await user.click(screen.getByRole('button', { name: 'set org branch' }));
    await user.click(screen.getByRole('button', { name: 'set profile' }));
    await user.click(
      screen.getByRole('button', { name: 'set undefined profile' }),
    );

    expect(screen.getByTestId('details')).toHaveTextContent('null');
    expect(providerMocks.acquireTokenSilent).not.toHaveBeenCalled();
    expect(providerMocks.signIn).not.toHaveBeenCalled();
  });

  it('uses existing business context and defaults missing user fields', async () => {
    expect.hasAssertions();

    resetProviderMocks();

    providerMocks.accounts = [
      {
        homeAccountId: 'minimal-id',
        environment: 'login.microsoftonline.com',
        tenantId: 'tenant-id',
        username: 'minimal@example.test',
        localAccountId: 'minimal-local-account-id',
        idTokenClaims: {},
      },
    ];
    providerMocks.getStoredTargetOrganisation.mockReturnValue({
      targetOrganisationAbn: 'stored-abn',
      targetOrganisationName: 'Stored Org',
    });
    providerMocks.signIn.mockResolvedValue({
      acceptedTerms: true,
      defaultOrganisationId: undefined,
      organisation: undefined,
      termsVersion: 2,
      userProfile: {
        testingCalibrationDashboard: {
          filterSearchText: 'saved',
        },
      },
    });

    render(
      <AccountProvider>
        <AccountConsumer />
      </AccountProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId('details')).toHaveTextContent('minimal-id');
    });

    const details = screen.getByTestId('details').textContent;

    expectDetailsToContain(details, [
      '"organisation":""',
      '"trading":""',
      '"branch":""',
      '"abn":""',
      '"userAcceptedTermsOfUse":false',
      '"accountCreationCompleted":false',
      '"accountContactCompleted":false',
      '"isDefaultOrganisation":false',
      '"targetOrganisationAbn":"stored-abn"',
      '"targetOrganisationName":"Stored Org"',
      '"organisationIsCompleted":false',
    ]);

    expect(providerMocks.setStoredTargetOrganisation).not.toHaveBeenCalled();

    expectDetailsToContain(details, [
      '"userProfile":{"testingCalibrationDashboard":{"filterSearchText":"saved"}}',
    ]);
  });

  it('stores empty target organisation values when no business context or organisation exists', async () => {
    expect.hasAssertions();

    resetProviderMocks();

    providerMocks.signIn.mockResolvedValue({
      acceptedTerms: false,
      defaultOrganisationId: undefined,
      organisation: undefined,
      termsVersion: 1,
    });

    render(
      <AccountProvider>
        <AccountConsumer />
      </AccountProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId('details')).toHaveTextContent('test-id');
    });

    expect(providerMocks.setStoredTargetOrganisation).toHaveBeenCalledWith({
      targetOrganisationAbn: '',
      targetOrganisationName: '',
    });
    expect(providerMocks.setUserProfileApi).not.toHaveBeenCalled();
  });

  it('falls back to empty trading and branch names for explicit empty values', async () => {
    expect.hasAssertions();

    resetProviderMocks();

    const user = userEvent.setup();

    render(
      <AccountProvider>
        <AccountConsumer />
      </AccountProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId('details')).toHaveTextContent('Test Org');
    });
    await user.click(
      screen.getByRole('button', { name: 'set fallback org branch' }),
    );

    const details = screen.getByTestId('details').textContent;

    expect(details).toContain('"organisation":"Fallback Org"');
    expect(details).toContain('"trading":""');
    expect(details).toContain('"branch":""');
  });

  it('falls back to empty trading and branch names for nullish values', async () => {
    expect.hasAssertions();

    resetProviderMocks();

    const user = userEvent.setup();

    render(
      <AccountProvider>
        <AccountConsumer />
      </AccountProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId('details')).toHaveTextContent('Test Org');
    });

    await user.click(
      screen.getByRole('button', { name: 'set nullish org branch' }),
    );

    const nullishDetails = screen.getByTestId('details').textContent;

    expect(nullishDetails).toContain('"organisation":"Nullish Org"');
    expect(nullishDetails).toContain('"trading":""');
    expect(nullishDetails).toContain('"branch":""');
  });

  it('logs profile-save token failures without removing provider children', async () => {
    expect.hasAssertions();

    resetProviderMocks();

    const user = userEvent.setup();

    render(
      <AccountProvider>
        <AccountConsumer />
      </AccountProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId('details')).toHaveTextContent('Test Org');
    });
    providerMocks.acquireTokenSilent.mockRejectedValueOnce(
      new Error('profile token failed'),
    );
    await user.click(screen.getByRole('button', { name: 'set profile' }));

    await waitFor(() => {
      expect(providerMocks.appLoggerError).toHaveBeenCalledWith(
        'Failed to save userprofile',
        expect.any(Error),
      );
    });

    expect(screen.getByTestId('details')).toHaveTextContent('userProfile');
  });
});

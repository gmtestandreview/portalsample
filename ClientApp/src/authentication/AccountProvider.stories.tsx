import { useMemo, useState } from 'react';
import {
  InteractionStatus,
  PublicClientApplication,
} from '@azure/msal-browser';
import type { AccountInfo, AuthenticationResult } from '@azure/msal-browser';
import { MsalContext, MsalProvider } from '@azure/msal-react';
import { http, HttpResponse } from 'msw';
import { expect, waitFor } from 'storybook/test';
import preview from '../../../.storybook/preview';
import persistTargetOrganisation, {
  clearTargetOrganisation,
} from '../storage/targetOrganisation';
import AccountProvider from './AccountProvider';
import { mergeCompleteAccountContext } from './accountContextHelpers';
import { useAccountDispatch, useAccountState } from './hooks';

const account: AccountInfo = {
  homeAccountId: 'storybook-account',
  environment: 'login.microsoftonline.com',
  tenantId: 'storybook-tenant',
  username: 'storybook@example.test',
  localAccountId: 'storybook-local-account',
  idTokenClaims: {
    email: 'storybook@example.test',
    given_name: 'Story',
    family_name: 'Book',
  },
};
const { idTokenClaims: _idTokenClaims, ...accountWithoutClaims } = account;
accountWithoutClaims.homeAccountId = 'storybook-account-without-claims';

const createMsalInstance = (
  accounts: AccountInfo[] = [account],
  failRedirectHandling = false,
  failLogoutRedirect = false,
) => {
  const instance = new PublicClientApplication({
    auth: { clientId: 'storybook-client-id' },
  });
  instance.getAllAccounts = () => accounts;
  instance.handleRedirectPromise = () =>
    failRedirectHandling
      ? Promise.reject(new Error('Redirect handling failed'))
      : Promise.resolve(null);
  instance.logoutRedirect = () =>
    failLogoutRedirect
      ? Promise.reject(new Error('Logout redirect failed'))
      : Promise.resolve();
  instance.acquireTokenSilent = () =>
    Promise.resolve({
      authority: 'https://login.microsoftonline.com/storybook-tenant',
      uniqueId: account.localAccountId,
      tenantId: account.tenantId,
      scopes: [],
      account,
      idToken: 'storybook-id-token',
      idTokenClaims: {},
      accessToken: 'storybook-access-token',
      fromCache: true,
      expiresOn: null,
      tokenType: 'Bearer',
      correlationId: 'storybook-correlation-id',
    } satisfies AuthenticationResult);
  return instance;
};

const AccountSummary = () => {
  const state = useAccountState();
  return (
    <output aria-label='Account details'>
      {JSON.stringify(state?.details)}
    </output>
  );
};

const AccountActions = () => {
  const dispatch = useAccountDispatch();
  return (
    <>
      <button onClick={() => dispatch?.setAgree()} type='button'>
        Accept terms
      </button>
      <button onClick={() => dispatch?.setCompleted()} type='button'>
        Complete account
      </button>
      <button onClick={() => dispatch?.setContactCompleted()} type='button'>
        Complete contact
      </button>
    </>
  );
};

const OrganisationActions = () => {
  const dispatch = useAccountDispatch();
  return (
    <>
      <button
        onClick={() => dispatch?.setDefaultOrganisationId(42, 'crm-42')}
        type='button'
      >
        Set default organisation
      </button>
      <button
        onClick={() =>
          dispatch?.setOrganisationAndBranch(
            'New Org',
            'New Trading',
            'New Branch',
          )
        }
        type='button'
      >
        Set organisation and branch
      </button>
      <button
        onClick={() => {
          dispatch?.setOrganisationAndBranch('Cleared Org', '', '');
        }}
        type='button'
      >
        Clear trading and branch names
      </button>
      <button
        onClick={() => {
          if (dispatch) {
            Reflect.apply(dispatch.setOrganisationAndBranch, null, [
              'Nullish Org',
              null,
              undefined,
            ]);
          }
        }}
        type='button'
      >
        Normalize missing trading and branch names
      </button>
      <button
        onClick={() =>
          dispatch?.setTargetOrganisation('12345678901', 'Target Org')
        }
        type='button'
      >
        Set target organisation
      </button>
    </>
  );
};

const SelectionActions = () => {
  const dispatch = useAccountDispatch();
  return (
    <>
      <button
        onClick={() => dispatch?.setShowBranchSelector(true)}
        type='button'
      >
        Show branch selector
      </button>
      <button
        onClick={() =>
          dispatch?.setShowRFQSelectModal(true, 'rfq-42', '/requests')
        }
        type='button'
      >
        Show request selector
      </button>
    </>
  );
};

const ProfileActions = () => {
  const dispatch = useAccountDispatch();
  const saveProfile = async () => {
    const saved = await dispatch?.setUserProfile({
      firstName: 'Story',
      lastName: 'Book',
    });
    const result = document.querySelector('[data-profile-result]');
    if (result) result.textContent = String(saved);
  };
  return (
    <>
      <button onClick={() => void saveProfile()} type='button'>
        Save profile
      </button>
      <button
        onClick={() => void dispatch?.setUserProfile(undefined)}
        type='button'
      >
        Save undefined profile
      </button>
      <output aria-label='Profile save result' data-profile-result='true' />
    </>
  );
};

const AccountConsumer = () => (
  <main>
    <h1>Account provider harness</h1>
    <AccountSummary />
    <AccountActions />
    <OrganisationActions />
    <SelectionActions />
    <ProfileActions />
  </main>
);

interface AccountHarnessProps {
  hasAccount?: boolean;
  accountInfo?: AccountInfo;
  failRedirectHandling?: boolean;
  failLogoutRedirect?: boolean;
}

const AccountHarness = ({
  hasAccount = true,
  accountInfo = account,
  failRedirectHandling = false,
  failLogoutRedirect = false,
}: AccountHarnessProps) => {
  const [instance] = useState(() =>
    createMsalInstance(
      hasAccount ? [accountInfo] : [],
      failRedirectHandling,
      failLogoutRedirect,
    ),
  );
  return (
    <MsalProvider instance={instance}>
      <AccountProvider>
        <AccountConsumer />
      </AccountProvider>
    </MsalProvider>
  );
};

const LogoutHarness = () => {
  const [instance] = useState(() => createMsalInstance());
  const [inProgress, setInProgress] = useState<InteractionStatus>(
    InteractionStatus.None,
  );
  const contextValue = useMemo(
    () => ({
      instance,
      inProgress,
      accounts: [account],
      logger: instance.getLogger(),
    }),
    [instance, inProgress],
  );
  return (
    <MsalContext value={contextValue}>
      <AccountProvider>
        <button
          onClick={() => {
            setInProgress(InteractionStatus.Logout);
          }}
          type='button'
        >
          Sign out
        </button>
        <AccountSummary />
      </AccountProvider>
    </MsalContext>
  );
};

const meta = preview.meta({
  component: AccountHarness,
  render: () => <AccountHarness />,
});

const successfulAccount = {
  acceptedTerms: false,
  contact: { isCompleted: false },
  contactId: 7,
  defaultOrganisationId: 7,
  employerAbn: '12345678901',
  organisation: {
    abn: '12345678901',
    accountCompleted: false,
    businessOrTradingName: 'Story Trading',
    branchOrLocationName: 'Story Branch',
    isCompleted: false,
    name: 'Story Organisation',
  },
  termsVersion: 0,
};

const NO_ACCOUNT_ACTIONS = [
  'Accept terms',
  'Complete account',
  'Complete contact',
  'Set default organisation',
  'Set organisation and branch',
  'Clear trading and branch names',
  'Set target organisation',
  'Show branch selector',
  'Show request selector',
  'Save profile',
  'Save undefined profile',
] as const;
const TARGET_ORGANISATION_STORAGE_KEY = 'targetOrganisation';

export const LoadsAccountAndExercisesDispatches = meta.story({
  render: () => <AccountHarness />,
  beforeEach: ({ msw }) => {
    clearTargetOrganisation();
    msw.use(
      http.post('/api/users/sign-in', () =>
        HttpResponse.json(successfulAccount),
      ),
      http.put(
        '/api/users/set-userprofile',
        () => new HttpResponse(null, { status: 204 }),
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() =>
      expect(canvas.getByLabelText('Account details')).toHaveTextContent(
        'Story Organisation',
      ),
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Accept terms' }));
    await userEvent.click(
      canvas.getByRole('button', { name: 'Complete account' }),
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Complete contact' }),
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Set default organisation' }),
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Set organisation and branch' }),
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Show branch selector' }),
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Show request selector' }),
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Set target organisation' }),
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Save profile' }));
    await expect(canvas.getByLabelText('Account details')).toHaveTextContent(
      'New Org',
    );
    await expect(canvas.getByLabelText('Account details')).toHaveTextContent(
      'crm-42',
    );
    await expect(canvas.getByLabelText('Account details')).toHaveTextContent(
      'rfq-42',
    );
    await expect(
      await canvas.findByLabelText('Profile save result'),
    ).toHaveTextContent('true');
  },
});

export const NormalizesMissingTradingAndBranchNames = meta.story({
  render: () => <AccountHarness />,
  beforeEach: ({ msw }) => {
    clearTargetOrganisation();
    msw.use(
      http.post('/api/users/sign-in', () =>
        HttpResponse.json(successfulAccount),
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() =>
      expect(canvas.getByLabelText('Account details')).toHaveTextContent(
        'Story Organisation',
      ),
    );
    await userEvent.click(
      canvas.getByRole('button', {
        name: 'Normalize missing trading and branch names',
      }),
    );
    await expect(canvas.getByLabelText('Account details')).toHaveTextContent(
      '"trading":"","branch":""',
    );
  },
});

export const HandlesFailedSignIn = meta.story({
  render: () => <AccountHarness failRedirectHandling failLogoutRedirect />,
  beforeEach: ({ msw }) => {
    msw.use(
      http.post('/api/users/sign-in', () =>
        HttpResponse.json({ message: 'Unavailable' }, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas }) => {
    await canvas.findByText(/Unable to load account details/i);
    await expect(
      canvas.queryByRole('heading', { name: 'Account provider harness' }),
    ).not.toBeInTheDocument();
  },
});

export const NoAccountKeepsProtectedContentAvailable = meta.story({
  render: () => <AccountHarness hasAccount={false} />,
  beforeEach: () => {
    clearTargetOrganisation();
    return () => {
      clearTargetOrganisation();
    };
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByRole('heading', { name: 'Account provider harness' });
    for (const name of NO_ACCOUNT_ACTIONS) {
      await userEvent.click(canvas.getByRole('button', { name }));
    }
    await expect(canvas.getByLabelText('Account details')).toHaveTextContent(
      'null',
    );
    await expect(canvas.getByText('false')).toBeInTheDocument();
  },
});

export const LoadsAccountWithoutOptionalTokenClaims = meta.story({
  render: () => <AccountHarness accountInfo={accountWithoutClaims} />,
  beforeEach: ({ msw }) => {
    clearTargetOrganisation();
    msw.use(
      http.post('/api/users/sign-in', () =>
        HttpResponse.json(successfulAccount),
      ),
    );
  },
  play: async ({ canvas }) => {
    await waitFor(() =>
      expect(canvas.getByLabelText('Account details')).toHaveTextContent(
        'Story Organisation',
      ),
    );
    await expect(canvas.getByLabelText('Account details')).toHaveTextContent(
      'targetOrganisationAbn',
    );
    await expect(
      canvas.getByLabelText('Account details'),
    ).not.toHaveTextContent('email');
  },
});

export const HandlesIncompleteAccountContext = meta.story({
  render: () => (
    <output aria-label='Merged account context'>
      {mergeCompleteAccountContext(null, null) ? 'Merged' : 'null'}
    </output>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByLabelText('Merged account context'),
    ).toHaveTextContent('null');
  },
});

export const LoadsCurrentTermsAndEmployerAbnFallback = meta.story({
  render: () => <AccountHarness />,
  beforeEach: ({ msw }) => {
    clearTargetOrganisation();
    msw.use(
      http.post('/api/users/sign-in', () =>
        HttpResponse.json({
          ...successfulAccount,
          acceptedTerms: true,
          termsVersion: '1',
          employerAbn: '98765432109',
          organisation: { ...successfulAccount.organisation, abn: undefined },
        }),
      ),
    );
  },
  play: async ({ canvas }) => {
    await waitFor(() =>
      expect(canvas.getByLabelText('Account details')).toHaveTextContent(
        '"userAcceptedTermsOfUse":true',
      ),
    );
    await expect(canvas.getByLabelText('Account details')).toHaveTextContent(
      '"abn":"98765432109"',
    );
  },
});

export const KeepsExistingTargetOrganisation = meta.story({
  render: () => <AccountHarness />,
  beforeEach: ({ msw }) => {
    persistTargetOrganisation({
      targetOrganisationAbn: '11111111111',
      targetOrganisationName: 'Persisted target',
    });
    msw.use(
      http.post('/api/users/sign-in', () =>
        HttpResponse.json(successfulAccount),
      ),
    );
    return () => {
      clearTargetOrganisation();
    };
  },
  play: async ({ canvas }) => {
    await waitFor(() =>
      expect(canvas.getByLabelText('Account details')).toHaveTextContent(
        'Persisted target',
      ),
    );
    await expect(canvas.getByLabelText('Account details')).toHaveTextContent(
      '11111111111',
    );
  },
});

export const DefaultsMissingPersistedTargetFields = meta.story({
  render: () => <AccountHarness />,
  beforeEach: ({ msw }) => {
    globalThis.sessionStorage.setItem(TARGET_ORGANISATION_STORAGE_KEY, '{}');
    msw.use(
      http.post('/api/users/sign-in', () =>
        HttpResponse.json(successfulAccount),
      ),
    );
    return () => {
      clearTargetOrganisation();
    };
  },
  play: async ({ canvas }) => {
    await waitFor(() =>
      expect(canvas.getByLabelText('Account details')).toHaveTextContent(
        'Story Organisation',
      ),
    );
    await expect(canvas.getByLabelText('Account details')).toHaveTextContent(
      '"targetOrganisation":{"targetOrganisationAbn":"","targetOrganisationName":""}',
    );
  },
});

export const ClearsOptionalOrganisationNames = meta.story({
  render: () => <AccountHarness />,
  beforeEach: ({ msw }) => {
    clearTargetOrganisation();
    msw.use(
      http.post('/api/users/sign-in', () =>
        HttpResponse.json(successfulAccount),
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() =>
      expect(canvas.getByLabelText('Account details')).toHaveTextContent(
        'Story Organisation',
      ),
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Clear trading and branch names' }),
    );
    await expect(canvas.getByLabelText('Account details')).toHaveTextContent(
      '"trading":""',
    );
    await expect(canvas.getByLabelText('Account details')).toHaveTextContent(
      '"branch":""',
    );
  },
});

export const HandlesMissingOrganisationFields = meta.story({
  render: () => <AccountHarness />,
  beforeEach: ({ msw }) => {
    clearTargetOrganisation();
    msw.use(
      http.post('/api/users/sign-in', () =>
        HttpResponse.json({
          ...successfulAccount,
          organisation: undefined,
          contact: undefined,
          defaultOrganisationId: undefined,
          employerAbn: undefined,
        }),
      ),
    );
  },
  play: async ({ canvas }) => {
    await waitFor(() =>
      expect(canvas.getByLabelText('Account details')).toHaveTextContent(
        '"organisation":""',
      ),
    );
    await expect(canvas.getByLabelText('Account details')).toHaveTextContent(
      '"isDefaultOrganisation":false',
    );
  },
});

export const HandlesProfileSaveFailure = meta.story({
  render: () => <AccountHarness />,
  beforeEach: ({ msw }) => {
    clearTargetOrganisation();
    msw.use(
      http.post('/api/users/sign-in', () =>
        HttpResponse.json(successfulAccount),
      ),
      http.put('/api/users/set-userprofile', () =>
        HttpResponse.json({ message: 'Unavailable' }, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() =>
      expect(canvas.getByLabelText('Account details')).toHaveTextContent(
        'Story Organisation',
      ),
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Save profile' }));
    await waitFor(() =>
      expect(canvas.getByLabelText('Profile save result')).toHaveTextContent(
        'false',
      ),
    );
  },
});

export const HandlesNullSignInResponse = meta.story({
  render: () => <AccountHarness />,
  beforeEach: ({ msw }) => {
    clearTargetOrganisation();
    msw.use(http.post('/api/users/sign-in', () => HttpResponse.json(null)));
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByText(/Unable to load account details/i),
    ).toBeVisible();
  },
});

export const ClearsLoadedAccountDuringLogout = meta.story({
  render: () => <LogoutHarness />,
  beforeEach: ({ msw }) => {
    clearTargetOrganisation();
    msw.use(
      http.post('/api/users/sign-in', () =>
        HttpResponse.json(successfulAccount),
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() =>
      expect(canvas.getByLabelText('Account details')).toHaveTextContent(
        'Story Organisation',
      ),
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Sign out' }));
    await waitFor(() =>
      expect(canvas.getByLabelText('Account details')).toHaveTextContent(
        'null',
      ),
    );
  },
});

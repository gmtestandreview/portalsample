import { InteractionStatus, Logger } from '@azure/msal-browser';
import type {
  AccountInfo,
  IPublicClientApplication,
} from '@azure/msal-browser';
import type { IMsalContext } from '@azure/msal-react';
import { vi } from 'vitest';

/**
 * Builds a mock of the MSAL React module whose `useMsal` hook returns a fixed,
 * authenticated context for unit tests.
 */
export const createMockMsalReactModule = (
  acquireTokenSilentMock: IPublicClientApplication['acquireTokenSilent'],
) => {
  const mockAccount = {
    homeAccountId: 'test-account',
    environment: 'login.microsoftonline.com',
    tenantId: 'test-tenant',
    username: 'test@example.com',
    localAccountId: 'test-local-account',
  } satisfies AccountInfo;
  const msalInstance = {
    initialize: vi.fn<IPublicClientApplication['initialize']>(),
    acquireTokenPopup: vi.fn<IPublicClientApplication['acquireTokenPopup']>(),
    acquireTokenRedirect:
      vi.fn<IPublicClientApplication['acquireTokenRedirect']>(),
    acquireTokenSilent: acquireTokenSilentMock,
    acquireTokenByCode: vi.fn<IPublicClientApplication['acquireTokenByCode']>(),
    addEventCallback: vi.fn<IPublicClientApplication['addEventCallback']>(),
    removeEventCallback:
      vi.fn<IPublicClientApplication['removeEventCallback']>(),
    addPerformanceCallback:
      vi.fn<IPublicClientApplication['addPerformanceCallback']>(),
    removePerformanceCallback:
      vi.fn<IPublicClientApplication['removePerformanceCallback']>(),
    getAccount: vi.fn<IPublicClientApplication['getAccount']>(),
    getAllAccounts: vi.fn<IPublicClientApplication['getAllAccounts']>(),
    handleRedirectPromise:
      vi.fn<IPublicClientApplication['handleRedirectPromise']>(),
    loginPopup: vi.fn<IPublicClientApplication['loginPopup']>(),
    loginRedirect: vi.fn<IPublicClientApplication['loginRedirect']>(),
    logoutRedirect: vi.fn<IPublicClientApplication['logoutRedirect']>(),
    logoutPopup: vi.fn<IPublicClientApplication['logoutPopup']>(),
    ssoSilent: vi.fn<IPublicClientApplication['ssoSilent']>(),
    getLogger: vi.fn<IPublicClientApplication['getLogger']>(),
    setLogger: vi.fn<IPublicClientApplication['setLogger']>(),
    setActiveAccount: vi.fn<IPublicClientApplication['setActiveAccount']>(),
    getActiveAccount: vi.fn<IPublicClientApplication['getActiveAccount']>(),
    initializeWrapperLibrary:
      vi.fn<IPublicClientApplication['initializeWrapperLibrary']>(),
    setNavigationClient:
      vi.fn<IPublicClientApplication['setNavigationClient']>(),
    getConfiguration: vi.fn<IPublicClientApplication['getConfiguration']>(),
    hydrateCache: vi.fn<IPublicClientApplication['hydrateCache']>(),
    clearCache: vi.fn<IPublicClientApplication['clearCache']>(),
    loadDpopNonce: vi.fn<IPublicClientApplication['loadDpopNonce']>(),
  } satisfies IPublicClientApplication;
  const msalContext = {
    accounts: [mockAccount],
    instance: msalInstance,
    inProgress: InteractionStatus.None,
    // Silence logger output in tests
    logger: new Logger({ loggerCallback: () => undefined }),
  } satisfies IMsalContext;
  return { useMsal: () => msalContext };
};

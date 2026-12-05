import type { AuthenticationResult } from '@azure/msal-browser';

export const createMockAuthenticationResult = (accessToken: string) =>
  ({
    authority: 'https://login.microsoftonline.com/test-tenant',
    uniqueId: 'test-unique-id',
    tenantId: 'test-tenant',
    scopes: ['openid'],
    account: {
      homeAccountId: 'test-account',
      environment: 'login.microsoftonline.com',
      tenantId: 'test-tenant',
      username: 'test@example.com',
      localAccountId: 'test-local-account',
    },
    idToken: 'test-id-token',
    idTokenClaims: {},
    accessToken,
    fromCache: false,
    expiresOn: new Date('2026-01-01T00:00:00.000Z'),
    tokenType: 'Bearer',
    correlationId: 'test-correlation-id',
  }) satisfies AuthenticationResult & {
    account: NonNullable<AuthenticationResult['account']>;
  };

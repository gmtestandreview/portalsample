import type { Meta, StoryObj } from '@storybook/react-vite';
import { LogLevel } from '@azure/msal-browser';
import { expect } from 'storybook/test';
import {
  authRequest,
  configuration,
  redirectUri,
  resolveAuthConfigValues,
  scopes,
  tokenRequest,
} from './authConfig';

const assertAuthenticationConfiguration = async () => {
  await expect(authRequest.redirectUri).toBe(redirectUri);
  await expect(authRequest.scopes).toBe(scopes);
  await expect(tokenRequest.scopes).toBe(scopes);
  await expect(scopes).toHaveLength(2);
  await expect(
    resolveAuthConfigValues({
      VITE_B2C_REDIRECT_URL: '',
      VITE_B2C_CLIENTID: '',
      VITE_B2C_KNOWN_AUTHORITIES: '',
      VITE_B2C_READ_SCOPE: '',
      VITE_B2C_USER_IMPERSONATION_SCOPE: '',
    }),
  ).toEqual({
    redirectUri: '',
    clientId: '',
    knownAuthority: '',
    scopes: ['', ''],
  });
  await expect(
    resolveAuthConfigValues({
      VITE_B2C_REDIRECT_URL: '/redirect',
      VITE_B2C_CLIENTID: 'client',
      VITE_B2C_KNOWN_AUTHORITIES: 'authority',
      VITE_B2C_READ_SCOPE: 'read',
      VITE_B2C_USER_IMPERSONATION_SCOPE: 'impersonate',
    }),
  ).toEqual({
    redirectUri: '/redirect',
    clientId: 'client',
    knownAuthority: 'authority',
    scopes: ['read', 'impersonate'],
  });

  const navigate = configuration.auth.onRedirectNavigate?.(redirectUri);
  await expect(typeof navigate).toBe('boolean');

  const logger = configuration.system?.loggerOptions?.loggerCallback;
  if (!logger) {
    throw new Error('Expected the MSAL logger callback to be configured.');
  }

  const errorDescriptor = Object.getOwnPropertyDescriptor(console, 'error');
  let loggedMessage = '';
  try {
    console.error = (message?: unknown) => {
      if (typeof message === 'string') {
        loggedMessage = message;
      }
    };
    logger(LogLevel.Error, 'Authentication error', true);
    await expect(loggedMessage).toBe('');
    logger(LogLevel.Warning, 'Authentication warning', false);
    await expect(loggedMessage).toBe('');
    logger(LogLevel.Error, 'Authentication error', false);
    await expect(loggedMessage).toBe('Authentication error');
  } finally {
    if (errorDescriptor) {
      Object.defineProperty(console, 'error', errorDescriptor);
    }
  }
};

const meta = {
  component: () => (
    <output>Authentication config paths are checked in play.</output>
  ),
  title: 'Authentication/Auth config',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const CoversAuthenticationConfiguration: Story = {
  play: assertAuthenticationConfiguration,
};

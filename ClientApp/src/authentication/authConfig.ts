import { BrowserUtils, LogLevel } from '@azure/msal-browser';
import type { Configuration, RedirectRequest } from '@azure/msal-browser';
import { env } from '../env';

type AuthEnvironment = Pick<
  typeof env,
  | 'VITE_B2C_REDIRECT_URL'
  | 'VITE_B2C_CLIENTID'
  | 'VITE_B2C_KNOWN_AUTHORITIES'
  | 'VITE_B2C_READ_SCOPE'
  | 'VITE_B2C_USER_IMPERSONATION_SCOPE'
>;

export const resolveAuthConfigValues = (source: AuthEnvironment) => ({
  redirectUri: source.VITE_B2C_REDIRECT_URL || '',
  clientId: source.VITE_B2C_CLIENTID || '',
  knownAuthority: source.VITE_B2C_KNOWN_AUTHORITIES || '',
  scopes: [
    source.VITE_B2C_READ_SCOPE || '',
    source.VITE_B2C_USER_IMPERSONATION_SCOPE || '',
  ],
});

const authValues = resolveAuthConfigValues(env);
export const redirectUri = authValues.redirectUri;

export const configuration: Configuration = {
  auth: {
    clientId: authValues.clientId,
    authority: env.VITE_B2C_AUTHORITY,
    knownAuthorities: [authValues.knownAuthority],
    redirectUri,
    postLogoutRedirectUri: env.VITE_B2C_POST_LOGOUT_REDIRECT_URL,
    onRedirectNavigate: () => !BrowserUtils.isInIframe(),
  },
  system: {
    loggerOptions: {
      loggerCallback: (
        level: LogLevel,
        message: string,
        containsPii: boolean,
      ): void => {
        if (containsPii) {
          return;
        }
        if (level === LogLevel.Error) {
          console.error(message);
        }
      },
      piiLoggingEnabled: false,
    },
    popupBridgeTimeout: 60000,
    iframeBridgeTimeout: 6000,
    navigatePopups: true,
  },
};

export const scopes: string[] = authValues.scopes;

export const authRequest: RedirectRequest = {
  redirectUri,
  scopes,
};

export const tokenRequest = {
  scopes,
};

export interface EnvType {
  VITE_B2C_CLIENTID: string;
  VITE_B2C_AUTHORITY: string;
  VITE_B2C_KNOWN_AUTHORITIES: string;
  VITE_B2C_POST_LOGOUT_REDIRECT_URL: string;
  VITE_B2C_READ_SCOPE: string;
  VITE_B2C_USER_IMPERSONATION_SCOPE: string;
  VITE_B2C_REDIRECT_URL: string;
  VITE_EXTERNAL_REDIRECT_URL: string;
  VITE_APPINSIGHTS_INSTRUMENTATIONKEY: string;
  VITE_APPINSIGHTS_CONN_STRING: string;
  VITE_GA_TRACKINGID: string;
  VITE_ENVIRONMENT: string;
}

export interface EnvironmentSources {
  runtimeEnv: Record<string, unknown>;
  buildTimeEnv: Partial<Record<keyof EnvType, string | undefined>>;
  isDevelopment: boolean;
  mode: string;
}

const requiredVars: readonly (keyof EnvType)[] = [
  'VITE_B2C_CLIENTID',
  'VITE_B2C_AUTHORITY',
  'VITE_B2C_KNOWN_AUTHORITIES',
  'VITE_B2C_POST_LOGOUT_REDIRECT_URL',
  'VITE_B2C_READ_SCOPE',
  'VITE_B2C_USER_IMPERSONATION_SCOPE',
  'VITE_B2C_REDIRECT_URL',
  'VITE_EXTERNAL_REDIRECT_URL',
  'VITE_APPINSIGHTS_INSTRUMENTATIONKEY',
  'VITE_APPINSIGHTS_CONN_STRING',
  'VITE_GA_TRACKINGID',
  'VITE_ENVIRONMENT',
];

// Telemetry is reported as missing only outside development. Local dev and
// Storybook have no instrumentation backend to point these at, so the app
// degrades cleanly without them. Production builds still report missing
// telemetry configuration rather than silently accepting an incomplete setup.
const developmentOptionalVars = new Set<keyof EnvType>([
  'VITE_APPINSIGHTS_INSTRUMENTATIONKEY',
  'VITE_GA_TRACKINGID',
]);

const buildTimeEnv: EnvironmentSources['buildTimeEnv'] = {
  VITE_B2C_CLIENTID: import.meta.env.VITE_B2C_CLIENTID,
  VITE_B2C_AUTHORITY: import.meta.env.VITE_B2C_AUTHORITY,
  VITE_B2C_KNOWN_AUTHORITIES: import.meta.env.VITE_B2C_KNOWN_AUTHORITIES,
  VITE_B2C_POST_LOGOUT_REDIRECT_URL: import.meta.env
    .VITE_B2C_POST_LOGOUT_REDIRECT_URL,
  VITE_B2C_READ_SCOPE: import.meta.env.VITE_B2C_READ_SCOPE,
  VITE_B2C_USER_IMPERSONATION_SCOPE: import.meta.env
    .VITE_B2C_USER_IMPERSONATION_SCOPE,
  VITE_B2C_REDIRECT_URL: import.meta.env.VITE_B2C_REDIRECT_URL,
  VITE_EXTERNAL_REDIRECT_URL: import.meta.env.VITE_EXTERNAL_REDIRECT_URL,
  VITE_APPINSIGHTS_INSTRUMENTATIONKEY: import.meta.env
    .VITE_APPINSIGHTS_INSTRUMENTATIONKEY,
  VITE_APPINSIGHTS_CONN_STRING: import.meta.env.VITE_APPINSIGHTS_CONN_STRING,
  VITE_GA_TRACKINGID: import.meta.env.VITE_GA_TRACKINGID,
  VITE_ENVIRONMENT: import.meta.env.VITE_ENVIRONMENT,
};

const getEnvValue = (
  key: keyof EnvType,
  sources: EnvironmentSources,
): string => {
  const runtimeValue = Reflect.get(sources.runtimeEnv, key);

  if (typeof runtimeValue === 'string' && runtimeValue.length > 0) {
    return runtimeValue;
  }

  const buildTimeValue = Reflect.get(sources.buildTimeEnv, key);
  return typeof buildTimeValue === 'string' ? buildTimeValue : '';
};

const getMissingRequiredVars = (sources: EnvironmentSources) =>
  requiredVars.filter((key) => {
    if (
      sources.isDevelopment &&
      sources.mode !== 'production' &&
      developmentOptionalVars.has(key)
    ) {
      return false;
    }

    return !getEnvValue(key, sources);
  });

const ALLOWED_REDIRECT_HOSTS = ['measurement.gov.au', 'localhost'];

const isAllowedRedirectHost = (urlStr: string): boolean => {
  try {
    const { hostname } = new URL(urlStr);
    return ALLOWED_REDIRECT_HOSTS.some(
      (host) => hostname === host || hostname.endsWith(`.${host}`),
    );
  } catch {
    return false;
  }
};

export const resolveEnvironment = (sources: EnvironmentSources) => {
  const missingRequiredVars = getMissingRequiredVars(sources);
  const values = resolveEnvironmentValues(sources);
  const externalRedirectUrl = values.VITE_EXTERNAL_REDIRECT_URL;
  if (externalRedirectUrl && !isAllowedRedirectHost(externalRedirectUrl)) {
    throw new Error(
      `[env] VITE_EXTERNAL_REDIRECT_URL "${externalRedirectUrl}" is not in the allowed domain list (measurement.gov.au or localhost).`,
    );
  }
  return { values, missingRequiredVars };
};

const resolveEnvironmentValues = (sources: EnvironmentSources): EnvType => ({
  VITE_B2C_CLIENTID: getEnvValue('VITE_B2C_CLIENTID', sources),
  VITE_B2C_AUTHORITY: getEnvValue('VITE_B2C_AUTHORITY', sources),
  VITE_B2C_KNOWN_AUTHORITIES: getEnvValue(
    'VITE_B2C_KNOWN_AUTHORITIES',
    sources,
  ),
  VITE_B2C_POST_LOGOUT_REDIRECT_URL: getEnvValue(
    'VITE_B2C_POST_LOGOUT_REDIRECT_URL',
    sources,
  ),
  VITE_B2C_READ_SCOPE: getEnvValue('VITE_B2C_READ_SCOPE', sources),
  VITE_B2C_USER_IMPERSONATION_SCOPE: getEnvValue(
    'VITE_B2C_USER_IMPERSONATION_SCOPE',
    sources,
  ),
  VITE_B2C_REDIRECT_URL: getEnvValue('VITE_B2C_REDIRECT_URL', sources),
  VITE_EXTERNAL_REDIRECT_URL: getEnvValue(
    'VITE_EXTERNAL_REDIRECT_URL',
    sources,
  ),
  VITE_APPINSIGHTS_INSTRUMENTATIONKEY: getEnvValue(
    'VITE_APPINSIGHTS_INSTRUMENTATIONKEY',
    sources,
  ),
  VITE_APPINSIGHTS_CONN_STRING: getEnvValue(
    'VITE_APPINSIGHTS_CONN_STRING',
    sources,
  ),
  VITE_GA_TRACKINGID: getEnvValue('VITE_GA_TRACKINGID', sources),
  VITE_ENVIRONMENT: getEnvValue('VITE_ENVIRONMENT', sources),
});

export const reportMissingRequiredVars = (
  missingVars: readonly (keyof EnvType)[],
  log: (message: string) => void = console.error,
): void => {
  missingVars.forEach((key) => {
    log(`[env] Missing required environment variable: ${key}`);
  });
};

const environment = resolveEnvironment({
  runtimeEnv: globalThis,
  buildTimeEnv,
  isDevelopment: import.meta.env.DEV,
  mode: import.meta.env.MODE,
});
reportMissingRequiredVars(environment.missingRequiredVars);

export const env: EnvType = environment.values;

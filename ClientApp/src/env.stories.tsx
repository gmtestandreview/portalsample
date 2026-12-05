import preview from '../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { reportMissingRequiredVars, resolveEnvironment } from './env';
import type { EnvironmentSources } from './env';

const EnvironmentProbe = () => <p>Runtime environment configuration</p>;

const meta = preview.meta({
  component: EnvironmentProbe,
});

const emptySources = (
  overrides: Partial<EnvironmentSources> = {},
): EnvironmentSources => ({
  runtimeEnv: {},
  buildTimeEnv: {},
  isDevelopment: true,
  mode: 'development',
  ...overrides,
});

export const MissingBuildValuesUseEmptyStrings = meta.story({
  play: async ({ canvas }) => {
    const result = resolveEnvironment(emptySources());

    await expect(
      canvas.getByText('Runtime environment configuration'),
    ).toBeVisible();
    await expect(result.values.VITE_B2C_CLIENTID).toBe('');
    await expect(result.missingRequiredVars).toContain('VITE_B2C_CLIENTID');
    await expect(result.missingRequiredVars).not.toContain(
      'VITE_APPINSIGHTS_INSTRUMENTATIONKEY',
    );
  },
});

export const RuntimeValuesOverrideBuildValues = meta.story({
  play: async ({ canvas }) => {
    const result = resolveEnvironment(
      emptySources({
        runtimeEnv: { VITE_B2C_CLIENTID: 'runtime-client-id' },
        buildTimeEnv: { VITE_B2C_CLIENTID: 'build-client-id' },
      }),
    );

    await expect(
      canvas.getByText('Runtime environment configuration'),
    ).toBeVisible();
    await expect(result.values.VITE_B2C_CLIENTID).toBe('runtime-client-id');
  },
});

export const EmptyRuntimeValueFallsBackToBuildValue = meta.story({
  play: async ({ canvas }) => {
    const result = resolveEnvironment(
      emptySources({
        runtimeEnv: { VITE_B2C_CLIENTID: '' },
        buildTimeEnv: { VITE_B2C_CLIENTID: 'build-client-id' },
      }),
    );

    await expect(
      canvas.getByText('Runtime environment configuration'),
    ).toBeVisible();
    await expect(result.values.VITE_B2C_CLIENTID).toBe('build-client-id');
  },
});

export const ProductionRequiresTelemetryValues = meta.story({
  play: async ({ canvas }) => {
    const result = resolveEnvironment(
      emptySources({ isDevelopment: false, mode: 'production' }),
    );

    await expect(
      canvas.getByText('Runtime environment configuration'),
    ).toBeVisible();
    await expect(result.missingRequiredVars).toContain(
      'VITE_APPINSIGHTS_INSTRUMENTATIONKEY',
    );
    await expect(result.missingRequiredVars).toContain('VITE_GA_TRACKINGID');
  },
});

export const ReportsMissingRequiredValues = meta.story({
  play: async ({ canvas }) => {
    const log = fn<(message: string) => void>();
    reportMissingRequiredVars(['VITE_B2C_CLIENTID'], log);

    await expect(
      canvas.getByText('Runtime environment configuration'),
    ).toBeVisible();
    await expect(log).toHaveBeenCalledWith(
      '[env] Missing required environment variable: VITE_B2C_CLIENTID',
    );
  },
});

export const RedirectValidationAcceptsPortalHosts = meta.story({
  play: async ({ canvas }) => {
    const portal = resolveEnvironment(
      emptySources({
        buildTimeEnv: {
          VITE_EXTERNAL_REDIRECT_URL: 'https://portal.measurement.gov.au',
        },
      }),
    );
    const local = resolveEnvironment(
      emptySources({
        buildTimeEnv: { VITE_EXTERNAL_REDIRECT_URL: 'http://localhost:6006' },
      }),
    );

    await expect(
      canvas.getByText('Runtime environment configuration'),
    ).toBeVisible();
    await expect(portal.values.VITE_EXTERNAL_REDIRECT_URL).toBe(
      'https://portal.measurement.gov.au',
    );
    await expect(local.values.VITE_EXTERNAL_REDIRECT_URL).toBe(
      'http://localhost:6006',
    );
  },
});

export const RedirectValidationRejectsInvalidUrlsAndHosts = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText('Runtime environment configuration'),
    ).toBeVisible();
    await expect(() =>
      resolveEnvironment(
        emptySources({
          buildTimeEnv: { VITE_EXTERNAL_REDIRECT_URL: 'not a URL' },
        }),
      ),
    ).toThrow(/not in the allowed domain list/);
    await expect(() =>
      resolveEnvironment(
        emptySources({
          buildTimeEnv: { VITE_EXTERNAL_REDIRECT_URL: 'https://attacker.test' },
        }),
      ),
    ).toThrow(/not in the allowed domain list/);
  },
});

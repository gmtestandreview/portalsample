import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { vi } from './storybookVitest';

const TelemetryService = () => <p>Application telemetry service</p>;

const configureTelemetryMocks = (connectionString: string) => {
  const loadAppInsights = vi.fn();
  const applicationInsights = { loadAppInsights };
  const reactPlugin = { plugin: 'storybook' };

  vi.doMock('@microsoft/applicationinsights-web', () => ({
    ApplicationInsights: vi.fn(function ApplicationInsightsMock() {
      return applicationInsights;
    }),
  }));
  vi.doMock('@microsoft/applicationinsights-react-js', () => ({
    ReactPlugin: vi.fn(function ReactPluginMock() {
      return reactPlugin;
    }),
  }));
  vi.doMock('../env', () => ({
    env: { VITE_APPINSIGHTS_CONN_STRING: connectionString },
  }));

  return { applicationInsights, loadAppInsights, reactPlugin };
};

const meta = preview.meta({
  title: 'Instrumentation/AppInsightsService',
  component: TelemetryService,
});

export const InitializesConfiguredTelemetry = meta.story({
  play: async () => {
    vi.resetModules();
    const mocks = configureTelemetryMocks('InstrumentationKey=storybook-test');
    const telemetry = await import('./AppInsightsService');

    await expect(telemetry.ai.appInsights).toBe(mocks.applicationInsights);
    await expect(telemetry.ai.reactPlugin).toBe(mocks.reactPlugin);
    await expect(mocks.loadAppInsights).toHaveBeenCalledTimes(1);
    await expect(telemetry.getAppInsights()).toBe(mocks.applicationInsights);
  },
});

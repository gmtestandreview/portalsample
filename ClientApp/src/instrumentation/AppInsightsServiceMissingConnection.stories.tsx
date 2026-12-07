import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { vi } from './storybookVitest';

const TelemetryService = () => <p>Telemetry disabled without configuration</p>;

const meta = preview.meta({
  title: 'Instrumentation/AppInsightsService/MissingConnection',
  component: TelemetryService,
});

export const WarnsInDevelopment = meta.story({
  play: async () => {
    vi.resetModules();
    vi.doMock('@microsoft/applicationinsights-web', () => ({
      ApplicationInsights: vi.fn(),
    }));
    vi.doMock('@microsoft/applicationinsights-react-js', () => ({
      ReactPlugin: vi.fn(),
    }));
    vi.doMock('../env', () => ({
      env: { VITE_APPINSIGHTS_CONN_STRING: '' },
    }));
    const warn = vi
      .spyOn(globalThis.console, 'warn')
      .mockImplementation(() => undefined);
    const telemetry = await import('./AppInsightsService');

    try {
      await expect(telemetry.ai.appInsights).toBeNull();
      await expect(telemetry.ai.reactPlugin).toBeNull();
      await expect(warn).toHaveBeenCalledWith(
        '[AppInsights] Telemetry is DISABLED: missing connection string.',
      );
    } finally {
      warn.mockRestore();
    }
  },
});

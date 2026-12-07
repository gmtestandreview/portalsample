import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { vi } from './storybookVitest';

const TelemetryService = () => (
  <p>Production telemetry configuration missing</p>
);

const meta = preview.meta({
  title: 'Instrumentation/AppInsightsService/ProductionMissingConnection',
  component: TelemetryService,
});

export const DoesNotWarnOutsideDevelopment = meta.story({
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
    const originalMode = {
      DEV: import.meta.env.DEV,
      MODE: import.meta.env.MODE,
    };
    const warn = vi
      .spyOn(globalThis.console, 'warn')
      .mockImplementation(() => undefined);
    Object.assign(import.meta.env, { DEV: false, MODE: 'production' });

    try {
      const telemetry = await import('./AppInsightsService');
      await expect(telemetry.ai.appInsights).toBeNull();
      await expect(telemetry.ai.reactPlugin).toBeNull();
      await expect(warn).not.toHaveBeenCalled();
    } finally {
      Object.assign(import.meta.env, originalMode);
      warn.mockRestore();
    }
  },
});

import preview from '../../../.storybook/preview';
import { expect, fn, mocked } from 'storybook/test';
import AppLogger from './AppLogger';
import { getAppInsights } from './AppInsightsService';

const actions = [
  [
    'Info',
    () => {
      AppLogger.info('Information');
    },
  ],
  [
    'Warning',
    () => {
      AppLogger.warning('Warning');
    },
  ],
  [
    'Verbose',
    () => {
      AppLogger.verbose('Verbose');
    },
  ],
  [
    'Critical',
    () => {
      AppLogger.critical('Critical');
    },
  ],
  [
    'Trace',
    () => {
      AppLogger.trace('Trace', 1);
    },
  ],
  [
    'Error',
    () => {
      AppLogger.error('Error', new Error('Failure'));
    },
  ],
  [
    'Track event',
    () => {
      AppLogger.trackEvent('Example');
    },
  ],
  [
    'Start page',
    () => {
      AppLogger.startTrackPage('Example');
    },
  ],
  [
    'Stop page',
    () => {
      AppLogger.stopTrackPage('Example');
    },
  ],
  [
    'Start event',
    () => {
      AppLogger.startTrackEvent('Example');
    },
  ],
  [
    'Stop event',
    () => {
      AppLogger.stopTrackEvent('Example');
    },
  ],
] as const;

const TelemetryActions = () => (
  <section aria-label='Telemetry logging actions'>
    {actions.map(([label, run]) => (
      <button key={label} type='button' onClick={run}>
        {label}
      </button>
    ))}
    <p>Telemetry controls are ready.</p>
  </section>
);

const meta = preview.meta({ component: TelemetryActions });

export const TelemetryActionsWithoutConfiguredService = meta.story({
  beforeEach() {
    mocked(getAppInsights).mockReturnValue(null);
  },
  play: async ({ canvas, userEvent }) => {
    for (const [label] of actions) {
      await userEvent.click(canvas.getByRole('button', { name: label }));
    }

    await expect(
      canvas.getByText('Telemetry controls are ready.'),
    ).toBeVisible();
  },
});

let traceCount = 0;
let exceptionCount = 0;
let eventCount = 0;
let startedPages = 0;
let stoppedPages = 0;
let startedEvents = 0;
let stoppedEvents = 0;

const telemetry = {
  trackTrace: fn(() => {
    traceCount += 1;
  }),
  trackException: fn(() => {
    exceptionCount += 1;
  }),
  trackEvent: fn(() => {
    eventCount += 1;
  }),
  startTrackPage: fn(() => {
    startedPages += 1;
  }),
  stopTrackPage: fn(() => {
    stoppedPages += 1;
  }),
  startTrackEvent: fn(() => {
    startedEvents += 1;
  }),
  stopTrackEvent: fn(() => {
    stoppedEvents += 1;
  }),
};

const resetTelemetryCounts = () => {
  traceCount = 0;
  exceptionCount = 0;
  eventCount = 0;
  startedPages = 0;
  stoppedPages = 0;
  startedEvents = 0;
  stoppedEvents = 0;
};

export const TelemetryActionsWithConfiguredService = meta.story({
  beforeEach() {
    resetTelemetryCounts();
    mocked(getAppInsights).mockReturnValue(
      telemetry as unknown as NonNullable<ReturnType<typeof getAppInsights>>,
    );
  },
  play: async ({ canvas, userEvent }) => {
    for (const [label] of actions) {
      await userEvent.click(canvas.getByRole('button', { name: label }));
    }

    await expect(traceCount).toBe(5);
    await expect(exceptionCount).toBe(1);
    await expect(eventCount).toBe(1);
    await expect(startedPages).toBe(1);
    await expect(stoppedPages).toBe(1);
    await expect(startedEvents).toBe(1);
    await expect(stoppedEvents).toBe(1);
  },
});

import type { ReactNode } from 'react';
import type { trackGAEvent } from '../../../ClientApp/src/analytics/GoogleAnalytics';
import type AppLogger from '../../../ClientApp/src/instrumentation/AppLogger';
import { vi } from 'vitest';

/**
 * Shared bodies for `vi.mock` factories that many route suites repeat.
 *
 * `vi.mock` is hoisted above imports, so a suite must load these lazily:
 *
 *   vi.mock(import('<module>') as unknown as string, async () =>
 *     (await import('../helpers/commonModuleMocks')).blockUiSpinnerModule(),
 *   );
 */

/** Replaces `BlockUISpinner` with a `block-spinner` test id wrapper. */
export const blockUiSpinnerModule = () => ({
  default: ({ children }: { children: ReactNode }) => (
    <div data-testid='block-spinner'>{children}</div>
  ),
});

/** Replaces a default-exported side-effect hook, such as `useBodyClass`. */
export const noopHookModule = () => ({
  default: vi.fn<() => void>(),
});

/** Replaces Google Analytics with a no-op event spy. */
export const googleAnalyticsModule = () => ({
  trackGAEvent: vi.fn<typeof trackGAEvent>(),
});

const createAppLoggerMocks = () => ({
  info: vi.fn<typeof AppLogger.info>(),
  warning: vi.fn<typeof AppLogger.warning>(),
  verbose: vi.fn<typeof AppLogger.verbose>(),
  critical: vi.fn<typeof AppLogger.critical>(),
  trace: vi.fn<typeof AppLogger.trace>(),
  error: vi.fn<typeof AppLogger.error>(),
  trackEvent: vi.fn<typeof AppLogger.trackEvent>(),
  startTrackPage: vi.fn<typeof AppLogger.startTrackPage>(),
  stopTrackPage: vi.fn<typeof AppLogger.stopTrackPage>(),
  startTrackEvent: vi.fn<typeof AppLogger.startTrackEvent>(),
  stopTrackEvent: vi.fn<typeof AppLogger.stopTrackEvent>(),
});

/** Replaces AppLogger with typed method spies used by form tests. */
export const appLoggerModule = () => {
  const { verbose, error, trace } = createAppLoggerMocks();
  return { default: { verbose, error, trace } };
};

/** Replaces AppLogger with a full set of typed method spies. */
export const fullAppLoggerModule = () => ({
  default: createAppLoggerMocks(),
});

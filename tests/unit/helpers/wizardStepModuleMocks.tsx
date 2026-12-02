import type React from 'react';
import { vi } from 'vitest';

/**
 * Side-effect module: import it before the wizard components under test.
 *
 * Registers the mocks that every wizard navigation suite needs. WizardStep
 * wraps an ErrorBoundary (needs AppInsights) and GoogleAnalyticsTracker, both
 * irrelevant to navigation tests, so they render their children untouched.
 */

vi.mock(
  import('../../../ClientApp/src/instrumentation/AppLogger'),
  (async () => {
    const { appLoggerModule } = await import('./commonModuleMocks');
    return appLoggerModule() satisfies __ExactMockModule<__TestMockModule5>;
  }) as unknown as __DynamicPartialMockFactory<__TestMockModule5>,
);

vi.mock(
  import('../../../ClientApp/src/components/forms/WizardForm/WizardStep'),
  (() =>
    ({
      default: ({ children }: { children?: React.ReactNode }) => (
        <>{children}</>
      ),
    }) satisfies __ExactMockModule<__TestMockModule24>) as unknown as __DynamicPartialMockFactory<__TestMockModule24>,
);

vi.mock(
  import('../../../ClientApp/src/analytics/GoogleAnalyticsTracker'),
  (() =>
    ({
      default: ({ children }: { children?: React.ReactNode }) => (
        <>{children}</>
      ),
    }) satisfies __ExactMockModule<__TestMockModule160>) as unknown as __DynamicPartialMockFactory<__TestMockModule160>,
);

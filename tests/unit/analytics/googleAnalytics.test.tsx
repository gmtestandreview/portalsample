import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { MemoryRouter, useNavigate } from 'react-router';
import type { ReactNode } from 'react';
import type * as ReactGaModule from 'react-ga4';
import { env } from '../../../ClientApp/src/env';

const reactGaMock = vi.hoisted(() => ({
  event:
    vi.fn<
      (event: { action: string; category: string; label: string }) => void
    >(),
  initialize: vi.fn<(options: unknown) => void>(),
  isInitialized: false,
  send: vi.fn<(payload: Record<string, unknown>) => void>(),
}));

vi.mock(import('react-ga4'), (async (
  importOriginal: Parameters<__DynamicPartialMockFactory<__TestMockModule1>>[0],
) => {
  const actual = await importOriginal<typeof ReactGaModule>();
  const defaultMock = Object.create(actual.default, {
    event: {
      configurable: true,
      value: reactGaMock.event,
      writable: true,
    },
    initialize: {
      configurable: true,
      value: reactGaMock.initialize,
      writable: true,
    },
    isInitialized: {
      configurable: true,
      get: () => reactGaMock.isInitialized,
    },
    send: {
      configurable: true,
      value: reactGaMock.send,
      writable: true,
    },
  }) as typeof actual.default;

  return {
    ...actual,
    default: defaultMock,
  } satisfies __ExactMockModule<__TestMockModule1>;
}) as unknown as __DynamicPartialMockFactory<__TestMockModule1>);

describe('googleAnalytics', () => {
  const resetAnalyticsState = () => {
    vi.clearAllMocks();
    reactGaMock.isInitialized = false;
    document.body.innerHTML = '';
  };

  const NavigateButton = () => {
    const navigate = useNavigate();

    return (
      <button onClick={() => void navigate('/requests?status=open#list')}>
        Navigate
      </button>
    );
  };

  const renderGoogleAnalytics = async ({
    children = null,
    initialEntry = '/',
    anonymizeIp = false,
    testMode = false,
    sendPageView,
  }: {
    children?: ReactNode;
    initialEntry?: string;
    anonymizeIp?: boolean;
    testMode?: boolean;
    sendPageView: boolean;
  }) => {
    const { default: GoogleAnalytics } =
      await import('../../../ClientApp/src/analytics/GoogleAnalyticsTracker');

    return render(
      <MemoryRouter initialEntries={[initialEntry]}>
        <GoogleAnalytics
          anonymizeIp={anonymizeIp}
          testMode={testMode}
          sendPageView={sendPageView}
        >
          {children}
        </GoogleAnalytics>
      </MemoryRouter>,
    );
  };

  it('initializes ReactGA with configured tracking options and renders children', async () => {
    expect.hasAssertions();

    resetAnalyticsState();

    await renderGoogleAnalytics({
      children: <span>Analytics child</span>,
      anonymizeIp: true,
      testMode: true,
      sendPageView: false,
    });

    expect(screen.getByText('Analytics child')).toBeInTheDocument();
    expect(reactGaMock.initialize).toHaveBeenCalledWith([
      {
        trackingId: 'test-ga-id',
        gaOptions: {
          anonymizeIp: true,
          testMode: true,
        },
      },
    ]);
  });

  it('does not initialize ReactGA when it is already initialized', async () => {
    expect.hasAssertions();

    resetAnalyticsState();

    reactGaMock.isInitialized = true;
    await renderGoogleAnalytics({ sendPageView: false });

    expect(reactGaMock.initialize).not.toHaveBeenCalled();
  });

  it('does not initialize ReactGA when no tracking ID is configured', async () => {
    expect.hasAssertions();

    resetAnalyticsState();

    const originalTrackingId = env.VITE_GA_TRACKINGID;
    env.VITE_GA_TRACKINGID = '';
    try {
      await renderGoogleAnalytics({ sendPageView: false });

      expect(reactGaMock.initialize).not.toHaveBeenCalled();
    } finally {
      env.VITE_GA_TRACKINGID = originalTrackingId;
    }
  });

  it('tracks the initial page view with the current path, query, and hash', async () => {
    expect.hasAssertions();

    resetAnalyticsState();
    reactGaMock.isInitialized = true;
    await renderGoogleAnalytics({
      initialEntry: '/dashboard?tab=active#reports',
      sendPageView: true,
    });

    expect(reactGaMock.send).toHaveBeenCalledWith({
      hitType: 'pageview',
      page: '/dashboard?tab=active#reports',
    });
  });

  it('tracks page views when the router location changes', async () => {
    expect.hasAssertions();

    resetAnalyticsState();
    reactGaMock.isInitialized = true;
    await renderGoogleAnalytics({
      children: <NavigateButton />,
      initialEntry: '/dashboard',
      sendPageView: true,
    });

    expect(reactGaMock.send).toHaveBeenCalledTimes(1);
    expect(reactGaMock.send).toHaveBeenNthCalledWith(1, {
      hitType: 'pageview',
      page: '/dashboard',
    });

    fireEvent.click(screen.getByRole('button', { name: 'Navigate' }));

    expect(reactGaMock.send).toHaveBeenCalledTimes(2);
    expect(reactGaMock.send).toHaveBeenNthCalledWith(2, {
      hitType: 'pageview',
      page: '/requests?status=open#list',
    });
  });

  it('does not track page views when disabled', async () => {
    expect.hasAssertions();

    resetAnalyticsState();
    reactGaMock.isInitialized = true;
    await renderGoogleAnalytics({
      initialEntry: '/dashboard',
      sendPageView: false,
    });

    expect(reactGaMock.send).not.toHaveBeenCalled();
  });

  it('tracks click events with the default dashboard category', async () => {
    expect.hasAssertions();

    resetAnalyticsState();

    const { trackGAEvent } =
      await import('../../../ClientApp/src/analytics/GoogleAnalytics');

    trackGAEvent('Open request');

    expect(reactGaMock.event).toHaveBeenCalledWith({
      action: 'Click',
      category: 'dashboard',
      label: 'Open request',
    });
  });

  it('tracks click events with a custom category', async () => {
    expect.hasAssertions();

    resetAnalyticsState();

    const { trackGAEvent } =
      await import('../../../ClientApp/src/analytics/GoogleAnalytics');

    trackGAEvent('Submit quote', 'quote');

    expect(reactGaMock.event).toHaveBeenCalledWith({
      action: 'Click',
      category: 'quote',
      label: 'Submit quote',
    });
  });

  it('tracks the current page path', async () => {
    expect.hasAssertions();

    resetAnalyticsState();

    globalThis.history.pushState({}, '', '/dashboard');
    const { trackGAPageView } =
      await import('../../../ClientApp/src/analytics/GoogleAnalytics');

    trackGAPageView();

    expect(reactGaMock.send).toHaveBeenCalledWith({
      hitType: 'pageview',
      page: '/dashboard',
    });
  });

  it('does not send sanitized PII event when no data-pii fields exist', async () => {
    expect.hasAssertions();

    resetAnalyticsState();

    const { trackGAPii } =
      await import('../../../ClientApp/src/analytics/GoogleAnalytics');

    trackGAPii();

    expect(reactGaMock.send).not.toHaveBeenCalled();
  });

  it('sends redacted PII field names when data-pii fields exist', async () => {
    expect.hasAssertions();

    resetAnalyticsState();

    document.body.innerHTML = `
            <input data-pii="email" value="user@example.test" />
            <input data-pii="phone" value="0400000000" />
        `;
    const consoleSpy = vi
      .spyOn(console, 'table')
      .mockImplementation(() => undefined);

    try {
      const { trackGAPii } =
        await import('../../../ClientApp/src/analytics/GoogleAnalytics');

      trackGAPii();

      expect(consoleSpy).not.toHaveBeenCalled();
      expect(reactGaMock.send).toHaveBeenCalledWith({
        hitType: 'event',
        category: 'form_viewed_sanitized',
        data: {
          email: '[REDACTED]',
          phone: '[REDACTED]',
        },
      });
    } finally {
      consoleSpy.mockRestore();
    }
  });

  it('uses an empty key for a malformed data-pii element', async () => {
    expect.hasAssertions();

    resetAnalyticsState();
    const querySelectorAll = vi
      .spyOn(document, 'querySelectorAll')
      .mockReturnValue([{ dataset: {} }] as unknown as NodeListOf<HTMLElement>);

    try {
      const { trackGAPii } =
        await import('../../../ClientApp/src/analytics/GoogleAnalytics');

      trackGAPii();

      expect(reactGaMock.send).toHaveBeenCalledWith({
        hitType: 'event',
        category: 'form_viewed_sanitized',
        data: { '': '[REDACTED]' },
      });
    } finally {
      querySelectorAll.mockRestore();
    }
  });
});

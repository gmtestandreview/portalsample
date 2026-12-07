import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import RFQDeleteModal from '@/components/modals/RFQDeleteModal';
import { expectMissingRfqIdDeleteEffects } from '../../helpers/rfqDeleteAssertions';

const mocks = vi.hoisted(() => ({
  acquireTokenSilent: vi
    .fn<() => Promise<{ accessToken: string }>>()
    .mockResolvedValue({ accessToken: 'token' }),
  deleteApplication: vi.fn<() => void>(),
  navigate: vi.fn<() => void>(),
  setShowRFQDeleteModal: vi.fn<() => void>(),
  appLoggerError: vi.fn<() => void>(),
}));

vi.mock(
  import('@azure/msal-react'),
  (() =>
    ({
      useMsal: () => ({
        accounts: [],
        instance: { acquireTokenSilent: mocks.acquireTokenSilent },
      }),
    }) satisfies __ExactMockModule<__TestMockModule2>) as unknown as __DynamicPartialMockFactory<__TestMockModule2>,
);

vi.mock(
  import('react-router'),
  () =>
    ({
      useNavigate: () => mocks.navigate,
    }) satisfies __ExactMockModule<__TestMockModule11>,
);

vi.mock(
  import('@/components/modals/ModalContext'),
  (() =>
    ({
      useModalState: () => ({ showRFQDeleteModal: true }),
      useModalDispatch: () => ({
        setShowRFQDeleteModal: mocks.setShowRFQDeleteModal,
      }),
    }) satisfies __ExactMockModule<__TestMockModule27>) as unknown as __DynamicPartialMockFactory<__TestMockModule27>,
);

vi.mock(
  import('@/api/web-api-client'),
  (() =>
    ({
      ApplicationType: { QuoteRequest: 'QuoteRequest' },
      ApplicationClient: vi.fn<() => void>(function ApplicationClientMock() {
        return {
          setAuthToken: vi.fn<() => void>(),
          deleteApplication: mocks.deleteApplication,
        };
      }),
    }) satisfies __ExactMockModule<__TestMockModule4>) as unknown as __DynamicPartialMockFactory<__TestMockModule4>,
);

vi.mock(
  import('@/authentication/authConfig'),
  () =>
    ({
      tokenRequest: { scopes: ['scope'] },
    }) satisfies __ExactMockModule<__TestMockModule8>,
);

vi.mock(
  import('@/instrumentation/AppLogger'),
  (() =>
    ({
      default: { error: mocks.appLoggerError },
    }) satisfies __ExactMockModule<__TestMockModule5>) as unknown as __DynamicPartialMockFactory<__TestMockModule5>,
);

vi.mock(import('@/analytics/GoogleAnalytics'), async () =>
  (await import('../../helpers/commonModuleMocks')).googleAnalyticsModule(),
);

describe('rFQDeleteModal null context', () => {
  it('skips deletion and still closes and navigates', async () => {
    expect.hasAssertions();

    render(<RFQDeleteModal />);

    fireEvent.click(screen.getByRole('button', { name: /yes, delete/i }));

    await expectMissingRfqIdDeleteEffects(mocks);
  });

  it('logs a failed deletion with an empty id when there is no modal state', async () => {
    expect.hasAssertions();

    const failure = new Error('token failed');
    mocks.acquireTokenSilent.mockRejectedValueOnce(failure);

    render(<RFQDeleteModal />);

    fireEvent.click(screen.getByRole('button', { name: /yes, delete/i }));

    await waitFor(() => {
      expect(mocks.appLoggerError).toHaveBeenCalledWith(
        'Failed to delete application: ',
        failure,
      );
    });
  });
});

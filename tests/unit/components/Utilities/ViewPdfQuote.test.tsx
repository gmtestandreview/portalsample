import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { IPublicClientApplication } from '@azure/msal-browser';
import type { RequestForQuoteDetails } from '@/api/web-api-client';
import type {
  getFileSize,
  getFileUrlFromBase64,
  getQuotationFileDetails,
  openInNewTab,
} from '@/routes/common/helperFunctions';
import type { trackGAEvent } from '@/analytics/GoogleAnalytics';
import { createMockAuthenticationResult } from '../../helpers/mockAuthenticationResult';
import ViewPdfQuote from '@/components/Utilities/ViewPdfQuote';
import type { ViewPdfQuoteProps } from '@/components/Utilities/ViewPdfQuote';

// ── Hoisted mocks ─────────────────────────────────────────────────────────────

const helperMocks = vi.hoisted(() => ({
  getQuotationFileDetails: vi.fn<typeof getQuotationFileDetails>(),
  getFileUrlFromBase64: vi.fn<typeof getFileUrlFromBase64>(
    () => 'blob:test-url',
  ),
  getFileSize: vi.fn<typeof getFileSize>(() => '1.2 MB'),
  openInNewTab: vi.fn<typeof openInNewTab>(),
}));

const acquireTokenSilentMock = vi.hoisted(() =>
  vi.fn<IPublicClientApplication['acquireTokenSilent']>(),
);

// ── Module mocks ──────────────────────────────────────────────────────────────

vi.mock(import('@azure/msal-react'), async () => {
  const { createMockMsalReactModule } =
    await import('../../helpers/mockMsalReactModule');
  return createMockMsalReactModule(
    acquireTokenSilentMock,
  ) satisfies Partial<__TestMockModule2>;
});

vi.mock(
  import('@/routes/common/helperFunctions'),
  () => helperMocks satisfies Partial<__TestMockModule9>,
);

vi.mock(
  import('@/analytics/GoogleAnalytics'),
  () =>
    ({
      trackGAEvent: vi.fn<typeof trackGAEvent>(),
    }) satisfies Partial<__TestMockModule22>,
);

vi.mock(import('@/instrumentation/AppLogger'), async () => {
  const { fullAppLoggerModule } =
    await import('../../helpers/commonModuleMocks');
  const moduleMock = fullAppLoggerModule();
  return moduleMock satisfies Partial<__TestMockModule5>;
});

// ── Fixtures ──────────────────────────────────────────────────────────────────

const mockQuotationData = {
  crmQuoteRequestId: 'Q-001',
  quoteRequestStatus: 'Offered',
} as unknown as RequestForQuoteDetails;

const defaultProps = {
  text: 'Download Quote',
  quotationData: mockQuotationData,
  setFileError: vi.fn<ViewPdfQuoteProps['setFileError']>(),
  setIsLoading: vi.fn<ViewPdfQuoteProps['setIsLoading']>(),
};

const mockTokenResult = createMockAuthenticationResult('test-token');

// ── Tests ─────────────────────────────────────────────────────────────────────

const resetViewPdfQuoteMocks = () => {
  vi.clearAllMocks();
  // Restore after clearAllMocks resets implementations (Vitest 4 behaviour)
  acquireTokenSilentMock.mockResolvedValue(mockTokenResult);
  helperMocks.getQuotationFileDetails.mockResolvedValue({
    fileSizeBytes: 1234567,
    fileData: 'base64data',
    mimeType: 'application/pdf',
    filename: 'quote.pdf',
  });
  helperMocks.getFileSize.mockReturnValue('1.2 MB');
  helperMocks.getFileUrlFromBase64.mockReturnValue('blob:test-url');
};

describe('view pdf quote', () => {
  it('shows the loading spinner while the file size is being fetched', () => {
    expect.hasAssertions();

    resetViewPdfQuoteMocks();

    acquireTokenSilentMock.mockReturnValue(
      new Promise(() => {
        // Never resolves — simulates an in-flight request for loading-state assertions.
      }),
    );

    render(<ViewPdfQuote {...defaultProps} />);

    expect(screen.getByRole('alert')).toHaveTextContent('Loading data...');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('shows the download button with the file size after a successful mount fetch', async () => {
    expect.hasAssertions();

    resetViewPdfQuoteMocks();

    render(<ViewPdfQuote {...defaultProps} />);

    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: /Download Quote/i }),
      ).toBeInTheDocument();
    });

    expect(helperMocks.getQuotationFileDetails).toHaveBeenCalledWith(
      'test-token',
      mockQuotationData,
      false, // size-only flag
    );
    expect(helperMocks.getFileSize).toHaveBeenCalledWith(1234567);
    expect(screen.getByText(/1\.2 MB/)).toBeInTheDocument();
    expect(defaultProps.setFileError).toHaveBeenCalledWith(false);
  });

  it('sets a file error and removes the spinner when the size fetch throws', async () => {
    expect.hasAssertions();

    resetViewPdfQuoteMocks();

    const setFileError = vi.fn<ViewPdfQuoteProps['setFileError']>();
    acquireTokenSilentMock.mockRejectedValue(new Error('Token expired'));

    render(<ViewPdfQuote {...defaultProps} setFileError={setFileError} />);

    await waitFor(() => {
      expect(setFileError).toHaveBeenCalledWith(true);
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
  });

  it('skips setting file size when the response has no fileSizeBytes', async () => {
    expect.hasAssertions();

    resetViewPdfQuoteMocks();

    helperMocks.getQuotationFileDetails.mockResolvedValue({});

    render(<ViewPdfQuote {...defaultProps} />);

    await waitFor(() => {
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    expect(helperMocks.getFileSize).not.toHaveBeenCalled();
  });

  it('fetches and opens the full PDF in a new tab when the button is clicked', async () => {
    expect.hasAssertions();

    resetViewPdfQuoteMocks();

    const user = userEvent.setup();
    const setIsLoading = vi.fn<ViewPdfQuoteProps['setIsLoading']>();

    render(<ViewPdfQuote {...defaultProps} setIsLoading={setIsLoading} />);
    await waitFor(() =>
      screen.getByRole('button', { name: /Download Quote/i }),
    );

    await user.click(screen.getByRole('button', { name: /Download Quote/i }));

    await waitFor(() => {
      expect(helperMocks.getQuotationFileDetails).toHaveBeenCalledWith(
        'test-token',
        mockQuotationData,
        true, // full-file flag
      );
      expect(helperMocks.getFileUrlFromBase64).toHaveBeenCalledWith(
        'base64data',
      );
      expect(helperMocks.openInNewTab).toHaveBeenCalledWith('blob:test-url');
      expect(setIsLoading).toHaveBeenCalledWith(true);
      expect(setIsLoading).toHaveBeenCalledWith(false);
    });
  });

  it('sets a file error when the PDF download throws', async () => {
    expect.hasAssertions();

    resetViewPdfQuoteMocks();

    const user = userEvent.setup();
    const setFileError = vi.fn<ViewPdfQuoteProps['setFileError']>();
    const setIsLoading = vi.fn<ViewPdfQuoteProps['setIsLoading']>();

    render(
      <ViewPdfQuote
        {...defaultProps}
        setFileError={setFileError}
        setIsLoading={setIsLoading}
      />,
    );
    await waitFor(() =>
      screen.getByRole('button', { name: /Download Quote/i }),
    );

    acquireTokenSilentMock.mockRejectedValueOnce(new Error('Network failure'));
    await user.click(screen.getByRole('button', { name: /Download Quote/i }));

    await waitFor(() => {
      expect(setFileError).toHaveBeenCalledWith(true);
      expect(setIsLoading).toHaveBeenCalledWith(false);
      expect(helperMocks.openInNewTab).not.toHaveBeenCalled();
    });
  });

  it('skips opening the PDF when the file response is missing required fields', async () => {
    expect.hasAssertions();

    resetViewPdfQuoteMocks();

    const user = userEvent.setup();

    helperMocks.getQuotationFileDetails
      .mockResolvedValueOnce({ fileSizeBytes: 1234567 }) // size fetch on mount
      .mockResolvedValueOnce({ fileSizeBytes: 1234567 }); // click fetch — no fileData

    render(<ViewPdfQuote {...defaultProps} />);
    await waitFor(() =>
      screen.getByRole('button', { name: /Download Quote/i }),
    );

    await user.click(screen.getByRole('button', { name: /Download Quote/i }));

    await waitFor(() => {
      expect(helperMocks.openInNewTab).not.toHaveBeenCalled();
    });
  });

  it('skips the mount size fetch entirely when quotationData is undefined', async () => {
    expect.hasAssertions();

    resetViewPdfQuoteMocks();

    render(<ViewPdfQuote {...defaultProps} quotationData={undefined} />);

    // The size-fetch effect returns before any token/file work.
    await waitFor(() => {
      expect(acquireTokenSilentMock).not.toHaveBeenCalled();
    });

    expect(helperMocks.getQuotationFileDetails).not.toHaveBeenCalled();
  });

  it('returns early from the view handler when quotationData has been cleared', async () => {
    expect.hasAssertions();

    resetViewPdfQuoteMocks();

    const user = userEvent.setup();
    const setIsLoading = vi.fn<ViewPdfQuoteProps['setIsLoading']>();

    // Mount with data so the size fetch completes and the button renders.
    const { rerender } = render(
      <ViewPdfQuote {...defaultProps} setIsLoading={setIsLoading} />,
    );
    await waitFor(() =>
      screen.getByRole('button', { name: /Download Quote/i }),
    );

    // Clear the data while the button stays rendered; clicking now hits the
    // `if (!quotationData) return;` guard before any loading/fetch work.
    rerender(
      <ViewPdfQuote
        {...defaultProps}
        quotationData={undefined}
        setIsLoading={setIsLoading}
      />,
    );
    helperMocks.getQuotationFileDetails.mockClear();
    setIsLoading.mockClear();

    await user.click(screen.getByRole('button', { name: /Download Quote/i }));

    expect(setIsLoading).not.toHaveBeenCalled();
    expect(helperMocks.getQuotationFileDetails).not.toHaveBeenCalled();
    expect(helperMocks.openInNewTab).not.toHaveBeenCalled();
  });

  it('calls the latest setFileError when quotationData changes and the setter reference has changed', async () => {
    expect.hasAssertions();

    resetViewPdfQuoteMocks();

    // Regression for exhaustive-deps fix: without setFileError in the dep array,
    // re-running the effect (triggered by a quotationData change) would call the
    // stale firstSetter even though secondSetter is now the active prop.
    const firstSetter = vi.fn<ViewPdfQuoteProps['setFileError']>();
    const secondSetter = vi.fn<ViewPdfQuoteProps['setFileError']>();
    const updatedQuotationData = {
      ...mockQuotationData,
      crmQuoteRequestId: 'Q-002',
    } as unknown as RequestForQuoteDetails;

    // First render: completes successfully — firstSetter is called with false
    const { rerender } = render(
      <ViewPdfQuote {...defaultProps} setFileError={firstSetter} />,
    );
    await waitFor(() =>
      screen.getByRole('button', { name: /Download Quote/i }),
    );

    expect(firstSetter).not.toHaveBeenCalledWith(true);

    // Re-render: quotationData changes (triggers effect re-run) and setter swaps
    acquireTokenSilentMock.mockRejectedValue(new Error('Token failed'));
    rerender(
      <ViewPdfQuote
        {...defaultProps}
        quotationData={updatedQuotationData}
        setFileError={secondSetter}
      />,
    );

    // With the fix: the re-run effect captures the fresh secondSetter
    await waitFor(() => {
      expect(secondSetter).toHaveBeenCalledWith(true);
    });

    // firstSetter must not have been called with true at any point
    expect(firstSetter).not.toHaveBeenCalledWith(true);
  });
});

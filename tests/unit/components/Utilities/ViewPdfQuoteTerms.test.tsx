import {
  acquireTokenSilentMock,
  mockQuotationData,
} from './viewPdfQuoteTestSetup';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type {
  getFileUrlFromBase64,
  getQuotationFileDetails,
  getQuoteOfferPageNumber,
  openPdfPageInNewTab,
} from '@/routes/common/helperFunctions';
import type { trackGAEvent } from '@/analytics/GoogleAnalytics';
import { defined } from '../../helpers/defined';
import { createMockAuthenticationResult } from '../../helpers/mockAuthenticationResult';
import ViewPdfQuoteTerms from '@/components/Utilities/ViewPdfQuoteTerms';
import type { ViewPdfQuoteTermsProps } from '@/components/Utilities/ViewPdfQuoteTerms';
import ViewPDFLink from '@/components/Utilities/ViewPDFLink';

const helperMocks = vi.hoisted(() => ({
  getQuotationFileDetails: vi.fn<typeof getQuotationFileDetails>(),
  getFileUrlFromBase64: vi.fn<typeof getFileUrlFromBase64>(
    () => 'blob:test-url',
  ),
  getQuoteOfferPageNumber: vi.fn<typeof getQuoteOfferPageNumber>(() => '2'),
  openPdfPageInNewTab: vi.fn<typeof openPdfPageInNewTab>(),
}));

const trackGAEventMock = vi.hoisted(() => vi.fn<typeof trackGAEvent>());
vi.mock(
  import('@/routes/common/helperFunctions'),
  () => helperMocks satisfies Partial<__TestMockModule9>,
);

vi.mock(
  import('@/analytics/GoogleAnalytics'),
  () =>
    ({ trackGAEvent: trackGAEventMock }) satisfies Partial<__TestMockModule22>,
);

const defaultProps = {
  prefixText: 'Please review the ',
  suffixText: ' before accepting.',
  quotationData: mockQuotationData,
  setFileError: vi.fn<ViewPdfQuoteTermsProps['setFileError']>(),
  setIsLoading: vi.fn<ViewPdfQuoteTermsProps['setIsLoading']>(),
};

const mockTokenResult = createMockAuthenticationResult('test-access-token');

// InTextLink renders <a> without href when only onClick is supplied.
// An <a> without href has no ARIA "link" role, so queries use the element directly.
const getTermsAnchor = (container: HTMLElement) =>
  defined(container.querySelector('a.nmi-in-text-link'), 'terms anchor');

const resetViewPdfQuoteTermsMocks = () => {
  vi.clearAllMocks();
  acquireTokenSilentMock.mockResolvedValue(mockTokenResult);
  helperMocks.getQuotationFileDetails.mockResolvedValue({
    fileData: 'base64data',
    mimeType: 'application/pdf',
    filename: 'quote-terms.pdf',
  });
};

const renderTermsWithLoadingSetter = (
  options: { quotationData?: ViewPdfQuoteTermsProps['quotationData'] } = {},
) => {
  resetViewPdfQuoteTermsMocks();
  const user = userEvent.setup();
  const setIsLoading = vi.fn<ViewPdfQuoteTermsProps['setIsLoading']>();
  const quotationData =
    'quotationData' in options
      ? options.quotationData
      : defaultProps.quotationData;
  const { container } = render(
    <ViewPdfQuoteTerms
      {...defaultProps}
      quotationData={quotationData}
      setIsLoading={setIsLoading}
    />,
  );

  return { container, setIsLoading, user };
};

describe('view pdf quote terms', () => {
  it('renders the Note label, prefix text, Terms link, and suffix text', () => {
    expect.hasAssertions();

    resetViewPdfQuoteTermsMocks();

    const { container } = render(<ViewPdfQuoteTerms {...defaultProps} />);

    expect(screen.getByText('Note:')).toBeInTheDocument();
    expect(screen.getByText(/Please review the/)).toBeInTheDocument();
    expect(getTermsAnchor(container)).toHaveTextContent('Terms');
    expect(screen.getByText(/before accepting/)).toBeInTheDocument();
  });

  it('opens the PDF at the correct page and tracks a GA event on click', async () => {
    expect.hasAssertions();

    const { container, setIsLoading, user } = renderTermsWithLoadingSetter();

    await user.click(getTermsAnchor(container));

    await waitFor(() => {
      const [tokenRequest] = acquireTokenSilentMock.mock.calls.at(-1) ?? [];
      const fileDetailsRequest =
        helperMocks.getQuotationFileDetails.mock.calls.at(-1);
      const fileUrlRequest = helperMocks.getFileUrlFromBase64.mock.calls.at(-1);
      const openPdfPageRequest =
        helperMocks.openPdfPageInNewTab.mock.calls.at(-1);
      const gaEvent = trackGAEventMock.mock.calls.at(-1);
      const loadingStates = setIsLoading.mock.calls.map(([state]) => state);

      expect({
        tokenRequest,
        fileDetailsRequest,
        fileUrlRequest,
        openPdfPageRequest,
        gaEvent,
        loadingStates,
      }).toMatchObject({
        tokenRequest: {
          account: { homeAccountId: 'test-account' },
          scopes: ['openid', 'openid'],
        },
        fileDetailsRequest: ['test-access-token', mockQuotationData, true],
        fileUrlRequest: ['base64data'],
        openPdfPageRequest: ['blob:test-url', '2'],
        gaEvent: ['Terms', 'download'],
        loadingStates: [true, false],
      });
    });
  });

  it('passes only the PDF data to the file URL helper', async () => {
    expect.hasAssertions();

    resetViewPdfQuoteTermsMocks();

    const user = userEvent.setup();
    const { container } = render(<ViewPDFLink {...defaultProps} />);

    await user.click(getTermsAnchor(container));

    await waitFor(() => {
      expect(helperMocks.getFileUrlFromBase64).toHaveBeenCalledWith(
        'base64data',
      );
      expect(helperMocks.openPdfPageInNewTab).toHaveBeenCalledWith(
        'blob:test-url',
        '2',
      );
    });
  });

  it('sets a file error and clears loading when the token request fails', async () => {
    expect.hasAssertions();

    resetViewPdfQuoteTermsMocks();

    const user = userEvent.setup();
    const setFileError = vi.fn<ViewPdfQuoteTermsProps['setFileError']>();
    const setIsLoading = vi.fn<ViewPdfQuoteTermsProps['setIsLoading']>();
    acquireTokenSilentMock.mockRejectedValue(new Error('Token expired'));
    const { container } = render(
      <ViewPdfQuoteTerms
        {...defaultProps}
        setFileError={setFileError}
        setIsLoading={setIsLoading}
      />,
    );

    await user.click(getTermsAnchor(container));

    await waitFor(() => {
      expect(setFileError).toHaveBeenCalledWith(true);
      expect(setIsLoading).toHaveBeenCalledWith(false);
    });

    expect(helperMocks.openPdfPageInNewTab).not.toHaveBeenCalled();
  });

  it('skips opening the PDF when the file response is incomplete', async () => {
    expect.hasAssertions();

    resetViewPdfQuoteTermsMocks();

    const user = userEvent.setup();
    helperMocks.getQuotationFileDetails.mockResolvedValue(undefined);
    const { container } = render(<ViewPdfQuoteTerms {...defaultProps} />);

    await user.click(getTermsAnchor(container));

    await waitFor(() => {
      expect(defaultProps.setIsLoading).toHaveBeenCalledWith(false);
    });

    expect(helperMocks.openPdfPageInNewTab).not.toHaveBeenCalled();
  });

  it('returns from the handler before any work when quotationData is undefined', async () => {
    expect.hasAssertions();

    const { container, setIsLoading, user } = renderTermsWithLoadingSetter({
      quotationData: undefined,
    });

    // The Terms link always renders, so the click reaches the handler, which
    // hits `if (!quotationData) return;` before any loading/token/fetch work.
    await user.click(getTermsAnchor(container));

    // The GA event still fires (it runs after the early-returning handler).
    await waitFor(() => {
      expect(trackGAEventMock).toHaveBeenCalledWith('Terms', 'download');
    });

    expect(setIsLoading).not.toHaveBeenCalled();
    expect(acquireTokenSilentMock).not.toHaveBeenCalled();
    expect(helperMocks.getQuotationFileDetails).not.toHaveBeenCalled();
  });
});

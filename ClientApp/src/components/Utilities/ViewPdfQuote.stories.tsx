import preview from '../../../../.storybook/preview';
import { expect, fn, waitFor } from 'storybook/test';
import { http, HttpResponse } from 'msw';
import type { RequestForQuoteDetails } from '../../api/web-api-client';
import { requestForQuoteDetailsFixture } from '../../storybook/storybookFixtures';
import { withPortalProviders } from '../../storybook/storybookHarness';
import ViewPdfQuote from './ViewPdfQuote';

const quotationData: RequestForQuoteDetails = {
  ...requestForQuoteDetailsFixture,
  crmQuoteId: 'storybook-quote-id',
  crmQuoteRequestId: 'storybook-request-id',
};

const propsFor = (currentQuotation?: RequestForQuoteDetails) => ({
  text: 'Download Quote',
  quotationData: currentQuotation,
  setFileError: fn(),
  setIsLoading: fn(),
});

const pdfResponse = {
  fileSizeBytes: 1234567,
  fileData: 'cGRm',
  mimeType: 'application/pdf',
  filename: 'quote.pdf',
};

const openNewTab = fn(() => null);
const meta = preview.meta({
  component: ViewPdfQuote,
  decorators: [withPortalProviders],
  args: propsFor(quotationData),
});

export const MissingQuotation = meta.story({
  args: propsFor(),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent(
      'Loading data...',
    );
    await expect(canvas.queryByRole('button')).not.toBeInTheDocument();
  },
});

export const OpensTheQuotePdf = meta.story({
  beforeEach({ msw }) {
    const originalOpen = globalThis.open;
    globalThis.open = openNewTab;
    openNewTab.mockClear();
    msw.use(
      http.get('/api/dashboard/get-quote-offer-pdf', () =>
        HttpResponse.json(pdfResponse),
      ),
    );
    return () => {
      globalThis.open = originalOpen;
    };
  },
  play: async ({ canvas, userEvent, args }) => {
    const button = await canvas.findByRole('button', {
      name: 'Download Quote',
    });
    await expect(
      canvas.getByText(/Requires Acrobat PDF reader - PDF file size/),
    ).toBeInTheDocument();
    await userEvent.click(button);
    await waitFor(() =>
      expect(args.setIsLoading).toHaveBeenLastCalledWith(false),
    );
    await expect(args.setFileError).toHaveBeenLastCalledWith(false);
    await expect(openNewTab).toHaveBeenCalledWith(
      expect.stringMatching(/^blob:/),
      '_blank',
      'noopener,noreferrer',
    );
  },
});

export const QuoteWithoutPdf = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/dashboard/get-quote-offer-pdf', () =>
        HttpResponse.json({}),
      ),
    );
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Download Quote' }),
    );
    await waitFor(() =>
      expect(args.setIsLoading).toHaveBeenLastCalledWith(false),
    );
    await expect(args.setFileError).toHaveBeenLastCalledWith(false);
  },
});

export const QuotePdfFailure = meta.story({
  beforeEach({ msw }) {
    let requests = 0;
    msw.use(
      http.get('/api/dashboard/get-quote-offer-pdf', () => {
        requests += 1;
        return requests === 1
          ? HttpResponse.json(pdfResponse)
          : HttpResponse.json({}, { status: 500 });
      }),
    );
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Download Quote' }),
    );
    await waitFor(() => expect(args.setFileError).toHaveBeenCalledWith(true));
    await expect(args.setIsLoading).toHaveBeenLastCalledWith(false);
  },
});

export const QuoteSizeLookupFailure = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/dashboard/get-quote-offer-pdf', () =>
        HttpResponse.json({}, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas, args }) => {
    await expect(
      await canvas.findByRole('button', { name: 'Download Quote' }),
    ).toBeVisible();
    await expect(args.setFileError).toHaveBeenCalledWith(true);
  },
});

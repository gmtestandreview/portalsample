import preview from '../../../../.storybook/preview';
import { expect, fn, waitFor } from 'storybook/test';
import { http, HttpResponse } from 'msw';
import type { RequestForQuoteDetails } from '../../api/web-api-client';
import { requestForQuoteDetailsFixture } from '../../storybook/storybookFixtures';
import { withPortalProviders } from '../../storybook/storybookHarness';
import ViewPDFLink from './ViewPDFLink';

const quotationData: RequestForQuoteDetails = {
  ...requestForQuoteDetailsFixture,
  crmQuoteId: 'storybook-quote-id',
};

const propsFor = (currentQuotation?: RequestForQuoteDetails) => ({
  prefixText: 'Review the ',
  suffixText: ' before continuing.',
  quotationData: currentQuotation,
  setFileError: fn(),
  setIsLoading: fn(),
});

const openNewTab = fn(() => null);
const failedPdfRequest = fn();

const meta = preview.meta({
  component: ViewPDFLink,
  decorators: [withPortalProviders],
  args: propsFor(quotationData),
});

export const NoAccount = meta.story({
  args: propsFor(quotationData),
  parameters: { portal: { authenticated: false } },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByText('Terms'));
    await expect(args.setFileError).toHaveBeenCalledWith(true);
    await expect(args.setIsLoading).toHaveBeenLastCalledWith(false);
  },
});

export const MissingQuotation = meta.story({
  args: propsFor(),
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByText('Terms'));
    await expect(args.setFileError).toHaveBeenCalledWith(true);
    await expect(args.setIsLoading).toHaveBeenLastCalledWith(false);
  },
});

export const UnsupportedQuoteStatus = meta.story({
  args: propsFor({ ...quotationData, quoteRequestStatus: 'Unsupported' }),
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByText('Terms'));
    await expect(args.setFileError).not.toHaveBeenCalled();
    await expect(args.setIsLoading).toHaveBeenLastCalledWith(false);
  },
});

export const OpensTheTermsPdf = meta.story({
  args: propsFor(quotationData),
  beforeEach: () => {
    const originalOpen = globalThis.open;
    globalThis.open = openNewTab;
    openNewTab.mockClear();
    failedPdfRequest.mockClear();
    return () => {
      globalThis.open = originalOpen;
    };
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByText('Terms'));
    await waitFor(() =>
      expect(args.setIsLoading).toHaveBeenLastCalledWith(false),
    );
    await expect(args.setFileError).not.toHaveBeenCalled();
    await expect(openNewTab).toHaveBeenCalledWith(
      expect.stringMatching(/^blob:.*#page=2$/),
      '_blank',
      'noopener,noreferrer',
    );
  },
});

export const PdfRequestFailure = meta.story({
  args: propsFor(quotationData),
  beforeEach({ msw }) {
    failedPdfRequest.mockClear();
    msw.use(
      http.get('/api/dashboard/get-quote-offer-pdf', () => {
        failedPdfRequest();
        return HttpResponse.json({}, { status: 500 });
      }),
    );
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByText('Terms'));
    await waitFor(() => expect(failedPdfRequest).toHaveBeenCalledOnce());
    await expect(args.setFileError).toHaveBeenCalledWith(true);
    await waitFor(() =>
      expect(args.setIsLoading).toHaveBeenLastCalledWith(false),
    );
  },
});

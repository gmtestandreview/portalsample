import preview from '../../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import type { RequestForQuoteDetails } from '../../api/web-api-client';
import { requestForQuoteDetailsFixture } from '../../storybook/storybookFixtures';
import QuoteDetails from './quoteDetails';

const quoteWithoutReference: RequestForQuoteDetails = {
  ...requestForQuoteDetailsFixture,
  quoteRequestIdNum: undefined,
  receiptandDispatchNA: false,
};

const meta = preview.meta({
  component: QuoteDetails,
  parameters: { layout: 'padded' },
});

export const MissingRequestReference = meta.story({
  args: {
    quotationData: quoteWithoutReference,
    isSummary: false,
    fileError: false,
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText('Quotation ID')).toBeVisible();
    const requestLink = canvas.getByText('View request');
    await expect(requestLink).toBeVisible();
    await userEvent.click(requestLink);
    await expect(canvas.getByText('Quotation ID')).toBeVisible();
  },
});

const openRequestInNewTab = fn(() => null);
const quoteWithNoDelivery: RequestForQuoteDetails = {
  ...requestForQuoteDetailsFixture,
  quoteRequestIdNum: 'RFQ / 456',
  receiptandDispatchNA: true,
};

export const OpensTheRequestAndShowsDeliveryNotice = meta.story({
  args: {
    quotationData: quoteWithNoDelivery,
    isSummary: false,
    fileError: false,
  },
  beforeEach: () => {
    const originalOpen = globalThis.open;
    globalThis.open = openRequestInNewTab;
    openRequestInNewTab.mockClear();
    return () => {
      globalThis.open = originalOpen;
    };
  },
  play: async ({ canvas, userEvent }) => {
    const deliveryNotice = canvas
      .getByText(/does not require the delivery or return/i)
      .closest('[role="status"]');
    await expect(deliveryNotice).toHaveClass('alert-info');
    await userEvent.click(canvas.getByText('View request'));
    await expect(openRequestInNewTab).toHaveBeenCalledWith(
      '/request-for-quote/RFQ%20%2F%20456/view-summary',
      '_blank',
      'noopener,noreferrer',
    );
  },
});

export const MissingReferenceLeavesRequestLinkInactive = meta.story({
  args: {
    quotationData: quoteWithoutReference,
    isSummary: true,
    fileError: false,
  },
  beforeEach: () => {
    const originalOpen = globalThis.open;
    globalThis.open = openRequestInNewTab;
    openRequestInNewTab.mockClear();
    return () => {
      globalThis.open = originalOpen;
    };
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('View request'));
    await expect(openRequestInNewTab).not.toHaveBeenCalled();
  },
});

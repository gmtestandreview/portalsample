import preview from '../../../../.storybook/preview';
import { within, expect, fn, userEvent, waitFor } from 'storybook/test';
import { http, HttpResponse } from 'msw/http';
import type { RequestForQuoteDetails } from '../../api/web-api-client';
import { withPortalProviders } from '../../storybook/storybookHarness';
import ViewMeasurementReport from './ViewMeasurementReport';

/**
 * `ViewMeasurementReport` wraps `ViewPdfButton` with the authenticated download
 * behaviour for an issued measurement report. On mount it requests the report's
 * file size from the endpoint-specific MSW metadata fixture, then requests the
 * downloadable PDF branch when the user activates the button.
 */
const quotationData = {
  crmQuoteRequestId: 'QR-100245',
} as RequestForQuoteDetails;

const meta = preview.meta({
  title: 'Components/Utilities/ViewMeasurementReport',
  component: ViewMeasurementReport,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'padded',
  },
  args: {
    text: 'View measurement report',
    quotationData,
    setFileError: fn(),
    setIsLoading: fn(),
  },
});

export const Default = meta.story({
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = await canvas.findByRole('button', {
      name: 'View measurement report',
    });

    await expect(button).toBeVisible();
    await expect(button).toHaveAccessibleName('View measurement report');
    await expect(
      canvas.getByText(/Requires Acrobat PDF reader - PDF file size 2\.00Kb/),
    ).toBeVisible();

    await userEvent.click(button);

    await waitFor(() => expect(args.setIsLoading).toHaveBeenCalledWith(false));

    await expect(args.setFileError).toHaveBeenLastCalledWith(false);
  },
});

export const MissingQuotationIdSkipsTheDownload = meta.story({
  args: { quotationData: undefined },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = await canvas.findByRole('button', {
      name: 'View measurement report',
    });
    await userEvent.click(button);

    await waitFor(() => expect(args.setIsLoading).toHaveBeenCalledWith(false));
    await expect(args.setFileError).toHaveBeenLastCalledWith(false);
  },
});

export const MissingFileMetadataLeavesSizeHidden = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/dashboard/get-quote-report-pdf', () =>
        HttpResponse.json({}),
      ),
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = await canvas.findByRole('button', {
      name: 'View measurement report',
    });

    await expect(canvas.getByText(/PDF file size/)).not.toHaveTextContent(
      /2\.00Kb/,
    );
    await userEvent.click(button);
  },
});

export const FailedRequestsReportAnError = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/dashboard/get-quote-report-pdf', () =>
        HttpResponse.json({}, { status: 500 }),
      ),
    );
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = await canvas.findByRole('button', {
      name: 'View measurement report',
    });

    await waitFor(() =>
      expect(args.setFileError).toHaveBeenLastCalledWith(true),
    );
    await userEvent.click(button);
    await waitFor(() => expect(args.setIsLoading).toHaveBeenCalledWith(false));
    await expect(args.setFileError).toHaveBeenLastCalledWith(true);
  },
});

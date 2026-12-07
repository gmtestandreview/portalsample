import preview from '../../../../.storybook/preview';
import { expect, fn, userEvent, within } from 'storybook/test';
import ReportDetails from './reportDetails';
import NMIContactDetails from '../common/NMIContactDetails';
import { withPortalProviders } from '../../storybook/storybookHarness';
import { requestForQuoteDetailsFixture } from '../../storybook/storybookFixtures';

const meta = preview.meta({
  title: 'Routes/MeasurementReport',
  component: ReportDetails,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'padded',
  },
});

export const ReportView = meta.story({
  args: {
    reportData: requestForQuoteDetailsFixture,
    fileError: false,
  },
  render: () => (
    <>
      <ReportDetails
        reportData={requestForQuoteDetailsFixture}
        fileError={false}
      />
      <NMIContactDetails
        heading='Contact your NMI test officer if you have any questions about the report outcomes.'
        quotationData={requestForQuoteDetailsFixture}
      />
    </>
  ),
});

export const FileError = meta.story({
  args: {
    reportData: requestForQuoteDetailsFixture,
    fileError: true,
  },
  render: (args) => (
    <>
      <ReportDetails {...args} />
      <NMIContactDetails
        heading='Contact your NMI test officer if you have any questions about the report outcomes.'
        quotationData={args.reportData}
      />
    </>
  ),
});

const openQuoteRequest = fn<typeof window.open>(() => null);

export const QuoteRequestLinkAndCompleteReturnAddress = meta.story({
  render: () => (
    <ReportDetails
      reportData={{
        ...requestForQuoteDetailsFixture,
        quoteRequestIdNum: 'RFQ/2024 0892',
        returnAddressLine2: 'Building 2',
        returnAddressLine3: 'Level 4',
      }}
      fileError={false}
    />
  ),
  beforeEach() {
    const originalOpen = window.open.bind(window);
    window.open = openQuoteRequest;
    openQuoteRequest.mockClear();

    return () => {
      window.open = originalOpen;
    };
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByText('Return address:').parentElement?.parentElement,
    ).toHaveTextContent(/Building 2\s*Level 4/);
    await userEvent.click(canvas.getByText('View request'));
    await expect(openQuoteRequest).toHaveBeenCalledWith(
      '/request-for-quote/RFQ%2F2024%200892/view-summary',
      '_blank',
      'noopener,noreferrer',
    );
  },
});

import preview from '../../../../.storybook/preview';
import QuoteDetails from './quoteDetails';
import NMIContactDetails from '../common/NMIContactDetails';
import { withPortalProviders } from '../../storybook/storybookHarness';
import { requestForQuoteDetailsFixture } from '../../storybook/storybookFixtures';

const meta = preview.meta({
  title: 'Routes/Quotation',
  component: QuoteDetails,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'padded',
  },
});

export const QuoteSummary = meta.story({
  args: {
    quotationData: requestForQuoteDetailsFixture,
    isSummary: false,
    fileError: false,
  },
  render: () => (
    <>
      <QuoteDetails
        quotationData={requestForQuoteDetailsFixture}
        isSummary={false}
        fileError={false}
      />
      <NMIContactDetails
        heading='Contact your NMI test officer if any of the details are not correct before proceeding.'
        quotationData={requestForQuoteDetailsFixture}
      />
    </>
  ),
});

export const ExpiredNoDelivery = meta.story({
  args: {
    quotationData: Object.assign({}, requestForQuoteDetailsFixture, {
      quoteRequestStatus: 'Quote - Expired' as const,
      receiptandDispatchNA: true,
    }),
    isSummary: false,
    fileError: false,
  },
  render: (args) => (
    <>
      <QuoteDetails {...args} />
      <NMIContactDetails
        heading='Contact your NMI test officer if any of the details are not correct before proceeding.'
        quotationData={args.quotationData}
      />
    </>
  ),
});

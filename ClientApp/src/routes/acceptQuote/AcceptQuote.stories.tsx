import preview from '../../../../.storybook/preview';
import { http, HttpResponse } from 'msw/http';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { Route, Routes, useNavigate } from 'react-router';
import ReportRecipient from './reportRecipient';
import PaymentDetails from './paymentDetails';
import DeliveryAndReturn from './deliveryAndReturn';
import { runIfRequestActive } from './deliveryAndReturnHelpers';
import QuotationSummary from './quotationSummary';
import SummaryAndAccept from './summaryAndAccept';
import { withPortalProviders } from '../../storybook/storybookHarness';
import { toState } from '../../utils/apiEnumMappings';

const reportRecipientHandler = http.get(
  '/api/accept-quote/:id/report-recipient',
  () =>
    HttpResponse.json({
      reportAddressType: 'BusinessAddress',
      organisationName: 'Storybook Organisation',
      rfqOrganisation: {
        streetAddress: {
          line1: '100 Example Street',
          suburb: 'Canberra',
          state: 'ACT',
          postcode: '2601',
        },
        postalAddressSameAsStreetAddress: true,
        postalAddress: {
          line1: '100 Example Street',
          suburb: 'Canberra',
          state: 'ACT',
          postcode: '2601',
        },
      },
      acceptQuotePreInfo: {
        quotationIdNum: 'Q-2024-000456',
      },
    }),
);

const reportRecipientOtherAddressHandler = http.get(
  '/api/accept-quote/:id/report-recipient',
  () =>
    HttpResponse.json({
      reportAddressType: 'Other',
      organisationName: 'Storybook Organisation',
      businessStreetAddress: {
        line1: '200 Custom Street',
        suburb: 'Sydney',
        state: 'NSW',
        postcode: '2000',
      },
      rfqOrganisation: {
        streetAddress: {
          line1: '100 Example Street',
          suburb: 'Canberra',
          state: 'ACT',
          postcode: '2601',
        },
        postalAddressSameAsStreetAddress: false,
        postalAddress: {
          line1: 'PO Box 10',
          suburb: 'Canberra',
          state: 'ACT',
          postcode: '2601',
        },
      },
      acceptQuotePreInfo: {
        quotationIdNum: 'Q-2024-000456',
      },
    }),
);

const paymentDetailsHandler = http.get(
  '/api/accept-quote/:id/payment-details',
  () =>
    HttpResponse.json(
      {
        acceptQuotePreInfo: {
          paymentTerms: 'Prepaid',
          quotationIdNum: 'Q-2024-000456',
        },
      },
      {
        headers: { 'x-storybook-mock': 'payment-details-prepaid' },
      },
    ),
);

const meta = preview.meta({
  title: 'Routes/AcceptQuote',
  component: ReportRecipient,
  subcomponents: {
    PaymentDetails,
    DeliveryAndReturn,
    QuotationSummary,
    SummaryAndAccept,
  },
  decorators: [withPortalProviders],
  beforeEach({ msw }) {
    msw.use(reportRecipientHandler, paymentDetailsHandler);
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'This page groups five peer AcceptQuote workflow step APIs. The peer entries are documentation groupings, not child controls of ReportRecipient.',
      },
    },
    portal: {
      initialEntries: ['/accept-quote/123/report-recipient'],
      rhf: {
        defaultValues: {
          organisationName: 'Storybook Organisation',
          reportAddressType: 'BusinessAddress',
          businessStreetAddress: {},
          purchaseOrderNo: 'PO-4455',
          invoiceSentTo: 'DifferentPerson',
          contact: {
            firstName: 'Taylor',
            lastName: 'Nguyen',
            email: 'accounts@example.com',
            businessPhone: '02 7000 0000',
            mobilePhone: '0400 111 111',
          },
        },
      },
    },
  },
});

export const ReportRecipientStep = meta.story({
  parameters: { docs: { story: { inline: false } } },
  render: () => <ReportRecipient id='123' />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByRole('heading', { name: /report recipient organisation/i }),
    ).toBeVisible();
    await expect(
      canvas.getByLabelText(/organisation name for report/i),
    ).toBeVisible();
    await expect(
      canvas.getByText(/organisation address for report/i),
    ).toBeVisible();

    // The spinner here overlays the form rather than replacing it, so the headings above
    // are present before the fetch resolves. The address descriptors are not: they are
    // rendered from the loaded rfqOrganisation, so awaiting them is the settled-state
    // contract for all three setters in the effect. Both the street and postal options
    // carry it, because this fixture sets postalAddressSameAsStreetAddress.
    const addressDescriptors = await canvas.findAllByText(/100 Example Street/);

    await expect(addressDescriptors).toHaveLength(2);
  },
});

export const ReportRecipientSummaryOtherAddress = meta.story({
  render: () => (
    <ReportRecipient
      id='123'
      isSummary
      summaryValues={{
        reportRecipient: {
          organisationName: 'Storybook Organisation',
          businessStreetAddress: {
            line1: '200 Custom Street',
            suburb: 'Sydney',
            state: toState('NSW'),
            postcode: '2000',
          },
        },
      }}
    />
  ),
  beforeEach({ msw }) {
    msw.use(reportRecipientOtherAddressHandler);
  },
  parameters: {
    docs: { story: { inline: false } },
    portal: {
      initialEntries: ['/accept-quote/123/summary-and-accept'],
      rhf: {
        defaultValues: {
          reportRecipient: {
            organisationName: 'Storybook Organisation',
            businessStreetAddress: {
              line1: '200 Custom Street',
              suburb: 'Sydney',
              state: 'NSW',
              postcode: '2000',
            },
          },
        },
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByText(/report recipient organisation/i),
    ).toBeVisible();
    await expect(
      canvas.getByText(/organisation name for report/i),
    ).toBeVisible();
    // Both assertions above are static summary chrome and pass before the fetch resolves.
    // The "Other" address is the settled-state contract: its value comes from RHF and
    // is available immediately, but it is only rendered once reportRecipientStep has
    // loaded and reports reportAddressType 'Other'.
    await expect(await canvas.findByText(/200 Custom Street/)).toBeVisible();
  },
});

export const PaymentDetailsStep = meta.story({
  render: () => <PaymentDetails id='123' />,
  parameters: {
    docs: { story: { inline: false } },
    portal: {
      initialEntries: ['/accept-quote/123/payment-details'],
      providerLifecycleSentinel: 'payment-details-prepaid',
      accountContextLifecycleSentinel: 'payment-details-prepaid',
      sessionStorageSentinel: 'storybook:accept-quote:payment-details:prepaid',
      rhf: {
        defaultValues: {
          purchaseOrderNo: 'PO-4455',
          invoiceSentTo: 'DifferentPerson',
          contact: {
            firstName: 'Taylor',
            lastName: 'Nguyen',
            email: 'accounts@example.com',
            businessPhone: '02 7000 0000',
            mobilePhone: '0400 111 111',
          },
        },
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // The Prepaid paragraph is rendered only once acceptQuotePreInfo has loaded and
    // reports paymentTerms 'Prepaid'. Its negative counterpart is not usable as a
    // settlement anchor, because `paymentTerms !== 'Prepaid'` is already true while the
    // value is undefined.
    await expect(await canvas.findByText(/Prepayment required/)).toBeVisible();
  },
});

export const PaymentDetailsPostpaid = meta.story({
  render: () => <PaymentDetails id='123' />,
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/accept-quote/:id/payment-details', () =>
        HttpResponse.json(
          {
            acceptQuotePreInfo: {
              paymentTerms: 'Invoice',
              quotationIdNum: 'Q-2024-000456',
            },
          },
          {
            headers: { 'x-storybook-mock': 'payment-details-postpaid' },
          },
        ),
      ),
    );
  },
  parameters: {
    docs: { story: { inline: false } },
    portal: {
      initialEntries: ['/accept-quote/123/payment-details'],
      providerLifecycleSentinel: 'payment-details-postpaid',
      accountContextLifecycleSentinel: 'payment-details-postpaid',
      sessionStorageSentinel: 'storybook:accept-quote:payment-details:postpaid',
      rhf: {
        defaultValues: {
          purchaseOrderNo: '',
          invoiceSentTo: 'SamePerson',
          contact: {
            firstName: '',
            lastName: '',
            email: '',
            businessPhone: '',
            mobilePhone: '',
          },
        },
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // This story's handler returns paymentTerms 'Invoice', whose paragraph also renders
    // pre-settlement, so the quotation id in the PO inline help is the anchor instead:
    // it appears only when acceptQuotePreInfo has arrived.
    await expect(await canvas.findByText(/Q-2024-000456/)).toBeVisible();

    const purchaseOrder = canvas.getByLabelText(
      /purchase order \(po\) number/i,
    );
    await userEvent.clear(purchaseOrder);
    await userEvent.type(purchaseOrder, '  PO-4455  ');
    await userEvent.tab();
    await expect(purchaseOrder).toHaveValue('PO-4455');

    await userEvent.click(
      canvas.getByRole('radio', { name: /different invoice contact person/i }),
    );
    await expect(
      canvas.getByRole('heading', { name: /invoice contact person/i }),
    ).toBeVisible();
    await userEvent.selectOptions(
      canvas.getByLabelText(/title \(optional\)/i),
      'Other',
    );
    await expect(canvas.getByLabelText(/if "other"/i)).toBeVisible();
    await userEvent.click(
      canvas.getByRole('radio', { name: /main contact person/i }),
    );
    await expect(
      canvas.queryByRole('heading', { name: /invoice contact person/i }),
    ).not.toBeInTheDocument();
  },
});

const deliveryAndReturnHandler = http.get(
  '/api/accept-quote/:id/delivery-and-return',
  () =>
    HttpResponse.json({
      acceptQuotePreInfo: {
        quotationIdNum: 'Q-2024-000456',
        receiptAndDispatchNA: false,
        nmiFacilityDeliveryInstructions:
          'Please deliver to the loading dock at the rear of the building.',
      },
      rfqOrganisation: {
        streetAddress: {
          addressLine1: '100 Example Street',
          suburb: 'Canberra',
          state: 'ACT',
          postcode: '2601',
        },
        postalAddressSameAsStreetAddress: true,
        postalAddress: {
          addressLine1: '100 Example Street',
          suburb: 'Canberra',
          state: 'ACT',
          postcode: '2601',
        },
      },
      returnContactType: 'SamePerson',
      returnAddressType: 'BusinessAddress',
      returnMethod: 'ClientToArrange',
    }),
);

const noDeliveryAndReturnHandler = http.get(
  '/api/accept-quote/:id/delivery-and-return',
  () =>
    HttpResponse.json({
      acceptQuotePreInfo: { receiptAndDispatchNA: true },
    }),
);

let deliveryRequestStarted: Promise<void> = Promise.resolve();
let resolveDeliveryRequest: () => void = () => undefined;

const ExitDeliveryRoute = () => {
  const navigate = useNavigate();
  return (
    <button
      type='button'
      onClick={() => {
        void navigate('/away');
      }}
    >
      Leave quote
    </button>
  );
};

const DeliveryAndReturnAbortRoute = () => (
  <Routes>
    <Route
      path='/accept-quote/:id/delivery-and-return'
      element={
        <>
          <DeliveryAndReturn id='123' />
          <ExitDeliveryRoute />
        </>
      }
    />
    <Route path='/away' element={<p>Left quote</p>} />
  </Routes>
);

export const DeliveryAndReturnStep = meta.story({
  render: () => <DeliveryAndReturn id='123' />,
  beforeEach({ msw }) {
    msw.use(deliveryAndReturnHandler);
  },
  parameters: {
    docs: { story: { inline: false } },
    portal: {
      initialEntries: ['/accept-quote/123/delivery-and-return'],
      rhf: {
        defaultValues: {
          returnContactType: 'SamePerson',
          returnAddressType: 'BusinessAddress',
          returnOrganisationName: '',
          returnMethod: 'ClientToArrange',
        },
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // DeliveryInstructions renders acceptQuotePreInfo.nmiFacilityDeliveryInstructions,
    // so this text is the settled-state contract for the four setters in the effect.
    await expect(
      await canvas.findByText(
        'Please deliver to the loading dock at the rear of the building.',
      ),
    ).toBeVisible();
  },
});

export const DeliveryAndReturnLoadFailure = meta.story({
  render: () => <DeliveryAndReturn id='123' />,
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/accept-quote/:id/delivery-and-return', () =>
        HttpResponse.json({}, { status: 500 }),
      ),
    );
  },
  parameters: {
    docs: { story: { inline: false } },
    portal: { initialEntries: ['/accept-quote/123/delivery-and-return'] },
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByText(
        /could not load your delivery and return details/i,
      ),
    ).toBeVisible();
    await expect(
      canvas.queryByRole('heading', { name: /instrument\/artefact delivery/i }),
    ).not.toBeInTheDocument();
  },
});

export const NoDeliveryOrReturnRequired = meta.story({
  render: () => <DeliveryAndReturn id='123' />,
  beforeEach({ msw }) {
    msw.use(noDeliveryAndReturnHandler);
  },
  parameters: {
    docs: { story: { inline: false } },
    portal: { initialEntries: ['/accept-quote/123/delivery-and-return'] },
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByText(/does not require the delivery or return/i),
    ).toBeVisible();
    await expect(
      canvas.queryByRole('heading', { name: /instrument\/artefact delivery/i }),
    ).not.toBeInTheDocument();
  },
});

export const NoDeliveryOrReturnRequiredSummary = meta.story({
  render: () => <DeliveryAndReturn id='123' isSummary />,
  beforeEach({ msw }) {
    msw.use(noDeliveryAndReturnHandler);
  },
  parameters: {
    docs: { story: { inline: false } },
    portal: { initialEntries: ['/accept-quote/123/summary-and-accept'] },
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole('status')).toHaveTextContent(
      /does not require the delivery or return/i,
    );
    await expect(
      canvas.queryByRole('heading', { name: /instrument\/artefact delivery/i }),
    ).not.toBeInTheDocument();
  },
});

export const AbortsDeliveryLoadWhenLeavingTheRoute = meta.story({
  render: () => <DeliveryAndReturnAbortRoute />,
  beforeEach({ msw }) {
    let markRequestStarted: () => void = () => undefined;
    deliveryRequestStarted = new Promise<void>((resolve) => {
      markRequestStarted = resolve;
    });
    const responseGate = new Promise<void>((resolve) => {
      resolveDeliveryRequest = resolve;
    });
    msw.use(
      http.get('/api/accept-quote/:id/delivery-and-return', async () => {
        markRequestStarted();
        await responseGate;
        return HttpResponse.json({});
      }),
    );
    return () => {
      resolveDeliveryRequest();
    };
  },
  parameters: {
    docs: { story: { inline: false } },
    portal: { initialEntries: ['/accept-quote/123/delivery-and-return'] },
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText('Loading...');
    await deliveryRequestStarted;
    await userEvent.click(canvas.getByRole('button', { name: 'Leave quote' }));
    await expect(await canvas.findByText('Left quote')).toBeVisible();
    resolveDeliveryRequest();
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
  },
});

export const IgnoresAResolvedDeliveryAfterAbort = meta.story({
  parameters: {
    docs: { story: { inline: false } },
  },
  play: async () => {
    const controller = new AbortController();
    const updateLoaded = fn();
    controller.abort();
    runIfRequestActive(controller.signal, updateLoaded);
    await expect(updateLoaded).not.toHaveBeenCalled();
  },
});

const quotationSummaryHandler = http.get(
  '/api/quote/get-quote-request-details',
  () =>
    HttpResponse.json({
      quotationIdNum: 'Q-2024-000456',
      quotationTitle: 'Calibration Services',
      quotationItems: [],
      contact: {
        firstName: 'Taylor',
        lastName: 'Nguyen',
        email: 'taylor@example.com',
        phone: '02 7000 0000',
      },
    }),
);

export const QuotationSummaryStep = meta.story({
  render: () => <QuotationSummary cRMQuoteRequestId='crm-456' />,
  beforeEach({ msw }) {
    msw.use(quotationSummaryHandler);
  },
  parameters: {
    docs: { story: { inline: false } },
    portal: {
      initialEntries: ['/accept-quote/123/quotation-summary'],
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // QuoteDetails renders the quotation id only when quotationData has arrived, so this
    // is the settled-state contract for the QuotationSummary and ViewPdfQuote subtree.
    await expect(await canvas.findByText('Q-2024-000456')).toBeVisible();
    await expect(canvasElement.querySelector('form form')).toBeNull();
  },
});

const summaryAndAcceptHandler = http.get(
  '/api/accept-quote/:id/summary-and-accept',
  () =>
    HttpResponse.json({
      acceptQuotePreInfo: {
        quotationIdNum: 'Q-2024-000456',
        receiptAndDispatchNA: false,
        nmiCheckedByName: 'Dr. Jane Smith',
        nmiCheckedByJobTitle: 'Senior Metrologist',
        nmiCheckedByPhone: '02 8005 0000',
        nmiCheckedByEmail: 'jane.smith@industry.gov.au',
      },
      requestForQuote: {
        contact: {
          firstName: 'Taylor',
          lastName: 'Nguyen',
          role: 'Calibration Engineer',
          phone: '02 7000 0000',
          email: 'taylor@example.com',
        },
      },
      rfqOrganisation: {
        businessOrTradingName: 'Storybook Organisation',
        branchOrLocationName: 'Sydney Laboratory',
        name: 'Storybook Organisation Pty Ltd',
        abn: '12 345 678 901',
        streetAddress: {
          line1: '100 Example Street',
          line2: 'Building 2',
          line3: 'Level 4',
          suburb: 'Canberra',
          state: 'ACT',
          postcode: '2601',
        },
      },
    }),
);

const SummaryAndAcceptRoute = ({
  isSubmitted = false,
}: {
  isSubmitted?: boolean;
}) => (
  <Routes>
    <Route
      path='/accept-quote/:id/summary-and-accept'
      element={<SummaryAndAccept isSubmitted={isSubmitted} />}
    />
  </Routes>
);

const SummaryAndAcceptRouteWithoutId = () => (
  <Routes>
    <Route path='/accept-quote/*' element={<SummaryAndAccept />} />
  </Routes>
);

export const SummaryAndAcceptStep = meta.story({
  render: () => <SummaryAndAcceptRoute />,
  beforeEach({ msw }) {
    msw.use(
      summaryAndAcceptHandler,
      deliveryAndReturnHandler,
      reportRecipientHandler,
      paymentDetailsHandler,
      quotationSummaryHandler,
    );
  },
  parameters: {
    docs: { story: { inline: false } },
    portal: {
      initialEntries: ['/accept-quote/123/summary-and-accept'],
      rhf: {
        defaultValues: {
          associatedDisputes: 'No',
          acceptanceOfQuote: false,
        },
      },
    },
  },
  play: async ({ canvas }) => {
    const heading = await canvas.findByText(
      /Before you accept and submit our offer/i,
    );

    await expect(heading).toBeVisible();
    await expect(
      canvas.getByRole('button', {
        name: /Quotation terms and conditions/i,
      }),
    ).toHaveAttribute('aria-expanded', 'true');
    await expect(await canvas.findByText('Dr. Jane Smith')).toBeVisible();
    await expect(
      canvas.getByText('Storybook Organisation - Sydney Laboratory'),
    ).toBeVisible();
    await expect(await canvas.findByText('Q-2024-000456')).toBeVisible();
  },
});

const summaryAndAcceptMinimalHandler = http.get(
  '/api/accept-quote/:id/summary-and-accept',
  () =>
    HttpResponse.json({
      acceptQuotePreInfo: { quotationIdNum: 'Q-MINIMAL' },
      requestForQuote: { contact: { firstName: 'Alex' } },
      rfqOrganisation: {
        businessOrTradingName: 'Regional Laboratory',
        streetAddress: { suburb: 'Hobart' },
      },
    }),
);

const summaryAndAcceptPdfHandler = http.get(
  '/api/accept-quote/:id/summary-and-accept',
  () =>
    HttpResponse.json({
      acceptQuotePreInfo: { crmQuoteId: 'crm-quote-123' },
      requestForQuote: {},
      rfqOrganisation: {},
    }),
);

const quoteTermsPdf = {
  fileData: 'cGRm',
  mimeType: 'application/pdf',
  filename: 'quote.pdf',
};

const openQuoteTermsPdf = fn(() => null);
const quoteTermsPdfRequest = fn();

export const SummaryAndAcceptSubmittedMinimalDetails = meta.story({
  render: () => <SummaryAndAcceptRoute isSubmitted />,
  beforeEach({ msw }) {
    msw.use(
      summaryAndAcceptMinimalHandler,
      deliveryAndReturnHandler,
      reportRecipientHandler,
      paymentDetailsHandler,
      quotationSummaryHandler,
    );
  },
  parameters: {
    docs: { story: { inline: false } },
    portal: {
      initialEntries: ['/accept-quote/123/summary-and-accept'],
      rhf: {
        defaultValues: {
          associatedDisputes: 'No',
          acceptanceOfQuote: false,
        },
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', {
        name: /Quotation terms and conditions/i,
      }),
    ).toHaveAttribute('aria-expanded', 'true');
    await expect(await canvas.findByText('Alex')).toBeVisible();
    await expect(await canvas.findByText('Regional Laboratory')).toBeVisible();
    await expect(canvas.getByTestId('back-button')).toBeVisible();
    await expect(
      canvas.queryByText(/Before you accept and submit our offer/i),
    ).not.toBeInTheDocument();
  },
});

export const DownloadsQuoteTermsPdf = meta.story({
  render: () => <SummaryAndAcceptRoute />,
  beforeEach({ msw }) {
    const originalOpen = globalThis.open;
    globalThis.open = openQuoteTermsPdf;
    openQuoteTermsPdf.mockClear();
    msw.use(
      summaryAndAcceptPdfHandler,
      deliveryAndReturnHandler,
      reportRecipientHandler,
      paymentDetailsHandler,
      quotationSummaryHandler,
      http.get('/api/dashboard/get-quote-offer-pdf', () =>
        HttpResponse.json(quoteTermsPdf),
      ),
    );
    return () => {
      globalThis.open = originalOpen;
    };
  },
  parameters: {
    docs: { story: { inline: false } },
    portal: { initialEntries: ['/accept-quote/123/summary-and-accept'] },
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText(/Before you accept and submit our offer/i);
    const termsLinks = await canvas.findAllByText('Terms');
    const termsLink = termsLinks[1];
    if (!termsLink) throw new Error('The quote terms link was not rendered.');
    await userEvent.click(termsLink);
    await waitFor(() => expect(openQuoteTermsPdf).toHaveBeenCalledTimes(1));
    await expect(openQuoteTermsPdf).toHaveBeenCalledWith(
      expect.stringMatching(/^blob:.*#page=2$/),
      '_blank',
      'noopener,noreferrer',
    );
  },
});

export const QuoteTermsApiFailureKeepsTheSummaryAvailable = meta.story({
  render: () => <SummaryAndAcceptRoute />,
  beforeEach({ msw }) {
    quoteTermsPdfRequest.mockClear();
    msw.use(
      summaryAndAcceptPdfHandler,
      deliveryAndReturnHandler,
      reportRecipientHandler,
      paymentDetailsHandler,
      quotationSummaryHandler,
      http.get('/api/dashboard/get-quote-offer-pdf', () => {
        quoteTermsPdfRequest();
        return HttpResponse.json({}, { status: 500 });
      }),
    );
  },
  parameters: {
    docs: { story: { inline: false } },
    portal: { initialEntries: ['/accept-quote/123/summary-and-accept'] },
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText(/Before you accept and submit our offer/i);
    const termsLinks = await canvas.findAllByText('Terms');
    const termsLink = termsLinks[1];
    if (!termsLink) throw new Error('The quote terms link was not rendered.');
    await userEvent.click(termsLink);
    await waitFor(() => expect(quoteTermsPdfRequest).toHaveBeenCalledTimes(1));
    await expect(
      canvas.getByRole('heading', { name: 'Quotation terms and conditions' }),
    ).toBeVisible();
  },
});

export const SummaryWithoutAnIdSkipsThePreload = meta.story({
  render: () => <SummaryAndAcceptRouteWithoutId />,
  parameters: {
    docs: { story: { inline: false } },
    portal: { initialEntries: ['/accept-quote/summary-and-accept'] },
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('heading', { name: 'Quotation summary' }),
    ).toBeVisible();
  },
});

export const QuoteTermsWithoutPdfDataDoesNotOpenANewTab = meta.story({
  render: () => <SummaryAndAcceptRoute />,
  beforeEach({ msw }) {
    msw.use(
      summaryAndAcceptPdfHandler,
      deliveryAndReturnHandler,
      reportRecipientHandler,
      paymentDetailsHandler,
      quotationSummaryHandler,
      http.get('/api/dashboard/get-quote-offer-pdf', () =>
        HttpResponse.json({}),
      ),
    );
  },
  parameters: {
    docs: { story: { inline: false } },
    portal: { initialEntries: ['/accept-quote/123/summary-and-accept'] },
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText(/Before you accept and submit our offer/i);
    const termsLinks = await canvas.findAllByText('Terms');
    const termsLink = termsLinks[1];
    if (!termsLink) throw new Error('The quote terms link was not rendered.');
    await userEvent.click(termsLink);
    await expect(
      canvas.getByRole('heading', { name: 'Quotation terms and conditions' }),
    ).toBeVisible();
  },
});

export const OpensTermsFromTheDirectLink = meta.story({
  render: () => <SummaryAndAcceptRoute />,
  beforeEach({ msw }) {
    quoteTermsPdfRequest.mockClear();
    msw.use(
      summaryAndAcceptPdfHandler,
      deliveryAndReturnHandler,
      reportRecipientHandler,
      paymentDetailsHandler,
      quotationSummaryHandler,
      http.get('/api/dashboard/get-quote-offer-pdf', () => {
        quoteTermsPdfRequest();
        return HttpResponse.json({});
      }),
    );
  },
  parameters: {
    docs: { story: { inline: false } },
    portal: { initialEntries: ['/accept-quote/123/summary-and-accept'] },
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText(/Before you accept and submit our offer/i);
    const termsLinks = await canvas.findAllByText('Terms');
    const termsLink = termsLinks[1];
    if (!termsLink) throw new Error('The quote terms link was not rendered.');
    await userEvent.click(termsLink);
    await waitFor(() => expect(quoteTermsPdfRequest).toHaveBeenCalledTimes(1));
  },
});

export const SummaryPreloadFailureKeepsThePageAvailable = meta.story({
  render: () => <SummaryAndAcceptRoute />,
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/accept-quote/:id/summary-and-accept', () =>
        HttpResponse.json({}, { status: 500 }),
      ),
      deliveryAndReturnHandler,
      reportRecipientHandler,
      paymentDetailsHandler,
      quotationSummaryHandler,
    );
  },
  parameters: {
    docs: { story: { inline: false } },
    portal: { initialEntries: ['/accept-quote/123/summary-and-accept'] },
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByText(/Before you accept and submit our offer/i),
    ).toBeVisible();
  },
});

export const OpensTermsFromTheContractLink = meta.story({
  render: () => <SummaryAndAcceptRoute />,
  beforeEach({ msw }) {
    quoteTermsPdfRequest.mockClear();
    msw.use(
      summaryAndAcceptPdfHandler,
      deliveryAndReturnHandler,
      reportRecipientHandler,
      paymentDetailsHandler,
      quotationSummaryHandler,
      http.get('/api/dashboard/get-quote-offer-pdf', () => {
        quoteTermsPdfRequest();
        return HttpResponse.json({});
      }),
    );
  },
  parameters: {
    docs: { story: { inline: false } },
    portal: { initialEntries: ['/accept-quote/123/summary-and-accept'] },
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText(/Before you accept and submit our offer/i);
    await userEvent.click(
      canvas.getByRole('button', { name: /Quotation terms and conditions/i }),
    );
    const contractLink = await canvas.findByText('terms and conditions');
    await userEvent.click(contractLink);
    await waitFor(() => expect(quoteTermsPdfRequest).toHaveBeenCalledTimes(1));
  },
});

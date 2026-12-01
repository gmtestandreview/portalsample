'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  D as t,
  E as n,
  _t as r,
  a as i,
  gt as a,
  n as o,
  r as s,
  s as c,
} from './iframe-CffCyD2k.js';
import { g as l } from './react-runtime-CRRwjgl8.js';
import { o as u, s as d } from './browser-X-SPwIES.js';
import {
  a as f,
  c as p,
  i as m,
  l as h,
  n as g,
  o as _,
  r as v,
  s as y,
  t as b,
  u as x,
} from './summaryAndAccept-DQhXMd0V.js';
var S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (o(),
      r(),
      d(),
      x(),
      p(),
      _(),
      m(),
      g(),
      i(),
      n(),
      (S = l()),
      ({ expect: C, within: w } = __STORYBOOK_MODULE_TEST__),
      (T = a.get(`/api/accept-quote/:id/report-recipient`, () =>
        u.json({
          reportAddressType: `BusinessAddress`,
          organisationName: `Storybook Organisation`,
          rfqOrganisation: {
            streetAddress: {
              line1: `100 Example Street`,
              suburb: `Canberra`,
              state: `ACT`,
              postcode: `2601`,
            },
            postalAddressSameAsStreetAddress: !0,
            postalAddress: {
              line1: `100 Example Street`,
              suburb: `Canberra`,
              state: `ACT`,
              postcode: `2601`,
            },
          },
          acceptQuotePreInfo: { quotationIdNum: `Q-2024-000456` },
        }),
      )),
      (E = a.get(`/api/accept-quote/:id/report-recipient`, () =>
        u.json({
          reportAddressType: `Other`,
          organisationName: `Storybook Organisation`,
          businessStreetAddress: {
            line1: `200 Custom Street`,
            suburb: `Sydney`,
            state: `NSW`,
            postcode: `2000`,
          },
          rfqOrganisation: {
            streetAddress: {
              line1: `100 Example Street`,
              suburb: `Canberra`,
              state: `ACT`,
              postcode: `2601`,
            },
            postalAddressSameAsStreetAddress: !1,
            postalAddress: {
              line1: `PO Box 10`,
              suburb: `Canberra`,
              state: `ACT`,
              postcode: `2601`,
            },
          },
          acceptQuotePreInfo: { quotationIdNum: `Q-2024-000456` },
        }),
      )),
      (D = a.get(`/api/accept-quote/:id/payment-details`, () =>
        u.json(
          {
            acceptQuotePreInfo: {
              paymentTerms: `Prepaid`,
              quotationIdNum: `Q-2024-000456`,
            },
          },
          { headers: { 'x-storybook-mock': `payment-details-prepaid` } },
        ),
      )),
      (O = s.meta({
        title: `Routes/AcceptQuote`,
        component: h,
        subcomponents: {
          PaymentDetails: y,
          DeliveryAndReturn: f,
          QuotationSummary: v,
          SummaryAndAccept: b,
        },
        decorators: [c],
        beforeEach({ msw: e }) {
          e.use(T, D);
        },
        parameters: {
          layout: `padded`,
          docs: {
            description: {
              component: `This page groups five peer AcceptQuote workflow step APIs. The peer entries are documentation groupings, not child controls of ReportRecipient.`,
            },
          },
          portal: {
            initialEntries: [`/accept-quote/123/report-recipient`],
            rhf: {
              defaultValues: {
                organisationName: `Storybook Organisation`,
                reportAddressType: `BusinessAddress`,
                businessStreetAddress: {},
                purchaseOrderNo: `PO-4455`,
                invoiceSentTo: `DifferentPerson`,
                contact: {
                  firstName: `Taylor`,
                  lastName: `Nguyen`,
                  email: `accounts@example.com`,
                  businessPhone: `02 7000 0000`,
                  mobilePhone: `0400 111 111`,
                },
              },
            },
          },
        },
      })),
      (k = O.story({
        parameters: { docs: { story: { inline: !1 } } },
        render: () => (0, S.jsx)(h, { id: `123` }),
        play: async ({ canvasElement: e }) => {
          let t = w(e);
          (await C(
            t.getByRole(`heading`, { name: /report recipient organisation/i }),
          ).toBeVisible(),
            await C(
              t.getByLabelText(/organisation name for report/i),
            ).toBeVisible(),
            await C(
              t.getByText(/organisation address for report/i),
            ).toBeVisible());
          let n = await t.findAllByText(/100 Example Street/);
          await C(n).toHaveLength(2);
        },
      })),
      (A = O.story({
        render: () =>
          (0, S.jsx)(h, {
            id: `123`,
            isSummary: !0,
            summaryValues: {
              reportRecipient: {
                organisationName: `Storybook Organisation`,
                businessStreetAddress: {
                  line1: `200 Custom Street`,
                  suburb: `Sydney`,
                  state: t(`NSW`),
                  postcode: `2000`,
                },
              },
            },
          }),
        beforeEach({ msw: e }) {
          e.use(E);
        },
        parameters: {
          docs: { story: { inline: !1 } },
          portal: {
            initialEntries: [`/accept-quote/123/summary-and-accept`],
            rhf: {
              defaultValues: {
                reportRecipient: {
                  organisationName: `Storybook Organisation`,
                  businessStreetAddress: {
                    line1: `200 Custom Street`,
                    suburb: `Sydney`,
                    state: `NSW`,
                    postcode: `2000`,
                  },
                },
              },
            },
          },
        },
        play: async ({ canvasElement: e }) => {
          let t = w(e);
          (await C(t.getByText(/report recipient organisation/i)).toBeVisible(),
            await C(t.getByText(/organisation name for report/i)).toBeVisible(),
            await C(await t.findByText(/200 Custom Street/)).toBeVisible());
        },
      })),
      (j = O.story({
        render: () => (0, S.jsx)(y, { id: `123` }),
        parameters: {
          docs: { story: { inline: !1 } },
          portal: {
            initialEntries: [`/accept-quote/123/payment-details`],
            providerLifecycleSentinel: `payment-details-prepaid`,
            accountContextLifecycleSentinel: `payment-details-prepaid`,
            sessionStorageSentinel: `storybook:accept-quote:payment-details:prepaid`,
            rhf: {
              defaultValues: {
                purchaseOrderNo: `PO-4455`,
                invoiceSentTo: `DifferentPerson`,
                contact: {
                  firstName: `Taylor`,
                  lastName: `Nguyen`,
                  email: `accounts@example.com`,
                  businessPhone: `02 7000 0000`,
                  mobilePhone: `0400 111 111`,
                },
              },
            },
          },
        },
        play: async ({ canvasElement: e }) => {
          let t = w(e);
          await C(await t.findByText(/Prepayment required/)).toBeVisible();
        },
      })),
      (M = O.story({
        render: () => (0, S.jsx)(y, { id: `123` }),
        beforeEach({ msw: e }) {
          e.use(
            a.get(`/api/accept-quote/:id/payment-details`, () =>
              u.json(
                {
                  acceptQuotePreInfo: {
                    paymentTerms: `Invoice`,
                    quotationIdNum: `Q-2024-000456`,
                  },
                },
                { headers: { 'x-storybook-mock': `payment-details-postpaid` } },
              ),
            ),
          );
        },
        parameters: {
          docs: { story: { inline: !1 } },
          portal: {
            initialEntries: [`/accept-quote/123/payment-details`],
            providerLifecycleSentinel: `payment-details-postpaid`,
            accountContextLifecycleSentinel: `payment-details-postpaid`,
            sessionStorageSentinel: `storybook:accept-quote:payment-details:postpaid`,
            rhf: {
              defaultValues: {
                purchaseOrderNo: ``,
                invoiceSentTo: `SamePerson`,
                contact: {
                  firstName: ``,
                  lastName: ``,
                  email: ``,
                  businessPhone: ``,
                  mobilePhone: ``,
                },
              },
            },
          },
        },
        play: async ({ canvasElement: e }) => {
          let t = w(e);
          await C(await t.findByText(/Q-2024-000456/)).toBeVisible();
        },
      })),
      (N = a.get(`/api/accept-quote/:id/delivery-and-return`, () =>
        u.json({
          acceptQuotePreInfo: {
            quotationIdNum: `Q-2024-000456`,
            receiptAndDispatchNA: !1,
            nmiFacilityDeliveryInstructions: `Please deliver to the loading dock at the rear of the building.`,
          },
          rfqOrganisation: {
            streetAddress: {
              addressLine1: `100 Example Street`,
              suburb: `Canberra`,
              state: `ACT`,
              postcode: `2601`,
            },
            postalAddressSameAsStreetAddress: !0,
            postalAddress: {
              addressLine1: `100 Example Street`,
              suburb: `Canberra`,
              state: `ACT`,
              postcode: `2601`,
            },
          },
          returnContactType: `SamePerson`,
          returnAddressType: `BusinessAddress`,
          returnMethod: `ClientToArrange`,
        }),
      )),
      (P = O.story({
        render: () => (0, S.jsx)(f, { id: `123` }),
        beforeEach({ msw: e }) {
          e.use(N);
        },
        parameters: {
          docs: { story: { inline: !1 } },
          portal: {
            initialEntries: [`/accept-quote/123/delivery-and-return`],
            rhf: {
              defaultValues: {
                returnContactType: `SamePerson`,
                returnAddressType: `BusinessAddress`,
                returnOrganisationName: ``,
                returnMethod: `ClientToArrange`,
              },
            },
          },
        },
        play: async ({ canvasElement: e }) => {
          let t = w(e);
          await C(
            await t.findByText(
              `Please deliver to the loading dock at the rear of the building.`,
            ),
          ).toBeVisible();
        },
      })),
      (F = a.get(`/api/quote/get-quote-request-details`, () =>
        u.json({
          quotationIdNum: `Q-2024-000456`,
          quotationTitle: `Calibration Services`,
          quotationItems: [],
          contact: {
            firstName: `Taylor`,
            lastName: `Nguyen`,
            email: `taylor@example.com`,
            phone: `02 7000 0000`,
          },
        }),
      )),
      (I = O.story({
        render: () => (0, S.jsx)(v, { cRMQuoteRequestId: `crm-456` }),
        beforeEach({ msw: e }) {
          e.use(F);
        },
        parameters: {
          docs: { story: { inline: !1 } },
          portal: { initialEntries: [`/accept-quote/123/quotation-summary`] },
        },
        play: async ({ canvasElement: e }) => {
          let t = w(e);
          (await C(await t.findByText(`Q-2024-000456`)).toBeVisible(),
            await C(e.querySelector(`form form`)).toBeNull());
        },
      })),
      (L = a.get(`/api/accept-quote/:id/summary-and-accept`, () =>
        u.json({
          acceptQuotePreInfo: {
            quotationIdNum: `Q-2024-000456`,
            receiptAndDispatchNA: !1,
            nmiCheckedByName: `Dr. Jane Smith`,
            nmiCheckedByJobTitle: `Senior Metrologist`,
            nmiCheckedByPhone: `02 8005 0000`,
            nmiCheckedByEmail: `jane.smith@industry.gov.au`,
          },
          requestForQuote: {
            contact: {
              firstName: `Taylor`,
              lastName: `Nguyen`,
              role: `Calibration Engineer`,
              phone: `02 7000 0000`,
              email: `taylor@example.com`,
            },
          },
          rfqOrganisation: {
            businessOrTradingName: `Storybook Organisation`,
            name: `Storybook Organisation Pty Ltd`,
            abn: `12 345 678 901`,
            streetAddress: {
              line1: `100 Example Street`,
              suburb: `Canberra`,
              state: `ACT`,
              postcode: `2601`,
            },
          },
        }),
      )),
      (R = O.story({
        render: () => (0, S.jsx)(b, { id: `123` }),
        beforeEach({ msw: e }) {
          e.use(L, N, T, D, F);
        },
        parameters: {
          docs: { story: { inline: !1 } },
          portal: {
            initialEntries: [`/accept-quote/123/summary-and-accept`],
            rhf: {
              defaultValues: {
                associatedDisputes: `No`,
                acceptanceOfQuote: !1,
              },
            },
          },
        },
        play: async ({ canvas: e }) => {
          let t = await e.findByText(/Before you accept and submit our offer/i);
          (await C(t).toBeVisible(),
            await C(await e.findByText(`Q-2024-000456`)).toBeVisible());
        },
      })),
      (z = [
        `ReportRecipientStep`,
        `ReportRecipientSummaryOtherAddress`,
        `PaymentDetailsStep`,
        `PaymentDetailsPostpaid`,
        `DeliveryAndReturnStep`,
        `QuotationSummaryStep`,
        `SummaryAndAcceptStep`,
      ]),
      (k.input.parameters = {
        ...k.input.parameters,
        docs: {
          ...k.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    docs: {
      story: {
        inline: false
      }
    }
  },
  render: () => <ReportRecipient id='123' />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', {
      name: /report recipient organisation/i
    })).toBeVisible();
    await expect(canvas.getByLabelText(/organisation name for report/i)).toBeVisible();
    await expect(canvas.getByText(/organisation address for report/i)).toBeVisible();

    // The spinner here overlays the form rather than replacing it, so the headings above
    // are present before the fetch resolves. The address descriptors are not: they are
    // rendered from the loaded rfqOrganisation, so awaiting them is the settled-state
    // contract for all three setters in the effect. Both the street and postal options
    // carry it, because this fixture sets postalAddressSameAsStreetAddress.
    const addressDescriptors = await canvas.findAllByText(/100 Example Street/);
    await expect(addressDescriptors).toHaveLength(2);
  }
})`,
            ...k.input.parameters?.docs?.source,
          },
        },
      }),
      (A.input.parameters = {
        ...A.input.parameters,
        docs: {
          ...A.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <ReportRecipient id='123' isSummary summaryValues={{
    reportRecipient: {
      organisationName: 'Storybook Organisation',
      businessStreetAddress: {
        line1: '200 Custom Street',
        suburb: 'Sydney',
        state: toState('NSW'),
        postcode: '2000'
      }
    }
  }} />,
  beforeEach({
    msw
  }) {
    msw.use(reportRecipientOtherAddressHandler);
  },
  parameters: {
    docs: {
      story: {
        inline: false
      }
    },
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
              postcode: '2000'
            }
          }
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText(/report recipient organisation/i)).toBeVisible();
    await expect(canvas.getByText(/organisation name for report/i)).toBeVisible();
    // Both assertions above are static summary chrome and pass before the fetch resolves.
    // The "Other" address is the settled-state contract: its value comes from RHF and
    // is available immediately, but it is only rendered once reportRecipientStep has
    // loaded and reports reportAddressType 'Other'.
    await expect(await canvas.findByText(/200 Custom Street/)).toBeVisible();
  }
})`,
            ...A.input.parameters?.docs?.source,
          },
        },
      }),
      (j.input.parameters = {
        ...j.input.parameters,
        docs: {
          ...j.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <PaymentDetails id='123' />,
  parameters: {
    docs: {
      story: {
        inline: false
      }
    },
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
            mobilePhone: '0400 111 111'
          }
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);

    // The Prepaid paragraph is rendered only once acceptQuotePreInfo has loaded and
    // reports paymentTerms 'Prepaid'. Its negative counterpart is not usable as a
    // settlement anchor, because \`paymentTerms !== 'Prepaid'\` is already true while the
    // value is undefined.
    await expect(await canvas.findByText(/Prepayment required/)).toBeVisible();
  }
})`,
            ...j.input.parameters?.docs?.source,
          },
        },
      }),
      (M.input.parameters = {
        ...M.input.parameters,
        docs: {
          ...M.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <PaymentDetails id='123' />,
  beforeEach({
    msw
  }) {
    msw.use(http.get('/api/accept-quote/:id/payment-details', () => HttpResponse.json({
      acceptQuotePreInfo: {
        paymentTerms: 'Invoice',
        quotationIdNum: 'Q-2024-000456'
      }
    }, {
      headers: {
        'x-storybook-mock': 'payment-details-postpaid'
      }
    })));
  },
  parameters: {
    docs: {
      story: {
        inline: false
      }
    },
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
            mobilePhone: ''
          }
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);

    // This story's handler returns paymentTerms 'Invoice', whose paragraph also renders
    // pre-settlement, so the quotation id in the PO inline help is the anchor instead:
    // it appears only when acceptQuotePreInfo has arrived.
    await expect(await canvas.findByText(/Q-2024-000456/)).toBeVisible();
  }
})`,
            ...M.input.parameters?.docs?.source,
          },
        },
      }),
      (P.input.parameters = {
        ...P.input.parameters,
        docs: {
          ...P.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <DeliveryAndReturn id='123' />,
  beforeEach({
    msw
  }) {
    msw.use(deliveryAndReturnHandler);
  },
  parameters: {
    docs: {
      story: {
        inline: false
      }
    },
    portal: {
      initialEntries: ['/accept-quote/123/delivery-and-return'],
      rhf: {
        defaultValues: {
          returnContactType: 'SamePerson',
          returnAddressType: 'BusinessAddress',
          returnOrganisationName: '',
          returnMethod: 'ClientToArrange'
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);

    // DeliveryInstructions renders acceptQuotePreInfo.nmiFacilityDeliveryInstructions,
    // so this text is the settled-state contract for the four setters in the effect.
    await expect(await canvas.findByText('Please deliver to the loading dock at the rear of the building.')).toBeVisible();
  }
})`,
            ...P.input.parameters?.docs?.source,
          },
        },
      }),
      (I.input.parameters = {
        ...I.input.parameters,
        docs: {
          ...I.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <QuotationSummary cRMQuoteRequestId='crm-456' />,
  beforeEach({
    msw
  }) {
    msw.use(quotationSummaryHandler);
  },
  parameters: {
    docs: {
      story: {
        inline: false
      }
    },
    portal: {
      initialEntries: ['/accept-quote/123/quotation-summary']
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);

    // QuoteDetails renders the quotation id only when quotationData has arrived, so this
    // is the settled-state contract for the QuotationSummary and ViewPdfQuote subtree.
    await expect(await canvas.findByText('Q-2024-000456')).toBeVisible();
    await expect(canvasElement.querySelector('form form')).toBeNull();
  }
})`,
            ...I.input.parameters?.docs?.source,
          },
        },
      }),
      (R.input.parameters = {
        ...R.input.parameters,
        docs: {
          ...R.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <SummaryAndAccept id='123' />,
  beforeEach({
    msw
  }) {
    msw.use(summaryAndAcceptHandler, deliveryAndReturnHandler, reportRecipientHandler, paymentDetailsHandler, quotationSummaryHandler);
  },
  parameters: {
    docs: {
      story: {
        inline: false
      }
    },
    portal: {
      initialEntries: ['/accept-quote/123/summary-and-accept'],
      rhf: {
        defaultValues: {
          associatedDisputes: 'No',
          acceptanceOfQuote: false
        }
      }
    }
  },
  play: async ({
    canvas
  }) => {
    const heading = await canvas.findByText(/Before you accept and submit our offer/i);
    await expect(heading).toBeVisible();
    // The heading is static chrome and appears before the fetches resolve. The embedded
    // QuotationSummary's quotation id is the actual settled-state contract, and is what
    // holds the story open until ViewPdfQuote has stopped scheduling updates.
    await expect(await canvas.findByText('Q-2024-000456')).toBeVisible();
  }
})`,
            ...R.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
B();
export {
  P as DeliveryAndReturnStep,
  M as PaymentDetailsPostpaid,
  j as PaymentDetailsStep,
  I as QuotationSummaryStep,
  k as ReportRecipientStep,
  A as ReportRecipientSummaryOtherAddress,
  R as SummaryAndAcceptStep,
  z as __namedExportsOrder,
};

'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  A as t,
  a as n,
  j as r,
  n as i,
  r as a,
  s as o,
} from './iframe-CffCyD2k.js';
import { g as s } from './react-runtime-CRRwjgl8.js';
import { n as c, t as l } from './quoteDetails-BoNBcRN4.js';
import { n as u, t as d } from './NMIContactDetails-DDzAs4ye.js';
var f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (i(),
      c(),
      u(),
      n(),
      t(),
      (f = s()),
      (p = a.meta({
        title: `Routes/Quotation`,
        component: l,
        decorators: [o],
        parameters: { layout: `padded` },
      })),
      (m = p.story({
        args: { quotationData: r, isSummary: !1, fileError: !1 },
        render: () =>
          (0, f.jsxs)(f.Fragment, {
            children: [
              (0, f.jsx)(l, { quotationData: r, isSummary: !1, fileError: !1 }),
              (0, f.jsx)(d, {
                heading: `Contact your NMI test officer if any of the details are not correct before proceeding.`,
                quotationData: r,
              }),
            ],
          }),
      })),
      (h = p.story({
        args: {
          quotationData: Object.assign({}, r, {
            quoteRequestStatus: `Quote - Expired`,
            receiptandDispatchNA: !0,
          }),
          isSummary: !1,
          fileError: !1,
        },
        render: (e) =>
          (0, f.jsxs)(f.Fragment, {
            children: [
              (0, f.jsx)(l, { ...e }),
              (0, f.jsx)(d, {
                heading: `Contact your NMI test officer if any of the details are not correct before proceeding.`,
                quotationData: e.quotationData,
              }),
            ],
          }),
      })),
      (g = [`QuoteSummary`, `ExpiredNoDelivery`]),
      (m.input.parameters = {
        ...m.input.parameters,
        docs: {
          ...m.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    quotationData: requestForQuoteDetailsFixture,
    isSummary: false,
    fileError: false
  },
  render: () => <>\r
      <QuoteDetails quotationData={requestForQuoteDetailsFixture} isSummary={false} fileError={false} />\r
      <NMIContactDetails heading='Contact your NMI test officer if any of the details are not correct before proceeding.' quotationData={requestForQuoteDetailsFixture} />\r
    </>
})`,
            ...m.input.parameters?.docs?.source,
          },
        },
      }),
      (h.input.parameters = {
        ...h.input.parameters,
        docs: {
          ...h.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    quotationData: Object.assign({}, requestForQuoteDetailsFixture, {
      quoteRequestStatus: 'Quote - Expired' as const,
      receiptandDispatchNA: true
    }),
    isSummary: false,
    fileError: false
  },
  render: args => <>\r
      <QuoteDetails {...args} />\r
      <NMIContactDetails heading='Contact your NMI test officer if any of the details are not correct before proceeding.' quotationData={args.quotationData} />\r
    </>
})`,
            ...h.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
_();
export { h as ExpiredNoDelivery, m as QuoteSummary, g as __namedExportsOrder };

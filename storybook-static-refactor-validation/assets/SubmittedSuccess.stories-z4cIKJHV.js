'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  _t as t,
  a as n,
  gt as r,
  n as i,
  r as a,
  s as o,
} from './iframe-CffCyD2k.js';
import { o as s, s as c } from './browser-X-SPwIES.js';
import { n as l, t as u } from './submittedSuccess-CugKf6j4.js';
var d, f, p, m, h;
function g() {
  return (g = e(() => {
    (i(),
      t(),
      c(),
      l(),
      n(),
      (d = a.meta({
        title: `Routes/AcceptQuote/SubmittedSuccess`,
        component: u,
        decorators: [o],
        parameters: {
          layout: `fullscreen`,
          portal: { initialEntries: [`/submitted-success/Q-2024-000456`] },
        },
      })),
      (f = (e) =>
        r.get(`/api/accept-quote/:id/payment-details`, () =>
          s.json({
            acceptQuotePreInfo: {
              paymentTerms: e,
              quotationIdNum: `Q-2024-000456`,
            },
          }),
        )),
      (p = d.story({
        beforeEach({ msw: e }) {
          e.use(f(`Prepaid`));
        },
      })),
      (m = d.story({
        beforeEach({ msw: e }) {
          e.use(f(`Invoice`));
        },
      })),
      (h = [`Prepaid`, `Postpaid`]),
      (p.input.parameters = {
        ...p.input.parameters,
        docs: {
          ...p.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  beforeEach({
    msw
  }) {
    msw.use(paymentDetailsHandler('Prepaid'));
  }
})`,
            ...p.input.parameters?.docs?.source,
          },
        },
      }),
      (m.input.parameters = {
        ...m.input.parameters,
        docs: {
          ...m.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  beforeEach({
    msw
  }) {
    msw.use(paymentDetailsHandler('Invoice'));
  }
})`,
            ...m.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
g();
export { m as Postpaid, p as Prepaid, h as __namedExportsOrder };

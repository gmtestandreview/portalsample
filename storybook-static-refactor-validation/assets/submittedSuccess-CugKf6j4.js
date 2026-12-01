'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { R as t, ht as n } from './iframe-CffCyD2k.js';
import {
  c as r,
  g as i,
  p as a,
  t as o,
  y as s,
} from './react-runtime-CRRwjgl8.js';
import { d as c, t as l } from './auth-D86Cnsxy.js';
import {
  D as u,
  E as d,
  O as f,
  c as p,
  k as m,
  s as h,
} from './ui-CQTUr4_P.js';
import { n as g, t as _ } from './BlockUISpinner-CYOs6fVk.js';
import { n as v, t as y } from './useBodyClass-2A_FMJQt.js';
import { i as b, t as x } from './hooks-U-__0z3o.js';
import { n as S, p as C } from './helperFunctions-o35Al9dn.js';
import { n as w, t as T } from './silentRequest-DpZYktsX.js';
import { n as E, t as D } from './AppLogger-C-6zMpdQ.js';
import { n as O, t as k } from './FormBanner-KnPp25KL.js';
var A, j, M;
function N() {
  return (N = e(() => {
    (r(),
      m(),
      u(),
      p(),
      (A = s()),
      l(),
      y(),
      O(),
      x(),
      n(),
      T(),
      g(),
      E(),
      C(),
      (j = i()),
      (M = () => {
        let { id: e } = a(),
          n = b(),
          { accounts: r, instance: i } = c(),
          [s, l] = (0, A.useState)(!1),
          [u, p] = (0, A.useState)();
        (0, A.useEffect)(() => {
          let n = async () => {
            try {
              D.verbose(`SubmittedSuccess.getAcceptQuotePreInfo`, { Id: e });
              let n = new t(),
                a = await i.acquireTokenSilent(w(r[0]));
              if ((n.setAuthToken(a.accessToken), e === void 0)) return;
              let o = await n.getPaymentDetails(e);
              p(o.acceptQuotePreInfo);
            } catch (t) {
              D.error(`Failed to retrieve AcceptQuotePreInfo`, t, { Id: e });
            }
          };
          (async () => {
            (l(!0), await n(), l(!1));
          })();
        }, [r, e, i]);
        let m = u?.paymentTerms === `Prepaid`,
          g = n?.details;
        return (
          v(`summary`),
          (0, j.jsxs)(j.Fragment, {
            children: [
              s &&
                (0, j.jsx)(_, {
                  children: (0, j.jsx)(`p`, { children: `Loading...` }),
                }),
              (0, j.jsx)(k, {
                title: `Testing and calibration service - Quotation`,
                showSaveAndExitButton: !1,
                refTitle: `Quotation ID: ${e ?? ``}`,
                subTitle: S(g),
                showGoToDashboardButton: !0,
              }),
              (0, j.jsx)(d, {
                fluid: !0,
                id: `main`,
                role: `main`,
                className: `px-0`,
                tabIndex: -1,
                children: (0, j.jsx)(d, {
                  className: `py-5`,
                  children: (0, j.jsx)(h, {
                    className: `mb-5`,
                    children: (0, j.jsxs)(f, {
                      sm: 12,
                      md: 10,
                      lg: 8,
                      className: `mx-auto`,
                      children: [
                        (0, j.jsx)(`h1`, {
                          id: `page-title`,
                          tabIndex: -1,
                          children: `Your accepted quote has been successfully submitted`,
                        }),
                        !m &&
                          (0, j.jsxs)(`p`, {
                            children: [
                              (0, j.jsx)(`strong`, {
                                children: `Invoices must be paid within 30 days of NMI invoice date.`,
                              }),
                              ` Clients not meeting this condition may have this option withdrawn on future occasions.`,
                            ],
                          }),
                        m &&
                          (0, j.jsxs)(`p`, {
                            children: [
                              (0, j.jsx)(`strong`, {
                                children: `Prepayment required`,
                              }),
                              ` - An invoice will be forwarded following the receipt of this accepted quotation. Payment of the invoice is required and calibration may only commence once payment has been received.`,
                            ],
                          }),
                        (0, j.jsx)(`p`, {
                          children: (0, j.jsx)(`strong`, {
                            children: `An invoice will be forwarded to your organisation following the quotation acceptance`,
                          }),
                        }),
                        (0, j.jsx)(`div`, {
                          className: `d-grid d-md-block`,
                          children: (0, j.jsx)(o, {
                            'data-testid': `go-to-dashboard-button`,
                            to: `/dashboard`,
                            replace: !0,
                            className: `btn btn-primary`,
                            children: `Go to dashboard`,
                          }),
                        }),
                      ],
                    }),
                  }),
                }),
              }),
            ],
          })
        );
      }));
    try {
      ((M.displayName = `submittedSuccess`),
        (M.__docgenInfo = {
          description: `Shows the confirmation page after a quote has been accepted.`,
          displayName: `submittedSuccess`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/acceptQuote/submittedSuccess.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
export { N as n, M as t };

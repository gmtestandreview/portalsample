'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t, y as n } from './react-runtime-CRRwjgl8.js';
import { d as r, t as i } from './auth-D86Cnsxy.js';
import './media-print-Ir11H7f3.js';
import { n as a, t as o } from './ExternalLinkIcon-BH6tiCxg.js';
import { n as s, t as c } from './InTextLink-BcuacGE8.js';
import { n as l, t as u } from './GoogleAnalytics-CLW8fd84.js';
import {
  _ as d,
  a as f,
  l as p,
  o as m,
  p as h,
  u as g,
  v as _,
} from './helperFunctions-o35Al9dn.js';
import { n as v, t as y } from './silentRequest-DpZYktsX.js';
import { n as b, t as x } from './AppLogger-C-6zMpdQ.js';
import { n as S, t as C } from './ViewPdfButton-DSom7JFx.js';
var w;
function T() {
  return (T = e(() => {
    (h(),
      (w = async (e, t) => {
        let n = await p(e, t, !0);
        if (n?.fileData && n.mimeType && n.filename) return m(n.fileData);
      }));
  }))();
}
var E, D;
function O() {
  return (O = e(() => {
    (i(),
      a(),
      s(),
      h(),
      y(),
      b(),
      u(),
      T(),
      (E = t()),
      (D = (e) => {
        let {
            prefixText: t,
            suffixText: n,
            quotationData: i,
            setFileError: a,
            setIsLoading: s,
          } = e,
          { accounts: u, instance: d } = r(),
          f = async () => {
            if (i)
              try {
                (x.verbose(`viewQuoteTermsPagePdf.viewQuoteTermsPagePdf`, {
                  crmQuoteRequestId: i.crmQuoteRequestId,
                }),
                  s(!0));
                let e = await d.acquireTokenSilent(v(u[0])),
                  t = await w(e.accessToken, i);
                if (t) {
                  let e = g(i.quoteRequestStatus);
                  _(t, e);
                }
                s(!1);
              } catch (e) {
                (a(!0),
                  s(!1),
                  x.error(`Failed to download the Quotation Terms.`, e));
              }
          };
        return (0, E.jsxs)(`p`, {
          children: [
            (0, E.jsx)(`strong`, { children: `Note: ` }),
            t,
            (0, E.jsxs)(c, {
              onClick: (e) => {
                (f(), l(`Terms`, `download`));
              },
              children: [
                `Terms`,
                (0, E.jsx)(o, { className: `ms-2` }),
                (0, E.jsx)(`span`, {
                  className: `visually-hidden`,
                  children: ` Opens in a new tab`,
                }),
              ],
            }),
            n,
          ],
        });
      }));
    try {
      ((D.displayName = `ViewPdfQuoteTerms`),
        (D.__docgenInfo = {
          description: `show the Terms link and open pdf in a new tab`,
          displayName: `ViewPdfQuoteTerms`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Utilities/ViewPdfQuoteTerms.tsx`,
          methods: [],
          props: {
            prefixText: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfQuoteTerms.tsx`,
                  name: `ViewPdfQuoteTermsProps`,
                },
              ],
              description: ``,
              name: `prefixText`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfQuoteTerms.tsx`,
                name: `ViewPdfQuoteTermsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            suffixText: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfQuoteTerms.tsx`,
                  name: `ViewPdfQuoteTermsProps`,
                },
              ],
              description: ``,
              name: `suffixText`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfQuoteTerms.tsx`,
                name: `ViewPdfQuoteTermsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            quotationData: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfQuoteTerms.tsx`,
                  name: `ViewPdfQuoteTermsProps`,
                },
              ],
              description: ``,
              name: `quotationData`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfQuoteTerms.tsx`,
                name: `ViewPdfQuoteTermsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `RequestForQuoteDetails | undefined` },
            },
            setFileError: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfQuoteTerms.tsx`,
                  name: `ViewPdfQuoteTermsProps`,
                },
              ],
              description: ``,
              name: `setFileError`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfQuoteTerms.tsx`,
                name: `ViewPdfQuoteTermsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `(value: boolean) => void` },
            },
            setIsLoading: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfQuoteTerms.tsx`,
                  name: `ViewPdfQuoteTermsProps`,
                },
              ],
              description: ``,
              name: `setIsLoading`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfQuoteTerms.tsx`,
                name: `ViewPdfQuoteTermsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `(value: boolean) => void` },
            },
          },
          tags: { param: `props MailingLabelProps`, returns: `jsx` },
        }));
    } catch {}
  }))();
}
var k, A, j;
function M() {
  return (M = e(() => {
    ((k = n()),
      i(),
      h(),
      y(),
      S(),
      b(),
      T(),
      (A = t()),
      (j = (e) => {
        let { text: t, quotationData: n, setFileError: i, setIsLoading: a } = e,
          { accounts: o, instance: s } = r(),
          [c, l] = (0, k.useState)(),
          [u, m] = (0, k.useState)(!1),
          h = async () => {
            if (n)
              try {
                (a(!0),
                  i(!1),
                  x.verbose(`ViewPdfQuote.viewOfferedQuotePdf`, {
                    crmQuoteRequestId: n.crmQuoteRequestId,
                  }));
                let e = await s.acquireTokenSilent(v(o[0])),
                  t = await w(e.accessToken, n);
                (t && d(t), i(!1), a(!1));
              } catch (e) {
                (i(!0),
                  a(!1),
                  x.error(`Failed to download the Offered Quotation.`, e));
              }
          };
        return (
          (0, k.useEffect)(() => {
            (async () => {
              if (n)
                try {
                  (x.verbose(`ViewPdfQuote.getPdfFileSize`, {
                    crmQuoteRequestId: n.crmQuoteRequestId,
                  }),
                    m(!1));
                  let e = await s.acquireTokenSilent(v(o[0])),
                    t = await p(e.accessToken, n, !1);
                  if (t?.fileSizeBytes) {
                    let e = f(t.fileSizeBytes);
                    l(e);
                  }
                  (m(!0), i(!1));
                } catch (e) {
                  (m(!0),
                    i(!0),
                    x.error(
                      `Failed to retrieve the Offered Quotation file size.`,
                      e,
                    ));
                }
            })();
          }, [o, s, n, i]),
          (0, A.jsx)(C, {
            text: t,
            fileSize: c,
            isLoaded: u,
            getPdf: () => {
              h();
            },
            gaLabel: `Quote`,
          })
        );
      }));
    try {
      ((j.displayName = `ViewPdfQuote`),
        (j.__docgenInfo = {
          description: `Show the quote button and open in a new tab to view the pdf`,
          displayName: `ViewPdfQuote`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Utilities/ViewPdfQuote.tsx`,
          methods: [],
          props: {
            text: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfQuote.tsx`,
                  name: `ViewPdfQuoteProps`,
                },
              ],
              description: ``,
              name: `text`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfQuote.tsx`,
                name: `ViewPdfQuoteProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            quotationData: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfQuote.tsx`,
                  name: `ViewPdfQuoteProps`,
                },
              ],
              description: ``,
              name: `quotationData`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfQuote.tsx`,
                name: `ViewPdfQuoteProps`,
              },
              required: !0,
              tags: {},
              type: { name: `RequestForQuoteDetails | undefined` },
            },
            setFileError: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfQuote.tsx`,
                  name: `ViewPdfQuoteProps`,
                },
              ],
              description: ``,
              name: `setFileError`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfQuote.tsx`,
                name: `ViewPdfQuoteProps`,
              },
              required: !0,
              tags: {},
              type: { name: `(value: boolean) => void` },
            },
            setIsLoading: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfQuote.tsx`,
                  name: `ViewPdfQuoteProps`,
                },
              ],
              description: ``,
              name: `setIsLoading`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfQuote.tsx`,
                name: `ViewPdfQuoteProps`,
              },
              required: !0,
              tags: {},
              type: { name: `(value: boolean) => void` },
            },
          },
          tags: { param: `props ViewPdfQuoteProps`, returns: `jsx` },
        }));
    } catch {}
  }))();
}
export { O as i, M as n, D as r, j as t };

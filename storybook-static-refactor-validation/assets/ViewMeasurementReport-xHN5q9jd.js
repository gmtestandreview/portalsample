'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { G as t, c as n, ht as r, l as i } from './iframe-CffCyD2k.js';
import { g as a, y as o } from './react-runtime-CRRwjgl8.js';
import { d as s, t as c } from './auth-D86Cnsxy.js';
import { l, r as u } from './notification-Cmv39Nl4.js';
import {
  _ as d,
  a as f,
  f as p,
  o as m,
  p as h,
} from './helperFunctions-o35Al9dn.js';
import { n as g, t as _ } from './silentRequest-DpZYktsX.js';
import { n as v, t as y } from './AppLogger-C-6zMpdQ.js';
import { n as b, t as x } from './ViewPdfButton-DSom7JFx.js';
var S, C, w;
function T() {
  return (T = e(() => {
    ((S = o()),
      c(),
      h(),
      r(),
      _(),
      b(),
      l(),
      v(),
      n(),
      (C = a()),
      (w = (e) => {
        let { text: n, quotationData: r, setFileError: a, setIsLoading: o } = e,
          { accounts: c, instance: l } = s(),
          h = r?.crmQuoteRequestId,
          [_, v] = (0, S.useState)(``),
          [b, w] = (0, S.useState)(!1),
          T = async () => {
            try {
              if (
                (y.verbose(`ViewMeasurementReport.viewReportPdf`, {
                  crmQuoteRequestId: h,
                }),
                a(!1),
                u(),
                !h)
              ) {
                o(!1);
                return;
              }
              let e = new t(),
                n = await l.acquireTokenSilent(g(c[0]));
              e.setAuthToken(n.accessToken);
              let r = await e.getQuoteReportPDFByID(h, !0);
              if (r.fileData && r.mimeType && r.filename) {
                let e = m(r.fileData);
                d(e);
              }
              o(!1);
            } catch (e) {
              (p(), a(!0), o(!1), y.error(`Failed to download the Report.`, e));
            }
          };
        return (
          (0, S.useEffect)(() => {
            (async () => {
              try {
                if (
                  (y.verbose(`ViewMeasurementReport.getReportPdfFileSize`, {
                    crmQuoteRequestId: h,
                  }),
                  a(!1),
                  u(),
                  !h)
                ) {
                  (v(``), w(!0));
                  return;
                }
                w(!1);
                let e = new t(),
                  n = await l.acquireTokenSilent(g(c[0]));
                e.setAuthToken(n.accessToken);
                let r = await e.getQuoteReportPDFByID(h, !1);
                if (r.fileSizeBytes) {
                  let e = f(r.fileSizeBytes);
                  v(e);
                }
                w(!0);
              } catch (e) {
                (p(),
                  w(!0),
                  a(!0),
                  y.error(`Failed to retrieve the Report file size.`, e));
              }
            })();
          }, [c, l, h, a]),
          (0, C.jsx)(x, {
            ...i({ text: n }),
            fileSize: _,
            isLoaded: b,
            getPdf: () => {
              T();
            },
            gaLabel: `report`,
          })
        );
      }));
    try {
      ((w.displayName = `ViewMeasurementReport`),
        (w.__docgenInfo = {
          description: `Show the quote button and open in a new tab to view the pdf`,
          displayName: `ViewMeasurementReport`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Utilities/ViewMeasurementReport.tsx`,
          methods: [],
          props: {
            text: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewMeasurementReport.tsx`,
                  name: `ViewMeasurementReportProps`,
                },
              ],
              description: ``,
              name: `text`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewMeasurementReport.tsx`,
                name: `ViewMeasurementReportProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            quotationData: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewMeasurementReport.tsx`,
                  name: `ViewMeasurementReportProps`,
                },
              ],
              description: ``,
              name: `quotationData`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewMeasurementReport.tsx`,
                name: `ViewMeasurementReportProps`,
              },
              required: !0,
              tags: {},
              type: { name: `RequestForQuoteDetails | undefined` },
            },
            setFileError: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewMeasurementReport.tsx`,
                  name: `ViewMeasurementReportProps`,
                },
              ],
              description: ``,
              name: `setFileError`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewMeasurementReport.tsx`,
                name: `ViewMeasurementReportProps`,
              },
              required: !0,
              tags: {},
              type: { name: `(value: boolean) => void` },
            },
            setIsLoading: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewMeasurementReport.tsx`,
                  name: `ViewMeasurementReportProps`,
                },
              ],
              description: ``,
              name: `setIsLoading`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewMeasurementReport.tsx`,
                name: `ViewMeasurementReportProps`,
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
export { T as n, w as t };

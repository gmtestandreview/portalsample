'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { I as t, L as n, M as r } from './iframe-CffCyD2k.js';
import { c as i, g as a, t as o } from './react-runtime-CRRwjgl8.js';
import {
  A as s,
  M as c,
  N as l,
  O as u,
  c as d,
  i as f,
  j as p,
  k as m,
  m as h,
  n as g,
  p as _,
  r as v,
  s as y,
  t as b,
} from './ui-CQTUr4_P.js';
import { n as x, t as S } from './Actions-DU-UFaIi.js';
import { n as C, t as w } from './orIfEmpty-h7FM9MxE.js';
import { n as T, t as E } from './GoogleAnalytics-CLW8fd84.js';
import { O as D, p as O } from './helperFunctions-o35Al9dn.js';
import {
  a as k,
  n as A,
  o as j,
  s as M,
  t as N,
} from './RequestDetailsContent-CeaUbHlX.js';
var P, F, I;
function L() {
  return (L = e(() => {
    (w(),
      i(),
      d(),
      m(),
      f(),
      p(),
      l(),
      g(),
      h(),
      x(),
      n(),
      E(),
      O(),
      A(),
      j(),
      (P = a()),
      (F = (e, n, r, i) => {
        let a = D(n.tmasStatus),
          s = a ?? t.NotIssued,
          l = a !== void 0 && s !== t.Withdrawn;
        return (0, P.jsxs)(P.Fragment, {
          children: [
            (0, P.jsxs)(b, {
              id: `instReports-table`,
              'data-testid': `instReports-table`,
              striped: !0,
              className: `table-sm table-striped table-responsive-stack small mb-4`,
              'aria-live': `off`,
              children: [
                (0, P.jsx)(`caption`, {
                  id: `caption-org-select-list`,
                  className: `visually-hidden`,
                  children: `Measurement reports history for this instrument/artefact`,
                }),
                (0, P.jsx)(
                  `thead`,
                  {
                    className: `visually-hidden`,
                    children: (0, P.jsxs)(`tr`, {
                      className: `table-active`,
                      children: [
                        (0, P.jsx)(`th`, {
                          scope: `col`,
                          className: `col-md-2 text-nowrap`,
                          children: `Report date`,
                        }),
                        (0, P.jsx)(`th`, {
                          scope: `col`,
                          className: `col-md-2 text-nowrap`,
                          children: `Report ID`,
                        }),
                        (0, P.jsx)(`th`, {
                          scope: `col`,
                          className: `col-md-4 text-nowrap`,
                          children: `Measurement report`,
                        }),
                        (0, P.jsx)(`th`, {
                          scope: `col`,
                          className: `col-md-2 text-nowrap`,
                          children: `Measurement category`,
                        }),
                        (0, P.jsx)(`th`, {
                          scope: `col`,
                          className: `col-md-2 text-nowrap`,
                          children: (0, P.jsx)(`span`, {
                            className: `visually-hidden`,
                            children: `Actions`,
                          }),
                        }),
                      ],
                    }),
                  },
                  `instReportsHeadKeyForThead`,
                ),
                (0, P.jsx)(
                  `tbody`,
                  {
                    children: (0, P.jsxs)(`tr`, {
                      className: `border-top-0`,
                      children: [
                        (0, P.jsx)(`td`, {
                          'data-header': `Report date`,
                          className: `col-md-2 pe-0`,
                          children: k(n.tmasTcReportDate) || `N/A`,
                        }),
                        (0, P.jsx)(`td`, {
                          'data-header': `Report ID`,
                          className: `col-md-2`,
                          children: n.tmasTcReportName,
                        }),
                        (0, P.jsx)(`td`, {
                          'data-header': `Measurement report`,
                          className: `col-md-4`,
                          children: n.tmasMeasurementReportCertificateRequired,
                        }),
                        (0, P.jsx)(`td`, {
                          'data-header': `Measurement category`,
                          className: `col-md-2`,
                          children: n.tmasMeasurementCategoryName,
                        }),
                        (0, P.jsx)(`td`, {
                          'data-header': `Action`,
                          className: `col-md-2`,
                          children: (0, P.jsxs)(`div`, {
                            children: [
                              l &&
                                e !== void 0 &&
                                (0, P.jsx)(o, {
                                  to: `/report/${e}`,
                                  'aria-label': `View latest report`,
                                  className: `d-block mb-2`,
                                  children: `View report`,
                                }),
                              (0, P.jsx)(`span`, {
                                className: `visually-hidden`,
                                children: ` or `,
                              }),
                              n.tmasArtefactName !== void 0 &&
                                (0, P.jsx)(o, {
                                  to: `/instrument-reports/${encodeURIComponent(n.tmasArtefactName)}`,
                                  'aria-label': `View all reports for this instrument/artefact`,
                                  className: `d-block mb-2`,
                                  children: `View all reports`,
                                }),
                            ],
                          }),
                        }),
                      ],
                    }),
                  },
                  `instReportsTBodyKey`,
                ),
              ],
            }),
            (0, P.jsxs)(y, {
              children: [
                (0, P.jsx)(u, {}),
                (0, P.jsx)(u, {
                  md: !0,
                  className: `text-center`,
                  children:
                    l &&
                    e !== void 0 &&
                    (0, P.jsx)(c, {
                      variant: `secondary`,
                      'data-testid':
                        n.tmasTcReportName === void 0
                          ? void 0
                          : `RefId-${n.tmasTcReportName}-view-latest-ReportDto-button`,
                      className: `ms-md-auto mb-3`,
                      onClick: () => {
                        r(`/report/${e}`);
                      },
                      children: `View latest report`,
                    }),
                }),
                (0, P.jsx)(u, {
                  md: !0,
                  children: (0, P.jsx)(o, {
                    'data-testid': `request-for-quote-copy-button`,
                    to: `/request-for-quote-copy/${i}`,
                    className: `d-inline-block py-2 text-nowrap`,
                    children: `Request recalibration`,
                  }),
                }),
              ],
            }),
          ],
        });
      }),
      (I = (e) => {
        let { request: t } = e,
          {
            requestedFor: n,
            requestForQuote: i,
            sourceReferenceId: a,
            artefact: o,
          } = t,
          {
            referenceId: c,
            mappedStatus: l,
            heading: d,
            requestForQuoteId: f,
            navigate: p,
            onDelete: m,
            onShowRFQDeleteModalClick: h,
          } = M(t, o?.tmasArtefactName);
        if (c === void 0) return null;
        let g = () => {
            let e = [];
            switch (l) {
              case r.QuoteDrafted:
                e.push(
                  {
                    action: `Edit`,
                    text: `Edit request`,
                    route: `/request-for-quote/${c}`,
                    onClick: () => {
                      T(`Edit request`);
                    },
                  },
                  {
                    action: `Delete`,
                    text: `Delete request`,
                    onClick: () => {
                      (h(), T(`Delete request`));
                    },
                  },
                );
                break;
              case r.ReportIssued:
                (f !== void 0 &&
                  e.push({
                    action: `View`,
                    text: `View latest report`,
                    route: `/report/${f}`,
                    onClick: () => {
                      T(`View latest report`);
                    },
                  }),
                  e.push({
                    action: `View`,
                    text: `Request recalibration`,
                    route: `/request-for-quote-copy/${c}`,
                    onClick: () => {
                      T(`Request recalibration`);
                    },
                  }));
                break;
              case r.ReportWithdrawn:
              case r.ReportInProgress:
                e.push({
                  action: `View`,
                  text: `Request recalibration`,
                  route: `/request-for-quote-copy/${c}`,
                  onClick: () => {
                    T(`Request recalibration`);
                  },
                });
                break;
              case r.QuoteAvailable:
                e.push({
                  action: `View`,
                  text: `View/accept quotation`,
                  route: `/quotation/${c}`,
                  onClick: () => {
                    T(`View/accept quotation`);
                  },
                });
            }
            return e;
          },
          b = `card-instr-summary-${c}`,
          x = `card-instr-tab-content-${c}`;
        return (0, P.jsx)(`li`, {
          children: (0, P.jsx)(
            s,
            {
              as: `article`,
              id: `RefId-${c}`,
              className: `mb-4 p-2 shadow`,
              'aria-labelledby': b,
              children: (0, P.jsxs)(s.Body, {
                children: [
                  (0, P.jsxs)(y, {
                    children: [
                      (0, P.jsxs)(u, {
                        lg: 8,
                        children: [
                          (0, P.jsx)(`h3`, {
                            id: b,
                            className: `mb-1`,
                            children: C(d, `Draft request for Quote`),
                          }),
                          (0, P.jsx)(`p`, {
                            children: (0, P.jsx)(`span`, {
                              className: `d-block small mb-2`,
                              children: `Testing and calibration service`,
                            }),
                          }),
                        ],
                      }),
                      (0, P.jsxs)(u, {
                        lg: 3,
                        className: `py-1`,
                        children: [
                          (0, P.jsxs)(y, {
                            children: [
                              (0, P.jsx)(u, {
                                className: `fw-bold small text-nowrap`,
                                children: `Most recent`,
                              }),
                              (0, P.jsx)(u, { className: `small text-nowrap` }),
                            ],
                          }),
                          (0, P.jsxs)(y, {
                            children: [
                              (0, P.jsx)(u, {
                                className: `fw-bold small text-nowrap`,
                                children: `Report ID:`,
                              }),
                              (0, P.jsx)(u, {
                                className: `small text-nowrap`,
                                children: o?.tmasTcReportName,
                              }),
                            ],
                          }),
                          (0, P.jsxs)(y, {
                            children: [
                              (0, P.jsx)(u, {
                                className: `fw-bold small`,
                                children: `Report date:`,
                              }),
                              (0, P.jsx)(u, {
                                className: `small`,
                                children: k(o?.tmasTcReportDate),
                              }),
                            ],
                          }),
                          (0, P.jsxs)(y, {
                            children: [
                              (0, P.jsx)(u, {
                                className: `fw-bold small`,
                                children: `Requested for:`,
                              }),
                              (0, P.jsx)(u, {
                                className: `small`,
                                children: n,
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, P.jsx)(u, {
                        lg: 1,
                        className: `text-end`,
                        children: (0, P.jsx)(S, {
                          id: `actions-${c}`,
                          as: `icon`,
                          variant: `Blue`,
                          dropDownActions: g(),
                          align: `start`,
                          containerClassName: `dash-item-actions align-self-center`,
                          onItemClick: m(),
                        }),
                      }),
                    ],
                  }),
                  (0, P.jsx)(y, {
                    children: (0, P.jsx)(u, {
                      children: (0, P.jsxs)(v.Container, {
                        id: `tabs-${c}`,
                        defaultActiveKey: `reports`,
                        children: [
                          (0, P.jsxs)(_, {
                            as: `ul`,
                            variant: `underline`,
                            className: `flex-nowrap overflow-x-auto no-scrollbars`,
                            children: [
                              (0, P.jsx)(_.Item, {
                                as: `li`,
                                role: `presentation`,
                                children: (0, P.jsx)(_.Link, {
                                  eventKey: `details`,
                                  className: `px-3`,
                                  children: `Details`,
                                }),
                              }),
                              (0, P.jsx)(_.Item, {
                                as: `li`,
                                role: `presentation`,
                                children: (0, P.jsx)(_.Link, {
                                  eventKey: `reports`,
                                  className: `px-3`,
                                  children: `Reports`,
                                }),
                              }),
                            ],
                          }),
                          (0, P.jsxs)(v.Content, {
                            id: x,
                            children: [
                              (0, P.jsx)(v.Pane, {
                                eventKey: `details`,
                                children:
                                  i &&
                                  (0, P.jsx)(N, {
                                    requestForQuote: i,
                                    sourceReferenceId: a,
                                    display: `instrument`,
                                  }),
                              }),
                              (0, P.jsx)(v.Pane, {
                                eventKey: `reports`,
                                children: o && F(f, o, p, c),
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  }),
                ],
              }),
            },
            `RefId-${c}`,
          ),
        });
      }));
    try {
      ((I.displayName = `instrumentItem`),
        (I.__docgenInfo = {
          description: `Renders an instrument request item and its measurement details in the dashboard.`,
          displayName: `instrumentItem`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/RequestList/instrumentItem.tsx`,
          methods: [],
          props: {
            request: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/RequestList/instrumentItem.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `request`,
              required: !0,
              tags: {},
              type: { name: `DashboardItemDto` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { L as n, I as t };

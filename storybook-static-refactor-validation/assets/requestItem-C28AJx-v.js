'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { L as t, M as n } from './iframe-CffCyD2k.js';
import { c as r, g as i, t as a } from './react-runtime-CRRwjgl8.js';
import {
  A as o,
  M as s,
  N as c,
  O as l,
  c as u,
  i as d,
  j as f,
  k as p,
  m,
  p as h,
  r as g,
  s as _,
} from './ui-CQTUr4_P.js';
import { n as v, t as y } from './Actions-DU-UFaIi.js';
import { n as b, t as x } from './GoogleAnalytics-CLW8fd84.js';
import { o as S, s as C } from './utils-Dql9EB1N.js';
import { S as w, p as T } from './helperFunctions-o35Al9dn.js';
import { n as E, t as D } from './StatusPill-BOqJI86G.js';
import { i as O, o as k, t as A } from './quoteStatus-BsUr8rIK.js';
import {
  a as j,
  c as M,
  i as N,
  l as P,
  n as F,
  o as I,
  r as L,
  s as R,
  t as z,
} from './RequestDetailsContent-CeaUbHlX.js';
var B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (r(),
      u(),
      p(),
      d(),
      f(),
      c(),
      m(),
      v(),
      t(),
      A(),
      E(),
      P(),
      x(),
      C(),
      T(),
      F(),
      N(),
      I(),
      (B = i()),
      (V = (e, t) => (e ? `report` : t ? `quotation` : `request`)),
      (H = (e, t) =>
        (0, B.jsxs)(B.Fragment, {
          children: [
            `Note: This is linked to Ref ID:`,
            (0, B.jsx)(`br`, {}),
            (0, B.jsxs)(`strong`, { children: [t, (0, B.jsx)(`br`, {})] }),
            e.map((e) =>
              (0, B.jsxs)(
                `span`,
                { children: [`•`, ` ${e}`, (0, B.jsx)(`br`, {})] },
                e,
              ),
            ),
          ],
        })),
      (U = (e, t, n, r) => {
        let i = e.nmiContactDetails,
          a = w(t),
          o = a !== void 0 && O.includes(a) ? e.quotationId : n;
        return (0, B.jsxs)(B.Fragment, {
          children: [
            (0, B.jsxs)(_, {
              className: `mb-3`,
              children: [
                (0, B.jsxs)(l, {
                  md: 4,
                  children: [
                    (0, B.jsx)(_, {
                      children: (0, B.jsx)(l, {
                        children: (0, B.jsx)(`h4`, {
                          className: `h6 mb-0`,
                          children: `Instrument/artefact delivery`,
                        }),
                      }),
                    }),
                    (0, B.jsxs)(_, {
                      className: `mb-2`,
                      children: [
                        (0, B.jsx)(l, {
                          className: `fw-bold small`,
                          children: `Date required:`,
                        }),
                        (0, B.jsx)(L, { date: e.dateRequired }),
                      ],
                    }),
                  ],
                }),
                (0, B.jsxs)(l, {
                  md: 4,
                  children: [
                    (0, B.jsx)(_, {
                      children: (0, B.jsx)(l, {
                        children: (0, B.jsx)(`h4`, {
                          className: `h6 mb-0 visually-hidden`,
                          children: `Quotation`,
                        }),
                      }),
                    }),
                    (0, B.jsxs)(_, {
                      children: [
                        (0, B.jsx)(l, {
                          className: `fw-bold small`,
                          children: `Quotation ID:`,
                        }),
                        (0, B.jsx)(l, {
                          className: `small`,
                          children: e.quotationId,
                        }),
                      ],
                    }),
                    (0, B.jsxs)(_, {
                      children: [
                        (0, B.jsx)(l, {
                          className: `fw-bold small`,
                          children: `Offer date:`,
                        }),
                        (0, B.jsx)(L, { date: e.offerDate }),
                      ],
                    }),
                    (0, B.jsxs)(_, {
                      className: `mb-2`,
                      children: [
                        (0, B.jsx)(l, {
                          className: `fw-bold small`,
                          children: `Valid until:`,
                        }),
                        (0, B.jsx)(L, { date: e.validUntil }),
                      ],
                    }),
                  ],
                }),
                (0, B.jsx)(l, {
                  md: 4,
                  children: (0, B.jsx)(M, {
                    label: `NMI test officer`,
                    name: S(i),
                    businessPhone: i?.businessPhone,
                    mobilePhone: i?.mobilePhone,
                    email: i?.email,
                  }),
                }),
              ],
            }),
            o !== void 0 &&
              (0, B.jsx)(_, {
                children: (0, B.jsx)(l, {
                  md: !0,
                  className: `text-center`,
                  children: (0, B.jsx)(s, {
                    variant: `secondary`,
                    'data-testid': `RefId-${o}-view-quotation-button`,
                    className: `ms-md-auto`,
                    onClick: () => {
                      (b(`Request item/quotation tab`), r(`/quotation/${o}`));
                    },
                    children: `View quotation`,
                  }),
                }),
              }),
          ],
        });
      }),
      (W = (e, t, r, i, o) =>
        (0, B.jsxs)(B.Fragment, {
          children: [
            (0, B.jsxs)(_, {
              children: [
                (0, B.jsx)(l, {
                  md: 4,
                  children: (0, B.jsxs)(_, {
                    className: `mb-2`,
                    children: [
                      (0, B.jsx)(l, {
                        className: `fw-bold small`,
                        children: `Invoice number:`,
                      }),
                      (0, B.jsx)(l, {
                        className: `small`,
                        children: e.invoiceNumber,
                      }),
                    ],
                  }),
                }),
                (0, B.jsx)(l, { md: 4 }),
                (0, B.jsx)(l, { md: 4 }),
              ],
            }),
            (0, B.jsxs)(_, {
              className: `mb-3`,
              children: [
                (0, B.jsxs)(l, {
                  md: 4,
                  children: [
                    (0, B.jsx)(_, {
                      children: (0, B.jsx)(l, {
                        children: (0, B.jsx)(`h4`, {
                          className: `h6 mb-0`,
                          children: `Instrument/artefact delivery`,
                        }),
                      }),
                    }),
                    (0, B.jsxs)(_, {
                      children: [
                        (0, B.jsx)(l, {
                          className: `fw-bold small`,
                          children: `Date required:`,
                        }),
                        (0, B.jsx)(L, { date: e.dateRequired }),
                      ],
                    }),
                    (0, B.jsxs)(_, {
                      className: `mb-2`,
                      children: [
                        (0, B.jsx)(l, {
                          className: `fw-bold small`,
                          children: `Date received:`,
                        }),
                        (0, B.jsx)(L, { date: e.dateReceived }),
                      ],
                    }),
                  ],
                }),
                (0, B.jsxs)(l, {
                  md: 4,
                  children: [
                    (0, B.jsx)(_, {
                      children: (0, B.jsx)(l, {
                        children: (0, B.jsx)(`h4`, {
                          className: `h6 mb-0`,
                          children: `Measurement report`,
                        }),
                      }),
                    }),
                    (0, B.jsxs)(_, {
                      children: [
                        (0, B.jsx)(l, {
                          className: `fw-bold small`,
                          children: `Report ID:`,
                        }),
                        (0, B.jsx)(l, {
                          className: `small`,
                          children: e.reportId,
                        }),
                      ],
                    }),
                    (0, B.jsxs)(_, {
                      children: [
                        (0, B.jsx)(l, {
                          className: `fw-bold small`,
                          children: `Report date:`,
                        }),
                        (0, B.jsx)(L, { date: e.dateIssued }),
                      ],
                    }),
                    (0, B.jsxs)(_, {
                      className: `mb-2`,
                      children: [
                        (0, B.jsx)(l, {
                          className: `fw-bold small`,
                          children: `Target report date:`,
                        }),
                        (0, B.jsx)(L, { date: e.targetReportDate }),
                      ],
                    }),
                  ],
                }),
                (0, B.jsxs)(l, {
                  md: 4,
                  children: [
                    (0, B.jsx)(_, {
                      children: (0, B.jsx)(l, {
                        children: (0, B.jsx)(`h4`, {
                          className: `h6 mb-0`,
                          children: `Instrument/artefact return`,
                        }),
                      }),
                    }),
                    (0, B.jsxs)(_, {
                      children: [
                        (0, B.jsx)(l, {
                          className: `fw-bold small`,
                          children: `Return method:`,
                        }),
                        (0, B.jsx)(l, {
                          className: `small`,
                          children: e.returnMethod,
                        }),
                      ],
                    }),
                    (0, B.jsxs)(_, {
                      children: [
                        (0, B.jsx)(l, {
                          className: `fw-bold small`,
                          children: `Date dispatched:`,
                        }),
                        (0, B.jsx)(L, { date: e.dateDispatched }),
                      ],
                    }),
                    (0, B.jsxs)(_, {
                      children: [
                        (0, B.jsx)(l, {
                          className: `fw-bold small`,
                          children: `Carrier:`,
                        }),
                        (0, B.jsx)(l, {
                          className: `small`,
                          children: e.carrier,
                        }),
                      ],
                    }),
                    (0, B.jsxs)(_, {
                      className: `mb-2`,
                      children: [
                        (0, B.jsx)(l, {
                          className: `fw-bold small`,
                          children: `Consignment note:`,
                        }),
                        (0, B.jsx)(l, {
                          className: `small text-truncate`,
                          children: e.consignmentNote,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            i === n.ReportIssued &&
              (0, B.jsxs)(_, {
                children: [
                  (0, B.jsx)(l, {}),
                  (0, B.jsx)(l, {
                    md: !0,
                    className: `text-center`,
                    children:
                      t !== void 0 &&
                      (0, B.jsx)(s, {
                        variant: `secondary`,
                        'data-testid':
                          e.reportId === void 0
                            ? void 0
                            : `RefId-${e.reportId}-view-ReportDto-button`,
                        className: `ms-md-auto mb-3`,
                        onClick: () => {
                          (b(`Request item/report tab`), r(`/report/${t}`));
                        },
                        children: `View report`,
                      }),
                  }),
                  (0, B.jsx)(l, {
                    md: !0,
                    children: (0, B.jsx)(a, {
                      'data-testid': `request-for-quote-copy-button`,
                      to: `/request-for-quote-copy/${o}`,
                      className: `d-inline-block py-2 text-nowrap`,
                      children: `Request recalibration`,
                    }),
                  }),
                ],
              }),
            i === n.ReportWithdrawn &&
              (0, B.jsxs)(_, {
                children: [
                  (0, B.jsx)(l, {}),
                  (0, B.jsx)(l, { md: !0 }),
                  (0, B.jsx)(l, {
                    md: !0,
                    children: (0, B.jsx)(a, {
                      'data-testid': `request-for-quote-copy-button`,
                      to: `/request-for-quote-copy/${o}`,
                      className: `d-inline-block py-2 text-nowrap`,
                      children: `Request recalibration`,
                    }),
                  }),
                ],
              }),
          ],
        })),
      (G = (e) => {
        let { request: t } = e,
          {
            referenceId: r,
            status: i,
            requestedFor: a,
            lastUpdated: s,
            quote: c,
            report: u,
            requestForQuote: d,
            sourceReferenceId: f,
          } = t,
          {
            mappedStatus: p,
            heading: m,
            requestForQuoteId: v,
            navigate: x,
            onDelete: S,
            onShowRFQDeleteModalClick: C,
          } = R(t, c?.artefactName);
        if (r === void 0) return null;
        let w = () => {
            let e = [];
            switch (p) {
              case n.QuoteDrafted:
                e.push(
                  {
                    action: `Edit`,
                    text: `Edit request`,
                    route: `/request-for-quote/${r}/instrument-and-request`,
                    onClick: () => {
                      b(`Editrequest`);
                    },
                  },
                  {
                    action: `Delete`,
                    text: `Delete request`,
                    onClick: () => {
                      (C(), b(`Deleterequest`));
                    },
                  },
                );
                break;
              case n.ReportIssued:
                v !== void 0 &&
                  e.push({
                    action: `View`,
                    text: `View report`,
                    route: `/report/${v}`,
                    onClick: () => {
                      b(`Viewreport`);
                    },
                  });
                break;
              case n.QuoteAvailable:
                e.push({
                  action: `View`,
                  text: `View/accept quotation`,
                  route: `/quotation/${r}`,
                  onClick: () => {
                    b(`View/acceptquotation`);
                  },
                });
            }
            return (
              v !== void 0 &&
                p !== void 0 &&
                k.includes(p) &&
                e.push({
                  action: `View`,
                  text: `View quotation`,
                  route: `/quotation/${v}`,
                  onClick: () => {
                    b(`Viewquotation`);
                  },
                }),
              p !== n.QuoteDrafted &&
                e.push({
                  action: `View`,
                  text: `View request`,
                  route: `/request-for-quote/${r}/view-summary`,
                  onClick: () => {
                    b(`Viewrequest`);
                  },
                }),
              p === n.ReportIssued &&
                e.push({
                  action: `View`,
                  text: `Request recalibration`,
                  route: `/request-for-quote-copy/${r}`,
                  onClick: () => {
                    b(`Requestrecalibration`);
                  },
                }),
              p === n.ReportWithdrawn &&
                (e.push({
                  action: `View`,
                  text: `Request recalibration`,
                  route: `/request-for-quote-copy/${r}`,
                  onClick: () => {
                    b(`Requestrecalibration`);
                  },
                }),
                v !== void 0 &&
                  e.push({
                    action: `View`,
                    text: `View quotation`,
                    route: `/quotation/${v}`,
                    onClick: () => {
                      b(`Viewquotation`);
                    },
                  })),
              e
            );
          },
          T = `card-summary-${r}`,
          E = `card-tab-content-${r}`;
        return (0, B.jsx)(`li`, {
          children:
            d?.hideFromDashboard !== !0 &&
            (0, B.jsx)(
              o,
              {
                as: `article`,
                id: `RefId-${r}`,
                className: `mb-4 p-2 shadow`,
                'aria-labelledby': T,
                children: (0, B.jsxs)(o.Body, {
                  children: [
                    (0, B.jsxs)(_, {
                      children: [
                        (0, B.jsxs)(l, {
                          lg: 8,
                          children: [
                            (0, B.jsxs)(`h3`, {
                              id: T,
                              className: `mb-1`,
                              children: [
                                m ? `${m} ` : `Draft request for Quote `,
                                d?.clonedReferenceIds &&
                                  d.isClone &&
                                  (0, B.jsxs)(B.Fragment, {
                                    children: [
                                      (0, B.jsx)(`i`, {
                                        className: `icon-link text-primary ms-1 me-1`,
                                        'aria-describedby': `multiLinkTooltip-${r}`,
                                      }),
                                      (0, B.jsx)(`span`, {
                                        role: `tooltip`,
                                        id: `multiLinkTooltip-${r}`,
                                        children: H(
                                          d.clonedReferenceIds,
                                          d.isClonedFromRef,
                                        ),
                                      }),
                                    ],
                                  }),
                              ],
                            }),
                            (0, B.jsx)(`p`, {
                              children: (0, B.jsx)(`span`, {
                                className: `d-block small mb-2`,
                                children: `Testing and calibration service`,
                              }),
                            }),
                          ],
                        }),
                        (0, B.jsxs)(l, {
                          lg: 3,
                          className: `py-1`,
                          children: [
                            (0, B.jsxs)(_, {
                              children: [
                                (0, B.jsx)(l, {
                                  className: `fw-bold small text-nowrap`,
                                  children: `Ref ID:`,
                                }),
                                (0, B.jsxs)(l, {
                                  className: `small text-nowrap`,
                                  children: [
                                    r,
                                    !!f &&
                                      (0, B.jsx)(`i`, {
                                        className: `icon-info bgCircle ms-1`,
                                        'aria-label': `Info note: This request was copied from previous Ref ID ${f}`,
                                        title: `Info note: This request was copied from previous Ref ID ${f}`,
                                      }),
                                  ],
                                }),
                              ],
                            }),
                            (0, B.jsxs)(_, {
                              children: [
                                (0, B.jsx)(l, {
                                  className: `fw-bold small`,
                                  children: `Status:`,
                                }),
                                (0, B.jsx)(l, {
                                  className: `small`,
                                  children: (0, B.jsx)(D, {
                                    status: p ?? i ?? `Unknown status`,
                                  }),
                                }),
                              ],
                            }),
                            (0, B.jsxs)(_, {
                              children: [
                                (0, B.jsx)(l, {
                                  className: `fw-bold small text-nowrap`,
                                  children: `Last updated:`,
                                }),
                                (0, B.jsx)(l, {
                                  className: `small`,
                                  children: j(s),
                                }),
                              ],
                            }),
                            (0, B.jsxs)(_, {
                              children: [
                                (0, B.jsx)(l, {
                                  className: `fw-bold small`,
                                  children: `Requested for:`,
                                }),
                                (0, B.jsx)(l, {
                                  className: `small`,
                                  children: a,
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, B.jsx)(l, {
                          lg: 1,
                          className: `text-end`,
                          children: (0, B.jsx)(y, {
                            id: `actions-${r}`,
                            as: `icon`,
                            variant: `Blue`,
                            dropDownActions: w(),
                            align: `start`,
                            containerClassName: `dash-item-actions align-self-center`,
                            onItemClick: S(),
                          }),
                        }),
                      ],
                    }),
                    (0, B.jsx)(_, {
                      children: (0, B.jsx)(l, {
                        children: (0, B.jsxs)(g.Container, {
                          id: `tabs-${r}`,
                          defaultActiveKey: V(u, c),
                          children: [
                            (0, B.jsxs)(h, {
                              as: `ul`,
                              variant: `underline`,
                              className: `flex-nowrap overflow-x-auto no-scrollbars`,
                              children: [
                                (0, B.jsx)(h.Item, {
                                  as: `li`,
                                  role: `presentation`,
                                  children: (0, B.jsx)(h.Link, {
                                    eventKey: `request`,
                                    className: `px-3`,
                                    onClick: () => {
                                      b(`Requestitem/requesttab`);
                                    },
                                    children: `Request`,
                                  }),
                                }),
                                c &&
                                  (0, B.jsx)(h.Item, {
                                    as: `li`,
                                    role: `presentation`,
                                    children: (0, B.jsx)(h.Link, {
                                      eventKey: `quotation`,
                                      className: `px-3`,
                                      onClick: () => {
                                        b(`Requestitem/quotationtab`);
                                      },
                                      children: `Quotation`,
                                    }),
                                  }),
                                u &&
                                  (0, B.jsx)(h.Item, {
                                    as: `li`,
                                    role: `presentation`,
                                    children: (0, B.jsx)(h.Link, {
                                      eventKey: `report`,
                                      className: `px-3`,
                                      onClick: () => {
                                        b(`Requestitem/reporttab`);
                                      },
                                      children: `Report`,
                                    }),
                                  }),
                              ],
                            }),
                            (0, B.jsxs)(g.Content, {
                              id: E,
                              children: [
                                d &&
                                  (0, B.jsx)(g.Pane, {
                                    eventKey: `request`,
                                    children: (0, B.jsx)(z, {
                                      requestForQuote: d,
                                      sourceReferenceId: f,
                                      display: `request`,
                                    }),
                                  }),
                                c &&
                                  (0, B.jsx)(g.Pane, {
                                    eventKey: `quotation`,
                                    children: U(c, i, r, x),
                                  }),
                                u &&
                                  (0, B.jsx)(g.Pane, {
                                    eventKey: `report`,
                                    children: W(u, v, x, i, r),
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
              `RefId-${r}`,
            ),
        });
      }));
    try {
      ((G.displayName = `requestItem`),
        (G.__docgenInfo = {
          description: `Renders a dashboard request with its status, details, and available actions.`,
          displayName: `requestItem`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/RequestList/requestItem.tsx`,
          methods: [],
          props: {
            request: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/RequestList/requestItem.tsx`,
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
export { K as n, G as t };

'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { F as t, L as n } from './iframe-CffCyD2k.js';
import { g as r, y as i } from './react-runtime-CRRwjgl8.js';
import {
  A as a,
  I as o,
  L as s,
  M as c,
  N as l,
  O as u,
  c as d,
  j as f,
  k as p,
  s as m,
} from './ui-CQTUr4_P.js';
import './media-print-Ir11H7f3.js';
import { n as h, t as g } from './ExternalLinkIcon-BH6tiCxg.js';
import { n as _, t as v } from './InTextLink-BcuacGE8.js';
import { a as y, r as b, s as x } from './utils-Dql9EB1N.js';
import { n as S, t as C } from './openWindow-CV0XsIYA.js';
import { D as w, c as T, p as E } from './helperFunctions-o35Al9dn.js';
import { n as D, t as O } from './QuoteStatusPill-CeyCKsOe.js';
import { r as k, t as A } from './quoteStatus-BsUr8rIK.js';
import { n as j, t as M } from './NoDeliveryInfoPanel-CJb1EgzN.js';
import { i as N, r as P } from './NMIContactDetails-DDzAs4ye.js';
import { a as F, i as I, n as L } from './dashboardShared-BFM8Sr89.js';
var R, z, B;
function V() {
  return (V = e(() => {
    ((R = i()),
      l(),
      f(),
      p(),
      d(),
      (z = r()),
      (B = ({
        quotationIdNum: e,
        nmiTestOfficerName: t,
        nmiFacilityName: n,
        nmiFacilityAddress: r,
        showPrintOrCopy: i = !0,
      }) => {
        let o = (0, R.useRef)(null),
          [s, l] = (0, R.useState)(!1);
        return (0, z.jsx)(u, {
          md: 12,
          children: (0, z.jsx)(a, {
            className: `printable-card mb-4 p-3`,
            children: (0, z.jsx)(a.Body, {
              children: (0, z.jsxs)(m, {
                children: [
                  (0, z.jsxs)(u, {
                    id: `printable-label`,
                    ref: o,
                    md: 9,
                    xl: 10,
                    className: `order-2 order-md-0`,
                    children: [
                      (0, z.jsx)(`p`, { children: `Deliver to:` }),
                      (0, z.jsxs)(`p`, {
                        children: [`Quotation ID: `, !!e && e],
                      }),
                      (0, z.jsx)(`p`, {
                        className: `fs-4`,
                        children: (0, z.jsxs)(`strong`, {
                          children: [
                            `ATTN: `,
                            !!t && t,
                            (0, z.jsx)(`br`, {}),
                            !!n && n,
                            (0, z.jsx)(`br`, {}),
                            !!r && r,
                          ],
                        }),
                      }),
                    ],
                  }),
                  (0, z.jsx)(u, {
                    md: 3,
                    xl: 2,
                    className: `d-print-none`,
                    hidden: !i,
                    children: (0, z.jsxs)(`div`, {
                      className: `d-grid gap-2 d-flex flex-md-column justify-content-end text-nowrap -mt-4`,
                      children: [
                        (0, z.jsxs)(c, {
                          variant: `btn btn-tertiary`,
                          onClick: () => {
                            globalThis.print();
                          },
                          title: `Print shipping address label (opens in new window)`,
                          children: [
                            (0, z.jsx)(`i`, {
                              className: `icon-printer me-1`,
                              'aria-hidden': `true`,
                            }),
                            ` Print`,
                            ` `,
                            (0, z.jsx)(`span`, {
                              className: `visually-hidden`,
                              children: `shipping address label`,
                            }),
                          ],
                        }),
                        (0, z.jsxs)(c, {
                          variant: `btn btn-tertiary`,
                          onClick: () => {
                            if (!o.current) {
                              l(!1);
                              return;
                            }
                            let e = o.current.innerText;
                            navigator.clipboard
                              .writeText(e)
                              .then(() => {
                                l(!0);
                              })
                              .catch(() => {
                                l(!1);
                              });
                          },
                          title: s
                            ? `Copied to clipboard!`
                            : `Copy to clipboard`,
                          children: [
                            s
                              ? (0, z.jsxs)(z.Fragment, {
                                  children: [
                                    (0, z.jsx)(`i`, {
                                      className: `icon-tick me-1`,
                                      'aria-hidden': `true`,
                                    }),
                                    ` `,
                                    `Copied!`,
                                  ],
                                })
                              : (0, z.jsxs)(z.Fragment, {
                                  children: [
                                    (0, z.jsx)(`i`, {
                                      className: `icon-copy me-1`,
                                      'aria-hidden': `true`,
                                    }),
                                    ` Copy`,
                                  ],
                                }),
                            (0, z.jsx)(`span`, {
                              className: `visually-hidden`,
                              children: `shipping address label to clipboard`,
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            }),
          }),
        });
      }));
    try {
      ((B.displayName = `mailingLabel`),
        (B.__docgenInfo = {
          description: `Encapsulates the markup and logic to display, print, and copy the mailing label`,
          displayName: `mailingLabel`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Utilities/mailingLabel.tsx`,
          methods: [],
          props: {
            quotationIdNum: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/mailingLabel.tsx`,
                  name: `MailingLabelProps`,
                },
              ],
              description: ``,
              name: `quotationIdNum`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/mailingLabel.tsx`,
                name: `MailingLabelProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            nmiTestOfficerName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/mailingLabel.tsx`,
                  name: `MailingLabelProps`,
                },
              ],
              description: ``,
              name: `nmiTestOfficerName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/mailingLabel.tsx`,
                name: `MailingLabelProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            nmiFacilityName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/mailingLabel.tsx`,
                  name: `MailingLabelProps`,
                },
              ],
              description: ``,
              name: `nmiFacilityName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/mailingLabel.tsx`,
                name: `MailingLabelProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            nmiFacilityAddress: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/mailingLabel.tsx`,
                  name: `MailingLabelProps`,
                },
              ],
              description: ``,
              name: `nmiFacilityAddress`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/mailingLabel.tsx`,
                name: `MailingLabelProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            showPrintOrCopy: {
              defaultValue: { value: `true` },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/mailingLabel.tsx`,
                  name: `MailingLabelProps`,
                },
              ],
              description: ``,
              name: `showPrintOrCopy`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/mailingLabel.tsx`,
                name: `MailingLabelProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
          },
          tags: { param: `props MailingLabelProps`, returns: `jsx` },
        }));
    } catch {}
  }))();
}
var H, U;
function W() {
  return (W = e(() => {
    (p(),
      d(),
      (H = r()),
      (U = ({ deliveryInstructions: e }) =>
        (0, H.jsx)(u, {
          md: 12,
          children:
            e &&
            (0, H.jsxs)(`div`, {
              className: `mb-4 p-4 bg-light d-print-block`,
              children: [
                (0, H.jsx)(`h3`, {
                  className: `h5 mb-0`,
                  children: `NMI site specific receiving instructions`,
                }),
                (0, H.jsx)(m, {
                  children: (0, H.jsx)(u, {
                    children: (0, H.jsx)(`p`, {
                      className: `mb-0 text-break`,
                      children: !!e && e,
                    }),
                  }),
                }),
              ],
            }),
        })));
    try {
      ((U.displayName = `deliveryInstructions`),
        (U.__docgenInfo = {
          description: ``,
          displayName: `deliveryInstructions`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Utilities/deliveryInstructions.tsx`,
          methods: [],
          props: {
            deliveryInstructions: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/deliveryInstructions.tsx`,
                  name: `Props`,
                },
              ],
              description: ``,
              name: `deliveryInstructions`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/deliveryInstructions.tsx`,
                name: `Props`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var G, K, q;
function J() {
  return (J = e(() => {
    (p(),
      d(),
      s(),
      (G = i()),
      _(),
      x(),
      h(),
      n(),
      E(),
      A(),
      D(),
      V(),
      W(),
      j(),
      N(),
      C(),
      L(),
      (K = r()),
      (q = (e) => {
        let { quotationData: n, isSummary: r, fileError: i } = e,
          a = () => {
            n?.quoteRequestIdNum &&
              S(
                `/request-for-quote/${encodeURIComponent(n.quoteRequestIdNum)}/view-summary`,
              );
          },
          s = w(n?.quoteRequestStatus),
          c = (0, G.useMemo)(() => s !== void 0 && k.includes(s), [s]),
          l = I(),
          d = {
            quotationIdNum: n?.quotationIdNum,
            nmiTestOfficerName: n?.nmiTestOfficerName,
            nmiFacilityName: n?.nmiFacilityName,
            nmiFacilityAddress: n?.nmiFacilityAddress,
            showPrintOrCopy: !1,
          };
        return (0, K.jsxs)(K.Fragment, {
          children: [
            !r &&
              (0, K.jsxs)(K.Fragment, {
                children: [
                  (0, K.jsx)(m, {
                    className: `mb-3`,
                    children: (0, K.jsx)(u, {
                      children: (0, K.jsx)(`h2`, {
                        children: `Quotation summary`,
                      }),
                    }),
                  }),
                  (0, K.jsxs)(m, {
                    className: `mb-3`,
                    children: [
                      i && F(l),
                      s === t.QuoteAvailable &&
                        (0, K.jsx)(u, {
                          children: (0, K.jsxs)(o, {
                            variant: `info`,
                            'data-testid': `info-summary`,
                            role: `status`,
                            'aria-live': `polite`,
                            className: `d-flex mb-4`,
                            children: [
                              (0, K.jsx)(`div`, {
                                className: `d-flex justify-content-center justify-content-md-start mb-3 mb-md-0`,
                                children: (0, K.jsx)(`div`, {
                                  className: `bgCircle mb-3 me-3`,
                                  children: (0, K.jsx)(`i`, {
                                    className: `icon-info`,
                                    'aria-hidden': `true`,
                                  }),
                                }),
                              }),
                              (0, K.jsxs)(`div`, {
                                children: [
                                  (0, K.jsx)(`strong`, {
                                    children: `Important information`,
                                  }),
                                  (0, K.jsx)(`p`, {
                                    children: `The following information is based on the information you have provided to us. Please view the detailed quote and contact your NMI test officer if any of the details are not correct before proceeding.`,
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                    ],
                  }),
                ],
              }),
            (0, K.jsxs)(m, {
              className: `mb-3`,
              children: [
                (0, K.jsx)(u, {
                  xs: 6,
                  children: (0, K.jsxs)(`div`, {
                    className: `-mb-4`,
                    children: [
                      (0, K.jsx)(`div`, {
                        className: `form-label mb-0`,
                        children: `Quotation ID`,
                      }),
                      (0, K.jsx)(`p`, {
                        className: `mb-0 text-break`,
                        children: !!n?.quotationIdNum && n.quotationIdNum,
                      }),
                    ],
                  }),
                }),
                (0, K.jsx)(u, {
                  xs: 6,
                  className: `text-end`,
                  children: (0, K.jsx)(`div`, {
                    className: `-mb-4`,
                    children:
                      c &&
                      (0, K.jsxs)(K.Fragment, {
                        children: [
                          (0, K.jsx)(u, {
                            className: `small`,
                            children:
                              s !== void 0 && (0, K.jsx)(O, { status: s }),
                          }),
                          (0, K.jsx)(`p`, {
                            className: `mb-0 text-break`,
                            children:
                              !!n?.outcomeDate && y(new Date(n.outcomeDate)),
                          }),
                        ],
                      }),
                  }),
                }),
              ],
            }),
            (0, K.jsxs)(m, {
              className: `mb-3`,
              children: [
                (0, K.jsx)(u, {
                  xs: 6,
                  children: (0, K.jsxs)(`div`, {
                    className: `-mb-4`,
                    children: [
                      (0, K.jsx)(`div`, {
                        className: `form-label mb-0`,
                        children: `Quotation offer date`,
                      }),
                      (0, K.jsx)(`p`, {
                        className: `mb-0 text-break`,
                        children:
                          !!n?.quotationOfferDate &&
                          y(new Date(n.quotationOfferDate)),
                      }),
                    ],
                  }),
                }),
                (0, K.jsx)(u, {
                  xs: 6,
                  className: `text-end`,
                  children: (0, K.jsxs)(`div`, {
                    className: `-mb-4`,
                    children: [
                      (0, K.jsx)(`div`, {
                        className: `form-label mb-0`,
                        children: `Quotation valid until`,
                      }),
                      (0, K.jsx)(`p`, {
                        className: `mb-0 text-break`,
                        children:
                          !!n?.quotationValidUntil &&
                          y(new Date(n.quotationValidUntil)),
                      }),
                    ],
                  }),
                }),
              ],
            }),
            (0, K.jsxs)(m, {
              className: `mb-3`,
              children: [
                (0, K.jsx)(u, {
                  lg: 6,
                  children: (0, K.jsxs)(`div`, {
                    className: `-mb-4`,
                    children: [
                      (0, K.jsx)(`div`, {
                        className: `form-label mb-0`,
                        children: `Date instrument/artefact required at NMI`,
                      }),
                      (0, K.jsx)(`p`, {
                        className: `mb-0 text-break`,
                        children:
                          !!n?.dateInstrumentRequiredNMI &&
                          y(new Date(n.dateInstrumentRequiredNMI)),
                      }),
                    ],
                  }),
                }),
                (0, K.jsx)(u, {
                  lg: 6,
                  className: `mt-3 mt-lg-0 text-lg-end`,
                  children: (0, K.jsxs)(`div`, {
                    className: `-mb-4`,
                    children: [
                      (0, K.jsx)(`div`, {
                        className: `form-label mb-0`,
                        children: `Target date for Measurement Report`,
                      }),
                      (0, K.jsx)(`p`, {
                        className: `mb-0 text-break`,
                        children:
                          !!n?.targetDateMesurementReport &&
                          y(new Date(n.targetDateMesurementReport)),
                      }),
                    ],
                  }),
                }),
              ],
            }),
            (0, K.jsx)(m, {
              className: `mb-3`,
              children: (0, K.jsxs)(u, {
                md: 12,
                children: [
                  (0, K.jsx)(`h3`, {
                    className: `h5 mb-0`,
                    children: `Requested instrument/artefact details`,
                  }),
                  (0, K.jsx)(`p`, {
                    children: `These are the details you provided us when requesting the calibration`,
                  }),
                  (0, K.jsxs)(m, {
                    className: `mb-3`,
                    children: [
                      (0, K.jsx)(u, {
                        xs: 4,
                        md: 2,
                        children: (0, K.jsx)(`div`, {
                          className: `text-nowrap mb-0`,
                          children: `Serial number:`,
                        }),
                      }),
                      (0, K.jsx)(u, {
                        xs: 8,
                        md: 10,
                        children: (0, K.jsx)(`p`, {
                          className: `mb-0 text-break`,
                          children: !!n?.serialNumber && n.serialNumber,
                        }),
                      }),
                      (0, K.jsx)(u, {
                        xs: 4,
                        md: 2,
                        children: (0, K.jsx)(`div`, {
                          className: `mb-0`,
                          children: `Manufacturer:`,
                        }),
                      }),
                      (0, K.jsx)(u, {
                        xs: 8,
                        md: 10,
                        children: (0, K.jsx)(`p`, {
                          className: `mb-0 text-break`,
                          children: !!n?.manufacturer && n.manufacturer,
                        }),
                      }),
                      (0, K.jsx)(u, {
                        xs: 4,
                        md: 2,
                        children: (0, K.jsx)(`div`, {
                          className: `mb-0`,
                          children: `Model:`,
                        }),
                      }),
                      (0, K.jsx)(u, {
                        xs: 8,
                        md: 10,
                        children: (0, K.jsx)(`p`, {
                          className: `mb-0 text-break`,
                          children: !!n?.model && n.model,
                        }),
                      }),
                      (0, K.jsx)(u, {
                        xs: 4,
                        md: 2,
                        children: (0, K.jsx)(`div`, {
                          className: `mb-0`,
                          children: `Description:`,
                        }),
                      }),
                      (0, K.jsxs)(u, {
                        xs: 8,
                        md: 10,
                        children: [
                          (0, K.jsx)(`p`, {
                            className: `text-break`,
                            children: !!n?.description && n.description,
                          }),
                          (0, K.jsx)(`p`, {
                            className: `mb-0`,
                            children: (0, K.jsxs)(v, {
                              onClick: (e) => {
                                a();
                              },
                              children: [
                                `View request`,
                                (0, K.jsx)(g, { className: `ms-2` }),
                                (0, K.jsx)(`span`, {
                                  className: `visually-hidden`,
                                  children: ` Opens in a new tab`,
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            }),
            (0, K.jsx)(m, {
              className: `mb-3`,
              children: (0, K.jsxs)(u, {
                md: 12,
                children: [
                  (0, K.jsx)(`h3`, {
                    className: `h5 mb-0`,
                    children: `Quoted instrument/artefact details`,
                  }),
                  (0, K.jsx)(`p`, {
                    children: `The specific details of the instrument/artefact to be calibrated may have been updated by NMI in preparing this quotation. Please ensure these details are accurate, if any discrepancies are found, the NMI test officer listed below can be contacted for assistance.`,
                  }),
                  (0, K.jsx)(P, {
                    label: `Instrument/artefact to be calibrated:`,
                    value: n !== void 0 && T(n),
                  }),
                  (0, K.jsx)(P, {
                    label: `Services offered:`,
                    labelClassName: `text-nowrap mb-0`,
                    value: !!n?.servicesOffered && n.servicesOffered,
                  }),
                  (0, K.jsx)(P, {
                    label: `Measurement report offered:`,
                    value:
                      n?.measurementReportCertificateRequired &&
                      n.measurementReportCertificateRequired,
                  }),
                  (0, K.jsx)(P, {
                    label: `Special conditions:`,
                    labelClassName: `text-nowrap mb-0`,
                    value: !!n?.specialConditions && n.specialConditions,
                  }),
                ],
              }),
            }),
            n &&
              (0, K.jsx)(K.Fragment, {
                children: n.receiptandDispatchNA
                  ? (0, K.jsx)(m, {
                      children: (0, K.jsxs)(u, {
                        md: 12,
                        children: [
                          (0, K.jsx)(`h3`, {
                            className: `h5 mb-0 py-2`,
                            children: `Instrument/artefact delivery or return`,
                          }),
                          (0, K.jsx)(M, { variant: r ? `basic` : `info` }),
                        ],
                      }),
                    })
                  : (0, K.jsxs)(m, {
                      children: [
                        (0, K.jsx)(`h3`, {
                          className: `h5 mb-0 py-2`,
                          children: `On quotation acceptance, please deliver the instrument/artefact to NMI with the following label attached`,
                        }),
                        (0, K.jsx)(B, { ...d }),
                        (0, K.jsx)(U, {
                          deliveryInstructions:
                            n.nmiFacilityDeliveryInstructions,
                        }),
                      ],
                    }),
              }),
            n?.quoteRequestStatus !== void 0 &&
              s !== t.QuoteExpired &&
              (0, K.jsxs)(m, {
                className: `mb-3`,
                children: [
                  (0, K.jsx)(u, {
                    md: 12,
                    children: (0, K.jsxs)(`div`, {
                      className: `-mb-4`,
                      children: [
                        (0, K.jsx)(`h3`, {
                          className: `h5 mb-0`,
                          children: `Fee payable to National Measurement Institute (NMI)`,
                        }),
                        (0, K.jsxs)(`p`, {
                          className: `mb-0 text-break`,
                          children: [
                            `AUD `,
                            !!n.feePayableAmount && b(n.feePayableAmount),
                            ` (inc. GST)`,
                          ],
                        }),
                      ],
                    }),
                  }),
                  (0, K.jsx)(u, { md: 6 }),
                ],
              }),
          ],
        });
      }));
    try {
      ((q.displayName = `quoteDetails`),
        (q.__docgenInfo = {
          description: `Displays the quotation details and related delivery information.`,
          displayName: `quoteDetails`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/quotation/quoteDetails.tsx`,
          methods: [],
          props: {
            quotationData: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/quotation/quoteDetails.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `quotationData`,
              required: !0,
              tags: {},
              type: { name: `RequestForQuoteDetails | undefined` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/quotation/quoteDetails.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `isSummary`,
              required: !0,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            fileError: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/quotation/quoteDetails.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `fileError`,
              required: !0,
              tags: {},
              type: { name: `boolean | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { B as a, W as i, J as n, V as o, U as r, q as t };

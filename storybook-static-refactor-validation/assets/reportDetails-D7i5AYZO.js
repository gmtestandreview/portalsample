'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { I as n, L as r, O as i, c as a, k as o, s } from './ui-CQTUr4_P.js';
import { n as c, t as l } from './ExternalLinkIcon-BH6tiCxg.js';
import { n as u, t as d } from './InTextLink-BcuacGE8.js';
import { a as f, s as p } from './utils-Dql9EB1N.js';
import { n as m, t as h } from './openWindow-CV0XsIYA.js';
import { i as g, r as _ } from './NMIContactDetails-DDzAs4ye.js';
import { a as v, i as y, n as b } from './dashboardShared-BFM8Sr89.js';
var x, S;
function C() {
  return (C = e(() => {
    (o(),
      a(),
      r(),
      u(),
      c(),
      p(),
      g(),
      h(),
      b(),
      (x = t()),
      (S = (e) => {
        let { reportData: t, fileError: r } = e,
          a = () => {
            t?.quoteRequestIdNum &&
              m(
                `/request-for-quote/${encodeURIComponent(t.quoteRequestIdNum)}/view-summary`,
              );
          };
        return (0, x.jsxs)(x.Fragment, {
          children: [
            (0, x.jsxs)(x.Fragment, {
              children: [
                (0, x.jsx)(s, {
                  className: `mb-3`,
                  children: (0, x.jsx)(i, {
                    children: (0, x.jsx)(`h2`, {
                      className: `h2 my-3`,
                      children: `Measurement report`,
                    }),
                  }),
                }),
                (0, x.jsxs)(s, {
                  className: `mb-3`,
                  children: [
                    r &&
                      (() => {
                        let e = y();
                        return v(e);
                      })(),
                    (0, x.jsx)(i, {
                      children: (0, x.jsxs)(n, {
                        variant: `info`,
                        'data-testid': `info-summary`,
                        role: `status`,
                        'aria-live': `polite`,
                        className: `d-flex mb-4`,
                        children: [
                          (0, x.jsx)(`div`, {
                            className: `d-flex justify-content-center justify-content-md-start mb-3 mb-md-0`,
                            children: (0, x.jsx)(`div`, {
                              className: `bgCircle mb-3 me-3`,
                              children: (0, x.jsx)(`i`, {
                                className: `icon-info`,
                                'aria-hidden': `true`,
                              }),
                            }),
                          }),
                          (0, x.jsxs)(`div`, {
                            children: [
                              (0, x.jsx)(`strong`, {
                                children: `Important information`,
                              }),
                              (0, x.jsx)(`p`, {
                                children: `The following report is regarding the instrument/artefact that was received by the National Measurement Institute for examination.`,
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
            (0, x.jsx)(s, {
              className: `mb-3`,
              children: (0, x.jsxs)(i, {
                md: 6,
                children: [
                  (0, x.jsx)(`div`, {
                    className: `form-label mb-0`,
                    children: `Report ID`,
                  }),
                  (0, x.jsx)(`p`, {
                    className: `mb-0 text-break`,
                    children: !!t?.report?.reportId && t.report.reportId,
                  }),
                ],
              }),
            }),
            (0, x.jsxs)(s, {
              className: `mb-3`,
              children: [
                (0, x.jsxs)(i, {
                  xs: 6,
                  children: [
                    (0, x.jsx)(`div`, {
                      className: `form-label mb-0`,
                      children: `Report date`,
                    }),
                    (0, x.jsx)(`p`, {
                      className: `mb-0 text-break`,
                      children:
                        !!t?.report?.dateIssued &&
                        f(new Date(t.report.dateIssued)),
                    }),
                  ],
                }),
                (0, x.jsx)(i, {
                  xs: 6,
                  className: `text-end`,
                  children:
                    !!t?.report?.invoiceNumber &&
                    (0, x.jsxs)(x.Fragment, {
                      children: [
                        (0, x.jsx)(`div`, {
                          className: `form-label mb-0`,
                          children: `Invoice number`,
                        }),
                        (0, x.jsx)(`p`, {
                          className: `mb-0 text-break`,
                          children: t.report.invoiceNumber,
                        }),
                      ],
                    }),
                }),
              ],
            }),
            (0, x.jsxs)(s, {
              className: `mb-3`,
              children: [
                (0, x.jsxs)(i, {
                  md: 12,
                  lg: 6,
                  children: [
                    (0, x.jsx)(`h3`, {
                      className: `h5 mb-0`,
                      children: `Requested instrument/artefact details`,
                    }),
                    (0, x.jsx)(`p`, {
                      children: `These are the details you provided us when requesting the calibration`,
                    }),
                    (0, x.jsxs)(s, {
                      className: `mb-3`,
                      children: [
                        (0, x.jsx)(i, {
                          xs: 4,
                          lg: 3,
                          children: (0, x.jsx)(`div`, {
                            className: `text-nowrap mb-0`,
                            children: `Serial:`,
                          }),
                        }),
                        (0, x.jsx)(i, {
                          xs: 8,
                          lg: 9,
                          children: (0, x.jsx)(`p`, {
                            className: `mb-0 text-break`,
                            children: !!t?.serialNumber && t.serialNumber,
                          }),
                        }),
                        (0, x.jsx)(i, {
                          xs: 4,
                          lg: 3,
                          children: (0, x.jsx)(`div`, {
                            className: `mb-0`,
                            children: `Manufacturer:`,
                          }),
                        }),
                        (0, x.jsx)(i, {
                          xs: 8,
                          lg: 9,
                          children: (0, x.jsx)(`p`, {
                            className: `mb-0 text-break`,
                            children: !!t?.manufacturer && t.manufacturer,
                          }),
                        }),
                        (0, x.jsx)(i, {
                          xs: 4,
                          lg: 3,
                          children: (0, x.jsx)(`div`, {
                            className: `mb-0`,
                            children: `Model:`,
                          }),
                        }),
                        (0, x.jsx)(i, {
                          xs: 8,
                          lg: 9,
                          children: (0, x.jsx)(`p`, {
                            className: `mb-0 text-break`,
                            children: !!t?.model && t.model,
                          }),
                        }),
                        (0, x.jsx)(i, { xs: 4, lg: 3 }),
                        (0, x.jsx)(i, {
                          xs: 8,
                          lg: 9,
                          children: (0, x.jsx)(`p`, {
                            className: `mb-0`,
                            children: (0, x.jsxs)(d, {
                              onClick: (e) => {
                                a();
                              },
                              children: [
                                `View request`,
                                (0, x.jsx)(l, { className: `ms-2` }),
                                (0, x.jsx)(`span`, {
                                  className: `visually-hidden`,
                                  children: ` Opens in a new tab`,
                                }),
                              ],
                            }),
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, x.jsx)(i, { md: 12, lg: 6 }),
              ],
            }),
            (0, x.jsx)(s, {
              className: `mb-3`,
              children: (0, x.jsxs)(i, {
                md: 12,
                children: [
                  (0, x.jsx)(`h3`, {
                    className: `h5 mb-0`,
                    children: `Report instrument/artefact details`,
                  }),
                  (0, x.jsx)(`p`, {
                    children: `The instrument/artefact for this report may have been updated by NMI for the calibration service provided. Please ensure these details are accurate, if any discrepancies are found, the NMI test officer listed below can be contacted for assistance.`,
                  }),
                  (0, x.jsx)(_, {
                    label: `Instrument/artefact examined:`,
                    value:
                      !!t?.instrumentArtefactToBeCalibrated &&
                      t.instrumentArtefactToBeCalibrated,
                  }),
                  (0, x.jsx)(_, {
                    label: `Services offered:`,
                    labelClassName: `text-nowrap mb-0`,
                    value: !!t?.servicesOffered && t.servicesOffered,
                  }),
                  (0, x.jsx)(_, {
                    label: `Measurement report offered:`,
                    labelClassName: `text-nowrap mb-0`,
                    value:
                      t?.measurementReportCertificateRequired &&
                      t.measurementReportCertificateRequired,
                  }),
                  (0, x.jsx)(_, {
                    label: `Special conditions:`,
                    labelClassName: `text-nowrap mb-0`,
                    rowClassName: `mb-3`,
                    value: !!t?.specialConditions && t.specialConditions,
                  }),
                ],
              }),
            }),
            (0, x.jsxs)(s, {
              className: `mb-3`,
              children: [
                (0, x.jsx)(i, {
                  md: 12,
                  children: (0, x.jsx)(`h3`, {
                    className: `h5 mb-0`,
                    children: `Instrument/artefact return`,
                  }),
                }),
                (0, x.jsxs)(i, {
                  md: 12,
                  lg: 6,
                  children: [
                    (0, x.jsxs)(s, {
                      className: `mb-3`,
                      children: [
                        (0, x.jsx)(i, {
                          xs: 5,
                          lg: 4,
                          children: (0, x.jsx)(`div`, {
                            className: `text-nowrap mb-0`,
                            children: `Date dispatched:`,
                          }),
                        }),
                        (0, x.jsx)(i, {
                          xs: 7,
                          lg: 8,
                          children: (0, x.jsx)(`p`, {
                            className: `mb-0 text-break`,
                            children:
                              !!t?.report?.dateDispatched &&
                              f(new Date(t.report.dateDispatched)),
                          }),
                        }),
                      ],
                    }),
                    (0, x.jsxs)(s, {
                      className: `mb-3`,
                      children: [
                        (0, x.jsx)(i, {
                          xs: 5,
                          lg: 4,
                          children: (0, x.jsx)(`div`, {
                            className: `text-nowrap mb-0`,
                            children: `Return contact:`,
                          }),
                        }),
                        (0, x.jsxs)(i, {
                          xs: 7,
                          lg: 8,
                          children: [
                            (0, x.jsx)(`p`, {
                              className: `mb-0 text-break`,
                              children:
                                !!t?.returnContactName && t.returnContactName,
                            }),
                            !!t?.returnContactEmail &&
                              (0, x.jsx)(`p`, {
                                className: `mb-0 text-break`,
                                children: (0, x.jsx)(`a`, {
                                  href: `mailto:${t.returnContactEmail}`,
                                  children: t.returnContactEmail,
                                }),
                              }),
                          ],
                        }),
                      ],
                    }),
                    (0, x.jsxs)(s, {
                      className: `mb-3`,
                      children: [
                        (0, x.jsx)(i, {
                          xs: 5,
                          lg: 4,
                          children: (0, x.jsx)(`div`, {
                            className: `text-nowrap mb-0`,
                            children: `Return organisation:`,
                          }),
                        }),
                        (0, x.jsx)(i, {
                          xs: 7,
                          lg: 8,
                          children: (0, x.jsx)(`p`, {
                            className: `mb-0 text-break`,
                            children:
                              !!t?.returnOrganisationName &&
                              t.returnOrganisationName,
                          }),
                        }),
                      ],
                    }),
                    (0, x.jsxs)(s, {
                      className: `mb-3`,
                      children: [
                        (!!t?.returnAddressLine1 ||
                          !!t?.returnAddressLine2 ||
                          !!t?.returnAddressLine3) &&
                          (0, x.jsxs)(x.Fragment, {
                            children: [
                              (0, x.jsx)(i, {
                                xs: 5,
                                lg: 4,
                                children: (0, x.jsx)(`div`, {
                                  className: `text-nowrap mb-0`,
                                  children: `Return address:`,
                                }),
                              }),
                              (0, x.jsx)(i, {
                                xs: 7,
                                lg: 8,
                                children: (0, x.jsxs)(`p`, {
                                  className: `mb-0 text-break`,
                                  children: [
                                    !!t.returnAddressLine1 &&
                                      (0, x.jsxs)(x.Fragment, {
                                        children: [
                                          t.returnAddressLine1,
                                          (0, x.jsx)(`br`, {}),
                                        ],
                                      }),
                                    !!t.returnAddressLine2 &&
                                      (0, x.jsxs)(x.Fragment, {
                                        children: [
                                          t.returnAddressLine2,
                                          (0, x.jsx)(`br`, {}),
                                        ],
                                      }),
                                    !!t.returnAddressLine3 &&
                                      (0, x.jsxs)(x.Fragment, {
                                        children: [
                                          t.returnAddressLine3,
                                          (0, x.jsx)(`br`, {}),
                                        ],
                                      }),
                                    !!t.returnAddressSuburb &&
                                      `${t.returnAddressSuburb} `,
                                    !!t.returnAddressState &&
                                      `${t.returnAddressState} `,
                                    !!t.returnAddressPostcode &&
                                      t.returnAddressPostcode,
                                  ],
                                }),
                              }),
                            ],
                          }),
                        (0, x.jsx)(i, {
                          xs: 5,
                          lg: 4,
                          children: (0, x.jsx)(`div`, {
                            className: `text-nowrap mb-0`,
                            children: `Return method:`,
                          }),
                        }),
                        (0, x.jsx)(i, {
                          xs: 7,
                          lg: 8,
                          children: (0, x.jsx)(`p`, {
                            className: `mb-0 text-break`,
                            children: !!t?.returnMethod && t.returnMethod,
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, x.jsx)(i, {
                  md: 12,
                  lg: 6,
                  children:
                    (!!t?.carrierName || !!t?.carrierShipRef) &&
                    (0, x.jsxs)(s, {
                      className: `mb-3`,
                      children: [
                        (0, x.jsx)(i, {
                          xs: 4,
                          lg: 3,
                          children: (0, x.jsx)(`div`, {
                            className: `text-nowrap mb-0`,
                            children: `Carrier:`,
                          }),
                        }),
                        (0, x.jsx)(i, {
                          xs: 8,
                          lg: 9,
                          children: (0, x.jsx)(`p`, {
                            className: `mb-0 text-break`,
                            children: !!t.carrierName && t.carrierName,
                          }),
                        }),
                        (0, x.jsx)(i, {
                          xs: 12,
                          md: 12,
                          children: (0, x.jsx)(`div`, {
                            className: `mb-0`,
                            children: `Carrier account number / pre-paid shipment reference:`,
                          }),
                        }),
                        (0, x.jsx)(i, { xs: 4, lg: 3 }),
                        (0, x.jsx)(i, {
                          xs: 8,
                          lg: 9,
                          children: (0, x.jsx)(`p`, {
                            className: `mb-0 text-break`,
                            children: !!t.carrierShipRef && t.carrierShipRef,
                          }),
                        }),
                        (0, x.jsx)(i, {
                          xs: 4,
                          lg: 3,
                          children: (0, x.jsx)(`div`, {
                            className: `text-nowrap mb-0`,
                            children: `Carrier contact:`,
                          }),
                        }),
                        (0, x.jsxs)(i, {
                          xs: 8,
                          lg: 9,
                          children: [
                            (0, x.jsx)(`p`, {
                              className: `mb-0 text-break`,
                              children:
                                !!t.carrierContactName && t.carrierContactName,
                            }),
                            !!t.carrierContactPhone &&
                              (0, x.jsx)(`p`, {
                                className: `mb-0 text-break`,
                                children: (0, x.jsx)(`a`, {
                                  href: `tel:${t.carrierContactPhone}`,
                                  children: t.carrierContactPhone,
                                }),
                              }),
                          ],
                        }),
                        !!t.report?.consignmentNote &&
                          (0, x.jsxs)(x.Fragment, {
                            children: [
                              (0, x.jsx)(i, {
                                xs: 4,
                                lg: 3,
                                children: (0, x.jsx)(`div`, {
                                  className: `mb-0`,
                                  children: `Consignment note:`,
                                }),
                              }),
                              (0, x.jsx)(i, {
                                xs: 8,
                                lg: 9,
                                children: (0, x.jsx)(`p`, {
                                  className: `mb-0 text-break`,
                                  children: t.report.consignmentNote,
                                }),
                              }),
                            ],
                          }),
                      ],
                    }),
                }),
              ],
            }),
          ],
        });
      }));
    try {
      ((S.displayName = `reportDetails`),
        (S.__docgenInfo = {
          description: `Displays the details and actions for a measurement report.`,
          displayName: `reportDetails`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/measurementReport/reportDetails.tsx`,
          methods: [],
          props: {
            reportData: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/measurementReport/reportDetails.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `reportData`,
              required: !0,
              tags: {},
              type: { name: `RequestForQuoteDetails | undefined` },
            },
            fileError: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/measurementReport/reportDetails.tsx`,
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
export { C as n, S as t };

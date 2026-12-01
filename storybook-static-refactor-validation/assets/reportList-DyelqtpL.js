'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { I as t, L as n } from './iframe-CffCyD2k.js';
import { c as r, g as i, t as a } from './react-runtime-CRRwjgl8.js';
import {
  I as o,
  L as s,
  O as c,
  c as l,
  k as u,
  n as d,
  s as f,
  t as p,
} from './ui-CQTUr4_P.js';
import { n as m, t as h } from './Pagination-CNFcuQzO.js';
import { n as g, t as _ } from './StatusPill-BOqJI86G.js';
var v, y, b;
function x() {
  return (x = e(() => {
    (u(),
      l(),
      s(),
      d(),
      r(),
      m(),
      g(),
      n(),
      (v = i()),
      (y = (e) =>
        e
          ? new Date(e).toLocaleDateString(`en-AU`, {
              day: `2-digit`,
              month: `short`,
              year: `numeric`,
            })
          : ``),
      (b = (e) => {
        let { pagedListArtefactData: n, setCurrentPage: r } = e;
        return (0, v.jsxs)(v.Fragment, {
          children: [
            (0, v.jsx)(f, {
              className: `mb-3`,
              children: (0, v.jsx)(c, {
                children: (0, v.jsx)(`h2`, {
                  className: `h2 my-3`,
                  children: `Measurement reports`,
                }),
              }),
            }),
            (0, v.jsx)(f, {
              className: `mb-3`,
              children: (0, v.jsx)(c, {
                children: (0, v.jsxs)(o, {
                  variant: `info`,
                  'data-testid': `info-summary`,
                  role: `status`,
                  'aria-live': `polite`,
                  className: `d-flex mb-4`,
                  children: [
                    (0, v.jsx)(`div`, {
                      className: `d-flex justify-content-center justify-content-md-start mb-3 mb-md-0`,
                      children: (0, v.jsx)(`div`, {
                        className: `bgCircle mb-3 me-3`,
                        children: (0, v.jsx)(`i`, {
                          className: `icon-info`,
                          'aria-hidden': `true`,
                        }),
                      }),
                    }),
                    (0, v.jsxs)(`div`, {
                      children: [
                        (0, v.jsx)(`strong`, {
                          children: `Important information`,
                        }),
                        (0, v.jsx)(`p`, {
                          children: `The following reports are regarding the instrument/artefact that was received by the National Measurement Institute for examination.`,
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
            (0, v.jsx)(f, {
              className: `mb-3`,
              children: (0, v.jsxs)(c, {
                md: 12,
                children: [
                  (0, v.jsx)(`h3`, {
                    className: `h5`,
                    children: `Measurement reports`,
                  }),
                  (0, v.jsxs)(p, {
                    id: `instReports-table`,
                    'data-testid': `instReports-table`,
                    striped: !0,
                    className: `table-sm table-hover table-striped table-responsive-stack small mb-4`,
                    'aria-live': `off`,
                    children: [
                      (0, v.jsx)(`caption`, {
                        id: `caption-org-select-list`,
                        className: `visually-hidden`,
                        children: `Measurement reports history for this instrument/artefact`,
                      }),
                      (0, v.jsx)(
                        `thead`,
                        {
                          children: (0, v.jsxs)(`tr`, {
                            className: `table-active`,
                            children: [
                              (0, v.jsx)(`th`, {
                                scope: `col`,
                                className: `col-md-2 text-nowrap`,
                                children: `Report ID`,
                              }),
                              (0, v.jsx)(`th`, {
                                scope: `col`,
                                className: `col-md-2 text-nowrap`,
                                children: `Report date`,
                              }),
                              (0, v.jsx)(`th`, {
                                scope: `col`,
                                className: `col-md-4 text-nowrap`,
                                children: `Measurement report`,
                              }),
                              (0, v.jsx)(`th`, {
                                scope: `col`,
                                className: `col-md-2 text-nowrap`,
                                children: `Measurement category`,
                              }),
                              (0, v.jsx)(`th`, {
                                scope: `col`,
                                className: `col-md-2 text-nowrap`,
                                children: `Report status`,
                              }),
                              (0, v.jsx)(`th`, {
                                scope: `col`,
                                className: `col-md-2 text-nowrap`,
                                children: (0, v.jsx)(`span`, {
                                  className: `visually-hidden`,
                                  children: `Actions`,
                                }),
                              }),
                            ],
                          }),
                        },
                        `instReportsHeadKeyForThead`,
                      ),
                      (0, v.jsx)(
                        `tbody`,
                        {
                          children: n.items?.map((e) =>
                            (0, v.jsxs)(
                              `tr`,
                              {
                                children: [
                                  (0, v.jsx)(`td`, {
                                    'data-header': `Report ID`,
                                    className: `col-md-2`,
                                    children: e.tmasTcReportName,
                                  }),
                                  (0, v.jsx)(`td`, {
                                    'data-header': `Report date`,
                                    className: `col-md-2 pe-0`,
                                    children: y(e.tmasTcReportDate) || `N/A`,
                                  }),
                                  (0, v.jsx)(`td`, {
                                    'data-header': `Measurement report`,
                                    className: `col-md-4`,
                                    children:
                                      e.tmasMeasurementReportCertificateRequired,
                                  }),
                                  (0, v.jsx)(`td`, {
                                    'data-header': `Measurement category`,
                                    className: `col-md-2`,
                                    children: e.tmasMeasurementCategoryName,
                                  }),
                                  (0, v.jsx)(`td`, {
                                    'data-header': `ReportStatus`,
                                    className: `col-md-2`,
                                    children:
                                      e.tmasStatus !== void 0 &&
                                      (0, v.jsx)(_, { status: e.tmasStatus }),
                                  }),
                                  (0, v.jsx)(`td`, {
                                    'data-header': `Action`,
                                    className: `col-md-2`,
                                    children: (0, v.jsxs)(`div`, {
                                      children: [
                                        e.tmasStatus !== t.Withdrawn &&
                                          (0, v.jsx)(a, {
                                            to: `/report/${e.tmasTcQuoteName ?? ``}`,
                                            className: `d-block mb-2`,
                                            children: `View report`,
                                          }),
                                        (0, v.jsx)(`span`, {
                                          className: `visually-hidden`,
                                          children: ` or `,
                                        }),
                                        (0, v.jsx)(a, {
                                          to: `/request-for-quote-copy/${e.tmasPortalRequestId ?? ``}`,
                                          'aria-label': `Request recalibration for this instrument/artefact`,
                                          className: `d-block mb-2 text-nowrap`,
                                          children: `Request recalibration`,
                                        }),
                                      ],
                                    }),
                                  }),
                                ],
                              },
                              e.tmasTcReportName,
                            ),
                          ),
                        },
                        `instReportsTBodyKey`,
                      ),
                    ],
                  }),
                  n.currentPage !== void 0 &&
                    n.totalPages !== void 0 &&
                    (0, v.jsx)(h, {
                      currentPage: n.currentPage,
                      totalPages: n.totalPages,
                      onPageChange: (e) => {
                        r(e);
                      },
                      containerClassName: `d-flex justify-content-center`,
                    }),
                ],
              }),
            }),
          ],
        });
      }));
    try {
      ((b.displayName = `reportList`),
        (b.__docgenInfo = {
          description: `Lists measurement reports with status and pagination controls.`,
          displayName: `reportList`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/measurementReport/reportList.tsx`,
          methods: [],
          props: {
            pagedListArtefactData: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/measurementReport/reportList.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `pagedListArtefactData`,
              required: !0,
              tags: {},
              type: { name: `PagedListOfInstrumentArtefactDto` },
            },
            setCurrentPage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/measurementReport/reportList.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `setCurrentPage`,
              required: !0,
              tags: {},
              type: { name: `(page: number) => void` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { x as n, b as t };

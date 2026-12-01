'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { f as t, p as n } from './iframe-CffCyD2k.js';
import { c as r, f as i, g as a } from './react-runtime-CRRwjgl8.js';
import { O as o, c as s, k as c, s as l } from './ui-CQTUr4_P.js';
import { o as u, s as d } from './utils-Dql9EB1N.js';
import { S as f, p } from './helperFunctions-o35Al9dn.js';
import { a as m, t as h } from './quoteStatus-BsUr8rIK.js';
var g, _;
function v() {
  return (v = e(() => {
    (c(),
      s(),
      (g = a()),
      (_ = (e) => {
        let {
          label: t,
          name: n,
          businessPhone: r,
          mobilePhone: i,
          email: a,
        } = e;
        return (0, g.jsxs)(g.Fragment, {
          children: [
            (0, g.jsx)(l, {
              children: (0, g.jsx)(`h4`, { className: `h6 mb-0`, children: t }),
            }),
            (0, g.jsxs)(l, {
              children: [
                (0, g.jsx)(o, {
                  className: `fw-bold small`,
                  children: `Name:`,
                }),
                (0, g.jsx)(o, { className: `small`, children: n }),
              ],
            }),
            (0, g.jsxs)(l, {
              children: [
                (0, g.jsx)(o, {
                  className: `fw-bold small`,
                  children: `Business phone:`,
                }),
                (0, g.jsx)(o, { className: `small`, children: r }),
              ],
            }),
            (0, g.jsxs)(l, {
              children: [
                (0, g.jsx)(o, {
                  className: `fw-bold small`,
                  children: `Mobile phone:`,
                }),
                (0, g.jsx)(o, { className: `small`, children: i }),
              ],
            }),
            (0, g.jsxs)(l, {
              children: [
                (0, g.jsx)(o, {
                  className: `fw-bold small`,
                  children: `Email:`,
                }),
                (0, g.jsx)(o, { className: `small text-break`, children: a }),
              ],
            }),
          ],
        });
      }));
    try {
      ((_.displayName = `contactDetails`),
        (_.__docgenInfo = {
          description: ``,
          displayName: `contactDetails`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Utilities/contactDetails.tsx`,
          methods: [],
          props: {
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/contactDetails.tsx`,
                  name: `ContactDetailsProps`,
                },
              ],
              description: ``,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/contactDetails.tsx`,
                name: `ContactDetailsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/contactDetails.tsx`,
                  name: `ContactDetailsProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/contactDetails.tsx`,
                name: `ContactDetailsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            businessPhone: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/contactDetails.tsx`,
                  name: `ContactDetailsProps`,
                },
              ],
              description: ``,
              name: `businessPhone`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/contactDetails.tsx`,
                name: `ContactDetailsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            mobilePhone: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/contactDetails.tsx`,
                  name: `ContactDetailsProps`,
                },
              ],
              description: ``,
              name: `mobilePhone`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/contactDetails.tsx`,
                name: `ContactDetailsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            email: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/contactDetails.tsx`,
                  name: `ContactDetailsProps`,
                },
              ],
              description: ``,
              name: `email`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/contactDetails.tsx`,
                name: `ContactDetailsProps`,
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
var y, b, x, S;
function C() {
  return (C = e(() => {
    (r(),
      p(),
      h(),
      t(),
      (y = (e) =>
        e
          ? new Date(e).toLocaleDateString(`en-AU`, {
              day: `2-digit`,
              month: `short`,
              year: `numeric`,
            })
          : ``),
      (b = (e, t, n) => {
        let r = e !== void 0 && m.includes(e),
          i = t?.manufacturer
            ? `${t.manufacturer} ${t.model ?? ``}`
            : `Draft Request For Quote`;
        return r ? n : i;
      }),
      (x = (e) => {
        let t = n(),
          r = i(),
          a = () => {
            e !== void 0 && t?.setShowRFQDeleteModal(!0, e);
          };
        return {
          navigate: r,
          onDelete: () => (e) => {
            (e.preventDefault(), a());
          },
          onShowRFQDeleteModalClick: a,
        };
      }),
      (S = (e, t) => {
        let { referenceId: n, status: r, requestForQuote: i, quote: a } = e,
          o = f(r);
        return {
          referenceId: n,
          mappedStatus: o,
          heading: b(o, i, t),
          requestForQuoteId: a?.quotationId,
          ...x(n),
        };
      }));
  }))();
}
var w, T;
function E() {
  return (E = e(() => {
    (c(),
      C(),
      (w = a()),
      (T = (e) => {
        let { date: t } = e;
        return (0, w.jsx)(o, { className: `small`, children: y(t) });
      }));
    try {
      ((T.displayName = `DateColumn`),
        (T.__docgenInfo = {
          description: ``,
          displayName: `DateColumn`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/RequestList/DateColumn.tsx`,
          methods: [],
          props: {
            date: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/RequestList/DateColumn.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `date`,
              required: !0,
              tags: {},
              type: { name: `string | Date | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var D, O;
function k() {
  return (k = e(() => {
    (c(),
      s(),
      d(),
      v(),
      E(),
      (D = a()),
      (O = ({ requestForQuote: e, sourceReferenceId: t, display: n }) => {
        let {
            serialNumber: r,
            manufacturer: i,
            model: a,
            description: s,
            measurementCategory: c,
            artefactType: d,
            requestSubmitted: f,
            contactDetails: p,
          } = e,
          m = n === `request` ? `small text-break` : `small`;
        return (0, D.jsxs)(l, {
          children: [
            (0, D.jsxs)(o, {
              lg: 4,
              md: 6,
              children: [
                (0, D.jsx)(l, {
                  children: (0, D.jsx)(o, {
                    children: (0, D.jsx)(`h4`, {
                      className: `h6 mb-0`,
                      children: `Instrument/artefact`,
                    }),
                  }),
                }),
                !!r &&
                  (0, D.jsxs)(l, {
                    children: [
                      (0, D.jsx)(o, {
                        className: `fw-bold small`,
                        children: `Serial:`,
                      }),
                      (0, D.jsx)(o, { className: m, children: r }),
                    ],
                  }),
                (0, D.jsxs)(l, {
                  children: [
                    (0, D.jsx)(o, {
                      className: `fw-bold small`,
                      children: `Manufacturer:`,
                    }),
                    (0, D.jsx)(o, { className: m, children: i }),
                  ],
                }),
                (0, D.jsxs)(l, {
                  children: [
                    (0, D.jsx)(o, {
                      className: `fw-bold small`,
                      children: `Model:`,
                    }),
                    (0, D.jsx)(o, { className: m, children: a }),
                  ],
                }),
                !!s &&
                  (0, D.jsxs)(l, {
                    children: [
                      (0, D.jsx)(o, {
                        className: `fw-bold small`,
                        children: `Description:`,
                      }),
                      (0, D.jsx)(o, {
                        className:
                          n === `request`
                            ? `small text-break text-truncate text-truncate-2`
                            : `small`,
                        children: s,
                      }),
                    ],
                  }),
              ],
            }),
            (0, D.jsxs)(o, {
              lg: 4,
              md: 6,
              children: [
                (0, D.jsx)(l, {
                  children: (0, D.jsx)(o, {
                    children: (0, D.jsxs)(`h4`, {
                      className: `h6 mb-0`,
                      children: [
                        (0, D.jsx)(`span`, {
                          className: `visually-hidden`,
                          children: `Measurement type`,
                        }),
                        (0, D.jsx)(`br`, {}),
                      ],
                    }),
                  }),
                }),
                (0, D.jsxs)(l, {
                  children: [
                    (0, D.jsx)(o, {
                      className: `fw-bold small`,
                      children: `Measurement category:`,
                    }),
                    (0, D.jsx)(o, { className: `small`, children: c }),
                  ],
                }),
                (0, D.jsxs)(l, {
                  children: [
                    (0, D.jsx)(o, {
                      className: `fw-bold small`,
                      children: `Instrument/artefact type:`,
                    }),
                    (0, D.jsx)(o, { className: `small`, children: d }),
                  ],
                }),
                !!f &&
                  (0, D.jsxs)(l, {
                    children: [
                      (0, D.jsx)(o, {
                        className: `fw-bold small`,
                        children: `Request submitted:`,
                      }),
                      (0, D.jsx)(T, { date: f }),
                    ],
                  }),
              ],
            }),
            (0, D.jsxs)(o, {
              lg: 4,
              md: 6,
              children: [
                !!t &&
                  (0, D.jsxs)(l, {
                    children: [
                      (0, D.jsxs)(o, {
                        xs: 6,
                        md: 5,
                        lg: 5,
                        className: `fw-bold small`,
                        children: [
                          (0, D.jsxs)(`span`, {
                            className: `text-nowrap`,
                            children: [
                              (0, D.jsx)(`i`, {
                                className: `icon-info bgCircle me-1`,
                                'aria-label': `Info note: This is the previous request Ref ID`,
                                title: `Info note: This is the previous request Ref ID`,
                              }),
                              n === `instrument` ? ` Previous` : `Previous`,
                            ],
                          }),
                          ` `,
                          (0, D.jsx)(`span`, {
                            className: `text-nowrap`,
                            children: `Ref ID:`,
                          }),
                        ],
                      }),
                      (0, D.jsx)(o, {
                        xs: 6,
                        md: 7,
                        lg: 7,
                        className: `small text-nowrap`,
                        children: t,
                      }),
                    ],
                  }),
                (0, D.jsx)(_, {
                  label: `Request main contact`,
                  name: u(p),
                  businessPhone: p?.businessPhone,
                  mobilePhone: p?.mobilePhone,
                  email: p?.email,
                }),
              ],
            }),
          ],
        });
      }));
    try {
      ((O.displayName = `RequestDetailsContent`),
        (O.__docgenInfo = {
          description: ``,
          displayName: `RequestDetailsContent`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/RequestList/RequestDetailsContent.tsx`,
          methods: [],
          props: {
            requestForQuote: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/RequestList/RequestDetailsContent.tsx`,
                  name: `RequestDetailsContentProps`,
                },
              ],
              description: ``,
              name: `requestForQuote`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/RequestList/RequestDetailsContent.tsx`,
                name: `RequestDetailsContentProps`,
              },
              required: !0,
              tags: {},
              type: { name: `RequestForQuoteDto` },
            },
            sourceReferenceId: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/RequestList/RequestDetailsContent.tsx`,
                  name: `RequestDetailsContentProps`,
                },
              ],
              description: ``,
              name: `sourceReferenceId`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/RequestList/RequestDetailsContent.tsx`,
                name: `RequestDetailsContentProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string | undefined` },
            },
            display: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/RequestList/RequestDetailsContent.tsx`,
                  name: `RequestDetailsContentProps`,
                },
              ],
              description: ``,
              name: `display`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/RequestList/RequestDetailsContent.tsx`,
                name: `RequestDetailsContentProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `enum`,
                raw: `RequestDetailsDisplay`,
                value: [{ value: `"request"` }, { value: `"instrument"` }],
              },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export {
  y as a,
  _ as c,
  E as i,
  v as l,
  k as n,
  C as o,
  T as r,
  S as s,
  O as t,
};

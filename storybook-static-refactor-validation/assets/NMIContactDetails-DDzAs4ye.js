'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { O as n, c as r, k as i, s as a } from './ui-CQTUr4_P.js';
var o, s;
function c() {
  return (c = e(() => {
    (i(),
      r(),
      (o = t()),
      (s = ({
        label: e,
        value: t,
        labelClassName: r = `mb-0`,
        rowClassName: i,
      }) =>
        (0, o.jsxs)(a, {
          className: i,
          children: [
            (0, o.jsx)(n, {
              xs: 12,
              md: 5,
              lg: 4,
              xl: 3,
              children: (0, o.jsx)(`div`, { className: r, children: e }),
            }),
            (0, o.jsx)(n, {
              xs: 12,
              md: 7,
              lg: 8,
              xl: 9,
              children: (0, o.jsx)(`p`, {
                className: `mb-0 text-break`,
                children: t,
              }),
            }),
          ],
        })));
    try {
      ((s.displayName = `RequestDetailRow`),
        (s.__docgenInfo = {
          description: ``,
          displayName: `RequestDetailRow`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/common/RequestDetailRow.tsx`,
          methods: [],
          props: {
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/common/RequestDetailRow.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `label`,
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            value: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/common/RequestDetailRow.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `value`,
              required: !0,
              tags: {},
              type: { name: `ReactNode` },
            },
            labelClassName: {
              defaultValue: { value: `mb-0` },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/common/RequestDetailRow.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `labelClassName`,
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            rowClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/common/RequestDetailRow.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `rowClassName`,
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
var l, u;
function d() {
  return (d = e(() => {
    (i(),
      r(),
      (l = t()),
      (u = (e) => {
        let { heading: t, quotationData: r } = e,
          i = encodeURIComponent(
            `Reviewing Quotation ID: ${r?.quotationIdNum ?? ``}`,
          );
        return (0, l.jsx)(a, {
          className: `mb-3`,
          children: (0, l.jsx)(n, {
            md: 12,
            children: (0, l.jsxs)(`div`, {
              className: `p-4 bg-light`,
              children: [
                (0, l.jsx)(`h3`, { className: `h5 mb-0`, children: t }),
                (0, l.jsxs)(a, {
                  children: [
                    (0, l.jsx)(n, {
                      xs: 4,
                      md: 2,
                      children: (0, l.jsx)(`div`, {
                        className: `-form-label text-nowrap mb-0`,
                        children: `Test officer:`,
                      }),
                    }),
                    (0, l.jsx)(n, {
                      xs: 8,
                      md: 10,
                      children: (0, l.jsx)(`p`, {
                        className: `mb-0 text-break`,
                        children: r?.nmiTestOfficerName,
                      }),
                    }),
                    (0, l.jsx)(n, {
                      xs: 4,
                      md: 2,
                      children: (0, l.jsx)(`div`, {
                        className: `-form-label mb-0`,
                        children: `Telephone:`,
                      }),
                    }),
                    (0, l.jsx)(n, {
                      xs: 8,
                      md: 10,
                      children: (0, l.jsx)(`p`, {
                        className: `mb-0 text-break`,
                        children:
                          r?.nmiTestOfficerPhone &&
                          (0, l.jsx)(`a`, {
                            href: `tel:${r.nmiTestOfficerPhone}`,
                            children: r.nmiTestOfficerPhone,
                          }),
                      }),
                    }),
                    (0, l.jsx)(n, {
                      xs: 4,
                      md: 2,
                      children: (0, l.jsx)(`div`, {
                        className: `-form-label mb-0`,
                        children: `Email:`,
                      }),
                    }),
                    (0, l.jsx)(n, {
                      xs: 8,
                      md: 10,
                      children: (0, l.jsx)(`p`, {
                        className: `mb-0 text-break`,
                        children:
                          r?.nmiTestOfficerEmail &&
                          (0, l.jsx)(`a`, {
                            href: `mailto:${r.nmiTestOfficerEmail}?subject=${i}`,
                            children: r.nmiTestOfficerEmail,
                          }),
                      }),
                    }),
                  ],
                }),
              ],
            }),
          }),
        });
      }));
    try {
      ((u.displayName = `NMIContactDetails`),
        (u.__docgenInfo = {
          description: `Shows the NMI test officer's contact details beneath a caller-supplied
heading. The heading is the only text that differs between the quotation and
measurement-report surfaces, so it is a required prop rather than a default.`,
          displayName: `NMIContactDetails`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/common/NMIContactDetails.tsx`,
          methods: [],
          props: {
            heading: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/common/NMIContactDetails.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `heading`,
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            quotationData: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/common/NMIContactDetails.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `quotationData`,
              required: !0,
              tags: {},
              type: { name: `RequestForQuoteDetails | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { c as i, d as n, s as r, u as t };

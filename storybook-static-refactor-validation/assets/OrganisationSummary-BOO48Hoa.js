'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { $ as t, ht as n } from './iframe-CffCyD2k.js';
import { g as r } from './react-runtime-CRRwjgl8.js';
import { D as i, E as a, c as o, s } from './ui-CQTUr4_P.js';
import { n as c, t as l } from './orIfEmpty-h7FM9MxE.js';
import { p as u, s as d } from './helperFunctions-o35Al9dn.js';
import { n as f, t as p } from './SummaryDisplay-DzHDAccP.js';
import { n as m, r as h } from './utils-D9AvB0Qb.js';
import { n as g, t as _ } from './ContactSummary-Ce2c20GN.js';
import {
  a as v,
  i as y,
  n as b,
  r as x,
  t as S,
} from './applicationOptions-CkG97i1h.js';
var C;
function w() {
  return (w = e(() => {
    (m(), (C = ({ hidden: e, values: t }, n) => h(n, e, t)));
  }))();
}
var T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (l(),
      o(),
      i(),
      n(),
      f(),
      b(),
      w(),
      (T = r()),
      (E = `applicationAndInstrument`),
      (D = `Not selected`),
      (O = (e) => (Array.isArray(e) ? e : e ? [e] : [])),
      (k = (e, t) =>
        O(e)
          .map((e) => t.find((t) => t.value === e)?.label)
          .filter(Boolean)
          .join(`, `) || D),
      (A = (e, t, n) => {
        if (t)
          return (e ?? []).find((e) => e.id === t && (!n || e.parentId === n))
            ?.label;
      }),
      (j = ({ label: e, id: t, value: n, multiline: r, emptyValue: i = `` }) =>
        (0, T.jsx)(p, {
          label: e,
          id: t,
          as: `p`,
          value: c(n, i),
          ...(r ? { className: `pre-wrap` } : {}),
        })),
      (M = (e) => {
        let n = e.values.applicationAndInstrument,
          r = (t) => C(e, `${E}.${t}`),
          i = n?.patternApprovalType,
          o = A(n?.instrumentCategoryLookup, n?.instrumentCategory),
          c = A(
            n?.instrumentTypeLookup,
            n?.instrumentType,
            n?.instrumentCategory,
          ),
          l = (0, T.jsx)(j, {
            label: `Summary of application`,
            id: `${E}.summary`,
            value: n?.summary,
            multiline: !0,
          });
        return (0, T.jsxs)(T.Fragment, {
          children: [
            (0, T.jsx)(s, {
              children: (0, T.jsx)(a, {
                children: (0, T.jsxs)(s, {
                  className: `mb-0`,
                  children: [
                    (0, T.jsx)(p, {
                      label: `Application type`,
                      id: `applicationType`,
                      as: `p`,
                      value: S.find((e) => e.value === i)?.label ?? D,
                    }),
                    i === t.NewCertificate &&
                      (0, T.jsx)(p, {
                        label: `Applying for`,
                        id: `newCertificateSubOptions`,
                        as: `p`,
                        className: `mb-0`,
                        value: k(n?.newSubOptions, x),
                      }),
                    i === t.Variation &&
                      (0, T.jsx)(p, {
                        label: `Applying for`,
                        id: `variationSubOptions`,
                        as: `p`,
                        className: `mb-0`,
                        value: k(n?.varSubOptions, v),
                      }),
                    i === t.OtherApproval &&
                      (0, T.jsx)(p, {
                        label: `Applying for`,
                        id: `otherApprovalSubOptions`,
                        as: `p`,
                        className: `mb-0`,
                        value: k(n?.othSubOptions, y),
                      }),
                  ],
                }),
              }),
            }),
            !r(`isApplNewHide`) &&
              (0, T.jsxs)(T.Fragment, {
                children: [
                  (0, T.jsxs)(s, {
                    children: [
                      (0, T.jsx)(`h2`, {
                        className: `h5 my-3`,
                        children: `Instrument details`,
                      }),
                      o &&
                        (0, T.jsx)(p, {
                          label: `Select the category of your instrument`,
                          id: `${E}.instrumentCategory`,
                          as: `p`,
                          value: o,
                        }),
                      c &&
                        (0, T.jsx)(p, {
                          label: `Select the type of your instrument`,
                          id: `${E}.instrumentType`,
                          as: `p`,
                          value: c,
                        }),
                    ],
                  }),
                  !r(`isApplNewInstrumentHide`) &&
                    (0, T.jsxs)(s, {
                      children: [
                        (0, T.jsx)(j, {
                          label: `Instrument make (optional)`,
                          id: `${E}.make`,
                          value: n?.make,
                        }),
                        (0, T.jsx)(j, {
                          label: `Model (optional)`,
                          id: `${E}.model`,
                          value: n?.model,
                        }),
                        l,
                      ],
                    }),
                ],
              }),
            !r(`isApplVariationHide`) &&
              (0, T.jsxs)(s, {
                children: [
                  (0, T.jsx)(`h2`, {
                    className: `h5 my-3`,
                    children: `Variation details`,
                  }),
                  (0, T.jsx)(j, {
                    label: `Certificate number`,
                    id: `${E}.certificateNumber`,
                    value: n?.certificateNumber,
                    emptyValue: `-`,
                  }),
                  l,
                ],
              }),
            !r(`isApplOtherHide`) &&
              (0, T.jsxs)(s, {
                children: [
                  (0, T.jsx)(`h2`, {
                    className: `h5 my-3`,
                    children: `Other options detail`,
                  }),
                  (0, T.jsx)(j, {
                    label: `Certificate number (optional)`,
                    id: `${E}.certificateNumber`,
                    value: n?.certificateNumber,
                    emptyValue: `-`,
                  }),
                  l,
                ],
              }),
          ],
        });
      }));
    try {
      ((M.displayName = `ApplicationSummary`),
        (M.__docgenInfo = {
          description:
            'Read-only application and instrument section. Form-free twin of\n`ApplicationAndInstrument` in summary mode.',
          displayName: `ApplicationSummary`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/ta/summary/ApplicationSummary.tsx`,
          methods: [],
          props: {
            values: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/summary/types.ts`,
                  name: `TaSummarySectionProps`,
                },
              ],
              description: ``,
              name: `values`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/summary/types.ts`,
                name: `TaSummarySectionProps`,
              },
              required: !0,
              tags: {},
              type: { name: `TaSummaryValues` },
            },
            hidden: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/summary/types.ts`,
                  name: `TaSummarySectionProps`,
                },
              ],
              description:
                "The page's hiding rules, keyed like the values (see `appDetailsProps`).",
              name: `hidden`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/summary/types.ts`,
                name: `TaSummarySectionProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `Hideable<Partial<TaSummaryValues>, Partial<TaSummaryValues>>`,
              },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (o(),
      f(),
      u(),
      g(),
      w(),
      (P = r()),
      (F = `organisationAndContact`),
      (I = `## ### ### ###`),
      (L = [
        { value: `Yes`, label: `Manufacturer` },
        { value: `No`, label: `Authorised Agent` },
      ]),
      (R = [
        { value: `Yes`, label: `Use my contact details` },
        { value: `No`, label: `A different contact person` },
      ]),
      (z = [
        { value: `Yes`, label: `Same as main/primary contact` },
        { value: `No`, label: `A different contact person` },
      ]),
      (B = ({
        legend: e,
        id: t,
        value: n,
        options: r,
        containerClassName: i,
      }) =>
        n
          ? (0, P.jsx)(p, {
              label: e,
              id: t,
              as: `span`,
              ...(i ? { containerClassName: i } : {}),
              value: r.find((e) => e.value === n)?.label ?? `No details added`,
            })
          : null),
      (V = ({ label: e, id: t, address: n }) =>
        (0, P.jsx)(p, { label: e, id: t, as: `span`, value: n ? d(n) : `-` })),
      (H = (e) => {
        let t = e.values.organisationAndContact,
          n = (t) => C(e, `${F}.${t}`);
        return (0, P.jsxs)(P.Fragment, {
          children: [
            (0, P.jsx)(s, {
              children: (0, P.jsx)(B, {
                legend: `Organisation type`,
                id: `q-isManufacturer`,
                containerClassName: `mb-1`,
                value: t?.isManufacturer,
                options: L,
              }),
            }),
            (0, P.jsxs)(s, {
              children: [
                !n(`isCurrentOrganisationHide`) &&
                  (0, P.jsxs)(P.Fragment, {
                    children: [
                      (0, P.jsx)(p, {
                        label: `Organisation name`,
                        id: `${F}.name`,
                        as: `p`,
                        value: t?.name ?? ``,
                      }),
                      (0, P.jsx)(V, {
                        label: `Business address`,
                        id: `${F}.streetAddress`,
                        address: t?.streetAddress,
                      }),
                    ],
                  }),
                !n(`isManufacturerHide`) &&
                  (0, P.jsxs)(s, {
                    className: `mb-4`,
                    children: [
                      (0, P.jsx)(p, {
                        label: `Manufacturer name`,
                        id: `${F}.authorisedAgent.manufacturerName`,
                        as: `p`,
                        value: t?.authorisedAgent?.manufacturerName ?? ``,
                      }),
                      (0, P.jsx)(p, {
                        label: `Company Identifier`,
                        id: `${F}.authorisedAgent.abn`,
                        value: t?.authorisedAgent?.abn ?? ``,
                        format: I,
                      }),
                      (0, P.jsx)(`h3`, {
                        className: `mb-2`,
                        children: `Business street address`,
                      }),
                      (0, P.jsx)(V, {
                        label: `Address`,
                        id: `${F}.authorisedAgent.streetAddress`,
                        address: t?.authorisedAgent?.streetAddress,
                      }),
                    ],
                  }),
              ],
            }),
            (0, P.jsxs)(s, {
              className: `mb-4`,
              children: [
                (0, P.jsx)(`h2`, { className: `h3 my-3`, children: `Contact` }),
                (0, P.jsx)(B, {
                  legend: `Who is the main contact person for this application?`,
                  id: `q-isPrincipalContact`,
                  value: t?.isPrincipalContact,
                  options: R,
                }),
                !n(`principalContactHide`) &&
                  (0, P.jsx)(_, { name: `${F}.contact`, contact: t?.contact }),
              ],
            }),
            (0, P.jsxs)(s, {
              children: [
                (0, P.jsx)(B, {
                  legend: `Invoice/Account contact person`,
                  id: `q-isPrincipalInvoiceContact`,
                  value: t?.isPrincipalInvoiceContact,
                  options: z,
                }),
                !n(`principalInvoiceContactHide`) &&
                  (0, P.jsx)(_, {
                    name: `${F}.invoiceContact`,
                    contact: t?.invoiceContact,
                  }),
              ],
            }),
          ],
        });
      }));
    try {
      ((H.displayName = `OrganisationSummary`),
        (H.__docgenInfo = {
          description:
            'Read-only organisation and contact section. Form-free twin of\n`OrganisationAndContact` in summary mode.',
          displayName: `OrganisationSummary`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/ta/summary/OrganisationSummary.tsx`,
          methods: [],
          props: {
            values: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/summary/types.ts`,
                  name: `TaSummarySectionProps`,
                },
              ],
              description: ``,
              name: `values`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/summary/types.ts`,
                name: `TaSummarySectionProps`,
              },
              required: !0,
              tags: {},
              type: { name: `TaSummaryValues` },
            },
            hidden: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/summary/types.ts`,
                  name: `TaSummarySectionProps`,
                },
              ],
              description:
                "The page's hiding rules, keyed like the values (see `appDetailsProps`).",
              name: `hidden`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/summary/types.ts`,
                name: `TaSummarySectionProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `Hideable<Partial<TaSummaryValues>, Partial<TaSummaryValues>>`,
              },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { N as i, U as n, M as r, H as t };

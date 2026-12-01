'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { E as t, O as n, ft as r, ht as i } from './iframe-CffCyD2k.js';
import { g as a } from './react-runtime-CRRwjgl8.js';
import { n as o, t as s } from './SummaryDisplay-DzHDAccP.js';
import { n as c, t as l } from './phoneFormat-Dx8HoO81.js';
var u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (i(),
      o(),
      c(),
      t(),
      (u = a()),
      (d = `#### ### ###`),
      (f = (e) => {
        if (e)
          return n(e)
            ?.replace(/([A-Z])/g, ` $1`)
            .trim();
      }),
      (p = ({ name: e, contact: t, hideTitleOther: n }) => {
        let i = f(t?.title);
        return (0, u.jsxs)(u.Fragment, {
          children: [
            i
              ? (0, u.jsx)(s, {
                  label: `Title (optional)`,
                  id: `${e}.title`,
                  as: `p`,
                  value: i,
                })
              : null,
            t?.title === ``
              ? (0, u.jsx)(s, {
                  label: `Title (optional)`,
                  id: `titleEmpty`,
                  as: `p`,
                  value: ``,
                })
              : null,
            t?.title === r.Other &&
              !n &&
              (0, u.jsx)(s, {
                label: `Title, if "Other"`,
                id: `${e}.titleOther`,
                as: `p`,
                value: t.titleOther ?? ``,
              }),
          ],
        });
      }),
      (m = {}),
      (h = (e) => e ?? ``),
      (g = (e, t) => e ?? t),
      (_ = ({ name: e, contact: t, hideTitleOther: n = !1, labels: r = m }) => {
        let i = t ?? {};
        return (0, u.jsxs)(u.Fragment, {
          children: [
            (0, u.jsx)(p, { name: e, contact: t, hideTitleOther: n }),
            (0, u.jsx)(s, {
              label: g(r.firstName, `First name`),
              id: `${e}.firstName`,
              as: `p`,
              value: h(i.firstName),
            }),
            (0, u.jsx)(s, {
              label: g(r.lastName, `Last name`),
              id: `${e}.lastName`,
              as: `p`,
              value: h(i.lastName),
            }),
            (0, u.jsx)(s, {
              label: `Role (optional)`,
              id: `${e}.role`,
              as: `p`,
              value: h(i.role),
            }),
            (0, u.jsx)(s, {
              label: g(r.phone, `Business phone`),
              id: `${e}.phone`,
              value: h(i.phone),
              format: l(i.phone),
            }),
            (0, u.jsx)(s, {
              label: g(r.mobile, `Mobile phone`),
              id: `${e}.mobile`,
              value: h(i.mobile),
              format: d,
            }),
            (0, u.jsx)(s, {
              label: `Email address`,
              id: `${e}.email`,
              as: `p`,
              value: h(i.email),
            }),
          ],
        });
      }));
    try {
      ((_.displayName = `ContactSummary`),
        (_.__docgenInfo = {
          description:
            'Read-only contact block, matching `ContactDetailsInput` in summary mode.',
          displayName: `ContactSummary`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/ta/summary/ContactSummary.tsx`,
          methods: [],
          props: {
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/summary/ContactSummary.tsx`,
                  name: `ContactSummaryProps`,
                },
              ],
              description:
                'Id prefix for the rows, e.g. `organisationAndContact.contact`.',
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/summary/ContactSummary.tsx`,
                name: `ContactSummaryProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            contact: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/summary/ContactSummary.tsx`,
                  name: `ContactSummaryProps`,
                },
              ],
              description: ``,
              name: `contact`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/summary/ContactSummary.tsx`,
                name: `ContactSummaryProps`,
              },
              required: !0,
              tags: {},
              type: { name: `ContactSummaryContact | undefined` },
            },
            hideTitleOther: {
              defaultValue: { value: `false` },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/summary/ContactSummary.tsx`,
                  name: `ContactSummaryProps`,
                },
              ],
              description: ``,
              name: `hideTitleOther`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/summary/ContactSummary.tsx`,
                name: `ContactSummaryProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            labels: {
              defaultValue: { value: `{}` },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/summary/ContactSummary.tsx`,
                  name: `ContactSummaryProps`,
                },
              ],
              description: `Replaces the default label of a row, e.g. to mark it optional.`,
              name: `labels`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/summary/ContactSummary.tsx`,
                name: `ContactSummaryProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ContactSummaryLabels | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { v as n, _ as t };

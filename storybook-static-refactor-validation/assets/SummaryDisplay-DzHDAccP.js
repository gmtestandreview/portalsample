'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, l as n } from './iframe-CffCyD2k.js';
import { g as r } from './react-runtime-CRRwjgl8.js';
import { n as i, r as a, t as o } from './react-number-format.es-DhcBAKbO.js';
var s, c;
function l() {
  return (l = e(() => {
    (a(), (s = o), (c = i));
  }))();
}
var u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (l(),
      t(),
      (u = r()),
      (d = (e) =>
        (0, u.jsxs)(`span`, {
          className: e,
          children: [
            `-`,
            ` `,
            (0, u.jsx)(`span`, {
              className: `visually-hidden`,
              children: `No details added`,
            }),
          ],
        })),
      (f = (e, t, n) => {
        let r = n === `p` ? `p` : `span`;
        return (0, u.jsxs)(u.Fragment, {
          children: [
            (0, u.jsx)(r, {
              className: `mb-0 text-break ${t}`,
              'aria-hidden': `true`,
              children: e,
            }),
            (0, u.jsx)(r, {
              className: `visually-hidden`,
              children: e.split(``).join(` `),
            }),
          ],
        });
      }),
      (p = (e) =>
        (0, u.jsx)(`span`, {
          className: `visually-hidden`,
          children: e.split(``).join(` `),
        })),
      (m = (
        e,
        t,
        {
          format: r,
          mask: i,
          prefix: a,
          suffix: o,
          valueIsNumericString: s,
          allowemptyformatting: l,
          renderText: d,
        },
      ) =>
        (0, u.jsxs)(u.Fragment, {
          children: [
            r
              ? (0, u.jsx)(c, {
                  className: t,
                  displayType: `text`,
                  value: e,
                  format: r,
                  ...n({
                    mask: i,
                    prefix: a,
                    suffix: o,
                    valueIsNumericString: s,
                    allowemptyformatting: l,
                    renderText: d,
                  }),
                  'aria-hidden': `true`,
                  children: e,
                })
              : (0, u.jsx)(`span`, {
                  className: t,
                  'aria-hidden': `true`,
                  children: e,
                }),
            p(e),
          ],
        })),
      (h = (e, t, n, r) =>
        r
          ? f(e, t, n)
          : n === `p`
            ? (0, u.jsx)(`p`, {
                className: `mb-0 text-break ${t}`,
                children: e,
              })
            : (0, u.jsx)(`span`, {
                className: `text-break ${t}`,
                children: e,
              })),
      (g = (e) => {
        let {
            label: t,
            value: n,
            descriptor: r,
            as: i = `span`,
            bodyText: a,
            containerClassName: o = ``,
            className: s = ``,
            format: c,
            mask: l,
            prefix: f,
            suffix: p,
            valueIsNumericString: g,
            allowemptyformatting: _,
            renderText: v,
          } = e,
          y = (typeof t == `string` ? t : ``).toLowerCase().includes(`phone`);
        return (0, u.jsxs)(`div`, {
          className: `mb-4 ${o}`,
          children: [
            t
              ? (0, u.jsx)(`div`, { className: `form-label mb-0`, children: t })
              : null,
            n
              ? i === `number` || c
                ? m(n, s, {
                    format: c,
                    mask: l,
                    prefix: f,
                    suffix: p,
                    valueIsNumericString: g,
                    allowemptyformatting: _,
                    renderText: v,
                  })
                : i === `custom`
                  ? (0, u.jsx)(u.Fragment, { children: a })
                  : i === `p`
                    ? h(n, s, `p`, y)
                    : i === `span`
                      ? h(n, s, `span`, y)
                      : null
              : d(s),
            r
              ? (0, u.jsxs)(u.Fragment, {
                  children: [
                    ` `,
                    (0, u.jsx)(`br`, {}),
                    (0, u.jsx)(`span`, {
                      className: `text-break`,
                      children: r,
                    }),
                  ],
                })
              : null,
          ],
        });
      }));
    try {
      ((g.displayName = `SummaryDisplay`),
        (g.__docgenInfo = {
          description: `Renders a labeled value with display formatting for summary content.`,
          displayName: `SummaryDisplay`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/SummaryDisplay/index.tsx`,
          methods: [],
          props: {
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            value: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `value`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            descriptor: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `descriptor`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            as: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `as`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            bodyText: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `bodyText`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            format: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `format`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `string | SummaryFormatInputValueFunction | undefined`,
              },
            },
            mask: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `mask`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | string[] | undefined` },
            },
            prepend: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `prepend`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            append: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `append`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            prefix: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `prefix`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            suffix: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `suffix`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            thousandSeparator: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `thousandSeparator`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | boolean | undefined` },
            },
            valueIsNumericString: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `valueIsNumericString`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            allowNegative: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `allowNegative`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            allowemptyformatting: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `allowemptyformatting`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            allowLeadingZeros: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `allowLeadingZeros`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            renderText: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `renderText`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `((...args: any[]) => ReactNode) | undefined` },
            },
            allowedDecimalSeparators: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                  name: `SummaryDisplayProps`,
                },
              ],
              description: ``,
              name: `allowedDecimalSeparators`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SummaryDisplay/types.ts`,
                name: `SummaryDisplayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string[] | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { l as a, c as i, _ as n, s as r, g as t };

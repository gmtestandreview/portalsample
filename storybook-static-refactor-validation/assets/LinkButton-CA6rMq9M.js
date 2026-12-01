'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, l as n } from './iframe-CffCyD2k.js';
import { c as r, g as i, t as a } from './react-runtime-CRRwjgl8.js';
import { r as o, t as s } from './Link-BDMTxV1W.js';
import { n as c, t as l } from './buttonClassName-D2cPXW97.js';
var u, d;
function f() {
  return (f = e(() => {
    (r(),
      o(),
      c(),
      t(),
      (u = i()),
      (d = (e) => {
        let {
            target: t,
            variant: r,
            className: i,
            href: o,
            to: c,
            as: d,
            onClick: f,
            ...p
          } = e,
          m = d === `a` ? o : c,
          h = l(r ?? `nmi-primary`, i),
          g = p,
          _ = (e) =>
            !(`href` in e) || e.href === void 0
              ? (0, u.jsx)(`span`, { ...e })
              : (0, u.jsx)(a, { ...e, to: e.href });
        return (0, u.jsx)(s, {
          ...g,
          ...n({
            href: m,
            target: t,
            onClick: f,
            render: d === `Link` ? _ : void 0,
          }),
          className: h,
        });
      }));
    try {
      ((d.displayName = `LinkButton`),
        (d.__docgenInfo = {
          description: ``,
          displayName: `LinkButton`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Buttons/LinkButton/index.tsx`,
          methods: [],
          props: {
            to: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Buttons/LinkButton/index.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `to`,
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            as: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Buttons/LinkButton/index.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `as`,
              required: !0,
              tags: {},
              type: {
                name: `enum`,
                raw: `"a" | "Link"`,
                value: [{ value: `"a"` }, { value: `"Link"` }],
              },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Buttons/LinkButton/index.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `className`,
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            variant: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Buttons/LinkButton/index.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `variant`,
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
export { f as n, d as t };

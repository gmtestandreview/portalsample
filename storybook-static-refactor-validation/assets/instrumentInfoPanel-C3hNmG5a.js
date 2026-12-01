'use client';
import { n as e, o as t } from './rolldown-runtime-DDwgbJsN.js';
import { Y as n, ht as r } from './iframe-CffCyD2k.js';
import { g as i, y as a } from './react-runtime-CRRwjgl8.js';
import { d as o, t as s } from './auth-D86Cnsxy.js';
import { I as c, L as l } from './ui-CQTUr4_P.js';
import { n as u, t as d } from './BlockUISpinner-CYOs6fVk.js';
import { n as f, t as p } from './InTextLink-BcuacGE8.js';
import { h as m, m as h, p as g } from './helperFunctions-o35Al9dn.js';
import { n as _, t as v } from './silentRequest-DpZYktsX.js';
var y, b, x;
function S() {
  return (S = e(() => {
    ((y = t(a(), 1)),
      l(),
      s(),
      f(),
      r(),
      v(),
      g(),
      u(),
      (b = i()),
      (x = ({
        name: e,
        selectedInstrumentCategoryId: t,
        selectedInstrumentTypeId: r,
        isNewCustomer: i = !0,
      }) => {
        let { accounts: a, instance: s } = o(),
          [l, u] = y.useState(void 0),
          [f, g] = y.useState(void 0),
          [v, x] = y.useState(!1);
        (0, y.useEffect)(() => {
          m(t) &&
            m(r) &&
            !h(t) &&
            !h(r) &&
            (async () => {
              x(!0);
              let e = new n(),
                i = await s.acquireTokenSilent(_(a[0]));
              e.setAuthToken(i.accessToken);
              let o = await e.getInfoPanelContent(r, t);
              (u(o[0]?.requirementsLink), g(o[0]?.requirements), x(!1));
            })();
        }, [a, s, t, r]);
        let S = () =>
            (0, b.jsx)(`ul`, {
              children: (0, b.jsx)(`li`, {
                children: (0, b.jsxs)(p, {
                  href: l,
                  target: `_blank`,
                  children: [
                    f,
                    (0, b.jsx)(`span`, {
                      className: `visually-hidden`,
                      children: ` Opens in a new tab`,
                    }),
                  ],
                }),
              }),
            }),
          C = (0, b.jsx)(`div`, {
            className: `py-3 px-4 bg-white`,
            children: (0, b.jsxs)(`p`, {
              className: `mb-0`,
              children: [
                (0, b.jsxs)(p, {
                  href: `https://www.industry.gov.au/sites/default/files/2025-07/NMI-credit-application-form.pdf`,
                  target: `_blank`,
                  download: !0,
                  children: [
                    `Download credit check application form`,
                    ` `,
                    (0, b.jsx)(`span`, {
                      className: `visually-hidden`,
                      children: `Opens in a new tab`,
                    }),
                  ],
                }),
                (0, b.jsx)(`br`, {}),
                `162KB PDF`,
              ],
            }),
          }),
          w =
            f && l
              ? S()
              : (0, b.jsxs)(`p`, {
                  children: [
                    (0, b.jsx)(`strong`, { children: `Note:` }),
                    ` Select an instrument category and type to see more details.`,
                  ],
                });
        return v
          ? (0, b.jsx)(d, {
              partial: !0,
              children: (0, b.jsx)(`p`, { children: `Loading data...` }),
            })
          : t
            ? (0, b.jsxs)(c, {
                id: `${e}-panel`,
                variant: `info`,
                className: `d-flex`,
                role: `alert`,
                'aria-live': `polite`,
                children: [
                  (0, b.jsx)(`div`, {
                    className: `d-flex justify-content-center justify-content-md-start mb-3 mb-md-0`,
                    children: (0, b.jsx)(`div`, {
                      className: `bgCircle me-3`,
                      children: (0, b.jsx)(`i`, {
                        className: `icon-info`,
                        'aria-hidden': `true`,
                      }),
                    }),
                  }),
                  (0, b.jsxs)(`div`, {
                    className: `w-100`,
                    children: [
                      (0, b.jsx)(`p`, {
                        className: `mb-0`,
                        children: (0, b.jsx)(`strong`, {
                          children: `References for this instrument type`,
                        }),
                      }),
                      (0, b.jsx)(`p`, {
                        className: `mb-3`,
                        children: `Use these resources to help prepare your application.`,
                      }),
                      (0, b.jsx)(`p`, {
                        className: `mb-0`,
                        children: (0, b.jsx)(`strong`, {
                          children: `Reference (do not upload):`,
                        }),
                      }),
                      w,
                      (0, b.jsx)(`p`, {
                        className: `mb-0`,
                        children: (0, b.jsx)(`strong`, {
                          children: `Upload examples:`,
                        }),
                      }),
                      (0, b.jsxs)(`ul`, {
                        children: [
                          (0, b.jsx)(`li`, {
                            children: `Technical specification documents`,
                          }),
                          (0, b.jsx)(`li`, { children: `Product brochures` }),
                          (0, b.jsx)(`li`, { children: `User manuals` }),
                        ],
                      }),
                      i && C,
                    ],
                  }),
                ],
              })
            : (0, b.jsx)(`p`, {
                className: `visually-hidden`,
                children: `There are no References for this instrument type.`,
              });
      }));
  }))();
}
export { S as n, x as t };

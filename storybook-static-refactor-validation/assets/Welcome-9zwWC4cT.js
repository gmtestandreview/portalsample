'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { D as n, E as r, O as i, c as a, k as o, s } from './ui-CQTUr4_P.js';
import { i as c, t as l } from './hooks-U-__0z3o.js';
var u, d;
function f() {
  return (f = e(() => {
    (n(),
      a(),
      o(),
      l(),
      (u = t()),
      (d = () => {
        let e = c()?.details?.givenName;
        return (0, u.jsx)(r, {
          fluid: !0,
          className: `welcome-banner-background gs-wrapper mb-5`,
          'data-testid': `welcome-banner`,
          children: (0, u.jsx)(r, {
            children: (0, u.jsx)(s, {
              children: (0, u.jsx)(i, {
                lg: 9,
                'data-testid': `welcome-banner-username`,
                children: (0, u.jsxs)(`h1`, {
                  id: `page-title-nofocus`,
                  tabIndex: -1,
                  className: `banner-title mb-0`,
                  'aria-label': e ? `Welcome ${e}` : `Welcome`,
                  children: [
                    (0, u.jsx)(`span`, {
                      className: `d-block`,
                      children: `Welcome`,
                    }),
                    e
                      ? (0, u.jsx)(`span`, {
                          className: `d-block`,
                          children: e,
                        })
                      : null,
                  ],
                }),
              }),
            }),
          }),
        });
      }));
    try {
      ((d.displayName = `Welcome`),
        (d.__docgenInfo = {
          description: `Shows a personalized welcome message using the signed-in account details.`,
          displayName: `Welcome`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Welcome/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
export { f as n, d as t };

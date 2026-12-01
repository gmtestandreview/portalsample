'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { f as t, p as n } from './iframe-CffCyD2k.js';
import { c as r, g as i, t as a } from './react-runtime-CRRwjgl8.js';
import { i as o, o as s, t as c } from './auth-D86Cnsxy.js';
import {
  D as l,
  E as u,
  S as d,
  d as f,
  f as p,
  m,
  p as h,
  x as g,
} from './ui-CQTUr4_P.js';
import { n as _, t as v } from './GoogleAnalytics-CLW8fd84.js';
import { i as y, t as b } from './hooks-U-__0z3o.js';
import { i as x, p as S } from './helperFunctions-o35Al9dn.js';
import { n as C, t as w } from './NavbarMessage-Gu0P_HUw.js';
var T, E;
function D() {
  return (D = e(() => {
    (p(),
      r(),
      (T = i()),
      (E = () =>
        (0, T.jsx)(f.Brand, {
          className: `nmi-nav-brand align-self-center me-1`,
          as: a,
          to: `/`,
          title: `Return to home page`,
          children: (0, T.jsx)(`img`, {
            alt: `National Measurement Institute logo`,
          }),
        })));
  }))();
}
var O, k;
function A() {
  return (A = e(() => {
    (m(),
      (O = i()),
      (k = () =>
        (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsx)(`h2`, {
              className: `d-none`,
              children: `Banner navigation`,
            }),
            (0, O.jsxs)(h.Link, {
              className: `btn btn-tertiary-dark text-nowrap align-self-center`,
              'data-testid': `back-to-nmi-org-link`,
              href: `https://measurement.gov.au`,
              title: `Exit portal`,
              children: [
                (0, O.jsx)(`i`, {
                  className: `icon-back me-1`,
                  'aria-hidden': `true`,
                }),
                `Exit `,
                (0, O.jsx)(`span`, {
                  className: `d-none d-md-inline-block`,
                  children: `portal`,
                }),
              ],
            }),
          ],
        })));
  }))();
}
var j, M, N;
function P() {
  return (P = e(() => {
    (d(),
      r(),
      v(),
      b(),
      t(),
      (j = i()),
      (M = () => {
        let e = y();
        return (0, j.jsxs)(j.Fragment, {
          children: [
            (0, j.jsxs)(`span`, {
              className: `d-block user-name fw-bold text-break`,
              children: [
                (0, j.jsx)(`span`, {
                  className: `visually-hidden`,
                  children: `User signed in as: `,
                }),
                e?.details?.givenName,
                ` `,
                e?.details?.familyName,
                (0, j.jsx)(`span`, {
                  className: `visually-hidden`,
                  children: `,`,
                }),
              ],
            }),
            (0, j.jsxs)(`span`, {
              className: `d-block org-name text-break`,
              children: [
                !!e?.details?.trading && e.details.trading,
                !!e?.details?.trading && !!e.details.branch && ` - `,
                !!e?.details?.branch && e.details.branch,
              ],
            }),
            (0, j.jsx)(`span`, {
              className: `d-block org-name text-break`,
              children: e?.details?.organisation,
            }),
          ],
        });
      }),
      (N = () => {
        let e = y(),
          t = n();
        if (!e?.details?.email) return null;
        let r = () => {
          t?.setShowBranchSelector(!0);
        };
        return (0, j.jsxs)(g, {
          align: `end`,
          id: `user-menu-dropdown`,
          'data-testid': `user-menu-dropdown`,
          children: [
            (0, j.jsxs)(g.Toggle, {
              id: `user-menu`,
              variant: `dark`,
              children: [
                (0, j.jsx)(`h2`, {
                  className: `visually-hidden text-white`,
                  children: `Current user settings menu`,
                }),
                (0, j.jsx)(`div`, {
                  className: `d-none d-md-block text-end me-2`,
                  children: (0, j.jsx)(M, {}),
                }),
              ],
            }),
            (0, j.jsxs)(g.Menu, {
              variant: `dark`,
              children: [
                (0, j.jsx)(g.ItemText, {
                  className: `d-block d-md-none`,
                  children: (0, j.jsx)(M, {}),
                }),
                (0, j.jsx)(g.Item, {
                  as: a,
                  to: `/update-organisation/${e.details.defaultOrganisationId ?? ``}`,
                  onClick: () => {
                    _(`Manage organisation`);
                  },
                  children: `Manage organisation`,
                }),
                (0, j.jsx)(g.Item, {
                  as: a,
                  onClick: () => {
                    (r(), _(`Manage branch/location`));
                  },
                  to: `/dashboard#0`,
                  children: `Add or manage branch/location`,
                }),
                (0, j.jsx)(g.Item, {
                  as: a,
                  to: `/update-contact`,
                  onClick: () => {
                    _(`Manage contact`);
                  },
                  children: `My contact details`,
                }),
                (0, j.jsx)(g.Item, {
                  as: a,
                  to: `/sign-out`,
                  onClick: () => {
                    _(`sign out`);
                  },
                  children: `Log out`,
                }),
              ],
            }),
          ],
        });
      }));
  }))();
}
var F, I;
function L() {
  return (L = e(() => {
    (S(),
      (F = i()),
      (I = () =>
        x() === ``
          ? null
          : (0, F.jsxs)(`span`, {
              className: `envBox envInfo`,
              'data-testid': `header-environment`,
              'aria-hidden': `true`,
              children: [`Environment:`, x()],
            })));
  }))();
}
var R, z;
function B() {
  return (B = e(() => {
    (c(),
      l(),
      m(),
      p(),
      D(),
      A(),
      P(),
      L(),
      C(),
      (R = i()),
      (z = () =>
        (0, R.jsxs)(`header`, {
          id: `header`,
          'data-testid': `nmi-header`,
          children: [
            (0, R.jsx)(w, {}),
            (0, R.jsx)(f, {
              id: `nmi-nav-menu`,
              'data-testid': `nmi-nav-menu`,
              variant: `dark`,
              bg: `nmi-navbar`,
              'aria-label': `Site header`,
              collapseOnSelect: !0,
              children: (0, R.jsxs)(u, {
                fluid: !0,
                className: `container-lg align-items-stretch p-0`,
                children: [
                  (0, R.jsx)(E, {}),
                  (0, R.jsx)(I, {}),
                  (0, R.jsxs)(h, {
                    navbar: !0,
                    children: [
                      (0, R.jsx)(o, { children: (0, R.jsx)(k, {}) }),
                      (0, R.jsx)(s, { children: (0, R.jsx)(N, {}) }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        })));
    try {
      ((z.displayName = `Header`),
        (z.__docgenInfo = {
          description: `Renders the portal header with navigation adapted to the user's authentication state.`,
          displayName: `Header`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Header/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
export { B as n, z as t };

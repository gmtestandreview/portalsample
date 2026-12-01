'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t, y as n } from './react-runtime-CRRwjgl8.js';
import { _ as r, d as i, g as a, t as o } from './auth-D86Cnsxy.js';
import {
  D as s,
  E as c,
  M as l,
  N as u,
  O as d,
  c as f,
  k as p,
  s as m,
} from './ui-CQTUr4_P.js';
import { n as h, t as g } from './BlockUISpinner-CYOs6fVk.js';
import { n as _, t as v } from './BodyText-DhNuSD8g.js';
import { n as y, t as b } from './useHtmlTitle-BpYmpedM.js';
import { n as x, t as S } from './useBodyClass-2A_FMJQt.js';
import { n as C, t as w } from './sessionStorageCache-QAxaqva5.js';
var T, E;
function D() {
  return (D = e(() => {
    ((T = t()), (E = () => (0, T.jsx)(`h1`, { children: `Logging in...` })));
    try {
      ((E.displayName = `signin`),
        (E.__docgenInfo = {
          description: `Displays the sign-in loading state while authentication starts.`,
          displayName: `signin`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/sign-in/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var O, k;
function A() {
  return (A = e(() => {
    (u(),
      p(),
      s(),
      f(),
      S(),
      b(),
      _(),
      (O = t()),
      (k = () => (
        y(`NMI Services portal | NMI`),
        x(`home`),
        (0, O.jsxs)(c, {
          children: [
            (0, O.jsx)(m, {
              className: `mt-5 mb-3`,
              children: (0, O.jsx)(d, {
                md: 12,
                lg: 9,
                children: (0, O.jsx)(`h1`, {
                  id: `page-title-nofocus`,
                  tabIndex: -1,
                  className: `banner-title mb-0`,
                  children: `Warning: To complete your log out, close your browser window`,
                }),
              }),
            }),
            (0, O.jsx)(m, {
              children: (0, O.jsx)(d, {
                md: 12,
                lg: 9,
                children: (0, O.jsx)(v, {
                  className: `col-12 col-lg-9`,
                  children: `Please close your browser in order to complete the Digital ID log out.`,
                }),
              }),
            }),
            (0, O.jsx)(m, {
              children: (0, O.jsx)(d, {
                md: 12,
                lg: 9,
                children: (0, O.jsx)(l, {
                  variant: `primary`,
                  'data-testid': `back-to-nmi-org-button`,
                  className: `ms-md-auto`,
                  href: `https://measurement.gov.au`,
                  children: `Exit portal`,
                }),
              }),
            }),
          ],
        })
      )));
  }))();
}
var j, M;
function N() {
  return (N = e(() => {
    (C(),
      (j = `targetOrganisation`),
      (M = () => {
        w().removeItem(j);
      }));
  }))();
}
var P, F, I;
function L() {
  return (L = e(() => {
    (r(),
      o(),
      (P = n()),
      h(),
      N(),
      (F = t()),
      (I = () => {
        let e = (0, P.useRef)(!1),
          { instance: t, inProgress: n } = i();
        return (
          (0, P.useEffect)(() => {
            async function r() {
              (await t.handleRedirectPromise(),
                (n === a.None || n === a.Startup) &&
                  (await t.logoutRedirect({ account: t.getActiveAccount() })));
            }
            return (
              e.current || (r(), M()),
              () => {
                e.current = !0;
              }
            );
          }, [t, n]),
          (0, F.jsx)(g, {
            children: (0, F.jsx)(`p`, { children: `Logging out...` }),
          })
        );
      }));
  }))();
}
export { E as a, A as i, L as n, D as o, k as r, I as t };

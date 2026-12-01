'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, g as n, u as r, y as i } from './react-runtime-CRRwjgl8.js';
import { D as a, E as o } from './ui-CQTUr4_P.js';
import { n as s, t as c } from './Footer-DEoxhGYF.js';
import { n as l, t as u } from './Header-BlkElUjv.js';
import { n as d, t as f } from './skipLinks-xVaO2dHE.js';
import { n as p, t as m } from './backToTopButton-DsYvw7Ro.js';
import { n as h, t as g } from './GoogleAnalyticsTracker-BrPC2Ofl.js';
var _, v;
function y() {
  return (y = e(() => {
    ((_ = i()),
      t(),
      (v = () => {
        let { pathname: e } = r(),
          t = () => {
            (window.scrollTo(0, 0),
              setTimeout(() => {
                let e = document.querySelector(`#page-title`);
                e
                  ? setTimeout(() => {
                      e.focus();
                    }, 500)
                  : document.querySelector(`#page-top`)?.focus();
              }, 100));
          };
        return (
          (0, _.useEffect)(() => {
            t();
          }, [e]),
          null
        );
      }));
  }))();
}
function b() {
  let e = r(),
    [t, n] = (0, x.useState)(``);
  return (
    (0, x.useEffect)(() => {
      let e = setTimeout(() => {
        (n(`Navigated to ${document.title || ``} page.`),
          document.getElementById(`main`)?.focus());
      }, 100);
      return () => {
        clearTimeout(e);
      };
    }, [e.pathname]),
    { announcement: t }
  );
}
var x;
function S() {
  return (S = e(() => {
    ((x = i()), t());
  }))();
}
var C, w;
function T() {
  return (T = e(() => {
    (a(),
      l(),
      s(),
      d(),
      p(),
      y(),
      h(),
      S(),
      (C = n()),
      (w = ({ children: e }) => {
        let { announcement: t } = b();
        return (0, C.jsxs)(C.Fragment, {
          children: [
            (0, C.jsx)(f, {}),
            (0, C.jsx)(u, {}),
            (0, C.jsx)(o, {
              fluid: !0,
              id: `main`,
              role: `main`,
              className: `px-0`,
              tabIndex: -1,
              children: (0, C.jsx)(g, {
                anonymiseIp: !1,
                testMode: !1,
                sendPageView: !0,
                children: e,
              }),
            }),
            (0, C.jsx)(c, {}),
            (0, C.jsx)(m, {}),
            (0, C.jsx)(`span`, {
              className: `visually-hidden`,
              role: `status`,
              'aria-live': `polite`,
              children: t,
            }),
            (0, C.jsx)(v, {}),
          ],
        });
      }));
    try {
      ((w.displayName = `Layout`),
        (w.__docgenInfo = {
          description: `Renders the shared page shell with navigation links, header, and footer.`,
          displayName: `Layout`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Layout/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
export { v as a, b as i, T as n, y as o, S as r, w as t };

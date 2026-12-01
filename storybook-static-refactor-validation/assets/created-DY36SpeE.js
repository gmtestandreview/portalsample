'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, g as n, t as r } from './react-runtime-CRRwjgl8.js';
import {
  D as i,
  E as a,
  O as o,
  c as s,
  k as c,
  s as l,
} from './ui-CQTUr4_P.js';
import { n as u, t as d } from './useHtmlTitle-BpYmpedM.js';
import { n as f, t as p } from './useBodyClass-2A_FMJQt.js';
import { n as m, t as h } from './HeaderIntroText-DhTdJ8B-.js';
import { i as g, t as _ } from './hooks-U-__0z3o.js';
import { n as v, t as y } from './FormBanner-KnPp25KL.js';
var b, x;
function S() {
  return (S = e(() => {
    (c(),
      s(),
      i(),
      t(),
      d(),
      p(),
      _(),
      v(),
      m(),
      (b = n()),
      (x = () => {
        let e = g();
        return (
          u(`Account created successfully | NMI Services portal`),
          f(`account-created`),
          (0, b.jsxs)(b.Fragment, {
            children: [
              (0, b.jsx)(y, {
                title: `Create portal account`,
                showSaveAndExitButton: !1,
              }),
              (0, b.jsx)(a, {
                fluid: !0,
                id: `main`,
                role: `main`,
                className: `px-0`,
                tabIndex: -1,
                children: (0, b.jsx)(a, {
                  className: `py-5`,
                  children: (0, b.jsx)(l, {
                    className: `mb-5`,
                    children: (0, b.jsxs)(o, {
                      sm: 12,
                      md: 10,
                      lg: 8,
                      className: `mx-auto`,
                      children: [
                        (0, b.jsxs)(`h1`, {
                          id: `page-title`,
                          tabIndex: -1,
                          children: [
                            `Your portal account is ready, `,
                            e?.details?.givenName !== void 0 &&
                              e.details.givenName,
                          ],
                        }),
                        (0, b.jsx)(h, {
                          children: `Thank you for creating your National Measurement Institute (NMI) Services portal account, you can now create and manage requests on the portal. Continue by clicking "Go to dashboard" below.`,
                        }),
                        (0, b.jsx)(`div`, {
                          className: `d-grid d-md-block`,
                          children: (0, b.jsx)(r, {
                            'data-testid': `go-to-dashboard-button`,
                            to: `/dashboard`,
                            className: `btn btn-primary`,
                            children: `Go to dashboard`,
                          }),
                        }),
                      ],
                    }),
                  }),
                }),
              }),
            ],
          })
        );
      }));
    try {
      ((x.displayName = `created`),
        (x.__docgenInfo = {
          description: `Shows the confirmation page after an account is created.`,
          displayName: `created`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/account/created/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
export { S as n, x as t };

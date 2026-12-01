'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, g as n, n as r } from './react-runtime-CRRwjgl8.js';
import { l as i, t as a } from './auth-D86Cnsxy.js';
import {
  D as o,
  E as s,
  O as c,
  c as l,
  k as u,
  s as d,
} from './ui-CQTUr4_P.js';
import { n as f, t as p } from './NotificationMessage-D8zfEK7Q.js';
import { n as m, t as h } from './InTextLink-BcuacGE8.js';
import { n as g, t as _ } from './useHtmlTitle-BpYmpedM.js';
import { n as v, t as y } from './useBodyClass-2A_FMJQt.js';
import { n as b, t as x } from './HeaderIntroText-DhTdJ8B-.js';
import { c as S, i as C, l as w } from './notification-Cmv39Nl4.js';
import { n as T, t as E } from './StandardPathway-D9pH0bSZ.js';
var D, O;
function k() {
  return (k = e(() => {
    (o(),
      u(),
      l(),
      a(),
      t(),
      _(),
      y(),
      T(),
      m(),
      b(),
      w(),
      f(),
      (D = n()),
      (O = () => {
        let e = i();
        (g(`NMI Services portal | NMI`), v(`home`));
        let t = S(),
          n = t ? (0, D.jsx)(p, { canClose: !0, onClose: C, ...t }) : null;
        return e
          ? (0, D.jsx)(r, { to: `/dashboard` })
          : (0, D.jsxs)(D.Fragment, {
              children: [
                (0, D.jsx)(s, {
                  fluid: !0,
                  className: `default-banner-background gs-wrapper mb-5`,
                  children: (0, D.jsx)(s, {
                    children: (0, D.jsx)(d, {
                      children: (0, D.jsxs)(c, {
                        md: 12,
                        lg: 9,
                        children: [
                          (0, D.jsxs)(`h1`, {
                            id: `page-title-nofocus`,
                            tabIndex: -1,
                            className: `banner-title -mb-0`,
                            children: [
                              `National Measurement Institute (NMI) `,
                              (0, D.jsx)(`span`, {
                                className: `text-nowrap`,
                                children: `Services portal`,
                              }),
                            ],
                          }),
                          (0, D.jsx)(`h2`, {
                            className: `h4 mb-0`,
                            children: `Welcome to the NMI Services portal`,
                          }),
                          (0, D.jsx)(x, {
                            className: `mb-0 col-12 col-lg-9`,
                            children: `The NMI delivers secure, user-friendly and transparent physical test and calibration services through the portal.`,
                          }),
                        ],
                      }),
                    }),
                  }),
                }),
                n &&
                  (0, D.jsx)(s, {
                    className: `gs-wrapper`,
                    children: (0, D.jsx)(d, {
                      children: (0, D.jsx)(c, { children: n }),
                    }),
                  }),
                (0, D.jsxs)(s, {
                  children: [
                    (0, D.jsx)(d, {
                      className: `mb-3`,
                      children: (0, D.jsxs)(c, {
                        children: [
                          (0, D.jsx)(`p`, {
                            className: `mb-0`,
                            children: (0, D.jsx)(`strong`, {
                              children: `By using the portal, you can:`,
                            }),
                          }),
                          (0, D.jsxs)(`ul`, {
                            className: `ms-4`,
                            children: [
                              (0, D.jsx)(`li`, {
                                children: `request, receive and accept quotes`,
                              }),
                              (0, D.jsx)(`li`, {
                                children: `view real-time progress of quote requests and calibrations`,
                              }),
                              (0, D.jsx)(`li`, {
                                children: `access and download calibration reports as soon as they are available`,
                              }),
                            ],
                          }),
                          (0, D.jsx)(`p`, {
                            children: `The NMI plans to expand the portal to deliver other services in future.`,
                          }),
                        ],
                      }),
                    }),
                    (0, D.jsxs)(d, {
                      className: `mb-3`,
                      children: [
                        (0, D.jsx)(`h2`, {
                          className: `visually-hidden`,
                          children: `Please choose from the following options:`,
                        }),
                        (0, D.jsx)(c, {
                          md: 6,
                          children: (0, D.jsx)(E, {
                            type: `internal`,
                            title: `How to set up access`,
                            bodyText: `Step by step guide on setting up access to the NMI Services portal`,
                            linkDescription: `Learn more`,
                            to: `/help-guide/how-to-setup-access`,
                          }),
                        }),
                        (0, D.jsx)(c, {
                          md: 6,
                          children: (0, D.jsx)(E, {
                            type: `internal`,
                            title: `Log in`,
                            bodyText: `Already have a Digital ID? Log in`,
                            linkDescription: `Continue with Digital ID`,
                            to: `/dashboard`,
                            digitalIdentity: !0,
                          }),
                        }),
                      ],
                    }),
                    (0, D.jsxs)(d, {
                      className: `mb-5`,
                      children: [
                        (0, D.jsx)(c, { md: 6 }),
                        (0, D.jsx)(c, {
                          md: 6,
                          children: (0, D.jsxs)(`p`, {
                            children: [
                              (0, D.jsx)(h, {
                                target: `_blank`,
                                href: `https://www.digitalidsystem.gov.au`,
                                children: `Digital ID`,
                              }),
                              `is a safe, secure and convenient way to prove and reuse your identity online.`,
                            ],
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            });
      }));
    try {
      ((O.displayName = `getstarted`),
        (O.__docgenInfo = {
          description: `Renders the public start page and its available service pathways.`,
          displayName: `getstarted`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/get-started/get-started.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
export { k as n, O as t };

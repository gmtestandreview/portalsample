'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, l as n } from './iframe-CffCyD2k.js';
import { c as r, f as i, g as a } from './react-runtime-CRRwjgl8.js';
import {
  D as o,
  E as s,
  M as c,
  N as l,
  d as u,
  f as d,
  m as f,
  p,
} from './ui-CQTUr4_P.js';
import { n as m, t as h } from './LinkButton-CA6rMq9M.js';
import { n as g, t as _ } from './NavbarMessage-Gu0P_HUw.js';
import { n as v, t as y } from './skipLinks-xVaO2dHE.js';
import { n as b, r as x } from './rhfFormApiContext-BlnJBzo9.js';
import { n as S, t as C } from './IntentButton-Dgq5bWMW.js';
var w, T;
function E() {
  return (E = e(() => {
    (S(),
      b(),
      t(),
      (w = a()),
      (T = ({ children: e }) => {
        let { submit: t } = x();
        return (0, w.jsx)(C, {
          testId: `save-and-exit-button`,
          label: `Save and exit`,
          className: `me-md-3`,
          mode: `dark`,
          onClick: (e) => {
            (e.preventDefault(), t(`saveAndExit`));
          },
          ...n({ children: e }),
        });
      }));
    try {
      ((T.displayName = `SaveAndExitButton`),
        (T.__docgenInfo = {
          description: ``,
          displayName: `SaveAndExitButton`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/forms/SaveAndExitButton/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var D, O, k;
function A() {
  return (A = e(() => {
    (l(),
      o(),
      f(),
      d(),
      r(),
      E(),
      m(),
      v(),
      g(),
      (D = a()),
      (O = () => `Link`),
      (k = ({
        title: e,
        refTitle: t,
        subTitle: n,
        showSaveAndExitButton: r,
        showGoToDashboardButton: a,
        discard: o,
      }) => {
        let l = o?.locationOnDiscard ?? `/`,
          d = o?.onDiscard,
          f = o?.discardButtonTitle ?? `Discard changes`,
          m = o !== void 0,
          g = i(),
          v = () => {
            (d && d(), g(l));
          };
        return (0, D.jsxs)(D.Fragment, {
          children: [
            (0, D.jsx)(y, {}),
            (0, D.jsxs)(`header`, {
              id: `header`,
              children: [
                (0, D.jsx)(_, {}),
                (0, D.jsx)(u, {
                  bg: `nmi-form-navbar`,
                  collapseOnSelect: !0,
                  expand: `lg`,
                  'aria-labelledby': `form-banner`,
                  children: (0, D.jsxs)(s, {
                    fluid: !0,
                    className: `container-lg align-items-stretch p-0`,
                    children: [
                      (0, D.jsx)(u.Brand, {
                        as: `div`,
                        id: `form-banner`,
                        bsPrefix: `nmi-form-brand d-flex align-items-center`,
                        children: (0, D.jsxs)(`div`, {
                          className: `form-banner-title`,
                          children: [
                            (0, D.jsxs)(`span`, {
                              className: `d-block`,
                              children: [
                                e,
                                t !== null && t !== ``
                                  ? (0, D.jsx)(`span`, {
                                      className: `ref-title d-block d-sm-inline ms-sm-2 text-nowrap`,
                                      children: t,
                                    })
                                  : null,
                              ],
                            }),
                            n !== null && n !== ``
                              ? (0, D.jsx)(`span`, {
                                  className: `org-title d-block`,
                                  children: n,
                                })
                              : null,
                          ],
                        }),
                      }),
                      r === !0 || m
                        ? (0, D.jsxs)(D.Fragment, {
                            children: [
                              (0, D.jsx)(u.Toggle, {
                                'aria-controls': `form-navbar`,
                              }),
                              (0, D.jsx)(u.Collapse, {
                                className: `p-4`,
                                children: (0, D.jsxs)(p, {
                                  id: `form-navbar`,
                                  role: `toolbar`,
                                  navbar: !0,
                                  className: `d-grid gap-3 d-lg-block ms-auto me-0 p-3 p-lg-0 text-nowrap`,
                                  'aria-labelledby': `form-navbar-title`,
                                  children: [
                                    (0, D.jsx)(`h2`, {
                                      id: `form-navbar-title`,
                                      className: `visually-hidden`,
                                      children: `Form actions`,
                                    }),
                                    r === !0 ? (0, D.jsx)(T, {}) : null,
                                    m
                                      ? (0, D.jsxs)(c, {
                                          'data-testid': `discard-changes-button`,
                                          onClick: () => {
                                            v();
                                          },
                                          variant: `tertiary-colorbg`,
                                          children: [
                                            (0, D.jsx)(`i`, {
                                              className: `icon-close me-1`,
                                              'aria-hidden': `true`,
                                            }),
                                            f,
                                          ],
                                        })
                                      : null,
                                  ],
                                }),
                              }),
                            ],
                          })
                        : null,
                      a === !0
                        ? (0, D.jsxs)(D.Fragment, {
                            children: [
                              (0, D.jsx)(u.Toggle, {
                                'aria-controls': `form-navbar`,
                              }),
                              (0, D.jsx)(u.Collapse, {
                                className: `p-4`,
                                children: (0, D.jsxs)(p, {
                                  id: `form-navbar`,
                                  role: `toolbar`,
                                  navbar: !0,
                                  className: `d-grid gap-3 d-lg-block ms-auto me-0 p-3 p-lg-0`,
                                  'aria-labelledby': `form-navbar-title`,
                                  children: [
                                    (0, D.jsx)(`h2`, {
                                      id: `form-navbar-title`,
                                      className: `visually-hidden`,
                                      children: `Form actions`,
                                    }),
                                    (0, D.jsx)(`div`, {
                                      className: `d-grid d-lg-block`,
                                      children: (0, D.jsxs)(h, {
                                        'data-testid': `form-go-to-dashboard-portal-button`,
                                        to: `/dashboard`,
                                        variant: `tertiary-colorbg`,
                                        as: O(),
                                        children: [
                                          (0, D.jsx)(`i`, {
                                            className: `icon-arrow-right me-1`,
                                            'aria-hidden': `true`,
                                          }),
                                          `Go to dashboard`,
                                        ],
                                      }),
                                    }),
                                  ],
                                }),
                              }),
                            ],
                          })
                        : null,
                    ],
                  }),
                }),
              ],
            }),
          ],
        });
      }));
    try {
      ((k.displayName = `FormBanner`),
        (k.__docgenInfo = {
          description: `Renders the form workflow banner with navigation and save-and-exit controls.`,
          displayName: `FormBanner`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/forms/FormBanner/index.tsx`,
          methods: [],
          props: {
            title: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/FormBanner/types.ts`,
                  name: `FormBannerProps`,
                },
              ],
              description: ``,
              name: `title`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/FormBanner/types.ts`,
                name: `FormBannerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            refTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/FormBanner/types.ts`,
                  name: `FormBannerProps`,
                },
              ],
              description: ``,
              name: `refTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/FormBanner/types.ts`,
                name: `FormBannerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | null | undefined` },
            },
            subTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/FormBanner/types.ts`,
                  name: `FormBannerProps`,
                },
              ],
              description: ``,
              name: `subTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/FormBanner/types.ts`,
                name: `FormBannerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | null | undefined` },
            },
            showSaveAndExitButton: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/FormBanner/types.ts`,
                  name: `FormBannerProps`,
                },
              ],
              description: ``,
              name: `showSaveAndExitButton`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/FormBanner/types.ts`,
                name: `FormBannerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            showGoToDashboardButton: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/FormBanner/types.ts`,
                  name: `FormBannerProps`,
                },
              ],
              description: ``,
              name: `showGoToDashboardButton`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/FormBanner/types.ts`,
                name: `FormBannerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            discard: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/FormBanner/types.ts`,
                  name: `FormBannerProps`,
                },
              ],
              description: ``,
              name: `discard`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/FormBanner/types.ts`,
                name: `FormBannerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `DiscardProps | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { A as n, k as t };

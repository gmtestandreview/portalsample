'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  Y as t,
  a as n,
  ht as r,
  lt as i,
  n as a,
  r as o,
  s,
} from './iframe-CffCyD2k.js';
import {
  c,
  f as ee,
  g as l,
  h as te,
  y as u,
} from './react-runtime-CRRwjgl8.js';
import { d as ne, t as d } from './auth-D86Cnsxy.js';
import {
  A as f,
  D as p,
  E as m,
  I as h,
  L as g,
  M as re,
  N as _,
  O as v,
  c as y,
  j as b,
  k as x,
  s as S,
} from './ui-CQTUr4_P.js';
import { n as C, t as w } from './orIfEmpty-h7FM9MxE.js';
import { n as T, t as E } from './BlockUISpinner-CYOs6fVk.js';
import { n as D, t as O } from './Breadcrumb-BS4bgwKn.js';
import { n as k, t as A } from './PrimaryButton-CmBKod6n.js';
import { n as j, t as M } from './useHtmlTitle-BpYmpedM.js';
import { n as N, t as P } from './useBodyClass-2A_FMJQt.js';
import { n as F, r as I, t as L } from './hooks-U-__0z3o.js';
import { n as R, t as z } from './Details-GYT5wuro.js';
import { n as B, t as V } from './silentRequest-DpZYktsX.js';
import { n as H, t as U } from './AppLogger-C-6zMpdQ.js';
var W, G, K;
function q() {
  return (q = e(() => {
    (w(),
      (W = u()),
      x(),
      y(),
      p(),
      b(),
      g(),
      _(),
      c(),
      d(),
      M(),
      P(),
      D(),
      k(),
      r(),
      V(),
      H(),
      T(),
      L(),
      R(),
      (G = l()),
      (K = () => {
        let { accounts: e, instance: n } = ne(),
          [r, a] = (0, W.useState)(!1),
          [o, s] = (0, W.useState)(!1),
          [c, l] = (0, W.useState)(void 0),
          [u, d] = (0, W.useState)({}),
          [p, g] = (0, W.useState)(void 0),
          [_, y] = (0, W.useState)(void 0),
          [b, x] = (0, W.useState)([]),
          w = F(),
          T = I(),
          D = w?.details,
          k = ee(),
          [M] = te(),
          P = M.get(`mode`) === `manage`,
          L = D?.userProfile?.services?.find((e) => e.isDefault),
          R = !P && !!L?.service,
          V = Object.values(u).filter(Boolean).length,
          [H, K] = (0, W.useState)(!1),
          q = [
            {
              to:
                _ === i.TestingCalibration
                  ? `/dashboard`
                  : _ === i.PatternApproval
                    ? `/dashboard-ta`
                    : `/services-we-offer`,
              text: `Dashboard`,
            },
            { to: ``, text: `Services we offer` },
          ];
        (j(`Services we offer | NMI Services portal`),
          N(`services-we-offer`),
          (0, W.useEffect)(() => {
            (async () => {
              try {
                if (!b.length && e.length > 0 && D?.userProfile) {
                  (a(!0), s(!0));
                  let r = new t(),
                    i = await n.acquireTokenSilent(B(e[0]));
                  r.setAuthToken(i.accessToken);
                  let o = await r.getServices();
                  (x(o),
                    o.forEach((e) => {
                      let t = e.serviceType?.toString().toLocaleLowerCase();
                      if (D.userProfile?.services) {
                        let n = D.userProfile.services.find(
                          (e) => e.service?.toLocaleLowerCase() === t,
                        );
                        n &&
                          (d((t) => ({
                            ...t,
                            [e.serviceType ?? ``]: n.isActive ?? !1,
                          })),
                          n.isDefault && (g(e.serviceType), y(e.serviceType)));
                      }
                    }));
                }
              } catch (e) {
                U.error(`Failed to retrieve service look ups`, e);
              } finally {
                (a(!1), s(!1));
              }
            })();
          }, [e, n, D, D?.userProfile, b.length]),
          (0, W.useEffect)(() => {
            if (R)
              switch (L.service) {
                case i.TestingCalibration:
                  k(`/dashboard`);
                  break;
                case i.PatternApproval:
                  k(`/dashboard-ta`);
                  break;
                default:
                  k(`/services-we-offer`);
              }
          }, [R, L, k, P]));
        function J(e, t) {
          (e || (p === t && g(void 0)), d((n) => ({ ...n, [t ?? ``]: e })));
        }
        function Y(e) {
          (l(e), g(e), J(!0, e));
        }
        function X(e) {
          switch (e) {
            case i.TestingCalibration:
              k(`/dashboard`);
              break;
            case i.PatternApproval:
              k(`/dashboard-ta`);
          }
        }
        function Z() {
          _ ? (K(!1), X(_)) : K(!0);
        }
        async function Q() {
          if (V === 0 || !p) {
            K(!0);
            return;
          }
          K(!1);
          let e = b.map((e) => {
              let t = e.serviceType ?? ``;
              return {
                ...(e.serviceType === void 0 ? {} : { service: e.serviceType }),
                isActive: Object.hasOwn(u, t) && Reflect.get(u, t),
                isDefault: p === t,
              };
            }),
            t = { ...D?.userProfile, services: e };
          try {
            (await T?.setUserProfile(t),
              U.info(`Services offered updated successfully in user profile.`),
              X(p));
          } catch (e) {
            U.error(`Failed to update services offered in user profile.`, e);
          }
        }
        return !P && !D?.userProfile?.services
          ? (0, G.jsx)(E, {
              children: (0, G.jsx)(`p`, {
                children: `Checking assigned services...`,
              }),
            })
          : R
            ? null
            : (0, G.jsxs)(`div`, {
                'aria-busy': r,
                'aria-live': `off`,
                children: [
                  (0, G.jsx)(m, {
                    fluid: !0,
                    className: `default-banner-background mb-5`,
                    children: (0, G.jsxs)(m, {
                      children: [
                        (0, G.jsx)(S, {
                          children: (0, G.jsx)(v, {
                            hidden: !_,
                            children: (0, G.jsx)(O, { breadcrumbs: q }),
                          }),
                        }),
                        (0, G.jsx)(S, {
                          className: `gs-wrapper`,
                          children: (0, G.jsx)(v, {
                            md: 12,
                            lg: 9,
                            children: (0, G.jsx)(`h1`, {
                              id: `page-title`,
                              tabIndex: -1,
                              className: `banner-title mb-4`,
                              children: `Services we offer`,
                            }),
                          }),
                        }),
                      ],
                    }),
                  }),
                  (0, G.jsxs)(m, {
                    children: [
                      (0, G.jsx)(S, {
                        className: `mb-2`,
                        children: (0, G.jsxs)(v, {
                          children: [
                            (0, G.jsx)(`h2`, {
                              className: `mb-2`,
                              children: `Select the NMI services that best apply to your business`,
                            }),
                            (0, G.jsx)(z, {
                              id: `services-help`,
                              title: `What's this?`,
                              inlineHelp: (0, G.jsxs)(G.Fragment, {
                                children: [
                                  (0, G.jsxs)(`ol`, {
                                    className: `mb-2`,
                                    children: [
                                      (0, G.jsxs)(`li`, {
                                        children: [
                                          (0, G.jsx)(`strong`, {
                                            children: `Choose your default dashboard view (radio buttons)`,
                                          }),
                                          (0, G.jsx)(`br`, {}),
                                          `Select the main service you'll use as your default. Please select at least one service to continue.`,
                                        ],
                                      }),
                                      (0, G.jsxs)(`li`, {
                                        children: [
                                          (0, G.jsx)(`strong`, {
                                            children: `Add additional services (optional checkboxes)`,
                                          }),
                                          (0, G.jsx)(`br`, {}),
                                          `Select any extra services you'd like to access.`,
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, G.jsxs)(`p`, {
                                    className: `small`,
                                    children: [
                                      (0, G.jsx)(`strong`, {
                                        children: `Tip:`,
                                      }),
                                      ` You can always come back and add more services later here from your Dashboard or User settings menu > Manage NMI services.`,
                                    ],
                                  }),
                                ],
                              }),
                            }),
                          ],
                        }),
                      }),
                      o
                        ? (0, G.jsx)(S, {
                            children: (0, G.jsx)(E, {
                              partial: !0,
                              children: (0, G.jsx)(`p`, {
                                children: `Loading data...`,
                              }),
                            }),
                          })
                        : (0, G.jsxs)(G.Fragment, {
                            children: [
                              (0, G.jsx)(S, {
                                className: `mb-0`,
                                children:
                                  H &&
                                  (0, G.jsxs)(h, {
                                    variant: `danger`,
                                    role: `alert`,
                                    'aria-live': `assertive`,
                                    id: `form-error-summary`,
                                    'data-testid': `form-error-summary`,
                                    className: `d-flex mb-3`,
                                    tabIndex: -1,
                                    children: [
                                      (0, G.jsx)(`div`, {
                                        className: `d-flex justify-content-center justify-content-md-start mb-3 mb-md-0`,
                                        children: (0, G.jsx)(`div`, {
                                          className: `bgCircle me-3`,
                                          children: (0, G.jsx)(`i`, {
                                            className: `icon-warning`,
                                            'aria-hidden': `true`,
                                          }),
                                        }),
                                      }),
                                      (0, G.jsxs)(`div`, {
                                        children: [
                                          (0, G.jsx)(h.Heading, {
                                            as: `h2`,
                                            className: `h5 fw-normal`,
                                            children: `The following issue(s) must be corrected before you can continue:`,
                                          }),
                                          (0, G.jsxs)(`ul`, {
                                            children: [
                                              (0, G.jsx)(`li`, {
                                                children: `You must select a default NMI service`,
                                              }),
                                              (0, G.jsx)(`li`, {
                                                children: `You must select at least one NMI service below`,
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                              }),
                              (0, G.jsxs)(S, {
                                className: `mb-5`,
                                children: [
                                  (0, G.jsx)(`p`, {
                                    className: `d-flex justify-content-between mb-2`,
                                    children: (0, G.jsx)(`span`, {
                                      className: `justify-content-start ms-4 fw-bold small`,
                                      children: `Set default view`,
                                    }),
                                  }),
                                  (0, G.jsxs)(`fieldset`, {
                                    id: `service-selector`,
                                    className: `w-100 px-0`,
                                    role: `group`,
                                    tabIndex: -1,
                                    children: [
                                      (0, G.jsx)(`legend`, {
                                        className: `h5 visually-hidden`,
                                        children: `Set your default view and/or add more NMI services to your account`,
                                      }),
                                      b.map((e) =>
                                        (0, G.jsx)(
                                          f,
                                          {
                                            className: `mb-4 border border-3 border-light ${C(c, p) === e.serviceType ? `selected-service` : ``}`,
                                            children: (0, G.jsxs)(f.Body, {
                                              className: `d-flex align-items-start p-0`,
                                              children: [
                                                (0, G.jsx)(`div`, {
                                                  className: `form-field-container col-9 mb-0`,
                                                  tabIndex: -1,
                                                  children: (0, G.jsxs)(`div`, {
                                                    className: `radio-button p-4`,
                                                    children: [
                                                      (0, G.jsx)(`input`, {
                                                        type: `radio`,
                                                        id: `radio-${e.serviceType ?? ``}`,
                                                        name: `service-radio`,
                                                        checked:
                                                          p === e.serviceType,
                                                        onChange: () => {
                                                          Y(e.serviceType);
                                                        },
                                                        className: `form-field me-2`,
                                                      }),
                                                      (0, G.jsxs)(`label`, {
                                                        htmlFor: `radio-${e.serviceType ?? ``}`,
                                                        className: `border-0`,
                                                        'aria-label': e.title,
                                                        children: [
                                                          (0, G.jsx)(`span`, {
                                                            className: `ms-5 pt-1`,
                                                            children: (0,
                                                            G.jsx)(`i`, {
                                                              className: `${C(e.icon, `icon-file`)} me-3 p-2 fs-2 text-placeholder`,
                                                              'aria-hidden': `true`,
                                                            }),
                                                          }),
                                                          (0, G.jsxs)(`span`, {
                                                            className: `d-flex flex-column mb-2 pt-1`,
                                                            children: [
                                                              (0, G.jsx)(
                                                                `span`,
                                                                {
                                                                  className: `h3 mb-1`,
                                                                  children:
                                                                    e.title,
                                                                },
                                                              ),
                                                              (0, G.jsx)(
                                                                `span`,
                                                                {
                                                                  className: `body-text mb-3`,
                                                                  children:
                                                                    e.description,
                                                                },
                                                              ),
                                                              (0, G.jsx)(
                                                                `span`,
                                                                {
                                                                  className: `body-text small fs-6 lh-sm`,
                                                                  children:
                                                                    e.meta,
                                                                },
                                                              ),
                                                            ],
                                                          }),
                                                        ],
                                                      }),
                                                    ],
                                                  }),
                                                }),
                                                (0, G.jsx)(`div`, {
                                                  className: `form-field-container mb-0 mx-auto pt-2`,
                                                  children: (0, G.jsxs)(`div`, {
                                                    className: `checkbox p-4`,
                                                    children: [
                                                      (0, G.jsx)(`input`, {
                                                        type: `checkbox`,
                                                        id: `checkbox-${e.serviceType ?? ``}`,
                                                        name: `service-checkbox`,
                                                        checked:
                                                          !!u[
                                                            e.serviceType ?? ``
                                                          ],
                                                        onChange: (t) => {
                                                          J(
                                                            t.target.checked,
                                                            e.serviceType,
                                                          );
                                                        },
                                                        className: `me-2`,
                                                      }),
                                                      (0, G.jsxs)(`label`, {
                                                        htmlFor: `checkbox-${e.serviceType ?? ``}`,
                                                        children: [
                                                          (0, G.jsx)(`i`, {
                                                            className: `icon-tick me-1`,
                                                            'aria-hidden': `true`,
                                                          }),
                                                          (0, G.jsxs)(`span`, {
                                                            className: `text-nowrap`,
                                                            children: [
                                                              `Add `,
                                                              (0, G.jsx)(
                                                                `span`,
                                                                {
                                                                  className: `d-none d-md-inline-block`,
                                                                  children: `service`,
                                                                },
                                                              ),
                                                            ],
                                                          }),
                                                        ],
                                                      }),
                                                    ],
                                                  }),
                                                }),
                                              ],
                                            }),
                                          },
                                          e.serviceType ?? ``,
                                        ),
                                      ),
                                    ],
                                  }),
                                ],
                              }),
                              (0, G.jsx)(S, {
                                children: (0, G.jsx)(v, {
                                  md: 12,
                                  children: (0, G.jsxs)(`div`, {
                                    className: `mt-5 d-grid w-100 gap-3 d-md-flex justify-content-md-between`,
                                    children: [
                                      (0, G.jsxs)(re, {
                                        hidden: !_,
                                        'data-testid': `go-to-dashboard-button`,
                                        variant: `tertiary`,
                                        onClick: () => {
                                          Z();
                                        },
                                        children: [
                                          (0, G.jsx)(`i`, {
                                            className: `icon-close me-1`,
                                            'aria-hidden': `true`,
                                          }),
                                          `Cancel`,
                                        ],
                                      }),
                                      (0, G.jsx)(A, {
                                        'data-testid': `save-button`,
                                        onClick: () => {
                                          Q();
                                        },
                                        className: `ms-md-auto`,
                                        children: `Save and continue`,
                                      }),
                                    ],
                                  }),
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
      ((K.displayName = `servicesweoffer`),
        (K.__docgenInfo = {
          description: `Lists the services available through the portal.`,
          displayName: `servicesweoffer`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/services-we-offer/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (a(),
      q(),
      n(),
      ({ expect: J, waitFor: Y } = __STORYBOOK_MODULE_TEST__),
      (X = o.meta({
        title: `Routes/ServicesWeOffer`,
        component: K,
        decorators: [s],
        parameters: {
          layout: `fullscreen`,
          portal: {
            initialEntries: [`/services-we-offer`],
            accountDetails: { userProfile: { services: [] } },
          },
        },
      })),
      (Z = X.story({
        play: async ({ canvasElement: e }) => {
          await Y(() =>
            J(e.querySelector(`[aria-live="off"]`)).toHaveAttribute(
              `aria-busy`,
              `false`,
            ),
          );
        },
      })),
      (Q = [`Default`]),
      (Z.input.parameters = {
        ...Z.input.parameters,
        docs: {
          ...Z.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    await waitFor(() => expect(canvasElement.querySelector('[aria-live="off"]')).toHaveAttribute('aria-busy', 'false'));
  }
})`,
            ...Z.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
$();
export { Z as Default, Q as __namedExportsOrder };

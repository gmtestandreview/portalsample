'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import {
  c as a,
  f as o,
  g as s,
  p as c,
  t as l,
} from './react-runtime-CRRwjgl8.js';
import {
  D as u,
  E as d,
  I as f,
  L as p,
  M as m,
  N as h,
  O as g,
  c as _,
  k as v,
  s as y,
} from './ui-CQTUr4_P.js';
import { n as b, t as x } from './useHtmlTitle-BpYmpedM.js';
import { n as S, t as C } from './useBodyClass-2A_FMJQt.js';
import { n as w, t as T } from './hooks-U-__0z3o.js';
import { n as E, t as D } from './types-DELf2zEt.js';
import { n as O, t as k } from './sessionStorageCache-QAxaqva5.js';
import { n as A, p as j } from './helperFunctions-o35Al9dn.js';
import { n as M, t as N } from './FormBanner-KnPp25KL.js';
var P, F;
function I() {
  return (I = e(() => {
    (v(),
      _(),
      u(),
      p(),
      h(),
      a(),
      x(),
      C(),
      T(),
      M(),
      j(),
      O(),
      E(),
      (P = s()),
      (F = () => {
        let e = w(),
          { id: t } = c(),
          n = o();
        (b(
          `Application for Pattern/type approval created successfully | NMI Services portal`,
        ),
          S(`application-created`));
        let r = e?.details;
        function i() {
          (k().setItem(D.Requests, `set-tabop-after-save`), n(`/dashboard-ta`));
        }
        return (0, P.jsxs)(P.Fragment, {
          children: [
            (0, P.jsx)(N, {
              title: `Pattern/type approval - Application`,
              showSaveAndExitButton: !1,
              refTitle: `Ref ID: ${t ?? ``}`,
              subTitle: A(r),
              showGoToDashboardButton: !0,
            }),
            (0, P.jsx)(d, {
              fluid: !0,
              id: `main`,
              role: `main`,
              className: `px-0`,
              tabIndex: -1,
              children: (0, P.jsx)(d, {
                className: `py-5`,
                children: (0, P.jsx)(y, {
                  className: `mb-5`,
                  children: (0, P.jsxs)(g, {
                    sm: 12,
                    md: 10,
                    lg: 8,
                    className: `mx-auto`,
                    children: [
                      (0, P.jsx)(`h1`, {
                        id: `page-title`,
                        tabIndex: -1,
                        children: `Your application has been submitted`,
                      }),
                      (0, P.jsxs)(f, {
                        variant: `success`,
                        'data-testid': `application-submit-success`,
                        role: `status`,
                        'aria-live': `polite`,
                        className: `d-flex mb-4`,
                        children: [
                          (0, P.jsx)(`div`, {
                            className: `d-flex justify-content-center justify-content-md-start mb-3 mb-md-0`,
                            children: (0, P.jsx)(`div`, {
                              className: `bgCircle mb-3 me-3`,
                              children: (0, P.jsx)(`i`, {
                                className: `icon-tick`,
                                'aria-hidden': `true`,
                              }),
                            }),
                          }),
                          (0, P.jsxs)(`div`, {
                            children: [
                              (0, P.jsx)(`h2`, {
                                className: `h4 mb-1`,
                                children: `Application submitted`,
                              }),
                              (0, P.jsxs)(`p`, {
                                children: [
                                  `Your application reference number is: `,
                                  (0, P.jsx)(`strong`, { children: t }),
                                ],
                              }),
                              (0, P.jsxs)(`p`, {
                                children: [
                                  `This is a temporary number used to track your application while it's being reviewed.`,
                                  (0, P.jsx)(`br`, {}),
                                  `Once the application has been processed, your application will be given a permanent reference number.`,
                                ],
                              }),
                              (0, P.jsx)(`div`, {
                                className: `d-grid d-md-block mb-2`,
                                children: (0, P.jsx)(m, {
                                  'data-testid': `go-to-dashboard-button`,
                                  onClick: () => {
                                    i();
                                  },
                                  className: `btn btn-secondary`,
                                  children: `Go to dashboard`,
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, P.jsx)(`p`, {
                        children: `We've received your application for pattern approval.`,
                      }),
                      (0, P.jsx)(`p`, {
                        children: `A confirmation email has been sent to you, including a copy of your submitted information.`,
                      }),
                      (0, P.jsxs)(`p`, {
                        children: [
                          `You can track the progress of your application from your Pattern Approval `,
                          (0, P.jsx)(l, {
                            onClick: () => {
                              k().setItem(D.Requests, `set-tabop-after-save`);
                            },
                            to: `/dashboard-ta`,
                            children: `dashboard`,
                          }),
                          `.`,
                        ],
                      }),
                    ],
                  }),
                }),
              }),
            }),
          ],
        });
      }));
    try {
      ((F.displayName = `created`),
        (F.__docgenInfo = {
          description: `Shows the confirmation page after a pattern approval application is submitted.`,
          displayName: `created`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/ta/created/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (n(),
      I(),
      t(),
      (L = s()),
      ({ expect: R } = __STORYBOOK_MODULE_TEST__),
      (z = `set-tabop-after-save`),
      (B = `TA-2024-000789`),
      (V = () => (0, L.jsx)(`h1`, { children: `Pattern approval dashboard` })),
      (H = r.meta({
        title: `Routes/TypeApproval/Created`,
        component: F,
        decorators: [i],
        beforeEach: () => (
          globalThis.sessionStorage.removeItem(z),
          () => {
            globalThis.sessionStorage.removeItem(z);
          }
        ),
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            routePath: `/ta/type-approval-success/:id/*`,
            initialEntries: [`/ta/type-approval-success/${B}`],
            destinationRoutes: [
              { path: `/dashboard-ta`, element: (0, L.jsx)(V, {}) },
            ],
          },
        },
      })),
      (U = H.story({
        play: async ({ canvas: e }) => {
          (await R(
            await e.findByRole(`heading`, {
              name: `Your application has been submitted`,
            }),
          ).toBeVisible(),
            await R(e.getByText(B)).toBeVisible(),
            await R(e.getByText(`Ref ID: ${B}`)).toBeVisible());
        },
      })),
      (W = H.story({
        play: async ({ canvas: e, userEvent: t }) => {
          (await t.click(await e.findByTestId(`go-to-dashboard-button`)),
            await R(
              await e.findByRole(`heading`, {
                name: `Pattern approval dashboard`,
              }),
            ).toBeVisible(),
            await R(globalThis.sessionStorage.getItem(z)).toBe(
              JSON.stringify(`requests`),
            ));
        },
      })),
      (G = H.story({
        play: async ({ canvas: e, userEvent: t }) => {
          (await t.click(await e.findByRole(`link`, { name: `dashboard` })),
            await R(
              await e.findByRole(`heading`, {
                name: `Pattern approval dashboard`,
              }),
            ).toBeVisible(),
            await R(globalThis.sessionStorage.getItem(z)).toBe(
              JSON.stringify(`requests`),
            ));
        },
      })),
      (K = [`SubmittedReference`, `DashboardButton`, `DashboardLink`]),
      (U.input.parameters = {
        ...U.input.parameters,
        docs: {
          ...U.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      name: 'Your application has been submitted'
    })).toBeVisible();
    await expect(canvas.getByText(SUBMITTED_REFERENCE)).toBeVisible();
    await expect(canvas.getByText(\`Ref ID: \${SUBMITTED_REFERENCE}\`)).toBeVisible();
  }
})`,
            ...U.input.parameters?.docs?.source,
          },
        },
      }),
      (W.input.parameters = {
        ...W.input.parameters,
        docs: {
          ...W.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(await canvas.findByTestId('go-to-dashboard-button'));
    await expect(await canvas.findByRole('heading', {
      name: 'Pattern approval dashboard'
    })).toBeVisible();
    await expect(globalThis.sessionStorage.getItem(TAB_AFTER_SAVE_KEY)).toBe(JSON.stringify('requests'));
  }
})`,
            ...W.input.parameters?.docs?.source,
          },
        },
      }),
      (G.input.parameters = {
        ...G.input.parameters,
        docs: {
          ...G.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(await canvas.findByRole('link', {
      name: 'dashboard'
    }));
    await expect(await canvas.findByRole('heading', {
      name: 'Pattern approval dashboard'
    })).toBeVisible();
    await expect(globalThis.sessionStorage.getItem(TAB_AFTER_SAVE_KEY)).toBe(JSON.stringify('requests'));
  }
})`,
            ...G.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
q();
export {
  W as DashboardButton,
  G as DashboardLink,
  U as SubmittedReference,
  K as __namedExportsOrder,
};

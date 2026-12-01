'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  a as t,
  d as n,
  f as r,
  ht as i,
  n as a,
  pt as o,
  r as s,
  s as c,
  u as l,
} from './iframe-CffCyD2k.js';
import {
  c as u,
  g as d,
  n as f,
  u as ee,
  y as p,
} from './react-runtime-CRRwjgl8.js';
import { _ as m, d as te, g as h, l as ne, t as g } from './auth-D86Cnsxy.js';
import {
  I as re,
  L as _,
  M as v,
  N as y,
  g as b,
  h as x,
} from './ui-CQTUr4_P.js';
import { n as S, t as ie } from './ButtonGroup-C7Ij1R8A.js';
import { n as ae, t as oe } from './PrimaryButton-CmBKod6n.js';
import { i as se, r as ce } from './Footer-DEoxhGYF.js';
import { i as le, r as ue, t as de } from './hooks-U-__0z3o.js';
import { a as fe, l as pe, r as me } from './notification-Cmv39Nl4.js';
import { c as he, s as ge } from './utils-Dql9EB1N.js';
import { n as _e, t as ve } from './silentRequest-DpZYktsX.js';
import { n as ye, t as be } from './backToTopButton-DsYvw7Ro.js';
import {
  a as xe,
  i as Se,
  n as Ce,
  o as we,
  r as Te,
  t as Ee,
} from './Layout-D_6gteO6.js';
import { n as De, t as C } from './enums-Xsx6qo-J.js';
import {
  i as Oe,
  n as ke,
  r as w,
  t as Ae,
} from './RFQDeleteModal-BDPhRfuR.js';
import { n as je, t as Me } from './accountContextHelpers-D-jn4rKU.js';
var T;
function E() {
  return (E = e(() => {
    T = { TermsVersion: `1` };
  }))();
}
var D, O, k, A, j, M, N, P, F;
function Ne() {
  return (Ne = e(() => {
    (m(),
      g(),
      (D = p()),
      _(),
      y(),
      b(),
      de(),
      ae(),
      S(),
      se(),
      i(),
      ve(),
      E(),
      ge(),
      (O = d()),
      (k = (e) => {
        let { userName: t } = e;
        return (0, O.jsx)(O.Fragment, {
          children: t ? `Welcome, ${t}` : `Welcome`,
        });
      }),
      (A = () =>
        (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsx)(`p`, {
              children: `Before you begin, please read and agree to the NMI Services portal terms of use.`,
            }),
            (0, O.jsx)(`h3`, {
              'data-testid': `termsofuse-heading`,
              children: `Terms of use`,
            }),
            (0, O.jsx)(ce, {}),
            (0, O.jsx)(`p`, {
              children: `Please accept the Terms of use to continue. Alternatively, you may close your web browser session if you do not wish to continue.`,
            }),
          ],
        })),
      (j = (e) => {
        let { showError: t } = e;
        return t
          ? (0, O.jsxs)(re, {
              variant: `danger`,
              role: `alert`,
              'aria-live': `assertive`,
              className: `d-flex`,
              children: [
                (0, O.jsx)(`div`, {
                  className: `d-flex justify-content-center justify-content-md-start mb-3 mb-md-0`,
                  children: (0, O.jsx)(`div`, {
                    className: `bgCircle me-3`,
                    children: (0, O.jsx)(`i`, {
                      className: `icon-warning`,
                      'aria-hidden': `true`,
                    }),
                  }),
                }),
                (0, O.jsx)(`div`, {
                  children: (0, O.jsx)(`p`, {
                    className: `mb-3`,
                    children: `Error found trying to save terms and condition. Try again later!`,
                  }),
                }),
              ],
            })
          : null;
      }),
      (M = () =>
        (0, O.jsxs)(v, {
          'data-testid': `exit-portal-button`,
          href: `/sign-out`,
          variant: `tertiary`,
          className: `me-md-auto order-2 order-md-0`,
          children: [
            (0, O.jsx)(`i`, {
              className: `icon-back me-1`,
              'aria-hidden': `true`,
            }),
            ` Exit portal`,
          ],
        })),
      (N = (e) => {
        let { onClick: t } = e;
        return (0, O.jsx)(oe, {
          'data-testid': `agree-continue-button`,
          onClick: t,
          className: `ms-md-auto`,
          children: `Agree and continue`,
        });
      }),
      (P = (e) => {
        let { left: t, right: n } = e;
        return (0, O.jsx)(ie, { left: t, right: n });
      }),
      (F = () => {
        let [e, t] = (0, D.useState)(!1),
          { inProgress: n, accounts: r, instance: i } = te(),
          a = le(),
          s = ue(),
          c = async () => {
            if (n === h.None && r.length > 0) {
              let e = new o(),
                n = await i.acquireTokenSilent(_e(r[0]));
              e.setAuthToken(n.accessToken);
              try {
                (await e.acceptTermsAndCondition({
                  termsVersion: +T.TermsVersion,
                }),
                  s && s.setAgree());
              } catch {
                t(!0);
              }
            }
          },
          l = () => (0, O.jsx)(M, {}),
          u = () => (0, O.jsx)(N, { onClick: () => void c() });
        return (0, O.jsxs)(x, {
          size: `lg`,
          show: !a?.details?.userAcceptedTermsOfUse,
          enforceFocus: !a?.details?.userAcceptedTermsOfUse,
          'aria-live': `assertive`,
          'aria-atomic': `false`,
          tabIndex: -1,
          backdrop: `static`,
          keyboard: !1,
          'data-testid': `prompt-termsandcondition-modal`,
          'aria-labelledby': `modal-prompt-terms`,
          children: [
            (0, O.jsxs)(x.Header, {
              closeButton: !1,
              children: [
                (0, O.jsx)(j, { showError: e }),
                (0, O.jsxs)(x.Title, {
                  id: `modal-prompt-terms`,
                  as: `h2`,
                  children: [
                    (0, O.jsx)(k, {
                      userName: he(
                        a?.details?.givenName,
                        a?.details?.familyName,
                      ),
                    }),
                    (0, O.jsx)(`span`, {
                      className: `visually-hidden`,
                      children: ` (modal dialog)`,
                    }),
                  ],
                }),
              ],
            }),
            (0, O.jsx)(x.Body, { children: (0, O.jsx)(A, {}) }),
            (0, O.jsx)(x.Footer, {
              className: `d-inline`,
              children: (0, O.jsx)(P, { left: l, right: () => u() }),
            }),
          ],
        });
      }));
  }))();
}
var I, L, R;
function Pe() {
  return (Pe = e(() => {
    (g(),
      u(),
      (I = p()),
      de(),
      Me(),
      Ce(),
      Ne(),
      pe(),
      Oe(),
      we(),
      ye(),
      Te(),
      ke(),
      r(),
      De(),
      (L = d()),
      (R = (e) => {
        let { children: t, displayHeaderAndFooter: r } = e,
          i = ne(),
          a = je(le(), ue()),
          o = ee().pathname,
          { announcement: s } = Se(),
          [c, u] = (0, I.useState)(() => ({
            showBranchSelector: !!fe(),
            showRFQDeleteModal: !1,
            branchSelectionModalMode: C.SelectAndEditOrg,
          })),
          d = (0, I.useCallback)((e) => {
            u((t) => ({
              ...t,
              showBranchSelector: e,
              branchSelectionModalMode: C.SelectAndEditOrg,
            }));
          }, []),
          p = (0, I.useCallback)((e, t) => {
            u((n) => ({ ...n, showRFQDeleteModal: e, rfqId: t }));
          }, []),
          m = (0, I.useCallback)((e, t, n) => {
            u((r) => ({
              ...r,
              showBranchSelector: e,
              branchSelectionModalMode: C.RFQSelectOrg,
              rfqId: t,
              callingPath: n,
            }));
          }, []),
          te = (0, I.useMemo)(
            () => ({
              setShowBranchSelector: d,
              setShowRFQDeleteModal: p,
              setShowRFQSelectModal: m,
            }),
            [d, p, m],
          ),
          h =
            i &&
            a?.details?.defaultOrganisationId != null &&
            !a.details.accountCreationCompleted &&
            !o.includes(`create-account`),
          g =
            i &&
            !h &&
            a?.details?.accountContactCompleted === !1 &&
            !o.includes(`create-contact`) &&
            !o.includes(`create-account`),
          re =
            i &&
            a?.details?.accountCreationCompleted === !0 &&
            a.details.accountContactCompleted &&
            (o.includes(`create-account`) || o.includes(`create-contact`)),
          _ = i && a?.details?.userAcceptedTermsOfUse === !1,
          v =
            i &&
            a?.details?.userAcceptedTermsOfUse === !0 &&
            a.details.defaultOrganisationId == null &&
            a.details.accountContactCompleted &&
            !o.includes(`success-creating-account`),
          y = v || c.showBranchSelector,
          b = c.showRFQDeleteModal,
          x = (0, I.useMemo)(
            () =>
              v && !c.showBranchSelector
                ? {
                    ...c,
                    showBranchSelector: !0,
                    branchSelectionModalMode: C.SelectAndEditOrg,
                  }
                : c,
            [v, c],
          );
        (0, I.useEffect)(() => {
          o && o !== `/` && !o.includes(`dashboard`) && me();
        }, [o]);
        let S = y || b || _;
        return h
          ? (0, L.jsx)(f, { to: `/create-account` })
          : g
            ? (0, L.jsx)(f, { to: `/create-contact` })
            : re
              ? (0, L.jsx)(f, { to: `/` })
              : (0, L.jsx)(n.Provider, {
                  value: x,
                  children: (0, L.jsx)(l.Provider, {
                    value: te,
                    children: (0, L.jsx)(`div`, {
                      inert: S,
                      children: r
                        ? (0, L.jsxs)(Ee, {
                            children: [
                              t,
                              _ ? (0, L.jsx)(F, {}) : null,
                              y ? (0, L.jsx)(w, {}) : null,
                              b ? (0, L.jsx)(Ae, {}) : null,
                            ],
                          })
                        : (0, L.jsxs)(L.Fragment, {
                            children: [
                              t,
                              _ ? (0, L.jsx)(F, {}) : null,
                              y ? (0, L.jsx)(w, {}) : null,
                              (0, L.jsx)(be, {}),
                              (0, L.jsx)(`span`, {
                                className: `visually-hidden`,
                                role: `status`,
                                'aria-live': `polite`,
                                children: s,
                              }),
                              (0, L.jsx)(xe, {}),
                            ],
                          }),
                    }),
                  }),
                });
      }));
    try {
      ((R.displayName = `PreConditions`),
        (R.__docgenInfo = {
          description: `Checks the user's access and required conditions before portal navigation.`,
          displayName: `PreConditions`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/preConditions/PreConditions.tsx`,
          methods: [],
          props: {
            displayHeaderAndFooter: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/preConditions/PreConditions.tsx`,
                  name: `PreConditionsProps`,
                },
              ],
              description: ``,
              name: `displayHeaderAndFooter`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/preConditions/PreConditions.tsx`,
                name: `PreConditionsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var Fe, z, B, V, Ie, H, U, W, G, K, q, J, Y, X, Z, Q, Le;
function $() {
  return ($ = e(() => {
    (a(),
      t(),
      Pe(),
      (Fe = d()),
      ({
        within: z,
        expect: B,
        waitFor: V,
        screen: Ie,
        userEvent: H,
      } = __STORYBOOK_MODULE_TEST__),
      (U = {
        accountCreationCompleted: !0,
        accountContactCompleted: !0,
        userAcceptedTermsOfUse: !0,
        defaultOrganisationId: `org-1`,
      }),
      (W = { current: { requests: [], agreeCount: 0 } }),
      (G = (e) => (t, n) => {
        let r;
        return (
          (r =
            typeof t == `string` ? t : t instanceof URL ? t.toString() : t.url),
          W.current.requests.push({
            method: n?.method ?? `GET`,
            url: r,
            body: typeof n?.body == `string` ? JSON.parse(n.body) : null,
          }),
          Promise.resolve(new Response(``, { status: e }))
        );
      }),
      (K = (e) => ({
        initialEntries: [`/dashboard`],
        accountDetails: {
          ...U,
          userAcceptedTermsOfUse: !1,
          givenName: `Taylor`,
          familyName: `Nguyen`,
        },
        accountDispatch: {
          setAgree: () => {
            W.current.agreeCount += 1;
          },
        },
        fetch: G(e),
      })),
      (q = s.meta({
        title: `Routes/PreConditions`,
        component: R,
        decorators: [c],
        beforeEach() {
          return (
            (W.current = { requests: [], agreeCount: 0 }),
            () => {
              W.current = { requests: [], agreeCount: 0 };
            }
          );
        },
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            initialEntries: [`/dashboard`],
            accountDetails: U,
          },
        },
        args: {
          displayHeaderAndFooter: !0,
          children: (0, Fe.jsx)(`div`, {
            'data-testid': `protected-content`,
            children: `Protected dashboard content`,
          }),
        },
      })),
      (J = q.story({
        play: async ({ canvasElement: e }) => {
          let t = z(e);
          (await B(t.getByTestId(`protected-content`)).toBeVisible(),
            await B(t.getByText(`Protected dashboard content`)).toBeVisible(),
            await V(() =>
              B(t.getByRole(`status`)).toHaveTextContent(
                /^Navigated to .* page\.$/,
              ),
            ));
        },
      })),
      (Y = async () => {
        let e = await Ie.findByTestId(`prompt-termsandcondition-modal`),
          t = e.closest(`[role="dialog"]`);
        if ((await B(t).not.toBeNull(), !(t instanceof HTMLElement)))
          throw TypeError(`Terms and conditions dialog was not rendered`);
        return (
          await V(() => B(t).toBeVisible()), await B(e).toBeInTheDocument(), t
        );
      }),
      (X = (e) =>
        V(() =>
          B(z(e).getByRole(`status`, { hidden: !0 })).toHaveTextContent(
            /^Navigated to .* page\.$/,
          ),
        )),
      (Z = q.story({
        args: { displayHeaderAndFooter: !1 },
        parameters: { portal: K(200) },
        play: async ({ canvasElement: e }) => {
          let t = await Y();
          (await B(
            z(t).getByRole(`heading`, { name: /welcome, taylor nguyen/i }),
          ).toBeVisible(),
            await B(
              z(t)
                .getByText(/exit portal/i)
                .closest(`a`),
            ).toHaveAttribute(`href`, `/sign-out`),
            await H.keyboard(`{Escape}`),
            await B(t).toBeVisible(),
            await B(W.current.requests).toEqual([]),
            await H.click(
              z(t).getByRole(`button`, { name: /agree and continue/i }),
            ),
            await V(() => B(W.current.agreeCount).toBe(1)),
            await B(W.current.requests).toEqual([
              {
                method: `PUT`,
                url: `/api/users/accept-terms`,
                body: { termsVersion: 1 },
              },
            ]),
            await X(e));
        },
      })),
      (Q = q.story({
        args: { displayHeaderAndFooter: !1 },
        parameters: { portal: K(500) },
        play: async ({ canvasElement: e }) => {
          let t = await Y();
          (await H.click(
            z(t).getByRole(`button`, { name: /agree and continue/i }),
          ),
            await B(await z(t).findByRole(`alert`)).toHaveTextContent(
              /error found trying to save terms and condition/i,
            ),
            await B(W.current.requests).toHaveLength(1),
            await B(W.current.agreeCount).toBe(0),
            await B(t).toBeVisible(),
            await X(e));
        },
      })),
      (Le = [
        `RendersProtectedContent`,
        `TermsOfUseAgree`,
        `TermsOfUseSaveFails`,
      ]),
      (J.input.parameters = {
        ...J.input.parameters,
        docs: {
          ...J.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId('protected-content')).toBeVisible();
    await expect(canvas.getByText('Protected dashboard content')).toBeVisible();

    // Both assertions above pass on the first render. The route announcement does not:
    // useRouteAccessibility starts it empty and fills it from a 100ms setTimeout, which
    // is what left PreConditions and Layout updating after the story had ended.
    await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent(/^Navigated to .* page\\.$/));
  }
})`,
            ...J.input.parameters?.docs?.source,
          },
        },
      }),
      (Z.input.parameters = {
        ...Z.input.parameters,
        docs: {
          ...Z.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    displayHeaderAndFooter: false
  },
  parameters: {
    portal: termsGate(200)
  },
  play: async ({
    canvasElement
  }) => {
    const dialog = await findTermsDialog();
    await expect(within(dialog).getByRole('heading', {
      name: /welcome, taylor nguyen/i
    })).toBeVisible();
    await expect(within(dialog).getByText(/exit portal/i).closest('a')).toHaveAttribute('href', '/sign-out');

    // keyboard={false}: Escape must not dismiss the terms gate
    await userEvent.keyboard('{Escape}');
    await expect(dialog).toBeVisible();
    await expect(observed.current.requests).toEqual([]);
    await userEvent.click(within(dialog).getByRole('button', {
      name: /agree and continue/i
    }));
    await waitFor(() => expect(observed.current.agreeCount).toBe(1));
    await expect(observed.current.requests).toEqual([{
      method: 'PUT',
      url: '/api/users/accept-terms',
      body: {
        termsVersion: 1
      }
    }]);
    await settleRouteAnnouncement(canvasElement);
  }
})`,
            ...Z.input.parameters?.docs?.source,
          },
        },
      }),
      (Q.input.parameters = {
        ...Q.input.parameters,
        docs: {
          ...Q.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    displayHeaderAndFooter: false
  },
  parameters: {
    portal: termsGate(500)
  },
  play: async ({
    canvasElement
  }) => {
    const dialog = await findTermsDialog();
    await userEvent.click(within(dialog).getByRole('button', {
      name: /agree and continue/i
    }));
    await expect(await within(dialog).findByRole('alert')).toHaveTextContent(/error found trying to save terms and condition/i);
    await expect(observed.current.requests).toHaveLength(1);
    await expect(observed.current.agreeCount).toBe(0);
    await expect(dialog).toBeVisible();
    await settleRouteAnnouncement(canvasElement);
  }
})`,
            ...Q.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
$();
export {
  J as RendersProtectedContent,
  Z as TermsOfUseAgree,
  Q as TermsOfUseSaveFails,
  Le as __namedExportsOrder,
};

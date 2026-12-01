'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  _t as t,
  a as n,
  f as r,
  gt as i,
  ht as a,
  n as o,
  p as s,
  pt as c,
  q as l,
  r as u,
  s as ee,
} from './iframe-CffCyD2k.js';
import { g as d } from './react-runtime-CRRwjgl8.js';
import { o as f, s as p } from './browser-X-SPwIES.js';
import { n as m, t as te } from './types-ByCYDKcu.js';
import { d as h, t as g } from './auth-D86Cnsxy.js';
import { n as _, t as v } from './types-Bt4vXtWh.js';
import { n as y, t as b } from './useHtmlTitle-BpYmpedM.js';
import { n as x, t as S } from './useBodyClass-2A_FMJQt.js';
import { i as ne, r as re, t as ie } from './hooks-U-__0z3o.js';
import { l as ae, u as C } from './notification-Cmv39Nl4.js';
import {
  a as oe,
  i as se,
  o as ce,
  r as le,
  t as ue,
} from './accountContactWizardProps-C3XB9X6q.js';
import {
  a as de,
  i as fe,
  l as pe,
  n as me,
  r as he,
  t as ge,
  u as _e,
} from './accountWizardProps-Cl5ziMxz.js';
import { n as ve, t as w } from './accountContextHelpers-D-jn4rKU.js';
import { n as T, t as E } from './organisationDetails-DZOaMVRj.js';
function D() {
  return (D = e(() => {
    pe();
  }))();
}
var O, k, A, j, M;
function N() {
  return (N = e(() => {
    (a(),
      _(),
      ae(),
      m(),
      D(),
      fe(),
      le(),
      (O = (e, t) =>
        de(
          e,
          t,
          (e, t) => e.getBranchDetails(t),
          `There was an error retrieving your organisation and contact details.`,
        )),
      (k = (e, t, n) => {
        e.name !== void 0 &&
          e.isDefaultOrganisation === !0 &&
          t &&
          (t.setOrganisationAndBranch(
            e.name,
            e.businessOrTradingName ?? ``,
            e.branchOrLocationName ?? ``,
          ),
          t.setDefaultOrganisationId(
            n.defaultOrganisationId,
            n.organisation?.crmGuid,
          ));
      }),
      (A = (e, t) => {
        (e.status === te.PreconditionFailed
          ? C({
              message: `This branch/location name already exists. Please enter a unique branch/location name.`,
              severity: v.Error,
            })
          : C({
              message: `There was an error saving your branch/location details.`,
              severity: v.Error,
            }),
          t());
      }),
      (j = (e, t, n, r) => async (i, a, o) => {
        if (e.length > 0)
          try {
            let { client: a, accessToken: s } = await me(e, t);
            await a.completeBranchAdd({ formStep: { ...i } }, o);
            let l = new c();
            l.setAuthToken(s);
            let u = await l.signIn({});
            (k(i, n, u),
              C({
                message: `Your branch/location details have been successfully saved.`,
                severity: v.Success,
              }),
              r());
          } catch (e) {
            A(e, r);
          }
        else
          throw Error(
            `There was an error saving your branch/location details.`,
          );
      }),
      (M = (e, t, n, r, i) => ({
        initialValues: he(),
        stepStatuses: n,
        loadStepValues: O(e, t),
        location: `/`,
        title: `Organisation`,
        hidingFields: ge(() => !1),
        validateHard: _e,
        onSaveAndNext: j(e, t, r, i),
        bannerTitle: `Add branch or location`,
        discard: ue,
        getRedirectionLocationOnError: se,
      })));
  }))();
}
var P, F, I, L;
function R() {
  return (R = e(() => {
    (g(),
      ce(),
      N(),
      b(),
      S(),
      a(),
      w(),
      ie(),
      r(),
      T(),
      (P = d()),
      (F = {
        locationOnCompletion: `/`,
        lastStepNextButtonTitle: `Save and close`,
        canSaveDraft: !1,
        confirmationOnSubmission: {
          modalTitle: `Add branch or location confirmation`,
          modalBodyText: `Are you sure you want to add this branch/location?`,
          yesButtonTitle: `Yes, submit`,
          noButtonTitle: `No, cancel`,
        },
      }),
      (I = [{ status: l.NotStarted }]),
      (L = () => {
        let { accounts: e, instance: t } = h(),
          n = s(),
          r = ve(ne(), re());
        return (
          y(`Add branch or location | NMI Services portal`),
          x(`wizard`),
          (0, P.jsx)(oe, {
            wizard: F,
            step: M(e, t, I, r, () => n?.setShowBranchSelector(!0)),
            children: (0, P.jsx)(E, {}),
          })
        );
      }));
    try {
      ((L.displayName = `addBranch`),
        (L.__docgenInfo = {
          description: `Provides the wizard for adding a branch or location to an organisation.`,
          displayName: `addBranch`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/account/addBranch/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (t(),
      p(),
      o(),
      R(),
      n(),
      (z = d()),
      ({ expect: B, waitFor: V, within: H } = __STORYBOOK_MODULE_TEST__),
      (U = `Save and close`),
      (W = `Add branch or location confirmation`),
      (G = {
        id: 7,
        abn: `12345678901`,
        name: `Calibration Services Pty Ltd`,
        businessOrTradingName: `Calibration Services`,
        branchOrLocationName: `Melbourne Laboratory`,
        businessWebsiteAddress: `https://example.gov.au`,
        isDefaultOrganisation: !1,
        streetAddress: {
          line1: `2 Example Street`,
          suburb: `Melbourne`,
          state: `VIC`,
          postcode: `3000`,
          isManuallyEntered: !0,
        },
        postalAddressSameAsStreetAddress: !0,
        contact: {},
        status: `NotStarted`,
      }),
      (K = {
        observed: {
          savedBodies: [],
          signInCount: 0,
          branchSelectorRequests: [],
        },
      }),
      (q = () => {
        K.observed = {
          savedBodies: [],
          signInCount: 0,
          branchSelectorRequests: [],
        };
      }),
      (J = () => [
        i.get(`/api/forms/accounts/branch`, () =>
          f.json({ id: 7, stepValues: G }),
        ),
        i.put(
          `/api/forms/accounts/branch-add/complete`,
          async ({ request: e }) => (
            K.observed.savedBodies.push(await e.json()),
            new f(null, { status: 204 })
          ),
        ),
        i.post(
          `/api/users/sign-in`,
          () => (
            (K.observed.signInCount += 1),
            f.json({ defaultOrganisationId: 7 })
          ),
        ),
      ]),
      (Y = u.meta({
        title: `Routes/Account/AddBranch`,
        component: L,
        decorators: [ee],
        beforeEach: () => (q(), q),
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            routePath: `/add-branch/*`,
            initialEntries: [`/add-branch`],
            destinationRoutes: [
              {
                path: `/`,
                element: (0, z.jsx)(`h1`, { children: `Home destination` }),
              },
            ],
            modalDispatch: {
              setShowBranchSelector: (e) => {
                K.observed.branchSelectorRequests.push(e);
              },
            },
          },
        },
      })),
      (X = Y.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(...J());
        },
        play: async ({ canvas: e }) => {
          (await B(
            await e.findByDisplayValue(`Melbourne Laboratory`),
          ).toBeVisible(),
            await B(e.getByRole(`button`, { name: U })).toBeEnabled());
        },
      })),
      (Z = Y.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(...J());
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByDisplayValue(`Melbourne Laboratory`),
            await t.click(await e.findByRole(`button`, { name: U })));
          let n = await H(document.body).findByRole(`dialog`, { name: W });
          (await t.click(H(n).getByRole(`button`, { name: `No, cancel` })),
            await V(() =>
              B(H(document.body).queryByRole(`dialog`)).not.toBeInTheDocument(),
            ),
            await B(K.observed.savedBodies).toHaveLength(0),
            await t.click(await e.findByRole(`button`, { name: U })),
            await t.click(
              H(
                await H(document.body).findByRole(`dialog`, { name: W }),
              ).getByRole(`button`, { name: `Yes, submit` }),
            ),
            await B(
              await e.findByRole(`heading`, { name: `Home destination` }),
            ).toBeVisible(),
            await B(K.observed.savedBodies).toHaveLength(1),
            await B(K.observed.savedBodies[0]).toEqual({ formStep: G }),
            await B(K.observed.signInCount).toBe(1),
            await B(K.observed.branchSelectorRequests).toEqual([!0]));
        },
      })),
      (Q = [`LoadsBranchForm`, `ConfirmationCancelThenConfirmAdds`]),
      (X.input.parameters = {
        ...X.input.parameters,
        docs: {
          ...X.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    docs: {
      story: {
        inline: false
      }
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(...branchHandlers());
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByDisplayValue('Melbourne Laboratory')).toBeVisible();
    await expect(canvas.getByRole('button', {
      name: SAVE_BUTTON_NAME
    })).toBeEnabled();
  }
})`,
            ...X.input.parameters?.docs?.source,
          },
        },
      }),
      (Z.input.parameters = {
        ...Z.input.parameters,
        docs: {
          ...Z.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    docs: {
      story: {
        inline: false
      }
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(...branchHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByDisplayValue('Melbourne Laboratory');
    await userEvent.click(await canvas.findByRole('button', {
      name: SAVE_BUTTON_NAME
    }));
    const dialog = await within(document.body).findByRole('dialog', {
      name: CONFIRMATION_TITLE
    });
    await userEvent.click(within(dialog).getByRole('button', {
      name: 'No, cancel'
    }));
    await waitFor(() => expect(within(document.body).queryByRole('dialog')).not.toBeInTheDocument());
    await expect(state.observed.savedBodies).toHaveLength(0);
    await userEvent.click(await canvas.findByRole('button', {
      name: SAVE_BUTTON_NAME
    }));
    await userEvent.click(within(await within(document.body).findByRole('dialog', {
      name: CONFIRMATION_TITLE
    })).getByRole('button', {
      name: 'Yes, submit'
    }));
    await expect(await canvas.findByRole('heading', {
      name: 'Home destination'
    })).toBeVisible();
    await expect(state.observed.savedBodies).toHaveLength(1);
    await expect(state.observed.savedBodies[0]).toEqual({
      formStep: branchStepValues
    });
    await expect(state.observed.signInCount).toBe(1);
    await expect(state.observed.branchSelectorRequests).toEqual([true]);
  }
})`,
            ...Z.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
$();
export {
  Z as ConfirmationCancelThenConfirmAdds,
  X as LoadsBranchForm,
  Q as __namedExportsOrder,
};

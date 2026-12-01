'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  _t as t,
  a as n,
  gt as r,
  ht as i,
  n as a,
  q as o,
  r as s,
  s as c,
} from './iframe-CffCyD2k.js';
import { g as l } from './react-runtime-CRRwjgl8.js';
import { o as u, s as ee } from './browser-X-SPwIES.js';
import { d, t as te } from './auth-D86Cnsxy.js';
import { n as ne, t as re } from './useHtmlTitle-BpYmpedM.js';
import { n as ie, t as f } from './useBodyClass-2A_FMJQt.js';
import { i as p, r as m, t as h } from './hooks-U-__0z3o.js';
import { n as g, t as _ } from './accountDetails-BD7QfxpY.js';
import {
  a as v,
  i as y,
  n as b,
  o as x,
  r as S,
} from './accountContactWizardProps-C3XB9X6q.js';
import {
  a as C,
  c as w,
  i as T,
  l as ae,
  o as oe,
  r as se,
  s as ce,
  t as le,
} from './accountWizardProps-Cl5ziMxz.js';
import { n as E, t as D } from './accountContextHelpers-D-jn4rKU.js';
var O, k, A;
function j() {
  return (j = e(() => {
    (ae(),
      T(),
      S(),
      (O = (e, t) =>
        C(
          e,
          t,
          (e, t) => e.getNewAccountDetails(t),
          `There was an error retrieving your organisation and contact details.`,
        )),
      (k = (e, t, n) => async (r, i, a) => {
        (oe(
          e,
          `There was an error saving your organisation and contact details.`,
        ),
          await ce(e, t, r, a),
          n?.setOrganisationAndBranch(
            r.name ?? ``,
            r.businessOrTradingName ?? ``,
            r.branchOrLocationName ?? ``,
          ),
          n?.setCompleted());
      }),
      (A = (e, t, n, r) => ({
        initialValues: se(),
        stepStatuses: n,
        loadStepValues: O(e, t),
        location: `/`,
        title: `Organisation`,
        hidingFields: le((e) => e.isDefaultOrganisation === !0),
        validateHard: w,
        onSaveAndNext: k(e, t, r),
        bannerTitle: `Create portal account`,
        discard: b,
        getRedirectionLocationOnError: y,
      })));
  }))();
}
var M, N, P, F;
function I() {
  return (I = e(() => {
    (te(),
      x(),
      g(),
      j(),
      re(),
      f(),
      i(),
      D(),
      h(),
      (M = l()),
      (N = {
        locationOnCompletion: `/success-creating-account`,
        lastStepNextButtonTitle: `Create account`,
        canSaveDraft: !1,
        confirmationOnSubmission: {
          modalTitle: `Create account confirmation`,
          modalBodyText: `Are you sure you want to create this account?`,
          yesButtonTitle: `Yes, submit`,
          noButtonTitle: `No, cancel`,
        },
      }),
      (P = [{ status: o.NotStarted }]),
      (F = () => {
        let { accounts: e, instance: t } = d(),
          n = E(p(), m());
        return (
          ne(`Create portal account | NMI Services portal`),
          ie(`wizard`),
          (0, M.jsx)(v, {
            wizard: N,
            step: A(e, t, P, n),
            children: (0, M.jsx)(_, {}),
          })
        );
      }));
    try {
      ((F.displayName = `create`),
        (F.__docgenInfo = {
          description: `Provides the workflow for creating an organisation account.`,
          displayName: `create`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/account/create/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (t(),
      ee(),
      a(),
      I(),
      n(),
      (L = l()),
      ({ expect: R, waitFor: z, within: B } = __STORYBOOK_MODULE_TEST__),
      (V = (e) =>
        e
          .getAllByText(/is required|not a valid/)
          .filter((e) => e.classList.contains(`invalid-feedback`))
          .map((e) => e.textContent)),
      (H = `Create account`),
      (U = `Create account confirmation`),
      (W = {
        id: 11,
        abn: `12345678901`,
        name: `Calibration Services Pty Ltd`,
        businessOrTradingName: `Calibration Services`,
        branchOrLocationName: `Sydney Laboratory`,
        businessWebsiteAddress: `https://example.gov.au`,
        isDefaultOrganisation: !0,
        streetAddress: {
          line1: `1 Example Street`,
          suburb: `Sydney`,
          state: `NSW`,
          postcode: `2000`,
          isManuallyEntered: !0,
        },
        postalAddressSameAsStreetAddress: !0,
        contact: {},
        status: `NotStarted`,
      }),
      (G = {
        observed: {
          savedBodies: [],
          organisationAndBranch: [],
          completedCount: 0,
        },
      }),
      (K = () => {
        G.observed = {
          savedBodies: [],
          organisationAndBranch: [],
          completedCount: 0,
        };
      }),
      (q = (e) => [
        r.get(`/api/forms/accounts/create-account/new`, () =>
          u.json({ id: 11, stepValues: e }),
        ),
        r.put(
          `/api/forms/accounts/create-account/complete`,
          async ({ request: e }) => (
            G.observed.savedBodies.push(await e.json()),
            new u(null, { status: 204 })
          ),
        ),
      ]),
      (J = s.meta({
        title: `Routes/Account/Create`,
        component: F,
        decorators: [c],
        beforeEach: () => (K(), K),
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            routePath: `/create-account/*`,
            initialEntries: [`/create-account`],
            destinationRoutes: [
              {
                path: `/success-creating-account`,
                element: (0, L.jsx)(`h1`, {
                  children: `Account created destination`,
                }),
              },
            ],
            accountDispatch: {
              setOrganisationAndBranch: (e, t, n) => {
                G.observed.organisationAndBranch.push([e, t, n]);
              },
              setCompleted: () => {
                G.observed.completedCount += 1;
              },
            },
          },
        },
      })),
      (Y = J.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(...q({ ...W, streetAddress: {} }));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByDisplayValue(`Calibration Services`),
            await t.click(await e.findByRole(`button`, { name: H })),
            await R(
              await e.findByRole(`link`, {
                name: `Street address: Street address is required`,
              }),
            ).toBeVisible(),
            await R(
              B(document.body).queryByRole(`dialog`),
            ).not.toBeInTheDocument(),
            await R(G.observed.savedBodies).toHaveLength(0));
        },
      })),
      (X = J.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(...q(W));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByDisplayValue(`Calibration Services`),
            await t.click(await e.findByRole(`button`, { name: H })),
            await t.click(
              B(
                await B(document.body).findByRole(`dialog`, { name: U }),
              ).getByRole(`button`, { name: `Yes, submit` }),
            ),
            await R(
              await e.findByRole(`heading`, {
                name: `Account created destination`,
              }),
            ).toBeVisible(),
            await z(() => R(G.observed.savedBodies).toHaveLength(1)),
            await R(G.observed.savedBodies[0]).toEqual({
              formStep: {
                id: 11,
                abn: `12345678901`,
                name: `Calibration Services Pty Ltd`,
                businessOrTradingName: `Calibration Services`,
                branchOrLocationName: `Sydney Laboratory`,
                businessWebsiteAddress: `https://example.gov.au`,
                contact: {},
                streetAddress: W.streetAddress,
                postalAddressSameAsStreetAddress: !0,
                status: `NotStarted`,
              },
            }),
            await R(G.observed.organisationAndBranch).toEqual([
              [
                `Calibration Services Pty Ltd`,
                `Calibration Services`,
                `Sydney Laboratory`,
              ],
            ]),
            await R(G.observed.completedCount).toBe(1));
        },
      })),
      (Z = J.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(
            ...q({
              ...W,
              businessWebsiteAddress: `not a website`,
              streetAddress: {},
              postalAddressSameAsStreetAddress: !1,
              postalAddress: {},
            }),
          );
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByDisplayValue(`Calibration Services`),
            await t.click(await e.findByRole(`button`, { name: H })));
          let n = await e.findByRole(`textbox`, {
            name: `Business website address (optional)`,
          });
          (await z(() => R(n).toHaveAttribute(`aria-invalid`, `true`)),
            await R(n).toHaveAccessibleDescription(
              `Business website address is not a valid website address`,
            ));
          let r = e.getByRole(`combobox`, { name: `Address` }),
            i = e.getByRole(`combobox`, { name: `Postal address` });
          (await R(r).toHaveAttribute(`aria-invalid`, `true`),
            await R(r).toHaveAccessibleDescription(
              /Street address is required/,
            ),
            await R(i).toHaveAttribute(`aria-invalid`, `true`),
            await R(i).toHaveAccessibleDescription(
              /Postal address is required/,
            ));
          let a = V(e);
          await R(a).toEqual(
            R.arrayContaining([
              `Business website address is not a valid website address`,
              `Street address is required`,
              `Postal address is required`,
            ]),
          );
        },
      })),
      (Q = [
        `InvalidSubmitBlocksConfirmation`,
        `ConfirmCreatesAccount`,
        `InvalidSubmitShowsInlineFieldErrors`,
      ]),
      (Y.input.parameters = {
        ...Y.input.parameters,
        docs: {
          ...Y.input.parameters?.docs,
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
    msw.use(...accountHandlers({
      ...validStepValues,
      streetAddress: {}
    }));
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByDisplayValue('Calibration Services');
    await userEvent.click(await canvas.findByRole('button', {
      name: CREATE_BUTTON_NAME
    }));
    await expect(await canvas.findByRole('link', {
      name: 'Street address: Street address is required'
    })).toBeVisible();
    await expect(within(document.body).queryByRole('dialog')).not.toBeInTheDocument();
    await expect(state.observed.savedBodies).toHaveLength(0);
  }
})`,
            ...Y.input.parameters?.docs?.source,
          },
        },
      }),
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
    msw.use(...accountHandlers(validStepValues));
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByDisplayValue('Calibration Services');
    await userEvent.click(await canvas.findByRole('button', {
      name: CREATE_BUTTON_NAME
    }));
    await userEvent.click(within(await within(document.body).findByRole('dialog', {
      name: CONFIRMATION_TITLE
    })).getByRole('button', {
      name: 'Yes, submit'
    }));
    await expect(await canvas.findByRole('heading', {
      name: 'Account created destination'
    })).toBeVisible();
    await waitFor(() => expect(state.observed.savedBodies).toHaveLength(1));
    await expect(state.observed.savedBodies[0]).toEqual({
      formStep: {
        id: 11,
        abn: '12345678901',
        name: 'Calibration Services Pty Ltd',
        businessOrTradingName: 'Calibration Services',
        branchOrLocationName: 'Sydney Laboratory',
        businessWebsiteAddress: 'https://example.gov.au',
        contact: {},
        streetAddress: validStepValues.streetAddress,
        postalAddressSameAsStreetAddress: true,
        status: 'NotStarted'
      }
    });
    await expect(state.observed.organisationAndBranch).toEqual([['Calibration Services Pty Ltd', 'Calibration Services', 'Sydney Laboratory']]);
    await expect(state.observed.completedCount).toBe(1);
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
    msw.use(...accountHandlers({
      ...validStepValues,
      businessWebsiteAddress: 'not a website',
      streetAddress: {},
      postalAddressSameAsStreetAddress: false,
      postalAddress: {}
    }));
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByDisplayValue('Calibration Services');
    await userEvent.click(await canvas.findByRole('button', {
      name: CREATE_BUTTON_NAME
    }));
    const website = await canvas.findByRole('textbox', {
      name: 'Business website address (optional)'
    });
    await waitFor(() => expect(website).toHaveAttribute('aria-invalid', 'true'));
    await expect(website).toHaveAccessibleDescription('Business website address is not a valid website address');
    const street = canvas.getByRole('combobox', {
      name: 'Address'
    });
    const postal = canvas.getByRole('combobox', {
      name: 'Postal address'
    });
    await expect(street).toHaveAttribute('aria-invalid', 'true');
    await expect(street).toHaveAccessibleDescription(/Street address is required/);
    await expect(postal).toHaveAttribute('aria-invalid', 'true');
    await expect(postal).toHaveAccessibleDescription(/Postal address is required/);
    const inlineErrors = canvasElementErrors(canvas);
    await expect(inlineErrors).toEqual(expect.arrayContaining(['Business website address is not a valid website address', 'Street address is required', 'Postal address is required']));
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
  X as ConfirmCreatesAccount,
  Y as InvalidSubmitBlocksConfirmation,
  Z as InvalidSubmitShowsInlineFieldErrors,
  Q as __namedExportsOrder,
};

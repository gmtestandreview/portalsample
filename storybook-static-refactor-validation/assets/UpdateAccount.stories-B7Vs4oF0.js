'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  _t as t,
  a as n,
  gt as r,
  ht as i,
  n as a,
  q as ee,
  r as te,
  s as ne,
} from './iframe-CffCyD2k.js';
import { c as re, g as o, n as ie, p as ae } from './react-runtime-CRRwjgl8.js';
import { o as s, s as oe } from './browser-X-SPwIES.js';
import { n as c, t as se } from './types-ByCYDKcu.js';
import { d as l, t as ce } from './auth-D86Cnsxy.js';
import { n as u, t as d } from './types-Bt4vXtWh.js';
import { n as f, t as p } from './useHtmlTitle-BpYmpedM.js';
import { n as m, t as h } from './useBodyClass-2A_FMJQt.js';
import { i as le, r as ue, t as de } from './hooks-U-__0z3o.js';
import { d as g, l as fe } from './notification-Cmv39Nl4.js';
import {
  a as pe,
  i as me,
  o as he,
  r as ge,
  t as _e,
} from './accountContactWizardProps-C3XB9X6q.js';
import {
  a as ve,
  i as ye,
  l as be,
  o as xe,
  r as Se,
  s as Ce,
  t as _,
  u as v,
} from './accountWizardProps-Cl5ziMxz.js';
import { n as y, t as b } from './accountContextHelpers-D-jn4rKU.js';
import { n as x, t as S } from './organisationDetails-DZOaMVRj.js';
import { n as C, r as w } from './routeParams-cdPgUBSz.js';
function T() {
  return (T = e(() => {
    be();
  }))();
}
var E, D, O;
function k() {
  return (k = e(() => {
    (fe(),
      u(),
      c(),
      T(),
      ye(),
      ge(),
      (E = (e, t, n) =>
        ve(
          e,
          t,
          (e, t) => e.getAccountDetailsByOrgId(n, t),
          `There was an error retrieving your organisation details.`,
        )),
      (D = (e, t, n) => async (r, i, a) => {
        xe(e, `There was an error saving your organisation details.`);
        try {
          if (
            (await Ce(e, t, r, a),
            n?.setCompleted(),
            r.name !== void 0 && n?.details?.defaultOrganisationId === r.id)
          ) {
            let e = r.businessOrTradingName ?? ``,
              t = r.branchOrLocationName ?? ``;
            n?.setOrganisationAndBranch(r.name, e, t);
          }
          g({
            message: `Your organisation details have been successfully updated.`,
            severity: d.Success,
          });
        } catch (e) {
          let t = e;
          t &&
            (t.status === se.PreconditionFailed
              ? g({
                  message: `This branch/location name already exists. Please enter a unique branch/location name.`,
                  severity: d.Error,
                })
              : g({
                  message: `There was an error saving your organisation.`,
                  severity: d.Error,
                }));
        }
      }),
      (O = (e, t, n, r, i) => ({
        initialValues: Se(),
        stepStatuses: n,
        loadStepValues: E(e, t, i),
        location: `/`,
        title: `Organisation`,
        hidingFields: _((e) => e.isDefaultOrganisation === !0),
        validateHard: v,
        onSaveAndNext: D(e, t, r),
        bannerTitle: `Manage organisation`,
        discard: _e,
        getRedirectionLocationOnError: me,
      })));
  }))();
}
var A, j, M, N;
function P() {
  return (P = e(() => {
    (ce(),
      re(),
      he(),
      k(),
      b(),
      p(),
      h(),
      i(),
      de(),
      x(),
      w(),
      (A = o()),
      (j = {
        locationOnCompletion: `/`,
        lastStepNextButtonTitle: `Save and close`,
        canSaveDraft: !1,
        confirmationOnSubmission: {
          modalTitle: `Update organisation confirmation`,
          modalBodyText: `Are you sure you want to update this organisation?`,
          yesButtonTitle: `Yes, submit`,
          noButtonTitle: `No, cancel`,
        },
      }),
      (M = [{ status: ee.NotStarted }]),
      (N = () => {
        let { accounts: e, instance: t } = l(),
          { id: n } = ae(),
          r = y(le(), ue()),
          i = C(n);
        return (
          f(`Manage organisation | NMI Services portal`),
          m(`wizard`),
          i === null
            ? (0, A.jsx)(ie, { to: `/not-found`, replace: !0 })
            : (0, A.jsx)(pe, {
                wizard: j,
                step: O(e, t, M, r, i),
                children: (0, A.jsx)(S, {}),
              })
        );
      }));
    try {
      ((N.displayName = `update`),
        (N.__docgenInfo = {
          description: `Provides the workflow for editing an existing organisation account.`,
          displayName: `update`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/account/update/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (t(),
      oe(),
      a(),
      P(),
      n(),
      (F = o()),
      ({ expect: I, waitFor: L, within: R } = __STORYBOOK_MODULE_TEST__),
      (z = 42),
      (B = `Save and close`),
      (V = `Update organisation confirmation`),
      (H = {
        id: z,
        abn: `12345678901`,
        name: `Calibration Services Pty Ltd`,
        businessOrTradingName: `Calibration Services`,
        branchOrLocationName: `Sydney Laboratory`,
        businessWebsiteAddress: `https://example.gov.au`,
        isDefaultOrganisation: !1,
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
      (U = { observed: { loadedOrganisationIds: [], savedBodies: [] } }),
      (W = () => {
        U.observed = { loadedOrganisationIds: [], savedBodies: [] };
      }),
      (G = () => [
        r.get(
          `/api/forms/accounts/:organisationId`,
          ({ params: e }) => (
            U.observed.loadedOrganisationIds.push(e.organisationId),
            s.json({ id: z, stepValues: H })
          ),
        ),
        r.put(
          `/api/forms/accounts/create-account/complete`,
          async ({ request: e }) => (
            U.observed.savedBodies.push(await e.json()),
            new s(null, { status: 204 })
          ),
        ),
      ]),
      (K = te.meta({
        title: `Routes/Account/Update`,
        component: N,
        decorators: [ne],
        beforeEach: () => (W(), W),
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            routePath: `/update-organisation/:id/*`,
            initialEntries: [`/update-organisation/${z}`],
            destinationRoutes: [
              {
                path: `/`,
                element: (0, F.jsx)(`h1`, { children: `Home destination` }),
              },
              {
                path: `/not-found`,
                element: (0, F.jsx)(`h1`, {
                  children: `Not found destination`,
                }),
              },
            ],
          },
        },
      })),
      (q = K.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(...G());
        },
        play: async ({ canvas: e }) => {
          (await I(
            await e.findByDisplayValue(`Calibration Services`),
          ).toBeVisible(),
            await I(U.observed.loadedOrganisationIds).toEqual([String(z)]),
            await I(
              e.getByLabelText(`Business or Trading name (optional)`),
            ).toHaveValue(`Calibration Services`));
        },
      })),
      (J = K.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(...G());
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByDisplayValue(`Calibration Services`),
            await t.click(await e.findByRole(`button`, { name: B })));
          let n = await R(document.body).findByRole(`dialog`, { name: V });
          (await t.click(R(n).getByRole(`button`, { name: `No, cancel` })),
            await L(() =>
              I(R(document.body).queryByRole(`dialog`)).not.toBeInTheDocument(),
            ),
            await I(U.observed.savedBodies).toHaveLength(0),
            await t.click(await e.findByRole(`button`, { name: B })),
            await t.click(
              R(
                await R(document.body).findByRole(`dialog`, { name: V }),
              ).getByRole(`button`, { name: `Yes, submit` }),
            ),
            await I(
              await e.findByRole(`heading`, { name: `Home destination` }),
            ).toBeVisible(),
            await I(U.observed.savedBodies).toHaveLength(1),
            await I(U.observed.savedBodies[0]).toEqual({ formStep: H }));
        },
      })),
      (Y = K.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(...G());
        },
        play: async ({ canvas: e, userEvent: t }) => {
          await e.findByDisplayValue(`Calibration Services`);
          let n = e.getByRole(`checkbox`, { name: `Same as street address` });
          (await I(n).toBeChecked(),
            await I(
              e.queryByRole(`combobox`, { name: `Postal address` }),
            ).not.toBeInTheDocument(),
            await t.click(n),
            await I(
              await e.findByRole(`combobox`, { name: `Postal address` }),
            ).toBeVisible(),
            await t.click(n),
            await L(() =>
              I(
                e.queryByRole(`combobox`, { name: `Postal address` }),
              ).not.toBeInTheDocument(),
            ));
        },
      })),
      (X = K.story({
        parameters: {
          portal: { initialEntries: [`/update-organisation/not-a-number`] },
        },
        play: async ({ canvas: e }) => {
          (await I(
            await e.findByRole(`heading`, { name: `Not found destination` }),
          ).toBeVisible(),
            await I(U.observed.loadedOrganisationIds).toHaveLength(0));
        },
      })),
      (Z = K.story({
        parameters: { portal: { initialEntries: [`/update-organisation/0`] } },
        play: async ({ canvas: e }) => {
          (await I(
            await e.findByRole(`heading`, { name: `Not found destination` }),
          ).toBeVisible(),
            await I(U.observed.loadedOrganisationIds).toHaveLength(0));
        },
      })),
      (Q = [
        `LoadsOrganisationForEditing`,
        `ConfirmationCancelThenConfirmSaves`,
        `PostalAddressFollowsSameAsStreetToggle`,
        `MalformedIdIsNotFound`,
        `NonPositiveIdIsNotFound`,
      ]),
      (q.input.parameters = {
        ...q.input.parameters,
        docs: {
          ...q.input.parameters?.docs,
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
    msw.use(...accountHandlers());
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByDisplayValue('Calibration Services')).toBeVisible();
    await expect(state.observed.loadedOrganisationIds).toEqual([String(ORGANISATION_ID)]);
    await expect(canvas.getByLabelText('Business or Trading name (optional)')).toHaveValue('Calibration Services');
  }
})`,
            ...q.input.parameters?.docs?.source,
          },
        },
      }),
      (J.input.parameters = {
        ...J.input.parameters,
        docs: {
          ...J.input.parameters?.docs,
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
    msw.use(...accountHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByDisplayValue('Calibration Services');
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
      formStep: accountStepValues
    });
  }
})`,
            ...J.input.parameters?.docs?.source,
          },
        },
      }),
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
    msw.use(...accountHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByDisplayValue('Calibration Services');
    const sameAsStreet = canvas.getByRole('checkbox', {
      name: 'Same as street address'
    });
    await expect(sameAsStreet).toBeChecked();
    await expect(canvas.queryByRole('combobox', {
      name: 'Postal address'
    })).not.toBeInTheDocument();
    await userEvent.click(sameAsStreet);
    await expect(await canvas.findByRole('combobox', {
      name: 'Postal address'
    })).toBeVisible();
    await userEvent.click(sameAsStreet);
    await waitFor(() => expect(canvas.queryByRole('combobox', {
      name: 'Postal address'
    })).not.toBeInTheDocument());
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
    portal: {
      initialEntries: ['/update-organisation/not-a-number']
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      name: 'Not found destination'
    })).toBeVisible();
    await expect(state.observed.loadedOrganisationIds).toHaveLength(0);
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
    portal: {
      initialEntries: ['/update-organisation/0']
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      name: 'Not found destination'
    })).toBeVisible();
    await expect(state.observed.loadedOrganisationIds).toHaveLength(0);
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
  J as ConfirmationCancelThenConfirmSaves,
  q as LoadsOrganisationForEditing,
  X as MalformedIdIsNotFound,
  Z as NonPositiveIdIsNotFound,
  Y as PostalAddressFollowsSameAsStreetToggle,
  Q as __namedExportsOrder,
};

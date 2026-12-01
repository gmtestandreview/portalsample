'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  _t as t,
  a as n,
  gt as r,
  n as i,
  r as a,
  s as o,
} from './iframe-CffCyD2k.js';
import { g as s } from './react-runtime-CRRwjgl8.js';
import { o as c, s as l } from './browser-X-SPwIES.js';
import { r as u, t as d } from './accountContactWizardProps-C3XB9X6q.js';
import {
  i as f,
  n as p,
  r as m,
  t as h,
} from './contactWizardStepProps-DOPwQ-H6.js';
var g;
function _() {
  return (_ = e(() => {
    (u(), p(), (g = h({ bannerTitle: `My contact details`, discard: d })));
  }))();
}
var v, y, b;
function x() {
  return (x = e(() => {
    (f(),
      _(),
      (v = s()),
      (y = {
        locationOnCompletion: `/`,
        lastStepNextButtonTitle: `Save and close`,
        canSaveDraft: !1,
        confirmationOnSubmission: {
          modalTitle: `Update contact confirmation`,
          modalBodyText: `Are you sure you want to update this contact?`,
          yesButtonTitle: `Yes, submit`,
          noButtonTitle: `No, cancel`,
        },
      }),
      (b = () =>
        (0, v.jsx)(m, {
          pageTitle: `Update contact | NMI Services portal`,
          wizard: y,
          getStepProps: g,
        })));
    try {
      ((b.displayName = `update`),
        (b.__docgenInfo = {
          description: `Provides the workflow for editing an existing contact.`,
          displayName: `update`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/contact/update/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (t(),
      l(),
      i(),
      x(),
      n(),
      (S = s()),
      ({ expect: C, waitFor: w, within: T } = __STORYBOOK_MODULE_TEST__),
      (E = `Save and close`),
      (D = `Update contact confirmation`),
      (O = {
        contact: {
          id: 5,
          title: `Ms`,
          firstName: `Jordan`,
          lastName: `Rivera`,
          phone: `0200000000`,
          mobile: `0400000000`,
          email: `jordan.rivera@example.com`,
        },
        formStepStatus: `NotStarted`,
      }),
      (k = { observed: { savedBodies: [], contactCompletedCount: 0 } }),
      (A = () => {
        k.observed = { savedBodies: [], contactCompletedCount: 0 };
      }),
      (j = (e) => [
        r.get(`/api/contact/usercontact`, () => c.json(O)),
        r.put(
          `/api/contact/save-contact`,
          async ({ request: t }) => (
            k.observed.savedBodies.push(await t.json()),
            e === 204
              ? new c(null, { status: 204 })
              : c.json({ title: `Server error` }, { status: e })
          ),
        ),
      ]),
      (M = a.meta({
        title: `Routes/Contact/Update`,
        component: b,
        decorators: [o],
        beforeEach: () => (A(), A),
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            routePath: `/update-contact/*`,
            initialEntries: [`/update-contact`],
            destinationRoutes: [
              {
                path: `/`,
                element: (0, S.jsx)(`h1`, { children: `Home destination` }),
              },
            ],
            accountDispatch: {
              setContactCompleted: () => {
                k.observed.contactCompletedCount += 1;
              },
            },
          },
        },
      })),
      (N = async (e, t) => {
        let n = T(e);
        (await t.click(await n.findByRole(`button`, { name: E })),
          await t.click(
            T(
              await T(document.body).findByRole(`dialog`, { name: D }),
            ).getByRole(`button`, { name: `Yes, submit` }),
          ));
      }),
      (P = M.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(...j(204));
        },
        play: async ({ canvas: e }) => {
          (await C(await e.findByDisplayValue(`Jordan`)).toBeVisible(),
            await C(e.getByDisplayValue(`Rivera`)).toBeVisible(),
            await C(e.getByRole(`button`, { name: E })).toBeEnabled());
        },
      })),
      (F = M.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(...j(204));
        },
        play: async ({ canvasElement: e, userEvent: t }) => {
          let n = T(e);
          (await n.findByDisplayValue(`Jordan`),
            await t.click(await n.findByRole(`button`, { name: E })),
            await t.click(
              T(
                await T(document.body).findByRole(`dialog`, { name: D }),
              ).getByRole(`button`, { name: `No, cancel` }),
            ),
            await w(() =>
              C(T(document.body).queryByRole(`dialog`)).not.toBeInTheDocument(),
            ),
            await C(k.observed.savedBodies).toHaveLength(0),
            await N(e, t),
            await C(
              await n.findByRole(`heading`, { name: `Home destination` }),
            ).toBeVisible(),
            await C(k.observed.savedBodies).toHaveLength(1),
            await C(k.observed.savedBodies[0]).toEqual({ formStep: O }),
            await C(k.observed.contactCompletedCount).toBe(1));
        },
      })),
      (I = M.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(...j(500));
        },
        play: async ({ canvasElement: e, userEvent: t }) => {
          let n = T(e);
          (await n.findByDisplayValue(`Jordan`),
            await N(e, t),
            await C(
              await n.findByRole(`heading`, { name: `Home destination` }),
            ).toBeVisible(),
            await C(k.observed.savedBodies).toHaveLength(1),
            await C(k.observed.contactCompletedCount).toBe(0));
        },
      })),
      (L = [
        `LoadsExistingContact`,
        `ConfirmationCancelThenConfirmSaves`,
        `SaveFailureStillCompletes`,
      ]),
      (P.input.parameters = {
        ...P.input.parameters,
        docs: {
          ...P.input.parameters?.docs,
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
    msw.use(...contactHandlers(204));
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByDisplayValue('Jordan')).toBeVisible();
    await expect(canvas.getByDisplayValue('Rivera')).toBeVisible();
    await expect(canvas.getByRole('button', {
      name: SAVE_BUTTON_NAME
    })).toBeEnabled();
  }
})`,
            ...P.input.parameters?.docs?.source,
          },
        },
      }),
      (F.input.parameters = {
        ...F.input.parameters,
        docs: {
          ...F.input.parameters?.docs,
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
    msw.use(...contactHandlers(204));
  },
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    await canvas.findByDisplayValue('Jordan');
    await userEvent.click(await canvas.findByRole('button', {
      name: SAVE_BUTTON_NAME
    }));
    await userEvent.click(within(await within(document.body).findByRole('dialog', {
      name: CONFIRMATION_TITLE
    })).getByRole('button', {
      name: 'No, cancel'
    }));
    await waitFor(() => expect(within(document.body).queryByRole('dialog')).not.toBeInTheDocument());
    await expect(state.observed.savedBodies).toHaveLength(0);
    await confirmSave(canvasElement, userEvent);
    await expect(await canvas.findByRole('heading', {
      name: 'Home destination'
    })).toBeVisible();
    await expect(state.observed.savedBodies).toHaveLength(1);
    await expect(state.observed.savedBodies[0]).toEqual({
      formStep: contactForm
    });
    await expect(state.observed.contactCompletedCount).toBe(1);
  }
})`,
            ...F.input.parameters?.docs?.source,
          },
        },
      }),
      (I.input.parameters = {
        ...I.input.parameters,
        docs: {
          ...I.input.parameters?.docs,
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
    msw.use(...contactHandlers(500));
  },
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    await canvas.findByDisplayValue('Jordan');
    await confirmSave(canvasElement, userEvent);
    await expect(await canvas.findByRole('heading', {
      name: 'Home destination'
    })).toBeVisible();
    await expect(state.observed.savedBodies).toHaveLength(1);
    await expect(state.observed.contactCompletedCount).toBe(0);
  }
})`,
            ...I.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
R();
export {
  F as ConfirmationCancelThenConfirmSaves,
  P as LoadsExistingContact,
  I as SaveFailureStillCompletes,
  L as __namedExportsOrder,
};

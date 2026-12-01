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
import { n as u, r as d } from './accountContactWizardProps-C3XB9X6q.js';
import {
  i as f,
  n as p,
  r as m,
  t as h,
} from './contactWizardStepProps-DOPwQ-H6.js';
var g;
function _() {
  return (_ = e(() => {
    (d(), p(), (g = h({ bannerTitle: `Create portal account`, discard: u })));
  }))();
}
var v, y, b;
function x() {
  return (x = e(() => {
    (f(),
      _(),
      (v = s()),
      (y = {
        locationOnCompletion: `/success-creating-account`,
        lastStepNextButtonTitle: `Create account`,
        canSaveDraft: !1,
        confirmationOnSubmission: {
          modalTitle: `Create contact confirmation`,
          modalBodyText: `Are you sure you want to create this contact?`,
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
      ((b.displayName = `create`),
        (b.__docgenInfo = {
          description: `Provides the workflow for creating a contact for an organisation.`,
          displayName: `create`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/contact/create/index.tsx`,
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
      (E = `Create account`),
      (D = `Create contact confirmation`),
      (O = {
        contact: {
          title: `Mr`,
          firstName: `Taylor`,
          lastName: `Nguyen`,
          phone: `0200000000`,
          mobile: `0400000000`,
          email: `taylor.nguyen@example.com`,
        },
        formStepStatus: `NotStarted`,
      }),
      (k = { observed: { savedBodies: [], contactCompletedCount: 0 } }),
      (A = () => {
        k.observed = { savedBodies: [], contactCompletedCount: 0 };
      }),
      (j = (e) => [
        r.get(`/api/contact/usercontact`, () => c.json(e)),
        r.put(
          `/api/contact/save-contact`,
          async ({ request: e }) => (
            k.observed.savedBodies.push(await e.json()),
            new c(null, { status: 204 })
          ),
        ),
      ]),
      (M = a.meta({
        title: `Routes/Contact/Create`,
        component: b,
        decorators: [o],
        beforeEach: () => (A(), A),
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            routePath: `/create-contact/*`,
            initialEntries: [`/create-contact`],
            destinationRoutes: [
              {
                path: `/success-creating-account`,
                element: (0, S.jsx)(`h1`, {
                  children: `Contact created destination`,
                }),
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
      (N = M.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(...j({ ...O, contact: { ...O.contact, firstName: `` } }));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByDisplayValue(`Nguyen`),
            await t.click(await e.findByRole(`button`, { name: E })),
            await C(
              await e.findByRole(`link`, {
                name: `Contact: First name is required`,
              }),
            ).toBeVisible(),
            await C(
              T(document.body).queryByRole(`dialog`),
            ).not.toBeInTheDocument(),
            await C(k.observed.savedBodies).toHaveLength(0));
        },
      })),
      (P = M.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(...j(O));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByDisplayValue(`Taylor`),
            await t.click(await e.findByRole(`button`, { name: E })),
            await t.click(
              T(
                await T(document.body).findByRole(`dialog`, { name: D }),
              ).getByRole(`button`, { name: `Yes, submit` }),
            ),
            await C(
              await e.findByRole(`heading`, {
                name: `Contact created destination`,
              }),
            ).toBeVisible(),
            await C(k.observed.savedBodies).toHaveLength(1),
            await C(k.observed.savedBodies[0]).toEqual({ formStep: O }),
            await C(k.observed.contactCompletedCount).toBe(1));
        },
      })),
      (F = M.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(...j({ ...O, contact: { ...O.contact, titleOther: `Chief` } }));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByDisplayValue(`Taylor`),
            await C(e.queryByLabelText(`If "Other"`)).not.toBeInTheDocument(),
            await t.click(await e.findByRole(`button`, { name: E })),
            await t.click(
              T(
                await T(document.body).findByRole(`dialog`, { name: D }),
              ).getByRole(`button`, { name: `Yes, submit` }),
            ),
            await C(
              await e.findByRole(`heading`, {
                name: `Contact created destination`,
              }),
            ).toBeVisible(),
            await C(k.observed.savedBodies).toEqual([{ formStep: O }]));
        },
      })),
      (I = M.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(
            ...j({
              ...O,
              contact: { ...O.contact, firstName: ``, lastName: ``, email: `` },
            }),
          );
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByDisplayValue(/0400/),
            await t.click(await e.findByRole(`button`, { name: E })));
          let n = await e.findByRole(`textbox`, { name: `First name` });
          (await w(() => C(n).toHaveAttribute(`aria-invalid`, `true`)),
            await C(n).toHaveAccessibleDescription(`First name is required`));
          let r = e.getByRole(`textbox`, { name: `Last name` });
          (await C(r).toHaveAttribute(`aria-invalid`, `true`),
            await C(r).toHaveAccessibleDescription(`Last name is required`));
          let i = e.getByRole(`textbox`, { name: `Email address` });
          (await C(i).toHaveAttribute(`aria-invalid`, `true`),
            await C(i).toHaveAccessibleDescription(
              /Email address is required/,
            ));
        },
      })),
      (L = [
        `InvalidSubmitBlocksConfirmation`,
        `ConfirmCreatesContact`,
        `HiddenOtherTitleIsOmittedFromPayload`,
        `InvalidSubmitShowsInlineFieldErrors`,
      ]),
      (N.input.parameters = {
        ...N.input.parameters,
        docs: {
          ...N.input.parameters?.docs,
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
    msw.use(...contactHandlers({
      ...contactForm,
      contact: {
        ...contactForm.contact,
        firstName: ''
      }
    }));
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByDisplayValue('Nguyen');
    await userEvent.click(await canvas.findByRole('button', {
      name: CREATE_BUTTON_NAME
    }));
    await expect(await canvas.findByRole('link', {
      name: 'Contact: First name is required'
    })).toBeVisible();
    await expect(within(document.body).queryByRole('dialog')).not.toBeInTheDocument();
    await expect(state.observed.savedBodies).toHaveLength(0);
  }
})`,
            ...N.input.parameters?.docs?.source,
          },
        },
      }),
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
    msw.use(...contactHandlers(contactForm));
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByDisplayValue('Taylor');
    await userEvent.click(await canvas.findByRole('button', {
      name: CREATE_BUTTON_NAME
    }));
    await userEvent.click(within(await within(document.body).findByRole('dialog', {
      name: CONFIRMATION_TITLE
    })).getByRole('button', {
      name: 'Yes, submit'
    }));
    await expect(await canvas.findByRole('heading', {
      name: 'Contact created destination'
    })).toBeVisible();
    await expect(state.observed.savedBodies).toHaveLength(1);
    await expect(state.observed.savedBodies[0]).toEqual({
      formStep: contactForm
    });
    await expect(state.observed.contactCompletedCount).toBe(1);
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
    msw.use(...contactHandlers({
      ...contactForm,
      contact: {
        ...contactForm.contact,
        titleOther: 'Chief'
      }
    }));
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByDisplayValue('Taylor');
    await expect(canvas.queryByLabelText('If "Other"')).not.toBeInTheDocument();
    await userEvent.click(await canvas.findByRole('button', {
      name: CREATE_BUTTON_NAME
    }));
    await userEvent.click(within(await within(document.body).findByRole('dialog', {
      name: CONFIRMATION_TITLE
    })).getByRole('button', {
      name: 'Yes, submit'
    }));
    await expect(await canvas.findByRole('heading', {
      name: 'Contact created destination'
    })).toBeVisible();
    await expect(state.observed.savedBodies).toEqual([{
      formStep: contactForm
    }]);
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
    msw.use(...contactHandlers({
      ...contactForm,
      contact: {
        ...contactForm.contact,
        firstName: '',
        lastName: '',
        email: ''
      }
    }));
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByDisplayValue(/0400/);
    await userEvent.click(await canvas.findByRole('button', {
      name: CREATE_BUTTON_NAME
    }));
    const firstName = await canvas.findByRole('textbox', {
      name: 'First name'
    });
    await waitFor(() => expect(firstName).toHaveAttribute('aria-invalid', 'true'));
    await expect(firstName).toHaveAccessibleDescription('First name is required');
    const lastName = canvas.getByRole('textbox', {
      name: 'Last name'
    });
    await expect(lastName).toHaveAttribute('aria-invalid', 'true');
    await expect(lastName).toHaveAccessibleDescription('Last name is required');
    const email = canvas.getByRole('textbox', {
      name: 'Email address'
    });
    await expect(email).toHaveAttribute('aria-invalid', 'true');
    await expect(email).toHaveAccessibleDescription(/Email address is required/);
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
  P as ConfirmCreatesContact,
  F as HiddenOtherTitleIsOmittedFromPayload,
  N as InvalidSubmitBlocksConfirmation,
  I as InvalidSubmitShowsInlineFieldErrors,
  L as __namedExportsOrder,
};

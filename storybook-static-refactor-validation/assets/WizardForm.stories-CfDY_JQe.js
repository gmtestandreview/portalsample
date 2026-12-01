'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  a as t,
  ht as n,
  n as r,
  q as i,
  r as a,
  s as o,
} from './iframe-CffCyD2k.js';
import { g as s } from './react-runtime-CRRwjgl8.js';
import {
  D as c,
  E as l,
  O as u,
  c as d,
  k as f,
  s as p,
} from './ui-CQTUr4_P.js';
import { n as m, t as h } from './RhfTextInput-CV6JRHVx.js';
import { n as g, t as _ } from './RhfSelectInput-b7fDsen_.js';
import { a as v, c as y, r as b } from './forms-D2peIh7Y.js';
import { n as x, t as S } from './WizardStep-CvPlvJta.js';
import { n as C, t as w } from './RhfWizardForm-CUeGstKC.js';
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J;
function Y() {
  return (Y = e(() => {
    (r(),
      c(),
      d(),
      f(),
      t(),
      C(),
      x(),
      y(),
      m(),
      g(),
      n(),
      (T = s()),
      ({ within: E, expect: D, fn: O, waitFor: k } = __STORYBOOK_MODULE_TEST__),
      (A = [{ status: i.NotStarted }, { status: i.NotStarted }]),
      (j = [
        { status: i.Completed },
        { status: i.Completed },
        { status: i.NotStarted },
      ]),
      (M = [
        { value: `NSW`, displayText: `New South Wales` },
        { value: `VIC`, displayText: `Victoria` },
        { value: `QLD`, displayText: `Queensland` },
        { value: `SA`, displayText: `South Australia` },
        { value: `WA`, displayText: `Western Australia` },
        { value: `TAS`, displayText: `Tasmania` },
        { value: `ACT`, displayText: `Australian Capital Territory` },
        { value: `NT`, displayText: `Northern Territory` },
      ]),
      (N = () => (0, T.jsx)(`p`, { children: `Wizard completed` })),
      (P = a.meta({
        title: `Forms/WizardForm`,
        component: w,
        parameters: { layout: `fullscreen` },
        decorators: [o],
      })),
      (F = P.story({
        parameters: { portal: { initialEntries: [`/step-1`] } },
        render: () =>
          (0, T.jsxs)(w, {
            locationOnCompletion: `/dashboard`,
            locationAfterExit: `/dashboard`,
            nextButtonTitle: `Save and next`,
            lastStepNextButtonTitle: `Submit`,
            previousButtonTitle: `Back`,
            canSaveDraft: !0,
            showSaveAndNextButton: !0,
            showBanner: !0,
            bannerTitle: `Create account`,
            children: [
              (0, T.jsxs)(S, {
                title: `Contact details`,
                location: `/step-1`,
                initialValues: { firstName: ``, lastName: ``, email: `` },
                stepStatuses: A,
                loadStepValues: () => ({
                  stepValues: { firstName: ``, lastName: ``, email: `` },
                }),
                bannerTitle: `Create account`,
                children: [
                  (0, T.jsx)(h, { name: `firstName`, label: `First name` }),
                  (0, T.jsx)(h, { name: `lastName`, label: `Last name` }),
                  (0, T.jsx)(h, { name: `email`, label: `Email address` }),
                ],
              }),
              (0, T.jsx)(S, {
                title: `Review and submit`,
                location: `/step-2`,
                initialValues: { comments: `` },
                isSummaryPage: !0,
                stepStatuses: A,
                loadStepValues: () => ({ stepValues: { comments: `` } }),
                bannerTitle: `Create account`,
                children: (0, T.jsx)(`p`, {
                  children: `Review your details and submit your account creation request.`,
                }),
              }),
            ],
          }),
        play: async ({ canvasElement: e }) => {
          let t = E(e),
            n = t.getByRole(`heading`, { level: 1 });
          (await D(n).toHaveTextContent(`Contact details`),
            await D(n).not.toHaveTextContent(/Step \d+ of \d+/),
            await D(
              t.getByRole(`list`, { name: `Form progress` }),
            ).toBeVisible());
        },
      })),
      (I = P.story({
        parameters: {
          portal: {
            initialEntries: [`/step-2`],
            destinationRoutes: [
              { path: `/dashboard`, element: (0, T.jsx)(N, {}) },
            ],
          },
        },
        render: () =>
          (0, T.jsxs)(w, {
            locationOnCompletion: `/dashboard`,
            locationAfterExit: `/dashboard`,
            nextButtonTitle: `Save and next`,
            lastStepNextButtonTitle: `Submit`,
            previousButtonTitle: `Back`,
            canSaveDraft: !0,
            showSaveAndNextButton: !0,
            showBanner: !0,
            children: [
              (0, T.jsxs)(S, {
                title: `Contact details`,
                location: `/step-1`,
                initialValues: { firstName: `Test`, lastName: `User` },
                stepStatuses: [
                  { status: i.Completed },
                  { status: i.NotStarted },
                ],
                loadStepValues: () => ({
                  stepValues: { firstName: `Test`, lastName: `User` },
                }),
                bannerTitle: `Instrument details`,
                children: [
                  (0, T.jsx)(h, { name: `firstName`, label: `First name` }),
                  (0, T.jsx)(h, { name: `lastName`, label: `Last name` }),
                ],
              }),
              (0, T.jsxs)(S, {
                title: `Organisation details`,
                location: `/step-2`,
                initialValues: { state: ``, notes: `` },
                stepStatuses: [
                  { status: i.Completed },
                  { status: i.NotStarted },
                ],
                loadStepValues: () => ({
                  stepValues: { state: ``, notes: `` },
                }),
                onSaveAndNext: () => void 0,
                bannerTitle: `Instrument details`,
                children: [
                  (0, T.jsx)(_, {
                    name: `state`,
                    label: `State or territory`,
                    options: M,
                    addBlank: !0,
                  }),
                  (0, T.jsx)(h, { name: `notes`, label: `Additional notes` }),
                ],
              }),
            ],
          }),
        play: async ({ canvasElement: e, userEvent: t }) => {
          let n = E(e);
          await D(
            n.getByRole(`heading`, { level: 1, name: `Organisation details` }),
          ).toBeVisible();
          let r = n.getByRole(`combobox`, { name: `State or territory` });
          (await t.selectOptions(r, `ACT`),
            await D(r).toHaveValue(`ACT`),
            await t.click(n.getByRole(`button`, { name: `Submit` })),
            await D(await n.findByText(`Wizard completed`)).toBeVisible());
        },
      })),
      (L = P.story({
        parameters: { portal: { initialEntries: [`/step-3`] } },
        render: () =>
          (0, T.jsxs)(w, {
            locationOnCompletion: `/dashboard`,
            locationAfterExit: `/dashboard`,
            lastStepNextButtonTitle: `Submit request`,
            previousButtonTitle: `Back`,
            canSaveDraft: !1,
            showSaveAndNextButton: !0,
            showBanner: !0,
            children: [
              (0, T.jsx)(S, {
                title: `Instrument details`,
                location: `/step-1`,
                initialValues: { manufacturer: `Fluke` },
                stepStatuses: j,
                loadStepValues: () => ({
                  stepValues: { manufacturer: `Fluke` },
                }),
                bannerTitle: `Request for quote`,
                children: (0, T.jsx)(h, {
                  name: `manufacturer`,
                  label: `Manufacturer`,
                }),
              }),
              (0, T.jsx)(S, {
                title: `Delivery`,
                location: `/step-2`,
                initialValues: { deliveryDate: `` },
                stepStatuses: j,
                loadStepValues: () => ({ stepValues: { deliveryDate: `` } }),
                bannerTitle: `Request for quote`,
                children: (0, T.jsx)(h, {
                  name: `deliveryDate`,
                  label: `Delivery date`,
                }),
              }),
              (0, T.jsx)(S, {
                title: `Summary`,
                location: `/step-3`,
                initialValues: {},
                isSummaryPage: !0,
                stepStatuses: j,
                loadStepValues: () => ({ stepValues: {} }),
                bannerTitle: `Request for quote`,
                children: (0, T.jsx)(l, {
                  children: (0, T.jsx)(p, {
                    children: (0, T.jsxs)(u, {
                      children: [
                        (0, T.jsx)(`h2`, { children: `Review your request` }),
                        (0, T.jsxs)(`p`, {
                          children: [
                            `Manufacturer: `,
                            (0, T.jsx)(`strong`, { children: `Fluke` }),
                          ],
                        }),
                      ],
                    }),
                  }),
                }),
              }),
            ],
          }),
      })),
      (R = O()),
      (z = { finish: () => void 0 }),
      (B = () =>
        new Promise((e) => {
          z.finish = e;
        })),
      (V = O()),
      (H = [
        {
          path: `/exited`,
          element: (0, T.jsx)(`p`, { children: `Exited to dashboard` }),
        },
        { path: `/dashboard`, element: (0, T.jsx)(N, {}) },
      ]),
      (U = b({ firstName: v().required(`Enter your first name`) })),
      (W = ({ onExit: e, validateHard: t }) =>
        (0, T.jsxs)(w, {
          locationOnCompletion: `/dashboard`,
          locationAfterExit: `/exited`,
          nextButtonTitle: `Save and next`,
          lastStepNextButtonTitle: `Submit`,
          previousButtonTitle: `Back`,
          canSaveDraft: !0,
          showSaveAndNextButton: !0,
          showBanner: !0,
          children: [
            (0, T.jsx)(S, {
              title: `Contact details`,
              location: `/step-1`,
              initialValues: { firstName: `` },
              stepStatuses: A,
              loadStepValues: () => ({ stepValues: { firstName: `` } }),
              bannerTitle: `Create account`,
              onSaveAndExit: async (t, n) => {
                (R(t, n), await e?.());
              },
              onSaveAndNext: V,
              ...(t ? { validateHard: t } : {}),
              children: (0, T.jsx)(h, {
                name: `firstName`,
                label: `First name`,
              }),
            }),
            (0, T.jsx)(S, {
              title: `Review and submit`,
              location: `/step-2`,
              initialValues: { comments: `` },
              isSummaryPage: !0,
              stepStatuses: A,
              loadStepValues: () => ({ stepValues: { comments: `` } }),
              bannerTitle: `Create account`,
              children: (0, T.jsx)(`p`, { children: `Review your details.` }),
            }),
          ],
        })),
      (G = P.story({
        parameters: {
          portal: {
            initialEntries: [`/wizard/step-1`],
            routePath: `/wizard/*`,
            destinationRoutes: H,
          },
        },
        beforeEach: () => {
          R.mockClear();
        },
        render: () => (0, T.jsx)(W, { onExit: B }),
        play: async ({ canvasElement: e, userEvent: t }) => {
          let n = E(e);
          (await t.type(n.getByLabelText(`First name`), `Ada`),
            await t.click(
              n.getByRole(`button`, { name: `Save and exit`, hidden: !0 }),
            ),
            await k(() => D(R).toHaveBeenCalledTimes(1)),
            await D(R.mock.calls[0]?.[0]).toMatchObject({ firstName: `Ada` }),
            await D(n.queryByText(`Exited to dashboard`)).toBeNull(),
            await D(
              n.getByRole(`heading`, { level: 1, name: `Contact details` }),
            ).toBeVisible(),
            z.finish(),
            await D(await n.findByText(`Exited to dashboard`)).toBeVisible(),
            await D(n.queryByText(`Wizard completed`)).toBeNull());
        },
      })),
      (K = P.story({
        parameters: {
          portal: {
            initialEntries: [`/wizard/step-1`],
            routePath: `/wizard/*`,
            destinationRoutes: H,
          },
        },
        beforeEach: () => {
          R.mockClear();
        },
        render: () =>
          (0, T.jsx)(W, { onExit: () => Promise.reject(Error(`Save failed`)) }),
        play: async ({ canvasElement: e, userEvent: t }) => {
          let n = E(e);
          (await t.type(n.getByLabelText(`First name`), `Ada`),
            await t.click(
              n.getByRole(`button`, { name: `Save and exit`, hidden: !0 }),
            ),
            await k(() => D(R).toHaveBeenCalledTimes(1)),
            await D(
              n.getByRole(`heading`, { level: 1, name: `Contact details` }),
            ).toBeVisible(),
            await D(n.getByLabelText(`First name`)).toHaveValue(`Ada`),
            await D(n.queryByText(`Exited to dashboard`)).toBeNull());
        },
      })),
      (q = P.story({
        parameters: {
          portal: {
            initialEntries: [`/wizard/step-1`],
            routePath: `/wizard/*`,
          },
        },
        beforeEach: () => {
          V.mockClear();
        },
        render: () => (0, T.jsx)(W, { validateHard: U }),
        play: async ({ canvasElement: e, userEvent: t }) => {
          let n = E(e);
          (await t.click(n.getByRole(`button`, { name: `Save and next` })),
            await D(
              (await n.findAllByText(`Enter your first name`)).length,
            ).toBeGreaterThan(0),
            await D(V).not.toHaveBeenCalled(),
            await t.type(n.getByLabelText(`First name`), `Ada`),
            await t.click(n.getByRole(`button`, { name: `Save and next` })),
            await k(() => D(V).toHaveBeenCalledTimes(1)),
            await D(V.mock.calls[0]?.[0]).toMatchObject({ firstName: `Ada` }),
            await D(
              await n.findByRole(`heading`, {
                level: 1,
                name: `Review and submit`,
              }),
            ).toBeVisible());
        },
      })),
      (J = [
        `Step1ContactDetails`,
        `Step2WithPreviousCompleted`,
        `ThreeStepSummaryPage`,
        `SaveAndExitWaitsForSave`,
        `SaveAndExitFailureStaysOnStep`,
        `InvalidStepBlocksSubmit`,
      ]),
      (F.input.parameters = {
        ...F.input.parameters,
        docs: {
          ...F.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: ['/step-1']
    }
  },
  render: () => <RhfWizardForm locationOnCompletion='/dashboard' locationAfterExit='/dashboard' nextButtonTitle='Save and next' lastStepNextButtonTitle='Submit' previousButtonTitle='Back' canSaveDraft showSaveAndNextButton showBanner bannerTitle='Create account'>\r
      <WizardStep<{
      firstName: string;
      lastName: string;
      email: string;
    }> title='Contact details' location='/step-1' initialValues={{
      firstName: '',
      lastName: '',
      email: ''
    }} stepStatuses={twoStepStatuses} loadStepValues={() => ({
      stepValues: {
        firstName: '',
        lastName: '',
        email: ''
      }
    })} bannerTitle='Create account'>\r
        <RhfTextInput name='firstName' label='First name' />\r
        <RhfTextInput name='lastName' label='Last name' />\r
        <RhfTextInput name='email' label='Email address' />\r
      </WizardStep>\r
      <WizardStep<{
      comments: string;
    }> title='Review and submit' location='/step-2' initialValues={{
      comments: ''
    }} isSummaryPage stepStatuses={twoStepStatuses} loadStepValues={() => ({
      stepValues: {
        comments: ''
      }
    })} bannerTitle='Create account'>\r
        <p>Review your details and submit your account creation request.</p>\r
      </WizardStep>\r
    </RhfWizardForm>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    // Progress is announced once, by the stepper. The h1 used to repeat it as a
    // visually-hidden "Step 1 of 2", which duplicated the same information for screen
    // reader users now that the stepper is no longer aria-hidden.
    const heading = canvas.getByRole('heading', {
      level: 1
    });
    await expect(heading).toHaveTextContent('Contact details');
    await expect(heading).not.toHaveTextContent(/Step \\d+ of \\d+/);
    await expect(canvas.getByRole('list', {
      name: 'Form progress'
    })).toBeVisible();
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
    portal: {
      initialEntries: ['/step-2'],
      destinationRoutes: [{
        path: '/dashboard',
        element: <WizardCompleteDestination />
      }]
    }
  },
  render: () => <RhfWizardForm locationOnCompletion='/dashboard' locationAfterExit='/dashboard' nextButtonTitle='Save and next' lastStepNextButtonTitle='Submit' previousButtonTitle='Back' canSaveDraft showSaveAndNextButton showBanner>\r
      <WizardStep<{
      firstName: string;
      lastName: string;
    }> title='Contact details' location='/step-1' initialValues={{
      firstName: 'Test',
      lastName: 'User'
    }} stepStatuses={[{
      status: FormStepStatus.Completed
    }, {
      status: FormStepStatus.NotStarted
    }]} loadStepValues={() => ({
      stepValues: {
        firstName: 'Test',
        lastName: 'User'
      }
    })} bannerTitle='Instrument details'>\r
        <RhfTextInput name='firstName' label='First name' />\r
        <RhfTextInput name='lastName' label='Last name' />\r
      </WizardStep>\r
      <WizardStep<{
      state: string;
      notes: string;
    }> title='Organisation details' location='/step-2' initialValues={{
      state: '',
      notes: ''
    }} stepStatuses={[{
      status: FormStepStatus.Completed
    }, {
      status: FormStepStatus.NotStarted
    }]} loadStepValues={() => ({
      stepValues: {
        state: '',
        notes: ''
      }
    })} onSaveAndNext={() => undefined} bannerTitle='Instrument details'>\r
        <RhfSelectInput name='state' label='State or territory' options={stateOptions} addBlank />\r
        <RhfTextInput name='notes' label='Additional notes' />\r
      </WizardStep>\r
    </RhfWizardForm>,
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', {
      level: 1,
      name: 'Organisation details'
    })).toBeVisible();
    const state = canvas.getByRole('combobox', {
      name: 'State or territory'
    });
    await userEvent.selectOptions(state, 'ACT');
    await expect(state).toHaveValue('ACT');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Submit'
    }));
    await expect(await canvas.findByText('Wizard completed')).toBeVisible();
  }
})`,
            ...I.input.parameters?.docs?.source,
          },
        },
      }),
      (L.input.parameters = {
        ...L.input.parameters,
        docs: {
          ...L.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: ['/step-3']
    }
  },
  render: () => <RhfWizardForm locationOnCompletion='/dashboard' locationAfterExit='/dashboard' lastStepNextButtonTitle='Submit request' previousButtonTitle='Back' canSaveDraft={false} showSaveAndNextButton showBanner>\r
      <WizardStep<{
      manufacturer: string;
    }> title='Instrument details' location='/step-1' initialValues={{
      manufacturer: 'Fluke'
    }} stepStatuses={threeStepStatuses} loadStepValues={() => ({
      stepValues: {
        manufacturer: 'Fluke'
      }
    })} bannerTitle='Request for quote'>\r
        <RhfTextInput name='manufacturer' label='Manufacturer' />\r
      </WizardStep>\r
      <WizardStep<{
      deliveryDate: string;
    }> title='Delivery' location='/step-2' initialValues={{
      deliveryDate: ''
    }} stepStatuses={threeStepStatuses} loadStepValues={() => ({
      stepValues: {
        deliveryDate: ''
      }
    })} bannerTitle='Request for quote'>\r
        <RhfTextInput name='deliveryDate' label='Delivery date' />\r
      </WizardStep>\r
      <WizardStep<Record<string, never>> title='Summary' location='/step-3' initialValues={{}} isSummaryPage stepStatuses={threeStepStatuses} loadStepValues={() => ({
      stepValues: {}
    })} bannerTitle='Request for quote'>\r
        <Container>\r
          <Row>\r
            <Col>\r
              <h2>Review your request</h2>\r
              <p>\r
                Manufacturer: <strong>Fluke</strong>\r
              </p>\r
            </Col>\r
          </Row>\r
        </Container>\r
      </WizardStep>\r
    </RhfWizardForm>
})`,
            ...L.input.parameters?.docs?.source,
          },
        },
      }),
      (G.input.parameters = {
        ...G.input.parameters,
        docs: {
          ...G.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: ['/wizard/step-1'],
      routePath: '/wizard/*',
      destinationRoutes: exitDestinations
    }
  },
  beforeEach: () => {
    onSaveAndExit.mockClear();
  },
  render: () => <SaveWizard onExit={startPendingSave} />,
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText('First name'), 'Ada');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save and exit',
      hidden: true
    }));
    await waitFor(() => expect(onSaveAndExit).toHaveBeenCalledTimes(1));
    await expect(onSaveAndExit.mock.calls[0]?.[0]).toMatchObject({
      firstName: 'Ada'
    });
    await expect(canvas.queryByText('Exited to dashboard')).toBeNull();
    await expect(canvas.getByRole('heading', {
      level: 1,
      name: 'Contact details'
    })).toBeVisible();
    pendingSave.finish();
    await expect(await canvas.findByText('Exited to dashboard')).toBeVisible();
    await expect(canvas.queryByText('Wizard completed')).toBeNull();
  }
})`,
            ...G.input.parameters?.docs?.source,
          },
          description: {
            story: `SaveAndExitWaitsForSave — Save and exit calls the step's save with the\r
entered values, stays on the step while the save is in flight, and only\r
then navigates to the exit location (not the completion location).`,
            ...G.input.parameters?.docs?.description,
          },
        },
      }),
      (K.input.parameters = {
        ...K.input.parameters,
        docs: {
          ...K.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: ['/wizard/step-1'],
      routePath: '/wizard/*',
      destinationRoutes: exitDestinations
    }
  },
  beforeEach: () => {
    onSaveAndExit.mockClear();
  },
  render: () => <SaveWizard onExit={() => Promise.reject(new Error('Save failed'))} />,
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText('First name'), 'Ada');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save and exit',
      hidden: true
    }));
    await waitFor(() => expect(onSaveAndExit).toHaveBeenCalledTimes(1));
    await expect(canvas.getByRole('heading', {
      level: 1,
      name: 'Contact details'
    })).toBeVisible();
    await expect(canvas.getByLabelText('First name')).toHaveValue('Ada');
    await expect(canvas.queryByText('Exited to dashboard')).toBeNull();
  }
})`,
            ...K.input.parameters?.docs?.source,
          },
          description: {
            story: `SaveAndExitFailureStaysOnStep — a rejected save keeps the user on the step\r
with their value and never navigates to the exit location.`,
            ...K.input.parameters?.docs?.description,
          },
        },
      }),
      (q.input.parameters = {
        ...q.input.parameters,
        docs: {
          ...q.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: ['/wizard/step-1'],
      routePath: '/wizard/*'
    }
  },
  beforeEach: () => {
    onSaveAndNext.mockClear();
  },
  render: () => <SaveWizard validateHard={requireFirstName} />,
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save and next'
    }));
    await expect((await canvas.findAllByText('Enter your first name')).length).toBeGreaterThan(0);
    await expect(onSaveAndNext).not.toHaveBeenCalled();
    await userEvent.type(canvas.getByLabelText('First name'), 'Ada');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save and next'
    }));
    await waitFor(() => expect(onSaveAndNext).toHaveBeenCalledTimes(1));
    await expect(onSaveAndNext.mock.calls[0]?.[0]).toMatchObject({
      firstName: 'Ada'
    });
    await expect(await canvas.findByRole('heading', {
      level: 1,
      name: 'Review and submit'
    })).toBeVisible();
  }
})`,
            ...q.input.parameters?.docs?.source,
          },
          description: {
            story: `InvalidStepBlocksSubmit — Save and next with an invalid step shows the\r
validation error and does not save; correcting the value then saves it and\r
advances to the next step.`,
            ...q.input.parameters?.docs?.description,
          },
        },
      }));
  }))();
}
Y();
export {
  q as InvalidStepBlocksSubmit,
  K as SaveAndExitFailureStaysOnStep,
  G as SaveAndExitWaitsForSave,
  F as Step1ContactDetails,
  I as Step2WithPreviousCompleted,
  L as ThreeStepSummaryPage,
  J as __namedExportsOrder,
};

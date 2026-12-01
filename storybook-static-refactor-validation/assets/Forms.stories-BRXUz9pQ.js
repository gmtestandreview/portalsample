'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { S as t, b as n, n as r, r as i, y as a } from './iframe-CffCyD2k.js';
import { g as o } from './react-runtime-CRRwjgl8.js';
import { n as s, t as c } from './RhfTextInput-CV6JRHVx.js';
import { n as l, t as u } from './RhfSelectInput-b7fDsen_.js';
import { n as d, t as f } from './RhfCheckbox-CH98z0Bl.js';
import { n as p, t as m } from './RhfTextAreaInput-B2NzJEI7.js';
import { n as h, t as g } from './RhfRadioButtonGroup-JPRFkrB6.js';
import { n as _, t as v } from './RhfDatePicker-CprNzoDN.js';
var y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (r(),
      n(),
      s(),
      l(),
      h(),
      _(),
      p(),
      d(),
      (y = o()),
      ({ expect: b, userEvent: x, within: S } = __STORYBOOK_MODULE_TEST__),
      (C = [
        { value: `NSW`, displayText: `New South Wales` },
        { value: `VIC`, displayText: `Victoria` },
        { value: `QLD`, displayText: `Queensland` },
        { value: `SA`, displayText: `South Australia` },
        { value: `WA`, displayText: `Western Australia` },
        { value: `TAS`, displayText: `Tasmania` },
        { value: `ACT`, displayText: `Australian Capital Territory` },
        { value: `NT`, displayText: `Northern Territory` },
      ]),
      (w = [
        { id: `yesno-yes`, value: `Yes`, label: `Yes` },
        { id: `yesno-no`, value: `No`, label: `No` },
      ]),
      (T = {}),
      (E = ({ children: e, initialValues: n = T }) => {
        let r = t({ defaultValues: n });
        return (0, y.jsx)(a, {
          ...r,
          children: (0, y.jsx)(`form`, { children: e }),
        });
      }),
      (D = i.meta({
        title: `Forms/Inputs`,
        parameters: {
          layout: `padded`,
          docs: {
            description: {
              component: `Showcases the portal’s React Hook Form inputs, including text, select, radio, date, textarea, and checkbox controls.`,
            },
          },
        },
      })),
      (O = D.story({
        render: () =>
          (0, y.jsxs)(E, {
            initialValues: {
              firstName: ``,
              lastName: ``,
              state: ``,
              yesNo: ``,
              dateOfBirth: ``,
              notes: ``,
              agree: !1,
            },
            children: [
              (0, y.jsx)(`h2`, {
                className: `h4 mb-4`,
                children: `Form input primitives`,
              }),
              (0, y.jsx)(c, {
                name: `firstName`,
                label: `First name`,
                placeholder: `Enter first name`,
              }),
              (0, y.jsx)(c, {
                name: `lastName`,
                label: `Last name`,
                placeholder: `Enter last name`,
              }),
              (0, y.jsx)(u, {
                name: `state`,
                label: `State or territory`,
                options: C,
                addBlank: !0,
                defaultDisplayText: `Please select a state`,
              }),
              (0, y.jsx)(g, {
                name: `yesNo`,
                legend: `Has this instrument been calibrated before?`,
                options: w,
                displayHorizontally: !0,
              }),
              (0, y.jsx)(v, {
                name: `dateOfBirth`,
                label: `Date of birth`,
                placeholder: `dd/mm/yyyy`,
                calendarButtonTitle: `Open calendar`,
              }),
              (0, y.jsx)(m, { name: `notes`, label: `Additional notes` }),
              (0, y.jsx)(f, {
                name: `agree`,
                label: `I agree to the terms and conditions`,
              }),
            ],
          }),
      })),
      (k = D.story({
        render: () =>
          (0, y.jsx)(E, {
            initialValues: { name: `` },
            children: (0, y.jsx)(c, {
              name: `name`,
              label: `Organisation name`,
              placeholder: `Enter name`,
            }),
          }),
      })),
      (A = D.story({
        render: () =>
          (0, y.jsx)(E, {
            initialValues: { abn: `` },
            children: (0, y.jsx)(c, {
              name: `abn`,
              label: `ABN`,
              inlineHelp: `Your 11-digit Australian Business Number as registered with the ATO.`,
              placeholder: `00 000 000 000`,
            }),
          }),
      })),
      (j = D.story({
        render: () =>
          (0, y.jsx)(E, {
            initialValues: { serialNumber: `` },
            children: (0, y.jsx)(c, {
              name: `serialNumber`,
              label: `Serial number`,
              inlineHelpTitle: `Where to find the serial number`,
              inlineHelp: `The serial number is printed on the identification plate attached to the instrument, usually on the rear or side panel.`,
              placeholder: `e.g. SN123456`,
            }),
          }),
      })),
      (M = D.story({
        render: () =>
          (0, y.jsx)(E, {
            initialValues: { email: `user@example.com` },
            children: (0, y.jsx)(c, {
              name: `email`,
              label: `Email address`,
              disabled: !0,
            }),
          }),
        play: async ({ canvas: e }) => {
          let t = e.getByLabelText(`Email address`);
          (await b(t).toBeDisabled(),
            await b(t).toHaveValue(`user@example.com`));
        },
      })),
      (N = D.story({
        render: () =>
          (0, y.jsx)(E, {
            initialValues: { referenceId: `RFQ-2024-001234` },
            children: (0, y.jsx)(c, {
              name: `referenceId`,
              label: `Reference ID`,
              readonly: !0,
            }),
          }),
        play: async ({ canvas: e }) => {
          let t = e.getByLabelText(`Reference ID`);
          (await b(t).toHaveAttribute(`readonly`),
            await b(t).toHaveValue(`RFQ-2024-001234`));
        },
      })),
      (P = D.story({
        render: () =>
          (0, y.jsx)(E, {
            initialValues: { state: `` },
            children: (0, y.jsx)(u, {
              name: `state`,
              label: `State or territory`,
              options: C,
              addBlank: !0,
              defaultDisplayText: `Please select a state`,
            }),
          }),
      })),
      (F = D.story({
        render: () =>
          (0, y.jsx)(E, {
            initialValues: { state: `VIC` },
            children: (0, y.jsx)(u, {
              name: `state`,
              label: `State or territory`,
              options: C,
            }),
          }),
      })),
      (I = D.story({
        render: () =>
          (0, y.jsx)(E, {
            initialValues: { hasInstrument: `` },
            children: (0, y.jsx)(g, {
              name: `hasInstrument`,
              legend: `Are you submitting an instrument for calibration?`,
              options: w,
            }),
          }),
      })),
      (L = D.story({
        render: () =>
          (0, y.jsx)(E, {
            initialValues: { hasInstrument: `Yes` },
            children: (0, y.jsx)(g, {
              name: `hasInstrument`,
              legend: `Are you submitting an instrument for calibration?`,
              options: w,
              displayHorizontally: !0,
            }),
          }),
      })),
      (R = D.story({
        render: () =>
          (0, y.jsx)(E, {
            initialValues: { dateRequired: `` },
            children: (0, y.jsx)(v, {
              name: `dateRequired`,
              label: `Date required`,
              placeholder: `dd/mm/yyyy`,
              calendarButtonTitle: `Open calendar`,
            }),
          }),
      })),
      (z = D.story({
        render: () =>
          (0, y.jsx)(E, {
            initialValues: { description: `` },
            children: (0, y.jsx)(m, {
              name: `description`,
              label: `Description`,
            }),
          }),
      })),
      (B = D.story({
        render: () =>
          (0, y.jsx)(E, {
            initialValues: { agree: !1 },
            children: (0, y.jsx)(f, {
              name: `agree`,
              label: `I agree to the terms and conditions of the NMI Services portal.`,
            }),
          }),
        play: async ({ canvasElement: e }) => {
          let t = S(e),
            n = t.getByRole(`checkbox`);
          (await b(
            t.getByLabelText(
              `I agree to the terms and conditions of the NMI Services portal.`,
            ),
          ).toBeVisible(),
            await b(n).not.toBeChecked(),
            await x.click(n),
            await b(n).toBeChecked());
        },
      })),
      (V = [
        `AllInputsShowcase`,
        `TextInputDefault`,
        `TextInputWithHelp`,
        `TextInputWithExpandableHelp`,
        `TextInputDisabled`,
        `TextInputReadOnly`,
        `SelectInputDefault`,
        `SelectInputHorizontal`,
        `RadioButtonGroupVertical`,
        `RadioButtonGroupHorizontal`,
        `DatePickerDefault`,
        `TextAreaDefault`,
        `CheckboxDefault`,
      ]),
      (O.input.parameters = {
        ...O.input.parameters,
        docs: {
          ...O.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <RhfStoryForm initialValues={{
    firstName: '',
    lastName: '',
    state: '',
    yesNo: '',
    dateOfBirth: '',
    notes: '',
    agree: false
  }}>\r
      <h2 className='h4 mb-4'>Form input primitives</h2>\r
      <RhfTextInput name='firstName' label='First name' placeholder='Enter first name' />\r
      <RhfTextInput name='lastName' label='Last name' placeholder='Enter last name' />\r
      <RhfSelectInput name='state' label='State or territory' options={stateOptions} addBlank defaultDisplayText='Please select a state' />\r
      <RhfRadioButtonGroup<string> name='yesNo' legend='Has this instrument been calibrated before?' options={yesNoOptions} displayHorizontally />\r
      <RhfDatePicker name='dateOfBirth' label='Date of birth' placeholder='dd/mm/yyyy' calendarButtonTitle='Open calendar' />\r
      <RhfTextAreaInput name='notes' label='Additional notes' />\r
      <RhfCheckbox name='agree' label='I agree to the terms and conditions' />\r
    </RhfStoryForm>
})`,
            ...O.input.parameters?.docs?.source,
          },
        },
      }),
      (k.input.parameters = {
        ...k.input.parameters,
        docs: {
          ...k.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <RhfStoryForm initialValues={{
    name: ''
  }}>\r
      <RhfTextInput name='name' label='Organisation name' placeholder='Enter name' />\r
    </RhfStoryForm>
})`,
            ...k.input.parameters?.docs?.source,
          },
        },
      }),
      (A.input.parameters = {
        ...A.input.parameters,
        docs: {
          ...A.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <RhfStoryForm initialValues={{
    abn: ''
  }}>\r
      <RhfTextInput name='abn' label='ABN' inlineHelp='Your 11-digit Australian Business Number as registered with the ATO.' placeholder='00 000 000 000' />\r
    </RhfStoryForm>
})`,
            ...A.input.parameters?.docs?.source,
          },
        },
      }),
      (j.input.parameters = {
        ...j.input.parameters,
        docs: {
          ...j.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <RhfStoryForm initialValues={{
    serialNumber: ''
  }}>\r
      <RhfTextInput name='serialNumber' label='Serial number' inlineHelpTitle='Where to find the serial number' inlineHelp='The serial number is printed on the identification plate attached to the instrument, usually on the rear or side panel.' placeholder='e.g. SN123456' />\r
    </RhfStoryForm>
})`,
            ...j.input.parameters?.docs?.source,
          },
        },
      }),
      (M.input.parameters = {
        ...M.input.parameters,
        docs: {
          ...M.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <RhfStoryForm initialValues={{
    email: 'user@example.com'
  }}>\r
      <RhfTextInput name='email' label='Email address' disabled />\r
    </RhfStoryForm>,
  play: async ({
    canvas
  }) => {
    const email = canvas.getByLabelText('Email address');
    await expect(email).toBeDisabled();
    await expect(email).toHaveValue('user@example.com');
  }
})`,
            ...M.input.parameters?.docs?.source,
          },
        },
      }),
      (N.input.parameters = {
        ...N.input.parameters,
        docs: {
          ...N.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <RhfStoryForm initialValues={{
    referenceId: 'RFQ-2024-001234'
  }}>\r
      <RhfTextInput name='referenceId' label='Reference ID' readonly />\r
    </RhfStoryForm>,
  play: async ({
    canvas
  }) => {
    const reference = canvas.getByLabelText('Reference ID');
    await expect(reference).toHaveAttribute('readonly');
    await expect(reference).toHaveValue('RFQ-2024-001234');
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
  render: () => <RhfStoryForm initialValues={{
    state: ''
  }}>\r
      <RhfSelectInput name='state' label='State or territory' options={stateOptions} addBlank defaultDisplayText='Please select a state' />\r
    </RhfStoryForm>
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
  render: () => <RhfStoryForm initialValues={{
    state: 'VIC'
  }}>\r
      <RhfSelectInput name='state' label='State or territory' options={stateOptions} />\r
    </RhfStoryForm>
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
  render: () => <RhfStoryForm initialValues={{
    hasInstrument: ''
  }}>\r
      <RhfRadioButtonGroup<string> name='hasInstrument' legend='Are you submitting an instrument for calibration?' options={yesNoOptions} />\r
    </RhfStoryForm>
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
  render: () => <RhfStoryForm initialValues={{
    hasInstrument: 'Yes'
  }}>\r
      <RhfRadioButtonGroup<string> name='hasInstrument' legend='Are you submitting an instrument for calibration?' options={yesNoOptions} displayHorizontally />\r
    </RhfStoryForm>
})`,
            ...L.input.parameters?.docs?.source,
          },
        },
      }),
      (R.input.parameters = {
        ...R.input.parameters,
        docs: {
          ...R.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <RhfStoryForm initialValues={{
    dateRequired: ''
  }}>\r
      <RhfDatePicker name='dateRequired' label='Date required' placeholder='dd/mm/yyyy' calendarButtonTitle='Open calendar' />\r
    </RhfStoryForm>
})`,
            ...R.input.parameters?.docs?.source,
          },
        },
      }),
      (z.input.parameters = {
        ...z.input.parameters,
        docs: {
          ...z.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <RhfStoryForm initialValues={{
    description: ''
  }}>\r
      <RhfTextAreaInput name='description' label='Description' />\r
    </RhfStoryForm>
})`,
            ...z.input.parameters?.docs?.source,
          },
        },
      }),
      (B.input.parameters = {
        ...B.input.parameters,
        docs: {
          ...B.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <RhfStoryForm initialValues={{
    agree: false
  }}>\r
      <RhfCheckbox name='agree' label='I agree to the terms and conditions of the NMI Services portal.' />\r
    </RhfStoryForm>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole('checkbox');
    await expect(canvas.getByLabelText('I agree to the terms and conditions of the NMI Services portal.')).toBeVisible();
    await expect(checkbox).not.toBeChecked();
    await userEvent.click(checkbox);
    await expect(checkbox).toBeChecked();
  }
})`,
            ...B.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
H();
export {
  O as AllInputsShowcase,
  B as CheckboxDefault,
  R as DatePickerDefault,
  L as RadioButtonGroupHorizontal,
  I as RadioButtonGroupVertical,
  P as SelectInputDefault,
  F as SelectInputHorizontal,
  z as TextAreaDefault,
  k as TextInputDefault,
  M as TextInputDisabled,
  N as TextInputReadOnly,
  j as TextInputWithExpandableHelp,
  A as TextInputWithHelp,
  V as __namedExportsOrder,
};

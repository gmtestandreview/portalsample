'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { g as a } from './react-runtime-CRRwjgl8.js';
import { n as o, t as s } from './RhfTextInput-CV6JRHVx.js';
import { n as c, t as l } from './RhfSelectInput-b7fDsen_.js';
import { n as u, t as d } from './RhfCheckbox-CH98z0Bl.js';
import { n as f, t as p } from './RhfNumberInput-BoTBXjI3.js';
import { n as m, t as h } from './RhfTextAreaInput-B2NzJEI7.js';
import { n as g, t as _ } from './RhfRadioButtonGroup-JPRFkrB6.js';
var v, y, b, x, S;
function C() {
  return (C = e(() => {
    (n(),
      o(),
      c(),
      u(),
      f(),
      m(),
      g(),
      t(),
      (v = a()),
      ({ expect: y } = __STORYBOOK_MODULE_TEST__),
      (b = r.meta({
        title: `Components/Inputs`,
        component: s,
        decorators: [i],
        parameters: {
          layout: `padded`,
          portal: {
            rhf: {
              defaultValues: {
                organisationName: `Storybook Organisation`,
                measurementCategory: `electrical`,
                includeCertificate: !0,
                quantity: `3`,
                requirements: `Calibrate at standard operating points and return with certificate.`,
                contactOption: `same`,
              },
            },
          },
        },
      })),
      (x = b.story({
        args: { label: `Organisation name`, name: `organisationName` },
        render: () =>
          (0, v.jsxs)(`div`, {
            style: { minWidth: 720 },
            children: [
              (0, v.jsx)(s, {
                label: `Organisation name`,
                name: `organisationName`,
                inlineHelp: `Used on quotations and measurement reports.`,
              }),
              (0, v.jsx)(l, {
                name: `measurementCategory`,
                label: `Measurement category`,
                options: [
                  { displayText: `Electrical`, value: `electrical` },
                  { displayText: `Mass`, value: `mass` },
                  { displayText: `Temperature`, value: `temperature` },
                ],
              }),
              (0, v.jsx)(_, {
                legend: `Invoice contact`,
                name: `contactOption`,
                id: `invoice-contact-option`,
                options: [
                  {
                    id: `contact-same`,
                    label: `Use the request contact`,
                    value: `same`,
                  },
                  {
                    id: `contact-different`,
                    label: `Use a different contact`,
                    value: `different`,
                  },
                ],
              }),
              (0, v.jsx)(d, {
                label: `Include measurement certificate`,
                name: `includeCertificate`,
              }),
              (0, v.jsx)(p, {
                label: `Number of items`,
                name: `quantity`,
                decimalScale: 0,
                allowNegative: !1,
              }),
              (0, v.jsx)(h, {
                label: `Testing/calibration requirements`,
                name: `requirements`,
                rows: 4,
                maxCharacters: 2e3,
              }),
            ],
          }),
        play: async ({ canvas: e, userEvent: t }) => {
          let n = e.getByLabelText(`Organisation name`);
          (await y(n).toHaveValue(`Storybook Organisation`),
            await t.clear(n),
            await t.type(n, `Updated Organisation`),
            await y(n).toHaveValue(`Updated Organisation`));
          let r = e.getByLabelText(`Measurement category`);
          (await y(r).toHaveValue(`electrical`),
            await t.selectOptions(r, `mass`),
            await y(r).toHaveValue(`mass`));
          let i = e.getByRole(`radio`, { name: `Use a different contact` });
          (await t.click(i), await y(i).toBeChecked());
          let a = e.getByRole(`checkbox`, {
            name: `Include measurement certificate`,
          });
          (await y(a).toBeChecked(),
            await t.click(a),
            await y(a).not.toBeChecked());
          let o = e.getByLabelText(`Number of items`);
          (await y(o).toHaveValue(`3`),
            await t.clear(o),
            await t.type(o, `5`),
            await y(o).toHaveValue(`5`));
          let s = e.getByLabelText(`Testing/calibration requirements`);
          (await t.clear(s),
            await t.type(s, `Calibrate at five operating points.`),
            await y(s).toHaveValue(`Calibrate at five operating points.`));
        },
      })),
      (S = [`CommonFieldSet`]),
      (x.input.parameters = {
        ...x.input.parameters,
        docs: {
          ...x.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    label: 'Organisation name',
    name: 'organisationName'
  },
  render: () => <div style={{
    minWidth: 720
  }}>\r
      <RhfTextInput label='Organisation name' name='organisationName' inlineHelp='Used on quotations and measurement reports.' />\r
      <RhfSelectInput name='measurementCategory' label='Measurement category' options={[{
      displayText: 'Electrical',
      value: 'electrical'
    }, {
      displayText: 'Mass',
      value: 'mass'
    }, {
      displayText: 'Temperature',
      value: 'temperature'
    }]} />\r
      <RhfRadioButtonGroup legend='Invoice contact' name='contactOption' id='invoice-contact-option' options={[{
      id: 'contact-same',
      label: 'Use the request contact',
      value: 'same'
    }, {
      id: 'contact-different',
      label: 'Use a different contact',
      value: 'different'
    }]} />\r
      <RhfCheckbox label='Include measurement certificate' name='includeCertificate' />\r
      <RhfNumberInput label='Number of items' name='quantity' decimalScale={0} allowNegative={false} />\r
      <RhfTextAreaInput label='Testing/calibration requirements' name='requirements' rows={4} maxCharacters={2000} />\r
    </div>,
  play: async ({
    canvas,
    userEvent
  }) => {
    const organisationName = canvas.getByLabelText('Organisation name');
    await expect(organisationName).toHaveValue('Storybook Organisation');
    await userEvent.clear(organisationName);
    await userEvent.type(organisationName, 'Updated Organisation');
    await expect(organisationName).toHaveValue('Updated Organisation');
    const category = canvas.getByLabelText('Measurement category');
    await expect(category).toHaveValue('electrical');
    await userEvent.selectOptions(category, 'mass');
    await expect(category).toHaveValue('mass');
    const differentContact = canvas.getByRole('radio', {
      name: 'Use a different contact'
    });
    await userEvent.click(differentContact);
    await expect(differentContact).toBeChecked();
    const certificate = canvas.getByRole('checkbox', {
      name: 'Include measurement certificate'
    });
    await expect(certificate).toBeChecked();
    await userEvent.click(certificate);
    await expect(certificate).not.toBeChecked();
    const quantity = canvas.getByLabelText('Number of items');
    await expect(quantity).toHaveValue('3');
    await userEvent.clear(quantity);
    await userEvent.type(quantity, '5');
    await expect(quantity).toHaveValue('5');
    const requirements = canvas.getByLabelText('Testing/calibration requirements');
    await userEvent.clear(requirements);
    await userEvent.type(requirements, 'Calibrate at five operating points.');
    await expect(requirements).toHaveValue('Calibrate at five operating points.');
  }
})`,
            ...x.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
C();
export { x as CommonFieldSet, S as __namedExportsOrder };

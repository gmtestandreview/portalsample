'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './CustomDatePicker-B52gNmWm.js';
var s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      t(),
      a(),
      ({ within: s, expect: c, fn: l } = __STORYBOOK_MODULE_TEST__),
      (u = r.meta({
        title: `Components/Inputs/DatePicker/CustomDatePicker`,
        component: o,
        decorators: [i],
        parameters: { layout: `padded` },
        args: {
          name: `testDate`,
          label: `Date of test`,
          calendarButtonTitle: `test date`,
          placeholder: `dd/mm/yyyy`,
          dateOnBlur: l(),
          dateOnChange: l(),
        },
      })),
      (d = u.story({
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          (await c(t.getByText(`Date of test`)).toBeVisible(),
            await c(t.getByRole(`textbox`)).toBeVisible());
        },
      })),
      (f = u.story({
        args: { currentDate: new Date(`2024-04-01T00:00:00`) },
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          await c(t.getByRole(`textbox`)).toHaveValue(`01/04/2024`);
        },
      })),
      (p = [`Collapsed`, `Prefilled`]),
      (d.input.parameters = {
        ...d.input.parameters,
        docs: {
          ...d.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Date of test')).toBeVisible();
    await expect(canvas.getByRole('textbox')).toBeVisible();
  }
})`,
            ...d.input.parameters?.docs?.source,
          },
        },
      }),
      (f.input.parameters = {
        ...f.input.parameters,
        docs: {
          ...f.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    currentDate: new Date('2024-04-01T00:00:00')
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('textbox')).toHaveValue('01/04/2024');
  }
})`,
            ...f.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
m();
export { d as Collapsed, f as Prefilled, p as __namedExportsOrder };

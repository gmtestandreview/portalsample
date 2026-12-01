'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './CustomDateInput-BOyqQbzl.js';
var s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      t(),
      a(),
      ({ within: s, expect: c, fn: l } = __STORYBOOK_MODULE_TEST__),
      (u = r.meta({
        title: `Components/Inputs/DatePicker/CustomDateInput`,
        component: o,
        decorators: [i],
        parameters: { layout: `padded` },
        args: {
          name: `testDate`,
          label: `Date of test`,
          calendarButtonTitle: `test date`,
          placeholder: `dd/mm/yyyy`,
          handleCloseCalendar: l(),
          handleEnsureCalendarClosed: l(),
          handleOpenCalendar: l(),
          wrapperUUID: `story-date-input`,
        },
      })),
      (d = u.story({
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          (await c(t.getByText(`Date of test`)).toBeVisible(),
            await c(t.getByRole(`textbox`)).toBeVisible(),
            await c(
              t.getByRole(`button`, { name: /choose your test date/i }),
            ).toBeVisible());
        },
      })),
      (f = u.story({
        args: {
          hasError: !0,
          errorMessage: `Enter a valid date in dd/mm/yyyy format.`,
        },
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          await c(t.getByText(/enter a valid date/i)).toBeVisible();
        },
      })),
      (p = [`Default`, `WithError`]),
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
    await expect(canvas.getByRole('button', {
      name: /choose your test date/i
    })).toBeVisible();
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
    hasError: true,
    errorMessage: 'Enter a valid date in dd/mm/yyyy format.'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText(/enter a valid date/i)).toBeVisible();
  }
})`,
            ...f.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
m();
export { d as Default, f as WithError, p as __namedExportsOrder };

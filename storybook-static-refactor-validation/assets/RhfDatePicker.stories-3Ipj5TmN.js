'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  T as t,
  a as n,
  b as r,
  n as i,
  r as a,
  s as o,
} from './iframe-CffCyD2k.js';
import { g as s } from './react-runtime-CRRwjgl8.js';
import { n as c, t as l } from './RhfDatePicker-CprNzoDN.js';
var u, d, f, p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    (r(),
      i(),
      c(),
      n(),
      (u = s()),
      ({ expect: d, within: f } = __STORYBOOK_MODULE_TEST__),
      (p = () => {
        let e = t({ name: `testDate` });
        return (0, u.jsx)(`output`, {
          'data-testid': `stored`,
          children: JSON.stringify(e),
        });
      }),
      (m = a.meta({
        title: `Components/Inputs/RhfDatePicker`,
        component: l,
        decorators: [o],
        parameters: {
          layout: `padded`,
          portal: { rhf: { defaultValues: { testDate: `` } } },
        },
        args: {
          name: `testDate`,
          label: `Date of test`,
          calendarButtonTitle: `test date`,
        },
        render: (e) =>
          (0, u.jsxs)(u.Fragment, {
            children: [(0, u.jsx)(l, { ...e }), (0, u.jsx)(p, {})],
          }),
      })),
      (h = m.story({
        play: async ({ canvasElement: e, userEvent: t }) => {
          let n = f(e),
            r = n.getByRole(`textbox`, { name: `Date of test` });
          (await d(r).toHaveAttribute(`placeholder`, `dd/mm/yyyy`),
            await t.type(r, `14/08/2026`),
            await t.tab(),
            await t.tab(),
            await d(n.getByTestId(`stored`)).toHaveTextContent(
              `"2026-08-14T00:00:00+00:00"`,
            ));
        },
      })),
      (g = m.story({
        parameters: {
          portal: {
            rhf: { defaultValues: { testDate: `2026-06-01T00:00:00+00:00` } },
          },
        },
        play: async ({ canvasElement: e, userEvent: t }) => {
          let n = f(e),
            r = n.getByRole(`textbox`, { name: `Date of test` });
          (await d(r).toHaveValue(`01/06/2026`),
            await t.clear(r),
            await t.tab(),
            await t.tab(),
            await d(n.getByTestId(`stored`)).toHaveTextContent(`null`));
        },
      })),
      (_ = m.story({
        args: { isSummary: !0 },
        parameters: {
          portal: {
            rhf: { defaultValues: { testDate: `2026-06-01T00:00:00+00:00` } },
          },
        },
        play: async ({ canvasElement: e }) => {
          let t = f(e);
          (await d(t.getByText(`01 Jun 2026`)).toBeVisible(),
            await d(t.queryByRole(`textbox`)).not.toBeInTheDocument());
        },
      })),
      (v = [`TypedDateIsStoredOnBlur`, `Prefilled`, `Summary`]),
      (h.input.parameters = {
        ...h.input.parameters,
        docs: {
          ...h.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', {
      name: 'Date of test'
    });
    await expect(input).toHaveAttribute('placeholder', 'dd/mm/yyyy');
    await userEvent.type(input, '14/08/2026');
    await userEvent.tab();
    await userEvent.tab();
    await expect(canvas.getByTestId('stored')).toHaveTextContent('"2026-08-14T00:00:00+00:00"');
  }
})`,
            ...h.input.parameters?.docs?.source,
          },
        },
      }),
      (g.input.parameters = {
        ...g.input.parameters,
        docs: {
          ...g.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          testDate: '2026-06-01T00:00:00+00:00'
        }
      }
    }
  },
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', {
      name: 'Date of test'
    });
    await expect(input).toHaveValue('01/06/2026');
    await userEvent.clear(input);
    await userEvent.tab();
    await userEvent.tab();
    await expect(canvas.getByTestId('stored')).toHaveTextContent('null');
  }
})`,
            ...g.input.parameters?.docs?.source,
          },
        },
      }),
      (_.input.parameters = {
        ..._.input.parameters,
        docs: {
          ..._.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    isSummary: true
  },
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          testDate: '2026-06-01T00:00:00+00:00'
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('01 Jun 2026')).toBeVisible();
    await expect(canvas.queryByRole('textbox')).not.toBeInTheDocument();
  }
})`,
            ..._.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
y();
export {
  g as Prefilled,
  _ as Summary,
  h as TypedDateIsStoredOnBlur,
  v as __namedExportsOrder,
};

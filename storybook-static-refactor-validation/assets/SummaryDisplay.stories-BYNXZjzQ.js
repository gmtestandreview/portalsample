'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { g as r } from './react-runtime-CRRwjgl8.js';
import { n as i, t as a } from './SummaryDisplay-DzHDAccP.js';
var o, s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (t(),
      i(),
      (o = r()),
      ({ expect: s, within: c } = __STORYBOOK_MODULE_TEST__),
      (l = n.meta({
        title: `Components/SummaryDisplay`,
        component: a,
        parameters: { layout: `centered` },
      })),
      (u = l.story({
        args: {
          label: `Organisation name`,
          value: `Storybook Organisation`,
          as: `p`,
        },
        play: async ({ canvasElement: e }) => {
          let t = c(e);
          (await s(t.getByText(`Organisation name`)).toBeVisible(),
            await s(t.getByText(`Storybook Organisation`)).toBeVisible());
        },
      })),
      (d = l.story({
        args: { label: `Business phone`, value: `02 6213 6800`, as: `span` },
        play: async ({ canvasElement: e }) => {
          let t = c(e);
          (await s(t.getByText(`Business phone`)).toBeVisible(),
            await s(t.getByText(`02 6213 6800`)).toBeInTheDocument());
          let n = e.querySelector(`.visually-hidden`);
          await s(n).not.toBeNull();
        },
      })),
      (f = l.story({
        args: {
          label: `ABN`,
          value: `12345678901`,
          as: `number`,
          format: `## ### ### ###`,
        },
        play: async ({ canvasElement: e }) => {
          let t = c(e);
          await s(t.getByText(`ABN`)).toBeVisible();
        },
      })),
      (p = l.story({
        args: { label: `Serial number`, value: void 0, as: `span` },
        play: async ({ canvasElement: e }) => {
          let t = c(e);
          (await s(t.getByText(`-`, { exact: !1 })).toBeInTheDocument(),
            await s(t.getByText(`No details added`)).toBeInTheDocument());
        },
      })),
      (m = l.story({
        args: {
          label: `Calibration date`,
          value: `15 March 2024`,
          as: `span`,
          descriptor: `Certificate valid for 12 months from this date.`,
        },
        play: async ({ canvasElement: e }) => {
          let t = c(e);
          (await s(t.getByText(`15 March 2024`)).toBeVisible(),
            await s(
              t.getByText(`Certificate valid for 12 months from this date.`),
            ).toBeVisible());
        },
      })),
      (h = l.story({
        args: {
          label: `Notes`,
          value: `some-value`,
          as: `custom`,
          bodyText: (0, o.jsx)(`em`, {
            'data-testid': `custom-body`,
            children: `Special formatted content`,
          }),
        },
        play: async ({ canvasElement: e }) => {
          let t = c(e);
          await s(t.getByTestId(`custom-body`)).toBeVisible();
        },
      })),
      (g = [
        `TextValue`,
        `PhoneValue`,
        `FormattedNumber`,
        `EmptyValue`,
        `WithDescriptor`,
        `CustomBody`,
      ]),
      (u.input.parameters = {
        ...u.input.parameters,
        docs: {
          ...u.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    label: 'Organisation name',
    value: 'Storybook Organisation',
    as: 'p'
  },
  // SB-021: label and value both render
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Organisation name')).toBeVisible();
    await expect(canvas.getByText('Storybook Organisation')).toBeVisible();
  }
})`,
            ...u.input.parameters?.docs?.source,
          },
        },
      }),
      (d.input.parameters = {
        ...d.input.parameters,
        docs: {
          ...d.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    label: 'Business phone',
    value: '02 6213 6800',
    as: 'span'
  },
  // SB-021: phone label triggers WCAG screen-reader split — visually-hidden node present
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Business phone')).toBeVisible();
    // Visible value rendered (aria-hidden span is still in the DOM)
    await expect(canvas.getByText('02 6213 6800')).toBeInTheDocument();

    // A visually-hidden span is rendered for screen readers
    const hidden = canvasElement.querySelector('.visually-hidden');
    await expect(hidden).not.toBeNull();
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
    label: 'ABN',
    value: '12345678901',
    as: 'number',
    format: '## ### ### ###'
  },
  // SB-021: formatted number renders a visually-hidden spaced version for screen readers
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('ABN')).toBeVisible();
  }
})`,
            ...f.input.parameters?.docs?.source,
          },
        },
      }),
      (p.input.parameters = {
        ...p.input.parameters,
        docs: {
          ...p.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    label: 'Serial number',
    value: undefined,
    as: 'span'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);

    // Visible dash
    await expect(canvas.getByText('-', {
      exact: false
    })).toBeInTheDocument();
    // Screen-reader text
    await expect(canvas.getByText('No details added')).toBeInTheDocument();
  }
})`,
            ...p.input.parameters?.docs?.source,
          },
        },
      }),
      (m.input.parameters = {
        ...m.input.parameters,
        docs: {
          ...m.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    label: 'Calibration date',
    value: '15 March 2024',
    as: 'span',
    descriptor: 'Certificate valid for 12 months from this date.'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('15 March 2024')).toBeVisible();
    await expect(canvas.getByText('Certificate valid for 12 months from this date.')).toBeVisible();
  }
})`,
            ...m.input.parameters?.docs?.source,
          },
        },
      }),
      (h.input.parameters = {
        ...h.input.parameters,
        docs: {
          ...h.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    label: 'Notes',
    value: 'some-value',
    as: 'custom',
    bodyText: <em data-testid='custom-body'>Special formatted content</em>
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId('custom-body')).toBeVisible();
  }
})`,
            ...h.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
_();
export {
  h as CustomBody,
  p as EmptyValue,
  f as FormattedNumber,
  d as PhoneValue,
  u as TextValue,
  m as WithDescriptor,
  g as __namedExportsOrder,
};

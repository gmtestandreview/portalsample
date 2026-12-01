'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  _ as t,
  a as n,
  h as r,
  n as i,
  r as a,
  s as o,
} from './iframe-CffCyD2k.js';
import { g as s } from './react-runtime-CRRwjgl8.js';
import { n as c, t as l } from './Welcome-9zwWC4cT.js';
var u, d, f, p, m, h, g, _, v, y;
function b() {
  return (b = e(() => {
    (i(),
      c(),
      r(),
      n(),
      (u = s()),
      ({ expect: d, within: f } = __STORYBOOK_MODULE_TEST__),
      (p = a.meta({
        title: `Components/Welcome`,
        component: l,
        decorators: [o],
        parameters: { layout: `fullscreen` },
      })),
      (m = p.story({
        play: async ({ canvasElement: e }) => {
          let t = f(e);
          await d(t.getByTestId(`welcome-banner`)).toBeVisible();
          let n = t.getByRole(`heading`, { name: /welcome/i });
          (await d(n).toBeVisible(), await d(n.textContent).toMatch(/Taylor/));
        },
      })),
      (h = p.story({
        parameters: { portal: { accountDetails: { givenName: void 0 } } },
        play: async ({ canvasElement: e }) => {
          let t = f(e),
            n = t.getByTestId(`welcome-banner`);
          (await d(n).toBeVisible(),
            await d(t.queryByText(`Taylor`)).not.toBeInTheDocument(),
            await d(t.getByTestId(`welcome-banner-username`)).toBeVisible());
        },
      })),
      (g = { isLoading: !0, details: null }),
      (_ = (e) =>
        (0, u.jsx)(t.Provider, { value: g, children: (0, u.jsx)(e, {}) })),
      (v = p.story({
        decorators: [_],
        play: async ({ canvasElement: e }) => {
          let t = f(e),
            n = t.getByTestId(`welcome-banner`);
          (await d(n).toBeVisible(),
            await d(t.queryByText(`Taylor`)).not.toBeInTheDocument());
        },
      })),
      (y = [`Default`, `NoGivenName`, `Loading`]),
      (m.input.parameters = {
        ...m.input.parameters,
        docs: {
          ...m.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId('welcome-banner')).toBeVisible();

    // Given name is inside the h1 "Welcome Taylor" — use heading role + regex
    const heading = canvas.getByRole('heading', {
      name: /welcome/i
    });
    await expect(heading).toBeVisible();
    await expect(heading.textContent).toMatch(/Taylor/);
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
  parameters: {
    portal: {
      accountDetails: {
        givenName: undefined
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const banner = canvas.getByTestId('welcome-banner');
    await expect(banner).toBeVisible();
    // "Taylor" must NOT appear — the heading is just "Welcome"
    await expect(canvas.queryByText('Taylor')).not.toBeInTheDocument();
    // The username testid element still renders
    await expect(canvas.getByTestId('welcome-banner-username')).toBeVisible();
  }
})`,
            ...h.input.parameters?.docs?.source,
          },
        },
      }),
      (v.input.parameters = {
        ...v.input.parameters,
        docs: {
          ...v.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  decorators: [LoadingDecorator],
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const banner = canvas.getByTestId('welcome-banner');
    await expect(banner).toBeVisible();
    // No name renders when details is null
    await expect(canvas.queryByText('Taylor')).not.toBeInTheDocument();
  }
})`,
            ...v.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
b();
export {
  m as Default,
  v as Loading,
  h as NoGivenName,
  y as __namedExportsOrder,
};

'use client';
import { n as e, r as t } from './rolldown-runtime-DDwgbJsN.js';
import { Ct as n, n as r, r as i, xt as a } from './iframe-CffCyD2k.js';
import { g as o } from './react-runtime-CRRwjgl8.js';
import { n as s, t as c } from './PrimaryButton-CmBKod6n.js';
var l = t({
    CssCheck: () => _,
    DarkMode: () => m,
    Default: () => p,
    Disabled: () => h,
    StoryLinkDemo: () => g,
    __namedExportsOrder: () => v,
  }),
  u,
  d,
  f,
  p,
  m,
  h,
  g,
  _,
  v;
function y() {
  return (y = e(() => {
    (r(),
      a(),
      s(),
      (u = o()),
      ({ expect: d } = __STORYBOOK_MODULE_TEST__),
      (f = i.meta({
        component: c,
        argTypes: {
          mode: {
            options: [`light`, `dark`],
            control: `inline-radio`,
            table: { category: `Appearance` },
          },
        },
      })),
      (p = f.story({ args: { children: `Submit` } })),
      (m = f.story({ args: { children: `Continue`, mode: `dark` } })),
      (h = f.story({ args: { children: `Submit`, disabled: !0 } })),
      (g = f.story({
        args: { children: `Go to Disabled story` },
        render: (e) =>
          (0, u.jsx)(c, {
            ...e,
            onClick: n(`Components/Buttons/PrimaryButton`, `Disabled`),
          }),
      })),
      (_ = f.story({
        args: { children: `Submit` },
        play: async ({ canvas: e }) => {
          let t = e.getByRole(`button`, { name: /submit/i });
          (await d(t).toHaveAccessibleName(`Submit`),
            await d(getComputedStyle(t).backgroundColor).toBe(
              `rgb(40, 85, 118)`,
            ));
        },
      })),
      (v = [`Default`, `DarkMode`, `Disabled`, `StoryLinkDemo`, `CssCheck`]),
      (p.input.parameters = {
        ...p.input.parameters,
        docs: {
          ...p.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    children: 'Submit'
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
    children: 'Continue',
    mode: 'dark'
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
    children: 'Submit',
    disabled: true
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
  args: {
    children: 'Go to Disabled story'
  },
  render: args => <PrimaryButton {...args} onClick={linkTo('Components/Buttons/PrimaryButton', 'Disabled')} />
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
    children: 'Submit'
  },
  play: async ({
    canvas
  }) => {
    const button = canvas.getByRole('button', {
      name: /submit/i
    });
    await expect(button).toHaveAccessibleName('Submit');

    // _buttons.scss maps .btn-nmi-primary to $nmi-primary (#285576).
    await expect(getComputedStyle(button).backgroundColor).toBe('rgb(40, 85, 118)');
  }
})`,
            ..._.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
export { y as n, l as t };

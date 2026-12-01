'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { g as r } from './react-runtime-CRRwjgl8.js';
import { r as i, t as a } from './SlateEditor-C8ELtL6K.js';
var o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (t(),
      i(),
      (o = r()),
      ({ useArgs: s } = __STORYBOOK_MODULE_PREVIEW_API__),
      ({
        within: c,
        expect: l,
        fn: u,
        userEvent: d,
      } = __STORYBOOK_MODULE_TEST__),
      (f = [
        {
          type: `paragraph`,
          children: [{ text: `Thanks for the update on the application.` }],
        },
      ]),
      (p = (e) => {
        let [t, n] = s(),
          r = (t) => {
            (n({ value: t }), e.setValue(t));
          };
        return (0, o.jsx)(a, { ...t, setValue: r });
      }),
      (m = n.meta({
        title: `Components/SlateEditor`,
        component: a,
        parameters: { layout: `padded` },
        args: {
          value: f,
          setValue: u(),
          onSubmit: u(),
          placeholder: `Type your message…`,
          maxCharacters: 500,
        },
        render: p,
      })),
      (h = m.story({
        play: async ({ canvasElement: e }) => {
          let t = c(e);
          (await l(
            t.getByRole(`textbox`, { name: `Type your message…` }),
          ).toBeVisible(),
            await l(t.getByRole(`button`, { name: /send/i })).toBeVisible(),
            await l(t.getByRole(`button`, { name: /bold/i })).toBeVisible(),
            await d.type(t.getByRole(`textbox`), ` Noted.`),
            await l(
              t.getByText(`Thanks for the update on the application. Noted.`),
            ).toBeVisible(),
            await l(t.getByText(/55\s*\/\s*500/)).toBeVisible());
        },
      })),
      (g = m.story({
        args: { value: [{ type: `paragraph`, children: [{ text: `` }] }] },
        play: async ({ canvasElement: e }) => {
          let t = c(e);
          (await l(t.getByText(/0\s*\/\s*500/)).toBeVisible(),
            await t.findByText(`Type your message…`));
          let n = t.getByRole(`textbox`);
          (n.focus(),
            await d.pointer({ target: n, offset: 0, keys: `[MouseLeft]` }),
            await d.keyboard(`Hi`),
            await l(t.findByText(`Hi`)).resolves.toBeVisible(),
            await l(t.findByText(/9\s*\/\s*500/)).resolves.toBeVisible());
        },
      })),
      (_ = [`Default`, `Empty`]),
      (h.input.parameters = {
        ...h.input.parameters,
        docs: {
          ...h.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);

    // The Slate Editable surface is exposed as a textbox. Slate renders a contenteditable
    // div, which takes no accessible name from its placeholder the way a native input
    // would, so the name is asserted by role rather than just the element's presence.
    await expect(canvas.getByRole('textbox', {
      name: 'Type your message…'
    })).toBeVisible();
    await expect(canvas.getByRole('button', {
      name: /send/i
    })).toBeVisible();
    // Formatting controls are present.
    await expect(canvas.getByRole('button', {
      name: /bold/i
    })).toBeVisible();

    // Typing is what drives Slate's Editable through act; the three assertions above are
    // static chrome, so without an interaction the editor kept updating after the story
    // had ended and the warning surfaced against whichever story ran next.
    await userEvent.type(canvas.getByRole('textbox'), ' Noted.');
    await expect(canvas.getByText('Thanks for the update on the application. Noted.')).toBeVisible();
    // The counter measures serialised HTML length, not visible characters: the 48
    // characters above plus the <p></p> wrapper.
    await expect(canvas.getByText(/55\\s*\\/\\s*500/)).toBeVisible();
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
    value: [{
      type: 'paragraph',
      children: [{
        text: ''
      }]
    }]
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText(/0\\s*\\/\\s*500/)).toBeVisible();
    await canvas.findByText('Type your message…');
    const textbox = canvas.getByRole('textbox');
    // Cover an already-focused empty editor. type()'s default synthetic click
    // can put its caret in Slate's noneditable placeholder; offset 0 targets
    // the editable text instead.
    textbox.focus();
    await userEvent.pointer({
      target: textbox,
      offset: 0,
      keys: '[MouseLeft]'
    });
    await userEvent.keyboard('Hi');

    // Slate commits typed text through a deferred render, so a one-shot getByText
    // can run first under CI load; findByText retries until it lands.
    await expect(canvas.findByText('Hi')).resolves.toBeVisible();
    await expect(canvas.findByText(/9\\s*\\/\\s*500/)).resolves.toBeVisible();
  }
})`,
            ...g.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
v();
export { h as Default, g as Empty, _ as __namedExportsOrder };

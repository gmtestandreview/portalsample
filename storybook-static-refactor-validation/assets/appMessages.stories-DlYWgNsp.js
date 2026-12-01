'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  _t as t,
  a as n,
  gt as r,
  n as i,
  r as a,
  s as o,
} from './iframe-CffCyD2k.js';
import { o as s, s as c } from './browser-X-SPwIES.js';
import { r as l, t as u } from './appMessages-BonAWfEF.js';
var d, f, p, m, h;
function g() {
  return (g = e(() => {
    (i(),
      t(),
      c(),
      n(),
      l(),
      ({ expect: d, waitFor: f } = __STORYBOOK_MODULE_TEST__),
      (p = a.meta({
        title: `Routes/TypeApproval/Manage/ApplicationMessages`,
        component: u,
        decorators: [o],
        beforeEach({ msw: e }) {
          e.use(
            r.get(`/api/request-for-pattern-approval/PA-1/app-messages`, () =>
              s.json({
                requestForPatternApprovalMessageDetails: {
                  currentPage: 1,
                  totalPages: 1,
                  totalCount: 0,
                  items: [],
                },
              }),
            ),
          );
        },
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            initialEntries: [`/ta/PA-1/manage?tab=messages`],
            routePath: `/ta/:id/manage`,
          },
        },
      })),
      (m = p.story({
        play: async ({ canvas: e, userEvent: t }) => {
          (await d(await e.findByText(`No messages to display`)).toBeVisible(),
            await d(
              e.getByRole(`combobox`, { name: `Select your view` }),
            ).toBeEnabled());
          let n = () => e.getByRole(`textbox`, { name: `Message NMI` });
          (await f(
            async () => {
              let e = n();
              (e.focus(),
                await t.pointer({ target: e, offset: 0, keys: `[MouseLeft]` }));
              let r = globalThis.getSelection()?.anchorNode ?? null;
              await d(r !== null && e.contains(r)).toBe(!0);
            },
            { timeout: 5e3 },
          ),
            await t.keyboard(`Hi`),
            await f(() => d(n()).toHaveTextContent(`Hi`)),
            await d(await e.findByText(/^9\s*\//)).toBeVisible());
        },
      })),
      (h = [`MessagesTab`]),
      (m.input.parameters = {
        ...m.input.parameters,
        docs: {
          ...m.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvas,
    userEvent
  }) => {
    await expect(await canvas.findByText('No messages to display')).toBeVisible();
    await expect(canvas.getByRole('combobox', {
      name: 'Select your view'
    })).toBeEnabled();
    const getEditor = () => canvas.getByRole('textbox', {
      name: 'Message NMI'
    });
    // click()/type() aim at the element centre, which is Slate's noneditable
    // placeholder, so the keystrokes are lost. Offset 0 targets the editable text.
    // Keystrokes sent before the caret is inside the editor are also dropped, so
    // retry the focus until the selection has landed there before typing.
    await waitFor(async () => {
      const editor = getEditor();
      editor.focus();
      await userEvent.pointer({
        target: editor,
        offset: 0,
        keys: '[MouseLeft]'
      });
      const anchor = globalThis.getSelection()?.anchorNode ?? null;
      await expect(anchor !== null && editor.contains(anchor)).toBe(true);
    }, {
      timeout: 5000
    });
    await userEvent.keyboard('Hi');
    // Slate commits typed text through a deferred React render, so the
    // placeholder can still be in the DOM when keyboard() resolves under load.
    await waitFor(() => expect(getEditor()).toHaveTextContent('Hi'));
    await expect(await canvas.findByText(/^9\\s*\\//)).toBeVisible();
  }
})`,
            ...m.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
g();
export { m as MessagesTab, h as __namedExportsOrder };

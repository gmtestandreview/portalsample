'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { c as r, g as i, i as a, o, t as s } from './react-runtime-CRRwjgl8.js';
import { n as c, t as l } from './RouteLeavingGuard-CS9hv0j1.js';
var u, d, f, p, m, h, g, _, v, y, b, x, S;
function C() {
  return (C = e(() => {
    (t(),
      r(),
      c(),
      (u = i()),
      ({
        expect: d,
        userEvent: f,
        screen: p,
        waitFor: m,
        within: h,
      } = __STORYBOOK_MODULE_TEST__),
      (g = ({ when: e = !1, title: t, body: n, cancelBtn: r, confirmBtn: i }) =>
        (0, u.jsxs)(o, {
          children: [
            (0, u.jsx)(a, {
              path: `/form`,
              element: (0, u.jsxs)(`form`, {
                children: [
                  (0, u.jsx)(l, {
                    when: e,
                    title: t,
                    body: n,
                    cancelBtn: r,
                    confirmBtn: i,
                  }),
                  (0, u.jsxs)(`p`, {
                    children: [
                      `You are on the form page. Changes are`,
                      ` `,
                      (0, u.jsx)(`strong`, {
                        children: e ? `unsaved` : `saved`,
                      }),
                      `.`,
                    ],
                  }),
                  (0, u.jsx)(s, { to: `/other`, children: `Leave this page` }),
                ],
              }),
            }),
            (0, u.jsx)(a, {
              path: `/other`,
              element: (0, u.jsx)(`p`, { children: `You left the page.` }),
            }),
          ],
        })),
      (_ = n.meta({
        title: `Components/RouteLeavingGuard`,
        component: l,
        argTypes: {
          when: {
            description: `Whether navigation should be intercepted.`,
            table: {
              type: { summary: `boolean` },
              defaultValue: { summary: `false` },
            },
          },
          title: {
            description: `Heading shown in the confirmation modal.`,
            table: {
              type: { summary: `ReactNode` },
              defaultValue: { summary: `'Unsaved changes'` },
            },
          },
          body: {
            description: `Message shown in the confirmation modal.`,
            table: {
              type: { summary: `ReactNode` },
              defaultValue: {
                summary: `'You have made changes to this form. You can discard your changes, or cancel to stay on the page.'`,
              },
            },
          },
          cancelBtn: {
            description: `Label or content for the cancel action.`,
            table: {
              type: { summary: `ReactNode` },
              defaultValue: { summary: `'Cancel'` },
            },
          },
          confirmBtn: {
            description: `Label or content for the discard action.`,
            table: {
              type: { summary: `ReactNode` },
              defaultValue: { summary: `'Discard changes'` },
            },
          },
          onProceed: {
            description: `Runs immediately before confirmed navigation proceeds.`,
            control: !1,
            table: {
              type: { summary: `() => void` },
              defaultValue: { summary: `undefined` },
            },
          },
        },
        parameters: {
          portal: { initialEntries: [`/form`] },
          docs: {
            description: {
              component:
                'Guards SPA navigation when a form has unsaved changes. Requires a React Router data router context (`useBlocker`) and no form library: callers pass `when` and an optional `onProceed`. The guard is inactive when `when={false}`. When `when={true}`, any in-app link click or programmatic navigation is intercepted and the confirmation modal is shown. Browser refresh/close is not covered — that path requires a separate `onbeforeunload` handler.',
            },
          },
        },
      })),
      (v = _.story({
        name: `Idle — guard inactive`,
        render: () => (0, u.jsx)(g, { when: !1 }),
      })),
      (y = _.story({
        name: `Active — confirmation modal on navigation`,
        render: () => (0, u.jsx)(g, { when: !0 }),
        play: async ({ canvas: e }) => {
          let t = e.getByRole(`link`, { name: /leave this page/i });
          await f.click(t);
          let n = await p.findByRole(`dialog`, { name: /unsaved changes/i });
          (await m(() => d(n).toBeVisible()),
            await d(
              h(n).getByRole(`button`, { name: /^cancel$/i }),
            ).toBeVisible(),
            await d(
              h(n).getByRole(`button`, { name: /discard changes/i }),
            ).toBeVisible());
        },
      })),
      (b = _.story({
        name: `Custom title, body, and button labels`,
        render: () =>
          (0, u.jsx)(g, {
            when: !0,
            title: `Are you sure you want to log out?`,
            body: `Any changes made will not be saved if you log out. You can log out, or cancel to stay on the page.`,
            cancelBtn: `Cancel`,
            confirmBtn: `Yes, logout`,
          }),
        play: async ({ canvas: e }) => {
          let t = e.getByRole(`link`, { name: /leave this page/i });
          await f.click(t);
          let n = await p.findByRole(`dialog`, {
            name: /are you sure you want to log out\?/i,
          });
          (await m(() => d(n).toBeVisible()),
            await d(
              h(n).getByText(/Any changes made will not be saved/),
            ).toBeVisible(),
            await d(
              h(n).getByRole(`button`, { name: /yes, logout/i }),
            ).toBeVisible());
        },
      })),
      (x = _.story({
        name: `Confirm navigation — modal clears and user proceeds`,
        render: () => (0, u.jsx)(g, { when: !0 }),
        play: async ({ canvas: e }) => {
          let t = e.getByRole(`link`, { name: /leave this page/i });
          await f.click(t);
          let n = await p.findByRole(`dialog`, { name: /unsaved changes/i }),
            r = h(n).getByRole(`button`, { name: /discard changes/i });
          (await f.click(r),
            await d(e.findByText(`You left the page.`)).resolves.toBeVisible());
        },
      })),
      (S = [
        `Idle`,
        `InterceptedNavigation`,
        `CustomCopy`,
        `ProceedAfterConfirm`,
      ]),
      (v.input.parameters = {
        ...v.input.parameters,
        docs: {
          ...v.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  name: 'Idle — guard inactive',
  render: () => <GuardHarness when={false} />
})`,
            ...v.input.parameters?.docs?.source,
          },
        },
      }),
      (y.input.parameters = {
        ...y.input.parameters,
        docs: {
          ...y.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  name: 'Active — confirmation modal on navigation',
  render: () => <GuardHarness when={true} />,
  play: async ({
    canvas
  }) => {
    // Link is in the canvas (inside Routes); modal renders via Bootstrap portal into document.body
    const link = canvas.getByRole('link', {
      name: /leave this page/i
    });
    await userEvent.click(link);
    const dialog = await screen.findByRole('dialog', {
      name: /unsaved changes/i
    });
    await waitFor(() => expect(dialog).toBeVisible());
    await expect(within(dialog).getByRole('button', {
      name: /^cancel$/i
    })).toBeVisible();
    await expect(within(dialog).getByRole('button', {
      name: /discard changes/i
    })).toBeVisible();
  }
})`,
            ...y.input.parameters?.docs?.source,
          },
        },
      }),
      (b.input.parameters = {
        ...b.input.parameters,
        docs: {
          ...b.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  name: 'Custom title, body, and button labels',
  render: () => <GuardHarness when={true} title='Are you sure you want to log out?' body='Any changes made will not be saved if you log out. You can log out, or cancel to stay on the page.' cancelBtn='Cancel' confirmBtn='Yes, logout' />,
  play: async ({
    canvas
  }) => {
    const link = canvas.getByRole('link', {
      name: /leave this page/i
    });
    await userEvent.click(link);
    const dialog = await screen.findByRole('dialog', {
      name: /are you sure you want to log out\\?/i
    });
    await waitFor(() => expect(dialog).toBeVisible());
    await expect(within(dialog).getByText(/Any changes made will not be saved/)).toBeVisible();
    await expect(within(dialog).getByRole('button', {
      name: /yes, logout/i
    })).toBeVisible();
  }
})`,
            ...b.input.parameters?.docs?.source,
          },
        },
      }),
      (x.input.parameters = {
        ...x.input.parameters,
        docs: {
          ...x.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  name: 'Confirm navigation — modal clears and user proceeds',
  render: () => <GuardHarness when={true} />,
  play: async ({
    canvas
  }) => {
    const link = canvas.getByRole('link', {
      name: /leave this page/i
    });
    await userEvent.click(link);
    const dialog = await screen.findByRole('dialog', {
      name: /unsaved changes/i
    });
    const leaveButton = within(dialog).getByRole('button', {
      name: /discard changes/i
    });
    await userEvent.click(leaveButton);

    // After navigation the /other route replaces /form content in canvas
    await expect(canvas.findByText('You left the page.')).resolves.toBeVisible();
  }
})`,
            ...x.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
C();
export {
  b as CustomCopy,
  v as Idle,
  y as InterceptedNavigation,
  x as ProceedAfterConfirm,
  S as __namedExportsOrder,
};

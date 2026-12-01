'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { c as a, g as o, t as s } from './react-runtime-CRRwjgl8.js';
import { n as c, t as l } from './RhfTextInput-CV6JRHVx.js';
import { n as u, t as d } from './RhfUnsavedFormPrompt-BXlfg8rr.js';
var f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (n(),
      a(),
      c(),
      t(),
      u(),
      (f = o()),
      ({
        expect: p,
        screen: m,
        waitFor: h,
        within: g,
      } = __STORYBOOK_MODULE_TEST__),
      (_ = `/form`),
      (v = `/other`),
      (y = `Acme Pty Ltd`),
      (b = `Beta Labs`),
      (x = `Organisation name`),
      (S = /unsaved changes/i),
      (C = () =>
        (0, f.jsxs)(f.Fragment, {
          children: [
            (0, f.jsx)(d, {}),
            (0, f.jsx)(`h2`, { children: `RHF organisation form` }),
            (0, f.jsx)(l, { name: `organisationName`, label: x }),
            (0, f.jsx)(s, { to: v, children: `Leave this form` }),
          ],
        })),
      (w = () => {
        let e = [];
        return {
          pathnames: e,
          observeLocation: (t) => {
            e.push(t.pathname);
          },
        };
      }),
      (T = () => ({ clean: w(), blocked: w(), cancel: w(), confirm: w() })),
      (E = T()),
      (D = () => {
        for (let e of Object.values(E)) e.pathnames.length = 0;
      }),
      (O = (e) => ({
        initialEntries: [_],
        destinationRoutes: [
          {
            path: v,
            element: (0, f.jsx)(`p`, { children: `Destination reached` }),
          },
        ],
        observeLocation: e,
        rhf: { defaultValues: { organisationName: y } },
      })),
      (k = r.meta({
        title: `Forms/UnsavedFormPrompt`,
        component: d,
        decorators: [i],
        beforeEach: D,
        parameters: {
          layout: `padded`,
          docs: {
            description: {
              component: `React Hook Form adapter over the shared unsaved-changes rule. It blocks in-app navigation while the form is dirty. Browser refresh, reload and tab close are not intercepted and are not covered by these stories.`,
            },
          },
        },
      })),
      (A = async (e, t) => {
        let n = e.getByLabelText(x);
        return (
          await t.clear(n),
          await t.type(n, b),
          await t.click(e.getByRole(`link`, { name: `Leave this form` })),
          { dialog: await m.findByRole(`dialog`, { name: S }) }
        );
      }),
      (j = () => h(() => p(m.queryByRole(`dialog`)).toBeNull())),
      (M = k.story({
        name: `RHF — clean form navigates without a modal`,
        parameters: { portal: O(E.clean.observeLocation) },
        render: () => (0, f.jsx)(C, {}),
        play: async ({ canvas: e, userEvent: t }) => {
          (await t.click(e.getByRole(`link`, { name: `Leave this form` })),
            await p(await e.findByText(`Destination reached`)).toBeVisible(),
            await p(m.queryByRole(`dialog`)).toBeNull(),
            await p(E.clean.pathnames.at(-1)).toBe(`/other`));
        },
      })),
      (N = k.story({
        name: `RHF — dirty navigation is blocked`,
        parameters: { portal: O(E.blocked.observeLocation) },
        render: () => (0, f.jsx)(C, {}),
        play: async ({ canvas: e, userEvent: t }) => {
          let { dialog: n } = await A(e, t);
          (await h(() => p(n).toBeVisible()),
            await p(
              g(n).getByRole(`button`, { name: `Discard changes` }),
            ).toBeVisible(),
            await p(
              e.getByRole(`heading`, {
                level: 2,
                name: `RHF organisation form`,
              }),
            ).toBeVisible(),
            await p(e.queryByText(`Destination reached`)).toBeNull(),
            await p(E.blocked.pathnames.at(-1)).toBe(`/form`),
            await p(E.blocked.pathnames).not.toContain(`/other`));
        },
      })),
      (P = k.story({
        name: `RHF — cancel retains the entered value`,
        parameters: { portal: O(E.cancel.observeLocation) },
        render: () => (0, f.jsx)(C, {}),
        play: async ({ canvas: e, userEvent: t }) => {
          let { dialog: n } = await A(e, t);
          (await t.click(g(n).getByRole(`button`, { name: `Cancel` })),
            await j(),
            await p(e.getByLabelText(x)).toHaveValue(`Beta Labs`),
            await p(
              e.getByRole(`heading`, {
                level: 2,
                name: `RHF organisation form`,
              }),
            ).toBeVisible(),
            await p(e.queryByText(`Destination reached`)).toBeNull(),
            await p(E.cancel.pathnames.at(-1)).toBe(`/form`),
            await p(E.cancel.pathnames).not.toContain(`/other`));
        },
      })),
      (F = k.story({
        name: `RHF — confirm proceeds to the destination`,
        parameters: { portal: O(E.confirm.observeLocation) },
        render: () => (0, f.jsx)(C, {}),
        play: async ({ canvas: e, userEvent: t }) => {
          let { dialog: n } = await A(e, t);
          (await t.click(g(n).getByRole(`button`, { name: `Discard changes` })),
            await p(await e.findByText(`Destination reached`)).toBeVisible(),
            await j(),
            await p(E.confirm.pathnames.at(-1)).toBe(`/other`));
        },
      })),
      (I = [
        `RhfCleanNavigates`,
        `RhfDirtyBlocked`,
        `RhfCancelRetainsValue`,
        `RhfConfirmProceeds`,
      ]),
      (M.input.parameters = {
        ...M.input.parameters,
        docs: {
          ...M.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  name: 'RHF — clean form navigates without a modal',
  parameters: {
    portal: portalFor(rhfLog.clean.observeLocation)
  },
  render: () => <RhfSurface />,
  play: async ({
    canvas,
    userEvent: user
  }) => {
    await user.click(canvas.getByRole('link', {
      name: 'Leave this form'
    }));
    await expect(await canvas.findByText('Destination reached')).toBeVisible();
    await expect(screen.queryByRole('dialog')).toBeNull();
    await expect(rhfLog.clean.pathnames.at(-1)).toBe('/other');
  }
})`,
            ...M.input.parameters?.docs?.source,
          },
        },
      }),
      (N.input.parameters = {
        ...N.input.parameters,
        docs: {
          ...N.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  name: 'RHF — dirty navigation is blocked',
  parameters: {
    portal: portalFor(rhfLog.blocked.observeLocation)
  },
  render: () => <RhfSurface />,
  play: async ({
    canvas,
    userEvent: user
  }) => {
    const {
      dialog
    } = await makeDirtyAndLeave(canvas, user);
    await waitFor(() => expect(dialog).toBeVisible());
    await expect(within(dialog).getByRole('button', {
      name: 'Discard changes'
    })).toBeVisible();
    await expect(canvas.getByRole('heading', {
      level: 2,
      name: 'RHF organisation form'
    })).toBeVisible();
    await expect(canvas.queryByText('Destination reached')).toBeNull();
    await expect(rhfLog.blocked.pathnames.at(-1)).toBe('/form');
    await expect(rhfLog.blocked.pathnames).not.toContain('/other');
  }
})`,
            ...N.input.parameters?.docs?.source,
          },
        },
      }),
      (P.input.parameters = {
        ...P.input.parameters,
        docs: {
          ...P.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  name: 'RHF — cancel retains the entered value',
  parameters: {
    portal: portalFor(rhfLog.cancel.observeLocation)
  },
  render: () => <RhfSurface />,
  play: async ({
    canvas,
    userEvent: user
  }) => {
    const {
      dialog
    } = await makeDirtyAndLeave(canvas, user);
    await user.click(within(dialog).getByRole('button', {
      name: 'Cancel'
    }));
    await expectGuardGone();
    await expect(canvas.getByLabelText(NAME_LABEL)).toHaveValue('Beta Labs');
    await expect(canvas.getByRole('heading', {
      level: 2,
      name: 'RHF organisation form'
    })).toBeVisible();
    await expect(canvas.queryByText('Destination reached')).toBeNull();
    await expect(rhfLog.cancel.pathnames.at(-1)).toBe('/form');
    await expect(rhfLog.cancel.pathnames).not.toContain('/other');
  }
})`,
            ...P.input.parameters?.docs?.source,
          },
        },
      }),
      (F.input.parameters = {
        ...F.input.parameters,
        docs: {
          ...F.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  name: 'RHF — confirm proceeds to the destination',
  parameters: {
    portal: portalFor(rhfLog.confirm.observeLocation)
  },
  render: () => <RhfSurface />,
  play: async ({
    canvas,
    userEvent: user
  }) => {
    const {
      dialog
    } = await makeDirtyAndLeave(canvas, user);
    await user.click(within(dialog).getByRole('button', {
      name: 'Discard changes'
    }));
    await expect(await canvas.findByText('Destination reached')).toBeVisible();
    await expectGuardGone();
    await expect(rhfLog.confirm.pathnames.at(-1)).toBe('/other');
  }
})`,
            ...F.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
L();
export {
  P as RhfCancelRetainsValue,
  M as RhfCleanNavigates,
  F as RhfConfirmProceeds,
  N as RhfDirtyBlocked,
  I as __namedExportsOrder,
};

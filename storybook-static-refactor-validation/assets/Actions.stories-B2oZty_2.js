'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './Actions-DU-UFaIi.js';
var s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (n(),
      a(),
      t(),
      ({ expect: s, userEvent: c } = __STORYBOOK_MODULE_TEST__),
      (l = r.meta({
        title: `Components/Actions`,
        component: o,
        decorators: [i],
        parameters: { layout: `centered` },
        args: {
          id: `request-actions`,
          dropDownActions: [
            {
              action: `view`,
              text: `View details`,
              route: `/quotation/Q-2024-000456`,
            },
            { action: `copy`, text: `Request recalibration` },
            { action: `delete`, text: `Delete draft` },
          ],
        },
      })),
      (u = l.story({
        play: async ({ canvas: e }) => {
          (await c.click(e.getByRole(`button`, { name: `Actions` })),
            await s(
              e.getByRole(`menuitem`, { name: `View details` }),
            ).toBeVisible());
        },
      })),
      (d = l.story({
        args: { as: `icon`, buttonAriaTitle: `for request RFQ-2024-001234` },
        play: async ({ canvas: e }) => {
          let t = e.getByRole(`button`, {
            name: `Actions for request RFQ-2024-001234`,
          });
          (await s(t).toHaveAccessibleName(
            `Actions for request RFQ-2024-001234`,
          ),
            await c.click(t),
            await s(
              e.getByRole(`menuitem`, { name: `Delete draft` }),
            ).toBeVisible());
        },
      })),
      (f = [`TextButton`, `IconButton`]),
      (u.input.parameters = {
        ...u.input.parameters,
        docs: {
          ...u.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvas
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'Actions'
    }));
    await expect(canvas.getByRole('menuitem', {
      name: 'View details'
    })).toBeVisible();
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
    as: 'icon',
    buttonAriaTitle: 'for request RFQ-2024-001234'
  },
  play: async ({
    canvas
  }) => {
    const trigger = canvas.getByRole('button', {
      name: 'Actions for request RFQ-2024-001234'
    });
    await expect(trigger).toHaveAccessibleName('Actions for request RFQ-2024-001234');
    await userEvent.click(trigger);
    await expect(canvas.getByRole('menuitem', {
      name: 'Delete draft'
    })).toBeVisible();
  }
})`,
            ...d.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
p();
export { d as IconButton, u as TextButton, f as __namedExportsOrder };

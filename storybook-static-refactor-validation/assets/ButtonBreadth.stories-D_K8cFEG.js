'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import {
  c as a,
  g as o,
  p as s,
  t as c,
  y as l,
} from './react-runtime-CRRwjgl8.js';
import { n as u, t as d } from './ButtonGroup-C7Ij1R8A.js';
import { n as f, t as p } from './EditButton-CoLdxpBz.js';
var m, h, g, _, v, y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    (n(),
      a(),
      (m = l()),
      u(),
      f(),
      t(),
      (h = o()),
      ({ expect: g } = __STORYBOOK_MODULE_TEST__),
      (_ = r.meta({
        title: `Components/Buttons/Breadth`,
        component: d,
        decorators: [i],
        parameters: { layout: `centered` },
      })),
      (v = () => {
        let { requestId: e } = s();
        return (0, h.jsxs)(`p`, {
          children: [`Editing request `, e, ` organisation and contact`],
        });
      }),
      (y = () => (0, m.createElement)(m.Fragment)),
      (b = {
        left: () =>
          (0, h.jsx)(c, {
            className: `btn btn-tertiary`,
            to: `/dashboard`,
            children: `Cancel`,
          }),
        right: () =>
          (0, h.jsx)(`a`, {
            className: `btn btn-secondary`,
            href: `https://measurement.gov.au`,
            target: `_blank`,
            rel: `noreferrer`,
            children: `External reference`,
          }),
      }),
      (x = _.story({
        args: b,
        play: async ({ canvas: e }) => {
          let t = e.getAllByRole(`link`);
          await g(t.map((e) => e.textContent)).toEqual([
            `Cancel`,
            `External reference`,
          ]);
          let n = e.getByRole(`link`, { name: `External reference` });
          (await g(n).toHaveAttribute(`href`, `https://measurement.gov.au`),
            await g(n).toHaveAttribute(`target`, `_blank`),
            await g(e.getByRole(`link`, { name: `Cancel` })).toHaveAttribute(
              `href`,
              `/dashboard`,
            ));
        },
      })),
      (S = _.story({
        parameters: {
          portal: {
            destinationRoutes: [
              {
                path: `/dashboard`,
                element: (0, h.jsx)(`p`, { children: `Dashboard destination` }),
              },
            ],
          },
        },
        args: b,
        play: async ({ canvas: e, userEvent: t }) => {
          (e.getByRole(`link`, { name: `Cancel` }).focus(),
            await t.keyboard(`{Enter}`),
            await g(await e.findByText(`Dashboard destination`)).toBeVisible());
        },
      })),
      (C = _.story({
        args: { left: y, right: y },
        render: () =>
          (0, h.jsx)(p, {
            link: `/request-for-quote/123/organisation-and-contact`,
          }),
        parameters: {
          portal: {
            destinationRoutes: [
              {
                path: `/request-for-quote/:requestId/organisation-and-contact`,
                element: (0, h.jsx)(v, {}),
              },
            ],
          },
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (e.getByRole(`button`, { name: `Edit this section` }).focus(),
            await t.keyboard(`{Enter}`),
            await g(
              await e.findByText(
                `Editing request 123 organisation and contact`,
              ),
            ).toBeVisible());
        },
      })),
      (w = [
        `GroupedActions`,
        `GroupedActionsKeyboardNavigation`,
        `EditSection`,
      ]),
      (x.input.parameters = {
        ...x.input.parameters,
        docs: {
          ...x.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: groupedActionsArgs,
  play: async ({
    canvas
  }) => {
    const links = canvas.getAllByRole('link');
    await expect(links.map(link => link.textContent)).toEqual(['Cancel', 'External reference']);
    const externalReference = canvas.getByRole('link', {
      name: 'External reference'
    });
    await expect(externalReference).toHaveAttribute('href', 'https://measurement.gov.au');
    await expect(externalReference).toHaveAttribute('target', '_blank');
    await expect(canvas.getByRole('link', {
      name: 'Cancel'
    })).toHaveAttribute('href', '/dashboard');
  }
})`,
            ...x.input.parameters?.docs?.source,
          },
        },
      }),
      (S.input.parameters = {
        ...S.input.parameters,
        docs: {
          ...S.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      destinationRoutes: [{
        path: '/dashboard',
        element: <p>Dashboard destination</p>
      }]
    }
  },
  args: groupedActionsArgs,
  play: async ({
    canvas,
    userEvent
  }) => {
    const cancel = canvas.getByRole('link', {
      name: 'Cancel'
    });
    cancel.focus();
    await userEvent.keyboard('{Enter}');
    await expect(await canvas.findByText('Dashboard destination')).toBeVisible();
  }
})`,
            ...S.input.parameters?.docs?.source,
          },
        },
      }),
      (C.input.parameters = {
        ...C.input.parameters,
        docs: {
          ...C.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    left: renderNothing,
    right: renderNothing
  },
  render: () => <EditButton link='/request-for-quote/123/organisation-and-contact' />,
  parameters: {
    portal: {
      destinationRoutes: [{
        path: '/request-for-quote/:requestId/organisation-and-contact',
        element: <EditDestination />
      }]
    }
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    const editButton = canvas.getByRole('button', {
      name: 'Edit this section'
    });
    editButton.focus();
    await userEvent.keyboard('{Enter}');
    await expect(await canvas.findByText('Editing request 123 organisation and contact')).toBeVisible();
  }
})`,
            ...C.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
T();
export {
  C as EditSection,
  x as GroupedActions,
  S as GroupedActionsKeyboardNavigation,
  w as __namedExportsOrder,
};

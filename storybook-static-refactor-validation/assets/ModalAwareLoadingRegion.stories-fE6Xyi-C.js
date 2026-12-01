'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { g as r } from './react-runtime-CRRwjgl8.js';
import { n as i, t as a } from './ModalAwareLoadingRegion-0FwY6Pec.js';
var o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (t(),
      i(),
      (o = r()),
      ({ expect: s } = __STORYBOOK_MODULE_TEST__),
      (c = n.meta({
        title: `Components/ModalAwareLoadingRegion`,
        component: a,
        parameters: { layout: `fullscreen` },
        args: {
          children: (0, o.jsx)(`p`, {
            children: `Application details are ready.`,
          }),
          isDataLoading: !1,
          isModalOpen: !1,
        },
      })),
      (l = c.story()),
      (u = c.story({
        args: { isDataLoading: !0 },
        play: async ({ canvas: e }) => {
          await s(e.getByText(`Loading data...`)).toBeVisible();
        },
      })),
      (d = c.story({
        args: { isDataLoading: !0, isModalOpen: !0 },
        play: async ({ canvas: e }) => {
          (await s(e.getByText(`Application details are ready.`)).toBeVisible(),
            await s(e.queryByText(`Loading data...`)).not.toBeInTheDocument());
        },
      })),
      (f = [`ContentReady`, `Loading`, `LoadingWhileModalIsOpen`]),
      (l.input.parameters = {
        ...l.input.parameters,
        docs: {
          ...l.input.parameters?.docs,
          source: {
            originalSource: `meta.story()`,
            ...l.input.parameters?.docs?.source,
          },
        },
      }),
      (u.input.parameters = {
        ...u.input.parameters,
        docs: {
          ...u.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    isDataLoading: true
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('Loading data...')).toBeVisible();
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
    isDataLoading: true,
    isModalOpen: true
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('Application details are ready.')).toBeVisible();
    await expect(canvas.queryByText('Loading data...')).not.toBeInTheDocument();
  }
})`,
            ...d.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
p();
export {
  l as ContentReady,
  u as Loading,
  d as LoadingWhileModalIsOpen,
  f as __namedExportsOrder,
};

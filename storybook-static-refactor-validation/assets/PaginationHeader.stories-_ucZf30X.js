'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { n as r, t as i } from './PaginationHeader-wEO61pRr.js';
var a, o, s, c, l;
function u() {
  return (u = e(() => {
    (t(),
      r(),
      ({ expect: a } = __STORYBOOK_MODULE_TEST__),
      (o = n.meta({
        title: `Components/PaginationHeader`,
        component: i,
        parameters: { layout: `centered` },
        args: { totalCount: 56, pageSize: 10, currentPage: 3 },
      })),
      (s = o.story({
        play: async ({ canvasElement: e }) => {
          await a(e).toHaveTextContent(`Displaying 21 - 30 of 56 Results`);
        },
      })),
      (c = o.story({
        args: { totalCount: 56, pageSize: 10, currentPage: 6 },
        play: async ({ canvasElement: e }) => {
          await a(e).toHaveTextContent(`Displaying 51 - 56 of 56 Results`);
        },
      })),
      (l = [`MidPage`, `LastPage`]),
      (s.input.parameters = {
        ...s.input.parameters,
        docs: {
          ...s.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement).toHaveTextContent('Displaying 21 - 30 of 56 Results');
  }
})`,
            ...s.input.parameters?.docs?.source,
          },
        },
      }),
      (c.input.parameters = {
        ...c.input.parameters,
        docs: {
          ...c.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    totalCount: 56,
    pageSize: 10,
    currentPage: 6
  },
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement).toHaveTextContent('Displaying 51 - 56 of 56 Results');
  }
})`,
            ...c.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
u();
export { c as LastPage, s as MidPage, l as __namedExportsOrder };

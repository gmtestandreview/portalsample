'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { g as r, y as i } from './react-runtime-CRRwjgl8.js';
import { n as a, t as o } from './Pagination-CNFcuQzO.js';
var s, c, l, u, d, f, p, m, h, g, _, v, y, b;
function x() {
  return (x = e(() => {
    (t(),
      (s = i()),
      a(),
      (c = r()),
      ({
        within: l,
        expect: u,
        fn: d,
        userEvent: f,
      } = __STORYBOOK_MODULE_TEST__),
      (p = ({ totalPages: e, startPage: t = 1 }) => {
        let [n, r] = (0, s.useState)(t);
        return (0, c.jsx)(`div`, {
          className: `py-4`,
          children: (0, c.jsx)(o, {
            currentPage: n,
            totalPages: e,
            onPageChange: r,
            containerClassName: `d-flex justify-content-center`,
          }),
        });
      }),
      (m = n.meta({
        title: `Components/Pagination`,
        component: o,
        parameters: { layout: `centered` },
      })),
      (h = m.story({
        args: { currentPage: 6, totalPages: 12, onPageChange: d() },
        render: () => (0, c.jsx)(p, { totalPages: 12, startPage: 6 }),
      })),
      (g = m.story({
        args: { currentPage: 1, totalPages: 1, onPageChange: d() },
        render: () => (0, c.jsx)(p, { totalPages: 1 }),
      })),
      (_ = m.story({
        args: { currentPage: 1, totalPages: 12, onPageChange: d() },
        render: () => (0, c.jsx)(p, { totalPages: 12, startPage: 1 }),
        play: async ({ canvasElement: e }) => {
          let t = l(e).getByText(/page 1 of 12/i);
          (await u(t).toBeVisible(),
            await u(e.querySelector(`.firstpage`)).toHaveClass(`d-none`));
        },
      })),
      (v = m.story({
        args: { currentPage: 12, totalPages: 12, onPageChange: d() },
        render: () => (0, c.jsx)(p, { totalPages: 12, startPage: 12 }),
        play: async ({ canvasElement: e }) => {
          let t = l(e).getByText(/page 12 of 12/i);
          await u(t).toBeVisible();
          let n = e.querySelector(`.lastpage`);
          await u(n).toHaveClass(`d-none`);
        },
      })),
      (y = m.story({
        args: { currentPage: 3, totalPages: 8, onPageChange: d() },
        render: () => (0, c.jsx)(p, { totalPages: 8, startPage: 3 }),
        play: async ({ canvasElement: e }) => {
          let t = l(e);
          await u(t.getByText(`Page 3 of 8`)).toBeVisible();
          let n = f.setup(),
            r = t.getByRole(`button`, { name: /page 4/i });
          (await n.click(r),
            await u(t.getByText(/page 4 of 8/i)).toBeVisible());
        },
      })),
      (b = [
        `MidRange`,
        `SinglePageHidden`,
        `FirstPage`,
        `LastPage`,
        `CustomStyleVariant`,
      ]),
      (h.input.parameters = {
        ...h.input.parameters,
        docs: {
          ...h.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    currentPage: 6,
    totalPages: 12,
    onPageChange: fn()
  },
  render: () => <PaginationStory totalPages={12} startPage={6} />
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
    currentPage: 1,
    totalPages: 1,
    onPageChange: fn()
  },
  render: () => <PaginationStory totalPages={1} />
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
    currentPage: 1,
    totalPages: 12,
    onPageChange: fn()
  },
  render: () => <PaginationStory totalPages={12} startPage={1} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const pageText = canvas.getByText(/page 1 of 12/i);
    await expect(pageText).toBeVisible();
    await expect(canvasElement.querySelector('.firstpage')).toHaveClass('d-none');
  }
})`,
            ..._.input.parameters?.docs?.source,
          },
        },
      }),
      (v.input.parameters = {
        ...v.input.parameters,
        docs: {
          ...v.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    currentPage: 12,
    totalPages: 12,
    onPageChange: fn()
  },
  render: () => <PaginationStory totalPages={12} startPage={12} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const pageText = canvas.getByText(/page 12 of 12/i);
    await expect(pageText).toBeVisible();

    // Last link hidden at last page
    const lastLink = canvasElement.querySelector('.lastpage');
    await expect(lastLink).toHaveClass('d-none');
  }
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
  args: {
    currentPage: 3,
    totalPages: 8,
    onPageChange: fn()
  },
  render: () => <PaginationStory totalPages={8} startPage={3} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Page 3 of 8')).toBeVisible();
    const user = userEvent.setup();
    const page4Btn = canvas.getByRole('button', {
      name: /page 4/i
    });
    await user.click(page4Btn);
    await expect(canvas.getByText(/page 4 of 8/i)).toBeVisible();
  }
})`,
            ...y.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
x();
export {
  y as CustomStyleVariant,
  _ as FirstPage,
  v as LastPage,
  h as MidRange,
  g as SinglePageHidden,
  b as __namedExportsOrder,
};

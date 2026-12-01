'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { g as a, y as o } from './react-runtime-CRRwjgl8.js';
import { n as s, t as c } from './ContentModal-CjcFrJn6.js';
var l, u, d, f, p, m, h, g, _, v, y, b, x;
function S() {
  return (S = e(() => {
    (n(),
      (l = o()),
      s(),
      t(),
      (u = a()),
      ({
        expect: d,
        fn: f,
        screen: p,
        userEvent: m,
        waitFor: h,
        within: g,
      } = __STORYBOOK_MODULE_TEST__),
      (_ = r.meta({
        title: `Components/Modals/ContentModal`,
        component: c,
        decorators: [i],
      })),
      (v = ({ onCancelModal: e, showModal: t, ...n }) => {
        let [r, i] = (0, l.useState)(t),
          [a, o] = (0, l.useState)(t);
        t !== a && (o(t), i(t));
        let s = () => {
          (e(), i(!1));
        };
        return (0, u.jsx)(c, { ...n, showModal: r, onCancelModal: s });
      }),
      (y = _.story({
        args: {
          showModal: !0,
          onCancelModal: f(),
          modalTitle: `Example Modal Title`,
          modalBody: (0, u.jsx)(`p`, {
            children: `Modal body content for Storybook preview.`,
          }),
        },
        render: (e) => (0, u.jsx)(v, { ...e }),
        play: async ({ args: e }) => {
          let t = await p.findByRole(`dialog`, {
            name: /example modal title/i,
          });
          (await h(() => d(t).toBeVisible()),
            await d(
              g(t).getByText(`Modal body content for Storybook preview.`),
            ).toBeVisible(),
            await m.click(p.getByTestId(`close-button`)),
            await d(e.onCancelModal).toHaveBeenCalled(),
            await h(() =>
              d(
                p.queryByRole(`dialog`, { name: /example modal title/i }),
              ).not.toBeInTheDocument(),
            ));
        },
      })),
      (b = _.story({
        args: {
          showModal: !1,
          onCancelModal: f(),
          modalTitle: `Closed Modal`,
          modalBody: (0, u.jsx)(`p`, { children: `This modal is closed.` }),
        },
      })),
      (x = [`OpenWithContent`, `Closed`]),
      (y.input.parameters = {
        ...y.input.parameters,
        docs: {
          ...y.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    showModal: true,
    onCancelModal: fn(),
    modalTitle: 'Example Modal Title',
    modalBody: <p>Modal body content for Storybook preview.</p>
  },
  render: args => <DismissibleContentModalDemo {...args} />,
  play: async ({
    args
  }) => {
    const dialog = await screen.findByRole('dialog', {
      name: /example modal title/i
    });
    await waitFor(() => expect(dialog).toBeVisible());
    await expect(within(dialog).getByText('Modal body content for Storybook preview.')).toBeVisible();
    await userEvent.click(screen.getByTestId('close-button'));
    await expect(args.onCancelModal).toHaveBeenCalled();
    await waitFor(() => expect(screen.queryByRole('dialog', {
      name: /example modal title/i
    })).not.toBeInTheDocument());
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
  args: {
    showModal: false,
    onCancelModal: fn(),
    modalTitle: 'Closed Modal',
    modalBody: <p>This modal is closed.</p>
  }
})`,
            ...b.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
S();
export { b as Closed, y as OpenWithContent, x as __namedExportsOrder };

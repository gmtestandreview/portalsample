'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { g as r, y as i } from './react-runtime-CRRwjgl8.js';
import { I as a, L as o, M as s, N as c } from './ui-CQTUr4_P.js';
import { r as l, t as u } from './AppInsightsService-CIyiQv3p.js';
import { n as d, t as f } from './ErrorBoundary-3Ad9KxZr.js';
var p, m, h, g, _, v, y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (t(),
      c(),
      o(),
      (p = i()),
      d(),
      l(),
      (m = r()),
      ({ expect: h, within: g } = __STORYBOOK_MODULE_TEST__),
      (_ = () =>
        (0, m.jsxs)(a, {
          variant: `success`,
          children: [
            (0, m.jsx)(`strong`, { children: `All good!` }),
            ` This component rendered without errors.`,
          ],
        })),
      (v = ({ shouldThrow: e }) => {
        if (e)
          throw Error(
            `This component threw a render error to demonstrate the ErrorBoundary.`,
          );
        return (0, m.jsx)(a, {
          variant: `info`,
          children: `This component has not thrown yet. Click the button above to simulate an error.`,
        });
      }),
      (y = ({ children: e }) => {
        let [t, n] = (0, p.useState)(0);
        return (0, m.jsxs)(`div`, {
          children: [
            (0, m.jsx)(s, {
              variant: `warning`,
              className: `mb-3`,
              onClick: () => {
                n((e) => e + 1);
              },
              children: `Reset ErrorBoundary`,
            }),
            (0, m.jsx)(f, { appInsights: u.reactPlugin, children: e }, t),
          ],
        });
      }),
      (b = n.meta({
        title: `Components/ErrorBoundary`,
        parameters: { layout: `padded` },
      })),
      (x = b.story({
        render: () =>
          (0, m.jsx)(f, {
            appInsights: u.reactPlugin,
            children: (0, m.jsx)(_, {}),
          }),
        play: async ({ canvasElement: e }) => {
          let t = g(e);
          await h(t.getByRole(`alert`)).toHaveTextContent(`All good!`);
        },
      })),
      (S = b.story({
        render: () =>
          (0, m.jsx)(f, {
            appInsights: u.reactPlugin,
            children: (0, m.jsx)(() => {
              throw Error(
                `Simulated render error from a broken child component.`,
              );
            }, {}),
          }),
      })),
      (C = b.story({
        render: () =>
          (0, m.jsx)(() => {
            let [e, t] = (0, p.useState)(!1);
            return (0, m.jsxs)(`div`, {
              children: [
                (0, m.jsx)(s, {
                  variant: `danger`,
                  className: `mb-3 me-2`,
                  onClick: () => {
                    t(!0);
                  },
                  children: `Simulate render error`,
                }),
                (0, m.jsx)(y, { children: (0, m.jsx)(v, { shouldThrow: e }) }),
              ],
            });
          }, {}),
      })),
      (w = b.story({
        render: () =>
          (0, m.jsxs)(f, {
            appInsights: u.reactPlugin,
            children: [
              (0, m.jsxs)(a, {
                variant: `success`,
                className: `mb-3`,
                children: [
                  (0, m.jsx)(`strong`, { children: `Outer content` }),
                  ` — this renders fine because the inner boundary catches the error below.`,
                ],
              }),
              (0, m.jsx)(f, {
                appInsights: u.reactPlugin,
                children: (0, m.jsx)(() => {
                  throw Error(`Inner component error`);
                }, {}),
              }),
            ],
          }),
      })),
      (T = [
        `NoError`,
        `CaughtError`,
        `RecoveredAfterReset`,
        `NestedBoundaries`,
      ]),
      (x.input.parameters = {
        ...x.input.parameters,
        docs: {
          ...x.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <ErrorBoundary appInsights={ai.reactPlugin}>\r
      <WorkingComponent />\r
    </ErrorBoundary>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('alert')).toHaveTextContent('All good!');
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
  render: () => {
    const BrokenApp = () => {
      throw new Error('Simulated render error from a broken child component.');
    };
    return <ErrorBoundary appInsights={ai.reactPlugin}>\r
        <BrokenApp />\r
      </ErrorBoundary>;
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
  render: () => {
    const ThrowController = () => {
      const [shouldThrow, setShouldThrow] = useState(false);
      return <div>\r
          <Button variant='danger' className='mb-3 me-2' onClick={() => {
          setShouldThrow(true);
        }}>\r
            Simulate render error\r
          </Button>\r
          <ResetableErrorBoundaryWrapper>\r
            <ThrowingComponent shouldThrow={shouldThrow} />\r
          </ResetableErrorBoundaryWrapper>\r
        </div>;
    };
    return <ThrowController />;
  }
})`,
            ...C.input.parameters?.docs?.source,
          },
        },
      }),
      (w.input.parameters = {
        ...w.input.parameters,
        docs: {
          ...w.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => {
    const BrokenChild = () => {
      throw new Error('Inner component error');
    };
    return <ErrorBoundary appInsights={ai.reactPlugin}>\r
        <Alert variant='success' className='mb-3'>\r
          <strong>Outer content</strong> — this renders fine because the inner\r
          boundary catches the error below.\r
        </Alert>\r
        <ErrorBoundary appInsights={ai.reactPlugin}>\r
          <BrokenChild />\r
        </ErrorBoundary>\r
      </ErrorBoundary>;
  }
})`,
            ...w.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
E();
export {
  S as CaughtError,
  w as NestedBoundaries,
  x as NoError,
  C as RecoveredAfterReset,
  T as __namedExportsOrder,
};

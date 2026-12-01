'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  a as t,
  b as n,
  c as r,
  l as i,
  n as a,
  r as o,
  s,
  w as c,
} from './iframe-CffCyD2k.js';
import { g as l } from './react-runtime-CRRwjgl8.js';
import { n as u, t as d } from './RhfForm-Bx8EtA5e.js';
import { n as f, r as p } from './rhfFormApiContext-BlnJBzo9.js';
import { n as m, t as h } from './IntentButton-Dgq5bWMW.js';
import { a as g, c as _, r as v } from './forms-D2peIh7Y.js';
var y, b;
function x() {
  return (x = e(() => {
    (m(),
      f(),
      r(),
      (y = l()),
      (b = ({ children: e }) => {
        let { submit: t } = p();
        return (0, y.jsx)(h, {
          testId: `submit-button`,
          label: `Submit`,
          className: `me-3`,
          onClick: (e) => {
            (e.preventDefault(), t(`next`));
          },
          ...i({ children: e }),
        });
      }));
    try {
      ((b.displayName = `SubmitFormButton`),
        (b.__docgenInfo = {
          description: `Submits the current React Hook Form form when activated.`,
          displayName: `SubmitFormButton`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/forms/SubmitFormButton/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var S, C, w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (a(),
      n(),
      _(),
      t(),
      u(),
      x(),
      (S = l()),
      ({ expect: C, fn: w, waitFor: T, within: E } = __STORYBOOK_MODULE_TEST__),
      (D = o.meta({
        title: `Components/Forms/SubmitFormButton`,
        component: b,
        decorators: [s],
      })),
      (O = w()),
      (k = () => {
        let { submitCount: e } = c();
        return (0, S.jsxs)(`output`, {
          'aria-label': `Submission state`,
          children: [`submitCount=`, e],
        });
      }),
      (A = v({ name: g().required(`Enter a name`) })),
      (j = (e) =>
        (0, S.jsxs)(d, {
          initialValues: { name: e },
          validateHard: A,
          onSubmit: O,
          children: [(0, S.jsx)(b, {}), (0, S.jsx)(k, {})],
        })),
      (M = D.story({
        beforeEach: () => {
          O.mockClear();
        },
        render: () => j(`Ada`),
        play: async ({ canvasElement: e, userEvent: t }) => {
          let n = E(e);
          (await t.click(n.getByRole(`button`, { name: `Submit` })),
            await T(() => C(O).toHaveBeenCalledTimes(1)),
            await C(O.mock.calls[0]?.[0]).toEqual({ name: `Ada` }),
            await T(() =>
              C(n.getByLabelText(`Submission state`)).toHaveTextContent(
                `submitCount=1`,
              ),
            ));
        },
      })),
      (N = D.story({
        beforeEach: () => {
          O.mockClear();
        },
        render: () => j(``),
        play: async ({ canvasElement: e, userEvent: t }) => {
          let n = E(e);
          (await t.click(n.getByRole(`button`, { name: `Submit` })),
            await T(() =>
              C(n.getByLabelText(`Submission state`)).toHaveTextContent(
                `submitCount=1`,
              ),
            ),
            await C(O).not.toHaveBeenCalled());
        },
      })),
      (P = [`ValidSubmit`, `InvalidSubmit`]),
      (M.input.parameters = {
        ...M.input.parameters,
        docs: {
          ...M.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  beforeEach: () => {
    onSubmit.mockClear();
  },
  render: () => renderForm('Ada'),
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Submit'
    }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    await expect(onSubmit.mock.calls[0]?.[0]).toEqual({
      name: 'Ada'
    });
    await waitFor(() => expect(canvas.getByLabelText('Submission state')).toHaveTextContent('submitCount=1'));
  }
})`,
            ...M.input.parameters?.docs?.source,
          },
          description: {
            story: `ValidSubmit — the default Submit control submits the valid values and\r
counts the submission.`,
            ...M.input.parameters?.docs?.description,
          },
        },
      }),
      (N.input.parameters = {
        ...N.input.parameters,
        docs: {
          ...N.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  beforeEach: () => {
    onSubmit.mockClear();
  },
  render: () => renderForm(''),
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Submit'
    }));
    await waitFor(() => expect(canvas.getByLabelText('Submission state')).toHaveTextContent('submitCount=1'));
    await expect(onSubmit).not.toHaveBeenCalled();
  }
})`,
            ...N.input.parameters?.docs?.source,
          },
          description: {
            story: `InvalidSubmit — invalid values are attempted and blocked by validation, so\r
the submit callback is never called.`,
            ...N.input.parameters?.docs?.description,
          },
        },
      }));
  }))();
}
F();
export { N as InvalidSubmit, M as ValidSubmit, P as __namedExportsOrder };

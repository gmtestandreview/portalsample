'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  a as t,
  c as n,
  l as r,
  n as i,
  r as a,
  s as o,
} from './iframe-CffCyD2k.js';
import { g as s } from './react-runtime-CRRwjgl8.js';
import { b as c, y as l } from './ui-CQTUr4_P.js';
import { n as u, t as d } from './SummaryDisplay-DzHDAccP.js';
import { n as f, t as p } from './useRhfFieldA11y-BiU-w0bt.js';
import { n as m, t as h } from './Details-GYT5wuro.js';
var g, _;
function v() {
  return (v = e(() => {
    (c(),
      u(),
      m(),
      n(),
      p(),
      (g = s()),
      (_ = (e) => {
        let {
            label: t,
            name: n,
            id: i,
            type: a,
            containerClassName: o = ``,
            className: s = ``,
            value: c,
            as: u = `span`,
            format: p = ``,
            mask: m,
            prefix: _,
            suffix: v,
            thousandSeparator: y,
            valueIsNumericString: b,
            allowNegative: x,
            allowemptyformatting: S,
            allowLeadingZeros: C,
            renderText: w,
            allowedDecimalSeparators: T,
            isSummary: E,
            inlineHelp: D,
            inlineHelpTitle: O,
          } = e,
          {
            fieldName: k,
            fieldValue: A,
            fieldRef: j,
            controlId: M,
            helpId: N,
          } = f({ name: n, id: i, inlineHelp: D }),
          P = typeof A == `string` || typeof A == `number` ? String(A) : ``;
        if (E)
          return (0, g.jsx)(d, {
            label: t,
            value: P,
            as: u,
            id: M,
            format: p,
            mask: m,
            prefix: _,
            suffix: v,
            thousandSeparator: y,
            valueIsNumericString: b,
            allowNegative: x,
            allowemptyformatting: S,
            allowLeadingZeros: C,
            renderText: w,
            allowedDecimalSeparators: T,
          });
        let F = !!D,
          I = !!O;
        return (0, g.jsxs)(l.Group, {
          className: `form-field-container ${o}`,
          controlId: M,
          children: [
            (0, g.jsx)(l.Label, { className: F ? `pb-0` : ``, children: t }),
            F && !I
              ? (0, g.jsx)(l.Text, {
                  as: `p`,
                  id: N,
                  className: `contextual-help text-muted`,
                  children: D,
                })
              : null,
            F && I
              ? (0, g.jsx)(h, { ...r({ id: N }), title: O, inlineHelp: D })
              : null,
            (0, g.jsx)(l.Control, {
              className: `form-field form-text-input-read ${s}`,
              type: a === `` ? `text` : (a ?? `text`),
              name: k,
              ref: j,
              readOnly: !0,
              ...r({ 'aria-describedby': N }),
              value: c === `` ? P : (c ?? P),
            }),
          ],
        });
      }));
    try {
      ((_.displayName = `RhfTextReadOnly`),
        (_.__docgenInfo = {
          description: `Read-only React Hook Form field with formatted summary display support.`,
          displayName: `RhfTextReadOnly`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
          methods: [],
          props: {
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            type: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `type`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            value: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `value`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            as: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `as`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            format: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `format`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `string | ((inputValue: string) => string) | undefined`,
              },
            },
            mask: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `mask`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | string[] | undefined` },
            },
            prefix: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `prefix`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            suffix: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `suffix`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            thousandSeparator: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `thousandSeparator`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | boolean | undefined` },
            },
            valueIsNumericString: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `valueIsNumericString`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            allowNegative: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `allowNegative`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            allowemptyformatting: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `allowemptyformatting`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            allowLeadingZeros: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `allowLeadingZeros`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            renderText: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `renderText`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `((formattedValue: string) => ReactNode) | undefined`,
              },
            },
            allowedDecimalSeparators: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `allowedDecimalSeparators`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string[] | undefined` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            inlineHelpTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `inlineHelpTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                  name: `RhfTextReadOnlyProps`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx`,
                name: `RhfTextReadOnlyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (i(),
      v(),
      t(),
      ({ within: y, expect: b } = __STORYBOOK_MODULE_TEST__),
      (x = a.meta({
        title: `Components/Inputs/RhfTextReadOnly`,
        component: _,
        decorators: [o],
        parameters: {
          layout: `padded`,
          portal: { rhf: { defaultValues: { reference: `NMI-2026-0142` } } },
        },
        args: { label: `Reference number`, name: `reference` },
      })),
      (S = x.story({
        play: async ({ canvasElement: e }) => {
          let t = y(e);
          (await b(t.getByLabelText(`Reference number`)).toHaveValue(
            `NMI-2026-0142`,
          ),
            await b(t.getByLabelText(`Reference number`)).toHaveAttribute(
              `readOnly`,
            ));
        },
      })),
      (C = x.story({
        args: { inlineHelp: `The value is set when the request is created.` },
        play: async ({ canvasElement: e }) => {
          let t = y(e);
          (await b(
            t.getByText(`The value is set when the request is created.`),
          ).toBeInTheDocument(),
            await b(t.getByLabelText(`Reference number`)).toHaveAttribute(
              `aria-describedby`,
              `help-reference`,
            ));
        },
      })),
      (w = x.story({
        args: { isSummary: !0 },
        play: async ({ canvasElement: e }) => {
          let t = y(e);
          (await b(t.getByText(`NMI-2026-0142`)).toBeInTheDocument(),
            await b(t.queryByRole(`textbox`)).not.toBeInTheDocument());
        },
      })),
      (T = [`Default`, `WithInlineHelp`, `Summary`]),
      (S.input.parameters = {
        ...S.input.parameters,
        docs: {
          ...S.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByLabelText('Reference number')).toHaveValue('NMI-2026-0142');
    await expect(canvas.getByLabelText('Reference number')).toHaveAttribute('readOnly');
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
    inlineHelp: 'The value is set when the request is created.'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('The value is set when the request is created.')).toBeInTheDocument();
    await expect(canvas.getByLabelText('Reference number')).toHaveAttribute('aria-describedby', 'help-reference');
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
  args: {
    isSummary: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('NMI-2026-0142')).toBeInTheDocument();
    await expect(canvas.queryByRole('textbox')).not.toBeInTheDocument();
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
  S as Default,
  w as Summary,
  C as WithInlineHelp,
  T as __namedExportsOrder,
};

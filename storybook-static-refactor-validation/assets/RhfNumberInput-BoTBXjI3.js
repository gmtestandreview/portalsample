'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, l as n } from './iframe-CffCyD2k.js';
import { g as r } from './react-runtime-CRRwjgl8.js';
import { _ as i, b as a, v as o, y as s } from './ui-CQTUr4_P.js';
import {
  a as c,
  i as l,
  n as u,
  r as d,
  t as f,
} from './SummaryDisplay-DzHDAccP.js';
import { n as p, t as m } from './useRhfFieldA11y-BiU-w0bt.js';
import { n as h, t as g } from './renderRhfFieldLayout-CuFF-tcH.js';
import { n as _, t as v } from './phoneFormat-Dx8HoO81.js';
var y, b, x;
function S() {
  return (S = e(() => {
    (a(),
      o(),
      u(),
      _(),
      c(),
      t(),
      m(),
      g(),
      (y = r()),
      (b = `checkPhoneFormat`),
      (x = (e) => {
        let {
            label: t,
            name: r,
            inlineHelp: a,
            disabled: o,
            readonly: c,
            id: u,
            placeholder: m,
            containerClassName: g = ``,
            className: _ = ``,
            prepend: x,
            format: S,
            maxLength: C,
            thousandSeparator: w,
            fixedDecimalScale: T,
            decimalScale: E,
            valueIsNumericString: D,
            allowNegative: O,
            supressFieldLevelMessages: k,
            isSummary: A,
          } = e,
          {
            fieldValue: j,
            fieldRef: M,
            fieldName: N,
            onFieldChange: P,
            onFieldBlur: F,
            controlId: I,
            helpId: L,
            validationMessageId: R,
            errorMessage: z,
            describedBy: B,
          } = p({
            name: r,
            id: u,
            inlineHelp: a,
            supressFieldLevelMessages: k,
          }),
          V = typeof j == `string` || typeof j == `number` ? String(j) : ``,
          H = S === b ? v(V) : S;
        if (A)
          return (0, y.jsx)(f, {
            label: t,
            value: V,
            id: I,
            format: H,
            prefix: x,
            thousandSeparator: w,
            valueIsNumericString: D,
            allowNegative: O,
            allowLeadingZeros: !1,
          });
        let U = {
            customInput: s.Control,
            type: `text`,
            className: `form-field form-text-input mb-0 ${_}`,
            name: N,
            getInputRef: M,
            isInvalid: !!z,
            onBlur: F,
            onChange: (e) => {
              P(e.target.value);
            },
            value: V,
            displayType: `input`,
            ...n({
              disabled: o,
              readOnly: c,
              'aria-describedby': B,
              'aria-invalid': z ? !0 : void 0,
              placeholder: m,
              maxLength: C,
              valueIsNumericString: D,
            }),
          },
          W = () =>
            S
              ? (0, y.jsx)(l, { ...U, ...n({ format: H }) })
              : (0, y.jsx)(d, {
                  ...U,
                  ...n({
                    thousandSeparator: w,
                    fixedDecimalScale: T,
                    allowNegative: O,
                    decimalScale: E,
                  }),
                  allowLeadingZeros: !1,
                });
        return h({
          controlId: I,
          containerClassName: g,
          ...n({ label: t, inlineHelp: a, helpId: L, errorMessage: z }),
          validationMessageId: R,
          children: x
            ? (0, y.jsxs)(i, {
                children: [
                  (0, y.jsx)(i.Text, { id: `input-prepend-${I}`, children: x }),
                  W(),
                ],
              })
            : W(),
        });
      }));
    try {
      ((x.displayName = `RhfNumberInput`),
        (x.__docgenInfo = {
          description:
            'React Hook Form counterpart of `NumberInput`. It reads the form through\n`useController`, so it must render inside a `FormProvider`. As in the legacy\ncomponent the field stores the displayed (formatted) text, for example\n`0412 345 678` or `1,234.50`, and an empty box stores an empty string.\nWith a `format` the box is a pattern input (use `checkPhoneFormat` to pick an\nAustralian phone pattern from the typed digits); otherwise it is a numeric\ninput. Nothing is reformatted on blur.',
          displayName: `RhfNumberInput`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/index.tsx`,
          methods: [],
          props: {
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                  name: `RhfNumberInputProps`,
                },
              ],
              description: ``,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                name: `RhfNumberInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                  name: `RhfNumberInputProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                name: `RhfNumberInputProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                  name: `RhfNumberInputProps`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                name: `RhfNumberInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            disabled: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                  name: `RhfNumberInputProps`,
                },
              ],
              description: ``,
              name: `disabled`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                name: `RhfNumberInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            readonly: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                  name: `RhfNumberInputProps`,
                },
              ],
              description: ``,
              name: `readonly`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                name: `RhfNumberInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                  name: `RhfNumberInputProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                name: `RhfNumberInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            placeholder: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                  name: `RhfNumberInputProps`,
                },
              ],
              description: ``,
              name: `placeholder`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                name: `RhfNumberInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                  name: `RhfNumberInputProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                name: `RhfNumberInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                  name: `RhfNumberInputProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                name: `RhfNumberInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            prepend: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                  name: `RhfNumberInputProps`,
                },
              ],
              description: ``,
              name: `prepend`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                name: `RhfNumberInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            format: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                  name: `RhfNumberInputProps`,
                },
              ],
              description:
                'A pattern such as `#### ### ###`, a function, or `checkPhoneFormat`.',
              name: `format`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                name: `RhfNumberInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | FormatInputValueFunction | undefined` },
            },
            maxLength: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                  name: `RhfNumberInputProps`,
                },
              ],
              description: ``,
              name: `maxLength`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                name: `RhfNumberInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `number | undefined` },
            },
            thousandSeparator: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                  name: `RhfNumberInputProps`,
                },
              ],
              description: ``,
              name: `thousandSeparator`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                name: `RhfNumberInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | boolean | undefined` },
            },
            fixedDecimalScale: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                  name: `RhfNumberInputProps`,
                },
              ],
              description: ``,
              name: `fixedDecimalScale`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                name: `RhfNumberInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            decimalScale: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                  name: `RhfNumberInputProps`,
                },
              ],
              description: ``,
              name: `decimalScale`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                name: `RhfNumberInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `number | undefined` },
            },
            valueIsNumericString: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                  name: `RhfNumberInputProps`,
                },
              ],
              description: ``,
              name: `valueIsNumericString`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                name: `RhfNumberInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            allowNegative: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                  name: `RhfNumberInputProps`,
                },
              ],
              description: ``,
              name: `allowNegative`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                name: `RhfNumberInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            supressFieldLevelMessages: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                  name: `RhfNumberInputProps`,
                },
              ],
              description: ``,
              name: `supressFieldLevelMessages`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                name: `RhfNumberInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                  name: `RhfNumberInputProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfNumberInput/types.ts`,
                name: `RhfNumberInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { S as n, x as t };

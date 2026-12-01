'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, l as n } from './iframe-CffCyD2k.js';
import { g as r } from './react-runtime-CRRwjgl8.js';
import { b as i, y as a } from './ui-CQTUr4_P.js';
import { n as o, t as s } from './SummaryDisplay-DzHDAccP.js';
import { n as c, t as l } from './useRhfFieldA11y-BiU-w0bt.js';
import { n as u, t as d } from './renderRhfFieldLayout-CuFF-tcH.js';
var f, p;
function m() {
  return (m = e(() => {
    (i(),
      o(),
      t(),
      l(),
      d(),
      (f = r()),
      (p = (e) => {
        let {
            label: t,
            name: r,
            inlineHelp: i,
            inlineHelpTitle: o,
            disabled: l,
            readonly: d,
            id: p,
            autoComplete: m,
            placeholder: h,
            containerClassName: g = ``,
            className: _ = ``,
            isSummary: v,
            onChange: y,
            onBlur: b,
            supressFieldLevelMessages: x,
          } = e,
          {
            fieldName: S,
            fieldValue: C,
            fieldRef: w,
            onFieldChange: T,
            onFieldBlur: E,
            controlId: D,
            helpId: O,
            validationMessageId: k,
            errorMessage: A,
            describedBy: j,
          } = c({
            name: r,
            id: p,
            inlineHelp: i,
            supressFieldLevelMessages: x,
          }),
          M = typeof C == `string` ? C : ``;
        if (v) return (0, f.jsx)(s, { label: t, value: M, as: `p`, id: D });
        let N = () => {
          if ((b?.(), typeof C == `string`)) {
            let e = C.trim();
            e !== C && T(e);
          }
          E();
        };
        return u({
          controlId: D,
          containerClassName: g,
          showEmptyLabel: !0,
          ...n({
            label: t,
            inlineHelp: i,
            inlineHelpTitle: o,
            helpId: O,
            errorMessage: A,
          }),
          validationMessageId: k,
          children: (0, f.jsx)(a.Control, {
            className: `form-field form-text-input ${_}`,
            type: `text`,
            name: S,
            ref: w,
            isInvalid: !!A,
            ...n({
              disabled: l,
              readOnly: d,
              'aria-describedby': j,
              'aria-invalid': A ? !0 : void 0,
              autoComplete: m,
              placeholder: h,
            }),
            value: M,
            onBlur: N,
            onChange: (e) => {
              (T(e.target.value), y?.(e.target.value));
            },
          }),
        });
      }));
    try {
      ((p.displayName = `RhfTextInput`),
        (p.__docgenInfo = {
          description:
            'React Hook Form counterpart of `TextInput`. It reads the form through\n`useController`, so it must render inside a `FormProvider`. The field stores\nthe typed text; surrounding whitespace is trimmed when the field loses focus.\n`onChange` and `onBlur` are side-effect hooks run alongside the field update.',
          displayName: `RhfTextInput`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/index.tsx`,
          methods: [],
          props: {
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                  name: `RhfTextInputProps`,
                },
              ],
              description: ``,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                name: `RhfTextInputProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                  name: `RhfTextInputProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                name: `RhfTextInputProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                  name: `RhfTextInputProps`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                name: `RhfTextInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            inlineHelpTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                  name: `RhfTextInputProps`,
                },
              ],
              description: ``,
              name: `inlineHelpTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                name: `RhfTextInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            disabled: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                  name: `RhfTextInputProps`,
                },
              ],
              description: ``,
              name: `disabled`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                name: `RhfTextInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            readonly: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                  name: `RhfTextInputProps`,
                },
              ],
              description: ``,
              name: `readonly`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                name: `RhfTextInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                  name: `RhfTextInputProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                name: `RhfTextInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            autoComplete: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                  name: `RhfTextInputProps`,
                },
              ],
              description: ``,
              name: `autoComplete`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                name: `RhfTextInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            placeholder: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                  name: `RhfTextInputProps`,
                },
              ],
              description: ``,
              name: `placeholder`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                name: `RhfTextInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                  name: `RhfTextInputProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                name: `RhfTextInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                  name: `RhfTextInputProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                name: `RhfTextInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            supressFieldLevelMessages: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                  name: `RhfTextInputProps`,
                },
              ],
              description: ``,
              name: `supressFieldLevelMessages`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                name: `RhfTextInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                  name: `RhfTextInputProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                name: `RhfTextInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            onChange: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                  name: `RhfTextInputProps`,
                },
              ],
              description: `Side effect run after the field value has been updated.`,
              name: `onChange`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                name: `RhfTextInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `((value: string) => void) | undefined` },
            },
            onBlur: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                  name: `RhfTextInputProps`,
                },
              ],
              description: `Side effect run when the field loses focus, before the value is trimmed.`,
              name: `onBlur`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextInput/types.ts`,
                name: `RhfTextInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `(() => void) | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { m as n, p as t };

'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, l as n } from './iframe-CffCyD2k.js';
import { g as r } from './react-runtime-CRRwjgl8.js';
import { b as i, y as a } from './ui-CQTUr4_P.js';
import { n as o, t as s } from './SummaryDisplay-DzHDAccP.js';
import { n as c, t as l } from './useRhfFieldA11y-BiU-w0bt.js';
import { n as u, t as d } from './renderRhfFieldLayout-CuFF-tcH.js';
var f;
function p() {
  return (p = e(() => {
    f = (e) =>
      Array.from(e)
        .filter((e) => (e.codePointAt(0) ?? 0) <= 65535)
        .join(``);
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (i(),
      o(),
      t(),
      l(),
      p(),
      d(),
      (m = r()),
      (h = 3),
      (g = (e) => {
        let {
            label: t,
            name: r,
            inlineHelp: i,
            disabled: o,
            id: l,
            rows: d,
            placeholder: p,
            maxCharacters: g,
            containerClassName: _ = ``,
            className: v = ``,
            supressFieldLevelMessages: y,
            isSummary: b,
          } = e,
          {
            fieldValue: x,
            fieldRef: S,
            fieldName: C,
            onFieldChange: w,
            onFieldBlur: T,
            controlId: E,
            helpId: D,
            validationMessageId: O,
            errorMessage: k,
            describedBy: A,
          } = c({
            name: r,
            id: l,
            inlineHelp: i,
            supressFieldLevelMessages: y,
          }),
          j = typeof x == `string` ? x : ``;
        if (b)
          return (0, m.jsx)(s, {
            label: t,
            as: `p`,
            className: `pre-wrap`,
            value: j,
            id: E,
          });
        let M = () => {
            let e = typeof x == `string` ? x.trim() : ``;
            (e !== x && w(e), T());
          },
          N = !!g && g > 0,
          P = typeof x == `string` ? x.trim().length : 0,
          F = N ? `${P} of ${g} characters used` : ``,
          I = N && P > g;
        return u({
          controlId: E,
          containerClassName: _,
          ...n({ label: t, inlineHelp: i, helpId: D, errorMessage: k }),
          validationMessageId: O,
          errorMessageSuffix: I
            ? (0, m.jsxs)(`span`, {
                className: `visually-hidden`,
                children: [`, `, F],
              })
            : null,
          children: (0, m.jsxs)(m.Fragment, {
            children: [
              (0, m.jsx)(a.Control, {
                className: `form-field form-text-area ${v}`,
                as: `textarea`,
                rows: d ?? h,
                name: C,
                ref: S,
                isInvalid: !!k,
                ...n({
                  disabled: o,
                  'aria-describedby': A,
                  'aria-invalid': k ? !0 : void 0,
                  placeholder: p,
                }),
                value: j,
                onBlur: M,
                onChange: (e) => {
                  w(f(e.target.value));
                },
              }),
              N &&
                (0, m.jsx)(`div`, {
                  className: `text-end ${I ? `counterLabelExceedsMax` : `counterLabelWithinMax`}`,
                  children: (0, m.jsx)(`span`, {
                    className: `small`,
                    children: F,
                  }),
                }),
            ],
          }),
        });
      }));
    try {
      ((g.displayName = `RhfTextAreaInput`),
        (g.__docgenInfo = {
          description:
            'React Hook Form counterpart of `TextAreaInput`. It reads the form through\n`useController`, so it must render inside a `FormProvider`. Typed text has\nsupplementary-plane characters stripped; surrounding whitespace is trimmed\nwhen the field loses focus (a nullish value becomes an empty string, as in\nthe legacy component). `maxCharacters` shows a live counter of trimmed\nlength and does not block typing.',
          displayName: `RhfTextAreaInput`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/index.tsx`,
          methods: [],
          props: {
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                  name: `RhfTextAreaInputProps`,
                },
              ],
              description: ``,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                name: `RhfTextAreaInputProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                  name: `RhfTextAreaInputProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                name: `RhfTextAreaInputProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                  name: `RhfTextAreaInputProps`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                name: `RhfTextAreaInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            disabled: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                  name: `RhfTextAreaInputProps`,
                },
              ],
              description: ``,
              name: `disabled`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                name: `RhfTextAreaInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                  name: `RhfTextAreaInputProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                name: `RhfTextAreaInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            rows: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                  name: `RhfTextAreaInputProps`,
                },
              ],
              description: ``,
              name: `rows`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                name: `RhfTextAreaInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `number | undefined` },
            },
            placeholder: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                  name: `RhfTextAreaInputProps`,
                },
              ],
              description: ``,
              name: `placeholder`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                name: `RhfTextAreaInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            maxCharacters: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                  name: `RhfTextAreaInputProps`,
                },
              ],
              description: ``,
              name: `maxCharacters`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                name: `RhfTextAreaInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `number | undefined` },
            },
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                  name: `RhfTextAreaInputProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                name: `RhfTextAreaInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                  name: `RhfTextAreaInputProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                name: `RhfTextAreaInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            supressFieldLevelMessages: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                  name: `RhfTextAreaInputProps`,
                },
              ],
              description: ``,
              name: `supressFieldLevelMessages`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                name: `RhfTextAreaInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                  name: `RhfTextAreaInputProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts`,
                name: `RhfTextAreaInputProps`,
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
export { _ as n, g as t };

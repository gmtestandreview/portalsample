'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { n, t as r } from './SummaryDisplay-DzHDAccP.js';
import { n as i, t as a } from './useRhfFieldA11y-BiU-w0bt.js';
import { n as o, t as s } from './RhfChoiceGroupLayout-CBsFVFBR.js';
var c, l;
function u() {
  return (u = e(() => {
    (n(),
      a(),
      o(),
      (c = t()),
      (l = (e) => {
        let {
            displayHorizontally: t,
            inlineHelp: n,
            inlineHelpTitle: a,
            options: o,
            name: l,
            legend: u,
            id: d,
            onChange: f,
            disabled: p,
            isSummary: m,
            containerClassName: h = ``,
            className: g = ``,
            rules: _,
          } = e,
          v = i({ name: l, id: d, inlineHelp: n, rules: _ }),
          {
            fieldValue: y,
            fieldRef: b,
            fieldName: x,
            onFieldChange: S,
            onFieldBlur: C,
            controlId: w,
          } = v;
        if (m) {
          if (!y) return null;
          let e = o.find((e) => e.value === y);
          return (0, c.jsx)(r, {
            label: u,
            value: e?.label ?? `No details added`,
            id: w,
            as: `span`,
            containerClassName: h,
            className: g,
          });
        }
        return (0, c.jsx)(s, {
          name: l,
          legend: u,
          legendId: w,
          role: `radiogroup`,
          fieldA11y: v,
          inlineHelp: n,
          inlineHelpTitle: a,
          containerClassName: h,
          displayHorizontally: t,
          options: o,
          optionKey: (e) => e.id,
          renderOption: (e, t) => {
            let { descriptor: n, subFormField: r } = e,
              i = `${e.id}-sub-field`;
            return (0, c.jsxs)(`div`, {
              className: `radio-button`,
              children: [
                (0, c.jsx)(`input`, {
                  ref: t === 0 ? b : null,
                  name: x,
                  type: `radio`,
                  id: e.id,
                  value: String(e.value),
                  checked: e.value === y,
                  disabled: p ?? e.disabled,
                  onChange: () => {
                    (S(e.value), f?.(e.value));
                  },
                  onBlur: C,
                  'aria-controls': r ? i : void 0,
                }),
                (0, c.jsxs)(`label`, {
                  htmlFor: e.id,
                  'data-testid': e.id,
                  className: `form-field ${n ? `flex-column` : ``}`,
                  children: [
                    e.label,
                    n
                      ? (0, c.jsxs)(c.Fragment, {
                          children: [
                            (0, c.jsx)(`br`, {}),
                            ` `,
                            (0, c.jsx)(`span`, {
                              className: `d-block mt-3 fw-normal text-body`,
                              children: n,
                            }),
                          ],
                        })
                      : null,
                  ],
                }),
                r
                  ? (0, c.jsxs)(`div`, {
                      id: i,
                      className: `subform-field-container`,
                      children: [
                        (0, c.jsx)(`div`, { className: `checklist-line` }),
                        r,
                      ],
                    })
                  : null,
              ],
            });
          },
        });
      }));
    try {
      ((l.displayName = `RhfRadioButtonGroup`),
        (l.__docgenInfo = {
          description:
            "React Hook Form counterpart of `RadioButtonGroup`. It reads the form through\n`useController`, so it must render inside a `FormProvider`. `onChange` is a\nside-effect hook (analytics, derived state); the field value is always\nupdated by the group itself, with the option's typed value.",
          displayName: `RhfRadioButtonGroup`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/index.tsx`,
          methods: [],
          props: {
            displayHorizontally: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                  name: `RhfRadioButtonGroupProps`,
                },
              ],
              description: ``,
              name: `displayHorizontally`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                name: `RhfRadioButtonGroupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                  name: `RhfRadioButtonGroupProps`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                name: `RhfRadioButtonGroupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            inlineHelpTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                  name: `RhfRadioButtonGroupProps`,
                },
              ],
              description: ``,
              name: `inlineHelpTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                name: `RhfRadioButtonGroupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            options: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                  name: `RhfRadioButtonGroupProps`,
                },
              ],
              description: ``,
              name: `options`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                name: `RhfRadioButtonGroupProps`,
              },
              required: !0,
              tags: {},
              type: { name: `RhfRadioOption<T>[]` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                  name: `RhfRadioButtonGroupProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                name: `RhfRadioButtonGroupProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            legend: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                  name: `RhfRadioButtonGroupProps`,
                },
              ],
              description: ``,
              name: `legend`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                name: `RhfRadioButtonGroupProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                  name: `RhfRadioButtonGroupProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                name: `RhfRadioButtonGroupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            onChange: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                  name: `RhfRadioButtonGroupProps`,
                },
              ],
              description: `Side effect run after the field value has been updated.`,
              name: `onChange`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                name: `RhfRadioButtonGroupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `((value: T) => void) | undefined` },
            },
            disabled: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                  name: `RhfRadioButtonGroupProps`,
                },
              ],
              description: ``,
              name: `disabled`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                name: `RhfRadioButtonGroupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                  name: `RhfRadioButtonGroupProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                name: `RhfRadioButtonGroupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                  name: `RhfRadioButtonGroupProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                name: `RhfRadioButtonGroupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                  name: `RhfRadioButtonGroupProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts`,
                name: `RhfRadioButtonGroupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            rules: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButtonGroup/index.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `rules`,
              required: !1,
              tags: {},
              type: {
                name: `Omit<RegisterOptions<FieldValues, string>, "disabled" | "valueAsNumber" | "valueAsDate" | "setValueAs"> | undefined`,
              },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { u as n, l as t };

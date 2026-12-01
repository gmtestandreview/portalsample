'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { b as n, y as r } from './ui-CQTUr4_P.js';
import { n as i, t as a } from './SummaryDisplay-DzHDAccP.js';
import { n as o, t as s } from './useRhfFieldA11y-BiU-w0bt.js';
var c, l;
function u() {
  return (u = e(() => {
    (n(),
      i(),
      s(),
      (c = t()),
      (l = (e) => {
        let {
            label: t,
            name: n,
            id: i,
            descriptor: s,
            disabled: l,
            isRequired: u,
            rules: d,
            inlineHelp: f,
            supressFieldLevelMessages: p,
            containerClassName: m = ``,
            className: h = ``,
            subFormField: g,
            isSummary: _,
            onChange: v,
          } = e,
          {
            fieldValue: y,
            fieldRef: b,
            fieldName: x,
            onFieldChange: S,
            onFieldBlur: C,
            controlId: w,
            helpId: T,
            validationMessageId: E,
            errorMessage: D,
            describedBy: O,
          } = o({
            name: n,
            id: i,
            inlineHelp: f,
            supressFieldLevelMessages: p,
            disabled: l,
            rules: d,
          });
        return _
          ? (0, c.jsx)(a, {
              label: t,
              id: w,
              as: `span`,
              value: y === !0 ? `Yes` : `No`,
            })
          : (0, c.jsx)(`div`, {
              className: `form-field-container ${m}`,
              children: (0, c.jsxs)(`div`, {
                className: `checkbox ${h}`,
                children: [
                  (0, c.jsx)(`input`, {
                    ref: b,
                    id: w,
                    name: x,
                    type: `checkbox`,
                    checked: y === !0,
                    disabled: l,
                    onChange: (e) => {
                      (S(e.target.checked), v?.(e.target.checked));
                    },
                    onBlur: C,
                    className: D ? `is-invalid` : void 0,
                    'aria-invalid': D ? !0 : void 0,
                    'aria-required': u ?? void 0,
                    'aria-describedby': O,
                  }),
                  f
                    ? (0, c.jsx)(r.Text, {
                        id: T,
                        className: `contextual-help`,
                        children: f,
                      })
                    : null,
                  (0, c.jsxs)(`label`, {
                    htmlFor: w,
                    children: [
                      (0, c.jsx)(`i`, {
                        className: `icon-tick`,
                        'aria-hidden': `true`,
                      }),
                      (0, c.jsxs)(`span`, {
                        className: `d-flex flex-column`,
                        children: [
                          t,
                          s
                            ? (0, c.jsxs)(c.Fragment, {
                                children: [
                                  (0, c.jsx)(`br`, {}),
                                  ` `,
                                  (0, c.jsx)(`span`, {
                                    className: `d-block mt-2 fw-normal text-body`,
                                    children: s,
                                  }),
                                ],
                              })
                            : null,
                        ],
                      }),
                    ],
                  }),
                  D
                    ? (0, c.jsx)(r.Control.Feedback, {
                        type: `invalid`,
                        id: E,
                        className: `form-validation-message`,
                        children: D,
                      })
                    : null,
                  g
                    ? (0, c.jsxs)(`div`, {
                        className: `subform-field-container`,
                        children: [
                          (0, c.jsx)(`div`, { className: `checklist-line` }),
                          g,
                        ],
                      })
                    : null,
                ],
              }),
            });
      }));
    try {
      ((l.displayName = `RhfCheckbox`),
        (l.__docgenInfo = {
          description:
            'React Hook Form counterpart of `Checkbox`. It reads the form through\n`useController`, so it must render inside a `FormProvider`. The field stores\na boolean; `onChange` is a side-effect hook run after the update.',
          displayName: `RhfCheckbox`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/index.tsx`,
          methods: [],
          props: {
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                  name: `RhfCheckboxProps`,
                },
              ],
              description: ``,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                name: `RhfCheckboxProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                  name: `RhfCheckboxProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                name: `RhfCheckboxProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                  name: `RhfCheckboxProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                name: `RhfCheckboxProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            descriptor: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                  name: `RhfCheckboxProps`,
                },
              ],
              description: ``,
              name: `descriptor`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                name: `RhfCheckboxProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            disabled: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                  name: `RhfCheckboxProps`,
                },
              ],
              description: ``,
              name: `disabled`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                name: `RhfCheckboxProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            isRequired: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                  name: `RhfCheckboxProps`,
                },
              ],
              description: `Announces required state; pair with RHF rules to enforce it.`,
              name: `isRequired`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                name: `RhfCheckboxProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            rules: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                  name: `RhfCheckboxProps`,
                },
              ],
              description: ``,
              name: `rules`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                name: `RhfCheckboxProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `Omit<RegisterOptions<FieldValues, string>, "disabled" | "valueAsNumber" | "valueAsDate" | "setValueAs"> | undefined`,
              },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                  name: `RhfCheckboxProps`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                name: `RhfCheckboxProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            supressFieldLevelMessages: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                  name: `RhfCheckboxProps`,
                },
              ],
              description: ``,
              name: `supressFieldLevelMessages`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                name: `RhfCheckboxProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                  name: `RhfCheckboxProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                name: `RhfCheckboxProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                  name: `RhfCheckboxProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                name: `RhfCheckboxProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            subFormField: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                  name: `RhfCheckboxProps`,
                },
              ],
              description: ``,
              name: `subFormField`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                name: `RhfCheckboxProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                  name: `RhfCheckboxProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                name: `RhfCheckboxProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            onChange: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                  name: `RhfCheckboxProps`,
                },
              ],
              description: `Side effect run after the field value has been updated.`,
              name: `onChange`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckbox/types.ts`,
                name: `RhfCheckboxProps`,
              },
              required: !1,
              tags: {},
              type: { name: `((checked: boolean) => void) | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { u as n, l as t };

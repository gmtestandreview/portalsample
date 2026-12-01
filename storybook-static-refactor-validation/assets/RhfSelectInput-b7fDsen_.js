'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, l as n } from './iframe-CffCyD2k.js';
import { g as r } from './react-runtime-CRRwjgl8.js';
import { b as i, y as a } from './ui-CQTUr4_P.js';
import { n as o, t as s } from './SummaryDisplay-DzHDAccP.js';
import { n as c, t as l } from './useRhfFieldA11y-BiU-w0bt.js';
var u, d, f, p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    (i(),
      o(),
      t(),
      l(),
      (u = r()),
      (d = ({ inlineHelp: e, helpId: t }) =>
        e
          ? (0, u.jsx)(a.Text, {
              as: `p`,
              id: t,
              className: `contextual-help text-muted`,
              children: e,
            })
          : null),
      (f = (e, t) => e?.find((e) => e.value === t)?.displayText),
      (p = (e) => e == null || e === ``),
      (m = (e) => (typeof e == `string` || typeof e == `number` ? e : ``)),
      (h = ({ label: e, options: t, field: n }) =>
        p(n.fieldValue)
          ? null
          : (0, u.jsx)(s, {
              label: e,
              id: n.controlId,
              as: `p`,
              value: f(t, n.fieldValue) ?? ``,
            })),
      (g = ({ label: e, inlineHelp: t, options: n, field: r }) => {
        let i = f(n, r.fieldValue) ?? ``;
        return (0, u.jsxs)(a.Group, {
          controlId: r.controlId,
          className: `form-field-container`,
          children: [
            (0, u.jsx)(a.Label, { className: t ? `pb-0` : ``, children: e }),
            (0, u.jsx)(d, { inlineHelp: t, helpId: r.helpId }),
            (0, u.jsx)(a.Control, {
              className: `form-field form-text-input-read`,
              type: `text`,
              name: r.fieldName,
              readOnly: !0,
              value: i === `` ? String(m(r.fieldValue)) : i,
            }),
          ],
        });
      }),
      (_ = ({ props: e, field: t }) => {
        let {
            label: r,
            inlineHelp: i,
            options: o,
            defaultValue: s = ``,
            defaultDisplayText: c,
            className: l = ``,
            containerClassName: f = ``,
            disabled: p,
            onChange: h,
            addBlank: g,
          } = e,
          { errorMessage: _ } = t,
          v = (e) => {
            let n = o?.find((t) => String(t.value) === e),
              r = n ? n.value : s;
            (t.onFieldChange(r), h?.(r));
          };
        return (0, u.jsxs)(a.Group, {
          controlId: t.controlId,
          className: `form-field-container`,
          children: [
            (0, u.jsx)(a.Label, { children: r }),
            (0, u.jsx)(d, { inlineHelp: i, helpId: t.helpId }),
            (0, u.jsxs)(`div`, {
              className: `d-grid gap-2 ${f}`,
              children: [
                (0, u.jsxs)(a.Control, {
                  as: `select`,
                  ...n({
                    disabled: p,
                    'aria-describedby': t.describedBy,
                    'aria-invalid': _ ? !0 : void 0,
                  }),
                  className: `form-field form-select ${l}`,
                  name: t.fieldName,
                  ref: t.fieldRef,
                  value: m(t.fieldValue),
                  onBlur: t.onFieldBlur,
                  onChange: (e) => {
                    v(e.target.value);
                  },
                  isInvalid: !!_,
                  children: [
                    g &&
                      (0, u.jsx)(`option`, {
                        value: s,
                        children: c ?? `Please select`,
                      }),
                    o?.map((e) =>
                      (0, u.jsx)(
                        `option`,
                        {
                          value: e.value,
                          className: e.className,
                          disabled: e.disabled,
                          hidden: e.hidden,
                          children: e.displayText,
                        },
                        e.value,
                      ),
                    ),
                  ],
                }),
                _
                  ? (0, u.jsx)(a.Control.Feedback, {
                      type: `invalid`,
                      id: t.validationMessageId,
                      children: _,
                    })
                  : null,
              ],
            }),
          ],
        });
      }),
      (v = (e) => {
        let {
            label: t,
            inlineHelp: n,
            options: r,
            name: i,
            id: a,
            isSummary: o,
            readOnly: s,
          } = e,
          l = c({ name: i, id: a, inlineHelp: n });
        return o
          ? (0, u.jsx)(h, { label: t, options: r, field: l })
          : s === !0
            ? (0, u.jsx)(g, { label: t, inlineHelp: n, options: r, field: l })
            : (0, u.jsx)(_, { props: e, field: l });
      }));
    try {
      ((v.displayName = `RhfSelectInput`),
        (v.__docgenInfo = {
          description:
            "React Hook Form counterpart of `SelectInput`. It reads the form through\n`useController`, so it must render inside a `FormProvider`. The field stores\nthe chosen option's typed value (or the blank option's value), not the event\nstring; `onChange` is a side-effect hook run after the update.",
          displayName: `RhfSelectInput`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/index.tsx`,
          methods: [],
          props: {
            onChange: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                  name: `RhfSelectInputProps`,
                },
              ],
              description: `Side effect run after the field value has been updated.`,
              name: `onChange`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                name: `RhfSelectInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `((value: "" | T) => void) | undefined` },
            },
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                  name: `SelectInputBaseProps`,
                },
              ],
              description: ``,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                name: `SelectInputBaseProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                  name: `SelectInputBaseProps`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                name: `SelectInputBaseProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            options: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                  name: `SelectInputBaseProps`,
                },
              ],
              description: ``,
              name: `options`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                name: `SelectInputBaseProps`,
              },
              required: !1,
              tags: {},
              type: { name: `SelectInputOption<T>[] | undefined` },
            },
            defaultValue: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                  name: `SelectInputBaseProps`,
                },
              ],
              description: 'Value of the blank option when `addBlank` is set.',
              name: `defaultValue`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                name: `SelectInputBaseProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | number | undefined` },
            },
            defaultDisplayText: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                  name: `SelectInputBaseProps`,
                },
              ],
              description: ``,
              name: `defaultDisplayText`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                name: `SelectInputBaseProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                  name: `SelectInputBaseProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                name: `SelectInputBaseProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                  name: `SelectInputBaseProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                name: `SelectInputBaseProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                  name: `SelectInputBaseProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                name: `SelectInputBaseProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                  name: `SelectInputBaseProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                name: `SelectInputBaseProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            disabled: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                  name: `SelectInputBaseProps`,
                },
              ],
              description: ``,
              name: `disabled`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                name: `SelectInputBaseProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                  name: `SelectInputBaseProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                name: `SelectInputBaseProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            addBlank: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                  name: `SelectInputBaseProps`,
                },
              ],
              description: ``,
              name: `addBlank`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                name: `SelectInputBaseProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            readOnly: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                  name: `SelectInputBaseProps`,
                },
              ],
              description: `Shows the selected option's text in a read-only box instead of a select.`,
              name: `readOnly`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfSelectInput/types.ts`,
                name: `SelectInputBaseProps`,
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
export { y as n, v as t };

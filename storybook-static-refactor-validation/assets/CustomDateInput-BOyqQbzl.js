'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, l as n } from './iframe-CffCyD2k.js';
import { g as r, y as i } from './react-runtime-CRRwjgl8.js';
import { _ as a, b as o, v as s, y as c } from './ui-CQTUr4_P.js';
var l;
function u() {
  return (u = e(() => {
    l = (e, t) => (e ? e.id === t || l(e.parentElement, t) : !1);
  }))();
}
var d;
function f() {
  return (f = e(() => {
    d = (e, ...t) => {
      let n = { ...e };
      for (let e of t) Reflect.deleteProperty(n, e);
      return n;
    };
  }))();
}
var p, m, h;
function g() {
  return (g = e(() => {
    ((p = i()),
      o(),
      s(),
      u(),
      t(),
      f(),
      (m = r()),
      (h = (e) => {
        let {
            calendarButtonTitle: t,
            calendarOnKeyDown: r,
            className: i,
            containerClassName: o = ``,
            disabled: s,
            errorMessage: u,
            forwardedFeedbackRef: f,
            forwardedInlineHelpRef: h,
            forwardedControlRef: g,
            ref: _,
            hasError: v,
            inlineHelp: y,
            label: b,
            name: x,
            onBlur: S,
            onChange: C,
            onKeyDown: w,
            handleEnsureCalendarClosed: T,
            handleOpenCalendar: E,
            placeholder: D,
            readOnly: O,
            wrapperUUID: k,
            ...A
          } = e,
          j = d(A, `handleCloseCalendar`),
          M = y ? `help-${x}` : void 0,
          [N, P] = (0, p.useState)(!1),
          F = (0, p.useCallback)(
            (e) => {
              (g && (g.current = e),
                typeof _ == `function` ? _(e) : _ && (_.current = e));
            },
            [g, _],
          ),
          I = (e, t, n, r) => {
            let i = l(t, r),
              a = l(n, r);
            i && n !== null && !a ? (T(), S?.call(void 0, e), P(!1)) : P(!0);
          },
          L = (e) => {
            I(e, e.target, e.relatedTarget, k);
          },
          R = (e) => {
            I(e, e.relatedTarget, e.target, k);
          },
          z = () => {
            (P(!0), E());
          };
        return (0, m.jsxs)(c.Group, {
          className: `form-field-container ${o}`,
          controlId: x,
          children: [
            b && (0, m.jsx)(c.Label, { children: b }),
            y
              ? (0, m.jsx)(c.Text, {
                  as: `p`,
                  id: M,
                  className: `contextual-help`,
                  ref: h,
                  children: y,
                })
              : null,
            (0, m.jsxs)(a, {
              className: `w-md-50 ${N ? `custom-focus` : ``}`,
              children: [
                (0, m.jsx)(c.Control, {
                  ...j,
                  ...n({
                    'aria-describedby': v ? `${x}-validation-msg` : M,
                    disabled: s,
                    placeholder: D,
                    readOnly: O,
                    onChange: C,
                    onKeyDown: w,
                  }),
                  className: `form-field form-text-input ${i ?? ``}`,
                  isInvalid: v === !0,
                  onBlur: L,
                  onFocus: R,
                  ref: F,
                  type: `text`,
                }),
                (0, m.jsx)(`button`, {
                  'aria-label': `Choose your ${t.toLowerCase()}`,
                  'aria-describedby': M,
                  className: `custom-input-button`,
                  disabled: s === !0 || O,
                  onBlur: L,
                  onClick: z,
                  onFocus: R,
                  onKeyDown: r,
                  title: t,
                  type: `button`,
                  children: (0, m.jsx)(`span`, {
                    className: `icon-calendar`,
                    'aria-hidden': `true`,
                  }),
                }),
              ],
            }),
            v
              ? (0, m.jsx)(c.Control.Feedback, {
                  ref: f,
                  type: `invalid`,
                  id: `${x}-validation-msg`,
                  className: `form-validation-message`,
                  children: u,
                })
              : null,
          ],
        });
      }),
      (h.displayName = `CustomDateInput`));
    try {
      ((h.displayName = `CustomDateInput`),
        (h.__docgenInfo = {
          description: `Renders the custom date entry field used by the portal date picker.`,
          displayName: `CustomDateInput`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/CustomDateInput.tsx`,
          methods: [],
          props: {
            calendarButtonTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Accessible name used by the calendar trigger button.`,
              name: `calendarButtonTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            calendarOnKeyDown: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Keyboard handler supplied by the date-picker calendar integration.`,
              name: `calendarOnKeyDown`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !1,
              tags: {},
              type: { name: `KeyboardEventHandler | undefined` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Additional CSS classes applied to the text input.`,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Additional CSS classes applied to the form-field container.`,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            disabled: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Prevents editing and calendar interaction when true.`,
              name: `disabled`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            errorMessage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description:
                'Validation message displayed when `hasError` is true.',
              name: `errorMessage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            forwardedFeedbackRef: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Ref used by the parent picker to access the validation message.`,
              name: `forwardedFeedbackRef`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !1,
              tags: {},
              type: { name: `RefObject<HTMLDivElement | null> | undefined` },
            },
            forwardedInlineHelpRef: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Ref used by the parent picker to access the contextual help text.`,
              name: `forwardedInlineHelpRef`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !1,
              tags: {},
              type: { name: `RefObject<HTMLDivElement | null> | undefined` },
            },
            forwardedControlRef: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Ref used by the parent picker to focus or inspect the text input.`,
              name: `forwardedControlRef`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !1,
              tags: {},
              type: { name: `RefObject<HTMLInputElement | null> | undefined` },
            },
            hasError: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Controls whether the validation message is displayed.`,
              name: `hasError`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Contextual guidance associated with both the text input and calendar button.`,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Visible label for the date field.`,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Field name and base for generated accessibility identifiers.`,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            onBlur: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Called when focus leaves the complete input-and-button control.`,
              name: `onBlur`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !1,
              tags: {},
              type: { name: `FocusEventHandler | undefined` },
            },
            onChange: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Called when the text value changes.`,
              name: `onChange`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `ChangeEventHandler<HTMLInputElement, Element> | undefined`,
              },
            },
            onKeyDown: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Keyboard handler for the text input.`,
              name: `onKeyDown`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !1,
              tags: {},
              type: { name: `KeyboardEventHandler | undefined` },
            },
            handleCloseCalendar: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Closes the calendar without changing the current value.`,
              name: `handleCloseCalendar`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !0,
              tags: {},
              type: { name: `() => void` },
            },
            handleEnsureCalendarClosed: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Ensures focus leaving the composite control also closes the calendar.`,
              name: `handleEnsureCalendarClosed`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !0,
              tags: {},
              type: { name: `() => void` },
            },
            handleOpenCalendar: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Opens the calendar when the trigger button is activated.`,
              name: `handleOpenCalendar`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !0,
              tags: {},
              type: { name: `() => void` },
            },
            placeholder: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Example date format displayed while the field is empty.`,
              name: `placeholder`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            readOnly: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Prevents editing while keeping the current value available for submission.`,
              name: `readOnly`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            wrapperUUID: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomInputForwardRefProps`,
                },
              ],
              description: `Unique DOM id used to track focus across the input and calendar button.`,
              name: `wrapperUUID`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomInputForwardRefProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            ref: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/CustomDateInput.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `ref`,
              required: !1,
              tags: {},
              type: { name: `any` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { d as i, g as n, f as r, h as t };

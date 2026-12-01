'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, l as n } from './iframe-CffCyD2k.js';
import { g as r, y as i } from './react-runtime-CRRwjgl8.js';
import { n as a, t as o } from './SummaryDisplay-DzHDAccP.js';
import { n as s, t as c } from './useRhfFieldA11y-BiU-w0bt.js';
import { i as l, r as u } from './CustomDateInput-BOyqQbzl.js';
import { n as d, t as f } from './CustomDatePicker-B52gNmWm.js';
import {
  a as p,
  i as m,
  n as h,
  o as g,
  r as _,
  s as v,
} from './dateOnly-DzTAjHYK.js';
var y, b, x, S;
function C() {
  return (C = e(() => {
    (p(),
      (y = (e) => {
        let t = e ? g(e) : null;
        return t ? h(t) : null;
      }),
      (b = (e) => {
        if (e === null) return null;
        let t = v(e);
        return typeof e == `string` ? (t ? _(t) : e) : t ? _(t) : null;
      }),
      (x = (e, t) => {
        let n = v(e),
          r = v(t);
        return n && r ? n !== r : t !== e;
      }),
      (S = (e) => {
        let t = g(e);
        return t ? m(t) : String(e ?? ``);
      }));
  }))();
}
var w, T, E;
function D() {
  return (D = e(() => {
    ((w = i()),
      a(),
      d(),
      C(),
      u(),
      t(),
      c(),
      (T = r()),
      (E = (e) => {
        let {
            calendarButtonTitle: t,
            containerClassName: r,
            id: i,
            inlineHelp: a,
            isSummary: c,
            label: u,
            name: d,
            placeholder: p,
            ...m
          } = e,
          h = l(m, `startDate`),
          {
            fieldValue: g,
            onFieldChange: _,
            onFieldBlur: v,
            controlId: C,
            errorMessage: E,
          } = s({ name: d, id: i, inlineHelp: a }),
          D = g,
          O = (0, w.useMemo)(() => y(D), [D]),
          k = (e) => {
            _(b(e));
          },
          A = (e) => {
            let { value: t } = e.target;
            (x(D, t) && k(t || null), v());
          };
        return c
          ? (0, T.jsx)(o, { as: `p`, id: C, label: u, value: S(D) })
          : (0, T.jsx)(f, {
              ...h,
              ...n({
                calendarButtonTitle: t,
                errorMessage: E,
                id: i,
                inlineHelp: a,
                label: u,
              }),
              containerClassName: `custom-date-picker-div ${r ?? ``}`,
              currentDate: O,
              dateOnBlur: A,
              dateOnChange: k,
              hasError: !!E,
              name: d,
              placeholder: p ?? `dd/mm/yyyy`,
            });
      }));
    try {
      ((E.displayName = `RhfDatePicker`),
        (E.__docgenInfo = {
          description:
            'React Hook Form counterpart of `DatePicker`. It reads the form through\n`useController`, so it must render inside a `FormProvider`. It stores the same\nvalue as the earlier picker: a `yyyy-MM-ddT00:00:00+00:00` string, `null` when\ncleared, or the typed text when it is not a date. Calendar picks store at once;\ntext typed in the box is stored when focus leaves it, and the field is touched\nthen.',
          displayName: `RhfDatePicker`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/index.tsx`,
          methods: [],
          props: {
            calendarButtonTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `calendarButtonTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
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
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            currentDate: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `currentDate`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `Date | null | undefined` },
            },
            disabled: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `disabled`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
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
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `errorMessage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            hasError: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `hasError`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            maxDate: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `maxDate`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `Date | undefined` },
            },
            minDate: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `minDate`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `Date | undefined` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            placeholder: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `placeholder`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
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
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `readOnly`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            startDate: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `startDate`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `Date | null | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { D as n, E as t };

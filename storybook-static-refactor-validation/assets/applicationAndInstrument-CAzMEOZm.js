'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  $ as t,
  C as n,
  T as r,
  b as i,
  ht as a,
  x as o,
} from './iframe-CffCyD2k.js';
import { g as s, y as c } from './react-runtime-CRRwjgl8.js';
import {
  A as l,
  D as u,
  E as d,
  I as f,
  L as p,
  O as m,
  c as h,
  j as g,
  k as _,
  s as v,
} from './ui-CQTUr4_P.js';
import { n as y, t as b } from './orIfEmpty-h7FM9MxE.js';
import { p as x, x as S } from './helperFunctions-o35Al9dn.js';
import { n as C, t as w } from './SummaryDisplay-DzHDAccP.js';
import { n as T, t as E } from './useRhfFieldA11y-BiU-w0bt.js';
import { n as ee, t as D } from './RhfTextInput-CV6JRHVx.js';
import { n as O, t as k } from './RhfSelectInput-b7fDsen_.js';
import { n as A, t as te } from './RhfTextAreaInput-B2NzJEI7.js';
import { n as ne, t as re } from './RhfChoiceGroupLayout-CBsFVFBR.js';
import { n as ie, t as ae } from './AppLogger-C-6zMpdQ.js';
import {
  a as oe,
  i as se,
  n as ce,
  r as le,
  t as ue,
} from './useDebouncedLookupState-DVPKZJmN.js';
import { n as de, t as j } from './RhfHidableField-DtuH_I3n.js';
import {
  a as fe,
  i as pe,
  n as me,
  r as he,
  t as M,
} from './applicationOptions-CkG97i1h.js';
import { n as ge, t as _e } from './instrumentInfoPanel-C3hNmG5a.js';
var N, P;
function F() {
  return (F = e(() => {
    (E(),
      ne(),
      (N = s()),
      (P = (e) => {
        let {
            displayHorizontally: t,
            inlineHelp: n,
            inlineHelpTitle: r,
            options: i,
            name: a,
            legend: o,
            id: s,
            onChange: c,
            isSummary: l,
            supressFieldLevelMessages: u,
            containerClassName: d = ``,
            legendClassName: f = ``,
            className: p = ``,
          } = e,
          m = T({
            name: a,
            id: s,
            inlineHelp: n,
            supressFieldLevelMessages: u,
          }),
          {
            fieldValue: h,
            fieldRef: g,
            fieldName: _,
            onFieldChange: v,
            onFieldBlur: y,
            controlId: b,
          } = m;
        if (l) return null;
        let x = Array.isArray(h) ? h : [],
          S = (e, t) => {
            let n = t ? [...x, e] : x.filter((t) => t !== e);
            (v(n), c?.(n));
          };
        return (0, N.jsx)(re, {
          name: a,
          legend: o,
          legendId: b,
          legendClassName: f,
          fieldA11y: m,
          inlineHelp: n,
          inlineHelpTitle: r,
          containerClassName: d,
          displayHorizontally: t,
          options: i,
          optionKey: (e) => String(e.value),
          renderOption: (e, t) => {
            let n = e.id ?? `${b}-${t}`;
            return (0, N.jsx)(`div`, {
              className: `form-field-container mb-0`,
              children: (0, N.jsxs)(`div`, {
                className: `checkbox ${p}`,
                children: [
                  (0, N.jsx)(`input`, {
                    ref: t === 0 ? g : null,
                    id: n,
                    name: _,
                    type: `checkbox`,
                    value: String(e.value),
                    checked: x.includes(e.value),
                    disabled: e.disabled,
                    'aria-describedby': e.descriptor
                      ? `${n}-descriptor`
                      : void 0,
                    onChange: (t) => {
                      S(e.value, t.target.checked);
                    },
                    onBlur: y,
                  }),
                  (0, N.jsxs)(`label`, {
                    htmlFor: n,
                    children: [
                      (0, N.jsx)(`i`, {
                        className: `icon-tick`,
                        'aria-hidden': `true`,
                      }),
                      (0, N.jsx)(`span`, {
                        className: `d-flex flex-column`,
                        children: e.label,
                      }),
                    ],
                  }),
                  e.descriptor
                    ? (0, N.jsx)(`span`, {
                        id: `${n}-descriptor`,
                        className: `checkbox-description d-block mt-2 fw-normal text-body`,
                        children: e.descriptor,
                      })
                    : null,
                ],
              }),
            });
          },
        });
      }));
    try {
      ((P.displayName = `RhfCheckboxGroup`),
        (P.__docgenInfo = {
          description: `React Hook Form counterpart of \`CheckboxGroup\`. The field holds the array of
selected option values (as a checkbox array does), so it must render
inside a \`FormProvider\`. Ticking appends the value; unticking removes it.
\`onChange\` is a side-effect hook run after the update.

In summary mode nothing is rendered: the earlier group compared the whole
array to a single option value, which never matched, so it rendered nothing
either. Summaries render their own selected labels.`,
          displayName: `RhfCheckboxGroup`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/index.tsx`,
          methods: [],
          props: {
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                  name: `RhfCheckboxGroupProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                name: `RhfCheckboxGroupProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            legend: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                  name: `RhfCheckboxGroupProps`,
                },
              ],
              description: ``,
              name: `legend`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                name: `RhfCheckboxGroupProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                  name: `RhfCheckboxGroupProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                name: `RhfCheckboxGroupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            options: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                  name: `RhfCheckboxGroupProps`,
                },
              ],
              description: ``,
              name: `options`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                name: `RhfCheckboxGroupProps`,
              },
              required: !0,
              tags: {},
              type: { name: `RhfCheckboxOption<T>[]` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                  name: `RhfCheckboxGroupProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                name: `RhfCheckboxGroupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            displayHorizontally: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                  name: `RhfCheckboxGroupProps`,
                },
              ],
              description: ``,
              name: `displayHorizontally`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                name: `RhfCheckboxGroupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                  name: `RhfCheckboxGroupProps`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                name: `RhfCheckboxGroupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            inlineHelpTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                  name: `RhfCheckboxGroupProps`,
                },
              ],
              description: ``,
              name: `inlineHelpTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                name: `RhfCheckboxGroupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                  name: `RhfCheckboxGroupProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                name: `RhfCheckboxGroupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            legendClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                  name: `RhfCheckboxGroupProps`,
                },
              ],
              description: ``,
              name: `legendClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                name: `RhfCheckboxGroupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                  name: `RhfCheckboxGroupProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                name: `RhfCheckboxGroupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            supressFieldLevelMessages: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                  name: `RhfCheckboxGroupProps`,
                },
              ],
              description: `Hides the group level validation message (used when a parent shows it).`,
              name: `supressFieldLevelMessages`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                name: `RhfCheckboxGroupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            onChange: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                  name: `RhfCheckboxGroupProps`,
                },
              ],
              description: `Side effect run after the selected values have been updated.`,
              name: `onChange`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCheckboxGroup/types.ts`,
                name: `RhfCheckboxGroupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `((selected: T[]) => void) | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var I, L, R;
function z() {
  return (z = e(() => {
    ((I = (e, t) => {
      if (t === void 0 || typeof e != `object` || !e) return;
      let n = Object.keys(e).find((e) => e === t),
        r = n === void 0 ? void 0 : Reflect.get(e, n);
      return typeof r == `string` ? r : void 0;
    }),
      (L = (e, t, n) => {
        if (e === void 0) return !1;
        let r = e.toLowerCase();
        switch (n) {
          case `startsWith`:
            return r.startsWith(t);
          case `endsWith`:
            return r.endsWith(t);
          default:
            return r.includes(t);
        }
      }),
      (R = ({
        inputValue: e,
        options: t,
        optionsFieldName: n,
        matchType: r,
        maxResults: i,
        parentName: a,
        parentValue: o,
        parentOptionsName: s,
      }) =>
        e.length < 2
          ? []
          : (a !== void 0 && o !== void 0
              ? t.filter((e) => L(I(e, s), o.toLowerCase(), r))
              : t
            )
              .map((e) => ({ item: e, value: I(e, n) }))
              .filter((t) => L(t.value, e.toLowerCase(), r))
              .slice(0, i)
              .sort((e, t) => e.value.localeCompare(t.value))
              .map((e) => e.item)));
  }))();
}
var B, V, H;
function U() {
  return (U = e(() => {
    ((B = c()),
      i(),
      C(),
      le(),
      ue(),
      b(),
      z(),
      (V = s()),
      (H = (e) => {
        let {
            id: t,
            name: i,
            idName: a,
            label: o,
            placeholder: s,
            inlineHelpTitle: c,
            inlineHelp: l,
            optionsFieldName: u,
            parentName: d,
            parentOptionsName: f,
            matchType: p = `includes`,
            maxResults: m = 30,
            isSummary: h,
          } = e,
          { setValue: g } = n(),
          _ = r({ name: i }),
          v = r({ name: `certNameOptions` }),
          b = r({ name: d ?? i }),
          {
            searchTerm: x,
            setSearchTerm: S,
            debouncedTerm: C,
            dismissedTerm: T,
            setDismissedTerm: E,
          } = ce(_),
          ee = (0, B.useMemo)(
            () =>
              !x.trim() || T === x
                ? []
                : R({
                    inputValue: C,
                    options: v ?? [],
                    optionsFieldName: u,
                    matchType: p,
                    maxResults: m,
                    parentName: d,
                    parentValue: b,
                    parentOptionsName: f,
                  }).map((e) => {
                    let t = e.lookupName ?? ``,
                      n = e.id ?? ``;
                    return {
                      id: n || t,
                      displayText: t,
                      value: { name: t, id: n },
                    };
                  }),
            [x, C, T, v, u, p, m, d, b, f],
          );
        if (h)
          return (0, V.jsx)(w, { label: o, id: i, as: `p`, value: y(_, `-`) });
        let D = o ?? `Certificate number`,
          O = (e) => {
            (S(e), g(i, e, { shouldDirty: !0, shouldValidate: !0 }));
          },
          k = (e) => {
            (S(e.value.name),
              E(e.value.name),
              g(i, e.value.name, {
                shouldDirty: !0,
                shouldTouch: !0,
                shouldValidate: !0,
              }),
              g(a, e.value.id, { shouldDirty: !0, shouldTouch: !0 }));
          },
          A = se(c, l);
        return oe({
          id: t ?? i,
          name: i,
          label: D,
          options: ee,
          searchTerm: x,
          onSearchTermChange: O,
          onSelectedOption: k,
          onCancel: () => {
            E(x);
          },
          ...(A === void 0 ? {} : { inlineHelp: A }),
          ...(s === void 0 ? {} : { placeholder: s }),
        });
      }));
    try {
      ((H.displayName = `RhfCertificateNumberLookup`),
        (H.__docgenInfo = {
          description:
            "React Hook Form counterpart of `CertificateNumberLookup`. Typing writes the\ntext to `name`; choosing a suggestion writes the certificate name to `name`\nand its lookup id to `idName`, touching and dirtying both. The lookup records\nare read from the form's `certNameOptions` value, as before. Suggestions are\nderived from the debounced text, so there is no effect syncing state.",
          displayName: `RhfCertificateNumberLookup`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
          methods: [],
          props: {
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                  name: `RhfCertificateNumberLookupProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                name: `RhfCertificateNumberLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                  name: `RhfCertificateNumberLookupProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                name: `RhfCertificateNumberLookupProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            idName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                  name: `RhfCertificateNumberLookupProps`,
                },
              ],
              description: ``,
              name: `idName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                name: `RhfCertificateNumberLookupProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                  name: `RhfCertificateNumberLookupProps`,
                },
              ],
              description: ``,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                name: `RhfCertificateNumberLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            placeholder: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                  name: `RhfCertificateNumberLookupProps`,
                },
              ],
              description: ``,
              name: `placeholder`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                name: `RhfCertificateNumberLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            inlineHelpTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                  name: `RhfCertificateNumberLookupProps`,
                },
              ],
              description: ``,
              name: `inlineHelpTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                name: `RhfCertificateNumberLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                  name: `RhfCertificateNumberLookupProps`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                name: `RhfCertificateNumberLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            optionsFieldName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                  name: `RhfCertificateNumberLookupProps`,
                },
              ],
              description: ``,
              name: `optionsFieldName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                name: `RhfCertificateNumberLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            parentName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                  name: `RhfCertificateNumberLookupProps`,
                },
              ],
              description: ``,
              name: `parentName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                name: `RhfCertificateNumberLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            parentOptionsName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                  name: `RhfCertificateNumberLookupProps`,
                },
              ],
              description: ``,
              name: `parentOptionsName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                name: `RhfCertificateNumberLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            matchType: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                  name: `RhfCertificateNumberLookupProps`,
                },
              ],
              description: ``,
              name: `matchType`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                name: `RhfCertificateNumberLookupProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `enum`,
                raw: `CertificateMatchType | undefined`,
                value: [
                  { value: `undefined` },
                  { value: `"startsWith"` },
                  { value: `"includes"` },
                  { value: `"endsWith"` },
                ],
              },
            },
            maxResults: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                  name: `RhfCertificateNumberLookupProps`,
                },
              ],
              description: ``,
              name: `maxResults`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                name: `RhfCertificateNumberLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `number | undefined` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                  name: `RhfCertificateNumberLookupProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfCertificateNumberLookup/index.tsx`,
                name: `RhfCertificateNumberLookupProps`,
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
var W, G, K;
function ve() {
  return (ve = e(() => {
    (i(),
      (W = s()),
      (G = (e) =>
        typeof e == `string` || typeof e == `number` || typeof e == `boolean`
          ? String(e)
          : ``),
      (K = (e) => {
        let {
            label: t,
            value: n,
            descriptor: r,
            disabled: i,
            id: a,
            name: s,
            subFormField: c,
          } = e,
          { onChange: l } = e,
          { field: u } = o({ name: s });
        return (0, W.jsxs)(`div`, {
          className: `radio-button`,
          children: [
            (0, W.jsx)(`input`, {
              ref: u.ref,
              name: u.name,
              type: `radio`,
              id: a,
              value: String(n),
              checked: String(n) === G(u.value),
              disabled: i,
              onChange: () => {
                (u.onChange(n), l?.(n));
              },
              onBlur: u.onBlur,
              'aria-controls': c ? `${a}-sub-field` : void 0,
            }),
            (0, W.jsxs)(`label`, {
              htmlFor: a,
              'data-testid': a,
              className: `form-field ${r ? `flex-column` : ``}`,
              children: [
                t,
                r
                  ? (0, W.jsxs)(W.Fragment, {
                      children: [
                        (0, W.jsx)(`br`, {}),
                        ` `,
                        (0, W.jsx)(`span`, {
                          className: `d-block mt-3 fw-normal text-body`,
                          children: r,
                        }),
                      ],
                    })
                  : null,
              ],
            }),
            c
              ? (0, W.jsxs)(`div`, {
                  id: `${a}-sub-field`,
                  className: `subform-field-container`,
                  children: [
                    (0, W.jsx)(`div`, { className: `checklist-line` }),
                    c,
                  ],
                })
              : null,
          ],
        });
      }));
    try {
      ((K.displayName = `RhfRadioButton`),
        (K.__docgenInfo = {
          description:
            'React Hook Form counterpart of the stand-alone `RadioButton` (one radio laid\nout by the caller). Checked state is a string comparison with the field\nvalue, as in the earlier radio, so boolean and enum-backed fields both work.\nSelecting always writes `value` to the field; `onChange` is a side-effect\nhook run afterwards.',
          displayName: `RhfRadioButton`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButton/index.tsx`,
          methods: [],
          props: {
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButton/types.ts`,
                  name: `RhfRadioButtonProps`,
                },
              ],
              description: ``,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButton/types.ts`,
                name: `RhfRadioButtonProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            value: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButton/types.ts`,
                  name: `RhfRadioButtonProps`,
                },
              ],
              description: ``,
              name: `value`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButton/types.ts`,
                name: `RhfRadioButtonProps`,
              },
              required: !0,
              tags: {},
              type: { name: `T` },
            },
            descriptor: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButton/types.ts`,
                  name: `RhfRadioButtonProps`,
                },
              ],
              description: ``,
              name: `descriptor`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButton/types.ts`,
                name: `RhfRadioButtonProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            disabled: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButton/types.ts`,
                  name: `RhfRadioButtonProps`,
                },
              ],
              description: ``,
              name: `disabled`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButton/types.ts`,
                name: `RhfRadioButtonProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButton/types.ts`,
                  name: `RhfRadioButtonProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButton/types.ts`,
                name: `RhfRadioButtonProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButton/types.ts`,
                  name: `RhfRadioButtonProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButton/types.ts`,
                name: `RhfRadioButtonProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            subFormField: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButton/types.ts`,
                  name: `RhfRadioButtonProps`,
                },
              ],
              description: ``,
              name: `subFormField`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButton/types.ts`,
                name: `RhfRadioButtonProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            onChange: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButton/types.ts`,
                  name: `RhfRadioButtonProps`,
                },
              ],
              description:
                'Side effect run after the field value has been set to `value`.',
              name: `onChange`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfRadioButton/types.ts`,
                name: `RhfRadioButtonProps`,
              },
              required: !1,
              tags: {},
              type: { name: `((value: T) => void) | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var ye, q, J, be, Y, xe, X, Se, Ce, Z, Q;
function $() {
  return ($ = e(() => {
    (b(),
      i(),
      h(),
      (ye = c()),
      p(),
      g(),
      _(),
      u(),
      de(),
      O(),
      A(),
      a(),
      me(),
      F(),
      ie(),
      U(),
      ve(),
      ge(),
      ee(),
      x(),
      C(),
      (q = s()),
      (J = (e, t) =>
        !e || (Array.isArray(e) && e.length === 0)
          ? `Not selected`
          : Array.isArray(e)
            ? e
                .map((e) => t.find((t) => t.value === e)?.label)
                .filter(Boolean)
                .join(`, `) || `Not selected`
            : y(t.find((t) => t.value === e)?.label, `Not selected`)),
      (be = ({ application: e, getName: t, isSummary: n }) =>
        (0, q.jsx)(j, {
          name: t(e.hideFieldName),
          children: (0, q.jsx)(`div`, {
            id: `${e.key}-sub-options-group`,
            className: `mb-0 ms-3 px-4 collapse fade show`,
            children: (0, q.jsx)(`div`, {
              children: (0, q.jsx)(P, {
                legend: `Select all that apply`,
                name: t(`${e.key}SubOptions`),
                id: `q-${e.key}-sub-options`,
                containerClassName: `mb-2`,
                legendClassName: `visually-hidden`,
                className: `checkbox-sm`,
                isSummary: n,
                supressFieldLevelMessages: !0,
                options: e.subOptions,
              }),
            }),
          }),
        })),
      (Y = ({
        isSummary: e,
        getName: n,
        selectedApplication: r,
        applicationType: i,
        selectedNewSubOptions: a,
        selectedVariationSubOptions: o,
        selectedOtherSubOptions: s,
        onApplicationTypeChange: c,
      }) =>
        e
          ? (0, q.jsx)(d, {
              children: (0, q.jsxs)(v, {
                className: `mb-0`,
                children: [
                  (0, q.jsx)(w, {
                    label: `Application type`,
                    id: `applicationType`,
                    as: `p`,
                    value: i
                      ? y(M.find((e) => e.value === i)?.label, `Not selected`)
                      : `Not selected`,
                  }),
                  i === t.NewCertificate &&
                    (0, q.jsx)(w, {
                      label: `Applying for`,
                      id: `newCertificateSubOptions`,
                      as: `ul`,
                      className: `mb-0`,
                      value: J(a, he),
                    }),
                  i === t.Variation &&
                    (0, q.jsx)(w, {
                      label: `Applying for`,
                      id: `variationSubOptions`,
                      as: `ul`,
                      className: `mb-0`,
                      value: J(o, fe),
                    }),
                  i === t.OtherApproval &&
                    (0, q.jsx)(w, {
                      label: `Applying for`,
                      id: `otherApprovalSubOptions`,
                      as: `ul`,
                      className: `mb-0`,
                      value: J(s, pe),
                    }),
                ],
              }),
            })
          : (0, q.jsx)(d, {
              children: (0, q.jsx)(v, {
                className: `mb-5`,
                children: (0, q.jsxs)(`fieldset`, {
                  id: `appl-selector`,
                  role: `group`,
                  tabIndex: -1,
                  children: [
                    (0, q.jsx)(`legend`, {
                      className: `h4`,
                      children: `What type of application do you need?`,
                    }),
                    M.map((t) =>
                      (0, q.jsx)(
                        l,
                        {
                          className: `mb-1 border border-3 border-white ${r === t.value ? `selected-application` : ``}`,
                          children: (0, q.jsxs)(l.Body, {
                            className: `d-flex flex-column align-items-start p-0`,
                            children: [
                              (0, q.jsx)(`div`, {
                                className: `form-field-container mb-0 w-100`,
                                tabIndex: -1,
                                children: (0, q.jsx)(K, {
                                  id: `radio-${t.id}`,
                                  name: n(`patternApprovalType`),
                                  label: t.label,
                                  onChange: c,
                                  value: t.value,
                                }),
                              }),
                              (0, q.jsx)(be, {
                                application: t,
                                getName: n,
                                isSummary: e,
                              }),
                            ],
                          }),
                        },
                        t.key,
                      ),
                    ),
                  ],
                }),
              }),
            })),
      (xe = (e) => ({ displayText: e.label ?? ``, value: e.id ?? `` })),
      (X = (e, t, n) => {
        let r = t !== void 0 && t !== ``,
          i = [];
        r ? (i = e.filter((e) => e.parentId === t)) : n && (i = e);
        let [a, o] = S(i.map(xe), `No instrument`, `displayText`);
        return { options: a, noInstrumentTypeId: o };
      }),
      (Se = () =>
        (0, q.jsxs)(f, {
          variant: `warning`,
          className: `d-flex`,
          role: `alert`,
          'aria-live': `assertive`,
          children: [
            (0, q.jsx)(`div`, {
              className: `d-flex justify-content-center justify-content-md-start mb-3 mb-md-0`,
              children: (0, q.jsx)(`div`, {
                className: `bgCircle me-3`,
                children: (0, q.jsx)(`i`, {
                  className: `icon-warning`,
                  'aria-hidden': `true`,
                }),
              }),
            }),
            (0, q.jsxs)(`div`, {
              children: [
                (0, q.jsxs)(`p`, {
                  className: `mb-3`,
                  children: [
                    (0, q.jsx)(`strong`, { children: `Warning:` }),
                    ` OIML certificates apply only to specific instrument types:`,
                  ],
                }),
                (0, q.jsxs)(`ul`, {
                  children: [
                    (0, q.jsx)(`li`, {
                      children: `Continuous totalising automatic weighing instruments`,
                    }),
                    (0, q.jsx)(`li`, {
                      children: `Non-automatic weighing instruments`,
                    }),
                  ],
                }),
                (0, q.jsx)(`p`, {
                  className: `mb-0`,
                  children: `You may keep this option selected, but the pattern approval examiner could remove it during assessment.`,
                }),
              ],
            }),
          ],
        })),
      (Ce = (e, t) => {
        let { setValue: i, resetField: a } = n(),
          o = r({ name: e(`instrumentType`) }),
          s = r({ name: e(`instrumentCategory`) }),
          c = r({ name: e(`instrumentTypeLookup`) }),
          l = r({ name: e(`instrumentCategoryLookup`) }),
          u = (0, ye.useMemo)(() => {
            if (l !== void 0 && c !== void 0)
              try {
                let [e, t] = S(l, `No measurement`, `label`);
                return { categories: e, noInstrumentCategoryId: t, types: c };
              } catch (e) {
                ae.error(`Failed to retrieve look ups`, e);
                return;
              }
          }, [l, c]),
          d = o !== void 0 || t === !0,
          f = u !== void 0 && d ? X(u.types, s, t).options : [],
          p = u !== void 0 && d && !t && s === u.noInstrumentCategoryId;
        return {
          instrumentCategory: s,
          instrumentType: o,
          instrumentCategoryOptions: (u?.categories ?? []).map((e) => ({
            displayText: String(e.label),
            value: e.id ?? ``,
          })),
          instrumentTypesSelected: f,
          isInstrumentTypeDisabled: p,
          onInstrumentCategoryChange: (n) => {
            let r = e(`instrumentType`);
            if (
              (a(r, { keepDirty: !0, keepError: !0 }),
              i(r, ``, { shouldDirty: !0 }),
              c !== void 0 && n === u?.noInstrumentCategoryId)
            ) {
              let { noInstrumentTypeId: e } = X(c, n, t);
              i(r, e, { shouldDirty: !0 });
            }
          },
        };
      }),
      (Z = ({ name: e, isSummary: t }) =>
        (0, q.jsx)(te, {
          label: `Summary of application`,
          name: e,
          inlineHelp: `To help NMI process your request, briefly describe why you are submitting this application`,
          rows: 3,
          maxCharacters: 500,
          isSummary: t,
        })),
      (Q = (e) => {
        let { isSummary: i, name: a } = e,
          o = (e) => (a ? `${a}.${e}` : e),
          {
            reset: s,
            formState: { submitCount: c },
          } = n(),
          l = r({ name: o(`patternApprovalType`) }),
          u = y(l, t.NewCertificate),
          {
            instrumentCategory: d,
            instrumentType: f,
            instrumentCategoryOptions: p,
            instrumentTypesSelected: h,
            isInstrumentTypeDisabled: g,
            onInstrumentCategoryChange: _,
          } = Ce(o, i),
          b = r({ name: o(`newSubOptions`) }),
          x = r({ name: o(`varSubOptions`) }),
          S = r({ name: o(`othSubOptions`) });
        return (0, q.jsxs)(q.Fragment, {
          children: [
            (0, q.jsx)(v, {
              children: (0, q.jsx)(Y, {
                isSummary: i,
                getName: o,
                selectedApplication: u,
                applicationType: l,
                selectedNewSubOptions: b,
                selectedVariationSubOptions: x,
                selectedOtherSubOptions: S,
                onApplicationTypeChange: () => {
                  c > 0 && s();
                },
              }),
            }),
            (0, q.jsxs)(j, {
              name: o(`isApplNewHide`),
              children: [
                (0, q.jsxs)(v, {
                  className: i ? `` : `mb-2`,
                  children: [
                    (0, q.jsx)(`h2`, {
                      className: i ? `h5 my-3` : `h4`,
                      children: `Instrument details`,
                    }),
                    (0, q.jsx)(k, {
                      name: o(`instrumentCategory`),
                      label: `Select the category of your instrument`,
                      options: p,
                      onChange: _,
                      isSummary: i,
                      addBlank: !0,
                    }),
                    (0, q.jsx)(k, {
                      name: o(`instrumentType`),
                      label: `Select the type of your instrument`,
                      options: h,
                      isSummary: i,
                      readOnly: g,
                      addBlank: !0,
                    }),
                  ],
                }),
                !i &&
                  (0, q.jsxs)(v, {
                    className: `mb-2`,
                    children: [
                      (0, q.jsx)(m, {
                        md: 12,
                        children: (0, q.jsx)(_e, {
                          name: `InstrumentInfo`,
                          selectedInstrumentCategoryId: d,
                          selectedInstrumentTypeId: f,
                          isNewCustomer: !1,
                        }),
                      }),
                      (0, q.jsx)(m, {
                        md: 12,
                        children: (0, q.jsx)(j, {
                          name: o(`isApplOIMLHide`),
                          children: (0, q.jsx)(Se, {}),
                        }),
                      }),
                    ],
                  }),
                (0, q.jsx)(j, {
                  name: o(`isApplNewInstrumentHide`),
                  children: (0, q.jsxs)(v, {
                    className: i ? `` : `mb-4`,
                    children: [
                      (0, q.jsx)(D, {
                        label: `Instrument make (optional)`,
                        name: o(`make`),
                        isSummary: i,
                      }),
                      (0, q.jsx)(D, {
                        label: `Model (optional)`,
                        name: o(`model`),
                        isSummary: i,
                      }),
                      (0, q.jsx)(Z, { name: o(`summary`), isSummary: i }),
                    ],
                  }),
                }),
              ],
            }),
            (0, q.jsx)(j, {
              name: o(`isApplVariationHide`),
              children: (0, q.jsxs)(v, {
                className: i ? `` : `mb-4`,
                children: [
                  (0, q.jsx)(`h2`, {
                    className: i ? `h5 my-3` : `visually-hidden`,
                    children: `Variation details`,
                  }),
                  (0, q.jsx)(H, {
                    name: o(`certificateNumber`),
                    idName: o(`certificateNumberId`),
                    label: `Certificate number`,
                    inlineHelp: `For example: 5/6A/91B`,
                    optionsFieldName: `lookupName`,
                    parentName: `id`,
                    isSummary: i,
                  }),
                  (0, q.jsx)(Z, { name: o(`summary`), isSummary: i }),
                ],
              }),
            }),
            (0, q.jsx)(j, {
              name: o(`isApplOtherHide`),
              children: (0, q.jsxs)(v, {
                className: i ? `` : `mb-4`,
                children: [
                  (0, q.jsx)(`h2`, {
                    className: i ? `h5 my-3` : `visually-hidden`,
                    children: `Other options detail`,
                  }),
                  (0, q.jsx)(H, {
                    name: o(`certificateNumber`),
                    idName: o(`certificateNumberId`),
                    label: `Certificate number (optional)`,
                    inlineHelp: `For example: 5/6A/91B`,
                    optionsFieldName: `lookupName`,
                    isSummary: i,
                  }),
                  (0, q.jsx)(Z, { name: o(`summary`), isSummary: i }),
                ],
              }),
            }),
          ],
        });
      }));
    try {
      ((Q.displayName = `applicationAndInstrument`),
        (Q.__docgenInfo = {
          description: `Renders the type approval application and instrument details form.`,
          displayName: `applicationAndInstrument`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/ta/applicationAndInstrument.tsx`,
          methods: [],
          props: {
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                  name: `TAApplicationAndInstrumentProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                name: `TAApplicationAndInstrumentProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                  name: `TAApplicationAndInstrumentProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                name: `TAApplicationAndInstrumentProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { $ as n, Q as t };

'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { C as t, T as n, b as r, c as i, l as a } from './iframe-CffCyD2k.js';
import { y as o } from './react-runtime-CRRwjgl8.js';
import {
  a as s,
  i as c,
  n as l,
  r as u,
  t as d,
} from './useDebouncedLookupState-DVPKZJmN.js';
var f, p, m, h, g;
function _() {
  return (_ = e(() => {
    ((f = new Intl.Collator(void 0, { sensitivity: `base`, numeric: !0 })),
      (p = (e, t) => f.compare(e, t)),
      (m = (e, t) => {
        if (t !== void 0 && Object.hasOwn(e, t)) return Reflect.get(e, t);
      }),
      (h = (e, t, n) => {
        if (typeof e != `string`) return !1;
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
      (g = ({
        inputValue: e,
        matchType: t = `includes`,
        maxResults: n = 30,
        options: r,
        optionsFieldName: i,
        parentOptionsName: a,
        parentValue: o,
      }) => {
        let s = e.trim().toLowerCase();
        if (s.length < 2) return [];
        let c = r
          .filter((e) => h(m(e, i), s, t))
          .filter((e) => o === void 0 || h(m(e, a), o.toLowerCase(), t))
          .slice(0, n)
          .map((e) => m(e, i))
          .filter((e) => typeof e == `string`)
          .sort(p);
        return [...new Set(c)];
      }));
  }))();
}
var v, y;
function b() {
  return (b = e(() => {
    ((v = o()),
      r(),
      _(),
      u(),
      d(),
      i(),
      (y = (e) => {
        let {
            id: r,
            name: i,
            label: o,
            placeholder: u,
            inlineHelpTitle: d,
            inlineHelp: f,
            optionsFieldName: p,
            parentName: m,
            parentOptionsName: h,
            matchType: _ = `includes`,
            maxResults: y = 30,
          } = e,
          { setValue: b } = t(),
          x = n({ name: i }),
          S = n({ name: `orgNameOptions` }),
          C = n({ name: m ?? i }),
          {
            searchTerm: w,
            setSearchTerm: T,
            debouncedTerm: E,
            dismissedTerm: D,
            setDismissedTerm: O,
          } = l(x),
          k = (0, v.useMemo)(
            () =>
              !w.trim() || !E.trim() || p === void 0 || D === w
                ? []
                : g({
                    inputValue: E,
                    matchType: _,
                    maxResults: y,
                    options: S ?? [],
                    optionsFieldName: p,
                    ...(m === void 0
                      ? {}
                      : { parentOptionsName: h, parentValue: C }),
                  }).map((e) => ({ id: e, displayText: e, value: e })),
            [w, E, D, S, C, p, m, h, _, y],
          ),
          A = (e) => {
            (T(e), b(i, e, { shouldDirty: !0, shouldValidate: !0 }));
          },
          j = (e) => {
            let t = e.value;
            (T(t),
              b(i, t, {
                shouldDirty: !0,
                shouldTouch: !0,
                shouldValidate: !0,
              }));
          },
          M = () => {
            O(w);
          },
          N = c(d, f);
        return s({
          ...a({ id: r, placeholder: u, inlineHelp: N }),
          name: i,
          label: o ?? `Organisation name`,
          options: k,
          searchTerm: w,
          onSearchTermChange: A,
          onSelectedOption: j,
          onCancel: M,
        });
      }));
    try {
      ((y.displayName = `RhfOrganisationNameLookup`),
        (y.__docgenInfo = {
          description: `Connects organisation name suggestions to a React Hook Form field.`,
          displayName: `RhfOrganisationNameLookup`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
          methods: [],
          props: {
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                  name: `OrganisationNameLookupProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                name: `OrganisationNameLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                  name: `OrganisationNameLookupProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                name: `OrganisationNameLookupProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                  name: `OrganisationNameLookupProps`,
                },
              ],
              description: ``,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                name: `OrganisationNameLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            placeholder: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                  name: `OrganisationNameLookupProps`,
                },
              ],
              description: ``,
              name: `placeholder`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                name: `OrganisationNameLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            inlineHelpTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                  name: `OrganisationNameLookupProps`,
                },
              ],
              description: ``,
              name: `inlineHelpTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                name: `OrganisationNameLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                  name: `OrganisationNameLookupProps`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                name: `OrganisationNameLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            optionsFieldName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                  name: `OrganisationNameLookupProps`,
                },
              ],
              description: ``,
              name: `optionsFieldName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                name: `OrganisationNameLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            parentName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                  name: `OrganisationNameLookupProps`,
                },
              ],
              description: ``,
              name: `parentName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                name: `OrganisationNameLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            parentOptionsName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                  name: `OrganisationNameLookupProps`,
                },
              ],
              description: ``,
              name: `parentOptionsName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                name: `OrganisationNameLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            matchType: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                  name: `OrganisationNameLookupProps`,
                },
              ],
              description: ``,
              name: `matchType`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                name: `OrganisationNameLookupProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `enum`,
                raw: `"startsWith" | "includes" | "endsWith" | undefined`,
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
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                  name: `OrganisationNameLookupProps`,
                },
              ],
              description: ``,
              name: `maxResults`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfOrganisationNameLookup/index.tsx`,
                name: `OrganisationNameLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `number | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { b as n, y as t };

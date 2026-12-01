'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, l as n } from './iframe-CffCyD2k.js';
import { g as r, y as i } from './react-runtime-CRRwjgl8.js';
import { n as a, t as o } from './RhfAutoSuggestContainer-BnYqGqkx.js';
import { n as s, t as c } from './useDebounce-pZv90v6s.js';
var l, u, d;
function f() {
  return (f = e(() => {
    (a(),
      t(),
      (l = r()),
      (u = (e, t) =>
        e
          ? (0, l.jsxs)(l.Fragment, {
              children: [
                (0, l.jsx)(`strong`, { children: e }),
                t ? (0, l.jsxs)(l.Fragment, { children: [` `, t] }) : null,
              ],
            })
          : t),
      (d = ({
        id: e,
        name: t,
        label: r,
        options: i,
        searchTerm: a,
        onSearchTermChange: s,
        onSelectedOption: c,
        onCancel: u,
        inlineHelp: d,
        placeholder: f,
      }) =>
        (0, l.jsxs)(`fieldset`, {
          className: `d-block`,
          'aria-live': `polite`,
          role: `group`,
          children: [
            (0, l.jsxs)(`legend`, {
              className: `visually-hidden`,
              children: [`Enter or find a `, r],
            }),
            (0, l.jsx)(o, {
              name: t,
              label: r,
              options: i,
              searchTerm: a,
              onSearchTermChange: s,
              onSelectedOption: c,
              onCancel: u,
              touchOnChange: !1,
              ...n({ id: e, inlineHelp: d, placeholder: f }),
            }),
          ],
        })));
    try {
      ((d.displayName = `renderRhfAutoSuggestField`),
        (d.__docgenInfo = {
          description: ``,
          displayName: `renderRhfAutoSuggestField`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/renderRhfAutoSuggestField.tsx`,
          methods: [],
          props: {
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            errorMessage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `errorMessage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !0,
              tags: {},
              type: { name: `ReactNode` },
            },
            options: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `options`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !0,
              tags: {},
              type: { name: `AutoSuggestOption<T>[]` },
            },
            noResult: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `noResult`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            noResultMessage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `noResultMessage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            error: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `error`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            loading: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `loading`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            loadingMessage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `loadingMessage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            onSearchTermChange: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `onSearchTermChange`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !0,
              tags: {},
              type: { name: `(term: string) => void | Promise<void>` },
            },
            onCancel: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `onCancel`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !0,
              tags: {},
              type: { name: `() => void` },
            },
            onSelectedOption: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `onSelectedOption`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `(option: AutoSuggestOption<T>) => void | Promise<void>`,
              },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/renderRhfAutoSuggestField.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `id`,
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            searchTerm: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/renderRhfAutoSuggestField.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `searchTerm`,
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/renderRhfAutoSuggestField.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            placeholder: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/renderRhfAutoSuggestField.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `placeholder`,
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    ((p = i()),
      c(),
      (m = (e) => {
        let [t, n] = (0, p.useState)(e ?? ``),
          [r, i] = (0, p.useState)(e);
        e !== r && (i(e), n(e ?? ``));
        let a = s(t, 300),
          [o, c] = (0, p.useState)();
        return {
          searchTerm: t,
          setSearchTerm: n,
          debouncedTerm: a,
          dismissedTerm: o,
          setDismissedTerm: c,
        };
      }));
  }))();
}
export { d as a, u as i, m as n, f as r, h as t };

'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, l as n } from './iframe-CffCyD2k.js';
import { g as r, y as i } from './react-runtime-CRRwjgl8.js';
import { n as a, t as o } from './RhfAutoSuggestContainer-BnYqGqkx.js';
var s, c, l;
function u() {
  return (u = e(() => {
    ((s = i()),
      a(),
      t(),
      (c = r()),
      (l = (e) => {
        let {
            name: t,
            getOptions: r,
            label: i,
            onSelectedOption: a,
            selectedOption: l,
            inlineHelp: u,
            placeholder: d,
          } = e,
          [f, p] = (0, s.useState)([]),
          [m, h] = (0, s.useState)(l ?? ``),
          [g, _] = (0, s.useState)(!1),
          [v, y] = (0, s.useState)(!1),
          [b, x] = (0, s.useState)(!1),
          S = (0, s.useRef)(0),
          C = async (e) => {
            let t = ++S.current;
            if (
              (x(!0),
              _(!1),
              y(!1),
              h(e),
              e.length === 0 && (await a()),
              e.length <= 2)
            )
              (p([]), x(!1));
            else {
              try {
                let n = await r(e);
                if (t !== S.current) return;
                (p(n), _(n.length === 0));
              } catch {
                if (t !== S.current) return;
                (p([]), y(!0));
              }
              x(!1);
            }
          },
          w = async (e) => {
            (x(!0), await a(e), x(!1));
          },
          [T, E] = (0, s.useState)(l);
        return (
          l !== T && (E(l), l && h(l)),
          (0, c.jsx)(o, {
            name: t,
            label: i,
            options: f,
            searchTerm: m,
            noResult: g,
            error: v,
            loading: b,
            onCancel: () => {
              ((S.current += 1), p([]), x(!1), y(!1), _(!1), h(l ?? ``));
            },
            onSearchTermChange: C,
            onSelectedOption: w,
            ...n({ inlineHelp: u, placeholder: d }),
          })
        );
      }));
    try {
      ((l.displayName = `RhfAutoSuggest`),
        (l.__docgenInfo = {
          description:
            'React Hook Form counterpart of `AutoSuggest`: the same search state, rendered\nthrough `RhfAutoSuggestContainer`, so it must render inside a `FormProvider`.',
          displayName: `RhfAutoSuggest`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/index.tsx`,
          methods: [],
          props: {
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestProps`,
                },
              ],
              description: ``,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestProps`,
              },
              required: !0,
              tags: {},
              type: { name: `ReactNode` },
            },
            getOptions: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestProps`,
                },
              ],
              description: ``,
              name: `getOptions`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `(term: string) => Promise<AutoSuggestOption<T>[]>`,
              },
            },
            onSelectedOption: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestProps`,
                },
              ],
              description: ``,
              name: `onSelectedOption`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `(option?: AutoSuggestOption<T> | undefined) => void | Promise<void>`,
              },
            },
            selectedOption: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestProps`,
                },
              ],
              description: ``,
              name: `selectedOption`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | null | undefined` },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestProps`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            placeholder: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestProps`,
                },
              ],
              description: ``,
              name: `placeholder`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestProps`,
              },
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
export { u as n, l as t };

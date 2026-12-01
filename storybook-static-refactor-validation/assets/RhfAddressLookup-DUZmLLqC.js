'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  B as t,
  C as n,
  T as r,
  b as i,
  c as a,
  ht as o,
  l as s,
} from './iframe-CffCyD2k.js';
import { g as c, y as l } from './react-runtime-CRRwjgl8.js';
import { n as u, t as d } from './types-ByCYDKcu.js';
import { d as f, r as p, t as m } from './auth-D86Cnsxy.js';
import {
  M as h,
  N as g,
  O as _,
  b as v,
  c as y,
  k as b,
  s as x,
  y as S,
} from './ui-CQTUr4_P.js';
import { n as C, t as w } from './orIfEmpty-h7FM9MxE.js';
import { p as T, s as E } from './helperFunctions-o35Al9dn.js';
import { n as D, t as O } from './SummaryDisplay-DzHDAccP.js';
import { n as k, t as A } from './RhfTextInput-CV6JRHVx.js';
import { n as j, t as M } from './RhfSelectInput-b7fDsen_.js';
import { n as N, t as P } from './RhfAutoSuggest-CRuunEdB.js';
import { n as F, t as I } from './silentRequest-DpZYktsX.js';
import { n as L, t as R } from './AppLogger-C-6zMpdQ.js';
var z;
function B() {
  return (B = e(() => {
    z = [
      { value: `ACT`, displayText: `ACT` },
      { value: `NSW`, displayText: `NSW` },
      { value: `VIC`, displayText: `VIC` },
      { value: `QLD`, displayText: `QLD` },
      { value: `WA`, displayText: `WA` },
      { value: `NT`, displayText: `NT` },
      { value: `SA`, displayText: `SA` },
      { value: `TAS`, displayText: `TAS` },
    ];
  }))();
}
var V, H;
function U() {
  return (U = e(() => {
    (y(),
      b(),
      j(),
      k(),
      B(),
      a(),
      (V = c()),
      (H = (e) => {
        let { name: t, disabled: n, ...r } = e;
        return (0, V.jsxs)(V.Fragment, {
          children: [
            (0, V.jsx)(
              A,
              {
                name: `${t}.line1`,
                label: `Address line 1`,
                ...s({ disabled: n }),
                ...r,
              },
              `${t}.line1`,
            ),
            (0, V.jsx)(
              A,
              {
                name: `${t}.line2`,
                label: `Address line 2`,
                ...s({ disabled: n }),
                ...r,
              },
              `${t}.line2`,
            ),
            (0, V.jsx)(
              A,
              {
                name: `${t}.line3`,
                label: `Address line 3`,
                ...s({ disabled: n }),
                ...r,
              },
              `${t}.line3`,
            ),
            (0, V.jsx)(
              A,
              {
                name: `${t}.suburb`,
                label: `Suburb`,
                ...s({ disabled: n }),
                ...r,
              },
              `${t}.suburb`,
            ),
            (0, V.jsxs)(x, {
              children: [
                (0, V.jsx)(_, {
                  md: 6,
                  children: (0, V.jsx)(
                    A,
                    {
                      name: `${t}.postcode`,
                      label: `Postcode`,
                      ...s({ disabled: n }),
                      ...r,
                    },
                    `${t}.postcode`,
                  ),
                }),
                (0, V.jsx)(_, {
                  md: 6,
                  children: (0, V.jsx)(
                    M,
                    {
                      name: `${t}.state`,
                      label: `State`,
                      options: z,
                      addBlank: !0,
                      ...s({ disabled: n }),
                      ...r,
                    },
                    `${t}.state`,
                  ),
                }),
              ],
            }),
          ],
        });
      }));
    try {
      ((H.displayName = `RhfManualAddressInput`),
        (H.__docgenInfo = {
          description:
            'React Hook Form counterpart of `ManualAddressInput`: the same six address\nfields stored under `${name}.*`, so it must render inside a `FormProvider`.',
          displayName: `RhfManualAddressInput`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/RhfManualAddressInput.tsx`,
          methods: [],
          props: {
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/types.ts`,
                  name: `ManualAddressInputProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/types.ts`,
                name: `ManualAddressInputProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            disabled: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/types.ts`,
                  name: `ManualAddressInputProps`,
                },
              ],
              description: ``,
              name: `disabled`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/types.ts`,
                name: `ManualAddressInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/types.ts`,
                  name: `ManualAddressInputProps`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/types.ts`,
                name: `ManualAddressInputProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var W, G, K, q, J, Y, X;
function Z() {
  return (Z = e(() => {
    (w(),
      (W = l()),
      g(),
      v(),
      i(),
      m(),
      o(),
      N(),
      U(),
      I(),
      u(),
      D(),
      L(),
      T(),
      a(),
      (G = c()),
      (K = { displayText: `No matches found`, id: `not-found`, value: {} }),
      (q = {
        displayText: `Enter address manually`,
        id: `not-found`,
        value: {},
      }),
      (J = {
        displayText: `The address lookup service is currently unavailable, enter address manually`,
        id: `not-found`,
        value: {},
      }),
      (Y = { line1: ``, line2: ``, line3: ``, suburb: ``, postcode: `` }),
      (X = (e) => {
        let {
            name: i,
            label: a,
            maxResults: o,
            placeholder: c,
            isSummary: l,
            disabled: u,
            inlineHelp: m,
          } = e,
          { getValues: g, setValue: _, resetField: v } = n(),
          y = r({ name: i }),
          b = `${i}.searchText`,
          x = (0, W.useRef)(null),
          { instance: w, accounts: T, inProgress: D } = f(),
          k = p(T[0] ?? {}),
          A = y?.isManuallyEntered === !0,
          j = async (e, n) => {
            if (D !== `none` || T.length === 0 || !k) return [];
            let r = await w.acquireTokenSilent(F(k)),
              i = new t(``);
            i.setAuthToken(r.accessToken);
            let a = await i.search(e, n.signal);
            if (!a.matches) return [];
            let s = a.matches.map((e, t) => ({
              displayText: e.displayText ?? ``,
              id: C(e.unqiueId, t.toString()),
              value: e,
            }));
            return (o && (s.length = Math.min(s.length, o)), s);
          },
          M = async (e) => {
            x.current?.abort();
            let t = new AbortController();
            x.current = t;
            let n = [],
              r = !1;
            try {
              n = await j(e, t);
            } catch (e) {
              (e.status === d.ServiceUnavailable && (r = !0),
                R.error(`Failed to execute address search`, e));
            }
            return (
              r ? n.push(J) : n.length === 0 ? n.push(K) : n.push(q),
              (x.current = null),
              n
            );
          },
          N = () => {
            let e = g(i);
            return s({ id: e.id, type: e.type, timeStamp: e.timeStamp });
          },
          I = (e) => {
            _(i, e, { shouldDirty: !0 });
          },
          L = (e) => {
            e
              ? e.id === K.id
                ? I({ ...N(), ...Y, isManuallyEntered: !0, searchText: `` })
                : I({
                    ...s({ ...N(), state: e.value.state }),
                    line1: e.value.addressLine1 ?? ``,
                    line2: e.value.addressLine2 ?? ``,
                    line3: e.value.addressLine3 ?? ``,
                    suburb: e.value.suburb ?? ``,
                    postcode: e.value.postCode ?? ``,
                    isManuallyEntered: !1,
                    searchText: e.displayText,
                  })
              : I({ ...N(), ...Y, isManuallyEntered: !1, searchText: `` });
          },
          z = (e) => {
            _(`${i}.isManuallyEntered`, e, { shouldDirty: !0 });
          },
          B = () => {
            let e = g(b);
            (v(b, { defaultValue: e, keepDirty: !0, keepError: !0 }), z(!0));
          };
        return l
          ? (0, G.jsx)(O, {
              label: a,
              id: i,
              as: `span`,
              value: y ? E(y) : `-`,
            })
          : A
            ? (0, G.jsxs)(`fieldset`, {
                className: `d-block`,
                'aria-live': `polite`,
                role: `group`,
                children: [
                  (0, G.jsxs)(`legend`, {
                    children: [
                      a,
                      (0, G.jsx)(`span`, {
                        className: `visually-hidden`,
                        children: ` - Enter the address manually.`,
                      }),
                    ],
                  }),
                  (0, G.jsxs)(S.Group, {
                    className: `form-field-container`,
                    children: [
                      (0, G.jsxs)(S.Text, {
                        className: `contextual-help`,
                        children: [
                          (0, G.jsxs)(h, {
                            variant: `tertiary`,
                            size: `sm`,
                            onClick: () => {
                              z(!1);
                            },
                            children: [
                              (0, G.jsx)(`i`, {
                                className: `icon-search me-1`,
                                'aria-hidden': `true`,
                              }),
                              ` Find an address`,
                            ],
                          }),
                          ` or enter an address below`,
                          (0, G.jsx)(`span`, {
                            className: `visually-hidden`,
                            children: `.`,
                          }),
                        ],
                      }),
                      (0, G.jsx)(H, {
                        name: i,
                        ...s({ disabled: u, inlineHelp: m }),
                      }),
                    ],
                  }),
                ],
              })
            : (0, G.jsxs)(`fieldset`, {
                className: `d-block`,
                'aria-live': `polite`,
                role: `group`,
                children: [
                  (0, G.jsx)(`legend`, {
                    className: `visually-hidden`,
                    children: `Find an address.`,
                  }),
                  (0, G.jsxs)(S.Group, {
                    className: `form-field-container`,
                    children: [
                      (0, G.jsx)(P, {
                        getOptions: M,
                        label: a ?? `Address`,
                        name: b,
                        onSelectedOption: L,
                        inlineHelp: `Start typing and then select your address from the drop-down list`,
                        ...s({ selectedOption: y?.searchText, placeholder: c }),
                      }),
                      (0, G.jsxs)(S.Text, {
                        as: `p`,
                        className: `contextual-help`,
                        children: [
                          `Or you can: `,
                          (0, G.jsxs)(h, {
                            variant: `tertiary`,
                            size: `sm`,
                            onClick: B,
                            children: [
                              (0, G.jsx)(`i`, {
                                className: `icon-enter me-1`,
                                'aria-hidden': `true`,
                              }),
                              ` Enter it manually`,
                            ],
                          }),
                          (0, G.jsx)(`span`, {
                            className: `visually-hidden`,
                            children: `.`,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              });
      }));
    try {
      ((X.displayName = `RhfAddressLookup`),
        (X.__docgenInfo = {
          description:
            'React Hook Form counterpart of `AddressLookup`: the same search, selection and\nmanual-entry behaviour, storing the whole `AddressDetailsDto` under `name`, so\nit must render inside a `FormProvider`. Whether the manual fields show is read\nfrom the stored `isManuallyEntered`, not mirrored into local state.',
          displayName: `RhfAddressLookup`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/index.tsx`,
          methods: [],
          props: {
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/types.ts`,
                  name: `AddressLookupProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/types.ts`,
                name: `AddressLookupProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/types.ts`,
                  name: `AddressLookupProps`,
                },
              ],
              description: ``,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/types.ts`,
                name: `AddressLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            maxResults: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/types.ts`,
                  name: `AddressLookupProps`,
                },
              ],
              description: ``,
              name: `maxResults`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/types.ts`,
                name: `AddressLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `number | undefined` },
            },
            placeholder: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/types.ts`,
                  name: `AddressLookupProps`,
                },
              ],
              description: ``,
              name: `placeholder`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/types.ts`,
                name: `AddressLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/types.ts`,
                  name: `AddressLookupProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/types.ts`,
                name: `AddressLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            disabled: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/types.ts`,
                  name: `AddressLookupProps`,
                },
              ],
              description: ``,
              name: `disabled`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/types.ts`,
                name: `AddressLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/types.ts`,
                  name: `AddressLookupProps`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAddressLookup/types.ts`,
                name: `AddressLookupProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { U as i, Z as n, H as r, X as t };

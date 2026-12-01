'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, g as n, t as r } from './react-runtime-CRRwjgl8.js';
import { S as i, x as a } from './ui-CQTUr4_P.js';
var o, s, c, l;
function u() {
  return (u = e(() => {
    (i(),
      t(),
      (o = n()),
      (s = ({ 'aria-selected': e, ...t }) => (0, o.jsx)(r, { ...t })),
      (c = ({ 'aria-selected': e, ...t }) =>
        (0, o.jsx)(`button`, { type: `button`, ...t })),
      (l = (e) => {
        let {
            id: t,
            as: n,
            dropDownActions: r,
            onItemClick: i,
            variant: l = `flat`,
            containerClassName: u = ``,
            className: d = ``,
            align: f,
            buttonTitle: p = `Actions`,
            buttonAriaTitle: m = ``,
          } = e,
          h = [p, m].filter(Boolean).join(` `),
          g = (e, t) =>
            e.route
              ? (0, o.jsx)(
                  a.Item,
                  {
                    as: s,
                    eventKey: t,
                    to: e.route,
                    onClick: e.onClick ?? i,
                    role: `menuitem`,
                    children: e.text,
                  },
                  `actions-dd-${t}`,
                )
              : (0, o.jsx)(
                  a.Item,
                  {
                    as: c,
                    eventKey: t,
                    onClick: e.onClick ?? i,
                    role: `menuitem`,
                    children: e.text,
                  },
                  `actions-dd-${t}`,
                );
        return (0, o.jsxs)(a, {
          ...(f && { align: f }),
          className: `actions-menu ${u}`,
          children: [
            (0, o.jsx)(a.Toggle, {
              id: t === void 0 ? void 0 : `actions-dropdown-button-${t}`,
              variant: l,
              className: `${n === `icon` ? `dropdown-toggle-none actions-icon` : ``} ${d}`,
              'aria-label': h,
              children:
                n === `icon`
                  ? (0, o.jsxs)(o.Fragment, {
                      children: [
                        (0, o.jsx)(`i`, {
                          className: `icon-ellipsis`,
                          'aria-hidden': `true`,
                        }),
                        (0, o.jsx)(`span`, {
                          className: `visually-hidden`,
                          children: p,
                        }),
                        (0, o.jsx)(`span`, {
                          className: `visually-hidden`,
                          children: m,
                        }),
                      ],
                    })
                  : (0, o.jsxs)(o.Fragment, {
                      children: [
                        (0, o.jsx)(`span`, { children: p }),
                        (0, o.jsx)(`span`, {
                          className: `visually-hidden`,
                          children: m,
                        }),
                      ],
                    }),
            }),
            (0, o.jsx)(a.Menu, {
              variant: `dark`,
              role: `menu`,
              children: r.map((e, t) => g(e, t)),
            }),
          ],
        });
      }));
    try {
      ((l.displayName = `Actions`),
        (l.__docgenInfo = {
          description: `Displays a dropdown menu of actions as a text or icon button.`,
          displayName: `Actions`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
          methods: [],
          props: {
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
                  name: `ActionsProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
                name: `ActionsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            as: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
                  name: `ActionsProps`,
                },
              ],
              description: ``,
              name: `as`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
                name: `ActionsProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `enum`,
                raw: `"icon" | undefined`,
                value: [{ value: `undefined` }, { value: `"icon"` }],
              },
            },
            dropDownActions: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
                  name: `ActionsProps`,
                },
              ],
              description: ``,
              name: `dropDownActions`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
                name: `ActionsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `DropdownActionItem[]` },
            },
            onItemClick: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
                  name: `ActionsProps`,
                },
              ],
              description: ``,
              name: `onItemClick`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
                name: `ActionsProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `((e: MouseEvent<HTMLButtonElement, MouseEvent>) => void) | undefined`,
              },
            },
            variant: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
                  name: `ActionsProps`,
                },
              ],
              description: ``,
              name: `variant`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
                name: `ActionsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
                  name: `ActionsProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
                name: `ActionsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
                  name: `ActionsProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
                name: `ActionsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            align: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
                  name: `ActionsProps`,
                },
              ],
              description: ``,
              name: `align`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
                name: `ActionsProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `enum`,
                raw: `"start" | "end" | undefined`,
                value: [
                  { value: `undefined` },
                  { value: `"start"` },
                  { value: `"end"` },
                ],
              },
            },
            buttonTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
                  name: `ActionsProps`,
                },
              ],
              description: ``,
              name: `buttonTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
                name: `ActionsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            buttonAriaTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
                  name: `ActionsProps`,
                },
              ],
              description: ``,
              name: `buttonAriaTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Actions/index.tsx`,
                name: `ActionsProps`,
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

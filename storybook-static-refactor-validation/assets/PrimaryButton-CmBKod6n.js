'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, l as n } from './iframe-CffCyD2k.js';
import { g as r } from './react-runtime-CRRwjgl8.js';
import { n as i, r as a } from './Button-iq_MS9wY.js';
import { n as o, t as s } from './buttonClassName-D2cPXW97.js';
var c, l;
function u() {
  return (u = e(() => {
    (a(),
      o(),
      t(),
      (c = r()),
      (l = ({ mode: e, className: t, disabled: r, ...a }) =>
        (0, c.jsx)(i, {
          ...a,
          ...n({ isDisabled: r }),
          className: s(e === `dark` ? `primary-dark` : `primary`, t),
        })));
    try {
      ((l.displayName = `PrimaryButton`),
        (l.__docgenInfo = {
          description: `PrimaryButton Component

The prominent call-to-action used for the main action on a page or dialog,
such as Submit, Continue, or Save. It preserves native button attributes and
React Aria keyboard behaviour while applying the NMI primary-button style.`,
          displayName: `PrimaryButton`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Buttons/PrimaryButton/index.tsx`,
          methods: [],
          props: {
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Buttons/PrimaryButton/index.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: `Additional CSS classes appended to the NMI primary-button styles.`,
              name: `className`,
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            mode: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Buttons/PrimaryButton/index.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: `Uses the standard treatment on light surfaces or the alternate treatment on dark surfaces.`,
              name: `mode`,
              required: !1,
              tags: {},
              type: {
                name: `enum`,
                raw: `"dark" | "light" | undefined`,
                value: [
                  { value: `undefined` },
                  { value: `"dark"` },
                  { value: `"light"` },
                ],
              },
            },
            size: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Buttons/PrimaryButton/index.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: `Optional sizing value forwarded to the rendered button.`,
              name: `size`,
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

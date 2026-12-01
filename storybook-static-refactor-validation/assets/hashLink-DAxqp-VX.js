'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, l as n } from './iframe-CffCyD2k.js';
import { g as r } from './react-runtime-CRRwjgl8.js';
var i, a, o;
function s() {
  return (s = e(() => {
    (t(),
      (i = r()),
      (a = (e, t, r) => {
        e.preventDefault();
        let i = document.querySelector(`[id="${t.replaceAll(`#`, ``)}"]`),
          a = i?.closest(`[class="accordion-collapse collapse"]`),
          o = i
            ?.closest(`[class*="accordion-item"]`)
            ?.querySelector(`[class="accordion-button collapsed"]`),
          s = 0;
        (a &&
          o &&
          (a.setAttribute(`class`, `accordion-collapse collapse show`),
          o.click(),
          (s = 300)),
          setTimeout(() => {
            (i?.scrollIntoView({ behavior: `smooth`, ...n({ block: r }) }),
              i?.focus());
          }, s));
      }),
      (o = (e) => {
        let { to: t, className: n, aria: r, children: o, scrollToBlock: s } = e;
        return (0, i.jsx)(`a`, {
          href: t,
          className: n,
          onClick: (e) => {
            a(e, t, s);
          },
          'aria-label': r,
          children: o,
        });
      }));
    try {
      ((o.displayName = `hashLink`),
        (o.__docgenInfo = {
          description: ``,
          displayName: `hashLink`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Utilities/hashLink.tsx`,
          methods: [],
          props: {
            to: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/hashLink.tsx`,
                  name: `HashLinkProps`,
                },
              ],
              description: ``,
              name: `to`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/hashLink.tsx`,
                name: `HashLinkProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/hashLink.tsx`,
                  name: `HashLinkProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/hashLink.tsx`,
                name: `HashLinkProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            aria: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/hashLink.tsx`,
                  name: `HashLinkProps`,
                },
              ],
              description: ``,
              name: `aria`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/hashLink.tsx`,
                name: `HashLinkProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            scrollToBlock: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/hashLink.tsx`,
                  name: `HashLinkProps`,
                },
              ],
              description: ``,
              name: `scrollToBlock`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/hashLink.tsx`,
                name: `HashLinkProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `enum`,
                raw: `"start" | "center" | undefined`,
                value: [
                  { value: `undefined` },
                  { value: `"start"` },
                  { value: `"center"` },
                ],
              },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { s as n, o as t };

'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, f as n, g as r } from './react-runtime-CRRwjgl8.js';
import { M as i, N as a } from './ui-CQTUr4_P.js';
var o, s;
function c() {
  return (c = e(() => {
    (a(),
      t(),
      (o = r()),
      (s = (e) => {
        let { link: t } = e,
          r = n();
        return (0, o.jsx)(`div`, {
          className: `d-grid gap-2 d-flex justify-content-end mt-4`,
          children: (0, o.jsxs)(i, {
            variant: `btn btn-tertiary`,
            onClick: () => {
              t && r(t);
            },
            'aria-label': `Edit this section`,
            children: [
              (0, o.jsx)(`i`, {
                className: `icon-edit me-1`,
                'aria-hidden': `true`,
              }),
              (0, o.jsx)(`span`, { children: `Edit` }),
            ],
          }),
        });
      }));
    try {
      ((s.displayName = `EditButton`),
        (s.__docgenInfo = {
          description: ``,
          displayName: `EditButton`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Buttons/EditButton/index.tsx`,
          methods: [],
          props: {
            link: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Buttons/EditButton/index.tsx`,
                  name: `EditButtonProps`,
                },
              ],
              description: ``,
              name: `link`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Buttons/EditButton/index.tsx`,
                name: `EditButtonProps`,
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
export { c as n, s as t };

'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, g as n, t as r } from './react-runtime-CRRwjgl8.js';
var i, a;
function o() {
  return (o = e(() => {
    (t(),
      (i = n()),
      (a = (e) => {
        let { containerClassName: t = ``, className: n = `` } = e;
        return (0, i.jsx)(`div`, {
          className: `d-grid d-md-block ${t}`,
          children: (0, i.jsxs)(r, {
            'data-testid': `back-button`,
            to: `/dashboard`,
            replace: !0,
            className: `btn btn-tertiary ${n}`,
            children: [
              (0, i.jsx)(`i`, {
                className: `icon-back me-1`,
                'aria-hidden': `true`,
              }),
              ` Back to dashboard`,
            ],
          }),
        });
      }));
    try {
      ((a.displayName = `BackToDashboardButton`),
        (a.__docgenInfo = {
          description: `Provides a button for returning to the dashboard.`,
          displayName: `BackToDashboardButton`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Buttons/BackToDashboardButton/index.tsx`,
          methods: [],
          props: {
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Buttons/BackToDashboardButton/index.tsx`,
                  name: `BackToDashboardButtonProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Buttons/BackToDashboardButton/index.tsx`,
                name: `BackToDashboardButtonProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Buttons/BackToDashboardButton/index.tsx`,
                  name: `BackToDashboardButtonProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Buttons/BackToDashboardButton/index.tsx`,
                name: `BackToDashboardButtonProps`,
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
export { o as n, a as t };

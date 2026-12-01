'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { a as n, i as r, n as i, r as a, t as o } from './Alert-BNX-2uw_.js';
import { n as s, t as c } from './orIfEmpty-h7FM9MxE.js';
import { n as l, t as u } from './types-Bt4vXtWh.js';
var d, f, p;
function m() {
  return (m = e(() => {
    (c(),
      l(),
      n(),
      (d = t()),
      (f = {
        [u.Success]: {
          component: a,
          id: `notif-success-message`,
          icon: `icon-tick`,
        },
        [u.Information]: {
          component: i,
          id: `notif-info-message`,
          icon: `icon-info`,
        },
        [u.Warning]: {
          component: r,
          id: `notif-warning-message`,
          icon: `icon-warning`,
        },
        [u.Error]: {
          component: o,
          id: `notif-error-message`,
          icon: `icon-warning`,
        },
      }),
      (p = (e) => {
        let {
            id: t,
            message: n,
            severity: r,
            canClose: i,
            onClose: a,
            role: o = r === u.Information ? `status` : `alert`,
            ariaLive: c = r === u.Information ||
            r === u.Success ||
            r === u.Warning
              ? `polite`
              : `assertive`,
          } = e,
          { component: l, id: p, icon: m } = f[r ?? u.Error];
        return (0, d.jsxs)(l, {
          id: s(t, p),
          role: o,
          ariaLive: c,
          canClose: i,
          onClose: a,
          children: [
            (0, d.jsx)(`div`, {
              className: `d-flex justify-content-center justify-content-md-start mb-3 mb-md-0`,
              children: (0, d.jsx)(`div`, {
                className: `bgCircle mb-3 mb-sm-0 me-3`,
                children: (0, d.jsx)(`i`, {
                  className: m,
                  'aria-hidden': `true`,
                }),
              }),
            }),
            (0, d.jsx)(`div`, { children: n }),
          ],
        });
      }));
    try {
      ((p.displayName = `NotificationMessage`),
        (p.__docgenInfo = {
          description: `NotificationMessage Component

A reusable notification message component that displays messages with different severity levels (success, information, warning, error).
This component handles the rendering of appropriate alert variants based on the severity prop and manages ARIA live announcements for accessibility.`,
          displayName: `NotificationMessage`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Alert/NotificationMessage.tsx`,
          methods: [],
          props: {
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `NotificationMessageProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `NotificationMessageProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            message: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `NotificationMessageProps`,
                },
              ],
              description: ``,
              name: `message`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `NotificationMessageProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            severity: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `NotificationMessageProps`,
                },
              ],
              description: ``,
              name: `severity`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `NotificationMessageProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `enum`,
                raw: `NotificationSeverity | undefined`,
                value: [
                  { value: `undefined` },
                  {
                    value: `"Success"`,
                    description: ``,
                    fullComment: ``,
                    tags: {},
                  },
                  {
                    value: `"Information"`,
                    description: ``,
                    fullComment: ``,
                    tags: {},
                  },
                  {
                    value: `"Warning"`,
                    description: ``,
                    fullComment: ``,
                    tags: {},
                  },
                  {
                    value: `"Error"`,
                    description: ``,
                    fullComment: ``,
                    tags: {},
                  },
                ],
              },
            },
            canClose: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `NotificationMessageProps`,
                },
              ],
              description: ``,
              name: `canClose`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `NotificationMessageProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            onClose: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `NotificationMessageProps`,
                },
              ],
              description: ``,
              name: `onClose`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `NotificationMessageProps`,
              },
              required: !1,
              tags: {},
              type: { name: `(() => void) | undefined` },
            },
            role: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `NotificationMessageProps`,
                },
              ],
              description: ``,
              name: `role`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `NotificationMessageProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            ariaLive: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `NotificationMessageProps`,
                },
              ],
              description: ``,
              name: `ariaLive`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `NotificationMessageProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `enum`,
                raw: `"off" | "assertive" | "polite" | undefined`,
                value: [
                  { value: `undefined` },
                  { value: `"off"` },
                  { value: `"assertive"` },
                  { value: `"polite"` },
                ],
              },
            },
          },
          tags: {
            param: `props`,
            returns: `Rendered notification message element`,
          },
        }));
    } catch {}
  }))();
}
export { m as n, p as t };

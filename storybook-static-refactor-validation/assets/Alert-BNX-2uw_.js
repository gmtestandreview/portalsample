'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, l as n } from './iframe-CffCyD2k.js';
import { g as r, y as i } from './react-runtime-CRRwjgl8.js';
import { I as a, L as o } from './ui-CQTUr4_P.js';
var s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (o(),
      (s = i()),
      t(),
      (c = r()),
      (l = (e) => {
        let {
            id: t,
            testId: r,
            children: i,
            canClose: o,
            onClose: l,
            className: u = ``,
            variant: d,
            role: f,
            ariaLive: p,
          } = e,
          [m, h] = (0, s.useState)(null),
          g = m === null || m.content !== i,
          _ = () => {
            (l && l(), h({ content: i }));
          };
        return (0, c.jsx)(a, {
          ...n({
            id: t,
            'data-testid': r,
            role: f,
            dismissible: o,
            variant: d,
          }),
          className: `d-flex ${u}`,
          onClose: _,
          show: g,
          'aria-live': p ?? `polite`,
          tabIndex: -1,
          children: i,
        });
      }),
      (u = (e) =>
        (0, c.jsx)(l, {
          variant: `success`,
          role: `alert`,
          ariaLive: `polite`,
          ...e,
        })),
      (d = (e) =>
        (0, c.jsx)(l, {
          variant: `info`,
          role: `status`,
          ariaLive: `polite`,
          ...e,
        })),
      (f = (e) =>
        (0, c.jsx)(l, {
          variant: `warning`,
          role: `alert`,
          ariaLive: `polite`,
          ...e,
        })),
      (p = (e) =>
        (0, c.jsx)(l, {
          variant: `danger`,
          role: `alert`,
          ariaLive: `assertive`,
          ...e,
        })));
    try {
      ((u.displayName = `AlertSuccess`),
        (u.__docgenInfo = {
          description: `AlertSuccess Component

Displays a success message with green styling and polite ARIA live announcement.
Use for confirming successful operations (form submission, save completed, etc.).`,
          displayName: `AlertSuccess`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Alert/index.tsx`,
          methods: [],
          props: {
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            role: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `role`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            canClose: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `canClose`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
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
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `onClose`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
              },
              required: !1,
              tags: {},
              type: { name: `(() => void) | undefined` },
            },
            ariaLive: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `ariaLive`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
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
            testId: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `testId`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
          },
          tags: {
            param: `props - Component props
props.children - Alert message content
props.id - Unique identifier for the alert
props.testId - Data-testid for testing
props.canClose - Show close button (default: false)
props.onClose - Callback when alert is dismissed
props.className - Additional CSS classes`,
            example: `<AlertSuccess>
  Form submitted successfully!
</AlertSuccess>`,
            returns: `Green success alert`,
          },
        }));
    } catch {}
    try {
      ((d.displayName = `AlertInfo`),
        (d.__docgenInfo = {
          description: `AlertInfo Component

Displays informational messages with blue styling and polite ARIA live announcement.
Use for general information that doesn't require immediate action.`,
          displayName: `AlertInfo`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Alert/index.tsx`,
          methods: [],
          props: {
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            role: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `role`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            canClose: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `canClose`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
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
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `onClose`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
              },
              required: !1,
              tags: {},
              type: { name: `(() => void) | undefined` },
            },
            ariaLive: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `ariaLive`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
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
            testId: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `testId`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
          },
          tags: {
            param: `props - Component props
props.children - Alert message content
props.id - Unique identifier for the alert
props.testId - Data-testid for testing
props.canClose - Show close button (default: false)
props.onClose - Callback when alert is dismissed
props.className - Additional CSS classes`,
            example: `<AlertInfo>
  Your profile will be updated within 24 hours.
</AlertInfo>`,
            returns: `Blue information alert`,
          },
        }));
    } catch {}
    try {
      ((f.displayName = `AlertWarning`),
        (f.__docgenInfo = {
          description: `AlertWarning Component

Displays warning messages with yellow styling and polite ARIA live announcement.
Use for cautionary information that requires user attention (unsaved changes, deprecated features, etc.).`,
          displayName: `AlertWarning`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Alert/index.tsx`,
          methods: [],
          props: {
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            role: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `role`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            canClose: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `canClose`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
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
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `onClose`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
              },
              required: !1,
              tags: {},
              type: { name: `(() => void) | undefined` },
            },
            ariaLive: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `ariaLive`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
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
            testId: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `testId`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
          },
          tags: {
            param: `props - Component props
props.children - Alert message content
props.id - Unique identifier for the alert
props.testId - Data-testid for testing
props.canClose - Show close button (default: false)
props.onClose - Callback when alert is dismissed
props.className - Additional CSS classes`,
            example: `<AlertWarning canClose onClose={handleDismiss}>
  You have unsaved changes. Please save before leaving.
</AlertWarning>`,
            returns: `Yellow warning alert`,
          },
        }));
    } catch {}
    try {
      ((p.displayName = `AlertError`),
        (p.__docgenInfo = {
          description: `AlertError Component

Displays error messages with red styling and assertive ARIA live announcement.
Use for critical errors that require immediate user action (validation failures, failed operations, etc.).
Assertive announcement ensures screen readers interrupt current speech.`,
          displayName: `AlertError`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Alert/index.tsx`,
          methods: [],
          props: {
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            role: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `role`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            canClose: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `canClose`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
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
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `onClose`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
              },
              required: !1,
              tags: {},
              type: { name: `(() => void) | undefined` },
            },
            ariaLive: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `ariaLive`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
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
            testId: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                  name: `BaseAlertProps`,
                },
              ],
              description: ``,
              name: `testId`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Alert/types.ts`,
                name: `BaseAlertProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
          },
          tags: {
            param: `props - Component props
props.children - Alert message content
props.id - Unique identifier for the alert
props.testId - Data-testid for testing
props.canClose - Show close button (default: false)
props.onClose - Callback when alert is dismissed
props.className - Additional CSS classes`,
            example: `<AlertError role="alert">
  Failed to save form. Please check your connection and try again.
</AlertError>`,
            returns: `Red error alert with assertive announcement`,
          },
        }));
    } catch {}
  }))();
}
export { m as a, f as i, d as n, u as r, p as t };

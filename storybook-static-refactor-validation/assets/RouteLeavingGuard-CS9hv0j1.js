'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, g as n, l as r } from './react-runtime-CRRwjgl8.js';
import { M as i, N as a, g as o, h as s } from './ui-CQTUr4_P.js';
import { n as c, t as l } from './PrimaryButton-CmBKod6n.js';
var u, d;
function f() {
  return (f = e(() => {
    (o(),
      a(),
      t(),
      c(),
      (u = n()),
      (d = ({
        when: e,
        title: t = `Unsaved changes`,
        body: n = `You have made changes to this form. You can discard your changes, or cancel to stay on the page.`,
        cancelBtn: a = `Cancel`,
        confirmBtn: o = `Discard changes`,
        onProceed: c,
      }) => {
        let d = r(
            ({ currentLocation: t, nextLocation: n }) =>
              !!e && t.pathname !== n.pathname,
          ),
          f = () => {
            d.state === `blocked` && d.reset();
          };
        return (0, u.jsxs)(s, {
          show: d.state === `blocked`,
          'aria-labelledby': `modal-unsaved`,
          tabIndex: -1,
          onHide: f,
          backdrop: `static`,
          keyboard: !1,
          'data-testid': `prompt-save-modal`,
          children: [
            (0, u.jsx)(s.Header, {
              closeButton: !0,
              children: (0, u.jsx)(s.Title, {
                id: `modal-unsaved`,
                as: `h3`,
                children: t,
              }),
            }),
            (0, u.jsx)(s.Body, { children: n }),
            (0, u.jsx)(s.Footer, {
              children: (0, u.jsxs)(`div`, {
                className: `mt-5 d-grid w-100 gap-3 d-md-flex justify-content-md-between`,
                children: [
                  (0, u.jsxs)(i, {
                    'data-testid': `prompt-cancel-button`,
                    onClick: f,
                    variant: `tertiary`,
                    className: `me-md-auto order-2 order-md-0`,
                    children: [
                      (0, u.jsx)(`i`, {
                        className: `icon-close me-1`,
                        'aria-hidden': `true`,
                      }),
                      a,
                    ],
                  }),
                  (0, u.jsx)(l, {
                    'data-testid': `prompt-leave-button`,
                    onClick: () => {
                      d.state === `blocked` && (c?.(), d.proceed());
                    },
                    className: `ms-md-auto`,
                    children: o,
                  }),
                ],
              }),
            }),
          ],
        });
      }));
    try {
      ((d.displayName = `RouteLeavingGuard`),
        (d.__docgenInfo = {
          description: `Prompts users to confirm before leaving a route with unsaved changes.`,
          displayName: `RouteLeavingGuard`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/RouteLeavingGuard/index.tsx`,
          methods: [],
          props: {
            when: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/RouteLeavingGuard/types.ts`,
                  name: `RouteLeavingGuardProps`,
                },
              ],
              description: ``,
              name: `when`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/RouteLeavingGuard/types.ts`,
                name: `RouteLeavingGuardProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            title: {
              defaultValue: { value: `Unsaved changes` },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/RouteLeavingGuard/types.ts`,
                  name: `RouteLeavingGuardProps`,
                },
              ],
              description: ``,
              name: `title`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/RouteLeavingGuard/types.ts`,
                name: `RouteLeavingGuardProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            body: {
              defaultValue: {
                value: `You have made changes to this form. You can discard your changes, or cancel to stay on the page.`,
              },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/RouteLeavingGuard/types.ts`,
                  name: `RouteLeavingGuardProps`,
                },
              ],
              description: ``,
              name: `body`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/RouteLeavingGuard/types.ts`,
                name: `RouteLeavingGuardProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            cancelBtn: {
              defaultValue: { value: `Cancel` },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/RouteLeavingGuard/types.ts`,
                  name: `RouteLeavingGuardProps`,
                },
              ],
              description: ``,
              name: `cancelBtn`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/RouteLeavingGuard/types.ts`,
                name: `RouteLeavingGuardProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            confirmBtn: {
              defaultValue: { value: `Discard changes` },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/RouteLeavingGuard/types.ts`,
                  name: `RouteLeavingGuardProps`,
                },
              ],
              description: ``,
              name: `confirmBtn`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/RouteLeavingGuard/types.ts`,
                name: `RouteLeavingGuardProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            onProceed: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/RouteLeavingGuard/types.ts`,
                  name: `RouteLeavingGuardProps`,
                },
              ],
              description: `Runs just before a confirmed navigation proceeds, e.g. to clear form errors.`,
              name: `onProceed`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/RouteLeavingGuard/types.ts`,
                name: `RouteLeavingGuardProps`,
              },
              required: !1,
              tags: {},
              type: { name: `(() => void) | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { f as n, d as t };

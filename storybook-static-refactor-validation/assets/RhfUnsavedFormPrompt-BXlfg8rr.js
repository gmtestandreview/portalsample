'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { C as t, b as n, w as r } from './iframe-CffCyD2k.js';
import { g as i } from './react-runtime-CRRwjgl8.js';
import { n as a, t as o } from './RouteLeavingGuard-CS9hv0j1.js';
var s, c;
function l() {
  return (l = e(() => {
    (a(),
      (s = i()),
      (c = ({
        path: e,
        isDirty: t,
        isSubmitting: n = !1,
        isValid: r,
        submitCount: i,
        onProceed: a,
      }) => {
        let c = !n && t && (i === 0 || !r),
          l = !n && !t && !r && i > 0,
          u = a === void 0 ? {} : { onProceed: a };
        return e === `/create-account/` || e === `/create-contact/`
          ? (0, s.jsx)(o, {
              when: c,
              title: `Are you sure you want to log out?`,
              body: `Any changes made will not be saved if you log out. You can log out, or cancel to stay on the page.`,
              confirmBtn: `Yes, logout`,
              ...u,
            })
          : (0, s.jsx)(o, { when: c || l, ...u });
      }));
    try {
      ((c.displayName = `UnsavedChangesPrompt`),
        (c.__docgenInfo = {
          description:
            'The unsaved-changes rule, free of any form library. A shell adapter supplies\nits own `isDirty`, `isValid` and `submitCount`.',
          displayName: `UnsavedChangesPrompt`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/forms/UnsavedFormPrompt/UnsavedChangesPrompt.tsx`,
          methods: [],
          props: {
            path: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/UnsavedFormPrompt/UnsavedChangesPrompt.tsx`,
                  name: `UnsavedChangesPromptProps`,
                },
              ],
              description: ``,
              name: `path`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/UnsavedFormPrompt/UnsavedChangesPrompt.tsx`,
                name: `UnsavedChangesPromptProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            isDirty: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/UnsavedFormPrompt/UnsavedChangesPrompt.tsx`,
                  name: `UnsavedChangesPromptProps`,
                },
              ],
              description: ``,
              name: `isDirty`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/UnsavedFormPrompt/UnsavedChangesPrompt.tsx`,
                name: `UnsavedChangesPromptProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            isSubmitting: {
              defaultValue: { value: `false` },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/UnsavedFormPrompt/UnsavedChangesPrompt.tsx`,
                  name: `UnsavedChangesPromptProps`,
                },
              ],
              description: `Allows the active submit handler to navigate before the count settles.`,
              name: `isSubmitting`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/UnsavedFormPrompt/UnsavedChangesPrompt.tsx`,
                name: `UnsavedChangesPromptProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            isValid: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/UnsavedFormPrompt/UnsavedChangesPrompt.tsx`,
                  name: `UnsavedChangesPromptProps`,
                },
              ],
              description: `True when the form currently has no validation errors.`,
              name: `isValid`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/UnsavedFormPrompt/UnsavedChangesPrompt.tsx`,
                name: `UnsavedChangesPromptProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            submitCount: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/UnsavedFormPrompt/UnsavedChangesPrompt.tsx`,
                  name: `UnsavedChangesPromptProps`,
                },
              ],
              description: ``,
              name: `submitCount`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/UnsavedFormPrompt/UnsavedChangesPrompt.tsx`,
                name: `UnsavedChangesPromptProps`,
              },
              required: !0,
              tags: {},
              type: { name: `number` },
            },
            onProceed: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/UnsavedFormPrompt/UnsavedChangesPrompt.tsx`,
                  name: `UnsavedChangesPromptProps`,
                },
              ],
              description: `Runs when the user confirms leaving, e.g. to clear form errors.`,
              name: `onProceed`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/UnsavedFormPrompt/UnsavedChangesPrompt.tsx`,
                name: `UnsavedChangesPromptProps`,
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
var u, d;
function f() {
  return (f = e(() => {
    (n(),
      l(),
      (u = i()),
      (d = ({ path: e }) => {
        let { clearErrors: n } = t(),
          { isDirty: i, isSubmitting: a, isValid: o, submitCount: s } = r();
        return (0, u.jsx)(c, {
          path: e,
          isDirty: i,
          isSubmitting: a,
          isValid: o,
          submitCount: s,
          onProceed: () => {
            n();
          },
        });
      }));
    try {
      ((d.displayName = `RhfUnsavedFormPrompt`),
        (d.__docgenInfo = {
          description: `RHF adapter for the unsaved-changes prompt.

\`isValid\` is computed by the resolver over the whole form, not read from the
errors object, so \`clearErrors()\` on confirm does not change
it. That is safe: confirming proceeds with the navigation, and a reload of the
step resets the form (and its submit count).`,
          displayName: `RhfUnsavedFormPrompt`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/forms/UnsavedFormPrompt/RhfUnsavedFormPrompt.tsx`,
          methods: [],
          props: {
            path: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/UnsavedFormPrompt/RhfUnsavedFormPrompt.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `path`,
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
export { f as n, d as t };

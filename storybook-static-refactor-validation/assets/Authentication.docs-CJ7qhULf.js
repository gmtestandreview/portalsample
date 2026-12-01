'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { b as n, m as r } from './blocks-L7k6zN4Q.js';
import { i, r as a } from './react-B9xLkbvg.js';
function o(e) {
  let t = {
    code: `code`,
    h1: `h1`,
    h2: `h2`,
    li: `li`,
    ol: `ol`,
    p: `p`,
    strong: `strong`,
    table: `table`,
    tbody: `tbody`,
    td: `td`,
    th: `th`,
    thead: `thead`,
    tr: `tr`,
    ul: `ul`,
    ...i(),
    ...e.components,
  };
  return (0, c.jsxs)(c.Fragment, {
    children: [
      (0, c.jsx)(r, { title: `Migration/Authentication` }),
      `
`,
      (0, c.jsx)(t.h1, { id: `authentication`, children: `Authentication` }),
      `
`,
      (0, c.jsx)(t.p, {
        children: (0, c.jsxs)(t.strong, {
          children: [
            `MSAL, account context, and route-guard structure under
`,
            (0, c.jsx)(t.code, { children: `ClientApp/src/authentication` }),
            `.`,
          ],
        }),
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `authentication-files`,
        children: `Authentication Files`,
      }),
      `
`,
      (0, c.jsxs)(t.table, {
        children: [
          (0, c.jsx)(t.thead, {
            children: (0, c.jsxs)(t.tr, {
              children: [
                (0, c.jsx)(t.th, { children: `File` }),
                (0, c.jsx)(t.th, { children: `Responsibility` }),
              ],
            }),
          }),
          (0, c.jsxs)(t.tbody, {
            children: [
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `authConfig.ts` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `MSAL configuration, scopes, and token request setup`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `redirectBridge.ts`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Dedicated MSAL v5 redirect response bridge entry`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `silentRequest.ts`,
                    }),
                  }),
                  (0, c.jsxs)(t.td, {
                    children: [
                      `Builds the silent token request for an account, omitting `,
                      (0, c.jsx)(t.code, { children: `account` }),
                      ` when none is signed in`,
                    ],
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `authenticatedClient.ts`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Builds an API client and authenticates it with a silent token for the first account`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `accountContext.tsx`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Account state and dispatch contracts`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `accountContexts.ts`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Runtime React contexts for account state and dispatch`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `accountContextHelpers.ts`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Helpers for merging complete account contexts`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `AccountProvider.tsx`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Provider that loads and mutates authenticated user state`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `AuthenticatedElement.tsx`,
                    }),
                  }),
                  (0, c.jsxs)(t.td, {
                    children: [
                      `Route guard wrapping `,
                      (0, c.jsx)(t.code, { children: `PreConditions` }),
                      `, MSAL auth template, and `,
                      (0, c.jsx)(t.code, { children: `ErrorBoundary` }),
                    ],
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `hooks.tsx` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Required accessors for account state and dispatch`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `types.ts` }),
                  }),
                  (0, c.jsx)(t.td, { children: `Shared auth prop typing` }),
                ],
              }),
            ],
          }),
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, { id: `runtime-stack`, children: `Runtime Stack` }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `The application bootstrap composes authentication in this order:`,
      }),
      `
`,
      (0, c.jsxs)(t.ol, {
        children: [
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, {
              children: `createStandardPublicClientApplication(configuration)`,
            }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, {
              children: `TrustedTypes.createTrustedTypePolicy()`,
            }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `MsalProvider` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `AccountProvider` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `StrictMode` }),
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              (0, c.jsx)(t.code, { children: `HydratedRouter` }),
              ` (React Router framework mode owns the router instance)`,
            ],
          }),
          `
`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, { id: `guard-rules`, children: `Guard Rules` }),
      `
`,
      (0, c.jsxs)(t.ul, {
        children: [
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `Protected routes should use `,
              (0, c.jsx)(t.code, { children: `AuthenticatedElement` }),
              `.`,
            ],
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `Multi-step form routes suppress the main chrome with
`,
              (0, c.jsx)(t.code, {
                children: `displayHeaderAndFooter={false}`,
              }),
              `.`,
            ],
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              (0, c.jsx)(t.code, { children: `AuthenticatedElement` }),
              ` wraps `,
              (0, c.jsx)(t.code, { children: `PreConditions` }),
              `, so auth and terms/completion
gates are coupled in the current architecture.`,
            ],
          }),
          `
`,
        ],
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `MSAL v5 uses `,
          (0, c.jsx)(t.code, { children: `redirect.html` }),
          ` as a dedicated redirect bridge. It loads only the
`,
          (0, c.jsx)(t.code, {
            children: `@azure/msal-browser/redirect-bridge`,
          }),
          ` bundle and is intentionally outside the
React provider tree.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, { id: `migration-notes`, children: `Migration Notes` }),
      `
`,
      (0, c.jsxs)(t.ul, {
        children: [
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              (0, c.jsx)(t.code, { children: `hooks.tsx` }),
              ` is the only supported entry point into account context state.`,
            ],
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              (0, c.jsx)(t.code, { children: `AccountProvider` }),
              ` mixes auth state, organisation targeting, completion flags,
and user profile concerns; this is a likely seam for future decomposition.`,
            ],
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Redirect-based login is documented rather than fully simulated because
Storybook is best used here as a structural contract reference, not an
identity provider.`,
          }),
          `
`,
        ],
      }),
    ],
  });
}
function s(e = {}) {
  let { wrapper: t } = { ...i(), ...e.components };
  return t ? (0, c.jsx)(t, { ...e, children: (0, c.jsx)(o, { ...e }) }) : o(e);
}
var c;
function l() {
  return (l = e(() => {
    ((c = t()), a(), n());
  }))();
}
l();
export { s as default };

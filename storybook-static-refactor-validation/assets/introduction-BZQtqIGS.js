'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { b as n, m as r } from './blocks-L7k6zN4Q.js';
import { i, r as a } from './react-B9xLkbvg.js';
function o(e) {
  let t = {
    a: `a`,
    code: `code`,
    h1: `h1`,
    h2: `h2`,
    h3: `h3`,
    li: `li`,
    ol: `ol`,
    p: `p`,
    pre: `pre`,
    strong: `strong`,
    ul: `ul`,
    ...i(),
    ...e.components,
  };
  return (0, c.jsxs)(c.Fragment, {
    children: [
      (0, c.jsx)(r, { title: `Documentation/Getting Started` }),
      `
`,
      (0, c.jsx)(t.h1, {
        id: `nmi-portal-storybook`,
        children: `NMI Portal Storybook`,
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: (0, c.jsx)(t.strong, {
          children: `Component and route documentation for the NMI customer portal`,
        }),
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `Welcome to Storybook for the NMI Services Portal. This workspace documents
reusable components and route-level stories used by the React frontend in
`,
          (0, c.jsx)(t.code, { children: `ClientApp/src/**` }),
          `.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `what-this-storybook-covers`,
        children: `What This Storybook Covers`,
      }),
      `
`,
      (0, c.jsxs)(t.ul, {
        children: [
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `Reusable UI components under `,
              (0, c.jsx)(t.code, { children: `ClientApp/src/components/**` }),
            ],
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `Route stories under `,
              (0, c.jsx)(t.code, { children: `ClientApp/src/routes/**` }),
            ],
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `Migration readiness docs under `,
              (0, c.jsx)(t.code, { children: `Migration/**` }),
            ],
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Story-level accessibility and behavior examples`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, { id: `audience-paths`, children: `Audience paths` }),
      `
`,
      (0, c.jsx)(t.h3, { id: `for-developers`, children: `For developers` }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `Start with
`,
          (0, c.jsx)(t.a, {
            href: `/docs/documentation-component-documentation-guide--documentation`,
            children: `Component Documentation Guide`,
          }),
          `,
then open the component you plan to change and compare the generated Controls,
ArgTypes, story source, and interaction tests. Use
`,
          (0, c.jsx)(t.a, {
            href: `/docs/migration-coverage-matrix--documentation`,
            children: `Migration/Coverage Matrix`,
          }),
          ` when
you need to confirm whether a route or component family already has Storybook
coverage.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h3, {
        id: `for-design-and-cx`,
        children: `For design and CX`,
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `Start with `,
          (0, c.jsx)(t.a, {
            href: `/docs/documentation-style-guide--documentation`,
            children: `Style Guide`,
          }),
          `, then
review the relevant component states in the sidebar. Use component MDX pages for
design rationale, content guidance, accessibility expectations, responsive
behaviour, and links to related components. Treat SCSS tokens and generated
story output as source-backed evidence.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h3, {
        id: `for-business-and-showcases`,
        children: `For business and showcases`,
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `Start with route stories under `,
          (0, c.jsx)(t.code, { children: `Routes/**` }),
          ` and the feature-level documentation
listed in `,
          (0, c.jsx)(t.a, {
            href: `/docs/migration-overview--documentation`,
            children: `Migration/Overview`,
          }),
          `. Use
stories to confirm actors, outcomes, business rules, acceptance criteria, happy
paths, edge states, and presenter-safe demo sequences before a stakeholder
review.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `clean-machine-first-story-in-15-minutes`,
        children: `Clean-machine first story in 15 minutes`,
      }),
      `
`,
      (0, c.jsxs)(t.ol, {
        children: [
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `Install Node.js `,
              (0, c.jsx)(t.code, { children: `>=24.21.0` }),
              ` and npm `,
              (0, c.jsx)(t.code, { children: `11.17.0` }),
              `.`,
            ],
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `Run `,
              (0, c.jsx)(t.code, { children: `npm ci` }),
              ` from the repository root.`,
            ],
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `Run `,
              (0, c.jsx)(t.code, { children: `npm run storybook` }),
              `.`,
            ],
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `Open `,
              (0, c.jsx)(t.code, { children: `http://localhost:6006` }),
              `.`,
            ],
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `In the sidebar, open
`,
              (0, c.jsx)(t.a, {
                href: `/docs/components-buttons-primarybutton--documentation`,
                children: `PrimaryButton`,
              }),
              `.`,
            ],
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Confirm the Default, Dark Mode, and Disabled stories render.`,
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `Run `,
              (0, c.jsx)(t.code, { children: `npm run test:storybook` }),
              ` for executable story checks.`,
            ],
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `Run `,
              (0, c.jsx)(t.code, { children: `npm run storybook:verify:docs` }),
              ` before sharing documentation.`,
            ],
          }),
          `
`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, { id: `run-storybook`, children: `Run Storybook` }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-bash`,
          children: `npm run storybook
`,
        }),
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `documentation-mode`,
        children: `Documentation mode`,
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Preview the documentation-focused Storybook:`,
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-bash`,
          children: `npm run storybook:docs
`,
        }),
      }),
      `
`,
      (0, c.jsx)(t.p, { children: `Build publishable documentation:` }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-bash`,
          children: `npm run storybook:build:docs
`,
        }),
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `The static documentation build is emitted to `,
          (0, c.jsx)(t.code, { children: `storybook-static/` }),
          `.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `storybook-bdd-workflow`,
        children: `Storybook BDD Workflow`,
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Run the Storybook-specific generator and Playwright configuration together:`,
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-bash`,
          children: `npm run test:e2e:storybook
`,
        }),
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Run Storybook interaction tests without embedding a transient result count in
the documentation:`,
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-bash`,
          children: `npm run test:storybook
`,
        }),
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `CI validates the generated documentation with `,
          (0, c.jsx)(t.code, { children: `npm run storybook:build:docs` }),
          ` and
`,
          (0, c.jsx)(t.code, { children: `npm run storybook:verify:docs` }),
          `.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `chromatic-review-workflow`,
        children: `Chromatic review workflow`,
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `The repository publishes Storybook through `,
          (0, c.jsx)(t.code, { children: `.github/workflows/chromatic.yml` }),
          ` on
push. The workflow installs with Node `,
          (0, c.jsx)(t.code, { children: `24.20.0` }),
          `, runs Chromatic's pinned GitHub
Action, reads `,
          (0, c.jsx)(t.code, { children: `CHROMATIC_PROJECT_TOKEN` }),
          ` from repository secrets, and exits once
the upload is accepted so GitHub receives the linked result asynchronously.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.p, { children: `For pull-request or stakeholder review:` }),
      `
`,
      (0, c.jsxs)(t.ol, {
        children: [
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `Push the branch and wait for the Chromatic `,
              (0, c.jsx)(t.code, { children: `Publish Storybook` }),
              ` check.`,
            ],
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Open the Chromatic build or visual-review URL from the GitHub check details.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Share direct Storybook docs or story URLs for the relevant component, route,
or feature rather than asking reviewers to browse the full catalogue.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `For showcase presenters, prepare a short ordered URL list covering the happy
path, the highest-risk edge state, the main error state, and the final
stakeholder outcome.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Record unresolved design, business-rule, or content questions in the owning
issue before approving the review.`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `contributing-guidelines`,
        children: `Contributing Guidelines`,
      }),
      `
`,
      (0, c.jsx)(t.p, { children: `When adding or updating stories:` }),
      `
`,
      (0, c.jsxs)(t.ol, {
        children: [
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `Add or update `,
              (0, c.jsx)(t.code, { children: `.stories.tsx` }),
              ` content.`,
            ],
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Keep story IDs stable when possible to avoid BDD drift.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Use the shared Storybook providers and avoid adding nested routers.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Add or update BDD feature coverage where behavior is user-facing.`,
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `Run `,
              (0, c.jsx)(t.code, { children: `npm run test:e2e:storybook` }),
              `.`,
            ],
          }),
          `
`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, { id: `related-docs`, children: `Related Docs` }),
      `
`,
      (0, c.jsxs)(t.ul, {
        children: [
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.a, {
              href: `/docs/documentation-component-documentation-guide--documentation`,
              children: `Component Documentation Guide`,
            }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.a, {
              href: `/docs/documentation-style-guide--documentation`,
              children: `Style Guide`,
            }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.a, {
              href: `/docs/migration-overview--documentation`,
              children: `Migration Readiness`,
            }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.a, {
              href: `/docs/migration-coverage-matrix--documentation`,
              children: `Coverage Matrix`,
            }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.a, {
              href: `/docs/migration-validation--documentation`,
              children: `Testing and Validation`,
            }),
          }),
          `
`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Use the sidebar to browse component stories, route stories, and migration docs.
Keep this documentation aligned with real story behavior and the Storybook BDD
suite.`,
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

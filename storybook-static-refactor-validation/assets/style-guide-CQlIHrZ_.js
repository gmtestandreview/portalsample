'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import {
  a as n,
  b as r,
  f as i,
  g as a,
  i as o,
  m as s,
  p as c,
  y as l,
} from './blocks-L7k6zN4Q.js';
import { i as u, r as d } from './react-B9xLkbvg.js';
import { n as f, t as p } from './Alert.stories-CMn_S19w.js';
function m(e) {
  let t = {
    blockquote: `blockquote`,
    code: `code`,
    h1: `h1`,
    h2: `h2`,
    h3: `h3`,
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
    ...u(),
    ...e.components,
  };
  return (0, g.jsxs)(g.Fragment, {
    children: [
      (0, g.jsx)(s, { title: `Documentation/Style Guide` }),
      `
`,
      (0, g.jsx)(t.h1, { id: `style-guide`, children: `Style Guide` }),
      `
`,
      (0, g.jsx)(t.p, {
        children: (0, g.jsx)(t.strong, {
          children: `NMI Portal visual language, content style, and UI usage patterns`,
        }),
      }),
      `
`,
      (0, g.jsx)(t.p, {
        children: `This style guide defines the baseline visual and content standards for the NMI
customer portal. It is intended to keep components consistent, accessible, and
predictable across all user flows.`,
      }),
      `
`,
      (0, g.jsx)(t.h2, {
        id: `design-principles`,
        children: `Design Principles`,
      }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Clarity first` }),
              `: users should understand what to do in under 5 seconds.`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Consistency over novelty` }),
              `: reuse established patterns before inventing new
ones.`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Accessibility by default` }),
              `: every UI decision must support keyboard and
assistive technology use.`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Government-grade trust` }),
              `: plain language, transparent feedback, and stable
interactions.`,
            ],
          }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h2, { id: `typography`, children: `Typography` }),
      `
`,
      (0, g.jsx)(t.p, {
        children: `Use these families and scales to maintain consistent hierarchy and readability.`,
      }),
      `
`,
      (0, g.jsx)(l, {
        fontFamily: `'Public Sans', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`,
        fontSizes: [`14px`, `16px`, `19px`, `21px`, `32px`, `44px`],
        fontWeight: 400,
        sampleText: `National Measurement Institute - trusted measurement services`,
      }),
      `
`,
      (0, g.jsx)(t.h3, { id: `type-scale`, children: `Type Scale` }),
      `
`,
      (0, g.jsxs)(t.p, {
        children: [
          `Mirrors the heading tokens in `,
          (0, g.jsx)(t.code, {
            children: `ClientApp/src/styles/_variables.scss`,
          }),
          ` (desktop
sizes; mobile down-scales `,
          (0, g.jsx)(t.code, { children: `h1` }),
          `/`,
          (0, g.jsx)(t.code, { children: `h2` }),
          ` via `,
          (0, g.jsx)(t.code, { children: `math.div` }),
          `).`,
        ],
      }),
      `
`,
      (0, g.jsxs)(t.table, {
        children: [
          (0, g.jsx)(t.thead, {
            children: (0, g.jsxs)(t.tr, {
              children: [
                (0, g.jsx)(t.th, { children: `Token` }),
                (0, g.jsx)(t.th, { children: `Size` }),
                (0, g.jsx)(t.th, { children: `Weight` }),
              ],
            }),
          }),
          (0, g.jsxs)(t.tbody, {
            children: [
              (0, g.jsxs)(t.tr, {
                children: [
                  (0, g.jsx)(t.td, {
                    children: (0, g.jsx)(t.code, { children: `$h1-font-size` }),
                  }),
                  (0, g.jsx)(t.td, { children: `2.75rem / 44px` }),
                  (0, g.jsx)(t.td, { children: `700` }),
                ],
              }),
              (0, g.jsxs)(t.tr, {
                children: [
                  (0, g.jsx)(t.td, {
                    children: (0, g.jsx)(t.code, { children: `$h2-font-size` }),
                  }),
                  (0, g.jsx)(t.td, { children: `2rem / 32px` }),
                  (0, g.jsx)(t.td, { children: `700` }),
                ],
              }),
              (0, g.jsxs)(t.tr, {
                children: [
                  (0, g.jsx)(t.td, {
                    children: (0, g.jsx)(t.code, { children: `$h3-font-size` }),
                  }),
                  (0, g.jsx)(t.td, { children: `1.3125rem / 21px` }),
                  (0, g.jsx)(t.td, { children: `700` }),
                ],
              }),
              (0, g.jsxs)(t.tr, {
                children: [
                  (0, g.jsx)(t.td, {
                    children: (0, g.jsx)(t.code, { children: `$h4-font-size` }),
                  }),
                  (0, g.jsx)(t.td, { children: `1.1875rem / 19px` }),
                  (0, g.jsx)(t.td, { children: `700` }),
                ],
              }),
              (0, g.jsxs)(t.tr, {
                children: [
                  (0, g.jsx)(t.td, {
                    children: (0, g.jsx)(t.code, { children: `$h5-font-size` }),
                  }),
                  (0, g.jsx)(t.td, { children: `1rem / 16px` }),
                  (0, g.jsx)(t.td, { children: `700` }),
                ],
              }),
              (0, g.jsxs)(t.tr, {
                children: [
                  (0, g.jsx)(t.td, {
                    children: (0, g.jsx)(t.code, { children: `$h6-font-size` }),
                  }),
                  (0, g.jsx)(t.td, { children: `0.875rem / 14px` }),
                  (0, g.jsx)(t.td, { children: `700` }),
                ],
              }),
              (0, g.jsxs)(t.tr, {
                children: [
                  (0, g.jsxs)(t.td, {
                    children: [
                      (0, g.jsx)(t.code, { children: `$font-size-base` }),
                      ` (body)`,
                    ],
                  }),
                  (0, g.jsx)(t.td, { children: `1rem / 16px` }),
                  (0, g.jsx)(t.td, { children: `400` }),
                ],
              }),
            ],
          }),
        ],
      }),
      `
`,
      (0, g.jsx)(t.h3, { id: `type-rules`, children: `Type Rules` }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsx)(t.li, {
            children: `Use sentence case for headings and labels.`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Keep body copy concise and action-oriented.`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Prefer explicit verbs in buttons and links (for example: "Save changes",
"Continue", "Download certificate").`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Avoid ambiguous microcopy such as "Submit" when a specific action is known.`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h2, { id: `color-system`, children: `Color System` }),
      `
`,
      (0, g.jsxs)(n, {
        children: [
          (0, g.jsx)(o, {
            title: `Brand`,
            subtitle: `Core NMI identity ($nmi-* in _variables.scss)`,
            colors: {
              'Primary / NMI Blue ($nmi-primary)': `#285576`,
              'Secondary ($nmi-secondary)': `#58595b`,
              'Accent / NMI Red ($nmi-header-primary)': `#7B0B15`,
              'Active ($nmi-active)': `#007079`,
              'DISR Light Blue ($disr-light-blue)': `#9CD9E0`,
            },
          }),
          (0, g.jsx)(o, {
            title: `Neutral`,
            subtitle: `Text and surface neutrals`,
            colors: {
              'Body Ink ($body-color)': `#3f3b3b`,
              'Text Muted ($text-muted)': `#666666`,
              'Placeholder / Dark Grey ($nmi-dark-gray)': `#767676`,
              'Border ($nmi-light-grey)': `#d8d8d8`,
              'Surface / Light ($dashboard-background)': `#f5f5f5`,
              White: `#ffffff`,
            },
          }),
          (0, g.jsx)(o, {
            title: `Semantic`,
            subtitle: `Status and feedback ($theme-colors)`,
            colors: {
              'Success ($success)': `#1a7a1a`,
              'Success text ($success-dark)': `#297e28`,
              'Danger ($danger)': `#d50501`,
              'Danger Light ($danger-light)': `#fce9e9`,
              'Warning ($warning)': `#FFECB5`,
              'Info ($info)': `rgba(40, 85, 118, 0.85)`,
              'Brand Red ($nmi-header-primary)': `#7B0B15`,
              'Link Visited ($nmi-visited)': `#A44D8E`,
            },
          }),
        ],
      }),
      `
`,
      (0, g.jsxs)(t.blockquote, {
        children: [
          `
`,
          (0, g.jsxs)(t.p, {
            children: [
              (0, g.jsx)(t.strong, { children: `Source of truth:` }),
              ` these swatches mirror
`,
              (0, g.jsx)(t.code, {
                children: `ClientApp/src/styles/_variables.scss`,
              }),
              `. Update them whenever a token changes
so the guide cannot drift from the compiled theme.`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.p, {
            children: [
              (0, g.jsx)(t.strong, { children: `Contrast:` }),
              ` `,
              (0, g.jsx)(t.code, { children: `$success` }),
              ` is `,
              (0, g.jsx)(t.code, { children: `#1a7a1a` }),
              ` (5.47:1 on white — passes WCAG 2.1 AA
for normal text). `,
              (0, g.jsx)(t.code, { children: `$success-dark` }),
              ` (`,
              (0, g.jsx)(t.code, { children: `#297e28` }),
              `) remains available for denser
text contexts. `,
              (0, g.jsx)(t.code, { children: `brand-red` }),
              ` (`,
              (0, g.jsx)(t.code, { children: `#7B0B15` }),
              `, ~11:1) is for white-label surfaces
only.`,
            ],
          }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h3, {
        id: `color-usage-rules`,
        children: `Color Usage Rules`,
      }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsx)(t.li, {
            children: `Never use color as the only means of conveying meaning.`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Ensure contrast meets WCAG 2.1 AA for text and controls.`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Reserve semantic colors for status messaging, not decorative emphasis.`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Keep backgrounds subtle so form content remains dominant.`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h2, { id: `iconography`, children: `Iconography` }),
      `
`,
      (0, g.jsx)(t.p, {
        children: `Use simple, recognisable shapes with text labels for meaning.`,
      }),
      `
`,
      (0, g.jsxs)(i, {
        children: [
          (0, g.jsx)(c, {
            name: `Search`,
            children: (0, g.jsx)(`span`, {
              'aria-hidden': `true`,
              className: `icon-search`,
              style: { fontSize: `1.5rem` },
            }),
          }),
          (0, g.jsx)(c, {
            name: `Calendar`,
            children: (0, g.jsx)(`span`, {
              'aria-hidden': `true`,
              className: `icon-calendar`,
              style: { fontSize: `1.5rem` },
            }),
          }),
          (0, g.jsx)(c, {
            name: `Tick`,
            children: (0, g.jsx)(`span`, {
              'aria-hidden': `true`,
              className: `icon-tick`,
              style: { fontSize: `1.5rem` },
            }),
          }),
          (0, g.jsx)(c, {
            name: `Warning`,
            children: (0, g.jsx)(`span`, {
              'aria-hidden': `true`,
              className: `icon-warning`,
              style: { fontSize: `1.5rem` },
            }),
          }),
          (0, g.jsx)(c, {
            name: `Settings`,
            children: (0, g.jsx)(`span`, {
              'aria-hidden': `true`,
              className: `icon-settings`,
              style: { fontSize: `1.5rem` },
            }),
          }),
        ],
      }),
      `
`,
      (0, g.jsx)(t.h3, { id: `icon-rules`, children: `Icon Rules` }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsx)(t.li, {
            children: `Pair icons with visible text labels in production UI.`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Keep icon metaphors consistent for the same concept.`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Use semantic color pairings only when they align with message severity.`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h2, { id: `story-examples`, children: `Story Examples` }),
      `
`,
      (0, g.jsx)(t.p, {
        children: `Reference component stories to see patterns applied in context.`,
      }),
      `
`,
      (0, g.jsx)(a, { of: p }),
      `
`,
      (0, g.jsx)(t.h2, {
        id: `component-writing-style`,
        children: `Component Writing Style`,
      }),
      `
`,
      (0, g.jsx)(t.h3, { id: `buttons`, children: `Buttons` }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsx)(t.li, {
            children: `Primary button: one dominant action per section.`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Secondary button: alternatives such as cancel/back.`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Labels should communicate outcomes, not generic actions.`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h3, { id: `alerts`, children: `Alerts` }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsx)(t.li, {
            children: `Success/Info/Warning should be polite; Error should be assertive.`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Keep messages specific and include recovery guidance where possible.`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Prefer one alert per section unless severity differs clearly.`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h3, { id: `forms`, children: `Forms` }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsx)(t.li, { children: `Place labels above fields.` }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Show validation near the field and in summary for long forms.`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Preserve user input after validation errors whenever possible.`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h2, {
        id: `interaction-standards`,
        children: `Interaction Standards`,
      }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsx)(t.li, {
            children: `Keyboard focus must always be visible.`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Disabled controls should include clear rationale in nearby copy when relevant.`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Loading states should preserve layout and indicate progress.`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Avoid blocking overlays unless there is no safe non-blocking alternative.`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h2, {
        id: `content-standards`,
        children: `Content Standards`,
      }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsx)(t.li, {
            children: `Use plain English and avoid internal acronyms where possible.`,
          }),
          `
`,
          (0, g.jsx)(t.li, { children: `Prefer active voice.` }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Keep helper text under 140 characters when feasible.`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Error text should explain what happened and what to do next.`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h2, { id: `qa-checklist`, children: `QA Checklist` }),
      `
`,
      (0, g.jsx)(t.p, { children: `Before shipping any new UI:` }),
      `
`,
      (0, g.jsxs)(t.ol, {
        children: [
          `
`,
          (0, g.jsx)(t.li, { children: `Check contrast and focus states.` }),
          `
`,
          (0, g.jsx)(t.li, { children: `Navigate flow with keyboard only.` }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Validate screen reader announcements for alerts and errors.`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Confirm story variants exist for default, edge, and error states.`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Ensure copy tone matches the rest of the portal.`,
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              `If Storybook BDD coverage exists for changed stories, run `,
              (0, g.jsx)(t.code, { children: `npx bddgen` }),
              ` then
`,
              (0, g.jsx)(t.code, {
                children: `npx playwright test --grep "@storybook" --reporter=list`,
              }),
              `.`,
            ],
          }),
          `
`,
        ],
      }),
    ],
  });
}
function h(e = {}) {
  let { wrapper: t } = { ...u(), ...e.components };
  return t ? (0, g.jsx)(t, { ...e, children: (0, g.jsx)(m, { ...e }) }) : m(e);
}
var g;
function _() {
  return (_ = e(() => {
    ((g = t()), d(), r(), f());
  }))();
}
_();
export { h as default };

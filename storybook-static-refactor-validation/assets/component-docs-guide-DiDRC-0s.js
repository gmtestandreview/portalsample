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
    h3: `h3`,
    li: `li`,
    p: `p`,
    pre: `pre`,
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
      (0, c.jsx)(r, { title: `Documentation/Component Documentation Guide` }),
      `
`,
      (0, c.jsx)(t.h1, {
        id: `writing-component-documentation`,
        children: `Writing component documentation`,
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Storybook documentation combines inferred component metadata with executable
stories. Keep each kind of information in its natural source so the docs stay
accurate as the implementation changes.`,
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `version-provenance-and-upstream-wording`,
        children: `Version provenance and upstream wording`,
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `The installed project line is Storybook 10.6.9. This guide records the current
repository configuration and the evidence used to interpret its generated
documentation; historical investigations are labelled as historical rather than
treated as current runtime evidence.`,
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `The “Storybook 9 Essential Changes for Story Writing” heading is upstream
guidance retained for compatibility context. If Storybook 10.6.9 or its MCP
documentation serializer reproduces that wording, the discrepancy is an upstream
presentation issue tracked by reproduction and version, not a local wording fix.
This guide does not claim that changing its prose repairs the tool output; it
records the distinction so the issue is not misattributed.`,
      }),
      `
`,
      (0, c.jsx)(t.h3, {
        id: `routeleavingguard-serializer-reproduction`,
        children: `RouteLeavingGuard serializer reproduction`,
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `With Storybook 10.6.9, `,
          (0, c.jsx)(t.code, { children: `docs-show` }),
          ` for `,
          (0, c.jsx)(t.code, { children: `components-routeleavingguard` }),
          ` currently
serializes the generated Props prose as `,
          (0, c.jsx)(t.code, {
            children: `title?: ReactNode = Unsaved changes`,
          }),
          `,
`,
          (0, c.jsx)(t.code, { children: `body?: ReactNode = ...` }),
          `, and similar unquoted assignments. The source defaults
remain the runtime contract, while the existing Guard stories provide the
supported type/default presentation through `,
          (0, c.jsx)(t.code, { children: `argTypes` }),
          `. This is a versioned
MCP/docs serializer reproduction; the component source types are not rewritten
to accommodate it.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, { id: `autodocs-policy`, children: `Autodocs policy` }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `Autodocs is enabled globally by `,
          (0, c.jsx)(t.code, { children: `.storybook/preview.tsx` }),
          `:`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-ts`,
          children: `tags: ['autodocs'];
`,
        }),
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Normal component story files do not repeat this tag. A typical story module is:`,
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-tsx`,
          children: `import type { Meta, StoryObj } from '@storybook/react-vite';
import MyComponent from './MyComponent';

const meta = {
  component: MyComponent,
} satisfies Meta<typeof MyComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Example',
  },
};
`,
        }),
      }),
      `
`,
      (0, c.jsx)(t.h3, { id: `opting-out`, children: `Opting out` }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Use Storybook's negative tag syntax when a component or story should not
participate in Autodocs:`,
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-ts`,
          children: `const meta = {
  component: InternalComponent,
  tags: ['!autodocs'],
} satisfies Meta<typeof InternalComponent>;
`,
        }),
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `A single story can also remove the inherited tag:`,
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-ts`,
          children: `export const InternalState: Story = {
  tags: ['!autodocs'],
};
`,
        }),
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `Do not use `,
          (0, c.jsx)(t.code, { children: `'docs'` }),
          ` as an Autodocs activation tag.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `configuration-ownership`,
        children: `Configuration ownership`,
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Keep Storybook behaviour in one predictable layer:`,
      }),
      `
`,
      (0, c.jsxs)(t.ul, {
        children: [
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              (0, c.jsx)(t.code, { children: `.storybook/main.ts` }),
              ` owns the React/Vite framework, story globs, addons,
documentation naming, MDX compilation, docgen, static assets, and the minimum
Vite compatibility configuration.`,
            ],
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              (0, c.jsx)(t.code, { children: `.storybook/preview.tsx` }),
              ` uses `,
              (0, c.jsx)(t.code, { children: `definePreview` }),
              ` and owns project annotations:
global Autodocs activation, decorators, lifecycle hooks, accessibility,
Controls, Code Panel, Source behaviour, styles, and preview addons. Compose
`,
              (0, c.jsx)(t.code, { children: `addonDocs()` }),
              `, `,
              (0, c.jsx)(t.code, { children: `addonA11y()` }),
              `, and `,
              (0, c.jsx)(t.code, { children: `addonTest()` }),
              ` here so official addon
annotations and addon-owned types are visible to `,
              (0, c.jsx)(t.code, { children: `definePreview` }),
              ` while
`,
              (0, c.jsx)(t.code, { children: `main.ts` }),
              ` retains preset and MDX build ownership.`,
            ],
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `CSF metadata owns component and story exceptions.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `MDX owns narrative documentation and deliberate Doc Block composition.`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `There is no `,
          (0, c.jsx)(t.code, { children: `.storybook/preview-docs.ts` }),
          ` or cloned Autodocs page. Standard
Autodocs remains the baseline so Storybook upgrades improve documentation
without requiring a parallel project template.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `metadata-responsibilities`,
        children: `Metadata responsibilities`,
      }),
      `
`,
      (0, c.jsxs)(t.ul, {
        children: [
          `
`,
          (0, c.jsx)(t.li, {
            children: `TypeScript owns public prop types and required or optional state.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `JSDoc owns semantic component and prop descriptions, constraints, usage
intent, and deprecation information.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `CSF stories own executable examples and interactive states.`,
          }),
          `
`,
          (0, c.jsx)(t.li, { children: `Args represent runtime story state.` }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `ArgTypes augment inferred metadata when Storybook needs extra presentation or
control information.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Parameters configure Storybook at project, component, or story scope.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `MDX owns narrative or exceptional documentation.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Doc Blocks compose MDX and custom documentation pages.`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h3, {
        id: `typescript-and-jsdoc`,
        children: `TypeScript and JSDoc`,
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Write meaningful descriptions for public props:`,
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-ts`,
          children: `interface ButtonProps {
  /** Visible label or content rendered by the button. */
  children: React.ReactNode;

  /** Visual treatment used to express the action's semantic importance. */
  variant?: 'primary' | 'secondary';

  /** Prevents pointer and keyboard activation when true. */
  disabled?: boolean;
}
`,
        }),
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `Do not restate the type without adding meaning. For example, `,
          (0, c.jsx)(t.code, { children: `/** Disabled. */` }),
          `
does not improve a `,
          (0, c.jsx)(t.code, { children: `disabled?: boolean` }),
          ` declaration.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `args-and-argtypes`,
        children: `Args and ArgTypes`,
      }),
      `
`,
      (0, c.jsx)(t.h3, { id: `args`, children: `Args` }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          (0, c.jsx)(t.code, { children: `args` }),
          ` are runtime values passed to a story:`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-ts`,
          children: `export const Primary: Story = {
  args: {
    variant: 'primary',
    disabled: false,
  },
};
`,
        }),
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Prefer args over custom render functions when args can express the state.`,
      }),
      `
`,
      (0, c.jsx)(t.h3, { id: `argtypes`, children: `ArgTypes` }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          (0, c.jsx)(t.code, { children: `argTypes` }),
          ` describe how Storybook documents or controls values:`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-ts`,
          children: `const meta = {
  component: PrimaryButton,
  argTypes: {
    variant: {
      options: ['primary', 'secondary'],
      control: 'inline-radio',
      table: {
        category: 'Appearance',
      },
    },
  },
} satisfies Meta<typeof PrimaryButton>;
`,
        }),
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Prefer inferred ArgTypes. Add manual ArgTypes only for semantics TypeScript and
JSDoc cannot express clearly, such as control behaviour, options, mappings,
conditional display, categories, or intentional hiding.`,
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `parameters-and-configuration-scope`,
        children: `Parameters and configuration scope`,
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Storybook parameters are static metadata used by stories and addons.
Configuration is inherited from least specific to most specific:`,
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-text`,
          children: `project (preview.tsx)
        ↓
component (meta)
        ↓
story
`,
        }),
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `More specific configuration overrides inherited configuration. Put project-wide
policy in `,
          (0, c.jsx)(t.code, { children: `preview.tsx` }),
          `; use component or story Parameters only for deliberate
exceptions.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-ts`,
          children: `export const ComplexExample: Story = {
  parameters: {
    docs: {
      source: {
        type: 'code',
      },
    },
  },
};
`,
        }),
      }),
      `
`,
      (0, c.jsx)(t.h2, { id: `network-mocking`, children: `Network mocking` }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `Docs and the MSW v3 preview addon are registered through `,
          (0, c.jsx)(t.code, { children: `definePreview` }),
          `:`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-ts`,
          children: `import addonDocs from '@storybook/addon-docs';
import addonA11y from '@storybook/addon-a11y';
import addonTest from '@storybook/addon-vitest';
import addonMsw from 'msw-storybook-addon';

const preview = definePreview({
  addons: [addonDocs(), addonA11y(), addonTest(), addonMsw()],
});
`,
        }),
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `Storybook's CSF Next documentation says addons listed in `,
          (0, c.jsx)(t.code, { children: `definePreview` }),
          ` provide
addon annotations and addon-owned types to story metadata. Local package
inspection for Storybook `,
          (0, c.jsx)(t.code, { children: `10.5.10` }),
          ` confirmed that `,
          (0, c.jsx)(t.code, { children: `@storybook/addon-a11y` }),
          `
exports preview decorators, parameters, and globals, and that
`,
          (0, c.jsx)(t.code, { children: `@storybook/addon-vitest` }),
          ` exports a preview addon entrypoint. The project keeps
both addons in `,
          (0, c.jsx)(t.code, { children: `main.ts` }),
          ` for manager and preset registration and in
`,
          (0, c.jsx)(t.code, { children: `preview.tsx` }),
          ` for CSF Next composition.`,
        ],
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `The project also supplies a custom MSW worker setup in `,
          (0, c.jsx)(t.code, { children: `preview.tsx` }),
          ` so shared
handlers and the same-origin request policy have one owner. Story-specific
handlers use the story lifecycle instead of deprecated `,
          (0, c.jsx)(t.code, { children: `parameters.msw` }),
          `:`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-ts`,
          children: `export const EmptyState: Story = {
  beforeEach({ msw }) {
    msw.use(emptyResponseHandler);
  },
};
`,
        }),
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `Handlers added with `,
          (0, c.jsx)(t.code, { children: `msw.use` }),
          ` are reset between stories by the addon.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `jsdoc-and-executable-examples`,
        children: `JSDoc and executable examples`,
      }),
      `
`,
      (0, c.jsx)(t.p, { children: `Use JSDoc for semantic documentation:` }),
      `
`,
      (0, c.jsxs)(t.ul, {
        children: [
          `
`,
          (0, c.jsx)(t.li, { children: `component purpose;` }),
          `
`,
          (0, c.jsx)(t.li, { children: `prop meaning;` }),
          `
`,
          (0, c.jsx)(t.li, { children: `constraints;` }),
          `
`,
          (0, c.jsx)(t.li, { children: `usage intent;` }),
          `
`,
          (0, c.jsx)(t.li, { children: `deprecation information.` }),
          `
`,
        ],
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `Use CSF stories for executable examples, interactive states, source snippets,
Controls, Code Panel output, and regression coverage. A JSDoc `,
          (0, c.jsx)(t.code, { children: `@example` }),
          ` may
still help IDE consumers, but it is not the project's canonical Storybook
example mechanism.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, { id: `internal-apis`, children: `Internal APIs` }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          (0, c.jsx)(t.code, { children: `@internal` }),
          ` is a source-code documentation convention. Do not rely on it as a
Storybook visibility control unless repository tooling explicitly implements
that behaviour. Use `,
          (0, c.jsx)(t.code, { children: `!autodocs` }),
          ` for Storybook documentation visibility.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `To keep a prop available while omitting it from the API table:`,
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-ts`,
          children: `argTypes: {
  internalProp: {
    table: {
      disable: true,
    },
  },
},
`,
        }),
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `source-and-code-panel`,
        children: `Source and Code Panel`,
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `The project enables the Code Panel globally:`,
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-ts`,
          children: `parameters: {
  docs: {
    codePanel: true,
  },
},
`,
        }),
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `The Code Panel and Source Doc Block share `,
          (0, c.jsx)(t.code, { children: `parameters.docs.source` }),
          `:`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-ts`,
          children: `parameters: {
  docs: {
    source: {
      type: 'auto',
      excludeDecorators: true,
    },
  },
},
`,
        }),
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Override this only when a specific story needs different source behaviour.`,
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `when-to-use-autodocs-and-when-to-use-mdx`,
        children: `When to use Autodocs and when to use MDX`,
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Use Autodocs for the normal component baseline: description, API metadata,
Controls, stories, and source examples.`,
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Use MDX for narrative material that cannot be derived cleanly from component
metadata, including design and accessibility guidance, cross-component
workflows, comparisons, architecture, and migrations.`,
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `For a component-specific custom page, attach MDX to the story-module exports:`,
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-mdx`,
          children: `import { Canvas, Controls, Meta } from '@storybook/addon-docs/blocks';
import * as ButtonStories from './Button.stories';

<Meta of={ButtonStories} />

# Button

Use buttons to trigger actions.

<Canvas of={ButtonStories.Primary} />

## API

<Controls />
`,
        }),
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `Always pass the full story-module exports to `,
          (0, c.jsx)(t.code, { children: `<Meta of={...} />` }),
          `, not the
component itself.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h3, {
        id: `supplemental-component-mdx-template`,
        children: `Supplemental component MDX template`,
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Use this template only when Autodocs cannot explain context, design rationale,
business meaning, or cross-component behaviour. Do not copy generated prop
tables, literal colour values, or static examples that are already owned by
TypeScript, JSDoc, Controls, ArgTypes, stories, or SCSS tokens.`,
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-mdx`,
          children: `import {
  Meta,
  Title,
  Subtitle,
  Primary,
  Controls,
  ArgTypes,
  Stories,
} from '@storybook/addon-docs/blocks';
import * as ComponentStories from './Component.stories';

<Meta of={ComponentStories} />

<Title />

<Subtitle>One sentence explaining the component outcome</Subtitle>

## Purpose

What user or workflow problem this component solves.

## When to use

- Appropriate use case
- Another appropriate use case

## When not to use

- Pattern or component that should be used instead

<Primary />

## Variants

<Stories />

## API

<Controls />

<ArgTypes of={ComponentStories} />

## Content and CX

Label, helper text, empty-state, validation, and tone guidance.

## Accessibility

Keyboard, focus, role, label, announcement, and reduced-motion expectations. Use
React Aria component guidance where the implementation builds on React Aria or
mirrors one of its interaction patterns.

## Responsive behaviour

How layout, wrapping, truncation, hit targets, and content priority behave
across mobile and desktop.

## Examples

Use \`<Primary />\`, \`<Stories />\`, or \`<Canvas of={ComponentStories.Example} />\`
instead of duplicating story source by hand.

## Related components

- [SecondaryButton](/docs/components-buttons-secondarybutton--documentation) -
  Why it is related
`,
        }),
      }),
      `
`,
      (0, c.jsx)(t.h3, {
        id: `feature-showcase-mdx-template`,
        children: `Feature showcase MDX template`,
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Use this template for a user journey, route group, workflow, or stakeholder
demonstration. It should explain the business outcome and review path without
becoming a second implementation spec.`,
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-mdx`,
          children: `import { Meta } from '@storybook/addon-docs/blocks';

<Meta title='Showcases/Feature name' />

# Feature name

## User outcome

The outcome a real user or stakeholder should see.

## Actors

Users, staff roles, systems, and external parties involved.

## Business rules

Rules, eligibility constraints, decision points, and policy references.

## Acceptance criteria

- Observable acceptance criterion
- Observable acceptance criterion

## Happy path

Ordered story or docs links that demonstrate the expected flow.

## Edge and error states

Ordered story or docs links that demonstrate validation, empty, unavailable,
permission, and recovery states.

## Story sequence

The exact presenter-safe sequence of stories or docs URLs.

## Demo script

Short presenter notes for what to say and what not to promise.

## Known limitations

Current gaps, assumptions, unsupported states, and follow-up decisions.

## Owner

Owning team or person, review channel, and escalation path.

## Status

Draft, review-ready, approved, or retired.

## Last reviewed

YYYY-MM-DD and reviewer.
`,
        }),
      }),
      `
`,
      (0, c.jsx)(t.h2, { id: `doc-blocks`, children: `Doc Blocks` }),
      `
`,
      (0, c.jsx)(t.h3, {
        id: `core-component-documentation`,
        children: `Core component documentation`,
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          (0, c.jsx)(t.code, { children: `Meta` }),
          `, `,
          (0, c.jsx)(t.code, { children: `Description` }),
          `, `,
          (0, c.jsx)(t.code, { children: `Primary` }),
          `, `,
          (0, c.jsx)(t.code, { children: `Story` }),
          `, `,
          (0, c.jsx)(t.code, { children: `Stories` }),
          `, `,
          (0, c.jsx)(t.code, { children: `Canvas` }),
          `, `,
          (0, c.jsx)(t.code, { children: `Source` }),
          `,
`,
          (0, c.jsx)(t.code, { children: `Controls` }),
          `, and `,
          (0, c.jsx)(t.code, { children: `ArgTypes` }),
          `.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h3, {
        id: `design-system-documentation`,
        children: `Design-system documentation`,
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          (0, c.jsx)(t.code, { children: `ColorPalette` }),
          `, `,
          (0, c.jsx)(t.code, { children: `Typeset` }),
          `, and `,
          (0, c.jsx)(t.code, { children: `IconGallery` }),
          `.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h3, {
        id: `structural-and-utility-documentation`,
        children: `Structural and utility documentation`,
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          (0, c.jsx)(t.code, { children: `Title` }),
          `, `,
          (0, c.jsx)(t.code, { children: `Subtitle` }),
          `, `,
          (0, c.jsx)(t.code, { children: `TableOfContents` }),
          `, `,
          (0, c.jsx)(t.code, { children: `Markdown` }),
          `, and `,
          (0, c.jsx)(t.code, { children: `Unstyled` }),
          `.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Do not use every block merely because it exists. Choose the block that solves
the documentation problem.`,
      }),
      `
`,
      (0, c.jsx)(t.h2, { id: `tables-in-mdx`, children: `Tables in MDX` }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `Use standard Markdown tables for simple static documentation. `,
          (0, c.jsx)(t.code, { children: `remark-gfm` }),
          ` is
enabled by the Storybook Docs configuration to support GFM table syntax.`,
        ],
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `Use the shared `,
          (0, c.jsx)(t.code, { children: `DocsTable` }),
          ` component only when a table requires custom
behaviour, semantics, or presentation beyond Markdown. The Storybook-specific
table stylesheet remains necessary because Bootstrap Reboot affects plain
Markdown table presentation.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, { id: `verification`, children: `Verification` }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Documentation must build successfully in CI. Run these gates from the repository
root:`,
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-bash`,
          children: `npm run type-check
npm run lint
npm run lint:mdx
npm run test:unit
npm run test:storybook
npm run storybook:verify:docs
npm run test:e2e:storybook
`,
        }),
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `Use the Storybook MCP `,
          (0, c.jsx)(t.code, { children: `run-story-tests` }),
          ` tool for focused feedback while editing
stories and for the final broad Storybook pass. Keep stable story IDs where
possible so executable coverage does not drift.`,
        ],
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `The static documentation verifier applies strict generated-prop-metadata checks
to Reusable components with public props and validates internal `,
          (0, c.jsx)(t.code, { children: `/docs/...` }),
          `
links against the generated Storybook index. Prop-less shells and composite
gallery stories require a named, reasoned exception; the verifier fails when an
exception becomes stale so it can be removed. Route and page stories are
validated as executable examples by the Storybook build, interaction tests, and
Storybook BDD suite rather than being forced to expose a reusable component API.`,
        ],
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `The following story groups intentionally have no single public component API.
Keep their story-level purpose descriptions, and do not attach an unrelated
`,
          (0, c.jsx)(t.code, { children: `meta.component` }),
          ` just to make API extraction succeed:`,
        ],
      }),
      `
`,
      (0, c.jsxs)(t.table, {
        children: [
          (0, c.jsx)(t.thead, {
            children: (0, c.jsxs)(t.tr, {
              children: [
                (0, c.jsx)(t.th, { children: `Story ID` }),
                (0, c.jsx)(t.th, { children: `Documentation reason` }),
              ],
            }),
          }),
          (0, c.jsxs)(t.tbody, {
            children: [
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `routes-exportcoverage`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Exercises distinct route exports under shared portal providers.`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `forms-inputs` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Shows several React Hook Form input components in one collection.`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `modals` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Demonstrates separate modal wrappers and interaction flows.`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `evaluation-react-aria-toast`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Combines a toast region with its trigger and queue behavior.`,
                  }),
                ],
              }),
            ],
          }),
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

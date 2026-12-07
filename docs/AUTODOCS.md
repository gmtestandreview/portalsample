# Storybook Autodocs — configuration reference

Autodocs generates one component documentation page for each CSF story module
with at least one story carrying the effective `autodocs` tag. This file records
**how Autodocs is wired**. For how to _write_ documentation, the canonical guide
is `.storybook/component-docs-guide.mdx` (rendered in Storybook under **Writing
component documentation**).

Tested against Storybook **11.0.1**.

---

## Activation

Autodocs is enabled **once, at project level**, by the built-in `autodocs` tag
in `.storybook/preview.tsx`:

```ts
export default {
  tags: ['autodocs'],
  // ...
} satisfies Preview;
```

Every story inherits that tag, so each story module gets a docs page by default.
Individual story files must **not** re-declare `tags: ['autodocs']` — repeating
an inherited tag is duplicate state, and the governance test
`tests/unit/storybook/storybookDocsConfig.test.ts` fails if a story file does.

There is no `'docs'` tag in Storybook. A story file that adds one gets nothing;
`autodocs` is the only tag that generates a documentation page.

### Opting out

Negate the inherited tag in a component's `meta` to suppress its generated page:

```ts
const meta = {
  component: InternalOnlyWidget,
  tags: ['!autodocs'],
} satisfies Meta<typeof InternalOnlyWidget>;
```

Use `tags: ['!autodocs']` on an individual story to exclude only that story from
the generated page.

---

## Configuration ownership

Each setting has exactly one home. Nothing below is repeated anywhere else.

| Concern             | Owner                                                 | Value                                                                |
| ------------------- | ----------------------------------------------------- | -------------------------------------------------------------------- |
| Autodocs activation | `.storybook/preview.tsx`                              | `tags: ['autodocs']`                                                 |
| Generated page name | `.storybook/main.ts` → `docs`                         | `defaultName: 'Documentation'`                                       |
| Docs-only mode      | `.storybook/main.ts` → `docs`                         | `docsMode: false`                                                    |
| GFM tables in MDX   | `.storybook/main.ts` → `addon-docs` options           | `remarkPlugins: [remarkGfm]`                                         |
| Table of contents   | `.storybook/preview.tsx` → `parameters.docs`          | `toc` with custom selectors, title, and list settings                |
| Code Panel          | `.storybook/preview.tsx` → `parameters.docs`          | `codePanel: true`                                                    |
| Source generation   | `.storybook/preview.tsx` → `parameters.docs.source`   | `type: 'auto'`, `excludeDecorators: true`                            |
| Canvas source       | `.storybook/preview.tsx` → `parameters.docs.canvas`   | `sourceState: 'hidden'` (the Code Panel presents source)             |
| Controls            | `.storybook/preview.tsx` → `parameters.docs.controls` | `sort: 'requiredFirst'`, `exclude: ['as', 'bsPrefix', 'ref', 'key']` |

`main.ts`:

```ts
{
    name: '@storybook/addon-docs',
    options: {
        mdxPluginOptions: {
            mdxCompileOptions: {
                remarkPlugins: [remarkGfm],
            },
        },
    },
},
// ...
docs: {
    defaultName: 'Documentation',
    docsMode: false,
},
```

`preview.tsx`:

```ts
docs: {
    toc: {
        contentsSelector: '.sbdocs-content',
        headingSelector: 'h1, h2, h3',
        ignoreSelector: '#primary',
        title: 'Table of Contents',
        disable: false,
        unsafeTocbotOptions: { orderedList: false },
    },
    codePanel: true,
    controls: {
        exclude: ['as', 'bsPrefix', 'ref', 'key'],
        sort: 'requiredFirst',
    },
    canvas: { sourceState: 'hidden' },
    source: {
        excludeDecorators: true,
        type: 'auto',
    },
},
```

`defaultName` and `docsMode` are **top-level `main.ts → docs` settings**, not
`addon-docs` options. Placing them in the addon's `options` object has no effect
— the generated pages fall back to the name `Docs`.

The preview defines a custom page composition: Title, Subtitle, Description,
Primary, Controls, ArgTypes, Stories, and IconGallery, inside Storybook's
default docs container. No global `docs.description.component` is set, so
component descriptions come from each component's docgen metadata.

---

## Where documentation content comes from

```text
TypeScript types + JSDoc  ->  docgen  ->  args / argTypes / parameters
                                              |
                                    +---------+---------+
                                    |                   |
                              CSF stories           Autodocs
                                    |                   |
                                 Canvas             Doc Blocks
                                    +---------+---------+
                                              |
                                          Code Panel
```

React docgen captures declared prop names, types, required state, JSDoc
descriptions, and inferable implementation defaults. Story `args` supply example
values; they are distinct from component defaults. Do not restate inferred types
in `argTypes` — add them where they improve presentation or specify controls,
such as grouping a control or documenting a callback contract. See **Args and
ArgTypes** in `.storybook/component-docs-guide.mdx`.

The generated StatusPill metadata records `status` as required and `className`
as optional, with their source descriptions. Its `status` type is reported as
`string` because the public type includes a catch-all `string`; finite union
members cannot produce an exhaustive control list in that case.

The Code Panel and Source Doc Block use the same source settings. `type: 'auto'`
renders dynamic arg values when supported by the story and framework, and falls
back to static source otherwise. `excludeDecorators: true` keeps preview wrapper
code out of the displayed example.

MDX extends Autodocs where narrative is needed; it does not replace it.
Component MDX lives beside the component as `<Component>.docs.mdx`; standalone
guides live in `.storybook/*.mdx`.

---

## Verification

| Check                           | Command                                                                                                                |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Configuration governance        | `npx vitest run --configLoader bundle --config vitest.unit.config.ts tests/unit/storybook/storybookDocsConfig.test.ts` |
| Story interactions              | `npm run test:storybook`                                                                                               |
| Docs build and structure        | `npm run storybook:verify:docs`                                                                                        |
| Documentation runtime behaviour | `npm run test:e2e:storybook`                                                                                           |

`npm run storybook:verify:docs` runs `storybook build --docs` and then
`scripts/verify-storybook-docs.mjs`, which asserts the generated `index.json`
contains both docs and story entries and that generated pages use the
`Documentation` name.

---

## Related documents

- `.storybook/component-docs-guide.mdx` — canonical authoring guide
- `docs/STORYBOOK-AUTODOCS-IMPLEMENTATION.md` — how to document a new component
- `docs/DOC-BLOCKS-IMPLEMENTATION.md` / `docs/DOC-BLOCKS-QUICK-START.md` — Doc
  Blocks
- `docs/storybook/STORYBOOK-DOCS-QUALITY-GATE.md` — prior Storybook 10.5.10
  certification
- `docs/storybook/storybook-refactor-baseline.md` — pre-refactor state
  (historical)

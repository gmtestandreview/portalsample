---
description:
  'Guard for the custom Yup string methods registered by
  `validationSchemas/yupExtensions`. Use when creating or editing a Yup schema,
  validation module, or test that calls a project-specific string validator.'
applyTo: 'ClientApp/src/validationSchemas/**/*.ts,ClientApp/src/routes/**/validation.ts,ClientApp/src/routes/**/*alidation*.ts,tests/unit/**/*alidation*.test.ts'
---

# Yup Validation — Custom String Methods

`ClientApp/src/validationSchemas/yupExtensions/stringExtensions.ts` augments
`Yup.StringSchema` with 19 project-specific methods: `.allowedFormat()`,
`.nameAllowedFormat()`, `.businessName()`, `.maxLength()`, `.isRequired()`,
`.minEntered()`, `.fixedDigits()`, `.phone()`, `.email()`, `.postcode()`,
`.numbersOnly()`, `.decimalNumbersOnly()`, `.addressFormat()`, `.minValue()`,
`.maxValue()`, `.noConsecutiveChars()`, `.atLeastOneChar()`,
`.noConsecutivePuncuation()`, `.numberWithinRange()`.

Import the side-effect module in files that use these methods. A local import is
unnecessary only when a shared initialization path is guaranteed to import it
before the schema is evaluated; do not rely on incidental import order.

```ts
import '../../validationSchemas/yupExtensions';
```

Failing to import it causes silent runtime errors where custom validators are
undefined.

## How registration works

- `yupExtensions/index.ts` calls `registerYupStringExtensions()`, which runs
  `Yup.addMethod` for each method. The methods exist only after that module has
  been evaluated.
- Types come from `declare module 'yup'` augmentation, so TypeScript compiles a
  call even when the runtime registration never ran. A passing `type-check` does
  not prove the import is present.
- `.email()` and `.maxLength()` share names with Yup built-ins. Confirm which
  implementation a schema expects before changing either.

## Rules for agents

1. When adding or editing a schema that calls any method above, confirm the
   module imports `yupExtensions` (adjust the relative path to the file's
   depth), or that a guaranteed shared path imports it first.
2. When adding a new custom method, register it in `stringExtensions.ts`, extend
   the `declare module 'yup'` augmentation, and update the method list and count
   in this file, in AGENTS.md where the list appears, and in `docs/` where the
   count appears.
3. Do not move registration into a component, effect, or render path. It is a
   module-load side effect.
4. Do not remove an apparently unused `import '.../yupExtensions'`. Side-effect
   imports have no bindings, so lint cannot tell they are load-bearing.
5. Preserve error messages, evaluation order and conditional rules when
   consolidating schemas (ENG-010). Characterise first.

## Verification

- Run the unit tests for the touched validation module, for example
  `tests/unit/routes/<area>/validation.test.ts`. A schema that omits the import
  fails with `... is not a function` only when evaluated, so exercise it.
- Run `npm run type-check` and `npm run lint` after changes.
- A new method needs unit tests for valid, invalid and boundary inputs. The unit
  coverage gate is 100%.

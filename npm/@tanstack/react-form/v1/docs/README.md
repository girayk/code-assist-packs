# TanStack React Form

The [pack](../pack.json) pins **@tanstack/react-form 1.33.6** at its upstream commit `9e4588b8109c52bb37f378367f10434116d5a27d` ([package manifest](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/package.json#L1-L4)). The release declares no `engines` field and peers on `react` `^17.0.0 || ^18.0.0 || ^19.0.0`.

The React adapter re-exports the whole `@tanstack/form-core` surface plus `useSelector`/`useStore` from `@tanstack/react-store`, so the selectors below cover both the React entry points and the core helpers that ship through it ([entry point](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/index.ts#L1-L11)).

## Deterministic checks (17 rules)

**Blocking (1)**

| Rule | Contract |
| --- | --- |
| TQ-FORM-008 | `makePathArray()` accepts a string path or an array of segments; any other value throws `Path must be a string.` ([implementation](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/utils.ts#L155-L162), [paired rejection test](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/tests/utils.spec.ts#L297-L301)). |

**Advisory (16)**

| Rule | Contract |
| --- | --- |
| TQ-FORM-001 | `useForm` accepts an optional form options object (or none). |
| TQ-FORM-002 | `useField` requires a field options object. |
| TQ-FORM-003 | Field options require `form` and `name`. |
| TQ-FORM-004 | The standalone `Field` component forwards its props to `useField`, so it needs `form` and `name`. |
| TQ-FORM-005 | `createFormHook` requires one options object. |
| TQ-FORM-006 | `createFormHook` requires `fieldContext`, `formContext`, `fieldComponents` and `formComponents`. |
| TQ-FORM-007 | `formOptions` expects a form options object. |
| TQ-FORM-009 | `useForm` options only read the documented `FormOptions` keys (`defaultValues`, `onSubmitMeta`, `formId`, `defaultState`, `asyncAlways`, `asyncDebounceMs`, `canSubmitWhenInvalid`, `validators`, `validationLogic`, `listeners`, `onSubmit`, `onSubmitInvalid`, `transform`); anything else is ignored. |
| TQ-FORM-010 | `revalidateLogic()` only reads `mode` and `modeAfterSubmission`. |
| TQ-FORM-011 | `revalidateLogic()` accepts only `change`, `blur` or `submit` for both modes. |
| TQ-FORM-012 | Field options accept only `mode: "value"` or `mode: "array"`. |
| TQ-FORM-013 | `createFormHook()` only reads the four documented option keys. |
| TQ-FORM-014 | `useStore` is a deprecated alias of `useSelector`. |
| TQ-FORM-015 | The form-level array helpers take a numeric index as their second argument. |
| TQ-FORM-016 | The update-options object of `setFieldValue`/`pushFieldValue`/`removeFieldValue` only reads `dontUpdateMeta`, `dontValidate` and `dontRunListeners`. |
| TQ-FORM-017 | `swapFieldValues`/`moveFieldValues` take a numeric index as their second index argument. |

Only TQ-FORM-008 meets the blocking bar: it is a runtime throw with a paired upstream rejection test. The release has no `engines` field and no removed API backed by an explicit upstream statement for this line, so every other rule is advisory. See [evidence.md](evidence.md) for the per-rule proof and [sdk-contracts.md](sdk-contracts.md) for the full contract inventory.

## Best practices (30 entries, 6 topics)

| Topic | Entries | Ids |
| --- | --- | --- |
| `core` | 5 (rendered inline) | TANSTACK-FORM-BP-001 … 005 |
| `form-and-field-setup` | 5 | TANSTACK-FORM-BP-006 … 010 |
| `validation-and-schemas` | 5 | TANSTACK-FORM-BP-011 … 015 |
| `async-validation-and-debounce` | 5 | TANSTACK-FORM-BP-016 … 020 |
| `arrays-and-nested-fields` | 5 | TANSTACK-FORM-BP-021 … 025 |
| `submission-and-errors` | 5 | TANSTACK-FORM-BP-026 … 030 |

Every entry carries an official-source URL, a severity, an `appliesTo` scope, an implementation checklist and a concrete `tsx`, `ts` or `json` example. The five non-core topics are split into per-topic guides when the pack is rendered into a release guide.

## Scope notes

- React only. Only the React pages of the documentation set are cited (`framework/react/**`, plus the framework-independent `typescript` page); the Angular, Lit, Preact, Solid, Svelte and Vue adapter pages are intentionally ignored.
- The archived release ships no `engines` field, so there is no manifest-driven compatibility rule.
- Deprecations that still work at runtime (`useStore`, `FieldApi.getValue()`) are advisory `prohibit`/guidance, never blocking.
- Contracts that cannot be expressed as zero-false-positive selectors (nested `validators` key sets, context usage outside `formComponent`/`fieldComponent`, schema-vs-validator async mismatch, schema transforms) are listed at the end of [sdk-contracts.md](sdk-contracts.md).

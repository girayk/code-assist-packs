# react-hook-form pack (v7)

Deterministic checks, production-grade best practices, and an engine-independent
SDK/API contract inventory for `react-hook-form`, pinned to **react-hook-form
7.93.0** (upstream `react-hook-form/react-hook-form` commit
`8caeef907b70da5d7ab3444c77db41b3be2f9454`, resolved from the annotated tag
`v7.93.0`). New rules and best practices added in this enrichment were verified
against the 7.94.0 archive (`v7.94.0`, commit
`236477d0660dc03c99f8f194a0c3399dce7fe229`); each new rule carries
`evidenceVersion: "7.94.0"`. The pack `version`, `requires`, `evidence`,
`manifest` and the `RHF-001..004` rules are unchanged from the original pack.

The original four rules check the `Controller` render prop, the props object
required by `useController` and `useFieldArray`, and the declared Node.js engine
range. The enrichment appends option, JSX and field-path checks for `useForm`
options and for `name` on `Controller`/`useFieldArray`/`useController`, plus 27
best practices across six topics. See [evidence.md](evidence.md) for the rule
ledger, the smoke-test matrix and the engine-gap list, and
[sdk-contracts.md](sdk-contracts.md) for the full engine-independent contract
inventory.

## Deterministic rules (12: 1 blocking, 11 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| RHF-001 | JSX `<Controller>` `render` prop | no | `Controller` needs a `render` prop that returns the controlled element. |
| RHF-002 | call `useController` argument 0 | no | `useController()` requires a props object. |
| RHF-003 | call `useFieldArray` argument 0 | no | `useFieldArray()` requires a props object. |
| RHF-004 | manifest `engines.node` | yes | Consumer Node.js range must overlap `>=18.0.0`. |
| RHF-005 | call `useForm` option `mode` | no | Must be `onSubmit`, `onBlur`, `onChange`, `onTouched` or `all`. |
| RHF-006 | call `useForm` option `reValidateMode` | no | Must be `onChange`, `onBlur` or `onSubmit`. |
| RHF-007 | call `useForm` option `criteriaMode` | no | Must be `firstError` or `all`. |
| RHF-008 | call `useForm` options keys | no | Only documented `UseFormProps` keys are read; unknown options are ignored. |
| RHF-009 | call `useForm` boolean options | no | `disabled`, `shouldFocusError`, `shouldUnregister`, `shouldUseNativeValidation`, `progressive` must be booleans. |
| RHF-010 | JSX `<Controller>` `name` prop | no | `<Controller>` requires a non-empty `name`. |
| RHF-011 | call `useFieldArray` `name` field | no | `useFieldArray({ name })` requires a non-empty array path. |
| RHF-012 | call `useController` `name` field | no | `useController({ name })` requires a non-empty field path. |

The complete, engine-independent inventory of 42 catalogued rows (`useForm`,
form registration, `Controller`/`useController`, `useFieldArray`, `useWatch`,
`FormProvider`/`useFormContext`, `useFormState`, error handling and resolver
contracts) is in [sdk-contracts.md](sdk-contracts.md), including the deferred
provider-context contracts the engine cannot express.

## Best practices (27 across 6 topics)

`core` renders inline in `guides/react-hook-form.md`; the other topics render as
`guides/react-hook-form/<topic>.md` with a compact index in the main guide
(topic-split mode). Each entry gives concrete API names, defaults, code patterns,
a `checklist` and a short `example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 5 | One `useForm` + `handleSubmit`, `defaultValues`, register vs `Controller`, `shouldUnregister`, keeping form state in the library. |
| registration-and-controller | 5 | `register` rules and typed paths, `Controller` render prop, `useController` wrappers, `FormProvider`/`useFormContext`, accessibility. |
| validation-and-schemas | 5 | Resolver as single source of truth (`zodResolver`/`valibotResolver`), schema-level refinement and context, `criteriaMode`, `trigger`, async validation. |
| field-arrays-and-watch | 4 | `useFieldArray` with `field.id` keys, array defaults and error paths, `useWatch` scoping, `useFormState` subscriptions. |
| state-reset-and-errors | 4 | `reset`/`resetField`, `setError`/`clearErrors`, exact error paths, `resetOptions`. |
| performance-and-typescript | 4 | Isolated `formState` subscriptions, memoised provider trees, typed generics and `UseFormReturn`, stable defaults/rules/resolver. |

## Scope boundaries

- `@hookform/resolvers` packages (`zodResolver`, `valibotResolver`,
  `yupResolver`) are separate dependencies; guidance names them only in the
  resolver integration best practices.
- Schema libraries (`zod`, `valibot`, `yup`) belong to their own packs.
- React 19 form actions integration is documented in the upstream docs but not
  enforced by rules.

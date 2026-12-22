# Release evidence for 7.93.0

The npm release [7.93.0](https://registry.npmjs.org/react-hook-form/7.93.0) publishes no `gitHead`, so the pin is the annotated GitHub tag `v7.93.0`, peeled to commit [`8caeef907b70da5d7ab3444c77db41b3be2f9454`](https://github.com/react-hook-form/react-hook-form/commit/8caeef907b70da5d7ab3444c77db41b3be2f9454). `package.json` at that commit declares version 7.93.0.

| Rule | Status | Detail |
| --- | --- | --- |
| RHF-001 | Reproduced | [`Controller`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) calls `props.render(...)`, so a missing or non-callable render prop throws `TypeError: props.render is not a function`. The JSX check requires a `render` prop whose value is a function. A spread that cannot be resolved leaves the check unresolved. |
| RHF-002 | Reproduced | [`useController`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) destructures its props argument, so a missing or nullish argument throws `TypeError: Cannot destructure property 'name' of 'props' as it is undefined.` The selector reports a missing or nullish first argument. |
| RHF-003 | Reproduced | [`useFieldArray`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) destructures its props argument in the same way and throws `TypeError: Cannot read properties of undefined (reading 'control')`. |
| RHF-004 | Manifest | [`package.json`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) declares Node.js 18.0.0 or newer. The check compares declared semver ranges. A missing declaration is inapplicable and an unrecognized range is unresolved. |

## Synthetic examples

The snippets import `Controller`, `useController` and `useFieldArray` from `react-hook-form`. JSX examples live in a `.tsx` file.

| API | Violation | Valid neighbor | Unresolved |
| --- | --- | --- | --- |
| `<Controller>` | `<Controller name="x" />` | `<Controller name="x" render={({ field }) => <input {...field} />} />` | `<Controller name="x" {...props} />` |
| `useController` | `useController()` | `useController({ name: 'x' })` | `useController(readProps())` |
| `useFieldArray` | `useFieldArray()` | `useFieldArray({ name: 'items' })` | `useFieldArray(readProps())` |
| Node range | `16.x` | `>=18` | `vendor-runtime` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Provider context | Report `useFormContext()`, `useWatch({ name })`, `useController({ name })` or `useFieldArray({ name })` when no enclosing `FormProvider` supplies `control`. The engine does not track provider ancestry. |
| Required `control` field | Require `control` only when no provider is in scope. There is no context-aware condition. `name` is covered by RHF-010, RHF-011 and RHF-012. |
| Spread provider props | Require `<FormProvider {...methods}>` to receive the form methods. The JSX check sees a spread as opaque and cannot require that specific fields are provided by it. |
| Returned form methods | Track `register`, `handleSubmit`, `get` and `set` on the object returned by `useForm`. The engine does not model return object shapes. |

## Option and field-path rules

The rules below were run with react-hook-form 7.93.0. RHF-010 and RHF-012 block,
because a missing name throws while rendering. The others are advisory: the form
still runs with every reported value, only the option has no effect or another
effect than intended. Upstream has no test for the two errors.

| Rule | Status | Detail |
| --- | --- | --- |
| RHF-005 | Document (advisory) | `UseFormProps.mode` is `Mode = keyof typeof VALIDATION_MODE`; `VALIDATION_MODE` has exactly `onBlur`, `onChange`, `onSubmit`, `onTouched` and `all`. Any other value behaves like `onSubmit`. `checks` on argument 0 field `mode` with `oneOf` and `allowMissing` flags only literal values outside the enum. [Source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) · [constants](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/constants.ts#L10-L16). |
| RHF-006 | Document (advisory) | `reValidateMode` is `Exclude<Mode, 'onTouched' | 'all'>`, so only `onChange`, `onBlur` and `onSubmit` are valid. Any other value behaves like `onSubmit`. [Source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123). |
| RHF-007 | Document (advisory) | `criteriaMode` is `CriteriaMode = 'firstError' | 'all'`. Any other value behaves like `firstError`. [Source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63). |
| RHF-008 | Document (advisory) | `UseFormProps` is a `Partial<{ … }>` with exactly 17 keys: `mode`, `disabled`, `reValidateMode`, `defaultValues`, `values`, `errors`, `resetOptions`, `resolver`, `context`, `shouldFocusError`, `shouldUnregister`, `shouldUseNativeValidation`, `progressive`, `criteriaMode`, `delayError`, `formControl`, `validate`. `expect: "allowedKeys"` over that list flags object literals with unknown keys; `useForm()` with no argument and spread option bags are inapplicable/unresolved rather than findings. [Source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141). |
| RHF-009 | Document (advisory) | `disabled`, `shouldFocusError`, `shouldUnregister`, `shouldUseNativeValidation` and `progressive` are `boolean` in `UseFormProps`; the option logic reads them by truthiness, so `'false'` counts as true; `disabled: 'false'` submits `{}`. `null` and `0` count as false. [Source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133). |
| RHF-010 | Reproduced | `<Controller>` forwards its props to `useController` (`props.render(useController(props))`), which calls `name.split('.')` while rendering. A missing or null name throws `TypeError: Cannot read properties of undefined (reading 'split')`, another type throws `TypeError: name.split is not a function`. An empty string runs, so the check requires a string and not a non-empty one. [Source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) · [source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L18-L25). |
| RHF-011 | Document (advisory) | `UseFieldArrayProps` declares `name` as required (`FieldArrayPath`); `useFieldArray` destructures `name` and calls `control._getFieldArray(name)`. Without a name the hook runs and stores the rows under the key `undefined`. `checks` on argument 0 field `name` with `nonEmptyString`. [Source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17). |
| RHF-012 | Reproduced | `useController` destructures `name` and passes it to `isNameInFieldArray`, which calls `name.split('.')`. A missing or null name throws the same errors as RHF-010. `checks` on argument 0 field `name` with `string`; an empty string runs. [Source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) · [source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9). |

### Smoke matrix

Every rule was smoke-tested against the
real `analyze()` engine with a violating fixture, a valid neighbour and an
unresolved/edge fixture (12 rules × 3 cases = 36 fixtures, all passing):

| Rule | Invalid input | Valid neighbour | Unresolved / edge input |
| --- | --- | --- | --- |
| RHF-005 | `useForm({ mode: 'sometimes' })` | `useForm({ mode: 'onChange' })`, `useForm()` | `useForm(options)` identifier |
| RHF-006 | `useForm({ reValidateMode: 'onTouched' })` | `useForm({ reValidateMode: 'onBlur' })` | `useForm(options)` identifier |
| RHF-007 | `useForm({ criteriaMode: 'allErrors' })` | `useForm({ criteriaMode: 'all' })` | `useForm(options)` identifier |
| RHF-008 | `useForm({ defaultNames: {} })` | `useForm({ mode: 'onChange', defaultValues: { email: '' }, shouldFocusError: true, criteriaMode: 'all', delayError: 500 })` | `useForm({ ...options, mode: 'onChange' })` spread (opaque) |
| RHF-009 | `useForm({ shouldFocusError: 'no' })` | `useForm({ shouldFocusError: false, shouldUnregister: true, progressive: false })` | `useForm(options)` identifier |
| RHF-010 | `<Controller control={control} render={…} />` | `<Controller name="email" control={control} render={…} />` | `<Controller name={name} control={control} render={…} />` |
| RHF-011 | `useFieldArray({ control })` | `useFieldArray({ control, name: 'items' })` | `useFieldArray({ control, name })` |
| RHF-012 | `useController({ control })` | `useController({ name: 'email', control })` | `useController({ name, control })` |

RHF-001 to RHF-004 use these fixtures: `<Controller name="x" />`
(RHF-001), `useController()` (RHF-002), `useFieldArray()` (RHF-003) and
`engines.node: "16.x"` (RHF-004). Note that `useController()` and
`useFieldArray()` with no argument report both the presence rule
(RHF-002/RHF-003) and the `name` rule (RHF-012/RHF-011), because the missing
props object also lacks `name`.

### Deferred / deliberately omitted (zero-false-positive decisions)

| Contract | Why no deterministic rule was added | Pinned source |
| --- | --- | --- |
| `<Controller name={fieldName} />`, `useController({ name })`, `useFieldArray({ name })` | Dynamic field names are identifiers; the `name` checks report them as unresolved rather than findings. | https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/controller.ts#L35-L40 |
| `useForm({ resolver })` must be a function | The dominant valid form `resolver: zodResolver(schema)` is a call expression that resolves to unknown, so a `function` check would report gaps on almost every real form; documented as RHF-BP-011/012. | https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L128-L128 |
| `useForm({ defaultValues })` must be a plain object | `defaultValues` is routinely an AsyncDefaultValues function or a variable; a `plainObject` check would flag the documented async function form. | https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L124-L124 |
| `FormProvider` requires `control` (or full methods) | `<FormProvider {...methods}>` is the canonical usage and the spread is opaque to the JSX checker (existing engine gap row "Spread provider props"). | https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFormContext.tsx#L49-L49 |
| `useWatch`/`useController`/`useFieldArray` require a provider or `control` | Provider ancestry is not tracked by the engine (existing engine gap row "Provider context"). | https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useWatch.ts#L121-L124 |
| `devtools` `DevTool` without `control`/`FormProvider` throws | The throw depends on React context at render time, not on call-site arguments. | https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/devtools/devTool.tsx#L175-L183 |
| Resolver error shapes (`zodResolver`/`valibotResolver`) | Resolver packages are outside this pack's dependency scope and their outputs are runtime values; covered by RHF-BP-011 and best practice guidance. | https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L128-L128 |

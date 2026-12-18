# Release evidence for 7.93.0

The npm release [7.93.0](https://registry.npmjs.org/react-hook-form/7.93.0) publishes no `gitHead`, so the pin is the annotated GitHub tag `v7.93.0`, peeled to commit [`8caeef907b70da5d7ab3444c77db41b3be2f9454`](https://github.com/react-hook-form/react-hook-form/commit/8caeef907b70da5d7ab3444c77db41b3be2f9454). `package.json` at that commit declares version 7.93.0.

| Rule | Status | Detail |
| --- | --- | --- |
| RHF-001 | Hold | [`Controller`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) calls `props.render(...)`, so a missing or non-callable render prop throws. The JSX check requires a `render` prop whose value is a function. A spread that cannot be resolved leaves the check unresolved. |
| RHF-002 | Hold | [`useController`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) destructures its props argument, so a missing or nullish argument throws. The selector reports a missing or nullish first argument. |
| RHF-003 | Hold | [`useFieldArray`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) destructures its props argument in the same way. |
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
| Required `control` / `name` fields | Require `control` only when no provider is in scope, and require `name` on `useController` and `useFieldArray` calls. Field checks exist for plain calls, but there is no context-aware condition. |
| Spread provider props | Require `<FormProvider {...methods}>` to receive the form methods. The JSX check sees a spread as opaque and cannot require that specific fields are provided by it. |
| Returned form methods | Track `register`, `handleSubmit`, `get` and `set` on the object returned by `useForm`. The engine does not model return object shapes. |

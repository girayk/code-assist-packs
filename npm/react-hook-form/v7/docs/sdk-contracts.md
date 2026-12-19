# react-hook-form v7 — SDK & API contract inventory (engine-independent)

Pinned: **react-hook-form 7.94.0**, upstream `react-hook-form/react-hook-form` @
`236477d0660dc03c99f8f194a0c3399dce7fe229` (annotated tag `v7.94.0`). The pack
itself stays at `version: 7.93.0` with its original `RHF-001..004` rules; the
rows below describe the 7.9x line and are release-accurate for 7.94.0 (the new
rules cite `evidenceVersion: "7.94.0"`).

This is a complete, engine-independent inventory of published API contracts,
runtime throws, TypeScript-enforced option shapes and behaviour notes for
react-hook-form 7. It is written for the engine team to implement checks in
parallel and for AI agents to avoid real bugs. **No contract here was dropped or
censored because of what the current AST engine supports.** Every permalink was
verified against the pinned checkout (path exists, anchor in range).

Severity legend: **throw** = runtime exception; **type** = TypeScript contract
only (silently ignored at runtime when bypassed); **behavior** = documented
behaviour; **API** = documented contract not enforced at runtime.

Mapping: rows covered by a deterministic rule name the rule id (`RHF-0xx`); the
rest are candidates with the engine gap recorded in [evidence.md](evidence.md).

## A. useForm and UseFormProps

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 1 | `useForm<FormValues>(props?)` creates the form instance | `const { register, handleSubmit } = useForm<FormValues>()` | API: methods are stable for the component lifetime | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/useForm.ts#L51-L51 · https://react-hook-form.com/docs/useform.md |
| 2 | `mode` accepts five validation triggers | `useForm({ mode: 'sometimes' })` | type: `Mode = keyof VALIDATION_MODE` (RHF-005) | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/types/form.ts#L51-L53 · https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/constants.ts#L10-L16 |
| 3 | `reValidateMode` excludes `onTouched` and `all` | `useForm({ reValidateMode: 'onTouched' })` | type: `Exclude<Mode, 'onTouched' \| 'all'>` (RHF-006) | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/types/form.ts#L123-L123 |
| 4 | `criteriaMode` is `firstError` or `all` | `useForm({ criteriaMode: 'allErrors' })` | type: `CriteriaMode` (RHF-007) | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/types/form.ts#L63-L63 · https://react-hook-form.com/docs/useform/formstate.md |
| 5 | Only documented `UseFormProps` keys are read | `useForm({ defaultNames: {} })` | type: unknown keys are ignored at runtime (RHF-008) | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/types/form.ts#L116-L140 |
| 6 | Boolean options: `disabled`, `shouldFocusError`, `shouldUnregister`, `shouldUseNativeValidation`, `progressive` | `useForm({ shouldFocusError: 'no' })` | type: boolean options read by truthiness (RHF-009) | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/types/form.ts#L130-L133 |
| 7 | `defaultValues` may be a value or an async function | `useForm({ defaultValues: loadUser })` | behavior: async defaults are awaited during initialisation | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/types/form.ts#L124-L124 · https://react-hook-form.com/docs/useform.md |
| 8 | `resolver` is `(values, context, options) => { values, errors }` | `useForm({ resolver: zodResolver(schema) })` | API: resolver replaces per-field validation | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/types/form.ts#L128-L128 · https://react-hook-form.com/integrations/resolvers.md |
| 9 | `context` is forwarded to the resolver | `useForm({ resolver, context: { user } })` | API: second resolver argument | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/types/form.ts#L129-L129 · https://react-hook-form.com/integrations/zod.md |
| 10 | `shouldUnregister` toggles value retention for unmounted inputs | `useForm({ shouldUnregister: true })` | behavior: effect watches the prop and unregisters inputs | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/useForm.ts#L214-L218 · https://react-hook-form.com/docs/useform.md |

## B. Field registration

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 11 | `register(name, options?)` returns `{ name, ref, onChange, onBlur }` props | `<input {...register('email')} />` | API: uncontrolled registration | https://react-hook-form.com/docs/useform/register.md |
| 12 | Built-in rules: `required`, `min`, `max`, `minLength`, `maxLength`, `pattern`, `validate`, `valueAsNumber`, `valueAsDate`, `setValueAs`, `disabled`, `deps` | `register('age', { valueAsNumber: true, min: 18 })` | API: rule values yield the error message | https://react-hook-form.com/docs/useform/register.md |
| 13 | `validate` may be a function, a map of functions or return a Promise | `register('username', { validate: async (v) => ok(v) \|\| 'taken' })` | API: async rules are awaited before submit | https://react-hook-form.com/docs/useform/register.md · https://react-hook-form.com/docs/useform/trigger.md |
| 14 | `unregister(name)` removes the field and its value | `unregister('nickname')` | API: pass `{ keepValue: true }` to keep the value | https://react-hook-form.com/docs/useform/unregister.md |
| 15 | `setValue(name, value, options?)` updates programmatically | `setValue('email', 'a@b.c', { shouldDirty: true })` | API: `shouldValidate`/`shouldDirty`/`shouldTouch` control side effects | https://react-hook-form.com/docs/useform/setvalue.md |
| 16 | `getValues(name?)` reads current values without subscribing | `const all = getValues()` | API: imperative read, no re-render | https://react-hook-form.com/docs/useform/getvalues.md |
| 17 | `watch(name?)` subscribes the calling component | `const email = watch('email')` | behavior: re-renders the component that calls it; `useWatch` isolates | https://react-hook-form.com/docs/useform/watch.md · https://react-hook-form.com/docs/usewatch.md |

## C. Controller and useController

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 18 | `<Controller name control? render rules? defaultValue? shouldUnregister? disabled? />` | `<Controller name="x" control={control} render={({ field }) => <Input {...field} />} />` | API: JSX wrapper around `useController` | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/controller.tsx#L18-L25 · https://react-hook-form.com/docs/usecontroller/controller.md |
| 19 | `render` receives `{ field, fieldState, formState }` and must return a React element | `render={({ field, fieldState }) => …}` | type: `ControllerProps.render` is required (RHF-001 advisory) | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/types/controller.ts#L82-L96 |
| 20 | `useController(props)` requires a props object | `useController()` | throw: destructuring an undefined props object (RHF-002 advisory) | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/useController.ts#L44-L61 |
| 21 | `name` is required on `useController`/`Controller` | `useController({ control })` | type: required `FieldPath` (RHF-012/RHF-010 advisory) | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/types/controller.ts#L35-L40 |
| 22 | `control` is optional when a `FormProvider` is in scope | `useController({ name: 'x' })` inside provider | behavior: falls back to `useFormControlContext()` | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/useController.ts#L44-L53 · https://react-hook-form.com/docs/useformcontext.md |
| 23 | `field` contains `value, onChange, onBlur, name, ref` | `<MaskedInput {...field} />` | API: spread onto the controlled input | https://react-hook-form.com/docs/usecontroller/controller.md |
| 24 | `useController` returns `{ field, fieldState, formState }` | `const { field, fieldState } = useController({ name, control })` | API: same shape as the Controller render props | https://react-hook-form.com/docs/usecontroller.md |

## D. useFieldArray and useWatch

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 25 | `useFieldArray(props)` requires a props object | `useFieldArray()` | throw: destructuring an undefined props object (RHF-003 advisory) | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/useFieldArray.ts#L78-L85 |
| 26 | `useFieldArray({ name })` requires the array path | `useFieldArray({ control })` | type: required `FieldArrayPath` (RHF-011 advisory) | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/types/fieldArray.ts#L6-L17 |
| 27 | `fields` carry a stable `id` for React keys | `fields.map((field, i) => <input key={field.id} … />)` | API: `id` survives reorder/remove; `keyName` changes the property | https://react-hook-form.com/docs/usefieldarray.md · https://react-hook-form.com/docs/usefieldarray/fieldarray.md |
| 28 | Array actions: `append`, `prepend`, `insert`, `swap`, `move`, `update`, `replace`, `remove` | `append({ name: '' })`, `remove(index)` | API: all mutate the registered array in form state | https://react-hook-form.com/docs/usefieldarray.md |
| 29 | `useWatch({ control, name?, exact?, compute?, defaultValue?, disabled? })` isolates subscriptions | `const country = useWatch({ control, name: 'country' })` | API: only the component calling the hook re-renders | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/useWatch.ts#L121-L124 · https://react-hook-form.com/docs/usewatch.md |
| 30 | `useWatch()` without props reads the whole form from `FormProvider` | `const values = useWatch()` | API: `control` defaults to the provider form control | https://react-hook-form.com/docs/usewatch.md |
| 31 | `useLens` lives in the separate `@hookform/lenses` package | `import { useLens } from '@hookform/lenses'` | API: type-safe nested field scoping; not part of react-hook-form | https://react-hook-form.com/docs/uselens.md |

## E. FormProvider, useFormContext and useFormState

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 32 | `FormProvider` puts the form methods in React context | `<FormProvider {...methods}><Fields /></FormProvider>` | API: provider value is the `useForm` return object | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/useFormContext.tsx#L49-L49 · https://react-hook-form.com/docs/formprovider.md |
| 33 | `useFormContext<FormValues>()` reads the methods from context | `const { register } = useFormContext<FormValues>()` | behavior: returns the provider value; null outside a provider | https://react-hook-form.com/docs/useformcontext.md |
| 34 | `useFormState({ control, name?, disabled?, exact? })` isolates formState subscriptions | `const { isDirty } = useFormState({ control })` | API: subscribes only to the flags read | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/useFormState.ts#L25-L41 · https://react-hook-form.com/docs/useformstate.md |
| 35 | `<FormState.Subscribe>` and `<FormState>` render form state without re-rendering the form | `<FormState.Subscribe subscribe={{ dirty: true }}>{(f) => …}</FormState.Subscribe>` | API: subscription-based rendering | https://github.com/react-hook-form/react-hook-form/blob/236477d0660dc03c99f8f194a0c3399dce7fe229/src/formState.tsx#L1-L40 · https://react-hook-form.com/docs/useformstate/formstate.md |
| 36 | `<ErrorMessage errors={errors} name="email" render={…} />` renders a field error | `<ErrorMessage errors={errors} name="email" render={({ message }) => <p>{message}</p>} />` | API: helper component over `errors` paths | https://react-hook-form.com/docs/useformstate/errormessage.md |

## F. Errors, reset and validation integrations

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 37 | `errors` is a nested object mirroring field paths | `errors.email?.message`, `errors.items?.[0]?.name?.message` | API: `root` holds form-level errors | https://react-hook-form.com/docs/useform/formstate.md |
| 38 | `handleSubmit(onValid, onInvalid?)` validates before calling | `<form onSubmit={handleSubmit(onSubmit, onError)}>` | API: returns a Promise resolving after validation | https://react-hook-form.com/docs/useform/handlesubmit.md |
| 39 | `setError(name, { type, message })` / `clearErrors(name?)` manage manual errors | `setError('email', { type: 'server', message })` | API: `root.server` for form-level errors | https://react-hook-form.com/docs/useform/seterror.md · https://react-hook-form.com/docs/useform/clearerrors.md |
| 40 | `reset(values?, options?)` / `resetField(name, options?)` restore values | `reset(serverData)`, `resetField('email')` | behavior: `reset()` reverts to `defaultValues`; options keep selected state | https://react-hook-form.com/docs/useform/reset.md · https://react-hook-form.com/docs/useform/resetfield.md |
| 41 | `trigger(name?)` validates on demand | `const ok = await trigger(['firstName', 'lastName'])` | API: resolves to a boolean | https://react-hook-form.com/docs/useform/trigger.md |
| 42 | Resolvers integrate schemas as the validation source | `zodResolver(schema)`, `valibotResolver(schema)`, `yupResolver(schema)` from `@hookform/resolvers` | API: resolver replaces per-field rules; schema context flows through `useForm({ context })` | https://react-hook-form.com/integrations/resolvers.md · https://react-hook-form.com/integrations/zod.md · https://react-hook-form.com/ts.md |

# Release evidence for 1.33.6

| Rule | Status | Detail |
| --- | --- | --- |
| TQ-FORM-001 | Hold | `useForm` takes an optional options object and spreads it into the core `FormApi`. The release test renders a form with default values successfully. Omitted options stay valid through `allowMissing`. [Source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) and [upstream assertion](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/tests/useForm.test.tsx#L12-L50). |
| TQ-FORM-002 | Hold | `useField` reads `opts.form` and `opts.name` while initializing state, so a missing options object fails. The release tests exercise the same options path through the `form.Field` wrapper rather than calling `useField` directly, so the contract stays advisory. [Source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useField.tsx#L139-L170) and [upstream assertion](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/tests/useField.test.tsx#L14-L50). |
| TQ-FORM-003 | Hold | The core field options declare `form` and `name` as required properties, and the `FieldApi` constructor copies both from the options. The release test supplies both through `form.Field`. [Source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FieldApi.ts#L609-L640) and [upstream assertion](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/tests/useField.test.tsx#L14-L50). |
| TQ-FORM-004 | Hold | The standalone `Field` component forwards its remaining props to `useField`, so it needs the same `form` and `name` props. `form.Field` binds the form itself and is outside this selector. [Source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useField.tsx#L645-L705) and [upstream assertion](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/tests/useField.test.tsx#L14-L50). |
| TQ-FORM-005 | Hold | `createFormHook` destructures its single options parameter, so a non-object argument fails. The release test passes one object with contexts and component maps. [Source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) and [upstream assertion](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/tests/createFormHook.test.tsx#L34-L44). |
| TQ-FORM-006 | Hold | `CreateFormHookProps` declares `fieldComponents`, `fieldContext`, `formComponents` and `formContext` without optionality, and the hook reads the contexts when rendering. The release test supplies all four. [Source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) and [upstream assertion](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/tests/createFormHook.test.tsx#L34-L44). |
| TQ-FORM-007 | Hold | `formOptions` returns its input unchanged; the value is compile-time inference. The core release test spreads the result into a `FormApi` and asserts the default values. [Source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/formOptions.ts#L23-L72) and [upstream assertion](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/tests/formOptions.spec.ts#L11-L24). |

## Additional upstream evidence

- [Public export surface](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/index.ts#L1-L11): the entry re-exports `form-core`, re-exports `useSelector` and `useStore` from `@tanstack/react-store`, and exports the local hooks and `Field`.
- [useForm reference signature](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/reference/functions/useForm.md#L6-L8) marks the options parameter optional; the [useField signature](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/reference/functions/useField.md#L6-L8) and the [createFormHook signature](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/reference/functions/createFormHook.md#L6-L8) require their parameter.
- [Package identity](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/package.json#L1-L4) matches the pinned release.

## Synthetic examples

The [pack selectors](../pack.json) use the named public imports. Each row gives an invalid input, a valid neighbor, and an unresolved input. `input()` represents an opaque value. The shared fixture binds `form` to `new FormApi({})` and supplies placeholder context objects so presence stays resolvable; real `createFormHookContexts()` results remain unresolved.

| API | Rule | Invalid | Valid | Unresolved |
| --- | --- | --- | --- | --- |
| `useForm` | TQ-FORM-001 | `useForm([])` | `useForm({ defaultValues: { name: '' } })` | `useForm(input())` |
| `useField` | TQ-FORM-002 | `useField([])` | `useField({ form: form, name: 'first' })` | `useField(input())` |
| `useField` | TQ-FORM-003 | `useField({ name: 'first' })` | `useField({ form: new FormApi({}), name: 'first' })` | `useField(input())` |
| `Field` | TQ-FORM-004 | `<Field name="first" />` | `<Field form={new FormApi({})} name="first" children={() => null} />` | `<Field {...input()} />` |
| `createFormHook` | TQ-FORM-005 | `createFormHook([])` | `createFormHook({ fieldContext: {}, formContext: {}, fieldComponents: {}, formComponents: {} })` | `createFormHook(input())` |
| `createFormHook` | TQ-FORM-006 | `createFormHook({ fieldComponents: {}, formComponents: {} })` | `createFormHook({ fieldContext: {}, formContext: {}, fieldComponents: {}, formComponents: {} })` | `createFormHook(input())` |
| `formOptions` | TQ-FORM-007 | `formOptions([])` | `formOptions({ defaultValues: { name: '' } })` | `formOptions(input())` |

## Deferred

| Candidate | Reason |
| --- | --- |
| `mergeForm` arguments | The deep merge helper explicitly accepts `null` and `undefined` for both the base form and the state, so an object contract would reject valid calls. [Implementation](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/mergeForm.ts#L14-L27). |
| `useStore` / `useSelector` | Re-exported from `@tanstack/react-store`; the argument contract belongs to that package's pinned release, not to this one. |
| `Subscribe` | Not a top-level export of this release; it is a member of the form API returned by `useForm`, which the current selectors do not resolve. |
| `engines.node` compatibility | The published `package.json` declares no `engines` field, so there is no supported range to compare. |
| Removed v0 APIs | No migration guide or explicit removal list ships with this release line; no symbol was verified absent against an official statement, so no `prohibit` rule was added. |
| Effective form options | Follow `formOptions` results, `form.Field` binding and `createFormHook` defaults before requiring individual option fields beyond `form` and `name`. |
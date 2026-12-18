# Release evidence for 9.3.1

| Rule | Status | Detail |
| --- | --- | --- |
| TQ-TABLE-001 | Hold | `useTable` spreads its options and reads `tableOptions.features` while constructing the table, so a missing options object fails. The release test renders a controlled table with an options object successfully; no rejection test ships with the release, so the contract stays advisory. [Source](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) and [upstream assertion](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/tests/useTable.test.tsx#L86-L101). |
| TQ-TABLE-002 | Hold | The migration guide declares `features` a new required table option. The hook still injects the React reactivity feature when the option is omitted, so the check stays advisory and follows the documented requirement rather than a runtime throw. [Source](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) and [upstream assertion](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/tests/useTable.test.tsx#L86-L101). |
| TQ-TABLE-003 | Hold | `tableOptions` returns its input unchanged; the overloads only preserve inference. The migration guide documents the object form and composition by spreading. [Source](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableOptions.ts#L109-L111) and [guide usage](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L774-L803). |
| TQ-TABLE-004 | Hold | `createTableHook` destructures its single options parameter with defaults for the contexts, so a non-object argument fails while an empty object stays valid. The release test passes one object with features, contexts and component maps. [Source](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/createTableHook.tsx#L704-L723) and [upstream assertion](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/tests/createTableHook.test.tsx#L40-L49). |
| TQ-TABLE-005 | Document | The migration guide explicitly renames `useReactTable` to `useTable`. The published main entry exports neither `useReactTable` nor the legacy hook; `useLegacyTable` lives only in the separate `@tanstack/react-table/legacy` entry. [Source](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) and [export surface](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/index.ts#L1-L7). |
| TQ-TABLE-006 | Document | The migration guide moves the v8 row-model getters to the legacy entry and maps each one to a `create*RowModel` factory registered on `tableFeatures`. The published main entry and `table-core` export list contain none of the nine getters. [Source](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) and [factory mapping](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L210). |
| TQ-TABLE-007 | Document | The package declares `engines.node` as `>=20`; the manifest rule compares the consumer declaration with that range. [Source](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37). |

## Additional upstream evidence

- [Public export surface](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/index.ts#L1-L7): the entry re-exports `table-core` and the local `FlexRender`, `Subscribe`, `createTableHook`, `createTableHookContexts` and `useTable` modules.
- [Package identity](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L1-L4) matches the pinned release.

## Synthetic examples

The [pack selectors](../pack.json) use the named public imports. Each row gives an invalid input, a valid neighbor, and an unresolved input. `input()` represents an opaque value.

| API | Rule | Invalid | Valid | Unresolved |
| --- | --- | --- | --- | --- |
| `useTable` | TQ-TABLE-001 | `useTable([])` | `useTable({ features: {}, columns: [], data: [] })` | `useTable(input())` |
| `useTable` | TQ-TABLE-002 | `useTable({ columns: [], data: [] })` | `useTable({ features: {}, columns: [], data: [] })` | `useTable(input())` |
| `tableOptions` | TQ-TABLE-003 | `tableOptions([])` | `tableOptions({ data: [] })` | `tableOptions(input())` |
| `createTableHook` | TQ-TABLE-004 | `createTableHook([])` | `createTableHook({ features: {} })` | `createTableHook(input())` |
| `useReactTable` | TQ-TABLE-005 | `useReactTable({})` | `useTable({ features: {}, columns: [], data: [] })` | `input()({})` |
| `getCoreRowModel` | TQ-TABLE-006 | `getCoreRowModel()` | `createCoreRowModel()` | `input()()` |

## Deferred

| Candidate | Reason |
| --- | --- |
| `flexRender` arguments | The implementation explicitly returns `null` for a `null` or `undefined` template, so a presence or object contract would reject valid calls. [Implementation](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/FlexRender.tsx#L16-L23). |
| `FlexRender` prop exclusivity | The component documents that only one of `cell`, `header` or `footer` may be passed, but it returns `null` gracefully and the engine's pairwise truthiness tests cannot express a three-way choice. |
| `createColumnHelper` / `createTableHookContexts` | Both are called without runtime arguments in this release; there is no argument contract to check. |
| `create*RowModel` factories | The v9 factories are called without arguments and registered on `tableFeatures`; their placement is a relation check beyond the current selectors. |
| Legacy entry contracts | `@tanstack/react-table/legacy` keeps the deprecated v8-style API; its contracts need a separate consumer binding for that entry. |
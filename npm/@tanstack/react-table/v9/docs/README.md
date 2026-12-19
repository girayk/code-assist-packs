# TanStack React Table

The [pack](../pack.json) pins **@tanstack/react-table 9.3.1** at its npm provenance commit `95c4768496c07b45b1e65d8e33c3291ac66eae9b` ([package manifest](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L1-L4)). The release declares `engines.node >=20` ([manifest](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37)) and ships ESM-only builds with a separate `./legacy` entry ([exports](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L1-L4)).

## Deterministic checks (13 rules)

**Blocking (4)**

| Rule | Contract |
| --- | --- |
| TQ-TABLE-005 | `useReactTable` was renamed to `useTable` in v9; calling the old hook from the main entry is blocked. |
| TQ-TABLE-006 | The nine v8 `get*RowModel` factories left the main entry; row models are registered on `tableFeatures`. |
| TQ-TABLE-007 | Consumer `engines.node` must overlap the published `>=20` range (manifest declaration). |
| TQ-TABLE-012 | `useLegacyTable` / `legacyCreateColumnHelper` exist only in `@tanstack/react-table/legacy`, never in the main entry. |

**Advisory (9)**

| Rule | Contract |
| --- | --- |
| TQ-TABLE-001 | `useTable` requires a table options object. |
| TQ-TABLE-002 | V9 tables must declare their features explicitly (`features` option). |
| TQ-TABLE-003 | `tableOptions` expects a table options object. |
| TQ-TABLE-004 | `createTableHook` requires one options object. |
| TQ-TABLE-008 | `tableFeatures(...)` takes one features object and returns it unchanged. |
| TQ-TABLE-009 | `useTable` options must not use the removed v8 row-model getter options or `onStateChange`. |
| TQ-TABLE-010 | `useLegacyTable` from `@tanstack/react-table/legacy` requires a v8-style options object. |
| TQ-TABLE-011 | `getRowId`, `getSubRows`, `getRowCanExpand` and `getIsRowExpanded` must be functions when provided. |
| TQ-TABLE-013 | `useTable`'s optional second argument (state selector) must be a function. |

Each blocking rule is backed by the published `engines` field, or by an explicit upstream removal/relocation documented in the v9 migration guide. Everything else is advisory. See [evidence.md](evidence.md) for the per-rule proof and [sdk-contracts.md](sdk-contracts.md) for the full contract inventory.

## Best practices (30 entries, 6 topics)

`core` (5, rendered inline), `column-defs-and-types` (5), `memoization-and-stability` (5), `sorting-filtering-pagination` (5), `server-side-tables` (5), `row-selection-and-virtualization` (5). Every entry carries an official-source URL, a severity, an `appliesTo` scope, a concrete `tsx`/`ts` example and an implementation checklist. Topics above the inline threshold are split into per-topic guides when the pack is rendered into a release guide.

## Scope notes

- Only the React adapter documentation is cited (`framework/react/**` and the framework-neutral `guide/**` pages). The Vue, Solid, Svelte, Angular, Lit, Alpine, Preact, Ember and Octane adapter pages describe the same core with different rendering idioms and are deliberately out of scope.
- The v9 `features` model is the main structural change: `tableFeatures({...})` registers feature modules, `create*RowModel()` factories and `filterFns`/`sortFns`/`aggregationFns` registries, and `stockFeatures` restores v8-like behaviour.
- Removed-API rules cover the main entry only; `@tanstack/react-table/legacy` still ships the deprecated v8 surface (`useLegacyTable`, `get*RowModel`, `legacyCreateColumnHelper`) for incremental migration.
- Engine gaps (contracts that cannot be expressed as zero-false-positive selectors, such as the `<FlexRender>` three-way prop choice and `table.getRow()` row-id lookup) are listed at the end of [sdk-contracts.md](sdk-contracts.md).

# Semkoo/niko-table-registry

The scan reported no problems. 76 of the 5,862 checks stayed open.

| | |
|---|---|
| Project | [Semkoo/niko-table-registry](https://github.com/Semkoo/niko-table-registry), "Niko Table - Nobody's table, everyone's solution. Advanced React table components built for use with Shadcn" |
| Commit | [`38b41a7`](https://github.com/Semkoo/niko-table-registry/tree/38b41a7f6692188781e502fcc0470132b9c7fe86) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,303 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5,862 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 5,580 | The code follows the rule |
| Open | 76 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 206 | The rule does not concern this place or the installed version |
| **Total** | **5,862** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Semkoo__niko-table-registry.csv.gz](Semkoo__niko-table-registry.csv.gz).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 63 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 13 | It is added in a way that the source does not show completely. |
| **Total** | **76** | |

<details>
<summary>All 76 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-002` | [src/registry/bases/aria/niko-table/components/data-table-aside.tsx:108](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/aria/niko-table/components/data-table-aside.tsx#L108) | A condition decides whether react#cloneElement runs |
| 2 | `REACT-002` | [src/registry/bases/base/niko-table/components/data-table-aside.tsx:108](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/base/niko-table/components/data-table-aside.tsx#L108) | A condition decides whether react#cloneElement runs |
| 3 | `REACT-002` | [src/registry/bases/base/niko-table/components/data-table-row-context-menu.tsx:69](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/base/niko-table/components/data-table-row-context-menu.tsx#L69) | A condition decides whether react#cloneElement runs |
| 4 | `REACT-002` | [src/registry/bases/radix/niko-table/components/data-table-aside.tsx:108](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/radix/niko-table/components/data-table-aside.tsx#L108) | A condition decides whether react#cloneElement runs |
| 5 | `REACT-002` | [src/registry/bases/radix/niko-table/components/data-table-row-context-menu.tsx:69](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/radix/niko-table/components/data-table-row-context-menu.tsx#L69) | A condition decides whether react#cloneElement runs |
| 6 | `REACT-002` | [src/registry/bases/ui-sdk/niko-table/components/data-table-aside.tsx:108](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/ui-sdk/niko-table/components/data-table-aside.tsx#L108) | A condition decides whether react#cloneElement runs |
| 7 | `REACT-002` | [src/registry/bases/ui-sdk/niko-table/components/data-table-row-context-menu.tsx:69](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/ui-sdk/niko-table/components/data-table-row-context-menu.tsx#L69) | A condition decides whether react#cloneElement runs |
| 8 | `REACT-007` | [src/components/markdown/live-preview/base-preview.tsx:57](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/components/markdown/live-preview/base-preview.tsx#L57) | A condition decides whether react#lazy runs |
| 9 | `REACT-009` | [src/registry/bases/aria/examples/niko-table/advanced-nuqs-state.tsx:1369](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/aria/examples/niko-table/advanced-nuqs-state.tsx#L1369) | A condition decides whether react#startTransition runs |
| 10 | `REACT-009` | [src/registry/bases/base/examples/niko-table/advanced-nuqs-state.tsx:1369](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/base/examples/niko-table/advanced-nuqs-state.tsx#L1369) | A condition decides whether react#startTransition runs |
| 11 | `REACT-009` | [src/registry/bases/radix/examples/niko-table/advanced-nuqs-state.tsx:1369](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/radix/examples/niko-table/advanced-nuqs-state.tsx#L1369) | A condition decides whether react#startTransition runs |
| 12 | `REACT-009` | [src/registry/bases/ui-sdk/examples/niko-table/advanced-nuqs-state.tsx:1369](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/ui-sdk/examples/niko-table/advanced-nuqs-state.tsx#L1369) | A condition decides whether react#startTransition runs |
| 13 | `REACT-011` | [src/registry/bases/aria/niko-table/grid/hooks/use-data-grid.ts:322](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/aria/niko-table/grid/hooks/use-data-grid.ts#L322) | Unresolved argument of react#useReducer |
| 14 | `REACT-011` | [src/registry/bases/base/niko-table/grid/hooks/use-data-grid.ts:322](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/base/niko-table/grid/hooks/use-data-grid.ts#L322) | Unresolved argument of react#useReducer |
| 15 | `REACT-011` | [src/registry/bases/radix/niko-table/grid/hooks/use-data-grid.ts:322](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/radix/niko-table/grid/hooks/use-data-grid.ts#L322) | Unresolved argument of react#useReducer |
| 16 | `REACT-011` | [src/registry/bases/ui-sdk/niko-table/grid/hooks/use-data-grid.ts:322](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/ui-sdk/niko-table/grid/hooks/use-data-grid.ts#L322) | Unresolved argument of react#useReducer |
| 17 | `REACT-DOM-003` | [src/registry/bases/aria/niko-table/components/data-table-row-context-menu.tsx:117](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/aria/niko-table/components/data-table-row-context-menu.tsx#L117) | A condition decides whether react-dom#createPortal runs |
| 18 | `RHF-001` | [src/components/ui/form.tsx:38](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller render |
| 19 | `RHF-010` | [src/components/ui/form.tsx:38](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller name |
| 20 | `TQ-QUERY-002` | [src/registry/bases/aria/examples/niko-table/drizzle-nuqs-state.tsx:1601](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/aria/examples/niko-table/drizzle-nuqs-state.tsx#L1601) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 21 | `TQ-QUERY-002` | [src/registry/bases/aria/examples/niko-table/drizzle-state.tsx:1485](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/aria/examples/niko-table/drizzle-state.tsx#L1485) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 22 | `TQ-QUERY-002` | [src/registry/bases/aria/examples/niko-table/server-side-nuqs-state.tsx:1384](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/aria/examples/niko-table/server-side-nuqs-state.tsx#L1384) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 23 | `TQ-QUERY-002` | [src/registry/bases/aria/examples/niko-table/server-side-state.tsx:1274](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/aria/examples/niko-table/server-side-state.tsx#L1274) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 24 | `TQ-QUERY-002` | [src/registry/bases/base/examples/niko-table/drizzle-nuqs-state.tsx:1601](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/base/examples/niko-table/drizzle-nuqs-state.tsx#L1601) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 25 | `TQ-QUERY-002` | [src/registry/bases/base/examples/niko-table/drizzle-state.tsx:1485](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/base/examples/niko-table/drizzle-state.tsx#L1485) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 26 | `TQ-QUERY-002` | [src/registry/bases/base/examples/niko-table/server-side-nuqs-state.tsx:1384](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/base/examples/niko-table/server-side-nuqs-state.tsx#L1384) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 27 | `TQ-QUERY-002` | [src/registry/bases/base/examples/niko-table/server-side-state.tsx:1274](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/base/examples/niko-table/server-side-state.tsx#L1274) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 28 | `TQ-QUERY-002` | [src/registry/bases/radix/examples/niko-table/drizzle-nuqs-state.tsx:1601](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/radix/examples/niko-table/drizzle-nuqs-state.tsx#L1601) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 29 | `TQ-QUERY-002` | [src/registry/bases/radix/examples/niko-table/drizzle-state.tsx:1485](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/radix/examples/niko-table/drizzle-state.tsx#L1485) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 30 | `TQ-QUERY-002` | [src/registry/bases/radix/examples/niko-table/server-side-nuqs-state.tsx:1384](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/radix/examples/niko-table/server-side-nuqs-state.tsx#L1384) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 31 | `TQ-QUERY-002` | [src/registry/bases/radix/examples/niko-table/server-side-state.tsx:1274](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/radix/examples/niko-table/server-side-state.tsx#L1274) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 32 | `TQ-QUERY-002` | [src/registry/bases/ui-sdk/examples/niko-table/drizzle-nuqs-state.tsx:1601](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/ui-sdk/examples/niko-table/drizzle-nuqs-state.tsx#L1601) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 33 | `TQ-QUERY-002` | [src/registry/bases/ui-sdk/examples/niko-table/drizzle-state.tsx:1485](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/ui-sdk/examples/niko-table/drizzle-state.tsx#L1485) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 34 | `TQ-QUERY-002` | [src/registry/bases/ui-sdk/examples/niko-table/server-side-nuqs-state.tsx:1384](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/ui-sdk/examples/niko-table/server-side-nuqs-state.tsx#L1384) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 35 | `TQ-QUERY-002` | [src/registry/bases/ui-sdk/examples/niko-table/server-side-state.tsx:1274](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/ui-sdk/examples/niko-table/server-side-state.tsx#L1274) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 36 | `TQ-TABLE-001` | [src/registry/bases/aria/niko-table/core/data-table-root.tsx:1042](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/aria/niko-table/core/data-table-root.tsx#L1042) | Unresolved argument of @tanstack/react-table#useTable |
| 37 | `TQ-TABLE-001` | [src/registry/bases/base/niko-table/core/data-table-root.tsx:1063](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/base/niko-table/core/data-table-root.tsx#L1063) | Unresolved argument of @tanstack/react-table#useTable |
| 38 | `TQ-TABLE-001` | [src/registry/bases/radix/niko-table/core/data-table-root.tsx:1063](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/radix/niko-table/core/data-table-root.tsx#L1063) | Unresolved argument of @tanstack/react-table#useTable |
| 39 | `TQ-TABLE-001` | [src/registry/bases/ui-sdk/niko-table/core/data-table-root.tsx:1042](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/ui-sdk/niko-table/core/data-table-root.tsx#L1042) | Unresolved argument of @tanstack/react-table#useTable |
| 40 | `TQ-TABLE-002` | [registry-base/\_\_tests\_\_/lib/build-faceted-options-pin-selected.test.tsx:43](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-base/__tests__/lib/build-faceted-options-pin-selected.test.tsx#L43) | Cannot verify @tanstack/react-table#useTable features |
| 41 | `TQ-TABLE-002` | [registry-base/\_\_tests\_\_/lib/render-cell-content.test.tsx:48](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-base/__tests__/lib/render-cell-content.test.tsx#L48) | Cannot verify @tanstack/react-table#useTable features |
| 42 | `TQ-TABLE-002` | [registry-base/\_\_tests\_\_/lib/render-cell-content.test.tsx:59](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-base/__tests__/lib/render-cell-content.test.tsx#L59) | Cannot verify @tanstack/react-table#useTable features |
| 43 | `TQ-TABLE-002` | [src/registry/bases/aria/niko-table/core/data-table-root.tsx:1042](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/aria/niko-table/core/data-table-root.tsx#L1042) | Cannot verify @tanstack/react-table#useTable features |
| 44 | `TQ-TABLE-002` | [src/registry/bases/base/niko-table/core/data-table-root.tsx:1063](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/base/niko-table/core/data-table-root.tsx#L1063) | Cannot verify @tanstack/react-table#useTable features |
| 45 | `TQ-TABLE-002` | [src/registry/bases/radix/niko-table/core/data-table-root.tsx:1063](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/radix/niko-table/core/data-table-root.tsx#L1063) | Cannot verify @tanstack/react-table#useTable features |
| 46 | `TQ-TABLE-002` | [src/registry/bases/ui-sdk/niko-table/core/data-table-root.tsx:1042](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/ui-sdk/niko-table/core/data-table-root.tsx#L1042) | Cannot verify @tanstack/react-table#useTable features |
| 47 | `TQ-TABLE-009` | [src/registry/bases/aria/niko-table/core/data-table-root.tsx:1042](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/aria/niko-table/core/data-table-root.tsx#L1042) | Cannot verify @tanstack/react-table#useTable getCoreRowModel, getFilteredRowModel, getSortedRowModel, getPaginationRowModel, getExpandedRowModel, getGroupedRowM |
| 48 | `TQ-TABLE-009` | [src/registry/bases/base/niko-table/core/data-table-root.tsx:1063](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/base/niko-table/core/data-table-root.tsx#L1063) | Cannot verify @tanstack/react-table#useTable getCoreRowModel, getFilteredRowModel, getSortedRowModel, getPaginationRowModel, getExpandedRowModel, getGroupedRowM |
| 49 | `TQ-TABLE-009` | [src/registry/bases/radix/niko-table/core/data-table-root.tsx:1063](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/radix/niko-table/core/data-table-root.tsx#L1063) | Cannot verify @tanstack/react-table#useTable getCoreRowModel, getFilteredRowModel, getSortedRowModel, getPaginationRowModel, getExpandedRowModel, getGroupedRowM |
| 50 | `TQ-TABLE-009` | [src/registry/bases/ui-sdk/niko-table/core/data-table-root.tsx:1042](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/ui-sdk/niko-table/core/data-table-root.tsx#L1042) | Cannot verify @tanstack/react-table#useTable getCoreRowModel, getFilteredRowModel, getSortedRowModel, getPaginationRowModel, getExpandedRowModel, getGroupedRowM |
| 51 | `TQ-TABLE-011` | [src/registry/bases/aria/niko-table/core/data-table-root.tsx:1042](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/aria/niko-table/core/data-table-root.tsx#L1042) | Cannot verify @tanstack/react-table#useTable getRowId, getSubRows, getRowCanExpand, getIsRowExpanded |
| 52 | `TQ-TABLE-011` | [src/registry/bases/base/niko-table/core/data-table-root.tsx:1063](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/base/niko-table/core/data-table-root.tsx#L1063) | Cannot verify @tanstack/react-table#useTable getRowId, getSubRows, getRowCanExpand, getIsRowExpanded |
| 53 | `TQ-TABLE-011` | [src/registry/bases/radix/niko-table/core/data-table-root.tsx:1063](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/radix/niko-table/core/data-table-root.tsx#L1063) | Cannot verify @tanstack/react-table#useTable getRowId, getSubRows, getRowCanExpand, getIsRowExpanded |
| 54 | `TQ-TABLE-011` | [src/registry/bases/ui-sdk/niko-table/core/data-table-root.tsx:1042](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/bases/ui-sdk/niko-table/core/data-table-root.tsx#L1042) | Cannot verify @tanstack/react-table#useTable getRowId, getSubRows, getRowCanExpand, getIsRowExpanded |
| 55 | `VITE-007` | [astro.config.mts:21](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/astro.config.mts#L21) | Unresolved argument of vite#loadEnv |
| 56 | `VITEST-002` | [registry-aria/\_\_tests\_\_/column-filter-options.test.tsx:27](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-aria/__tests__/column-filter-options.test.tsx#L27) | Unresolved argument of vitest#afterEach |
| 57 | `VITEST-002` | [registry-aria/\_\_tests\_\_/filter-boolean-value.test.tsx:25](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-aria/__tests__/filter-boolean-value.test.tsx#L25) | Unresolved argument of vitest#afterEach |
| 58 | `VITEST-002` | [registry-aria/\_\_tests\_\_/filter-clear-keyboard.test.tsx:14](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-aria/__tests__/filter-clear-keyboard.test.tsx#L14) | Unresolved argument of vitest#afterEach |
| 59 | `VITEST-002` | [registry-aria/\_\_tests\_\_/slider-filter-clear.test.tsx:15](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-aria/__tests__/slider-filter-clear.test.tsx#L15) | Unresolved argument of vitest#afterEach |
| 60 | `VITEST-002` | [registry-base/\_\_tests\_\_/clear-filter-exclude.test.tsx:85](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-base/__tests__/clear-filter-exclude.test.tsx#L85) | Unresolved argument of vitest#afterEach |
| 61 | `VITEST-002` | [registry-base/\_\_tests\_\_/column-groups-and-counts.test.tsx:64](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-base/__tests__/column-groups-and-counts.test.tsx#L64) | Unresolved argument of vitest#afterEach |
| 62 | `VITEST-002` | [registry-base/\_\_tests\_\_/filter-clear-keyboard.test.tsx:14](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-base/__tests__/filter-clear-keyboard.test.tsx#L14) | Unresolved argument of vitest#afterEach |
| 63 | `VITEST-002` | [registry-base/\_\_tests\_\_/filter-value-and-ids.test.tsx:31](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-base/__tests__/filter-value-and-ids.test.tsx#L31) | Unresolved argument of vitest#afterEach |
| 64 | `VITEST-002` | [registry-base/\_\_tests\_\_/grouped-rows.test.tsx:66](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-base/__tests__/grouped-rows.test.tsx#L66) | Unresolved argument of vitest#afterEach |
| 65 | `VITEST-002` | [registry-base/\_\_tests\_\_/lib/data-table-column-helper.test.tsx:50](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-base/__tests__/lib/data-table-column-helper.test.tsx#L50) | Unresolved argument of vitest#afterEach |
| 66 | `VITEST-002` | [registry-base/\_\_tests\_\_/slider-filter-typing.test.tsx:153](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-base/__tests__/slider-filter-typing.test.tsx#L153) | Unresolved argument of vitest#afterEach |
| 67 | `VITEST-002` | [registry-base/\_\_tests\_\_/sort-menu-sortable.test.tsx:62](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-base/__tests__/sort-menu-sortable.test.tsx#L62) | Unresolved argument of vitest#afterEach |
| 68 | `VITEST-002` | [registry-base/\_\_tests\_\_/table-features.test.tsx:133](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-base/__tests__/table-features.test.tsx#L133) | Unresolved argument of vitest#afterEach |
| 69 | `VITEST-002` | [registry-base/\_\_tests\_\_/triggers-render.test.tsx:44](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-base/__tests__/triggers-render.test.tsx#L44) | Unresolved argument of vitest#afterEach |
| 70 | `VITEST-002` | [registry-base/\_\_tests\_\_/whitespace-global-filter.test.tsx:65](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-base/__tests__/whitespace-global-filter.test.tsx#L65) | Unresolved argument of vitest#afterEach |
| 71 | `VITEST-002` | [registry-ui-sdk/\_\_tests\_\_/filter-boolean-value.test.tsx:25](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-ui-sdk/__tests__/filter-boolean-value.test.tsx#L25) | Unresolved argument of vitest#afterEach |
| 72 | `VITEST-002` | [registry-ui-sdk/\_\_tests\_\_/filter-clear-keyboard.test.tsx:14](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-ui-sdk/__tests__/filter-clear-keyboard.test.tsx#L14) | Unresolved argument of vitest#afterEach |
| 73 | `VITEST-002` | [registry-ui-sdk/\_\_tests\_\_/tree.test.tsx:24](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/registry-ui-sdk/__tests__/tree.test.tsx#L24) | Unresolved argument of vitest#afterEach |
| 74 | `VITEST-002` | [scripts/fixtures/smoke/date-filter.test.tsx:23](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/scripts/fixtures/smoke/date-filter.test.tsx#L23) | Unresolved argument of vitest#afterEach |
| 75 | `VITEST-002` | [scripts/fixtures/smoke/shapes.test.tsx:50](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/scripts/fixtures/smoke/shapes.test.tsx#L50) | Unresolved argument of vitest#afterEach |
| 76 | `VITEST-002` | [src/registry/\_\_tests\_\_/blocks-smoke.test.tsx:48](https://github.com/Semkoo/niko-table-registry/blob/38b41a7f6692188781e502fcc0470132b9c7fe86/src/registry/__tests__/blocks-smoke.test.tsx#L48) | Unresolved argument of vitest#afterEach |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 4,110 | 16 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 742 | 0 | 205 |
| `@testing-library/user-event` | 14.6.15 | 0 | 388 | 0 | 0 |
| `@tanstack/react-query` | 5.108.7 | 0 | 160 | 16 | 0 |
| `vitest` | 5.1.2 | 0 | 92 | 21 | 0 |
| `@tanstack/react-table` | 9.3.1 | 0 | 21 | 19 | 0 |
| `zod` | 4.6.7 | 0 | 32 | 0 | 0 |
| `playwright` | 1.66.0 | 0 | 14 | 0 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 6 | 0 | 1 |
| `astro` | 7.5.2 | 0 | 7 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 5 | 1 | 0 |
| `react-hook-form` | 7.93.0 | 0 | 1 | 2 | 0 |
| `vite` | 8.4.4 | 0 | 2 | 1 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **5,580** | **76** | **206** |

<details>
<summary>Results by rule (89 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 1 | 0 | 0 |
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 3 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 4 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 4 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 4 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 7 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 94 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 121 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 1 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 0 | 4 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 6 | 4 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 9 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 9 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 371 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 947 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 2,540 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 8 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 5 | 1 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 182 | 0 | 1 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 22 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 183 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 22 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 1 | 0 | 182 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 0 | 0 | 22 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 57 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 69 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 183 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 22 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 25 | 0 | 0 |
| [`TLUE-003`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 2 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 25 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 2 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 84 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 62 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 8 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 11 | 0 | 0 |
| [`TLUE-019`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L21-L26) | 0 | 1 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 1 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 8 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 38 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 38 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 8 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 74 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 16 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 16 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 16 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 16 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 16 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 16 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 16 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 16 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 16 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 16 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 16 | 0 | 0 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 3 | 4 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 7 | 0 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 4 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 3 | 4 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 3 | 4 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 7 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 27 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 37 | 21 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 5 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 10 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 12 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 32 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `next`, `react`, `react-dom`, `tailwindcss`, so their rules did not run.
- **No rule pack.** 75 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/markdown-remark`, `@astrojs/react`, `@astrojs/sitemap`, `@astrojs/starlight`, `@astrojs/starlight-tailwind`, `@base-ui/react`, `@dnd-kit/core`, `@dnd-kit/modifiers`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@eslint/compat`, `@eslint/js`, `@eslint/json`, `@eslint/markdown`, `@expressive-code/plugin-line-numbers`, `@internationalized/date`, `@mlc-ai/web-llm`, `@radix-ui/react-label`, `@radix-ui/react-slot`, `@tailwindcss/vite`, `@tanstack/react-virtual`, `@testing-library/dom`, `@types/node`, `@types/react`, `@types/react-dom`, `@ui-sdk/core`, `@ui-sdk/react`, `@vitest/ui`, `astro-eslint-parser`, `autoprefixer`, `class-variance-authority`, `clsx`, `cmdk`, `cn`, `embla-carousel-react`, `esbuild`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-astro`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `globals`, `husky`, `input-otp`, `jsdom`, `lint-staged`, `lucide-react`, `minisearch`, `next-themes`, `nuqs`, `postcss`, `prettier`, `prettier-plugin-astro`, `prettier-plugin-tailwindcss`, `radix-ui`, `react-aria`, `react-aria-components`, `react-day-picker`, `react-resizable-panels`, `satori`, `shadcn`, `sharp`, `shiki`, `sonner`, `starlight-theme-black`, `tailwind-merge`, `tailwindcss-animate`, `tw-animate-css`, `typescript`, `typescript-eslint`, `vanilla-cookieconsent`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Semkoo/niko-table-registry.git
cd niko-table-registry
git checkout 38b41a7f6692188781e502fcc0470132b9c7fe86
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

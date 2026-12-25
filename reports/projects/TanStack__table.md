# TanStack/table

The scan reported no problems. 106 of the 1,498 checks stayed open.

| | |
|---|---|
| Project | [TanStack/table](https://github.com/TanStack/table) |
| Commit | [`db2f7bd`](https://github.com/TanStack/table/tree/db2f7bde8377c5aadd02e3003b704c345ecbfcb4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 3,170 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,498 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,307 | The code follows the rule |
| Open | 106 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 85 | The rule does not concern this place or the installed version |
| **Total** | **1,498** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [TanStack__table.csv](TanStack__table.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 96 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| **Total** | **106** | |

<details>
<summary>All 106 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [examples/react/kitchen-sink-shadcn-base/src/components/data-table/data-table-filter-list.tsx:291](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/kitchen-sink-shadcn-base/src/components/data-table/data-table-filter-list.tsx#L291) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [examples/react/kitchen-sink-shadcn-base/src/components/data-table/data-table-filter-list.tsx:292](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/kitchen-sink-shadcn-base/src/components/data-table/data-table-filter-list.tsx#L292) | A condition decides whether date-fns#format runs |
| 3 | `DATEFNS-008` | [examples/react/kitchen-sink-shadcn-base/src/components/data-table/data-table-filter-list.tsx:295](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/kitchen-sink-shadcn-base/src/components/data-table/data-table-filter-list.tsx#L295) | A condition decides whether date-fns#format runs |
| 4 | `DATEFNS-008` | [examples/react/kitchen-sink-shadcn-base/src/components/data-table/data-table-filter-list.tsx:374](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/kitchen-sink-shadcn-base/src/components/data-table/data-table-filter-list.tsx#L374) | A condition decides whether date-fns#format runs |
| 5 | `DATEFNS-008` | [examples/react/kitchen-sink-shadcn-radix/src/components/data-table/data-table-filter-list.tsx:292](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/kitchen-sink-shadcn-radix/src/components/data-table/data-table-filter-list.tsx#L292) | A condition decides whether date-fns#format runs |
| 6 | `DATEFNS-008` | [examples/react/kitchen-sink-shadcn-radix/src/components/data-table/data-table-filter-list.tsx:293](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/kitchen-sink-shadcn-radix/src/components/data-table/data-table-filter-list.tsx#L293) | A condition decides whether date-fns#format runs |
| 7 | `DATEFNS-008` | [examples/react/kitchen-sink-shadcn-radix/src/components/data-table/data-table-filter-list.tsx:296](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/kitchen-sink-shadcn-radix/src/components/data-table/data-table-filter-list.tsx#L296) | A condition decides whether date-fns#format runs |
| 8 | `DATEFNS-008` | [examples/react/kitchen-sink-shadcn-radix/src/components/data-table/data-table-filter-list.tsx:373](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/kitchen-sink-shadcn-radix/src/components/data-table/data-table-filter-list.tsx#L373) | A condition decides whether date-fns#format runs |
| 9 | `REACT-002` | [examples/react/kitchen-sink-shadcn-base/src/components/ui/badge.tsx:41](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/kitchen-sink-shadcn-base/src/components/ui/badge.tsx#L41) | A condition decides whether react#cloneElement runs |
| 10 | `REACT-002` | [examples/react/kitchen-sink-shadcn-base/src/components/ui/sortable.tsx:86](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/kitchen-sink-shadcn-base/src/components/ui/sortable.tsx#L86) | A condition decides whether react#cloneElement runs |
| 11 | `REACT-011` | [examples/react/mantine-react-table/src/mantine-react-table/hooks/useMRT\_Effects.ts:29](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/mantine-react-table/src/mantine-react-table/hooks/useMRT_Effects.ts#L29) | Unresolved argument of react#useReducer |
| 12 | `REACT-011` | [examples/react/material-react-table/src/material-react-table/hooks/useMRT\_Effects.ts:29](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/material-react-table/src/material-react-table/hooks/useMRT_Effects.ts#L29) | Unresolved argument of react#useReducer |
| 13 | `REACT-011` | [examples/react/spreadsheet/src/useSpreadsheetHistory.ts:84](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/spreadsheet/src/useSpreadsheetHistory.ts#L84) | Unresolved argument of react#default.useReducer |
| 14 | `REACT-013` | [packages/react-table/src/createTableHook.tsx:1015](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/packages/react-table/src/createTableHook.tsx#L1015) | Unresolved argument of react#useSyncExternalStore |
| 15 | `REACT-018` | [examples/react/kitchen-sink-shadcn-base/src/lib/composition.ts:86](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/kitchen-sink-shadcn-base/src/lib/composition.ts#L86) | Unresolved argument of react#useCallback |
| 16 | `REACT-018` | [examples/react/kitchen-sink-shadcn-radix/src/lib/composition.ts:86](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/kitchen-sink-shadcn-radix/src/lib/composition.ts#L86) | Unresolved argument of react#useCallback |
| 17 | `SVELTE-006` | [examples/svelte/aggregation/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/aggregation/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 18 | `SVELTE-006` | [examples/svelte/basic-app-table/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/basic-app-table/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 19 | `SVELTE-006` | [examples/svelte/basic-create-table/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/basic-create-table/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 20 | `SVELTE-006` | [examples/svelte/basic-dynamic-columns/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/basic-dynamic-columns/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 21 | `SVELTE-006` | [examples/svelte/basic-external-atoms/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/basic-external-atoms/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 22 | `SVELTE-006` | [examples/svelte/basic-external-state/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/basic-external-state/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 23 | `SVELTE-006` | [examples/svelte/basic-snippets/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/basic-snippets/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 24 | `SVELTE-006` | [examples/svelte/cell-selection/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/cell-selection/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 25 | `SVELTE-006` | [examples/svelte/cell-spanning/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/cell-spanning/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 26 | `SVELTE-006` | [examples/svelte/column-ordering/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/column-ordering/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 27 | `SVELTE-006` | [examples/svelte/column-pinning-split/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/column-pinning-split/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 28 | `SVELTE-006` | [examples/svelte/column-pinning-sticky/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/column-pinning-sticky/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 29 | `SVELTE-006` | [examples/svelte/column-pinning/src/main.ts:4](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/column-pinning/src/main.ts#L4) | Cannot verify svelte#mount target, anchor, renderer |
| 30 | `SVELTE-006` | [examples/svelte/column-resizing-performant/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/column-resizing-performant/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 31 | `SVELTE-006` | [examples/svelte/column-resizing/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/column-resizing/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 32 | `SVELTE-006` | [examples/svelte/column-sizing/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/column-sizing/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 33 | `SVELTE-006` | [examples/svelte/column-visibility/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/column-visibility/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 34 | `SVELTE-006` | [examples/svelte/composable-tables/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/composable-tables/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 35 | `SVELTE-006` | [examples/svelte/expanding/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/expanding/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 36 | `SVELTE-006` | [examples/svelte/filtering/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/filtering/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 37 | `SVELTE-006` | [examples/svelte/filters-faceted-bucketed/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/filters-faceted-bucketed/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 38 | `SVELTE-006` | [examples/svelte/filters-faceted/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/filters-faceted/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 39 | `SVELTE-006` | [examples/svelte/filters-fuzzy/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/filters-fuzzy/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 40 | `SVELTE-006` | [examples/svelte/grouped-aggregation/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/grouped-aggregation/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 41 | `SVELTE-006` | [examples/svelte/grouping/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/grouping/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 42 | `SVELTE-006` | [examples/svelte/header-groups/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/header-groups/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 43 | `SVELTE-006` | [examples/svelte/kitchen-sink-shadcn/src/main.ts:8](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/kitchen-sink-shadcn/src/main.ts#L8) | Cannot verify svelte#mount target, anchor, renderer |
| 44 | `SVELTE-006` | [examples/svelte/kitchen-sink/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/kitchen-sink/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 45 | `SVELTE-006` | [examples/svelte/lib-shadcn/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/lib-shadcn/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 46 | `SVELTE-006` | [examples/svelte/pagination/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/pagination/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 47 | `SVELTE-006` | [examples/svelte/realtime-trading/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/realtime-trading/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 48 | `SVELTE-006` | [examples/svelte/row-pinning/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/row-pinning/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 49 | `SVELTE-006` | [examples/svelte/row-selection/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/row-selection/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 50 | `SVELTE-006` | [examples/svelte/sorting/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/sorting/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 51 | `SVELTE-006` | [examples/svelte/spreadsheet/src/main.ts:7](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/spreadsheet/src/main.ts#L7) | Cannot verify svelte#mount target, anchor, renderer |
| 52 | `SVELTE-006` | [examples/svelte/sub-components/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/sub-components/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 53 | `SVELTE-006` | [examples/svelte/virtualized-columns/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/virtualized-columns/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 54 | `SVELTE-006` | [examples/svelte/virtualized-infinite-scrolling/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/virtualized-infinite-scrolling/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 55 | `SVELTE-006` | [examples/svelte/virtualized-rows/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/virtualized-rows/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 56 | `SVELTE-006` | [examples/svelte/with-tanstack-form/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/with-tanstack-form/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 57 | `SVELTE-006` | [examples/svelte/with-tanstack-query/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/svelte/with-tanstack-query/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 58 | `TQ-FORM-006` | [examples/react/with-tanstack-form/src/form.tsx:153](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/with-tanstack-form/src/form.tsx#L153) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 59 | `TQ-ROUTER-004` | [examples/react/kitchen-sink/src/router.tsx:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/kitchen-sink/src/router.tsx#L5) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 60 | `TQ-ROUTER-004` | [examples/react/web-worker-row-models/src/router.tsx:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/web-worker-row-models/src/router.tsx#L5) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 61 | `TQ-ROUTER-004` | [examples/react/with-tanstack-router/src/App.tsx:10](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/with-tanstack-router/src/App.tsx#L10) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 62 | `TQ-ROUTER-005` | [examples/react/with-tanstack-router/src/App.tsx:23](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/with-tanstack-router/src/App.tsx#L23) | Cannot verify @tanstack/react-router#RouterProvider router |
| 63 | `TQ-ROUTER-006` | [examples/react/with-tanstack-router/src/hooks/useFilters.ts:8](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/react/with-tanstack-router/src/hooks/useFilters.ts#L8) | Unresolved argument of @tanstack/react-router#getRouteApi |
| 64 | `VUE-005` | [examples/vue/aggregation/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/aggregation/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 65 | `VUE-005` | [examples/vue/basic-dynamic-columns/src/main.ts:18](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/basic-dynamic-columns/src/main.ts#L18) | Unresolved argument of vue#createApp |
| 66 | `VUE-005` | [examples/vue/basic-external-atoms/src/main.ts:18](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/basic-external-atoms/src/main.ts#L18) | Unresolved argument of vue#createApp |
| 67 | `VUE-005` | [examples/vue/basic-external-state/src/main.ts:18](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/basic-external-state/src/main.ts#L18) | Unresolved argument of vue#createApp |
| 68 | `VUE-005` | [examples/vue/basic-use-app-table/src/main.ts:17](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/basic-use-app-table/src/main.ts#L17) | Unresolved argument of vue#createApp |
| 69 | `VUE-005` | [examples/vue/basic-use-table/src/main.ts:18](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/basic-use-table/src/main.ts#L18) | Unresolved argument of vue#createApp |
| 70 | `VUE-005` | [examples/vue/cell-selection/src/main.ts:18](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/cell-selection/src/main.ts#L18) | Unresolved argument of vue#createApp |
| 71 | `VUE-005` | [examples/vue/cell-spanning/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/cell-spanning/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 72 | `VUE-005` | [examples/vue/column-ordering/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/column-ordering/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 73 | `VUE-005` | [examples/vue/column-pinning-split/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/column-pinning-split/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 74 | `VUE-005` | [examples/vue/column-pinning-sticky/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/column-pinning-sticky/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 75 | `VUE-005` | [examples/vue/column-pinning/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/column-pinning/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 76 | `VUE-005` | [examples/vue/column-resizing-performant/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/column-resizing-performant/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 77 | `VUE-005` | [examples/vue/column-resizing/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/column-resizing/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 78 | `VUE-005` | [examples/vue/column-sizing/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/column-sizing/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 79 | `VUE-005` | [examples/vue/column-visibility/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/column-visibility/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 80 | `VUE-005` | [examples/vue/composable-tables/src/main.ts:18](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/composable-tables/src/main.ts#L18) | Unresolved argument of vue#createApp |
| 81 | `VUE-005` | [examples/vue/expanding/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/expanding/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 82 | `VUE-005` | [examples/vue/filters-faceted-bucketed/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/filters-faceted-bucketed/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 83 | `VUE-005` | [examples/vue/filters-faceted/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/filters-faceted/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 84 | `VUE-005` | [examples/vue/filters-fuzzy/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/filters-fuzzy/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 85 | `VUE-005` | [examples/vue/filters/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/filters/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 86 | `VUE-005` | [examples/vue/grouped-aggregation/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/grouped-aggregation/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 87 | `VUE-005` | [examples/vue/grouping/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/grouping/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 88 | `VUE-005` | [examples/vue/header-groups/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/header-groups/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 89 | `VUE-005` | [examples/vue/kitchen-sink-shadcn/src/main.ts:24](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/kitchen-sink-shadcn/src/main.ts#L24) | Unresolved argument of vue#createApp |
| 90 | `VUE-005` | [examples/vue/kitchen-sink/src/main.ts:18](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/kitchen-sink/src/main.ts#L18) | Unresolved argument of vue#createApp |
| 91 | `VUE-005` | [examples/vue/lib-shadcn/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/lib-shadcn/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 92 | `VUE-005` | [examples/vue/pagination/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/pagination/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 93 | `VUE-005` | [examples/vue/realtime-trading/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/realtime-trading/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 94 | `VUE-005` | [examples/vue/row-pinning/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/row-pinning/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 95 | `VUE-005` | [examples/vue/row-selection/src/main.ts:18](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/row-selection/src/main.ts#L18) | Unresolved argument of vue#createApp |
| 96 | `VUE-005` | [examples/vue/sorting/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/sorting/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 97 | `VUE-005` | [examples/vue/sub-components/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/sub-components/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 98 | `VUE-005` | [examples/vue/virtualized-columns/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/virtualized-columns/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 99 | `VUE-005` | [examples/vue/virtualized-infinite-scrolling/src/main.ts:8](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/virtualized-infinite-scrolling/src/main.ts#L8) | Unresolved argument of vue#createApp |
| 100 | `VUE-005` | [examples/vue/virtualized-rows/src/main.ts:5](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/virtualized-rows/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 101 | `VUE-005` | [examples/vue/with-tanstack-form/src/main.ts:18](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/with-tanstack-form/src/main.ts#L18) | Unresolved argument of vue#createApp |
| 102 | `VUE-005` | [examples/vue/with-tanstack-query/src/main.ts:28](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/with-tanstack-query/src/main.ts#L28) | Unresolved argument of vue#createApp |
| 103 | `VUE-007` | [examples/vue/virtualized-infinite-scrolling/src/main.ts:8](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/virtualized-infinite-scrolling/src/main.ts#L8) | Unresolved argument of vue#createApp |
| 104 | `VUE-007` | [examples/vue/with-tanstack-query/src/main.ts:28](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/examples/vue/with-tanstack-query/src/main.ts#L28) | Unresolved argument of vue#createApp |
| 105 | `VUE-008` | [packages/vue-table/src/reactivity.ts:28](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/packages/vue-table/src/reactivity.ts#L28) | Unresolved argument of vue#watch |
| 106 | `VUE-008` | [packages/vue-table/src/reactivity.ts:46](https://github.com/TanStack/table/blob/db2f7bde8377c5aadd02e3003b704c345ecbfcb4/packages/vue-table/src/reactivity.ts#L46) | Unresolved argument of vue#watch |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 588 | 8 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 332 | 0 | 66 |
| `vue` | 3.5.48 | 0 | 111 | 43 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 58 | 0 | 19 |
| `react-dom` | 19.3.1 | 0 | 65 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 54 | 0 | 0 |
| `svelte` | 5.62.0 | 0 | 3 | 41 | 0 |
| `@tanstack/react-query` | 5.108.9 | 0 | 43 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 35 | 0 | 0 |
| `@tanstack/react-router` | 1.171.0 | 0 | 9 | 5 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 8 | 0 |
| `express` | 5.3.0 | 0 | 4 | 0 | 0 |
| `@tanstack/react-form` | 1.33.6 | 0 | 2 | 1 | 0 |
| `playwright` | 1.66.1 | 0 | 2 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,307** | **106** | **85** |

<details>
<summary>Results by rule (73 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 8 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 2 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 4 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 2 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 11 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 19 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 0 | 3 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 96 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 124 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 329 | 2 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 61 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 4 | 0 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 2 | 0 | 0 |
| [`SVELTE-005`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/server/index.js#L71-L76) | 0 | 1 | 0 | 0 |
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 41 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 14 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 5 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 14 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 5 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 14 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 0 | 0 | 5 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 14 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 5 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 3 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-006`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/getRouteApiFunction.md#L8-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 3 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 35 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 66 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 66 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 66 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 66 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 66 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 66 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 39 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 39 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 39 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 2 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 4 | 2 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 29 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 12 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 6 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 6 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 30 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `rxjs`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@tanstack/react-table`, so their rules did not run.
- **No rule pack.** 234 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@analogjs/vite-plugin-angular`, `@analogjs/vitest-angular`, `@angular-devkit/build-angular`, `@angular/animations`, `@angular/build`, `@angular/cdk`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/platform-server`, `@angular/router`, `@angular/ssr`, `@babel/core`, `@babel/plugin-transform-runtime`, `@babel/plugin-transform-typescript`, `@babel/runtime`, `@base-ui/react`, `@chakra-ui/react`, `@changesets/changelog-github`, `@changesets/cli`, `@dnd-kit-svelte/svelte`, `@dnd-kit/abstract`, `@dnd-kit/core`, `@dnd-kit/helpers`, `@dnd-kit/modifiers`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@ember/app-tsconfig`, `@ember/library-tsconfig`, `@ember/test-helpers`, `@embroider/addon-dev`, `@embroider/addon-shim`, `@embroider/core`, `@embroider/macros`, `@embroider/router`, `@embroider/vite`, `@emotion/react`, `@emotion/styled`, `@eslint-react/eslint-plugin`, `@eslint/js`, `@faker-js/faker`, `@glimmer/component`, `@glint/ember-tsc`, `@glint/template`, `@glint/tsserver-plugin`, `@heroui/react`, `@heroui/styles`, `@internationalized/date`, `@lit/context`, `@lucide/svelte`, `@lucide/vue`, `@mantine/core`, `@mantine/dates`, `@mantine/hooks`, `@mui/icons-material`, `@mui/material`, `@mui/x-date-pickers`, `@nullvoxpopuli/ember-vite`, `@playwright/test`, `@preact/preset-vite`, `@rolldown/binding-wasm32-wasi`, `@rolldown/plugin-babel`, `@rollup/plugin-babel`, `@rollup/plugin-replace`, `@size-limit/preset-small-lib`, `@solidjs/testing-library`, `@sveltejs/package`, `@sveltejs/vite-plugin-svelte`, `@tabler/icons-react`, `@tailwindcss/vite`, `@tanstack/alpine-hotkeys`, `@tanstack/angular-devtools`, `@tanstack/angular-form`, `@tanstack/angular-hotkeys`, `@tanstack/angular-pacer`, `@tanstack/angular-query-experimental`, `@tanstack/angular-store`, `@tanstack/angular-virtual`, `@tanstack/devtools-ui`, `@tanstack/devtools-utils`, `@tanstack/ember-hotkeys`, `@tanstack/form-core`, `@tanstack/intent`, `@tanstack/lit-hotkeys`, `@tanstack/lit-store`, `@tanstack/lit-virtual`, `@tanstack/octane-store`, `@tanstack/oxfmt-config`, `@tanstack/oxlint-config`, `@tanstack/pacer`, `@tanstack/preact-devtools`, `@tanstack/preact-form`, `@tanstack/preact-hotkeys`, `@tanstack/preact-pacer`, `@tanstack/preact-pacer-devtools`, `@tanstack/preact-query`, `@tanstack/preact-query-devtools`, `@tanstack/preact-store`, `@tanstack/query-devtools`, `@tanstack/react-devtools`, `@tanstack/react-form-devtools`, `@tanstack/react-hotkeys`, `@tanstack/react-pacer`, `@tanstack/react-pacer-devtools`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@tanstack/react-start`, `@tanstack/react-store`, `@tanstack/react-virtual`, `@tanstack/router-vite-plugin`, `@tanstack/solid-devtools`, `@tanstack/solid-form`, `@tanstack/solid-form-devtools`, `@tanstack/solid-hotkeys`, `@tanstack/solid-pacer`, `@tanstack/solid-pacer-devtools`, `@tanstack/solid-query`, `@tanstack/solid-query-devtools`, `@tanstack/solid-router`, `@tanstack/solid-router-devtools`, `@tanstack/solid-store`, `@tanstack/solid-virtual`, `@tanstack/store`, `@tanstack/svelte-devtools`, `@tanstack/svelte-form`, `@tanstack/svelte-hotkeys`, `@tanstack/svelte-query`, `@tanstack/svelte-query-devtools`, `@tanstack/svelte-store`, `@tanstack/svelte-virtual`, `@tanstack/typedoc-config`, `@tanstack/vue-devtools`, `@tanstack/vue-form`, `@tanstack/vue-hotkeys`, `@tanstack/vue-query`, `@tanstack/vue-query-devtools`, `@tanstack/vue-store`, `@tanstack/vue-virtual`, `@testing-library/dom`, `@testing-library/jest-dom`, `@testing-library/preact`, `@testing-library/svelte`, `@testing-library/vue`, `@tsconfig/svelte`, `@tsrx/oxc`, `@tsrx/typescript-plugin`, `@types/alpinejs`, `@types/express`, `@types/node`, `@types/qunit`, `@types/react`, `@types/react-dom`, `@typescript-eslint/parser`, `@vitejs/plugin-vue`, `@vitejs/plugin-vue-jsx`, `@vitest/coverage-v8`, `@vueuse/core`, `alpinejs`, `babel-plugin-ember-template-compilation`, `babel-plugin-react-compiler`, `bits-ui`, `class-variance-authority`, `clsx`, `cmdk`, `dayjs`, `decorator-transforms`, `dnd-kit-vue`, `ember-modifier`, `ember-qunit`, `ember-source`, `ember-strict-application-resolver`, `esbuild`, `eslint`, `eslint-config-prettier`, `eslint-plugin-ember`, `eslint-plugin-import-x`, `eslint-plugin-react-compiler`, `eslint-plugin-solid`, `eslint-plugin-svelte`, `globals`, `goober`, `highlight-words`, `jsdom`, `knip`, `lit`, `lucide-react`, `markdown-link-extractor`, `next-themes`, `ng-packagr`, `nx`, `octane`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `postcss`, `postcss-preset-mantine`, `postcss-simple-vars`, `preact`, `preact-render-to-string`, `publint`, `qunit`, `qunit-dom`, `radix-ui`, `react-aria-components`, `react-day-picker`, `reka-ui`, `remove-accents`, `rimraf`, `rolldown`, `rollup`, `sherif`, `size-limit`, `solid-js`, `svelte-check`, `table-v8`, `table-v9-first`, `table-v9-latest`, `tailwind-merge`, `tailwind-variants`, `testem`, `tinyglobby`, `tsdown`, `tslib`, `tw-animate-css`, `typescript`, `typescript-eslint`, `vite-plugin-solid`, `vue-tsc`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/TanStack/table.git
cd table
git checkout db2f7bde8377c5aadd02e3003b704c345ecbfcb4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

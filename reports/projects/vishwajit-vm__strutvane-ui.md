# vishwajit-vm/strutvane-ui

The scan reported no problems. 41 of the 1,822 checks stayed open.

| | |
|---|---|
| Project | [vishwajit-vm/strutvane-ui](https://github.com/vishwajit-vm/strutvane-ui), "Behaviour-only admin UI for Strutvane: auto CRUD screens, sidebar, command palette, shortcuts and every UX convenience, rendered through a swappable design (defineDesign) with a conformance kit." |
| Commit | [`1214046`](https://github.com/vishwajit-vm/strutvane-ui/tree/1214046d7d23f508a86a6ecfd968d47209060f7a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 155 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,822 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,745 | The code follows the rule |
| Open | 41 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 36 | The rule does not concern this place or the installed version |
| **Total** | **1,822** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [vishwajit-vm__strutvane-ui.csv](vishwajit-vm__strutvane-ui.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 41 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **41** | |

<details>
<summary>All 41 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-005` | [src/react/design-hooks.ts:20](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/design-hooks.ts#L20) | Unresolved argument of react#useContext |
| 2 | `TQ-QUERY-002` | [src/react/StrutvaneApp.tsx:392](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/StrutvaneApp.tsx#L392) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 3 | `TQ-QUERY-002` | [src/react/StrutvaneProvider.tsx:57](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/StrutvaneProvider.tsx#L57) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 4 | `TQ-QUERY-006` | [src/react/TableTimeline.tsx:359](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/TableTimeline.tsx#L359) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 5 | `TQ-QUERY-006` | [src/react/TableTimeline.tsx:689](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/TableTimeline.tsx#L689) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 6 | `TQ-QUERY-006` | [src/react/WidgetGrid.tsx:98](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/WidgetGrid.tsx#L98) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 7 | `TQ-QUERY-006` | [src/react/WidgetGrid.tsx:249](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/WidgetGrid.tsx#L249) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 8 | `TQ-QUERY-012` | [src/react/CommandPalette.tsx:75](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/CommandPalette.tsx#L75) | Cannot verify @tanstack/react-query#useQuery enabled |
| 9 | `TQ-QUERY-012` | [src/react/ResourceDetail.tsx:143](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/ResourceDetail.tsx#L143) | Cannot verify @tanstack/react-query#useQuery enabled |
| 10 | `TQ-QUERY-012` | [src/react/ResourceForm.tsx:210](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/ResourceForm.tsx#L210) | Cannot verify @tanstack/react-query#useQuery enabled |
| 11 | `TQ-QUERY-012` | [src/react/ResourceList.tsx:214](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/ResourceList.tsx#L214) | Cannot verify @tanstack/react-query#useQuery enabled |
| 12 | `TQ-QUERY-012` | [src/react/StrutvaneApp.tsx:493](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/StrutvaneApp.tsx#L493) | Cannot verify @tanstack/react-query#useQuery enabled |
| 13 | `TQ-QUERY-012` | [src/react/StrutvaneApp.tsx:517](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/StrutvaneApp.tsx#L517) | Cannot verify @tanstack/react-query#useQuery enabled |
| 14 | `TQ-QUERY-012` | [src/react/TableTimeline.tsx:359](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/TableTimeline.tsx#L359) | Cannot verify @tanstack/react-query#useQuery enabled |
| 15 | `TQ-QUERY-012` | [src/react/TableTimeline.tsx:689](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/TableTimeline.tsx#L689) | Cannot verify @tanstack/react-query#useQuery enabled |
| 16 | `TQ-QUERY-012` | [src/react/WidgetGrid.tsx:98](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/WidgetGrid.tsx#L98) | Cannot verify @tanstack/react-query#useQuery enabled |
| 17 | `TQ-QUERY-012` | [src/react/WidgetGrid.tsx:249](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/WidgetGrid.tsx#L249) | Cannot verify @tanstack/react-query#useQuery enabled |
| 18 | `TQ-QUERY-012` | [src/react/relations.ts:95](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/relations.ts#L95) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 19 | `TQ-QUERY-012` | [src/react/relations.ts:179](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/relations.ts#L179) | Cannot verify @tanstack/react-query#useQuery enabled |
| 20 | `TQ-QUERY-012` | [src/react/relations.ts:200](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/relations.ts#L200) | Cannot verify @tanstack/react-query#useQuery enabled |
| 21 | `TQ-QUERY-014` | [src/react/TableTimeline.tsx:359](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/TableTimeline.tsx#L359) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 22 | `TQ-QUERY-014` | [src/react/TableTimeline.tsx:689](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/TableTimeline.tsx#L689) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 23 | `TQ-QUERY-014` | [src/react/WidgetGrid.tsx:98](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/WidgetGrid.tsx#L98) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 24 | `TQ-QUERY-014` | [src/react/WidgetGrid.tsx:249](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/WidgetGrid.tsx#L249) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 25 | `TQ-QUERY-015` | [src/react/TableTimeline.tsx:359](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/TableTimeline.tsx#L359) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 26 | `TQ-QUERY-015` | [src/react/TableTimeline.tsx:689](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/TableTimeline.tsx#L689) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 27 | `TQ-QUERY-015` | [src/react/WidgetGrid.tsx:98](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/WidgetGrid.tsx#L98) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 28 | `TQ-QUERY-015` | [src/react/WidgetGrid.tsx:249](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/WidgetGrid.tsx#L249) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 29 | `TQ-QUERY-016` | [src/react/TableTimeline.tsx:359](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/TableTimeline.tsx#L359) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 30 | `TQ-QUERY-016` | [src/react/TableTimeline.tsx:689](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/TableTimeline.tsx#L689) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 31 | `TQ-QUERY-016` | [src/react/WidgetGrid.tsx:98](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/WidgetGrid.tsx#L98) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 32 | `TQ-QUERY-016` | [src/react/WidgetGrid.tsx:249](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/WidgetGrid.tsx#L249) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 33 | `TQ-QUERY-017` | [src/react/TableTimeline.tsx:359](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/TableTimeline.tsx#L359) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 34 | `TQ-QUERY-017` | [src/react/TableTimeline.tsx:689](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/TableTimeline.tsx#L689) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 35 | `TQ-QUERY-017` | [src/react/WidgetGrid.tsx:98](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/WidgetGrid.tsx#L98) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 36 | `TQ-QUERY-017` | [src/react/WidgetGrid.tsx:249](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/WidgetGrid.tsx#L249) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 37 | `TQ-QUERY-019` | [src/react/TableTimeline.tsx:359](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/TableTimeline.tsx#L359) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 38 | `TQ-QUERY-019` | [src/react/TableTimeline.tsx:689](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/TableTimeline.tsx#L689) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 39 | `TQ-QUERY-019` | [src/react/WidgetGrid.tsx:98](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/WidgetGrid.tsx#L98) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 40 | `TQ-QUERY-019` | [src/react/WidgetGrid.tsx:249](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/WidgetGrid.tsx#L249) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 41 | `TQ-TABLE-002` | [src/react/ResourceList.tsx:264](https://github.com/vishwajit-vm/strutvane-ui/blob/1214046d7d23f508a86a6ecfd968d47209060f7a/src/react/ResourceList.tsx#L264) | Cannot verify @tanstack/react-table#useTable features |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/user-event` | 14.6.10 | 0 | 819 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 625 | 0 | 36 |
| `react` | 19.3.1 | 0 | 155 | 1 | 0 |
| `@tanstack/react-query` | 5.107.1 | 0 | 92 | 39 | 0 |
| `vitest` | 5.1.0 | 0 | 45 | 0 | 0 |
| `@tanstack/react-table` | 9.3.1 | 0 | 6 | 1 | 0 |
| `@tanstack/react-form` | 1.33.5 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **1,745** | **41** | **36** |

<details>
<summary>Results by rule (59 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 8 | 1 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 30 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 31 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 85 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 32 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 12 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 32 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 12 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 32 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 8 | 0 | 4 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 176 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 275 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 33 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 32 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 12 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 193 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 115 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 43 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 7 | 0 | 0 |
| [`TLUE-016`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L34-L55) | 0 | 18 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 6 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 43 | 0 | 0 |
| [`TLUE-025`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L37) | 0 | 18 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 94 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 94 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 43 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 122 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 4 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 18 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 15 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 2 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 11 | 4 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 2 | 13 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 4 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 4 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 4 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 4 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 4 | 0 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 1 | 0 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 13 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 26 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 3 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@changesets/cli`, `@strutvane/framework`, `@tanstack/react-virtual`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `axe-core`, `fast-check`, `jsdom`, `tsdown`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/vishwajit-vm/strutvane-ui.git
cd strutvane-ui
git checkout 1214046d7d23f508a86a6ecfd968d47209060f7a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

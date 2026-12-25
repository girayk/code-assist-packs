# 7ovr/shadcn-vite-starter

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [7ovr/shadcn-vite-starter](https://github.com/7ovr/shadcn-vite-starter), "A React starter with Vite, TanStack Router, Query and Form, and shadcn/ui on Base UI, set up for 7Ovr blocks." |
| Commit | [`38c81bd`](https://github.com/7ovr/shadcn-vite-starter/tree/38c81bd84213e2059b3d9a668a3ef4299f94d337) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 86 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 402 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 364 | The code follows the rule |
| Open | 29 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 8 | The rule does not concern this place or the installed version |
| **Total** | **402** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [7ovr__shadcn-vite-starter.csv](7ovr__shadcn-vite-starter.csv).

## Findings

### 1. Warning: `TQ-FORM-014`, 1 place

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.33.6 |
| Review | Confirmed by a script |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>The place</summary>

- [src/features/issue-form/components/issue-form.tsx:50](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/features/issue-form/components/issue-form.tsx#L50)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 27 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **29** | |

<details>
<summary>All 29 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-DOM-014` | [src/integrations/axios.ts:8](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/integrations/axios.ts#L8) | A condition decides whether react-dom#preconnect runs |
| 2 | `REACT-DOM-022` | [src/integrations/axios.ts:8](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/integrations/axios.ts#L8) | A condition decides whether react-dom#preconnect runs |
| 3 | `TLUE-027` | [src/components/copy-button.test.tsx:8](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/components/copy-button.test.tsx#L8) | Cannot verify @testing-library/user-event#default.setup skipPointerEventsCheck |
| 4 | `TLUE-028` | [src/components/copy-button.test.tsx:8](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/components/copy-button.test.tsx#L8) | Unresolved argument of @testing-library/user-event#default.setup |
| 5 | `TQ-QUERY-001` | [src/features/pokemon/components/pokemon-table.tsx:178](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/features/pokemon/components/pokemon-table.tsx#L178) | Unresolved argument of @tanstack/react-query#useQuery |
| 6 | `TQ-QUERY-002` | [src/index.tsx:14](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/index.tsx#L14) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 7 | `TQ-QUERY-002` | [src/lib/test-utils.tsx:27](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/lib/test-utils.tsx#L27) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 8 | `TQ-QUERY-006` | [src/features/pokemon/api/queries.ts:11](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/features/pokemon/api/queries.ts#L11) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 9 | `TQ-QUERY-006` | [src/features/pokemon/components/pokemon-table.tsx:178](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/features/pokemon/components/pokemon-table.tsx#L178) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 10 | `TQ-QUERY-006` | [src/routes/index.tsx:29](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/routes/index.tsx#L29) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 11 | `TQ-QUERY-012` | [src/features/pokemon/components/pokemon-table.tsx:178](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/features/pokemon/components/pokemon-table.tsx#L178) | Cannot verify @tanstack/react-query#useQuery enabled |
| 12 | `TQ-QUERY-012` | [src/routes/index.tsx:29](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/routes/index.tsx#L29) | Cannot verify @tanstack/react-query#useQuery enabled |
| 13 | `TQ-QUERY-014` | [src/features/pokemon/components/pokemon-table.tsx:178](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/features/pokemon/components/pokemon-table.tsx#L178) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 14 | `TQ-QUERY-014` | [src/routes/index.tsx:29](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/routes/index.tsx#L29) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 15 | `TQ-QUERY-015` | [src/features/pokemon/components/pokemon-table.tsx:178](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/features/pokemon/components/pokemon-table.tsx#L178) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 16 | `TQ-QUERY-015` | [src/routes/index.tsx:29](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/routes/index.tsx#L29) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 17 | `TQ-QUERY-016` | [src/features/pokemon/components/pokemon-table.tsx:178](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/features/pokemon/components/pokemon-table.tsx#L178) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 18 | `TQ-QUERY-016` | [src/routes/index.tsx:29](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/routes/index.tsx#L29) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 19 | `TQ-QUERY-017` | [src/features/pokemon/components/pokemon-table.tsx:178](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/features/pokemon/components/pokemon-table.tsx#L178) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 20 | `TQ-QUERY-017` | [src/routes/index.tsx:29](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/routes/index.tsx#L29) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 21 | `TQ-QUERY-019` | [src/features/pokemon/components/pokemon-table.tsx:178](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/features/pokemon/components/pokemon-table.tsx#L178) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 22 | `TQ-QUERY-019` | [src/routes/index.tsx:29](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/routes/index.tsx#L29) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 23 | `TQ-ROUTER-004` | [src/components/route-error.test.tsx:32](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/components/route-error.test.tsx#L32) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 24 | `TQ-ROUTER-004` | [src/integrations/router.tsx:15](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/integrations/router.tsx#L15) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 25 | `TQ-ROUTER-005` | [src/components/route-error.test.tsx:39](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/components/route-error.test.tsx#L39) | Cannot verify @tanstack/react-router#RouterProvider router |
| 26 | `TQ-ROUTER-005` | [src/index.tsx:15](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/index.tsx#L15) | Cannot verify @tanstack/react-router#RouterProvider router |
| 27 | `TQ-ROUTER-005` | [src/lib/test-utils.tsx:28](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/lib/test-utils.tsx#L28) | Cannot verify @tanstack/react-router#RouterProvider router |
| 28 | `TQ-TABLE-002` | [src/features/pokemon/components/pokemon-table.tsx:182](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/features/pokemon/components/pokemon-table.tsx#L182) | Cannot verify @tanstack/react-table#useTable features |
| 29 | `TQ-TABLE-002` | [src/features/tech-stack/components/tech-stack-table.tsx:128](https://github.com/7ovr/shadcn-vite-starter/blob/38c81bd84213e2059b3d9a668a3ef4299f94d337/src/features/tech-stack/components/tech-stack-table.tsx#L128) | Cannot verify @tanstack/react-table#useTable features |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/user-event` | 14.6.14 | 0 | 182 | 2 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 68 | 0 | 6 |
| `react` | 19.3.1 | 0 | 37 | 0 | 0 |
| `@tanstack/react-query` | 5.108.4 | 0 | 18 | 18 | 0 |
| `@tanstack/react-router` | 1.170.46 | 0 | 16 | 5 | 0 |
| `vitest` | 5.1.2 | 0 | 14 | 0 | 0 |
| `@tanstack/react-table` | 9.3.1 | 0 | 11 | 2 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 6 | 0 | 1 |
| `axios` | 1.21.1 | 0 | 4 | 0 | 1 |
| `zod` | 4.6.7 | 0 | 4 | 0 | 0 |
| `@tanstack/react-form` | 1.33.6 | 1 | 2 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 2 | 0 |
| `vite` | 8.4.1 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **364** | **29** | **8** |

<details>
<summary>Results by rule (81 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 2 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 9 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 18 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-014`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L58-L75) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-022`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L58-L76) | 0 | 0 | 1 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 6 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 6 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 6 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 4 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 36 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 9 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 6 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 43 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 32 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 6 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 5 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 6 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 23 | 1 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 23 | 1 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 6 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 37 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 1 | 0 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 2 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 3 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 2 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 3 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 2 | 0 | 0 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 2 | 0 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 2 | 0 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 2 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 2 | 0 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 2 | 0 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 2 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 9 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 3 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@fontsource-variable/oxanium`, `@fontsource/syne`, `@shadcn/lint`, `@tailwindcss/vite`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@tanstack/router-plugin`, `@testing-library/jest-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `cmdk`, `cn`, `jsdom`, `lefthook`, `lucide-react`, `oxfmt`, `oxlint`, `shadcn`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/7ovr/shadcn-vite-starter.git
cd shadcn-vite-starter
git checkout 38c81bd84213e2059b3d9a668a3ef4299f94d337
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# sabvivan-cmyk/freight-auction-test

The scan reported no problems. 37 of the 191 checks stayed open.

| | |
|---|---|
| Project | [sabvivan-cmyk/freight-auction-test](https://github.com/sabvivan-cmyk/freight-auction-test) |
| Commit | [`3ef0bbf`](https://github.com/sabvivan-cmyk/freight-auction-test/tree/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 120 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 191 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 145 | The code follows the rule |
| Open | 37 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **191** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [sabvivan-cmyk__freight-auction-test.csv](sabvivan-cmyk__freight-auction-test.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 37 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **37** | |

<details>
<summary>All 37 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TQ-QUERY-001` | [src/features/auction-bets/ui/auction-bets.component.tsx:28](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-bets/ui/auction-bets.component.tsx#L28) | Unresolved argument of @tanstack/react-query#useQuery |
| 2 | `TQ-QUERY-001` | [src/features/auction-details/ui/auction-details.component.tsx:36](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-details/ui/auction-details.component.tsx#L36) | Unresolved argument of @tanstack/react-query#useQuery |
| 3 | `TQ-QUERY-001` | [src/features/place-bet/ui/place-bet.component.tsx:24](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/place-bet/ui/place-bet.component.tsx#L24) | Unresolved argument of @tanstack/react-query#useQuery |
| 4 | `TQ-QUERY-002` | [src/app/providers/app-providers.component.tsx:7](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/app/providers/app-providers.component.tsx#L7) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 5 | `TQ-QUERY-006` | [src/entities/auction/model/auction-bets.query.ts:14](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/entities/auction/model/auction-bets.query.ts#L14) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 6 | `TQ-QUERY-006` | [src/entities/auction/model/auction-details.query.ts:6](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/entities/auction/model/auction-details.query.ts#L6) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 7 | `TQ-QUERY-006` | [src/features/auction-bets/ui/auction-bets.component.tsx:28](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-bets/ui/auction-bets.component.tsx#L28) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 8 | `TQ-QUERY-006` | [src/features/auction-bets/ui/auction-bets.component.tsx:34](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-bets/ui/auction-bets.component.tsx#L34) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 9 | `TQ-QUERY-006` | [src/features/auction-details/ui/auction-details.component.tsx:36](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-details/ui/auction-details.component.tsx#L36) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 10 | `TQ-QUERY-006` | [src/features/auctions-list/model/auctions-list.query.ts:25](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auctions-list/model/auctions-list.query.ts#L25) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 11 | `TQ-QUERY-006` | [src/features/place-bet/ui/place-bet.component.tsx:24](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/place-bet/ui/place-bet.component.tsx#L24) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 12 | `TQ-QUERY-012` | [src/features/auction-bets/ui/auction-bets.component.tsx:28](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-bets/ui/auction-bets.component.tsx#L28) | Cannot verify @tanstack/react-query#useQuery enabled |
| 13 | `TQ-QUERY-012` | [src/features/auction-bets/ui/auction-bets.component.tsx:34](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-bets/ui/auction-bets.component.tsx#L34) | Cannot verify @tanstack/react-query#useQuery enabled |
| 14 | `TQ-QUERY-012` | [src/features/auction-details/ui/auction-details.component.tsx:36](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-details/ui/auction-details.component.tsx#L36) | Cannot verify @tanstack/react-query#useQuery enabled |
| 15 | `TQ-QUERY-012` | [src/features/place-bet/ui/place-bet.component.tsx:24](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/place-bet/ui/place-bet.component.tsx#L24) | Cannot verify @tanstack/react-query#useQuery enabled |
| 16 | `TQ-QUERY-014` | [src/features/auction-bets/ui/auction-bets.component.tsx:28](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-bets/ui/auction-bets.component.tsx#L28) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 17 | `TQ-QUERY-014` | [src/features/auction-bets/ui/auction-bets.component.tsx:34](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-bets/ui/auction-bets.component.tsx#L34) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 18 | `TQ-QUERY-014` | [src/features/auction-details/ui/auction-details.component.tsx:36](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-details/ui/auction-details.component.tsx#L36) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 19 | `TQ-QUERY-014` | [src/features/place-bet/ui/place-bet.component.tsx:24](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/place-bet/ui/place-bet.component.tsx#L24) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 20 | `TQ-QUERY-015` | [src/features/auction-bets/ui/auction-bets.component.tsx:28](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-bets/ui/auction-bets.component.tsx#L28) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 21 | `TQ-QUERY-015` | [src/features/auction-bets/ui/auction-bets.component.tsx:34](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-bets/ui/auction-bets.component.tsx#L34) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 22 | `TQ-QUERY-015` | [src/features/auction-details/ui/auction-details.component.tsx:36](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-details/ui/auction-details.component.tsx#L36) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 23 | `TQ-QUERY-015` | [src/features/place-bet/ui/place-bet.component.tsx:24](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/place-bet/ui/place-bet.component.tsx#L24) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 24 | `TQ-QUERY-016` | [src/features/auction-bets/ui/auction-bets.component.tsx:28](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-bets/ui/auction-bets.component.tsx#L28) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 25 | `TQ-QUERY-016` | [src/features/auction-bets/ui/auction-bets.component.tsx:34](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-bets/ui/auction-bets.component.tsx#L34) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 26 | `TQ-QUERY-016` | [src/features/auction-details/ui/auction-details.component.tsx:36](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-details/ui/auction-details.component.tsx#L36) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 27 | `TQ-QUERY-016` | [src/features/place-bet/ui/place-bet.component.tsx:24](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/place-bet/ui/place-bet.component.tsx#L24) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 28 | `TQ-QUERY-017` | [src/features/auction-bets/ui/auction-bets.component.tsx:28](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-bets/ui/auction-bets.component.tsx#L28) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 29 | `TQ-QUERY-017` | [src/features/auction-bets/ui/auction-bets.component.tsx:34](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-bets/ui/auction-bets.component.tsx#L34) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 30 | `TQ-QUERY-017` | [src/features/auction-details/ui/auction-details.component.tsx:36](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-details/ui/auction-details.component.tsx#L36) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 31 | `TQ-QUERY-017` | [src/features/place-bet/ui/place-bet.component.tsx:24](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/place-bet/ui/place-bet.component.tsx#L24) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 32 | `TQ-QUERY-019` | [src/features/auction-bets/ui/auction-bets.component.tsx:28](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-bets/ui/auction-bets.component.tsx#L28) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 33 | `TQ-QUERY-019` | [src/features/auction-bets/ui/auction-bets.component.tsx:34](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-bets/ui/auction-bets.component.tsx#L34) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 34 | `TQ-QUERY-019` | [src/features/auction-details/ui/auction-details.component.tsx:36](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/auction-details/ui/auction-details.component.tsx#L36) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 35 | `TQ-QUERY-019` | [src/features/place-bet/ui/place-bet.component.tsx:24](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/features/place-bet/ui/place-bet.component.tsx#L24) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 36 | `TQ-ROUTER-004` | [src/app/router/router.tsx:58](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/app/router/router.tsx#L58) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 37 | `TQ-ROUTER-005` | [src/app/app.component.tsx:8](https://github.com/sabvivan-cmyk/freight-auction-test/blob/3ef0bbf4f30dae8972bbef7a5dc44b852a98e543/src/app/app.component.tsx#L8) | Cannot verify @tanstack/react-router#RouterProvider router |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.83.0 | 0 | 22 | 35 | 0 |
| `@tanstack/react-router` | 1.131.35 | 0 | 39 | 2 | 0 |
| `zod` | 4.0.17 | 0 | 35 | 0 | 0 |
| `react` | 19.1.1 | 0 | 25 | 0 | 0 |
| `react-hook-form` | 7.62.0 | 0 | 16 | 0 | 0 |
| `openapi-fetch` | 0.17.0 | 0 | 5 | 0 | 3 |
| `@vitejs/plugin-react` | 4.3.4 | 0 | 0 | 0 | 6 |
| `zustand` | 5.0.7 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.1.1 | 0 | 1 | 0 | 0 |
| `vite` | 6.1.0 | 0 | 0 | 0 | 0 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **145** | **37** | **9** |

<details>
<summary>Results by rule (54 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 4 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 5 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 13 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 3 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 2 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 2 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 2 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 2 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 2 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 3 | 3 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 7 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 4 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 4 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 4 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 4 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 4 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 4 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 5 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 5 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 5 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-006`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/getRouteApiFunction.md#L8-L16) | 0 | 4 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 5 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 12 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 9 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 9 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 7 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.3.4 (rules cover 6.x), `vite` 6.1.0 (rules cover 8.x), `vitest` 3.2.4 (rules cover 5.x).
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@hookform/resolvers`, `@types/node`, `@types/react`, `@types/react-dom`, `ajv`, `ajv-formats`, `eslint`, `eslint-import-resolver-typescript`, `eslint-plugin-boundaries`, `eslint-plugin-import`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `msw`, `openapi-typescript`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sabvivan-cmyk/freight-auction-test.git
cd freight-auction-test
git checkout 3ef0bbf4f30dae8972bbef7a5dc44b852a98e543
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# hiro-league/hirotaskmanager

The scan reported no problems. 31 of the 1,187 checks stayed open.

| | |
|---|---|
| Project | [hiro-league/hirotaskmanager](https://github.com/hiro-league/hirotaskmanager), "Task Manager for Solo Builders and AI Agents, working as a team" |
| Commit | [`0ee3c36`](https://github.com/hiro-league/hirotaskmanager/tree/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 501 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,187 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,063 | The code follows the rule |
| Open | 31 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 93 | The rule does not concern this place or the installed version |
| **Total** | **1,187** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [hiro-league__hirotaskmanager.csv](hiro-league__hirotaskmanager.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 31 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **31** | |

<details>
<summary>All 31 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TLR-005` | [src/client/test/renderWithProviders.tsx:89](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/test/renderWithProviders.tsx#L89) | Cannot verify @testing-library/react#render onUncaughtError |
| 2 | `TLR-006` | [src/client/test/renderWithProviders.tsx:129](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/test/renderWithProviders.tsx#L129) | Cannot verify @testing-library/react#renderHook onUncaughtError |
| 3 | `TLR-007` | [src/client/test/renderWithProviders.tsx:89](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/test/renderWithProviders.tsx#L89) | Cannot verify @testing-library/react#render legacyRoot |
| 4 | `TLR-008` | [src/client/test/renderWithProviders.tsx:129](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/test/renderWithProviders.tsx#L129) | Cannot verify @testing-library/react#renderHook legacyRoot |
| 5 | `TLR-014` | [src/client/test/renderWithProviders.tsx:89](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/test/renderWithProviders.tsx#L89) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 6 | `TLR-015` | [src/client/test/renderWithProviders.tsx:129](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/test/renderWithProviders.tsx#L129) | Cannot verify @testing-library/react#renderHook initialProps, container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, h |
| 7 | `TQ-QUERY-002` | [src/client/api/mutations/board.test.tsx:65](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/api/mutations/board.test.tsx#L65) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 8 | `TQ-QUERY-002` | [src/client/api/mutations/lists.test.tsx:53](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/api/mutations/lists.test.tsx#L53) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 9 | `TQ-QUERY-002` | [src/client/api/mutations/releases.test.tsx:17](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/api/mutations/releases.test.tsx#L17) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 10 | `TQ-QUERY-002` | [src/client/api/mutations/tasks.test.tsx:57](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/api/mutations/tasks.test.tsx#L57) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 11 | `TQ-QUERY-002` | [src/client/api/notifications.test.tsx:16](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/api/notifications.test.tsx#L16) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 12 | `TQ-QUERY-002` | [src/client/api/useBoardChangeStream.test.tsx:52](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/api/useBoardChangeStream.test.tsx#L52) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 13 | `TQ-QUERY-002` | [src/client/components/board/shortcuts/useBoardColumnMap.test.tsx:29](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/components/board/shortcuts/useBoardColumnMap.test.tsx#L29) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 14 | `TQ-QUERY-002` | [src/client/components/task/useTaskEditorForm.test.tsx:24](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/components/task/useTaskEditorForm.test.tsx#L24) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 15 | `TQ-QUERY-002` | [src/client/test/renderWithProviders.tsx:64](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/test/renderWithProviders.tsx#L64) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 16 | `TQ-QUERY-002` | [src/client/test/renderWithProviders.tsx:71](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/test/renderWithProviders.tsx#L71) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 17 | `TQ-QUERY-006` | [src/client/api/auth.ts:49](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/api/auth.ts#L49) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 18 | `TQ-QUERY-006` | [src/client/api/cliGlobalPolicy.ts:10](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/api/cliGlobalPolicy.ts#L10) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 19 | `TQ-QUERY-006` | [src/client/api/notifications.ts:39](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/api/notifications.ts#L39) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 20 | `TQ-QUERY-006` | [src/client/api/queries.ts:129](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/api/queries.ts#L129) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 21 | `TQ-QUERY-006` | [src/client/api/queries.ts:136](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/api/queries.ts#L136) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 22 | `TQ-QUERY-006` | [src/client/api/queries.ts:143](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/api/queries.ts#L143) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 23 | `TQ-QUERY-006` | [src/client/api/queries.ts:168](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/api/queries.ts#L168) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 24 | `TQ-QUERY-006` | [src/client/api/useBoardSearchHits.ts:17](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/api/useBoardSearchHits.ts#L17) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 25 | `TQ-QUERY-006` | [src/client/api/useBoardTaskDetail.ts:14](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/api/useBoardTaskDetail.ts#L14) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 26 | `TQ-QUERY-012` | [src/client/api/queries.ts:182](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/api/queries.ts#L182) | Cannot verify @tanstack/react-query#useQuery enabled |
| 27 | `TQ-QUERY-012` | [src/client/api/queries.ts:256](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/api/queries.ts#L256) | Cannot verify @tanstack/react-query#useQuery enabled |
| 28 | `TQ-QUERY-012` | [src/client/api/useBoardSearchHits.ts:17](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/api/useBoardSearchHits.ts#L17) | Cannot verify @tanstack/react-query#useQuery enabled |
| 29 | `TQ-QUERY-012` | [src/client/api/useBoardTaskDetail.ts:14](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/src/client/api/useBoardTaskDetail.ts#L14) | Cannot verify @tanstack/react-query#useQuery enabled |
| 30 | `VITE-001` | [vitest.config.ts:7](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/vitest.config.ts#L7) | Unresolved argument of vite#mergeConfig |
| 31 | `VITE-002` | [vitest.config.ts:7](https://github.com/hiro-league/hirotaskmanager/blob/0ee3c36fbc284d8649795d69aaf3eb9c7776cab3/vitest.config.ts#L7) | Unresolved argument of vite#mergeConfig |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.4 | 0 | 653 | 0 | 0 |
| `@tanstack/react-query` | 5.95.2 | 0 | 196 | 23 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 173 | 6 | 18 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 72 |
| `@testing-library/user-event` | 14.6.1 | 0 | 25 | 0 | 0 |
| `zustand` | 5.0.12 | 0 | 11 | 0 | 0 |
| `@vitejs/plugin-react` | 6.0.1 | 0 | 4 | 0 | 2 |
| `vite` | 8.0.2 | 0 | 0 | 2 | 0 |
| `hono` | 4.12.9 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.2.4 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,063** | **31** | **93** |

<details>
<summary>Results by rule (57 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HONO-016`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/cookie.ts#L261-L267) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 9 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 24 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 7 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 11 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 102 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 104 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 391 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 11 | 0 | 1 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 31 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 11 | 1 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 30 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 11 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 24 | 1 | 6 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 25 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 11 | 1 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 30 | 1 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 2 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 1 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 1 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 4 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 4 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 4 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 4 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 43 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 8 | 10 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 4 | 9 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 8 | 4 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 19 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 44 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 18 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 0 | 0 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 1 | 0 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 22 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 33 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 16 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-006`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react/shallow.ts#L4-L12) | 0 | 5 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.12.9 (rules cover 5.x), `vitest` 3.2.4 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 42 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@dnd-kit/abstract`, `@dnd-kit/helpers`, `@dnd-kit/react`, `@fontsource-variable/plus-jakarta-sans`, `@fontsource/lora`, `@inquirer/prompts`, `@number-flow/react`, `@playwright/test`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-popover`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@tailwindcss/vite`, `@tanstack/react-virtual`, `@testing-library/jest-dom`, `@types/bun`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/parser`, `@uiw/react-md-editor`, `class-variance-authority`, `clsx`, `cmdk`, `commander`, `concurrently`, `emoji-picker-react`, `eslint`, `jsdom`, `lucide-react`, `mermaid`, `motion`, `partycles`, `react-markdown`, `react-router-dom`, `shadcn`, `tailwind-merge`, `tw-animate-css`, `typescript`, `typescript-eslint`, `wait-on`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/hiro-league/hirotaskmanager.git
cd hirotaskmanager
git checkout 0ee3c36fbc284d8649795d69aaf3eb9c7776cab3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

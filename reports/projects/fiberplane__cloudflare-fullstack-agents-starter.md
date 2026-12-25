# fiberplane/cloudflare-fullstack-agents-starter

The scan reported no problems. 26 of the 223 checks stayed open.

| | |
|---|---|
| Project | [fiberplane/cloudflare-fullstack-agents-starter](https://github.com/fiberplane/cloudflare-fullstack-agents-starter), "The Fiberplane Console" |
| Commit | [`3cc21cb`](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/tree/3cc21cb8597767986ca28b4b66e648f53052736a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 112 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 223 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 167 | The code follows the rule |
| Open | 26 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 30 | The rule does not concern this place or the installed version |
| **Total** | **223** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [fiberplane__cloudflare-fullstack-agents-starter.csv](fiberplane__cloudflare-fullstack-agents-starter.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **26** | |

<details>
<summary>All 26 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [worker/lib/auth/auth.ts:22](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/worker/lib/auth/auth.ts#L22) | Cannot verify better-auth#betterAuth secret |
| 2 | `REACT-013` | [app/lib/agent-state/use-agent-connection.ts:25](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/lib/agent-state/use-agent-connection.ts#L25) | Unresolved argument of react#useSyncExternalStore |
| 3 | `REACT-014` | [app/lib/agent-state/use-agent-connection.ts:25](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/lib/agent-state/use-agent-connection.ts#L25) | Unresolved argument of react#useSyncExternalStore |
| 4 | `REACT-DOM-001` | [app/main.tsx:89](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/main.tsx#L89) | A condition decides whether react-dom/client#default.createRoot runs |
| 5 | `RHF-001` | [app/components/ui/form.tsx:37](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/components/ui/form.tsx#L37) | Cannot verify react-hook-form#Controller render |
| 6 | `RHF-010` | [app/components/ui/form.tsx:37](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/components/ui/form.tsx#L37) | Cannot verify react-hook-form#Controller name |
| 7 | `TQ-QUERY-001` | [app/lib/queries/personal-agents.ts:52](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/lib/queries/personal-agents.ts#L52) | Unresolved argument of @tanstack/react-query#useQuery |
| 8 | `TQ-QUERY-001` | [app/lib/queries/personal-agents.ts:56](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/lib/queries/personal-agents.ts#L56) | Unresolved argument of @tanstack/react-query#useQuery |
| 9 | `TQ-QUERY-002` | [app/main.tsx:79](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/main.tsx#L79) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 10 | `TQ-QUERY-006` | [app/lib/queries/personal-agents.ts:52](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/lib/queries/personal-agents.ts#L52) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 11 | `TQ-QUERY-006` | [app/lib/queries/personal-agents.ts:56](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/lib/queries/personal-agents.ts#L56) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 12 | `TQ-QUERY-012` | [app/lib/queries/personal-agents.ts:52](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/lib/queries/personal-agents.ts#L52) | Cannot verify @tanstack/react-query#useQuery enabled |
| 13 | `TQ-QUERY-012` | [app/lib/queries/personal-agents.ts:56](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/lib/queries/personal-agents.ts#L56) | Cannot verify @tanstack/react-query#useQuery enabled |
| 14 | `TQ-QUERY-014` | [app/lib/queries/personal-agents.ts:52](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/lib/queries/personal-agents.ts#L52) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 15 | `TQ-QUERY-014` | [app/lib/queries/personal-agents.ts:56](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/lib/queries/personal-agents.ts#L56) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 16 | `TQ-QUERY-015` | [app/lib/queries/personal-agents.ts:52](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/lib/queries/personal-agents.ts#L52) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 17 | `TQ-QUERY-015` | [app/lib/queries/personal-agents.ts:56](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/lib/queries/personal-agents.ts#L56) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 18 | `TQ-QUERY-016` | [app/lib/queries/personal-agents.ts:52](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/lib/queries/personal-agents.ts#L52) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 19 | `TQ-QUERY-016` | [app/lib/queries/personal-agents.ts:56](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/lib/queries/personal-agents.ts#L56) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 20 | `TQ-QUERY-017` | [app/lib/queries/personal-agents.ts:52](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/lib/queries/personal-agents.ts#L52) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 21 | `TQ-QUERY-017` | [app/lib/queries/personal-agents.ts:56](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/lib/queries/personal-agents.ts#L56) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 22 | `TQ-QUERY-019` | [app/lib/queries/personal-agents.ts:52](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/lib/queries/personal-agents.ts#L52) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 23 | `TQ-QUERY-019` | [app/lib/queries/personal-agents.ts:56](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/lib/queries/personal-agents.ts#L56) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 24 | `TQ-ROUTER-004` | [app/main.tsx:27](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/main.tsx#L27) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 25 | `TQ-ROUTER-005` | [app/main.tsx:80](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/main.tsx#L80) | Cannot verify @tanstack/react-router#RouterProvider router |
| 26 | `TQ-ROUTER-008` | [app/routes/\_authenticated.tsx:6](https://github.com/fiberplane/cloudflare-fullstack-agents-starter/blob/3cc21cb8597767986ca28b4b66e648f53052736a/app/routes/_authenticated.tsx#L6) | A condition decides whether @tanstack/react-router#redirect runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.0 | 0 | 63 | 2 | 0 |
| `@testing-library/react` | 16.3.0 | 0 | 39 | 0 | 1 |
| `@tanstack/react-query` | 5.90.6 | 0 | 20 | 17 | 0 |
| `zod` | 4.1.12 | 0 | 29 | 0 | 0 |
| `drizzle-orm` | 0.44.7 | 0 | 0 | 0 | 18 |
| `@tanstack/react-router` | 1.134.9 | 0 | 11 | 3 | 0 |
| `better-auth` | 1.3.34 | 0 | 3 | 1 | 2 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 4 |
| `ai` | 5.0.113 | 0 | 0 | 0 | 3 |
| `@tanstack/react-form` | 1.23.8 | 0 | 2 | 0 | 0 |
| `hono` | 4.10.4 | 0 | 0 | 0 | 2 |
| `react-hook-form` | 7.66.0 | 0 | 0 | 2 | 0 |
| `react-dom` | 19.2.0 | 0 | 0 | 1 | 0 |
| `tailwindcss` | 4.1.16 | 0 | 0 | 0 | 0 |
| `vite` | 7.1.11 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **167** | **26** | **30** |

<details>
<summary>Results by rule (55 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 1 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 2 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 2 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 6 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 9 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 3 |
| [`HONO-003`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/validator/validator.ts#L167-L174) | 0 | 0 | 0 | 2 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 14 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 10 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 29 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 10 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 10 | 0 | 0 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 9 | 0 | 1 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 10 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 3 | 2 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 2 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 2 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 8 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 2 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 8 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 10 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ai` 5.0.113 (rules cover 7.x), `drizzle-orm` 0.44.7 (rules cover 0.x), `hono` 4.10.4 (rules cover 5.x), `vite` 7.1.11 (rules cover 8.x), `vitest` 3.2.4 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 63 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/anthropic`, `@ai-sdk/openai`, `@ai-sdk/provider`, `@ai-sdk/react`, `@biomejs/biome`, `@cloudflare/vite-plugin`, `@hono/zod-validator`, `@hookform/resolvers`, `@libsql/client`, `@logtape/logtape`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-avatar`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-tooltip`, `@shikijs/langs-precompiled`, `@shikijs/rehype`, `@tailwindcss/vite`, `@tanstack/react-router-devtools`, `@tanstack/router-plugin`, `@testing-library/jest-dom`, `@types/hast`, `@types/jsdom`, `@types/react`, `@types/react-dom`, `@types/throttle-debounce`, `@types/ws`, `@vitejs/plugin-react-swc`, `agents`, `ai-gateway-provider`, `class-variance-authority`, `clsx`, `dotenv`, `drizzle-kit`, `globals`, `hast`, `hast-util-to-jsx-runtime`, `hastscript`, `jsdom`, `lucide-react`, `nanoid`, `next-themes`, `react-markdown`, `rehype-sanitize`, `rehype-slug`, `remark-gfm`, `remark-linkify`, `shadcn`, `shiki`, `sonner`, `tailwind-merge`, `throttle-debounce`, `tw-animate-css`, `typescript`, `unified`, `use-stick-to-bottom`, `vite-plugin-svgr`, `wrangler`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/fiberplane/cloudflare-fullstack-agents-starter.git
cd cloudflare-fullstack-agents-starter
git checkout 3cc21cb8597767986ca28b4b66e648f53052736a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

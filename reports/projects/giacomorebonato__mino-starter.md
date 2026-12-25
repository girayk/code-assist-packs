# giacomorebonato/mino-starter

The scan reported no problems. 29 of the 92 checks stayed open.

| | |
|---|---|
| Project | [giacomorebonato/mino-starter](https://github.com/giacomorebonato/mino-starter) |
| Commit | [`c565d2e`](https://github.com/giacomorebonato/mino-starter/tree/c565d2e4316cb11c986a276339a5d30d9fcec768) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 50 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 92 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 57 | The code follows the rule |
| Open | 29 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **92** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [giacomorebonato__mino-starter.csv](giacomorebonato__mino-starter.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 29 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **29** | |

<details>
<summary>All 29 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [backend/auth/auth.ts:22](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/backend/auth/auth.ts#L22) | Cannot verify better-auth#betterAuth secret |
| 2 | `TQ-QUERY-001` | [frontend/components/note-form.tsx:23](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/components/note-form.tsx#L23) | Unresolved argument of @tanstack/react-query#useMutation |
| 3 | `TQ-QUERY-001` | [frontend/components/note-list.tsx:7](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/components/note-list.tsx#L7) | Unresolved argument of @tanstack/react-query#useQuery |
| 4 | `TQ-QUERY-001` | [frontend/components/note-list.tsx:8](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/components/note-list.tsx#L8) | Unresolved argument of @tanstack/react-query#useMutation |
| 5 | `TQ-QUERY-001` | [frontend/routes/home.tsx:7](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/routes/home.tsx#L7) | Unresolved argument of @tanstack/react-query#useQuery |
| 6 | `TQ-QUERY-006` | [frontend/components/note-list.tsx:7](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/components/note-list.tsx#L7) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 7 | `TQ-QUERY-006` | [frontend/routes/home.tsx:7](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/routes/home.tsx#L7) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 8 | `TQ-QUERY-012` | [frontend/components/note-list.tsx:7](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/components/note-list.tsx#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 9 | `TQ-QUERY-012` | [frontend/routes/home.tsx:7](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/routes/home.tsx#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 10 | `TQ-QUERY-014` | [frontend/components/note-list.tsx:7](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/components/note-list.tsx#L7) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 11 | `TQ-QUERY-014` | [frontend/routes/home.tsx:7](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/routes/home.tsx#L7) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 12 | `TQ-QUERY-015` | [frontend/components/note-form.tsx:23](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/components/note-form.tsx#L23) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 13 | `TQ-QUERY-015` | [frontend/components/note-list.tsx:7](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/components/note-list.tsx#L7) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 14 | `TQ-QUERY-015` | [frontend/components/note-list.tsx:8](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/components/note-list.tsx#L8) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 15 | `TQ-QUERY-015` | [frontend/routes/home.tsx:7](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/routes/home.tsx#L7) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 16 | `TQ-QUERY-016` | [frontend/components/note-list.tsx:7](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/components/note-list.tsx#L7) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 17 | `TQ-QUERY-016` | [frontend/routes/home.tsx:7](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/routes/home.tsx#L7) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 18 | `TQ-QUERY-017` | [frontend/components/note-list.tsx:7](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/components/note-list.tsx#L7) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 19 | `TQ-QUERY-017` | [frontend/routes/home.tsx:7](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/routes/home.tsx#L7) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 20 | `TQ-QUERY-019` | [frontend/components/note-list.tsx:7](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/components/note-list.tsx#L7) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 21 | `TQ-QUERY-019` | [frontend/routes/home.tsx:7](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/routes/home.tsx#L7) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 22 | `TQ-ROUTER-004` | [frontend/router.tsx:44](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/router.tsx#L44) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 23 | `TQ-ROUTER-005` | [frontend/main.tsx:20](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/frontend/main.tsx#L20) | Cannot verify @tanstack/react-router#RouterProvider router |
| 24 | `TRPC-003` | [backend/trpc/notes.ts:15](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/backend/trpc/notes.ts#L15) | Unresolved argument of @trpc/server#initTRPC.context |
| 25 | `TRPC-003` | [backend/trpc/public.ts:6](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/backend/trpc/public.ts#L6) | Unresolved argument of @trpc/server#initTRPC.context |
| 26 | `TRPC-003` | [backend/trpc/root.ts:8](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/backend/trpc/root.ts#L8) | Unresolved argument of @trpc/server#initTRPC.context |
| 27 | `TRPC-014` | [backend/trpc/notes.ts:15](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/backend/trpc/notes.ts#L15) | Unresolved argument of @trpc/server#initTRPC.context |
| 28 | `TRPC-014` | [backend/trpc/public.ts:6](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/backend/trpc/public.ts#L6) | Unresolved argument of @trpc/server#initTRPC.context |
| 29 | `TRPC-014` | [backend/trpc/root.ts:8](https://github.com/giacomorebonato/mino-starter/blob/c565d2e4316cb11c986a276339a5d30d9fcec768/backend/trpc/root.ts#L8) | Unresolved argument of @trpc/server#initTRPC.context |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.101.4 | 0 | 3 | 20 | 0 |
| `@tanstack/react-router` | 1.170.18 | 0 | 19 | 2 | 0 |
| `@trpc/server` | 11.18.0 | 0 | 9 | 6 | 3 |
| `zod` | 4.4.3 | 0 | 9 | 0 | 0 |
| `@prisma/client` | 7.10.0 | 0 | 7 | 0 | 1 |
| `@tanstack/react-form` | 1.33.5 | 0 | 4 | 0 | 0 |
| `zustand` | 5.0.16 | 0 | 3 | 0 | 1 |
| `better-auth` | 1.7.1 | 0 | 1 | 1 | 1 |
| `react` | 19.2.8 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **57** | **29** | **6** |

<details>
<summary>Results by rule (51 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 2 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 0 | 4 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 4 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TRPC-003`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 0 | 3 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 3 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 3 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 0 | 3 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 1 | 0 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 1 | 0 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 1 | 0 | 0 |
| [`TRPC-014`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 0 | 3 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 6 | 0 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 0 | 0 | 1 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-005`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L26-L37) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@lightpanda/browser`, `@playwright/test`, `@tailwindcss/cli`, `@tanstack/intent`, `@tanstack/react-devtools`, `@tanstack/react-form-devtools`, `@tanstack/react-query-devtools`, `@trpc/client`, `@trpc/tanstack-react-query`, `@types/bun`, `@types/react`, `@types/react-dom`, `bun-plugin-tailwind`, `daisyui`, `isbot`, `knip`, `lefthook`, `prisma`, `prisma-adapter-bun-sqlite`, `react-doctor`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/giacomorebonato/mino-starter.git
cd mino-starter
git checkout c565d2e4316cb11c986a276339a5d30d9fcec768
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

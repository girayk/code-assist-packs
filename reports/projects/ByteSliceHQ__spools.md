# ByteSliceHQ/spools

The scan reported no problems. 38 of the 988 checks stayed open.

| | |
|---|---|
| Project | [ByteSliceHQ/spools](https://github.com/ByteSliceHQ/spools), "Open source backend for custom business software, built for coding agents" |
| Commit | [`768fae9`](https://github.com/ByteSliceHQ/spools/tree/768fae93acab100cd2b562278c003beccc62900b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 468 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 988 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 939 | The code follows the rule |
| Open | 38 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 11 | The rule does not concern this place or the installed version |
| **Total** | **988** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ByteSliceHQ__spools.csv](ByteSliceHQ__spools.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 34 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **38** | |

<details>
<summary>All 38 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [packages/spools/src/adapters/auth/better-auth/server.ts:83](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/packages/spools/src/adapters/auth/better-auth/server.ts#L83) | Cannot verify better-auth/minimal#betterAuth secret |
| 2 | `RESEND-004` | [packages/spools/src/adapters/email/resend/server.ts:66](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/packages/spools/src/adapters/email/resend/server.ts#L66) | A condition decides whether resend#Resend runs |
| 3 | `TQ-QUERY-001` | [examples/tanstack-start/src/routes/new.tsx:36](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/new.tsx#L36) | Unresolved argument of @tanstack/react-query#useMutation |
| 4 | `TQ-QUERY-003` | [examples/tanstack-start/src/routes/index.tsx:45](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/index.tsx#L45) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 5 | `TQ-QUERY-003` | [examples/tanstack-start/src/routes/new.tsx:21](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/new.tsx#L21) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 6 | `TQ-QUERY-006` | [examples/tanstack-start/src/routes/index.tsx:45](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/index.tsx#L45) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 7 | `TQ-QUERY-006` | [examples/tanstack-start/src/routes/index.tsx:56](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/index.tsx#L56) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 8 | `TQ-QUERY-006` | [examples/tanstack-start/src/routes/new.tsx:21](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/new.tsx#L21) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 9 | `TQ-QUERY-012` | [examples/tanstack-start/src/routes/index.tsx:56](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/index.tsx#L56) | Cannot verify @tanstack/react-query#useQuery enabled |
| 10 | `TQ-QUERY-014` | [examples/tanstack-start/src/routes/index.tsx:45](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/index.tsx#L45) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 11 | `TQ-QUERY-014` | [examples/tanstack-start/src/routes/index.tsx:56](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/index.tsx#L56) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 12 | `TQ-QUERY-014` | [examples/tanstack-start/src/routes/new.tsx:21](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/new.tsx#L21) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 13 | `TQ-QUERY-015` | [examples/tanstack-start/src/routes/index.tsx:45](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/index.tsx#L45) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 14 | `TQ-QUERY-015` | [examples/tanstack-start/src/routes/index.tsx:56](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/index.tsx#L56) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 15 | `TQ-QUERY-015` | [examples/tanstack-start/src/routes/new.tsx:21](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/new.tsx#L21) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 16 | `TQ-QUERY-015` | [examples/tanstack-start/src/routes/new.tsx:36](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/new.tsx#L36) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 17 | `TQ-QUERY-016` | [examples/tanstack-start/src/routes/index.tsx:45](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/index.tsx#L45) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 18 | `TQ-QUERY-016` | [examples/tanstack-start/src/routes/index.tsx:56](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/index.tsx#L56) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 19 | `TQ-QUERY-016` | [examples/tanstack-start/src/routes/new.tsx:21](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/new.tsx#L21) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 20 | `TQ-QUERY-017` | [examples/tanstack-start/src/routes/index.tsx:45](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/index.tsx#L45) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 21 | `TQ-QUERY-017` | [examples/tanstack-start/src/routes/index.tsx:56](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/index.tsx#L56) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 22 | `TQ-QUERY-017` | [examples/tanstack-start/src/routes/new.tsx:21](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/new.tsx#L21) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 23 | `TQ-QUERY-019` | [examples/tanstack-start/src/routes/index.tsx:56](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/routes/index.tsx#L56) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 24 | `TQ-ROUTER-004` | [apps/docs/src/router.tsx:6](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/apps/docs/src/router.tsx#L6) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 25 | `TQ-ROUTER-004` | [examples/tanstack-start/src/router.tsx:11](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/examples/tanstack-start/src/router.tsx#L11) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 26 | `ZOD-027` | [packages/spools/src/server/marketing-networks.ts:84](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/packages/spools/src/server/marketing-networks.ts#L84) | Unresolved argument of zod#z.object |
| 27 | `ZOD-027` | [packages/spools/src/server/marketing-networks.ts:186](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/packages/spools/src/server/marketing-networks.ts#L186) | Unresolved argument of zod#z.object |
| 28 | `ZOD-027` | [packages/spools/src/server/marketing-networks.ts:208](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/packages/spools/src/server/marketing-networks.ts#L208) | Unresolved argument of zod#z.object |
| 29 | `ZOD-027` | [packages/spools/src/server/marketing-networks.ts:208](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/packages/spools/src/server/marketing-networks.ts#L208) | Unresolved argument of zod#z.object |
| 30 | `ZOD-027` | [packages/spools/src/server/marketing-networks.ts:230](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/packages/spools/src/server/marketing-networks.ts#L230) | Unresolved argument of zod#z.object |
| 31 | `ZOD-027` | [packages/spools/src/server/marketing-networks.ts:240](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/packages/spools/src/server/marketing-networks.ts#L240) | Unresolved argument of zod#z.object |
| 32 | `ZOD-027` | [packages/spools/src/server/marketing.ts:110](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/packages/spools/src/server/marketing.ts#L110) | Unresolved argument of zod#z.object |
| 33 | `ZOD-027` | [packages/spools/src/server/records.ts:178](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/packages/spools/src/server/records.ts#L178) | Unresolved argument of zod#z.object |
| 34 | `ZOD-031` | [packages/spools/src/server/record-rules.ts:384](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/packages/spools/src/server/record-rules.ts#L384) | A condition decides whether zod#z.array runs |
| 35 | `ZOD-056` | [packages/spools/src/server/app-vault.ts:48](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/packages/spools/src/server/app-vault.ts#L48) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 36 | `ZOD-056` | [packages/spools/src/server/idempotency.ts:183](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/packages/spools/src/server/idempotency.ts#L183) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 37 | `ZOD-056` | [packages/spools/src/server/marketing-networks.ts:83](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/packages/spools/src/server/marketing-networks.ts#L83) | A condition decides whether zod#z.string runs |
| 38 | `ZOD-056` | [packages/spools/src/server/record-rules.ts:384](https://github.com/ByteSliceHQ/spools/blob/768fae93acab100cd2b562278c003beccc62900b/packages/spools/src/server/record-rules.ts#L384) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 855 | 13 | 0 |
| `react` | 19.3.1 | 0 | 38 | 0 | 0 |
| `@tanstack/react-router` | 1.170.46 | 0 | 31 | 2 | 0 |
| `@tanstack/react-query` | 5.108.4 | 0 | 4 | 21 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 10 | 0 | 2 |
| `better-auth` | 1.7.27 | 0 | 1 | 1 | 1 |
| `resend` | 6.38.0 | 0 | 0 | 1 | 2 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 3 |
| `ai` | 6.0.330 | 0 | 0 | 0 | 2 |
| `vite` | 8.3.8 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **939** | **38** | **11** |

<details>
<summary>Results by rule (48 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 0 | 0 | 1 |
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 1 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 11 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 7 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 14 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 0 | 0 | 2 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 2 | 1 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 4 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 23 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 2 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 2 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 39 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 50 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 3 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 201 | 8 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 15 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 119 | 1 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 422 | 4 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ai` 6.0.330 (rules cover 7.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 43 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@changesets/cli`, `@cipherstash/stack`, `@clerk/backend`, `@clerk/tanstack-react-start`, `@commitlint/cli`, `@commitlint/config-conventional`, `@effect/sql-pg`, `@effect/sql-pglite`, `@effect/tsgo`, `@happy-dom/global-registrator`, `@oxlint/plugins`, `@prisma/orm-postgres`, `@stylistic/eslint-plugin`, `@swirls/sdk`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tanstack/oracles`, `@tanstack/query-core`, `@tanstack/react-router-ssr-query`, `@tanstack/react-start`, `@types/bun`, `@types/react`, `@types/react-dom`, `clsx`, `cmdk`, `effect`, `eve`, `fast-check`, `github-slugger`, `lucide-react`, `marked`, `nitro`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `prisma`, `radix-ui`, `shiki`, `supabase`, `tailwind-merge`, `turbo`, `typescript`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ByteSliceHQ/spools.git
cd spools
git checkout 768fae93acab100cd2b562278c003beccc62900b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

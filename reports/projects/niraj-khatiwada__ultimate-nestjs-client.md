# niraj-khatiwada/ultimate-nestjs-client

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client) |
| Commit | [`938273d`](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 82 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 195 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 101 | The code follows the rule |
| Open | 28 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 65 | The rule does not concern this place or the installed version |
| **Total** | **195** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [niraj-khatiwada__ultimate-nestjs-client.csv](niraj-khatiwada__ultimate-nestjs-client.csv).

## Findings

### 1. Warning: `TQ-QUERY-008`, 1 place

| | |
|---|---|
| Rule | `TQ-QUERY-008` ([source](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377)) |
| Severity | Warning |
| Library | `@tanstack/react-query` 5.75.2 |
| Review | Not reviewed |

**Problem.** @tanstack/react-query#infiniteQueryOptions requires getNextPageParam.

**Fix.** Supply a callback that returns the next page parameter or null or undefined at the end.

<details>
<summary>The place</summary>

- [src/api/gen/@tanstack/react-query.gen.ts:205](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/api/gen/%40tanstack/react-query.gen.ts#L205)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 28 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **28** | |

<details>
<summary>All 28 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TQ-QUERY-001` | [src/routes/dashboard/index.tsx:12](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/routes/dashboard/index.tsx#L12) | Unresolved argument of @tanstack/react-query#useQuery |
| 2 | `TQ-QUERY-002` | [src/providers/QueryClientProvider.tsx:58](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/providers/QueryClientProvider.tsx#L58) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 3 | `TQ-QUERY-006` | [src/api/gen/@tanstack/react-query.gen.ts:86](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/api/gen/%40tanstack/react-query.gen.ts#L86) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 4 | `TQ-QUERY-006` | [src/api/gen/@tanstack/react-query.gen.ts:107](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/api/gen/%40tanstack/react-query.gen.ts#L107) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 5 | `TQ-QUERY-006` | [src/api/gen/@tanstack/react-query.gen.ts:128](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/api/gen/%40tanstack/react-query.gen.ts#L128) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 6 | `TQ-QUERY-006` | [src/api/gen/@tanstack/react-query.gen.ts:149](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/api/gen/%40tanstack/react-query.gen.ts#L149) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 7 | `TQ-QUERY-006` | [src/api/gen/@tanstack/react-query.gen.ts:205](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/api/gen/%40tanstack/react-query.gen.ts#L205) | Cannot verify @tanstack/react-query#infiniteQueryOptions queryKey |
| 8 | `TQ-QUERY-006` | [src/api/gen/@tanstack/react-query.gen.ts:252](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/api/gen/%40tanstack/react-query.gen.ts#L252) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 9 | `TQ-QUERY-006` | [src/api/gen/@tanstack/react-query.gen.ts:297](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/api/gen/%40tanstack/react-query.gen.ts#L297) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 10 | `TQ-QUERY-006` | [src/api/gen/@tanstack/react-query.gen.ts:342](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/api/gen/%40tanstack/react-query.gen.ts#L342) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 11 | `TQ-QUERY-006` | [src/api/gen/@tanstack/react-query.gen.ts:387](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/api/gen/%40tanstack/react-query.gen.ts#L387) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 12 | `TQ-QUERY-006` | [src/routes/account/settings/ui/Profile.tsx:40](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/routes/account/settings/ui/Profile.tsx#L40) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 13 | `TQ-QUERY-006` | [src/routes/dashboard/index.tsx:12](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/routes/dashboard/index.tsx#L12) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 14 | `TQ-QUERY-012` | [src/routes/account/settings/ui/Profile.tsx:40](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/routes/account/settings/ui/Profile.tsx#L40) | Cannot verify @tanstack/react-query#useQuery enabled |
| 15 | `TQ-QUERY-012` | [src/routes/dashboard/index.tsx:12](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/routes/dashboard/index.tsx#L12) | Cannot verify @tanstack/react-query#useQuery enabled |
| 16 | `TQ-QUERY-014` | [src/routes/account/settings/ui/Profile.tsx:40](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/routes/account/settings/ui/Profile.tsx#L40) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 17 | `TQ-QUERY-014` | [src/routes/dashboard/index.tsx:12](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/routes/dashboard/index.tsx#L12) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 18 | `TQ-QUERY-015` | [src/routes/account/settings/ui/Profile.tsx:40](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/routes/account/settings/ui/Profile.tsx#L40) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 19 | `TQ-QUERY-015` | [src/routes/dashboard/index.tsx:12](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/routes/dashboard/index.tsx#L12) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 20 | `TQ-QUERY-016` | [src/routes/account/settings/ui/Profile.tsx:40](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/routes/account/settings/ui/Profile.tsx#L40) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 21 | `TQ-QUERY-016` | [src/routes/dashboard/index.tsx:12](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/routes/dashboard/index.tsx#L12) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 22 | `TQ-QUERY-017` | [src/routes/account/settings/ui/Profile.tsx:40](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/routes/account/settings/ui/Profile.tsx#L40) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 23 | `TQ-QUERY-017` | [src/routes/dashboard/index.tsx:12](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/routes/dashboard/index.tsx#L12) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 24 | `TQ-QUERY-019` | [src/routes/account/settings/ui/Profile.tsx:40](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/routes/account/settings/ui/Profile.tsx#L40) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 25 | `TQ-QUERY-019` | [src/routes/dashboard/index.tsx:12](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/routes/dashboard/index.tsx#L12) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 26 | `TQ-ROUTER-004` | [src/main.tsx:8](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/main.tsx#L8) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 27 | `TQ-ROUTER-005` | [src/main.tsx:29](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/main.tsx#L29) | Cannot verify @tanstack/react-router#RouterProvider router |
| 28 | `TQ-ROUTER-017` | [src/components/Link/index.tsx:14](https://github.com/niraj-khatiwada/ultimate-nestjs-client/blob/938273d0e48d48030c934679a52b3d1ffebfb80d/src/components/Link/index.tsx#L14) | Cannot verify @tanstack/react-router#Link preload |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.75.2 | 1 | 68 | 25 | 0 |
| `zod` | 3.24.3 | 0 | 0 | 0 | 36 |
| `@tanstack/react-form` | 1.9.0 | 0 | 23 | 0 | 0 |
| `react` | 18.3.1 | 0 | 0 | 0 | 22 |
| `@tanstack/react-router` | 1.97.21 | 0 | 6 | 3 | 0 |
| `@vitejs/plugin-react` | 4.3.4 | 0 | 0 | 0 | 6 |
| `zustand` | 5.0.3 | 0 | 4 | 0 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 1 |
| `better-auth` | 1.2.7 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.3 | 0 | 0 | 0 | 0 |
| `vite` | 6.0.11 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **101** | **28** | **65** |

<details>
<summary>Results by rule (41 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 2 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 8 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 1 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 9 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 0 | 1 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 11 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 11 | 0 | 0 |
| [`TQ-FORM-016`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/types.ts#L162-L175) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 5 | 1 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 9 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 2 | 11 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 1 | 0 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 2 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 2 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 2 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 2 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 2 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 12 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 24 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.3.4 (rules cover 6.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.3 (rules cover 4.x), `vite` 6.0.11 (rules cover 8.x), `zod` 3.24.3 (rules cover 4.x).
- **No matching code.** The rules for `better-auth` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 45 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@heroui/react`, `@heroui/theme`, `@heroui/use-theme`, `@hey-api/client-fetch`, `@hey-api/openapi-ts`, `@svgr/webpack`, `@tanstack/query-sync-storage-persister`, `@tanstack/react-query-persist-client`, `@tanstack/router-devtools`, `@tanstack/router-plugin`, `@types/lodash`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `autoprefixer`, `clsx`, `eslint`, `eslint-config-airbnb`, `eslint-config-airbnb-typescript`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-unused-imports`, `framer-motion`, `husky`, `lint-staged`, `lodash`, `postcss`, `prettier`, `prettier-plugin-organize-imports`, `react-qr-code`, `socket.io-client`, `sonner`, `tailwind-merge`, `typescript`, `ua-parser-js`, `vaul`, `vite-plugin-eslint`, `vite-plugin-svgr`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/niraj-khatiwada/ultimate-nestjs-client.git
cd ultimate-nestjs-client
git checkout 938273d0e48d48030c934679a52b3d1ffebfb80d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

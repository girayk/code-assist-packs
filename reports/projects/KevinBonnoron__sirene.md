# KevinBonnoron/sirene

The scan reported no problems. 40 of the 504 checks stayed open.

| | |
|---|---|
| Project | [KevinBonnoron/sirene](https://github.com/KevinBonnoron/sirene), "Self-hosted multi-backend text-to-speech platform with voice cloning and a modern web UI" |
| Commit | [`385f5d4`](https://github.com/KevinBonnoron/sirene/tree/385f5d4ebc206fadaa71448c9dae68b0d6ed6172) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 229 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 504 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 364 | The code follows the rule |
| Open | 40 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 100 | The rule does not concern this place or the installed version |
| **Total** | **504** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [KevinBonnoron__sirene.csv](KevinBonnoron__sirene.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 33 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| **Total** | **40** | |

<details>
<summary>All 40 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-013` | [apps/client/src/hooks/use-jobs.ts:80](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/hooks/use-jobs.ts#L80) | Unresolved argument of react#useSyncExternalStore |
| 2 | `REACT-014` | [apps/client/src/hooks/use-jobs.ts:80](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/hooks/use-jobs.ts#L80) | Unresolved argument of react#useSyncExternalStore |
| 3 | `REACT-DOM-001` | [apps/client/src/main.tsx:29](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/main.tsx#L29) | A condition decides whether react-dom/client#default.createRoot runs |
| 4 | `TQ-FORM-006` | [apps/client/src/lib/form.ts:28](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/lib/form.ts#L28) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 5 | `TQ-QUERY-001` | [apps/client/src/hooks/use-setup-status.ts:28](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/hooks/use-setup-status.ts#L28) | Unresolved argument of @tanstack/react-query#useQuery |
| 6 | `TQ-QUERY-001` | [apps/client/src/providers/auth-provider.tsx:82](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/providers/auth-provider.tsx#L82) | Unresolved argument of @tanstack/react-query#useQuery |
| 7 | `TQ-QUERY-002` | [apps/client/src/routes/\_\_root.tsx:19](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/routes/__root.tsx#L19) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 8 | `TQ-QUERY-006` | [apps/client/src/components/admin/general-page.tsx:19](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/components/admin/general-page.tsx#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 9 | `TQ-QUERY-006` | [apps/client/src/components/admin/server-detail-page.tsx:126](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/components/admin/server-detail-page.tsx#L126) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 10 | `TQ-QUERY-006` | [apps/client/src/hooks/use-models.ts:21](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/hooks/use-models.ts#L21) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 11 | `TQ-QUERY-006` | [apps/client/src/hooks/use-models.ts:27](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/hooks/use-models.ts#L27) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 12 | `TQ-QUERY-006` | [apps/client/src/hooks/use-setup-status.ts:20](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/hooks/use-setup-status.ts#L20) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 13 | `TQ-QUERY-006` | [apps/client/src/hooks/use-setup-status.ts:28](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/hooks/use-setup-status.ts#L28) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 14 | `TQ-QUERY-006` | [apps/client/src/providers/auth-provider.tsx:72](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/providers/auth-provider.tsx#L72) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 15 | `TQ-QUERY-006` | [apps/client/src/providers/auth-provider.tsx:82](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/providers/auth-provider.tsx#L82) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 16 | `TQ-QUERY-012` | [apps/client/src/components/admin/server-detail-page.tsx:108](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/components/admin/server-detail-page.tsx#L108) | Cannot verify @tanstack/react-query#useQuery enabled |
| 17 | `TQ-QUERY-012` | [apps/client/src/components/admin/server-detail-page.tsx:114](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/components/admin/server-detail-page.tsx#L114) | Cannot verify @tanstack/react-query#useQuery enabled |
| 18 | `TQ-QUERY-012` | [apps/client/src/components/auth/cli-auth-page.tsx:35](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/components/auth/cli-auth-page.tsx#L35) | Cannot verify @tanstack/react-query#useQuery enabled |
| 19 | `TQ-QUERY-012` | [apps/client/src/components/auth/register-form.tsx:18](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/components/auth/register-form.tsx#L18) | Cannot verify @tanstack/react-query#useQuery enabled |
| 20 | `TQ-QUERY-012` | [apps/client/src/components/voice/voice-dialog/voice-model-picker.tsx:54](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/components/voice/voice-dialog/voice-model-picker.tsx#L54) | Cannot verify @tanstack/react-query#useQuery enabled |
| 21 | `TQ-QUERY-012` | [apps/client/src/hooks/use-setup-status.ts:28](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/hooks/use-setup-status.ts#L28) | Cannot verify @tanstack/react-query#useQuery enabled |
| 22 | `TQ-QUERY-012` | [apps/client/src/providers/auth-provider.tsx:82](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/providers/auth-provider.tsx#L82) | Cannot verify @tanstack/react-query#useQuery enabled |
| 23 | `TQ-QUERY-014` | [apps/client/src/hooks/use-setup-status.ts:28](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/hooks/use-setup-status.ts#L28) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 24 | `TQ-QUERY-014` | [apps/client/src/providers/auth-provider.tsx:82](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/providers/auth-provider.tsx#L82) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 25 | `TQ-QUERY-015` | [apps/client/src/hooks/use-setup-status.ts:28](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/hooks/use-setup-status.ts#L28) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 26 | `TQ-QUERY-015` | [apps/client/src/providers/auth-provider.tsx:82](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/providers/auth-provider.tsx#L82) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 27 | `TQ-QUERY-016` | [apps/client/src/hooks/use-setup-status.ts:28](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/hooks/use-setup-status.ts#L28) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 28 | `TQ-QUERY-016` | [apps/client/src/providers/auth-provider.tsx:82](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/providers/auth-provider.tsx#L82) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 29 | `TQ-QUERY-017` | [apps/client/src/hooks/use-setup-status.ts:28](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/hooks/use-setup-status.ts#L28) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 30 | `TQ-QUERY-017` | [apps/client/src/providers/auth-provider.tsx:82](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/providers/auth-provider.tsx#L82) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 31 | `TQ-QUERY-019` | [apps/client/src/hooks/use-setup-status.ts:28](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/hooks/use-setup-status.ts#L28) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 32 | `TQ-QUERY-019` | [apps/client/src/providers/auth-provider.tsx:82](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/providers/auth-provider.tsx#L82) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 33 | `TQ-ROUTER-004` | [apps/client/src/main.tsx:14](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/main.tsx#L14) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 34 | `TQ-ROUTER-005` | [apps/client/src/main.tsx:32](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/main.tsx#L32) | Cannot verify @tanstack/react-router#RouterProvider router |
| 35 | `TQ-ROUTER-008` | [apps/client/src/routes/\_app.tsx:13](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/routes/_app.tsx#L13) | A condition decides whether @tanstack/react-router#redirect runs |
| 36 | `TQ-ROUTER-008` | [apps/client/src/routes/\_app.tsx:17](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/routes/_app.tsx#L17) | A condition decides whether @tanstack/react-router#redirect runs |
| 37 | `TQ-ROUTER-008` | [apps/client/src/routes/\_app/admin.tsx:8](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/routes/_app/admin.tsx#L8) | A condition decides whether @tanstack/react-router#redirect runs |
| 38 | `TQ-ROUTER-008` | [apps/client/src/routes/\_auth.tsx:12](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/routes/_auth.tsx#L12) | A condition decides whether @tanstack/react-router#redirect runs |
| 39 | `TQ-ROUTER-008` | [apps/client/src/routes/\_auth.tsx:16](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/routes/_auth.tsx#L16) | A condition decides whether @tanstack/react-router#redirect runs |
| 40 | `TQ-ROUTER-008` | [apps/client/src/routes/setup.tsx:10](https://github.com/KevinBonnoron/sirene/blob/385f5d4ebc206fadaa71448c9dae68b0d6ed6172/apps/client/src/routes/setup.tsx#L10) | A condition decides whether @tanstack/react-router#redirect runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.0 | 0 | 221 | 2 | 0 |
| `@tanstack/react-query` | 5.103.1 | 0 | 107 | 28 | 0 |
| `react-i18next` | 16.6.6 | 0 | 0 | 0 | 93 |
| `@tanstack/react-router` | 1.170.38 | 0 | 26 | 8 | 0 |
| `zod` | 4.6.5 | 0 | 8 | 0 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `@tanstack/react-form` | 1.33.5 | 0 | 2 | 1 | 0 |
| `i18next` | 25.10.10 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.3.0 | 0 | 0 | 1 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 6.4.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **364** | **40** | **100** |

<details>
<summary>Results by rule (42 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 6 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 42 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 49 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 117 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 93 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 19 | 2 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 7 | 8 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 6 | 7 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 2 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 2 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 2 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 2 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 2 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 2 | 6 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 19 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 5 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `i18next` 25.10.10 (rules cover 27.x), `react-i18next` 16.6.6 (rules cover 18.x), `vite` 6.4.3 (rules cover 8.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 37 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@tailwindcss/vite`, `@tanstack/db`, `@tanstack/react-db`, `@tanstack/react-router-devtools`, `@tanstack/react-store`, `@tanstack/router-plugin`, `@tiptap/core`, `@tiptap/extension-placeholder`, `@tiptap/react`, `@tiptap/starter-kit`, `@types/bun`, `@types/node`, `@types/react`, `@types/react-dom`, `bun-types`, `citty`, `class-variance-authority`, `clsx`, `concurrently`, `fflate`, `lucide-react`, `pocketbase`, `pocketbase-db-collection`, `radix-ui`, `react-charts`, `react-doctor`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`, `universal-client`, `vitepress`, `wavesurfer.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/KevinBonnoron/sirene.git
cd sirene
git checkout 385f5d4ebc206fadaa71448c9dae68b0d6ed6172
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# khusenov/frontend-boilerplate

The scan reported no problems. 50 of the 1,241 checks stayed open.

| | |
|---|---|
| Project | [khusenov/frontend-boilerplate](https://github.com/khusenov/frontend-boilerplate), "Production-shaped React + TypeScript frontend template: Vite, TanStack Router/Query/Form, Tailwind CSS v4 and Zod in strict Feature-Sliced Design, with layer boundaries enforced in CI." |
| Commit | [`64e70b6`](https://github.com/khusenov/frontend-boilerplate/tree/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 271 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,241 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,030 | The code follows the rule |
| Open | 50 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 161 | The rule does not concern this place or the installed version |
| **Total** | **1,241** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [khusenov__frontend-boilerplate.csv](khusenov__frontend-boilerplate.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 49 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **50** | |

<details>
<summary>All 50 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-006` | [src/shared/testing/render-with-providers.test.tsx:18](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/shared/testing/render-with-providers.test.tsx#L18) | Unresolved argument of react#use |
| 2 | `REACT-013` | [src/shared/theme/theme-context.ts:26](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/shared/theme/theme-context.ts#L26) | Unresolved argument of react#useSyncExternalStore |
| 3 | `REACT-014` | [src/shared/theme/theme-context.ts:26](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/shared/theme/theme-context.ts#L26) | Unresolved argument of react#useSyncExternalStore |
| 4 | `TLR-005` | [src/shared/testing/render-with-providers.tsx:39](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/shared/testing/render-with-providers.tsx#L39) | Cannot verify @testing-library/react#render onUncaughtError |
| 5 | `TLR-006` | [src/shared/testing/render-with-providers.tsx:49](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/shared/testing/render-with-providers.tsx#L49) | Cannot verify @testing-library/react#renderHook onUncaughtError |
| 6 | `TLR-007` | [src/shared/testing/render-with-providers.tsx:39](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/shared/testing/render-with-providers.tsx#L39) | Cannot verify @testing-library/react#render legacyRoot |
| 7 | `TLR-008` | [src/shared/testing/render-with-providers.tsx:49](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/shared/testing/render-with-providers.tsx#L49) | Cannot verify @testing-library/react#renderHook legacyRoot |
| 8 | `TLR-014` | [src/shared/testing/render-with-providers.tsx:39](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/shared/testing/render-with-providers.tsx#L39) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 9 | `TLR-015` | [src/shared/testing/render-with-providers.tsx:49](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/shared/testing/render-with-providers.tsx#L49) | Cannot verify @testing-library/react#renderHook initialProps, container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, h |
| 10 | `TLUE-027` | [src/shared/testing/render-with-providers.tsx:37](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/shared/testing/render-with-providers.tsx#L37) | Cannot verify @testing-library/user-event#default.setup skipPointerEventsCheck |
| 11 | `TLUE-028` | [src/shared/testing/render-with-providers.tsx:37](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/shared/testing/render-with-providers.tsx#L37) | Unresolved argument of @testing-library/user-event#default.setup |
| 12 | `TQ-FORM-006` | [src/shared/ui/form/use-app-form.ts:8](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/shared/ui/form/use-app-form.ts#L8) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 13 | `TQ-QUERY-001` | [src/features/update-user-name/model/use-update-user-name.ts:27](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/features/update-user-name/model/use-update-user-name.ts#L27) | Unresolved argument of @tanstack/react-query#useMutation |
| 14 | `TQ-QUERY-001` | [src/pages/user-profile/model/use-user-profile.ts:14](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/pages/user-profile/model/use-user-profile.ts#L14) | Unresolved argument of @tanstack/react-query#useQuery |
| 15 | `TQ-QUERY-002` | [src/app/entrypoint/app-providers.tsx:58](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/entrypoint/app-providers.tsx#L58) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 16 | `TQ-QUERY-002` | [src/app/routes/\_authenticated.test.tsx:53](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/routes/_authenticated.test.tsx#L53) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 17 | `TQ-QUERY-002` | [src/app/routes/\_authenticated/users.$userId.test.tsx:55](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/routes/_authenticated/users.%24userId.test.tsx#L55) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 18 | `TQ-QUERY-002` | [src/app/routes/\_authenticated/users.$userId.test.tsx:82](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/routes/_authenticated/users.%24userId.test.tsx#L82) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 19 | `TQ-QUERY-002` | [src/app/routes/sign-in.test.tsx:35](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/routes/sign-in.test.tsx#L35) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 20 | `TQ-QUERY-002` | [src/shared/testing/create-test-harness.tsx:64](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/shared/testing/create-test-harness.tsx#L64) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 21 | `TQ-QUERY-003` | [src/app/router/router-fallback-defaults.test.tsx:105](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/router/router-fallback-defaults.test.tsx#L105) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 22 | `TQ-QUERY-006` | [src/app/router/router-fallback-defaults.test.tsx:105](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/router/router-fallback-defaults.test.tsx#L105) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 23 | `TQ-QUERY-006` | [src/entities/user/api/user-queries.ts:24](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/entities/user/api/user-queries.ts#L24) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 24 | `TQ-QUERY-006` | [src/pages/user-profile/model/use-user-profile.ts:14](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/pages/user-profile/model/use-user-profile.ts#L14) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 25 | `TQ-QUERY-012` | [src/pages/user-profile/model/use-user-profile.ts:14](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/pages/user-profile/model/use-user-profile.ts#L14) | Cannot verify @tanstack/react-query#useQuery enabled |
| 26 | `TQ-QUERY-014` | [src/app/router/router-fallback-defaults.test.tsx:105](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/router/router-fallback-defaults.test.tsx#L105) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 27 | `TQ-QUERY-014` | [src/pages/user-profile/model/use-user-profile.ts:14](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/pages/user-profile/model/use-user-profile.ts#L14) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 28 | `TQ-QUERY-015` | [src/app/router/router-fallback-defaults.test.tsx:105](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/router/router-fallback-defaults.test.tsx#L105) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 29 | `TQ-QUERY-015` | [src/features/update-user-name/model/use-update-user-name.ts:27](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/features/update-user-name/model/use-update-user-name.ts#L27) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 30 | `TQ-QUERY-015` | [src/pages/user-profile/model/use-user-profile.ts:14](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/pages/user-profile/model/use-user-profile.ts#L14) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 31 | `TQ-QUERY-016` | [src/app/router/router-fallback-defaults.test.tsx:105](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/router/router-fallback-defaults.test.tsx#L105) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 32 | `TQ-QUERY-016` | [src/pages/user-profile/model/use-user-profile.ts:14](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/pages/user-profile/model/use-user-profile.ts#L14) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 33 | `TQ-QUERY-017` | [src/app/router/router-fallback-defaults.test.tsx:105](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/router/router-fallback-defaults.test.tsx#L105) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 34 | `TQ-QUERY-017` | [src/pages/user-profile/model/use-user-profile.ts:14](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/pages/user-profile/model/use-user-profile.ts#L14) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 35 | `TQ-QUERY-019` | [src/pages/user-profile/model/use-user-profile.ts:14](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/pages/user-profile/model/use-user-profile.ts#L14) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 36 | `TQ-ROUTER-004` | [src/app/router/create-app-router.ts:16](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/router/create-app-router.ts#L16) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 37 | `TQ-ROUTER-004` | [src/app/router/router-fallback-defaults.test.tsx:223](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/router/router-fallback-defaults.test.tsx#L223) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 38 | `TQ-ROUTER-005` | [src/app/router/app-router-provider.tsx:18](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/router/app-router-provider.tsx#L18) | Cannot verify @tanstack/react-router#RouterProvider router |
| 39 | `TQ-ROUTER-005` | [src/app/router/create-app-router.test.tsx:54](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/router/create-app-router.test.tsx#L54) | Cannot verify @tanstack/react-router#RouterProvider router |
| 40 | `TQ-ROUTER-005` | [src/app/router/router-fallback-defaults.test.tsx:234](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/router/router-fallback-defaults.test.tsx#L234) | Cannot verify @tanstack/react-router#RouterProvider router |
| 41 | `TQ-ROUTER-005` | [src/app/routes/\_authenticated.test.tsx:58](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/routes/_authenticated.test.tsx#L58) | Cannot verify @tanstack/react-router#RouterProvider router |
| 42 | `TQ-ROUTER-005` | [src/app/routes/\_authenticated/users.$userId.test.tsx:60](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/routes/_authenticated/users.%24userId.test.tsx#L60) | Cannot verify @tanstack/react-router#RouterProvider router |
| 43 | `TQ-ROUTER-005` | [src/app/routes/\_authenticated/users.$userId.test.tsx:87](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/routes/_authenticated/users.%24userId.test.tsx#L87) | Cannot verify @tanstack/react-router#RouterProvider router |
| 44 | `TQ-ROUTER-005` | [src/app/routes/sign-in.test.tsx:37](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/routes/sign-in.test.tsx#L37) | Cannot verify @tanstack/react-router#RouterProvider router |
| 45 | `TQ-ROUTER-009` | [src/app/router/route-error-fallback.tsx:42](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/router/route-error-fallback.tsx#L42) | A condition decides whether @tanstack/react-router#notFound runs |
| 46 | `TQ-ROUTER-016` | [src/app/router/create-app-router.ts:16](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/router/create-app-router.ts#L16) | Cannot verify @tanstack/react-router#createRouter defaultPreload |
| 47 | `TQ-ROUTER-016` | [src/app/router/router-fallback-defaults.test.tsx:223](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/router/router-fallback-defaults.test.tsx#L223) | Cannot verify @tanstack/react-router#createRouter defaultPreload |
| 48 | `TQ-ROUTER-018` | [src/app/router/create-app-router.ts:16](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/router/create-app-router.ts#L16) | Cannot verify @tanstack/react-router#createRouter parseSearch, stringifySearch |
| 49 | `TQ-ROUTER-018` | [src/app/router/router-fallback-defaults.test.tsx:223](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/src/app/router/router-fallback-defaults.test.tsx#L223) | Cannot verify @tanstack/react-router#createRouter parseSearch, stringifySearch |
| 50 | `VITE-007` | [vite.config.ts:22](https://github.com/khusenov/frontend-boilerplate/blob/64e70b6f6c03d5cb0474ecb323c3a6a096fc5938/vite.config.ts#L22) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 564 | 6 | 126 |
| `@testing-library/user-event` | 14.6.9 | 0 | 209 | 2 | 0 |
| `@tanstack/react-query` | 5.107.1 | 0 | 63 | 23 | 0 |
| `@tanstack/react-router` | 1.170.46 | 0 | 52 | 14 | 0 |
| `vitest` | 5.1.0 | 0 | 59 | 0 | 0 |
| `react` | 19.3.0 | 0 | 31 | 3 | 0 |
| `zod` | 4.6.7 | 0 | 33 | 0 | 0 |
| `react-i18next` | 17.1.13 | 0 | 0 | 0 | 26 |
| `axios` | 1.21.1 | 0 | 8 | 0 | 3 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 6 | 0 | 1 |
| `i18next` | 26.7.2 | 0 | 0 | 0 | 5 |
| `@tanstack/react-form` | 1.33.5 | 0 | 2 | 1 | 0 |
| `vite` | 8.3.8 | 0 | 2 | 1 | 0 |
| `react-dom` | 19.3.0 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,030** | **50** | **161** |

<details>
<summary>Results by rule (86 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 2 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 3 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 0 | 0 | 1 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 0 | 0 | 4 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 7 | 1 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 7 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 12 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 0 | 2 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 0 | 0 | 2 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 21 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 110 | 0 | 1 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 27 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 110 | 1 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 26 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 110 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 11 | 1 | 15 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 69 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 70 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 4 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 110 | 1 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 26 | 1 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 44 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 30 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 10 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 1 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 10 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 35 | 1 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 35 | 1 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 10 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 30 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 3 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 4 | 2 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 2 | 6 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 3 | 3 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 2 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 22 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 2 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 3 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 2 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 2 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 1 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 11 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 11 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 11 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 7 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 2 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 11 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 0 | 2 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 24 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 30 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 4 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 15 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 17 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `i18next` 26.7.2 (rules cover 27.x), `react-i18next` 17.1.13 (rules cover 18.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 44 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@commitlint/types`, `@eslint-react/eslint-plugin`, `@eslint/js`, `@feature-sliced/steiger-plugin`, `@playwright/test`, `@standard-schema/spec`, `@tailwindcss/vite`, `@tanstack/eslint-plugin-query`, `@tanstack/eslint-plugin-router`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@tanstack/router-plugin`, `@testing-library/jest-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `@vitest/eslint-plugin`, `class-variance-authority`, `clsx`, `dependency-cruiser`, `eslint`, `eslint-config-prettier`, `eslint-plugin-import-x`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `i18next-browser-languagedetector`, `i18next-resources-to-backend`, `jsdom`, `lefthook`, `msw`, `oxlint`, `prettier`, `prettier-plugin-tailwindcss`, `radix-ui`, `react-error-boundary`, `sonner`, `steiger`, `tailwind-merge`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/khusenov/frontend-boilerplate.git
cd frontend-boilerplate
git checkout 64e70b6f6c03d5cb0474ecb323c3a6a096fc5938
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

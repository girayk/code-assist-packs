# idoleg/blog-example

The scan reported no problems. 49 of the 114 checks stayed open.

| | |
|---|---|
| Project | [idoleg/blog-example](https://github.com/idoleg/blog-example) |
| Commit | [`749af7a`](https://github.com/idoleg/blog-example/tree/749af7ae67052c1d408bdb4fa1b508a646e5ef2c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 137 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 114 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 65 | The code follows the rule |
| Open | 49 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **114** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [idoleg__blog-example.csv](idoleg__blog-example.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 47 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **49** | |

<details>
<summary>All 49 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-ROUTER-008` | [src/pages/auth/sign-in.tsx:27](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/pages/auth/sign-in.tsx#L27) | Unresolved argument of react-router#redirect |
| 2 | `REACT-ROUTER-009` | [src/shared/api/route-error.ts:13](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/shared/api/route-error.ts#L13) | A condition decides whether react-router#data runs |
| 3 | `REACT-ROUTER-009` | [src/shared/lib/route-params.ts:8](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/shared/lib/route-params.ts#L8) | A condition decides whether react-router#data runs |
| 4 | `TQ-FORM-009` | [src/shared/lib/form/use-typebox-form.ts:48](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/shared/lib/form/use-typebox-form.ts#L48) | Cannot verify @tanstack/react-form#useForm defaultValues, onSubmitMeta, formId, defaultState, asyncAlways, asyncDebounceMs, canSubmitWhenInvalid, validators, va |
| 5 | `TQ-QUERY-001` | [src/entities/comment/model/comment.query.ts:17](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/comment/model/comment.query.ts#L17) | Unresolved argument of @tanstack/react-query#useQuery |
| 6 | `TQ-QUERY-001` | [src/entities/post/model/post.query.ts:36](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L36) | Unresolved argument of @tanstack/react-query#useQuery |
| 7 | `TQ-QUERY-001` | [src/entities/post/model/post.query.ts:38](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L38) | Unresolved argument of @tanstack/react-query#useQuery |
| 8 | `TQ-QUERY-001` | [src/entities/user/model/user.query.ts:24](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/user/model/user.query.ts#L24) | Unresolved argument of @tanstack/react-query#useQuery |
| 9 | `TQ-QUERY-002` | [src/root.tsx:64](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/root.tsx#L64) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 10 | `TQ-QUERY-006` | [src/entities/comment/model/comment.query.ts:12](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/comment/model/comment.query.ts#L12) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 11 | `TQ-QUERY-006` | [src/entities/comment/model/comment.query.ts:17](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/comment/model/comment.query.ts#L17) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 12 | `TQ-QUERY-006` | [src/entities/post/model/post.query.ts:14](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L14) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 13 | `TQ-QUERY-006` | [src/entities/post/model/post.query.ts:19](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L19) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 14 | `TQ-QUERY-006` | [src/entities/post/model/post.query.ts:24](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L24) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 15 | `TQ-QUERY-006` | [src/entities/post/model/post.query.ts:30](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L30) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 16 | `TQ-QUERY-006` | [src/entities/post/model/post.query.ts:36](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L36) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 17 | `TQ-QUERY-006` | [src/entities/post/model/post.query.ts:38](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L38) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 18 | `TQ-QUERY-006` | [src/entities/user/model/user.query.ts:17](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/user/model/user.query.ts#L17) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 19 | `TQ-QUERY-006` | [src/entities/user/model/user.query.ts:24](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/user/model/user.query.ts#L24) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 20 | `TQ-QUERY-012` | [src/entities/comment/model/comment.query.ts:17](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/comment/model/comment.query.ts#L17) | Cannot verify @tanstack/react-query#useQuery enabled |
| 21 | `TQ-QUERY-012` | [src/entities/post/model/post.query.ts:30](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L30) | Cannot verify @tanstack/react-query#useQuery enabled |
| 22 | `TQ-QUERY-012` | [src/entities/post/model/post.query.ts:36](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L36) | Cannot verify @tanstack/react-query#useQuery enabled |
| 23 | `TQ-QUERY-012` | [src/entities/post/model/post.query.ts:38](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L38) | Cannot verify @tanstack/react-query#useQuery enabled |
| 24 | `TQ-QUERY-012` | [src/entities/user/model/user.query.ts:24](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/user/model/user.query.ts#L24) | Cannot verify @tanstack/react-query#useQuery enabled |
| 25 | `TQ-QUERY-014` | [src/entities/comment/model/comment.query.ts:17](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/comment/model/comment.query.ts#L17) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 26 | `TQ-QUERY-014` | [src/entities/post/model/post.query.ts:30](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L30) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 27 | `TQ-QUERY-014` | [src/entities/post/model/post.query.ts:36](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L36) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 28 | `TQ-QUERY-014` | [src/entities/post/model/post.query.ts:38](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L38) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 29 | `TQ-QUERY-014` | [src/entities/user/model/user.query.ts:24](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/user/model/user.query.ts#L24) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 30 | `TQ-QUERY-015` | [src/entities/comment/model/comment.query.ts:17](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/comment/model/comment.query.ts#L17) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 31 | `TQ-QUERY-015` | [src/entities/post/model/post.query.ts:30](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L30) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 32 | `TQ-QUERY-015` | [src/entities/post/model/post.query.ts:36](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L36) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 33 | `TQ-QUERY-015` | [src/entities/post/model/post.query.ts:38](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L38) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 34 | `TQ-QUERY-015` | [src/entities/user/model/user.query.ts:24](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/user/model/user.query.ts#L24) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 35 | `TQ-QUERY-016` | [src/entities/comment/model/comment.query.ts:17](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/comment/model/comment.query.ts#L17) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 36 | `TQ-QUERY-016` | [src/entities/post/model/post.query.ts:30](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L30) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 37 | `TQ-QUERY-016` | [src/entities/post/model/post.query.ts:36](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L36) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 38 | `TQ-QUERY-016` | [src/entities/post/model/post.query.ts:38](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L38) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 39 | `TQ-QUERY-016` | [src/entities/user/model/user.query.ts:24](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/user/model/user.query.ts#L24) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 40 | `TQ-QUERY-017` | [src/entities/comment/model/comment.query.ts:17](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/comment/model/comment.query.ts#L17) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 41 | `TQ-QUERY-017` | [src/entities/post/model/post.query.ts:30](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L30) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 42 | `TQ-QUERY-017` | [src/entities/post/model/post.query.ts:36](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L36) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 43 | `TQ-QUERY-017` | [src/entities/post/model/post.query.ts:38](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L38) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 44 | `TQ-QUERY-017` | [src/entities/user/model/user.query.ts:24](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/user/model/user.query.ts#L24) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 45 | `TQ-QUERY-019` | [src/entities/comment/model/comment.query.ts:17](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/comment/model/comment.query.ts#L17) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 46 | `TQ-QUERY-019` | [src/entities/post/model/post.query.ts:30](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L30) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 47 | `TQ-QUERY-019` | [src/entities/post/model/post.query.ts:36](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L36) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 48 | `TQ-QUERY-019` | [src/entities/post/model/post.query.ts:38](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/post/model/post.query.ts#L38) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 49 | `TQ-QUERY-019` | [src/entities/user/model/user.query.ts:24](https://github.com/idoleg/blog-example/blob/749af7ae67052c1d408bdb4fa1b508a646e5ef2c/src/entities/user/model/user.query.ts#L24) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.108.7 | 0 | 51 | 45 | 0 |
| `react` | 19.3.1 | 0 | 9 | 0 | 0 |
| `react-router` | 8.5.4 | 0 | 2 | 3 | 0 |
| `@tanstack/react-form` | 1.33.6 | 0 | 1 | 1 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **65** | **49** | **0** |

<details>
<summary>Results by rule (23 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-009`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2232-L2274) | 0 | 1 | 2 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 9 | 4 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 10 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 5 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 6 | 5 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 8 | 5 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 6 | 5 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 6 | 5 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 6 | 5 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@chakra-ui/react`, `@emotion/react`, `@eslint/js`, `@react-router/dev`, `@react-router/node`, `@react-router/serve`, `@stylistic/eslint-plugin`, `@tanstack/react-pacer`, `@tanstack/react-query-devtools`, `@types/node`, `@types/react`, `@types/react-dom`, `dotenv`, `eslint`, `eslint-plugin-perfectionist`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `globals`, `isbot`, `lucide-react`, `typebox`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/idoleg/blog-example.git
cd blog-example
git checkout 749af7ae67052c1d408bdb4fa1b508a646e5ef2c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

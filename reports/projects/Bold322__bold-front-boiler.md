# Bold322/bold-front-boiler

The scan reported no problems. 28 of the 414 checks stayed open.

| | |
|---|---|
| Project | [Bold322/bold-front-boiler](https://github.com/Bold322/bold-front-boiler) |
| Commit | [`0b93a98`](https://github.com/Bold322/bold-front-boiler/tree/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 94 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 414 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 380 | The code follows the rule |
| Open | 28 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **414** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Bold322__bold-front-boiler.csv](Bold322__bold-front-boiler.csv).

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
| 1 | `TQ-QUERY-002` | [libs/shared/query/src/index.tsx:105](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L105) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 2 | `TQ-QUERY-006` | [libs/shared/query/src/index.tsx:113](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L113) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 3 | `TQ-QUERY-006` | [libs/shared/query/src/index.tsx:193](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L193) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 4 | `TQ-QUERY-006` | [libs/shared/query/src/index.tsx:209](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L209) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 5 | `TQ-QUERY-006` | [libs/shared/query/src/index.tsx:228](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L228) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 6 | `TQ-QUERY-006` | [libs/shared/query/src/index.tsx:235](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L235) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 7 | `TQ-QUERY-006` | [libs/shared/query/src/index.tsx:303](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L303) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 8 | `TQ-QUERY-006` | [libs/shared/query/src/index.tsx:343](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L343) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 9 | `TQ-QUERY-006` | [libs/shared/query/src/index.tsx:385](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L385) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 10 | `TQ-QUERY-006` | [libs/shared/query/src/index.tsx:418](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L418) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 11 | `TQ-QUERY-006` | [libs/shared/query/src/index.tsx:425](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L425) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 12 | `TQ-QUERY-006` | [libs/shared/query/src/index.tsx:475](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L475) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 13 | `TQ-QUERY-006` | [libs/shared/query/src/index.tsx:535](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L535) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 14 | `TQ-QUERY-006` | [libs/shared/query/src/index.tsx:542](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L542) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 15 | `TQ-QUERY-006` | [libs/shared/query/src/index.tsx:612](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L612) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 16 | `TQ-QUERY-006` | [libs/shared/query/src/index.tsx:623](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L623) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 17 | `TQ-QUERY-006` | [libs/shared/query/src/index.tsx:630](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L630) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 18 | `TQ-QUERY-006` | [libs/shared/query/src/index.tsx:658](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L658) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 19 | `TQ-QUERY-006` | [libs/shared/query/src/index.tsx:676](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L676) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 20 | `TQ-QUERY-006` | [libs/shared/query/src/index.tsx:683](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L683) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 21 | `TQ-QUERY-012` | [libs/shared/query/src/index.tsx:235](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L235) | Cannot verify @tanstack/react-query#useQuery enabled |
| 22 | `TQ-QUERY-012` | [libs/shared/query/src/index.tsx:343](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L343) | Cannot verify @tanstack/react-query#useQuery enabled |
| 23 | `TQ-QUERY-012` | [libs/shared/query/src/index.tsx:475](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L475) | Cannot verify @tanstack/react-query#useQuery enabled |
| 24 | `TQ-QUERY-012` | [libs/shared/query/src/index.tsx:542](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/libs/shared/query/src/index.tsx#L542) | Cannot verify @tanstack/react-query#useQuery enabled |
| 25 | `TQ-ROUTER-004` | [apps/client/src/main.tsx:248](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/apps/client/src/main.tsx#L248) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 26 | `TQ-ROUTER-004` | [apps/super-admin/src/main.tsx:144](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/apps/super-admin/src/main.tsx#L144) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 27 | `TQ-ROUTER-005` | [apps/client/src/main.tsx:251](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/apps/client/src/main.tsx#L251) | Cannot verify @tanstack/react-router#RouterProvider router |
| 28 | `TQ-ROUTER-005` | [apps/super-admin/src/main.tsx:147](https://github.com/Bold322/bold-front-boiler/blob/0b93a9836ab1e5f482e742a2947f8ba18eb3a93b/apps/super-admin/src/main.tsx#L147) | Cannot verify @tanstack/react-router#RouterProvider router |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.100.9 | 0 | 199 | 24 | 0 |
| `@tanstack/react-router` | 1.169.2 | 0 | 101 | 4 | 0 |
| `react` | 19.2.6 | 0 | 60 | 0 | 0 |
| `@vitejs/plugin-react` | 6.0.1 | 0 | 8 | 0 | 4 |
| `zod` | 4.4.3 | 0 | 10 | 0 | 0 |
| `react-dom` | 19.2.6 | 0 | 2 | 0 | 0 |
| `vitest` | 4.1.5 | 0 | 0 | 0 | 2 |
| `@tanstack/react-form` | 1.31.0 | 0 | 0 | 0 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.0 | 0 | 0 | 0 | 0 |
| `vite` | 8.0.16 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **380** | **28** | **6** |

<details>
<summary>Results by rule (40 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 5 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 12 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 12 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 30 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 53 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 19 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 15 | 4 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 53 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 0 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 21 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 21 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 21 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 21 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 8 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 2 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `vitest` 4.1.5 (rules cover 5.x).
- **No matching code.** The rules for `@tanstack/react-form`, `@testing-library/react`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@nx/js`, `@nx/react`, `@nx/vite`, `@swc-node/register`, `@swc/core`, `@swc/helpers`, `@tailwindcss/vite`, `@tanstack/react-virtual`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `husky`, `jsdom`, `lucide-react`, `motion`, `nx`, `prettier`, `radix-ui`, `shadcn`, `sonner`, `tailwind-merge`, `tslib`, `tw-animate-css`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Bold322/bold-front-boiler.git
cd bold-front-boiler
git checkout 0b93a9836ab1e5f482e742a2947f8ba18eb3a93b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

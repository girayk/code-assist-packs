# chrona-core/chrona-module-web

The scan reported no problems. 24 of the 528 checks stayed open.

| | |
|---|---|
| Project | [chrona-core/chrona-module-web](https://github.com/chrona-core/chrona-module-web) |
| Commit | [`50f13f5`](https://github.com/chrona-core/chrona-module-web/tree/50f13f516ca146de2af2caf8a07c0cca86dab0aa) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 199 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 528 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 502 | The code follows the rule |
| Open | 24 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **528** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [chrona-core__chrona-module-web.csv](chrona-core__chrona-module-web.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **24** | |

<details>
<summary>All 24 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [src/module-loader.tsx:116](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/src/module-loader.tsx#L116) | Unresolved argument of react#createElement |
| 2 | `REACT-007` | [src/module-loader.tsx:42](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/src/module-loader.tsx#L42) | A condition decides whether react#lazy runs |
| 3 | `REACT-020` | [src/ui.tsx:170](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/src/ui.tsx#L170) | A condition decides whether react#Children.map runs |
| 4 | `TQ-QUERY-002` | [src/system-test-mount.tsx:11](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/src/system-test-mount.tsx#L11) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 5 | `TQ-QUERY-012` | [src/main.tsx:192](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/src/main.tsx#L192) | Cannot verify @tanstack/react-query#useQuery enabled |
| 6 | `TQ-QUERY-012` | [src/main.tsx:204](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/src/main.tsx#L204) | Cannot verify @tanstack/react-query#useQuery enabled |
| 7 | `TQ-QUERY-012` | [src/main.tsx:224](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/src/main.tsx#L224) | Cannot verify @tanstack/react-query#useQuery enabled |
| 8 | `TQ-QUERY-012` | [src/main.tsx:235](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/src/main.tsx#L235) | Cannot verify @tanstack/react-query#useQuery enabled |
| 9 | `TQ-QUERY-012` | [src/module-host.tsx:83](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/src/module-host.tsx#L83) | Cannot verify @tanstack/react-query#useQuery enabled |
| 10 | `TQ-QUERY-012` | [src/module-recovery.tsx:43](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/src/module-recovery.tsx#L43) | Cannot verify @tanstack/react-query#useQuery enabled |
| 11 | `TQ-QUERY-012` | [src/system/query.tsx:9](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/src/system/query.tsx#L9) | Cannot verify @tanstack/react-query#useQuery enabled |
| 12 | `TQ-QUERY-013` | [src/password-forms.bun.test.tsx:47](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/src/password-forms.bun.test.tsx#L47) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 13 | `TQ-QUERY-013` | [src/system-test-mount.tsx:9](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/src/system-test-mount.tsx#L9) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 14 | `TQ-QUERY-014` | [src/module-host.tsx:83](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/src/module-host.tsx#L83) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 15 | `TQ-QUERY-015` | [src/module-host.tsx:83](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/src/module-host.tsx#L83) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 16 | `TQ-QUERY-015` | [src/module-host.tsx:92](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/src/module-host.tsx#L92) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 17 | `TQ-QUERY-015` | [src/receipts.tsx:53](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/src/receipts.tsx#L53) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 18 | `TQ-QUERY-016` | [src/module-host.tsx:83](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/src/module-host.tsx#L83) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 19 | `TQ-QUERY-017` | [src/module-host.tsx:83](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/src/module-host.tsx#L83) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 20 | `TQ-QUERY-019` | [src/module-host.tsx:83](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/src/module-host.tsx#L83) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 21 | `ZOD-027` | [provider-dashboard.ts:78](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/provider-dashboard.ts#L78) | A condition decides whether zod#z.object runs |
| 22 | `ZOD-027` | [provider-dashboard.ts:78](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/provider-dashboard.ts#L78) | A condition decides whether zod#z.object runs |
| 23 | `ZOD-056` | [file-preview.ts:91](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/file-preview.ts#L91) | A condition decides whether zod#z.string runs |
| 24 | `ZOD-056` | [provider-dashboard.ts:78](https://github.com/chrona-core/chrona-module-web/blob/50f13f516ca146de2af2caf8a07c0cca86dab0aa/provider-dashboard.ts#L78) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.3.6 | 0 | 299 | 4 | 0 |
| `react` | 19.2.0 | 0 | 127 | 3 | 0 |
| `@tanstack/react-query` | 5.108.4 | 0 | 70 | 17 | 0 |
| `react-dom` | 19.2.0 | 0 | 5 | 0 | 0 |
| `hono` | 4.13.18 | 0 | 0 | 0 | 2 |
| `i18next` | 27.2.2 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **502** | **24** | **2** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HONO-016`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/cookie.ts#L261-L267) | 0 | 0 | 0 | 2 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 6 | 1 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 11 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 1 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 9 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 9 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 37 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 47 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 11 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 4 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 7 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 5 | 2 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 7 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 8 | 3 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 7 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 7 | 1 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 7 | 1 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 8 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 3 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 5 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 5 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 77 | 2 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 15 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 29 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 157 | 2 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.18 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 4 bundled or binary files were left out.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@playwright/test`, `@react-symbols/icons`, `@shadcn/react`, `@tailwindcss/node`, `@tailwindcss/oxide`, `@types/bun`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `es-module-lexer`, `lucide-react`, `streamdown`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/chrona-core/chrona-module-web.git
cd chrona-module-web
git checkout 50f13f516ca146de2af2caf8a07c0cca86dab0aa
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# aaronlin0122/start-todolist-server-fn

The scan reported no problems. 7 of the 33 checks stayed open.

| | |
|---|---|
| Project | [aaronlin0122/start-todolist-server-fn](https://github.com/aaronlin0122/start-todolist-server-fn) |
| Commit | [`2d4120e`](https://github.com/aaronlin0122/start-todolist-server-fn/tree/2d4120e9fefc74b88602b725aa2616adc035aa2c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 12 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 33 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 16 | The code follows the rule |
| Open | 7 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 10 | The rule does not concern this place or the installed version |
| **Total** | **33** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aaronlin0122__start-todolist-server-fn.csv](aaronlin0122__start-todolist-server-fn.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **7** | |

<details>
<summary>All 7 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TQ-QUERY-003` | [app/routes/index.tsx:23](https://github.com/aaronlin0122/start-todolist-server-fn/blob/2d4120e9fefc74b88602b725aa2616adc035aa2c/app/routes/index.tsx#L23) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 2 | `TQ-QUERY-006` | [app/routes/index.tsx:23](https://github.com/aaronlin0122/start-todolist-server-fn/blob/2d4120e9fefc74b88602b725aa2616adc035aa2c/app/routes/index.tsx#L23) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 3 | `TQ-QUERY-014` | [app/routes/index.tsx:23](https://github.com/aaronlin0122/start-todolist-server-fn/blob/2d4120e9fefc74b88602b725aa2616adc035aa2c/app/routes/index.tsx#L23) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 4 | `TQ-QUERY-015` | [app/routes/index.tsx:23](https://github.com/aaronlin0122/start-todolist-server-fn/blob/2d4120e9fefc74b88602b725aa2616adc035aa2c/app/routes/index.tsx#L23) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 5 | `TQ-QUERY-016` | [app/routes/index.tsx:23](https://github.com/aaronlin0122/start-todolist-server-fn/blob/2d4120e9fefc74b88602b725aa2616adc035aa2c/app/routes/index.tsx#L23) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 6 | `TQ-QUERY-017` | [app/routes/index.tsx:23](https://github.com/aaronlin0122/start-todolist-server-fn/blob/2d4120e9fefc74b88602b725aa2616adc035aa2c/app/routes/index.tsx#L23) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 7 | `TQ-ROUTER-004` | [app/router.ts:15](https://github.com/aaronlin0122/start-todolist-server-fn/blob/2d4120e9fefc74b88602b725aa2616adc035aa2c/app/router.ts#L15) | Cannot verify @tanstack/react-router#createRouter routeTree |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.59.16 | 0 | 13 | 6 | 0 |
| `@prisma/client` | 5.21.1 | 0 | 0 | 0 | 7 |
| `@tanstack/react-router` | 1.78.0 | 0 | 3 | 1 | 0 |
| `zod` | 3.23.8 | 0 | 0 | 0 | 2 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 1 |
| `@vitejs/plugin-react` | 4.3.3 | 0 | 0 | 0 | 0 |
| `react` | 18.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.14 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **16** | **7** | **10** |

<details>
<summary>Results by rule (24 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 0 | 0 | 1 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 1 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 5.21.1 (rules cover 7.x), `@vitejs/plugin-react` 4.3.3 (rules cover 6.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.14 (rules cover 4.x), `zod` 3.23.8 (rules cover 4.x).
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/compat`, `@eslint/js`, `@nekochan0122/config`, `@stylistic/eslint-plugin`, `@tanstack/eslint-plugin-query`, `@tanstack/eslint-plugin-router`, `@tanstack/react-query-devtools`, `@tanstack/react-router-with-query`, `@tanstack/router-devtools`, `@tanstack/start`, `@types/eslint__js`, `@types/node`, `@types/react`, `@types/react-dom`, `autoprefixer`, `eslint`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eslint-plugin-simple-import-sort`, `eslint-plugin-tailwindcss`, `eslint-plugin-unicorn`, `globals`, `postcss`, `prisma`, `sonner`, `typescript`, `typescript-eslint`, `vinxi`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aaronlin0122/start-todolist-server-fn.git
cd start-todolist-server-fn
git checkout 2d4120e9fefc74b88602b725aa2616adc035aa2c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

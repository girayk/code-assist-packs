# hexlet-basics/hexlet-basics

The scan reported 20 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [hexlet-basics/hexlet-basics](https://github.com/hexlet-basics/hexlet-basics) |
| Commit | [`f7abd4f`](https://github.com/hexlet-basics/hexlet-basics/tree/f7abd4fa3617acb969bdd94585cfa1866e2a4016) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 262 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,783 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 20 | Code Assist found that the code breaks the rule |
| Passed | 1,207 | The code follows the rule |
| Open | 555 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **1,783** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [hexlet-basics__hexlet-basics.csv](hexlet-basics__hexlet-basics.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TQ-QUERY-008`, 20 places

| | |
|---|---|
| Rule | `TQ-QUERY-008` ([source](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377)) |
| Severity | Warning |
| Library | `@tanstack/react-query` 5.108.6 |
| Review | Not reviewed |

**Problem.** @tanstack/react-query#infiniteQueryOptions requires getNextPageParam.

**Fix.** Supply a callback that returns the next page parameter or null or undefined at the end.

<details>
<summary>All 20 places</summary>

- [src/client/@tanstack/react-query.gen.ts:141](https://github.com/hexlet-basics/hexlet-basics/blob/f7abd4fa3617acb969bdd94585cfa1866e2a4016/src/client/%40tanstack/react-query.gen.ts#L141)
- [src/client/@tanstack/react-query.gen.ts:301](https://github.com/hexlet-basics/hexlet-basics/blob/f7abd4fa3617acb969bdd94585cfa1866e2a4016/src/client/%40tanstack/react-query.gen.ts#L301)
- [src/client/@tanstack/react-query.gen.ts:349](https://github.com/hexlet-basics/hexlet-basics/blob/f7abd4fa3617acb969bdd94585cfa1866e2a4016/src/client/%40tanstack/react-query.gen.ts#L349)
- [src/client/@tanstack/react-query.gen.ts:516](https://github.com/hexlet-basics/hexlet-basics/blob/f7abd4fa3617acb969bdd94585cfa1866e2a4016/src/client/%40tanstack/react-query.gen.ts#L516)
- [src/client/@tanstack/react-query.gen.ts:728](https://github.com/hexlet-basics/hexlet-basics/blob/f7abd4fa3617acb969bdd94585cfa1866e2a4016/src/client/%40tanstack/react-query.gen.ts#L728)
- [src/client/@tanstack/react-query.gen.ts:903](https://github.com/hexlet-basics/hexlet-basics/blob/f7abd4fa3617acb969bdd94585cfa1866e2a4016/src/client/%40tanstack/react-query.gen.ts#L903)
- [src/client/@tanstack/react-query.gen.ts:1124](https://github.com/hexlet-basics/hexlet-basics/blob/f7abd4fa3617acb969bdd94585cfa1866e2a4016/src/client/%40tanstack/react-query.gen.ts#L1124)
- [src/client/@tanstack/react-query.gen.ts:1166](https://github.com/hexlet-basics/hexlet-basics/blob/f7abd4fa3617acb969bdd94585cfa1866e2a4016/src/client/%40tanstack/react-query.gen.ts#L1166)
- [src/client/@tanstack/react-query.gen.ts:1225](https://github.com/hexlet-basics/hexlet-basics/blob/f7abd4fa3617acb969bdd94585cfa1866e2a4016/src/client/%40tanstack/react-query.gen.ts#L1225)
- [src/client/@tanstack/react-query.gen.ts:1423](https://github.com/hexlet-basics/hexlet-basics/blob/f7abd4fa3617acb969bdd94585cfa1866e2a4016/src/client/%40tanstack/react-query.gen.ts#L1423)
- [src/client/@tanstack/react-query.gen.ts:1465](https://github.com/hexlet-basics/hexlet-basics/blob/f7abd4fa3617acb969bdd94585cfa1866e2a4016/src/client/%40tanstack/react-query.gen.ts#L1465)
- [src/client/@tanstack/react-query.gen.ts:1560](https://github.com/hexlet-basics/hexlet-basics/blob/f7abd4fa3617acb969bdd94585cfa1866e2a4016/src/client/%40tanstack/react-query.gen.ts#L1560)
- [src/client/@tanstack/react-query.gen.ts:1667](https://github.com/hexlet-basics/hexlet-basics/blob/f7abd4fa3617acb969bdd94585cfa1866e2a4016/src/client/%40tanstack/react-query.gen.ts#L1667)
- [src/client/@tanstack/react-query.gen.ts:1766](https://github.com/hexlet-basics/hexlet-basics/blob/f7abd4fa3617acb969bdd94585cfa1866e2a4016/src/client/%40tanstack/react-query.gen.ts#L1766)
- [src/client/@tanstack/react-query.gen.ts:1841](https://github.com/hexlet-basics/hexlet-basics/blob/f7abd4fa3617acb969bdd94585cfa1866e2a4016/src/client/%40tanstack/react-query.gen.ts#L1841)
- [src/client/@tanstack/react-query.gen.ts:1883](https://github.com/hexlet-basics/hexlet-basics/blob/f7abd4fa3617acb969bdd94585cfa1866e2a4016/src/client/%40tanstack/react-query.gen.ts#L1883)
- [src/client/@tanstack/react-query.gen.ts:2059](https://github.com/hexlet-basics/hexlet-basics/blob/f7abd4fa3617acb969bdd94585cfa1866e2a4016/src/client/%40tanstack/react-query.gen.ts#L2059)
- [src/client/@tanstack/react-query.gen.ts:2185](https://github.com/hexlet-basics/hexlet-basics/blob/f7abd4fa3617acb969bdd94585cfa1866e2a4016/src/client/%40tanstack/react-query.gen.ts#L2185)
- [src/client/@tanstack/react-query.gen.ts:2773](https://github.com/hexlet-basics/hexlet-basics/blob/f7abd4fa3617acb969bdd94585cfa1866e2a4016/src/client/%40tanstack/react-query.gen.ts#L2773)
- [src/client/@tanstack/react-query.gen.ts:2831](https://github.com/hexlet-basics/hexlet-basics/blob/f7abd4fa3617acb969bdd94585cfa1866e2a4016/src/client/%40tanstack/react-query.gen.ts#L2831)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 555 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **555** | |

To see all 555 open checks, filter [hexlet-basics__hexlet-basics.csv](hexlet-basics__hexlet-basics.csv) by the outcome `Open`.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.108.6 | 20 | 427 | 510 | 0 |
| `zod` | 4.6.7 | 0 | 569 | 0 | 0 |
| `react-i18next` | 18.0.3 | 0 | 145 | 2 | 0 |
| `@tanstack/react-router` | 1.171.0 | 0 | 29 | 42 | 0 |
| `react` | 19.3.1 | 0 | 27 | 0 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 4 | 0 | 1 |
| `@tanstack/react-form` | 1.33.6 | 0 | 2 | 1 | 0 |
| `vitest` | 5.1.2 | 0 | 3 | 0 | 0 |
| `i18next` | 27.2.11 | 0 | 1 | 0 | 0 |
| `ai` | 7.1.1 | 0 | 0 | 0 | 0 |
| `playwright` | 1.65.2 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 0 | 0 | 0 |
| `zustand` | 5.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **20** | **1,207** | **555** | **1** |

<details>
<summary>Results by rule (51 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 7 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 9 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 9 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 2 | 0 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 12 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 133 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 17 | 51 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 79 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 131 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 20 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 52 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 80 | 52 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 67 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 80 | 52 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 80 | 52 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 80 | 52 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-007`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/link.tsx#L810-L827) | 0 | 0 | 7 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 6 | 5 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 7 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-015`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/stripSearchParamsFunction.md#L8-L14) | 0 | 0 | 14 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 8 | 10 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 2 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 205 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 17 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 55 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 289 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `ai`, `playwright`, `react-dom`, `vite`, `zustand` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 69 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/react`, `@commitlint/cli`, `@commitlint/config-conventional`, `@hey-api/openapi-ts`, `@mantine/code-highlight`, `@mantine/core`, `@mantine/dates`, `@mantine/hooks`, `@mantine/modals`, `@mantine/notifications`, `@mantine/tiptap`, `@monaco-editor/react`, `@playwright/test`, `@shikijs/langs`, `@shikijs/themes`, `@size-limit/file`, `@sourcegraph/scip-typescript`, `@tabler/icons-react`, `@tanstack/cli`, `@tanstack/react-router-ssr-query`, `@tanstack/react-start`, `@tiptap/extension-link`, `@tiptap/react`, `@tiptap/starter-kit`, `@tree-sitter-grammars/tree-sitter-kotlin`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/unist`, `@typespec/compiler`, `@typespec/http`, `@typespec/openapi`, `@typespec/openapi3`, `@typespec/rest`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `dayjs`, `es-toolkit`, `i18next-cli`, `knip`, `mantine-datatable`, `mdast-util-directive`, `monaco-editor`, `motion`, `msw`, `oxc-transform-react`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `react-cookie`, `react-markdown`, `rehype-external-links`, `rehype-raw`, `remark-directive`, `remark-gfm`, `shiki`, `size-limit`, `srvx`, `tree-sitter-bash`, `tree-sitter-c`, `tree-sitter-c-sharp`, `tree-sitter-cpp`, `tree-sitter-make`, `typescript`, `unified`, `unist-util-visit`, `vitest-browser-react`, `web-tree-sitter`, `yaml`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/hexlet-basics/hexlet-basics.git
cd hexlet-basics
git checkout f7abd4fa3617acb969bdd94585cfa1866e2a4016
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

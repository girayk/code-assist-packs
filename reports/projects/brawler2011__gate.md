# brawler2011/gate

The scan reported no problems. 29 of the 503 checks stayed open.

| | |
|---|---|
| Project | [brawler2011/gate](https://github.com/brawler2011/gate) |
| Commit | [`439b4b2`](https://github.com/brawler2011/gate/tree/439b4b269a93c23156f609917f6f190b9d20b5f4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 294 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 503 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 463 | The code follows the rule |
| Open | 29 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 11 | The rule does not concern this place or the installed version |
| **Total** | **503** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [brawler2011__gate.csv](brawler2011__gate.csv).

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
| 1 | `TLR-005` | [frontend/tests/test-utils.tsx:53](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/tests/test-utils.tsx#L53) | Cannot verify @testing-library/react#render onUncaughtError |
| 2 | `TLR-007` | [frontend/tests/test-utils.tsx:53](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/tests/test-utils.tsx#L53) | Cannot verify @testing-library/react#render legacyRoot |
| 3 | `TLR-014` | [frontend/tests/test-utils.tsx:53](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/tests/test-utils.tsx#L53) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 4 | `TQ-QUERY-002` | [frontend/tests/monitor-test-utils.tsx:21](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/tests/monitor-test-utils.tsx#L21) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 5 | `TQ-QUERY-002` | [frontend/tests/submissions\_ws\_hook.test.tsx:69](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/tests/submissions_ws_hook.test.tsx#L69) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 6 | `TQ-QUERY-002` | [frontend/tests/submissions\_ws\_hook.test.tsx:397](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/tests/submissions_ws_hook.test.tsx#L397) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 7 | `TQ-QUERY-002` | [frontend/tests/test-utils.tsx:28](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/tests/test-utils.tsx#L28) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 8 | `TQ-QUERY-006` | [frontend/components/orgs/ContestFoldersPanel.tsx:67](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/components/orgs/ContestFoldersPanel.tsx#L67) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 9 | `TQ-QUERY-006` | [frontend/components/orgs/OrgJoinButton.tsx:29](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/components/orgs/OrgJoinButton.tsx#L29) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 10 | `TQ-QUERY-006` | [frontend/components/orgs/OrgProblemSharesSection.tsx:23](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/components/orgs/OrgProblemSharesSection.tsx#L23) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 11 | `TQ-QUERY-006` | [frontend/components/settings/ApiKeysSection.tsx:225](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/components/settings/ApiKeysSection.tsx#L225) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 12 | `TQ-QUERY-006` | [frontend/components/shared/JoinLinkCard.tsx:18](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/components/shared/JoinLinkCard.tsx#L18) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 13 | `TQ-QUERY-006` | [frontend/components/workshop/draft/useDraft.ts:90](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/components/workshop/draft/useDraft.ts#L90) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 14 | `TQ-QUERY-012` | [frontend/components/contests/ReplaceProblemPackageModal.tsx:30](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/components/contests/ReplaceProblemPackageModal.tsx#L30) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 15 | `TQ-QUERY-012` | [frontend/components/orgs/ContestFoldersPanel.tsx:73](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/components/orgs/ContestFoldersPanel.tsx#L73) | Cannot verify @tanstack/react-query#useQuery enabled |
| 16 | `TQ-QUERY-012` | [frontend/components/orgs/OrgJoinButton.tsx:29](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/components/orgs/OrgJoinButton.tsx#L29) | Cannot verify @tanstack/react-query#useQuery enabled |
| 17 | `TQ-QUERY-012` | [frontend/components/submissions/SubmissionDetailsModal.tsx:31](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/components/submissions/SubmissionDetailsModal.tsx#L31) | Cannot verify @tanstack/react-query#useQuery enabled |
| 18 | `TQ-QUERY-012` | [frontend/components/workshop/ForkProblemButton.tsx:22](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/components/workshop/ForkProblemButton.tsx#L22) | Cannot verify @tanstack/react-query#useQuery enabled |
| 19 | `TQ-QUERY-012` | [frontend/components/workshop/ForkProblemButton.tsx:27](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/components/workshop/ForkProblemButton.tsx#L27) | Cannot verify @tanstack/react-query#useQuery enabled |
| 20 | `TQ-QUERY-012` | [frontend/components/workshop/WorkshopTestsTab.tsx:106](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/components/workshop/WorkshopTestsTab.tsx#L106) | Cannot verify @tanstack/react-query#useQuery enabled |
| 21 | `TQ-QUERY-012` | [frontend/components/workshop/useProblemBuilds.ts:11](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/components/workshop/useProblemBuilds.ts#L11) | Cannot verify @tanstack/react-query#useQuery enabled |
| 22 | `TQ-QUERY-012` | [frontend/lib/highlightCode.ts:41](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/lib/highlightCode.ts#L41) | Cannot verify @tanstack/react-query#useQuery enabled |
| 23 | `TQ-QUERY-012` | [frontend/pages/join/JoinPage.tsx:24](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/pages/join/JoinPage.tsx#L24) | Cannot verify @tanstack/react-query#useQuery enabled |
| 24 | `TQ-QUERY-012` | [frontend/pages/orgs/OrganizationLayout.tsx:19](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/pages/orgs/OrganizationLayout.tsx#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 25 | `TQ-QUERY-014` | [frontend/components/orgs/OrgJoinButton.tsx:29](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/components/orgs/OrgJoinButton.tsx#L29) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 26 | `TQ-QUERY-015` | [frontend/components/orgs/OrgJoinButton.tsx:29](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/components/orgs/OrgJoinButton.tsx#L29) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 27 | `TQ-QUERY-016` | [frontend/components/orgs/OrgJoinButton.tsx:29](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/components/orgs/OrgJoinButton.tsx#L29) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 28 | `TQ-QUERY-017` | [frontend/components/orgs/OrgJoinButton.tsx:29](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/components/orgs/OrgJoinButton.tsx#L29) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 29 | `TQ-QUERY-019` | [frontend/components/orgs/OrgJoinButton.tsx:29](https://github.com/brawler2011/gate/blob/439b4b269a93c23156f609917f6f190b9d20b5f4/frontend/components/orgs/OrgJoinButton.tsx#L29) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.105.0 | 0 | 263 | 26 | 0 |
| `react` | 19.3.1 | 0 | 179 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 15 | 3 | 4 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 6 |
| `openapi-fetch` | 0.17.0 | 0 | 4 | 0 | 1 |
| `openapi-react-query` | 0.5.4 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `vite` | 7.3.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **463** | **29** | **11** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-009`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L314-L324) | 0 | 1 | 0 | 0 |
| [`OPENAPI-RQ-001`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L191-L195) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 60 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 13 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 101 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 1 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 4 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 1 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 4 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 0 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 1 | 0 | 3 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 1 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 41 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 6 | 4 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 23 | 6 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 18 | 11 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 12 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 28 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 40 | 1 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 28 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 28 | 1 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 28 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `vite` 7.3.7 (rules cover 8.x).
- **No rule pack.** 55 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@asyncapi/modelina`, `@asyncapi/parser`, `@codemirror/commands`, `@codemirror/lang-cpp`, `@codemirror/lang-go`, `@codemirror/lang-java`, `@codemirror/lang-javascript`, `@codemirror/lang-markdown`, `@codemirror/lang-python`, `@codemirror/lang-rust`, `@codemirror/language`, `@codemirror/legacy-modes`, `@codemirror/search`, `@codemirror/state`, `@codemirror/view`, `@commitlint/cli`, `@commitlint/config-conventional`, `@fontsource-variable/golos-text`, `@fontsource-variable/jetbrains-mono`, `@lezer/highlight`, `@mantine/core`, `@mantine/dropzone`, `@mantine/form`, `@mantine/hooks`, `@mantine/notifications`, `@tabler/icons-react`, `@types/bun`, `@types/hast`, `@types/node`, `@types/react`, `@types/react-dom`, `clsx`, `eslint`, `eslint-plugin-import`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `happy-dom`, `katex`, `knip`, `openapi-typescript`, `openapi-typescript-helpers`, `postcss`, `postcss-preset-mantine`, `postcss-simple-vars`, `react-markdown`, `react-router-dom`, `react-simple-code-editor`, `refractor`, `rehype-katex`, `remark-gfm`, `remark-math`, `stylelint`, `stylelint-config-standard`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/brawler2011/gate.git
cd gate
git checkout 439b4b269a93c23156f609917f6f190b9d20b5f4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

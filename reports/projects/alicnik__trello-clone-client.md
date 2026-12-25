# alicnik/trello-clone-client

The scan reported no problems. 32 of the 1,331 checks stayed open.

| | |
|---|---|
| Project | [alicnik/trello-clone-client](https://github.com/alicnik/trello-clone-client) |
| Commit | [`a93dccf`](https://github.com/alicnik/trello-clone-client/tree/a93dccffc59f1fcdfe0cd01824427f265175269e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 215 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,331 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 128 | The code follows the rule |
| Open | 32 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,171 | The rule does not concern this place or the installed version |
| **Total** | **1,331** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [alicnik__trello-clone-client.csv](alicnik__trello-clone-client.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 17 | Usually a project-wide gap, listed below, keeps these checks open. |
| A configuration value cannot be read | 14 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **32** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.js:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/next.config.js#L1))

<details>
<summary>All 32 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-CONFIG-001` | [next.config.js:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 2 | `NEXT-CONFIG-002` | [next.config.js:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/next.config.js#L1) | Unresolved configuration field distDir |
| 3 | `NEXT-CONFIG-003` | [next.config.js:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/next.config.js#L1) | Unresolved configuration field basePath |
| 4 | `NEXT-DYN-001` | [pages/\[username\]/boards.tsx:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/%5Busername%5D/boards.tsx#L1) | - |
| 5 | `NEXT-DYN-001` | [pages/\[username\]/boards/\[id\].tsx:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/%5Busername%5D/boards/%5Bid%5D.tsx#L1) | - |
| 6 | `NEXT-DYN-001` | [pages/\[username\]/boards/\[id\].tsx:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/%5Busername%5D/boards/%5Bid%5D.tsx#L1) | - |
| 7 | `NEXT-DYN-001` | [pages/\[username\]/index.tsx:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/%5Busername%5D/index.tsx#L1) | - |
| 8 | `NEXT-DYN-002` | [pages/\[username\]/boards.tsx:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/%5Busername%5D/boards.tsx#L1) | - |
| 9 | `NEXT-DYN-002` | [pages/\[username\]/boards/\[id\].tsx:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/%5Busername%5D/boards/%5Bid%5D.tsx#L1) | - |
| 10 | `NEXT-DYN-002` | [pages/\[username\]/boards/\[id\].tsx:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/%5Busername%5D/boards/%5Bid%5D.tsx#L1) | - |
| 11 | `NEXT-DYN-002` | [pages/\[username\]/index.tsx:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/%5Busername%5D/index.tsx#L1) | - |
| 12 | `NEXT-DYN-003` | [pages/\[username\]/boards.tsx:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/%5Busername%5D/boards.tsx#L1) | - |
| 13 | `NEXT-DYN-003` | [pages/\[username\]/boards/\[id\].tsx:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/%5Busername%5D/boards/%5Bid%5D.tsx#L1) | - |
| 14 | `NEXT-EXPORT-001` | [next.config.js:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/next.config.js#L1) | Unresolved configuration combination |
| 15 | `NEXT-EXPORT-API` | [pages/api/auth/\[...nextauth\].ts:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/api/auth/%5B...nextauth%5D.ts#L1) | Unresolved configuration field output |
| 16 | `NEXT-EXPORT-SSR` | [pages/\[username\]/boards.tsx:15](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/%5Busername%5D/boards.tsx#L15) | Unresolved configuration field output |
| 17 | `NEXT-EXPORT-SSR` | [pages/\[username\]/boards/\[id\].tsx:26](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/%5Busername%5D/boards/%5Bid%5D.tsx#L26) | Unresolved configuration field output |
| 18 | `NEXT-EXPORT-SSR` | [pages/\[username\]/index.tsx:7](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/%5Busername%5D/index.tsx#L7) | Unresolved configuration field output |
| 19 | `NEXT-EXPORT-SSR` | [pages/index.tsx:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/index.tsx#L1) | Unresolved configuration field output |
| 20 | `NEXT-EXPORT-SSR` | [pages/login.tsx:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/login.tsx#L1) | Unresolved configuration field output |
| 21 | `NEXT-EXPORT-SSR` | [pages/signup.tsx:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/signup.tsx#L1) | Unresolved configuration field output |
| 22 | `NEXT-LINK-001` | [components/common/button/Button.tsx:35](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/components/common/button/Button.tsx#L35) | Cannot verify next/link#default href, as |
| 23 | `NEXT-LOCALE-001` | [next.config.js:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/next.config.js#L1) | Unresolved configuration combination |
| 24 | `NEXT-PAGES-001` | [pages/\[username\]/boards.tsx:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/%5Busername%5D/boards.tsx#L1) | - |
| 25 | `NEXT-PAGES-001` | [pages/\[username\]/boards/\[id\].tsx:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/%5Busername%5D/boards/%5Bid%5D.tsx#L1) | - |
| 26 | `NEXT-PAGES-001` | [pages/\[username\]/index.tsx:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/%5Busername%5D/index.tsx#L1) | - |
| 27 | `NEXT-PAGES-001` | [pages/index.tsx:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/index.tsx#L1) | - |
| 28 | `NEXT-PAGES-001` | [pages/login.tsx:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/login.tsx#L1) | - |
| 29 | `NEXT-PAGES-001` | [pages/signup.tsx:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/signup.tsx#L1) | - |
| 30 | `NEXT-SCRIPT-001` | [pages/\[username\]/index.tsx:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/pages/%5Busername%5D/index.tsx#L1) | - |
| 31 | `NEXT-TARGET-001` | [next.config.js:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/next.config.js#L1) | Unresolved configuration field target |
| 32 | `NEXT-WORKSPACE-001` | [next.config.js:1](https://github.com/alicnik/trello-clone-client/blob/a93dccffc59f1fcdfe0cd01824427f265175269e/next.config.js#L1) | Unresolved configuration field transpilePackages |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.6 | 0 | 23 | 32 | 1,171 |
| `@tanstack/react-query` | 5.90.20 | 0 | 61 | 0 | 0 |
| `react` | 19.2.4 | 0 | 43 | 0 | 0 |
| `next-auth` | 4.24.13 | 0 | 1 | 0 | 0 |
| `better-auth` | 1.4.18 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **128** | **32** | **1,171** |

<details>
<summary>Results by rule (35 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 582 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 582 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-DYN-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 4 | 0 |
| [`NEXT-DYN-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 4 | 0 |
| [`NEXT-DYN-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 2 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-API`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-SSR`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 6 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 22 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PAGES-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/02-pages/03-building-your-application/03-data-fetching/02-get-static-paths.mdx#L97-L103) | 0 | 0 | 6 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 6 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 16 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 24 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 17 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 17 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `better-auth`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@adaptabletools/react-beautiful-dnd`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-id`, `@radix-ui/react-popover`, `@tanstack/react-query-devtools`, `@types/react`, `@types/react-beautiful-dnd`, `@types/react-collapse`, `@vanilla-extract/css`, `@vanilla-extract/dynamic`, `@vanilla-extract/next-plugin`, `clsx`, `eslint`, `eslint-config-next`, `javascript-time-ago`, `react-icons`, `react-markdown`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/alicnik/trello-clone-client.git
cd trello-clone-client
git checkout a93dccffc59f1fcdfe0cd01824427f265175269e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

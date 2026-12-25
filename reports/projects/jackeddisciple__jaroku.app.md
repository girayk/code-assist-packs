# jackeddisciple/jaroku.app

The scan reported no problems. 23 of the 1,054 checks stayed open.

| | |
|---|---|
| Project | [jackeddisciple/jaroku.app](https://github.com/jackeddisciple/jaroku.app), "The desktop wrapper's scripts. Jaroku itself is server/ and client/, and both still run on their own — see docs/tauri.md." |
| Commit | [`7864ecd`](https://github.com/jackeddisciple/jaroku.app/tree/7864ecd2d883e3e6378cd6d943111f2329b0a703) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,369 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,054 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,017 | The code follows the rule |
| Open | 23 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 14 | The rule does not concern this place or the installed version |
| **Total** | **1,054** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [jackeddisciple__jaroku.app.csv](jackeddisciple__jaroku.app.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 22 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **23** | |

<details>
<summary>All 23 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [server/src/queue/redis.ts:57](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/server/src/queue/redis.ts#L57) | Cannot verify ioredis#default protocol |
| 2 | `IOREDIS-010` | [server/src/queue/redis.ts:57](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/server/src/queue/redis.ts#L57) | Cannot verify ioredis#default sentinels |
| 3 | `IOREDIS-016` | [server/src/queue/redis.ts:57](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/server/src/queue/redis.ts#L57) | Cannot verify ioredis#default retryStrategy |
| 4 | `IOREDIS-017` | [server/src/queue/redis.ts:57](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/server/src/queue/redis.ts#L57) | Cannot verify ioredis#default maxRetriesPerRequest |
| 5 | `IOREDIS-019` | [server/src/queue/redis.ts:57](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/server/src/queue/redis.ts#L57) | Cannot verify ioredis#default himportFieldsets |
| 6 | `REACT-001` | [client/src/components/dateChip.test.ts:53](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/client/src/components/dateChip.test.ts#L53) | Unresolved argument of react#createElement |
| 7 | `REACT-001` | [client/src/components/dateChip.test.ts:54](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/client/src/components/dateChip.test.ts#L54) | Unresolved argument of react#createElement |
| 8 | `REACT-001` | [client/src/components/evalResults.test.ts:237](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/client/src/components/evalResults.test.ts#L237) | Unresolved argument of react#createElement |
| 9 | `REACT-001` | [client/src/components/evalResults.test.ts:315](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/client/src/components/evalResults.test.ts#L315) | Unresolved argument of react#createElement |
| 10 | `REACT-001` | [client/src/components/evalResults.test.ts:317](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/client/src/components/evalResults.test.ts#L317) | Unresolved argument of react#createElement |
| 11 | `REACT-001` | [client/src/components/evalResults.test.ts:329](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/client/src/components/evalResults.test.ts#L329) | Unresolved argument of react#createElement |
| 12 | `REACT-001` | [client/src/components/evalResults.test.ts:525](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/client/src/components/evalResults.test.ts#L525) | Unresolved argument of react#createElement |
| 13 | `REACT-001` | [client/src/components/evalResults.test.ts:568](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/client/src/components/evalResults.test.ts#L568) | Unresolved argument of react#createElement |
| 14 | `REACT-001` | [client/src/components/evalResults.test.ts:568](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/client/src/components/evalResults.test.ts#L568) | A condition decides whether react#createElement runs |
| 15 | `REACT-001` | [client/src/components/evalResults.test.ts:585](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/client/src/components/evalResults.test.ts#L585) | Unresolved argument of react#createElement |
| 16 | `REACT-001` | [client/src/components/mcpPanel.test.ts:398](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/client/src/components/mcpPanel.test.ts#L398) | Unresolved argument of react#default.createElement |
| 17 | `REACT-001` | [client/src/components/mcpPanel.test.ts:455](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/client/src/components/mcpPanel.test.ts#L455) | Unresolved argument of react#default.createElement |
| 18 | `REACT-001` | [client/src/components/mcpPanel.test.ts:471](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/client/src/components/mcpPanel.test.ts#L471) | Unresolved argument of react#default.createElement |
| 19 | `REACT-001` | [client/src/components/mcpPanel.test.ts:752](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/client/src/components/mcpPanel.test.ts#L752) | Unresolved argument of react#default.createElement |
| 20 | `REACT-001` | [client/src/components/mcpPanel.test.ts:874](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/client/src/components/mcpPanel.test.ts#L874) | Unresolved argument of react#default.createElement |
| 21 | `REACT-001` | [client/src/components/mcpPanel.test.ts:963](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/client/src/components/mcpPanel.test.ts#L963) | Unresolved argument of react#default.createElement |
| 22 | `REACT-001` | [client/src/components/mcpPanel.test.ts:1044](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/client/src/components/mcpPanel.test.ts#L1044) | Unresolved argument of react#default.createElement |
| 23 | `REACT-001` | [client/src/components/mcpPanel.test.ts:1160](https://github.com/jackeddisciple/jaroku.app/blob/7864ecd2d883e3e6378cd6d943111f2329b0a703/client/src/components/mcpPanel.test.ts#L1160) | Unresolved argument of react#default.createElement |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.7 | 0 | 948 | 18 | 0 |
| `zustand` | 5.0.14 | 0 | 64 | 0 | 0 |
| `ioredis` | 6.0.0 | 0 | 2 | 5 | 1 |
| `@anthropic-ai/sdk` | 0.112.4 | 0 | 0 | 0 | 6 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `react-dom` | 19.2.7 | 0 | 3 | 0 | 0 |
| `astro` | 5.18.2 | 0 | 0 | 0 | 1 |
| `pg` | 8.22.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `vite` | 6.4.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,017** | **23** | **14** |

<details>
<summary>Results by rule (27 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 0 | 3 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 3 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 2 | 0 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 180 | 18 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 259 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 110 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 396 | 0 | 0 |
| [`REACT-019`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L455-L462) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 32 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 32 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.112.4 (rules cover 1.x), `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `astro` 5.18.2 (rules cover 7.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 6.4.3 (rules cover 8.x).
- **No matching code.** The rules for `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 40 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/mdx`, `@astrojs/sitemap`, `@dagrejs/dagre`, `@fontsource/geist-mono`, `@fontsource/geist-sans`, `@hugeicons/core-free-icons`, `@modelcontextprotocol/sdk`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-popover`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@tauri-apps/cli`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/three`, `@types/ws`, `@xyflow/react`, `autoprefixer`, `class-variance-authority`, `clsx`, `cmdk`, `diff`, `fengari`, `html-to-image`, `katex`, `postcss`, `react-resizable-panels`, `shiki`, `tailwind-merge`, `three`, `tsx`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/jackeddisciple/jaroku.app.git
cd jaroku.app
git checkout 7864ecd2d883e3e6378cd6d943111f2329b0a703
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

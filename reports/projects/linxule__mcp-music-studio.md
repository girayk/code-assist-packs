# linxule/mcp-music-studio

The scan reported no problems. 4 of the 225 checks stayed open.

| | |
|---|---|
| Project | [linxule/mcp-music-studio](https://github.com/linxule/mcp-music-studio), "MCP music studio: ABC sheet music and Strudel live coding in interactive widgets, with 128 General MIDI instruments, Hydra visuals, music videos, live jam sessions with the AI, and player tools for br" |
| Commit | [`a615d9b`](https://github.com/linxule/mcp-music-studio/tree/a615d9b5f3c402b29e5178403101061acac95881) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 349 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 225 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 219 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **225** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [linxule__mcp-music-studio.csv](linxule__mcp-music-studio.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **4** | |

<details>
<summary>All 4 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ZOD-027` | [src/studio-app-tools.ts:55](https://github.com/linxule/mcp-music-studio/blob/a615d9b5f3c402b29e5178403101061acac95881/src/studio-app-tools.ts#L55) | A condition decides whether zod#z.object runs |
| 2 | `ZOD-056` | [src/shared/share-tool.ts:37](https://github.com/linxule/mcp-music-studio/blob/a615d9b5f3c402b29e5178403101061acac95881/src/shared/share-tool.ts#L37) | A condition decides whether zod#z.number runs |
| 3 | `ZOD-056` | [src/shared/share-tool.ts:37](https://github.com/linxule/mcp-music-studio/blob/a615d9b5f3c402b29e5178403101061acac95881/src/shared/share-tool.ts#L37) | A condition decides whether zod#z.number runs |
| 4 | `ZOD-056` | [src/studio-app-tools.ts:58](https://github.com/linxule/mcp-music-studio/blob/a615d9b5f3c402b29e5178403101061acac95881/src/studio-app-tools.ts#L58) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 148 | 4 | 0 |
| `vitest` | 5.1.2 | 0 | 67 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 2 | 0 | 1 |
| `express` | 5.3.0 | 0 | 1 | 0 | 1 |
| `vite` | 8.4.5 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **219** | **4** | **2** |

<details>
<summary>Results by rule (17 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 17 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 30 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 3 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 15 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 37 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 20 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 86 | 3 | 0 |

</details>

## Not covered

- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/workers-types`, `@modelcontextprotocol/client`, `@modelcontextprotocol/core`, `@modelcontextprotocol/express`, `@modelcontextprotocol/ext-apps`, `@modelcontextprotocol/node`, `@modelcontextprotocol/server`, `@playwright/test`, `@strudel/core`, `@strudel/mini`, `@strudel/tonal`, `@strudel/transpiler`, `@types/cors`, `@types/express`, `@types/node`, `acorn`, `cf`, `concurrently`, `cross-env`, `fast-check`, `tonal`, `typescript`, `vite-plugin-singlefile`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/linxule/mcp-music-studio.git
cd mcp-music-studio
git checkout a615d9b5f3c402b29e5178403101061acac95881
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

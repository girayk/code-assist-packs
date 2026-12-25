# neovateai/neovate-code

The scan reported no problems. 20 of the 640 checks stayed open.

| | |
|---|---|
| Project | [neovateai/neovate-code](https://github.com/neovateai/neovate-code), "A coding agent to enhance your development workflow." |
| Commit | [`0a24b36`](https://github.com/neovateai/neovate-code/tree/0a24b363ecbe24eb87a0190a88fcb78c80593b4b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 376 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 640 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 578 | The code follows the rule |
| Open | 20 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 42 | The rule does not concern this place or the installed version |
| **Total** | **640** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [neovateai__neovate-code.csv](neovateai__neovate-code.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 13 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **20** | |

<details>
<summary>All 20 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [src/commands/log.ts:611](https://github.com/neovateai/neovate-code/blob/0a24b363ecbe24eb87a0190a88fcb78c80593b4b/src/commands/log.ts#L611) | A condition decides whether react#default.createElement runs |
| 2 | `REACT-001` | [src/commands/log.ts:614](https://github.com/neovateai/neovate-code/blob/0a24b363ecbe24eb87a0190a88fcb78c80593b4b/src/commands/log.ts#L614) | A condition decides whether react#default.createElement runs |
| 3 | `REACT-001` | [src/commands/log.ts:620](https://github.com/neovateai/neovate-code/blob/0a24b363ecbe24eb87a0190a88fcb78c80593b4b/src/commands/log.ts#L620) | A condition decides whether react#default.createElement runs |
| 4 | `REACT-001` | [src/commands/log.ts:624](https://github.com/neovateai/neovate-code/blob/0a24b363ecbe24eb87a0190a88fcb78c80593b4b/src/commands/log.ts#L624) | A condition decides whether react#default.createElement runs |
| 5 | `REACT-001` | [src/commands/log.ts:625](https://github.com/neovateai/neovate-code/blob/0a24b363ecbe24eb87a0190a88fcb78c80593b4b/src/commands/log.ts#L625) | A condition decides whether react#default.createElement runs |
| 6 | `REACT-001` | [src/commands/log.ts:628](https://github.com/neovateai/neovate-code/blob/0a24b363ecbe24eb87a0190a88fcb78c80593b4b/src/commands/log.ts#L628) | A condition decides whether react#default.createElement runs |
| 7 | `REACT-001` | [src/commands/log.ts:636](https://github.com/neovateai/neovate-code/blob/0a24b363ecbe24eb87a0190a88fcb78c80593b4b/src/commands/log.ts#L636) | A condition decides whether react#default.createElement runs |
| 8 | `REACT-001` | [src/commands/log.ts:639](https://github.com/neovateai/neovate-code/blob/0a24b363ecbe24eb87a0190a88fcb78c80593b4b/src/commands/log.ts#L639) | A condition decides whether react#default.createElement runs |
| 9 | `REACT-001` | [src/commands/log.ts:652](https://github.com/neovateai/neovate-code/blob/0a24b363ecbe24eb87a0190a88fcb78c80593b4b/src/commands/log.ts#L652) | A condition decides whether react#default.createElement runs |
| 10 | `REACT-001` | [src/commands/log.ts:656](https://github.com/neovateai/neovate-code/blob/0a24b363ecbe24eb87a0190a88fcb78c80593b4b/src/commands/log.ts#L656) | A condition decides whether react#default.createElement runs |
| 11 | `REACT-001` | [src/commands/log.ts:681](https://github.com/neovateai/neovate-code/blob/0a24b363ecbe24eb87a0190a88fcb78c80593b4b/src/commands/log.ts#L681) | A condition decides whether react#default.createElement runs |
| 12 | `REACT-001` | [src/commands/log.ts:684](https://github.com/neovateai/neovate-code/blob/0a24b363ecbe24eb87a0190a88fcb78c80593b4b/src/commands/log.ts#L684) | A condition decides whether react#default.createElement runs |
| 13 | `REACT-001` | [src/commands/workspace/complete.ts:60](https://github.com/neovateai/neovate-code/blob/0a24b363ecbe24eb87a0190a88fcb78c80593b4b/src/commands/workspace/complete.ts#L60) | A condition decides whether react#default.createElement runs |
| 14 | `ZOD-027` | [src/nodeBridge/slices/project.ts:1008](https://github.com/neovateai/neovate-code/blob/0a24b363ecbe24eb87a0190a88fcb78c80593b4b/src/nodeBridge/slices/project.ts#L1008) | Unresolved argument of zod#default.object |
| 15 | `ZOD-027` | [src/nodeBridge/slices/utils.ts:59](https://github.com/neovateai/neovate-code/blob/0a24b363ecbe24eb87a0190a88fcb78c80593b4b/src/nodeBridge/slices/utils.ts#L59) | Unresolved argument of zod#default.object |
| 16 | `ZOD-056` | [src/nodeBridge/slices/project.ts:1009](https://github.com/neovateai/neovate-code/blob/0a24b363ecbe24eb87a0190a88fcb78c80593b4b/src/nodeBridge/slices/project.ts#L1009) | Cannot verify zod#default.string errorMap, invalid_type_error, required_error |
| 17 | `ZOD-056` | [src/nodeBridge/slices/project.ts:1010](https://github.com/neovateai/neovate-code/blob/0a24b363ecbe24eb87a0190a88fcb78c80593b4b/src/nodeBridge/slices/project.ts#L1010) | Cannot verify zod#default.string errorMap, invalid_type_error, required_error |
| 18 | `ZOD-056` | [src/nodeBridge/slices/project.ts:1011](https://github.com/neovateai/neovate-code/blob/0a24b363ecbe24eb87a0190a88fcb78c80593b4b/src/nodeBridge/slices/project.ts#L1011) | Cannot verify zod#default.boolean errorMap, invalid_type_error, required_error |
| 19 | `ZOD-056` | [src/nodeBridge/slices/project.ts:1012](https://github.com/neovateai/neovate-code/blob/0a24b363ecbe24eb87a0190a88fcb78c80593b4b/src/nodeBridge/slices/project.ts#L1012) | Cannot verify zod#default.string errorMap, invalid_type_error, required_error |
| 20 | `ZOD-056` | [src/nodeBridge/slices/utils.ts:60](https://github.com/neovateai/neovate-code/blob/0a24b363ecbe24eb87a0190a88fcb78c80593b4b/src/nodeBridge/slices/utils.ts#L60) | Cannot verify zod#default.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.4 | 0 | 373 | 13 | 0 |
| `zod` | 4.3.6 | 0 | 202 | 7 | 0 |
| `vitest` | 4.0.18 | 0 | 0 | 0 | 42 |
| `zustand` | 5.0.11 | 0 | 2 | 0 | 0 |
| `fastify` | 5.7.2 | 0 | 1 | 0 | 0 |
| `ai` | 6.0.67 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **578** | **20** | **42** |

<details>
<summary>Results by rule (20 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 23 | 13 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 67 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 63 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 218 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 34 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 6 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 7 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 7 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 45 | 2 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 5 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 14 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 120 | 5 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ai` 6.0.67 (rules cover 7.x), `vitest` 4.0.18 (rules cover 5.x).
- **No rule pack.** 69 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@agentclientprotocol/sdk`, `@ai-sdk/anthropic`, `@ai-sdk/google`, `@ai-sdk/mcp`, `@ai-sdk/openai`, `@ai-sdk/openai-compatible`, `@ai-sdk/provider`, `@biomejs/biome`, `@fastify/type-provider-typebox`, `@microsoft/api-extractor`, `@modelcontextprotocol/inspector`, `@modelcontextprotocol/sdk`, `@openrouter/ai-sdk-provider`, `@types/bun`, `@types/debug`, `@types/degit`, `@types/lodash-es`, `@types/marked-terminal`, `@types/node`, `@types/react`, `@types/resolve`, `@types/turndown`, `@types/vscode`, `@types/ws`, `@types/yargs-parser`, `@vscode/test-cli`, `@vscode/test-electron`, `@vscode/vsce`, `chalk`, `chardet`, `cli-highlight`, `clipboardy`, `debug`, `defu`, `degit`, `diff`, `esbuild`, `fastmcp`, `front-matter`, `glob`, `gpt-tokenizer`, `gradient-string`, `husky`, `ink`, `ink-select-input`, `ink-spinner`, `is-unicode-supported`, `jiti`, `jsonrepair`, `lint-staged`, `lodash-es`, `marked`, `marked-terminal`, `oauth-providers`, `open`, `pathe`, `picocolors`, `portfinder`, `resolve`, `spawn-rx`, `strip-ansi`, `tar`, `terminal-link`, `turndown`, `typescript`, `undici`, `wrap-ansi`, `ws`, `yargs-parser`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/neovateai/neovate-code.git
cd neovate-code
git checkout 0a24b363ecbe24eb87a0190a88fcb78c80593b4b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

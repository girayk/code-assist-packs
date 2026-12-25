# overdare/diligent

The scan reported no problems. 8 of the 1,890 checks stayed open.

| | |
|---|---|
| Project | [overdare/diligent](https://github.com/overdare/diligent) |
| Commit | [`0424ae1`](https://github.com/overdare/diligent/tree/0424ae152c4921c168e3ac4e3f4f303d7051a75d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 914 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,890 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,881 | The code follows the rule |
| Open | 8 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **1,890** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [overdare__diligent.csv](overdare__diligent.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **8** | |

<details>
<summary>All 8 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ANTHROPIC-001` | [packages/core/src/llm/provider/anthropic/image-files.ts:117](https://github.com/overdare/diligent/blob/0424ae152c4921c168e3ac4e3f4f303d7051a75d/packages/core/src/llm/provider/anthropic/image-files.ts#L117) | Cannot verify @anthropic-ai/sdk#default apiKey, authToken, credentials, config, profile |
| 2 | `ANTHROPIC-002` | [packages/core/src/llm/provider/anthropic/image-files.ts:117](https://github.com/overdare/diligent/blob/0424ae152c4921c168e3ac4e3f4f303d7051a75d/packages/core/src/llm/provider/anthropic/image-files.ts#L117) | Cannot verify @anthropic-ai/sdk#default maxRetries |
| 3 | `OPENAI-006` | [packages/core/src/llm/provider/openai/index.ts:75](https://github.com/overdare/diligent/blob/0424ae152c4921c168e3ac4e3f4f303d7051a75d/packages/core/src/llm/provider/openai/index.ts#L75) | Cannot verify openai#default timeout |
| 4 | `OPENAI-006` | [packages/core/src/llm/provider/openai/video.ts:50](https://github.com/overdare/diligent/blob/0424ae152c4921c168e3ac4e3f4f303d7051a75d/packages/core/src/llm/provider/openai/video.ts#L50) | Cannot verify openai#default timeout |
| 5 | `OPENAI-006` | [packages/core/src/llm/provider/openai/video.ts:90](https://github.com/overdare/diligent/blob/0424ae152c4921c168e3ac4e3f4f303d7051a75d/packages/core/src/llm/provider/openai/video.ts#L90) | Cannot verify openai#default timeout |
| 6 | `OPENAI-008` | [packages/core/src/llm/provider/openai/video.ts:90](https://github.com/overdare/diligent/blob/0424ae152c4921c168e3ac4e3f4f303d7051a75d/packages/core/src/llm/provider/openai/video.ts#L90) | Unresolved argument of openai#default |
| 7 | `OPENAI-009` | [packages/core/src/llm/provider/openai/video.ts:93](https://github.com/overdare/diligent/blob/0424ae152c4921c168e3ac4e3f4f303d7051a75d/packages/core/src/llm/provider/openai/video.ts#L93) | Unresolved argument of openai#toStreamingFile |
| 8 | `ZOD-027` | [packages/runtime/test/tools/tool-search.test.ts:22](https://github.com/overdare/diligent/blob/0424ae152c4921c168e3ac4e3f4f303d7051a75d/packages/runtime/test/tools/tool-search.test.ts#L22) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 1,831 | 1 | 0 |
| `react` | 19.3.1 | 0 | 38 | 0 | 0 |
| `openai` | 7.62.0 | 0 | 2 | 5 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 5 | 0 | 1 |
| `@anthropic-ai/sdk` | 1.12.0 | 0 | 2 | 2 | 0 |
| `ai` | 7.0.179 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,881** | **8** | **1** |

<details>
<summary>Results by rule (30 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 1 | 0 | 0 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 1 | 0 | 0 |
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 1 | 1 | 0 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 1 | 1 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 0 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 3 | 0 |
| [`OPENAI-008`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/uploads.ts#L676-L681) | 0 | 0 | 1 | 0 |
| [`OPENAI-009`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/uploads.ts#L63-L70) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 8 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 25 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 32 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 20 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 17 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 17 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 605 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 71 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 102 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 964 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/google`, `@ai-sdk/openai-compatible`, `@arizeai/openinference-instrumentation-anthropic`, `@arizeai/openinference-instrumentation-openai`, `@biomejs/biome`, `@jsquash/jpeg`, `@jsquash/png`, `@jsquash/resize`, `@jsquash/webp`, `@modelcontextprotocol/sdk`, `@opentelemetry/api`, `@opentelemetry/context-async-hooks`, `@opentelemetry/otlp-transformer`, `@opentelemetry/resources`, `@opentelemetry/sdk-trace`, `@types/bun`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/snowball-stemmers`, `@types/vscode`, `@vscode/vsce`, `bun-types`, `eventsource-parser`, `jsonc-parser`, `keytar`, `lefthook`, `marked`, `react-json-view-lite`, `snowball-stemmers`, `stream-json`, `typescript`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/overdare/diligent.git
cd diligent
git checkout 0424ae152c4921c168e3ac4e3f4f303d7051a75d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# vertesia/llumiverse

The scan reported no problems. 16 of the 662 checks stayed open.

| | |
|---|---|
| Project | [vertesia/llumiverse](https://github.com/vertesia/llumiverse) |
| Commit | [`e16c608`](https://github.com/vertesia/llumiverse/tree/e16c6088f27b8bdef3bd911caa7dd27c3e64014b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 370 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 662 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 645 | The code follows the rule |
| Open | 16 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **662** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [vertesia__llumiverse.csv](vertesia__llumiverse.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| **Total** | **16** | |

<details>
<summary>All 16 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [drivers/src/bedrock/s3.ts:12](https://github.com/vertesia/llumiverse/blob/e16c6088f27b8bdef3bd911caa7dd27c3e64014b/drivers/src/bedrock/s3.ts#L12) | Cannot verify @aws-sdk/client-s3#HeadBucketCommand Bucket |
| 2 | `AWS-S3-004` | [drivers/src/bedrock/s3.ts:24](https://github.com/vertesia/llumiverse/blob/e16c6088f27b8bdef3bd911caa7dd27c3e64014b/drivers/src/bedrock/s3.ts#L24) | Cannot verify @aws-sdk/client-s3#CreateBucketCommand Bucket |
| 3 | `OPENAI-002` | [drivers/src/vertexai/index.ts:374](https://github.com/vertesia/llumiverse/blob/e16c6088f27b8bdef3bd911caa7dd27c3e64014b/drivers/src/vertexai/index.ts#L374) | A condition decides whether openai#default runs |
| 4 | `OPENAI-003` | [drivers/src/openai/azure\_openai.ts:186](https://github.com/vertesia/llumiverse/blob/e16c6088f27b8bdef3bd911caa7dd27c3e64014b/drivers/src/openai/azure_openai.ts#L186) | A condition decides whether openai#AzureOpenAI runs |
| 5 | `OPENAI-003` | [drivers/src/vertexai/index.ts:374](https://github.com/vertesia/llumiverse/blob/e16c6088f27b8bdef3bd911caa7dd27c3e64014b/drivers/src/vertexai/index.ts#L374) | A condition decides whether openai#default runs |
| 6 | `OPENAI-004` | [drivers/src/openai/azure\_openai.ts:186](https://github.com/vertesia/llumiverse/blob/e16c6088f27b8bdef3bd911caa7dd27c3e64014b/drivers/src/openai/azure_openai.ts#L186) | A condition decides whether openai#AzureOpenAI runs |
| 7 | `OPENAI-005` | [drivers/src/openai/azure\_openai.ts:186](https://github.com/vertesia/llumiverse/blob/e16c6088f27b8bdef3bd911caa7dd27c3e64014b/drivers/src/openai/azure_openai.ts#L186) | A condition decides whether openai#AzureOpenAI runs |
| 8 | `OPENAI-006` | [drivers/src/azure/azure\_foundry.ts:154](https://github.com/vertesia/llumiverse/blob/e16c6088f27b8bdef3bd911caa7dd27c3e64014b/drivers/src/azure/azure_foundry.ts#L154) | Cannot verify openai#default timeout |
| 9 | `OPENAI-006` | [drivers/src/azure/azure\_foundry.ts:172](https://github.com/vertesia/llumiverse/blob/e16c6088f27b8bdef3bd911caa7dd27c3e64014b/drivers/src/azure/azure_foundry.ts#L172) | Cannot verify openai#default timeout |
| 10 | `OPENAI-006` | [drivers/src/openai/openai\_chat\_completions.ts:1910](https://github.com/vertesia/llumiverse/blob/e16c6088f27b8bdef3bd911caa7dd27c3e64014b/drivers/src/openai/openai_chat_completions.ts#L1910) | Cannot verify openai#default timeout |
| 11 | `OPENAI-006` | [drivers/src/openai/openai\_chat\_completions.ts:1911](https://github.com/vertesia/llumiverse/blob/e16c6088f27b8bdef3bd911caa7dd27c3e64014b/drivers/src/openai/openai_chat_completions.ts#L1911) | Cannot verify openai#default timeout |
| 12 | `OPENAI-006` | [drivers/src/openai/openai\_chat\_completions.ts:1926](https://github.com/vertesia/llumiverse/blob/e16c6088f27b8bdef3bd911caa7dd27c3e64014b/drivers/src/openai/openai_chat_completions.ts#L1926) | Cannot verify openai#default timeout |
| 13 | `OPENAI-006` | [drivers/src/openai/openai\_chat\_completions.ts:1927](https://github.com/vertesia/llumiverse/blob/e16c6088f27b8bdef3bd911caa7dd27c3e64014b/drivers/src/openai/openai_chat_completions.ts#L1927) | Cannot verify openai#default timeout |
| 14 | `OPENAI-006` | [drivers/src/openai/openai\_chat\_completions.ts:2025](https://github.com/vertesia/llumiverse/blob/e16c6088f27b8bdef3bd911caa7dd27c3e64014b/drivers/src/openai/openai_chat_completions.ts#L2025) | Cannot verify openai#default timeout |
| 15 | `OPENAI-009` | [drivers/src/openai/audio.ts:152](https://github.com/vertesia/llumiverse/blob/e16c6088f27b8bdef3bd911caa7dd27c3e64014b/drivers/src/openai/audio.ts#L152) | Unresolved argument of openai#toStreamingFile |
| 16 | `OPENAI-009` | [drivers/src/openai/audio.ts:184](https://github.com/vertesia/llumiverse/blob/e16c6088f27b8bdef3bd911caa7dd27c3e64014b/drivers/src/openai/audio.ts#L184) | Unresolved argument of openai#toStreamingFile |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 465 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 142 | 0 | 0 |
| `openai` | 7.73.0 | 0 | 35 | 14 | 0 |
| `@aws-sdk/client-s3` | 3.1189.0 | 0 | 1 | 2 | 1 |
| `@anthropic-ai/sdk` | 1.20.0 | 0 | 2 | 0 | 0 |
| **Total** | | **0** | **645** | **16** | **1** |

<details>
<summary>Results by rule (24 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 1 | 0 | 0 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 2 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 11 | 1 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 15 | 2 | 0 |
| [`OPENAI-004`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/azure.ts#L115-L118) | 0 | 4 | 1 | 0 |
| [`OPENAI-005`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/azure.ts#L139-L140) | 0 | 4 | 1 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 7 | 0 |
| [`OPENAI-009`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/uploads.ts#L63-L70) | 0 | 1 | 2 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 99 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 33 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 4 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 5 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 3 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 3 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 92 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 42 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 318 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 35 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@anthropic-ai/bedrock-sdk`, `@anthropic-ai/foundry-sdk`, `@anthropic-ai/vertex-sdk`, `@aws-sdk/client-bedrock`, `@aws-sdk/client-bedrock-runtime`, `@aws-sdk/credential-providers`, `@aws-sdk/lib-storage`, `@aws-sdk/types`, `@aws/bedrock-token-generator`, `@azure/ai-projects`, `@azure/core-auth`, `@azure/identity`, `@biomejs/biome`, `@google-cloud/aiplatform`, `@google/genai`, `@huggingface/inference`, `@mistralai/mistralai`, `@openrouter/sdk`, `@types/node`, `@vertesia/api-fetch-client`, `ajv`, `ajv-formats`, `dotenv`, `eventsource`, `google-auth-library`, `groq-sdk`, `jsonrepair`, `lru-cache`, `node-web-stream-adapters`, `replicate`, `rimraf`, `together-ai`, `turbo`, `typescript`, `undici`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/vertesia/llumiverse.git
cd llumiverse
git checkout e16c6088f27b8bdef3bd911caa7dd27c3e64014b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

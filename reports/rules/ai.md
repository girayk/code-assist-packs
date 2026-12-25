# Rules for ai

This page shows the evidence for each of the 9 rules for `ai`. The rules were reviewed for release 7.1.15. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 1 |
| Catches known mistakes, decides in real code | 4 |
| Catches known mistakes, no decision in real code | 4 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`AI-SDK-001`](#ai-sdk-001) | Warning | Catches known mistakes, decides in real code | 51 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`AI-SDK-002`](#ai-sdk-002) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`AI-SDK-003`](#ai-sdk-003) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`AI-SDK-004`](#ai-sdk-004) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 18 of 18 |
| [`AI-SDK-005`](#ai-sdk-005) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`AI-SDK-006`](#ai-sdk-006) | Warning | Confirmed in real code | 329 | 0 | 1 | 0 | 0 | 30 of 30 |
| [`AI-SDK-007`](#ai-sdk-007) | Warning | Catches known mistakes, decides in real code | 15 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`AI-SDK-008`](#ai-sdk-008) | Warning | Catches known mistakes, decides in real code | 822 | 44 | 0 | 0 | 0 | 6 of 6 |
| [`AI-SDK-009`](#ai-sdk-009) | Warning | Catches known mistakes, decides in real code | 332 | 54 | 0 | 0 | 0 | 12 of 12 |

## AI-SDK-001

ai 7.1.15 declares engines.node ">=22" in packages/ai/package.json (lines 91-93) and ships ESM only. A consumer package.json engines.node range that does not overlap Node.js 22+ misstates the runtime the SDK needs. ([source](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 51 checks passed and 0 stayed open. The rule reached a decision in 32 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 3 of 3 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 7.0.162: 1 of 1, [Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 7.0.94: 1 of 1, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 7.1.5: 1 of 1).

## AI-SDK-002

experimental_generateImage was removed from the ai package in AI SDK 7. packages/ai/src has no such symbol in 7.1.15 (the export surface in packages/ai/src/index.ts only re-exports ./generate-image, which exposes generateImage), so the import and the call both fail. ([source](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/23-migration-guide-7-0.mdx#L172-L198))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 7.0.162: 4 of 4, [Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 7.0.94: 4 of 4, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 7.1.5: 4 of 4).

## AI-SDK-003

experimental_customProvider was removed from the ai package in AI SDK 7; customProvider is the only exported factory for custom providers in 7.1.15 (packages/ai/src/registry/custom-provider.ts). ([source](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/23-migration-guide-7-0.mdx#L145-L170))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 7.0.162: 4 of 4, [Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 7.0.94: 4 of 4, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 7.1.5: 4 of 4).

## AI-SDK-004

The proprietary data-stream protocol was removed in AI SDK 5: createDataStream and formatDataStreamPart no longer exist in the ai package (no hits in packages/ai/src for 7.1.15). UI streaming now uses UI message streams over Server-Sent Events. ([source](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L2545-L2565))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 18 of 18 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 7.0.162: 6 of 6, [Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 7.0.94: 6 of 6, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 7.1.5: 6 of 6).

## AI-SDK-005

The ai package has no export experimental_toToolResultContent in 7.1.15, so the import and the call both fail. It was a tool option in AI SDK 4, was renamed to toModelOutput in AI SDK 5, and 7.1.15 does not read the old option name either. ([source](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L548-L577))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 7.0.162: 4 of 4, [Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 7.0.94: 4 of 4, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 7.1.5: 4 of 4).

## AI-SDK-006

Every core ai entry point is an async function returning a Promise (generateText: generate-text.ts lines 258-267 returns Promise&lt;GenerateTextResult>; convertToModelMessages and validateUIMessages are async too, and generateObject/generateImage/generateSpeech/transcribe/embed/embedMany/rerank follow the same shape). An un-awaited call yields a Promise instead of results and moves provider errors outside try/catch. ([source](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267))

- **Verdict:** Confirmed in real code.
- **Real code:** 329 checks passed and 0 stayed open. The rule reached a decision in 47 repositories.
- **Findings:** 1 right.
- **New projects:** 13 decisions, no findings.
- **Known mistakes:** 30 of 30 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 7.0.162: 10 of 10, [Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 7.0.94: 10 of 10, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 7.1.5: 10 of 10).

## AI-SDK-007

The Agent interface declares generate() and stream() as returning PromiseLike&lt;GenerateTextResult> and PromiseLike&lt;StreamTextResult> (agent.ts lines 209-218), i.e. both resolve asynchronously; an un-awaited agent.stream() gives a Promise, not a stream to pipe. ([source](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/agent/agent.ts#L206-L218))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 15 checks passed and 0 stayed open. The rule reached a decision in 5 repositories.
- **Known mistakes:** 12 of 12 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 7.0.162: 4 of 4, [Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 7.0.94: 4 of 4, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 7.1.5: 4 of 4).

## AI-SDK-008

tool() returns its argument unchanged, so an option that this release does not know is ignored without an error. With the v4 option `parameters` (renamed to inputSchema in AI SDK 5) the model gets an empty object schema and the input reaches execute without validation. The v4 option experimental_toToolResultContent is ignored as well. ([source](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 822 checks passed and 44 stayed open. The rule reached a decision in 36 repositories.
- **New projects:** 34 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 7.0.162: 2 of 2, [Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 7.0.94: 2 of 2, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 7.1.5: 2 of 2).

## AI-SDK-009

The prompt contract is "You can either use `prompt` or `messages` but not both" (generate-text.ts lines 200-201). standardizePrompt() keeps `prompt` and silently discards `messages` when both are present (standardize-prompt.ts lines 35-40), so a call carrying both loses the message history without any error. ([source](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 332 checks passed and 54 stayed open. The rule reached a decision in 44 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 7.0.162: 4 of 4, [Twisuki/resumic](https://github.com/Twisuki/resumic/tree/d62ef2e9e405eee681d12cd1efe276912d737288) with release 7.0.94: 4 of 4, [fredrikburmester/streamystats](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) with release 7.1.5: 4 of 4).

Every finding with its verdict is listed in [ai.csv](ai.csv).

[All rules](../rules.md)

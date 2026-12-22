# Evidence ledger — `ai` 7.1.15 (vercel/ai @ 2c0eaadde765c073535dfe668dbcea3e1dc56c0c)

All citations below are either pinned `vercel/ai` blob URLs at commit
`2c0eaadde765c073535dfe668dbcea3e1dc56c0c` with in-range line anchors. The docs pages are cited from
`content/docs` at the same commit; `ai-sdk.dev` shows the same pages without a version.

## 1. Deterministic rules

| Rule | Source (pinned) | Upstream test | Verified contract |
| --- | --- | --- | --- |
| AI-SDK-001 (manifest, advisory) | https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93 | n/a — manifest declaration | `packages/ai/package.json` lines 91-93 are `"engines": { "node": ">=22" }`; the published manifest (`engines.node`) matches the same string exactly, and line 3 of the same file is `"type": "module"` (ESM only). |
| AI-SDK-002 `experimental_generateImage` (blocking prohibit) | https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/23-migration-guide-7-0.mdx#L172-L198 | Reproduced: `SyntaxError: The requested module 'ai' does not provide an export named 'experimental_generateImage'` | The v7 migration guide has a section "Remove Deprecated `experimental_generateImage` Export"; the name has **0 hits** in `packages/ai/src`, and `packages/ai/src/index.ts` only re-exports `./generate-image`, whose entry point is `generateImage`. |
| AI-SDK-003 `experimental_customProvider` (blocking prohibit) | https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/23-migration-guide-7-0.mdx#L145-L170 | Reproduced: `SyntaxError: The requested module 'ai' does not provide an export named 'experimental_customProvider'` | Guide section "Provider Management: Remove Deprecated `experimental_customProvider`"; the name has **0 hits** in `packages/ai/src`; `packages/ai/src/registry/custom-provider.ts` exports only `customProvider`. |
| AI-SDK-004 `createDataStream` / `formatDataStreamPart` (blocking prohibit) | https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L2545-L2565 | Reproduced: `SyntaxError: The requested module 'ai' does not provide an export named 'createDataStream'` (the same for `formatDataStreamPart`) | Guide sections "Stream Data Removal" and "Stream Protocol Changes" show the v4 code that imported `createDataStream`/`formatDataStreamPart` and its `createUIMessageStream` replacement; both names (and `StreamData`, `parseDataStreamPart`) have **0 hits** in `packages/ai/src`. |
| AI-SDK-005 `experimental_toToolResultContent` (blocking prohibit) | https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L548-L577 | Reproduced: `SyntaxError: The requested module 'ai' does not provide an export named 'experimental_toToolResultContent'` | Guide section "Tool Result Content: `experimental_toToolResultContent` → `toModelOutput`"; the name was a tool option in AI SDK 4, not an export; it has **0 hits** in `packages/ai/src`, so an import fails and the old option is ignored, while `toModelOutput` exists as a property on the tool type (https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/provider-utils/src/types/tool.ts#L172-L191). |
| AI-SDK-006 core async calls (advisory requireAwait) | https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267 | none needed (advisory) | `export async function generateText(...): Promise<GenerateTextResult<...>>` on lines 258-267; the other nine names were each confirmed `export async function` in the pinned tree (`generate-object.ts` L124, `generate-image.ts` L88, `generate-speech.ts` L52, `transcribe.ts` L54, `embed.ts` L48, `embed-many.ts` L65, `rerank.ts` L46, `convert-to-model-messages.ts` L50, `validate-ui-messages.ts` L764). |
| AI-SDK-007 `ToolLoopAgent.generate` / `.stream` (advisory requireAwait) | https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/agent/agent.ts#L206-L218 | none needed (advisory) | The `Agent` interface declares `generate(...): PromiseLike<GenerateTextResult<...>>` (lines 209-211) and `stream(...): PromiseLike<StreamTextResult<...>>` (lines 216-218); `ToolLoopAgent` implements it (`async generate` at tool-loop-agent.ts L216, `stream` at L320-L367). |
| AI-SDK-008 `tool()` `parameters` key (advisory check) | https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546 | none needed (advisory) | Guide section "Tool Definition Changes (parameters → inputSchema)"; the tool type declares `inputSchema` (https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/provider-utils/src/types/tool.ts#L109-L116) and `tool()` is an identity function (same file, lines 397-399), so a stale `parameters` key throws nothing: the model gets an empty object schema and `execute` gets unvalidated input. The rule checks that `inputSchema` is present. |
| AI-SDK-009 `prompt` + `messages` together (advisory check) | https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201 | none needed (advisory) | JSDoc lines 200-201 read "You can either use `prompt` or `messages` but not both"; `standardizePrompt()` resolves it as `messages = prompt == null ? messages! : typeof prompt === 'string' ? [...] : prompt`, i.e. `prompt` wins silently (https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/prompt/standardize-prompt.ts#L34-L40). |

## 2. Manual verification notes

Every fact below was read out of the pinned archive tree (never from memory of an older major).

**AI-SDK-001 — Node engine.** `wc -l packages/ai/package.json` = 144 lines; lines 91-93 are the
`engines` block, line 3 is `"type": "module"`, and the export map (lines 46-68) exposes `.`,
`./internal`, `./test`, `./ui` as ESM-only (`./dist/*.js`). The archive `manifest.json` reports
`engines.node = ">=22"`, identical to the source.

**AI-SDK-002/003 — v7 removals.** Scoped greps over `packages/ai/src` for the word-bounded names
returned 0 hits for `experimental_generateImage` and 0 for `experimental_customProvider`, while
`packages/ai/src/index.ts` (75 lines) re-exports `./generate-image` (line 48) and `./registry`
(line 58). Cross-checked with the v7 migration guide sections listed in the table. Note the contrast:
`experimental_generateSpeech`, `experimental_transcribe` and `stepCountIs` still exist as deprecated
aliases (`generate-speech/index.ts` L20-L37, `transcribe/index.ts` L20-L35,
`generate-text/index.ts` L66-L76), so they are **not** prohibited — see section 3.

**AI-SDK-004/005 — earlier removals still absent.** Word-bounded greps over `packages/ai/src` returned
0 hits for `createDataStream`, `formatDataStreamPart`, `parseDataStreamPart`, `StreamData`,
`experimental_toToolResultContent`, `toDataStream`, `toDataStreamResponse`, `toAIStreamResponse`,
`convertToCoreMessages`, `StreamingTextResponse`, `experimental_StreamData`,
`createStreamDataTransformer` and `formatDataStreamPart`. `toModelOutput` exists only as a tool
property. The 5.0 migration guide documents each rename/removal.

**AI-SDK-006 — async surface.** A scoped grep for `export async function` across `packages/ai/src`
was filtered to the ten names used by the selector; every one is declared `async` in the pinned tree
at the line numbers listed in the table. `streamText` and `streamObject` were deliberately excluded
because they return result objects synchronously (not Promises).

**AI-SDK-007 — agent methods.** `packages/ai/src/agent/agent.ts` (220 lines) declares the `Agent`
interface; `tool-loop-agent.ts` (413 lines) shows `async generate(...)` at line 216 and the `stream`
implementation returning `await stream({...})` at lines 320-367. `ToolLoopAgent` is exported with the
deprecated alias `Experimental_Agent` in `agent/index.ts` L14-L21.

**AI-SDK-008 — `tool()` identity.** `packages/provider-utils/src/types/tool.ts` (409 lines) declares
`inputSchema` at L116 and `needsApproval` (deprecated) at L130; the overload implementations end with
`export function tool(tool: any): any { return tool; }` (L397-L399). No runtime validation happens, so
the check is advisory. It fires when the object has a key that the types of this release do not declare
(`allowedKeys`), such as `parameters` or `experimental_toToolResultContent`. The earlier `absent` check never
fired on `parameters: z.object(...)`, because the engine cannot read the value. A tool without any schema is
not reported: it works when it takes no input.

**AI-SDK-009 — prompt shape.** `generate-text.ts` L200-L201 documents the exclusivity, and
`standardize-prompt.ts` L35-L40 shows `prompt` taking precedence. `stream-text.ts`, `generate-object.ts`
and `stream-object.ts` all pass `prompt`/`messages` through the same `standardizePrompt`.

## 3. Engine gaps / deliberate omissions

These contracts were found and verified in the pinned tree but intentionally **not** encoded, either
because the AST engine cannot express them or because encoding them would risk false positives.

1. **System messages rejected in `prompt` / `messages` (runtime throw, has a paired test).**
   `standardizePrompt()` throws `InvalidPromptError('System messages are not allowed in the prompt or
   messages fields. Use the instructions option instead.')` when `allowSystemInMessages` is not true
   and any message has `role: 'system'` (standardize-prompt.ts L51-L60); the rejection is asserted by
   `standardize-prompt.test.ts` L6-L30. The engine can inspect the call's argument object but not the
   `role` of elements inside the `messages` array, so a `checks` rule cannot express "no system message
   in this array". Encoded as best practice AI-SDK-BP-003 instead, and as row 1 of the contract inventory.
2. **Empty `messages` array throws `InvalidPromptError('messages must not be empty')`**
   (standardize-prompt.ts L42-L47, test L96-L102). `{ prompt, messages: [] }` works, because `prompt` wins,
   so a check of `messages` alone would report working code — documented, not encoded.
3. **Deprecated-but-present aliases are NOT prohibited.** `stepCountIs` (generate-text/index.ts L74),
   `experimental_generateSpeech` (generate-speech/index.ts L25-L37), `experimental_transcribe`
   (transcribe/index.ts L25-L35), `Experimental_Agent` (agent/index.ts L20),
   `getToolOrDynamicToolName` (ui/ui-messages.ts L716), `experimental_telemetry`,
   `experimental_include`, `experimental_repairToolCall`, `onFinish`, `onStepFinish`,
   `experimental_onStart`, `experimental_onStepStart`, `experimental_onToolCallStart`,
   `experimental_onToolCallFinish`, `system`, `fullStream`, `experimental_partialOutputStream`,
   `experimental_createProviderRegistry`, `experimental_filterActiveTools` all still exist and still
   work in 7.1.15. Blocking them would be a false positive against documented dual-mode APIs, so they
   are best-practice guidance only (AI-SDK-BP-002, BP-010, BP-012, BP-042, BP-043).
4. **Removed option keys cannot be prohibited (they are not exports).** `maxSteps`, `CoreMessage`,
   `experimental_activeTools`, `experimental_prepareStep`, `experimental_output`, `parameters`,
   `needsApproval`, `tracer` are gone or deprecated, but none of them is a module export, so
   `prohibit` on a call cannot express them. `parameters` on `tool()` is covered by the advisory
   AI-SDK-008 check; `maxSteps`/`experimental_activeTools`/`experimental_prepareStep` are documented
   in rows 9 and 11 of the contract inventory.
5. **Result-object members (`toDataStreamResponse`, `fullStream`, `toUIMessageStreamResponse`, …).**
   These live on the object returned by `streamText`, not on an imported class, so no selector shape
   (call/new/instance/member) can target them without a container type. Documented in rows 12-17.
6. **`toDataStreamResponse` / `toDataStream` / `toAIStreamResponse`** are absent from the pinned tree
   (0 hits) but were streamText result methods rather than named exports, so they are listed in rows
   12-13 for completeness instead of as another prohibit rule.
7. **`embedMany` chunking limits** (`maxEmbeddingsPerCall`, `maxInputBytesPerCall`,
   `maxParallelCalls`) are runtime-only model properties; the engine has no way to read provider model
   capabilities. Encoded as best practices AI-SDK-BP-027/BP-028/BP-031 and rows 38-40.
8. **`registerTelemetry` global side effect** (writes `globalThis.AI_SDK_TELEMETRY_INTEGRATIONS`) is a
   process-level ordering concern that depends on module load order, which the per-call AST engine
   cannot see. Best practice AI-SDK-BP-037, row 49.
9. **`model: string` → gateway fallback** (`globalThis.AI_SDK_DEFAULT_PROVIDER ?? gateway`) depends on
   runtime globals; the `UnsupportedModelVersionError` throw for a non-v2/v3/v4 model is a runtime
   check on a value the AST cannot resolve. Best practice AI-SDK-BP-001, rows 41-42.

## 4. Best-practices coverage

45 entries, 8 topics, every entry carrying all 13 required fields (id, topic, title, appliesTo,
severity, when, guidance, avoid, prefer, checklist, example, exampleLang, source + optional sources).

| Topic | Count | Primary pinned sources | Primary doc pages |
| --- | --- | --- | --- |
| `core` | 9 | resolve-model.ts, standardize-prompt.ts, generate-text.ts, generate-text/index.ts, package.json, test/index.ts | ai-sdk-core/provider-management, ai-sdk-core/settings, ai-sdk-core/testing, agents/loop-control, foundations/prompts, foundations/provider-options, migration-guide-7-0 |
| `text-and-streaming` | 6 | stream-text-result.ts, stream-text.ts, generate-text/index.ts, ui-message-stream/to-ui-message-stream.ts | ai-sdk-core/generating-text, ai-sdk-core/lifecycle-callbacks, ai-sdk-ui/chatbot-message-persistence, migration-guide-7-0 |
| `structured-output` | 5 | generate-text/output.ts, generate-object.ts, index.ts | ai-sdk-core/generating-structured-data, reference/ai-sdk-core/output, reference/ai-sdk-errors/ai-no-object-generated-error |
| `tools-and-agents` | 6 | provider-utils/src/types/tool.ts, tool-execute-function.ts, agent/agent.ts, agent/index.ts, tool-loop-agent.ts, create-agent-ui-stream-response.ts, tool-approval-configuration.ts | ai-sdk-core/tools-and-tool-calling, agents/loop-control, agents/tool-approvals, ai-sdk-core/runtime-and-tool-context, reference/ai-sdk-core/create-agent-ui-stream-response |
| `embeddings-and-rag` | 5 | embed/embed-many.ts, rerank/rerank.ts, util/cosine-similarity.ts, util/retry-error.ts, middleware/index.ts | ai-sdk-core/embeddings, ai-sdk-core/reranking, reference/ai-sdk-core/embed-many, reference/ai-sdk-errors/ai-retry-error, providers/google |
| `error-handling-and-abort` | 5 | error/index.ts, provider/src/errors/api-call-error.ts, util/retry-error.ts, stream-text.ts | reference/ai-sdk-errors, reference/ai-sdk-errors/ai-retry-error, reference/ai-sdk-errors/ai-no-such-tool-error, ai-sdk-ui/chatbot, advanced/stopping-streams |
| `telemetry-and-middleware` | 5 | telemetry/telemetry-registry.ts, telemetry/telemetry-options.ts, middleware/wrap-language-model.ts, types/language-model-middleware.ts | ai-sdk-core/telemetry, ai-sdk-core/middleware, migration-guide-7-0 |
| `v7-migration` | 4 | generate-text.ts, stream-text.ts, generate-text/index.ts, agent/index.ts, types/usage.ts, generate-text-result.ts, prepare-step.ts | migration-guide-7-0, migration-guide-6-0 |

Examples: 44 `ts` snippets, 1 `json` snippet (BP-008). The examples import only from `ai`, `ai/test`,
`zod` (the declared peer dependency) and, in two telemetry examples, `@ai-sdk/otel`; BP-026 also imports
the agent module of the application. All `ts` examples were type-checked and run with mock models.

## 5. Contract inventory cross-reference

`docs/sdk-contracts.md` holds 60 numbered contract rows. Rows 3-7 correspond to
AI-SDK-001 to AI-SDK-005, rows 28, 43 and 44 to the missing `await` of AI-SDK-006 and AI-SDK-007, and row
29 to AI-SDK-008. AI-SDK-009 has no row. The other rows are throws, removals, renames, behavioural changes
and API limits without a rule.

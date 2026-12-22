# `ai` 7.1.15 — offline code-assist pack

Pinned npm release: **ai@7.1.15** (published 2026-12-18).
Upstream repository: `vercel/ai` at commit **2c0eaadde765c073535dfe668dbcea3e1dc56c0c**
(`packages/ai` is the SDK package directory; the published manifest exports `.`, `./ui`, `./test`,
`./internal` and `./package.json`).
Package page: https://www.npmjs.com/package/ai

## What this pack is

The pack teaches a coding agent how to write **AI SDK 7** code for the `ai` package without falling
back to AI SDK 3/4/5/6 habits: the v7 export surface (generateText/streamText with `output`,
`isStepCount`/`hasToolCall`/`isLoopFinished`, `ToolLoopAgent`, `telemetry` + `registerTelemetry`,
stateless UI-message-stream helpers), the options that were renamed or removed, and the runtime
contracts the SDK actually enforces. It has two layers: 9 deterministic rules (1 manifest
compatibility rule + 8 AST selectors) that the engine can check on source code, and 45 best practices
across 8 topics that cover architecture, lifecycle, data modelling and security boundaries. Every
claim and every citation was verified against the pinned tree
(`packages/ai`, `packages/provider`, `packages/provider-utils`) or the docs pages under `content/docs` at
the same commit.

## Deterministic rules (9 total: 4 blocking, 5 advisory)

| ID | Kind | Blocking? | Contract |
| --- | --- | --- | --- |
| AI-SDK-001 | manifest `engines.node` | advisory | `ai` 7.1.15 declares `engines.node: ">=22"` (`packages/ai/package.json` L91-L93); the consumer `engines.node` range must overlap Node.js 22+. |
| AI-SDK-002 | `prohibit` call `experimental_generateImage` | **blocking** | `experimental_generateImage` was removed in AI SDK 7; the symbol does not exist anywhere in `packages/ai/src` — use `generateImage`. |
| AI-SDK-003 | `prohibit` call `experimental_customProvider` | **blocking** | `experimental_customProvider` was removed in AI SDK 7; use `customProvider`. |
| AI-SDK-004 | `prohibit` call `createDataStream` / `formatDataStreamPart` | **blocking** | The proprietary data-stream protocol was removed in AI SDK 5; neither symbol exists in `packages/ai/src` — build UI message streams with `createUIMessageStream` + `createUIMessageStreamResponse`. |
| AI-SDK-005 | `prohibit` call `experimental_toToolResultContent` | **blocking** | 7.1.15 has no such export. The name was a tool option in AI SDK 4, renamed to `toModelOutput` in AI SDK 5 and ignored in 7.1.15; set `toModelOutput` on the tool definition instead. |
| AI-SDK-006 | `requireAwait` (10 core calls) | advisory | `generateText`, `generateObject`, `generateImage`, `generateSpeech`, `transcribe`, `embed`, `embedMany`, `rerank`, `convertToModelMessages`, `validateUIMessages` are async and return Promises; an un-awaited call yields a Promise and hides provider errors from `try/catch`. |
| AI-SDK-007 | `requireAwait` on `ToolLoopAgent.generate` / `.stream` | advisory | Both methods return `PromiseLike<...>` (`agent.ts` L209-L218), so `agent.stream()` must be awaited before reading `result.stream`. |
| AI-SDK-008 | `checks` on `tool()` argument 0 | advisory | `tool()` ignores options that this release does not know. A tool that still has the v4 `parameters` key ships an empty object schema and its input is not validated. |
| AI-SDK-009 | `checks` on `generateText` / `streamText` / `generateObject` / `streamObject` argument 0 | advisory | `prompt` and `messages` are mutually exclusive; `standardizePrompt()` keeps `prompt` and silently discards `messages`, so passing both loses the history without an error. |

All five advisory rules are advisory on purpose: AI-SDK-001 only compares declared version ranges;
for the other four the code still runs with 7.1.15: a call without `await` can be intended, and the other
two fail silently. The four blocking rules are reproduced with the published package: a named import stops
the module with `SyntaxError: The requested module 'ai' does not provide an export named '...'`, and a call
through the namespace throws a `TypeError`.

## Best practices (45 entries, 8 topics)

| Topic | Entries | IDs |
| --- | --- | --- |
| `core` | 9 | AI-SDK-BP-001 … AI-SDK-BP-009 |
| `text-and-streaming` | 6 | AI-SDK-BP-010 … AI-SDK-BP-015 |
| `structured-output` | 5 | AI-SDK-BP-016 … AI-SDK-BP-020 |
| `tools-and-agents` | 6 | AI-SDK-BP-021 … AI-SDK-BP-026 |
| `embeddings-and-rag` | 5 | AI-SDK-BP-027 … AI-SDK-BP-031 |
| `error-handling-and-abort` | 5 | AI-SDK-BP-032 … AI-SDK-BP-036 |
| `telemetry-and-middleware` | 5 | AI-SDK-BP-037 … AI-SDK-BP-041 |
| `v7-migration` | 4 | AI-SDK-BP-042 … AI-SDK-BP-045 |

**How `core` renders:** `renderGuide(pack)` inlines all 9 `core` practices (title, guidance, example,
checklist) together with the rule ledger, so an agent that only loads the main guide still gets the
model-resolution, instructions, prompt-shape, stopWhen, call-option, providerOptions, runtime and
testing basics. Every other topic is rendered as its own topic guide by `renderTopicGuides(pack)` and
the main guide carries a topic index pointing at them (`text-and-streaming`, `structured-output`,
`tools-and-agents`, `embeddings-and-rag`, `error-handling-and-abort`, `telemetry-and-middleware`,
`v7-migration`).

## Companion documents

* [`evidence.md`](./evidence.md) — evidence ledger: one row per deterministic rule with the pinned
  source and the manual verification notes (exact greps and line ranges), a list of contracts that
  were deliberately **not** encoded plus the zero-false-positive reason, and the best-practices
  coverage summary.
* [`sdk-contracts.md`](./sdk-contracts.md) — engine-independent contract inventory (60 numbered rows):
  runtime throws, removed and renamed symbols, behavioural breaks and API limits found in the pinned
  tree, each with the real code pattern and a verifiable citation. Use it when the AST engine cannot
  express a contract.

## Scope and non-goals

* The pack covers the `ai` package only. Provider packages (`@ai-sdk/openai`, `@ai-sdk/anthropic`,
  `@ai-sdk/otel`, `@ai-sdk/react`, …) appear only where the official docs use them in an example.
* Model ids in examples are gateway-style strings taken from the archived docs
  (`anthropic/claude-sonnet-5.5`, `openai/text-embedding-3-small`, …); they are illustrative and can
  be swapped for any id your gateway or provider accepts.

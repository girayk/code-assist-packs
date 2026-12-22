# openai pack (v7)

Deterministic checks, production-grade best practices, and an engine-independent
SDK/API contract inventory for the [`openai`](https://www.npmjs.com/package/openai)
Node SDK, pinned to **openai 7.79.0** (upstream `openai/openai-node` commit
`a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61`).

Every deterministic rule cites a pinned `blob/<SHA>/...#Lx-Ly` source and, where
one exists, a paired upstream test verified against the pinned tree; every best
practice cites official OpenAI repository documentation at the same commit (the
`platform.openai.com` `llms-full.txt` anchors where the repository docs defer to
them). See [evidence.md](evidence.md) for the rule ledger and Engine Gaps, and
[sdk-contracts.md](sdk-contracts.md) for the full engine-independent contract
inventory.

## Deterministic rules (13: 8 blocking, 5 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| OPENAI-001 | manifest `engines.node` | no (advisory) | Consumer Node engine range must overlap `>=22.0.0` (upstream `package.json` `engines.node`). |
| OPENAI-002 | `new OpenAI(options)` | yes | `apiKey` and `workloadIdentity` are mutually exclusive; the constructor throws `OpenAIError`. |
| OPENAI-003 | `new OpenAI`/`new AzureOpenAI` options | no (advisory) | `httpAgent` was removed in v5 and is silently ignored; transport options belong in `fetchOptions`. |
| OPENAI-004 | `new AzureOpenAI(options)` | yes | `apiKey` and `azureADTokenProvider` are mutually exclusive. |
| OPENAI-005 | `new AzureOpenAI(options)` | no (advisory) | `baseURL` and `endpoint` are mutually exclusive. |
| OPENAI-006 | instance methods, request options argument | yes | Per-request `timeout` must be a non-negative integer; non-integer literals throw `timeout must be an integer`. |
| OPENAI-007 | instance `webhooks.unwrap` / `webhooks.verifySignature` | yes | Verification is async; an un-awaited call trusts the event before verification finishes. |
| OPENAI-008 | instance `files.create(params)` | yes | A literal `null` multipart field throws `TypeError: Received null for "file"`. |
| OPENAI-009 | `toStreamingFile(data, name)` | yes | The file name argument must be a non-empty string. |
| OPENAI-010 | instance `*.list(query)` | yes | Declared query fields and request options such as `headers` must be separate arguments. |
| OPENAI-011 | instance `responses.retrieve(id, query)` / `beta.responses.retrieve` | yes | Query fields (`stream`, `include`, `starting_after`, `betas`) and `headers` must be separate arguments. |
| OPENAI-012 | instance `beta.chat.*` | no (advisory) | `client.beta.chat` was removed; use `client.chat.completions.*`. |
| OPENAI-013 | instance `chat.completions.runFunctions` | no (advisory) | Removed; use `client.chat.completions.runTools()`. |

The full engine-independent set of 70 SDK/API contracts — including the ones the
current engine cannot express — is catalogued in [sdk-contracts.md](sdk-contracts.md).

## Best practices (35 across 8 topics)

`core` renders inline in `guides/openai.md`; the other topics render as
`guides/openai/<topic>.md` with a compact index in the main guide (topic-split
mode). Each entry names the exact option, parameter or helper, lists concrete
checklist items, and carries a short realistic example.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 4 | Responses API default shape, env-resolved credentials, `OpenAI.APIError` subclasses + `requestID`, Node 22 / Web fetch baseline. |
| client-and-security | 5 | Server-only keys and `dangerouslyAllowBrowser`, project vs admin keys, workload identity/`azureADTokenProvider`, `logLevel` and sensitive debug logs, Azure v1 vs dated `apiVersion` clients. |
| responses-vs-chat | 4 | `input`/`instructions` vs `messages`, `previous_response_id` vs replayable history and `store`, `background: true` jobs, the Assistants retirement note vs the shipped `beta.threads`. |
| streaming-and-abort | 4 | Raw `stream: true` events and `response.completed`, `responses.stream()` + `finalResponse()`, `AbortSignal`/`APIUserAbortError`, `stream.toReadableStream()` proxying. |
| structured-outputs-and-tools | 5 | `responses.parse()` + `zodTextFormat()`, `chat.completions.parse()` + `zodResponseFormat()`, strict schema rules (`.nullable()`, `additionalProperties: false`), `zodResponsesFunction()` tool loop, `json_schema` vs helper formats. |
| retries-timeouts-and-rate-limits | 4 | `maxRetries` defaults and per-request `{ maxRetries: 0 }`, `timeout` units and `APIConnectionTimeoutError`, `onRetry`/`onCallFinished`, 429/`Retry-After` handling. |
| files-batch-and-webhooks | 5 | `files.create({ file, purpose })` + `toFile`/`toStreamingFile`, `files.waitForProcessing`, batch `completion_window: '24h'` / `endpoint` / `custom_id`, `webhooks.unwrap()` + `OPENAI_WEBHOOK_SECRET`, 300s tolerance and secret rotation. |
| v7-migration | 4 | Params vs request options arguments, removed `beta.chat`/`runFunctions`/`httpAgent`/`openai/src`, Zod `.optional()` error and `runTools` event renames, pagination and Web response types. |

## SDK & API contract inventory

[sdk-contracts.md](sdk-contracts.md) lists 70 real static/runtime/API contracts
and breaking changes across openai v4–v7 with real code patterns, failure
severity, and pinned permalinks (plus the verbatim `platform.openai.com`
documentation anchors used for service-side rules) — independent of what the
current engine supports. Its **Engine Gaps** section records the contracts that
are provable in principle but not expressible with the current selector engine.

## Reading the guide

With `documentation: true` (the default), a bound consumer must `Read` the
complete `guides/openai.md` before editing source files. Read the relevant
`guides/openai/<topic>.md` before working in that area.

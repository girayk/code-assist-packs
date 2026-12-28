# openai v7 evidence ledger

Pinned release: **openai 7.79.0**. Upstream: `openai/openai-node`, commit
`a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61` (matches the npm `gitHead`). All
`blob/<SHA>/...#Lx-Ly` URLs below were checked offline against a checkout at
that exact commit; every line anchor is within the cited file's length. The
`developers.openai.com/api/docs/...` guides cover service-side rules that the
repository docs defer to.

## Deterministic rule evidence

Status: **Reproduced** — run with the published 7.79.0 package, every reported form
fails, and the closest working forms are not reported. **Document (advisory)** — the
code runs, or the rule reads only package metadata.

| Rule | Status | Source (pinned blob) | Upstream test | Verified contract |
| --- | --- | --- | --- | --- |
| OPENAI-001 (advisory) | Document (advisory) | `package.json#L19-L21` (`engines.node: ">=22.0.0"`); `MIGRATION.md#L7-L13` (Node.js 22 LTS, TypeScript 4.9, Jest 28) | — (manifest requirement) | The consumer `engines.node` range must overlap `>=22.0.0`; a range such as `^20` or `>=18 <22` excludes every supported Node version. |
| OPENAI-002 | Reproduced | `src/client.ts#L637-L638` | `tests/lib/workload-identity.test.ts#L41-L50` | `apiKey` and `workloadIdentity` are mutually exclusive: `The \`apiKey\` and \`workloadIdentity\` options are mutually exclusive`. Only truthy values trigger the guard, so `workloadIdentity: undefined`, `apiKey: null` and `apiKey: ''` stay valid. A key from `OPENAI_API_KEY` triggers it too, but that is not visible in the source. |
| OPENAI-003 (advisory) | Document (advisory) | `MIGRATION.md#L247-L279` | — (removal documented; option is ignored, not thrown) | `httpAgent` was removed from `ClientOptions` in v5 and is silently ignored; `grep -rn httpAgent src/` finds it only in the query-position key list of `src/internal/query-request-options.ts#L20`. |
| OPENAI-004 | Reproduced | `src/azure.ts#L115-L118` | `tests/lib/azure.test.ts#L361-L374` | `AzureOpenAI` rejects `apiKey` together with `azureADTokenProvider`: ``The `apiKey` and `azureADTokenProvider` arguments are mutually exclusive; only one can be passed at a time.`` An empty or missing value on one side is valid. |
| OPENAI-005 | Reproduced | `src/azure.ts#L139-L140` | `tests/lib/azure.test.ts#L442-L452` | `AzureOpenAI` rejects `baseURL` together with `endpoint`: `baseURL and endpoint are mutually exclusive`. An empty or missing value on one side is valid. |
| OPENAI-006 | Reproduced | `src/client.ts#L2487-L2489`; thrower `src/internal/utils/values.ts#L46-L53` | `tests/internal/utils.test.ts#L239-L244` | A per-request `timeout` must be a non-negative integer: fractions throw `timeout must be an integer`, negative values throw `timeout must be a positive integer`. The rule reports fractions, negative numbers, text and `null`; a calculated value is unknown (see Engine Gaps). `models.list` takes the options as its first argument and is not checked, and `null` instead of an options object is valid. |
| OPENAI-007 (advisory) | Document (advisory) | `src/resources/webhooks/webhooks.ts#L198-L245` | — (`docs/webhooks.md#L14-L15`: "Webhook verification is asynchronous. Always `await` `unwrap()` or `verifySignature()`") | Both helpers return promises that verify the signature; an un-awaited call lets later code run before verification completes. A delivery with a valid signature still works; an invalid one ends in an unhandled rejection. |
| OPENAI-008 | Reproduced | `src/internal/uploads.ts#L676-L681` | `tests/internal/uploads-branches.test.ts#L244-L247` | A literal `null` multipart field throws ``TypeError: Received null for "file"; to pass null in FormData, you must use the string 'null'``. `file: undefined` is skipped silently and the request goes out without a file, so only `null` is a finding. A `body` in the request options replaces the first argument, so such a call is not checked. |
| OPENAI-009 | Reproduced | `src/internal/uploads.ts#L63-L70` | `tests/internal/uploads-branches.test.ts#L17-L22` | `toStreamingFile(data, name)` throws `TypeError: toStreamingFile requires a non-empty file name` for a missing, empty or non-string name. |
| OPENAI-010 | Reproduced | `src/internal/query-request-options.ts#L49-L72` | `tests/lib/legacy-request-options-headers.test.ts#L78-L94` (mixed `{ limit, headers }` / `{ starting_after, headers }` throw `/separate arguments/`) | Mixing a declared query field with a request-option key in one object throws `TypeError: Query parameters and request options must be passed as separate arguments.` An options-only object (row 57 carve-out) stays valid. |
| OPENAI-011 | Reproduced | `src/internal/query-request-options.ts#L49-L72`; query keys `src/resources/responses/responses.ts#L130-L134`, `src/resources/beta/responses/responses.ts#L124-L128` | `tests/lib/legacy-request-options-headers.test.ts#L78-L94` | `responses.retrieve(id, query, options)` takes the query in argument 2 and request options in argument 3; `{ starting_after, headers }` and `{ stream: false, headers }` throw. The same holds for `containers.files.list`, `vectorStores.files.list`, `chat.completions.messages.list` and `responses.inputItems.list`. |
| OPENAI-012 | Reproduced | `MIGRATION.md#L452-L476`; shipped namespace list `src/resources/beta/beta.ts#L445-L451` | — (confirmed absent in `src/`: the `Beta` resource exposes `realtime`, `agents`, `responses`, `chatkit`, `assistants`, `threads` only) | `client.beta.chat.*` was removed: `TypeError: Cannot read properties of undefined (reading 'completions')`. The helpers live on `client.chat.completions.*`. |
| OPENAI-013 | Reproduced | `MIGRATION.md#L478-L481` | — (confirmed absent in `src/`: `grep -rn runFunctions src/` has no hits) | `client.chat.completions.runFunctions()` was removed: `TypeError: client.chat.completions.runFunctions is not a function`. `runTools()` replaces it. |

Also verified with **openai 7.82.1** (upstream tag `v7.82.1`, commit
`bad04b40315e0c387335a8749224e4f3243eeaa7`): the 10 blocking rules were run with the
published package and throw the documented errors, and the closest working forms stay
unreported. They are pinned in the [7.82.1 release](../releases/7.82.1.json). Compared
with 7.79.0 the cited lines moved for OPENAI-006 (`src/client.ts#L2564-L2566`) and
OPENAI-008 (`src/internal/uploads.ts#L681-L686`); every other cited source and test
line is unchanged. OPENAI-012 and OPENAI-013 cite the shipped `Beta` namespace list
(`src/resources/beta/beta.ts#L457-L463`) and the `runTools()` implementation
(`src/resources/chat/completions/completions.ts#L299-L323`) next to the migration
contract, because this release has no upstream test for the two removals.

Selector wiring reference: `src/client.ts#L565-L571` (env-backed client options),
`src/client.ts#L637-L654` (constructor guards used by OPENAI-002),
`src/azure.ts#L88-L140` (Azure guards used by OPENAI-004/005),
`src/resources/webhooks/webhooks.ts#L198-L245` (async verification helpers used
by OPENAI-007), `src/resources/files.ts#L51-L58` (`files.create` multipart path
for OPENAI-008), `src/internal/query-request-options.ts#L5-L72` (request-option
key lists and the two guards behind OPENAI-010/011).

### Why OPENAI-001, OPENAI-003 and OPENAI-007 are advisory

- OPENAI-001 (`engines.node`): a declared range is not a failure of the code.
- OPENAI-003 (`httpAgent`): the option is not read at all in 7.79.0, so the code
  does not throw — it silently loses proxy/agent behavior. A blocking finding
  would overstate the contract.
- OPENAI-007 (un-awaited webhook check): every delivery with a valid signature
  still works. It is a security problem, not a certain failure.

### Documented false negatives (deliberate)

- `{ timeout: undefined }` per request is **not** flagged (Engine Gap 2): the
  engine cannot distinguish an explicit `undefined` value from an absent key, so
  flagging it would also flag `{}` and every call that never sets a timeout.
- A calculated timeout such as `1.5 * 1000` or `30 / 4` is **not** flagged (Engine
  Gap 3): the value is unknown, and many such values are whole numbers.
- Keys, endpoints and workload identities that come from `process.env`, an import
  or a function result are unknown for OPENAI-002, OPENAI-004 and OPENAI-005.
- Mixed query/options objects that do not carry `headers` (for example
  `{ limit: 2, maxRetries: 0 }`) are **not** flagged: the guard needs one
  detectable sibling field, and `headers` is the only one common enough to use.
- `client.chat.completions.parse()` tool validation (Engine Gap 1) and Zod
  `.optional()` (Engine Gap 8) are **not** flagged.

## Best-practice source verification

Every best practice cites repository documentation at the pinned commit (line
anchors verified against the checkout) or a `developers.openai.com` guide. The
examples were type-checked, and those that send requests were run against a local
server; the real API was not called.

| Claim | Verified page (pinned blob) |
| --- | --- |
| `client.responses.create({ model, instructions, input })` is the recommended interface; read `response.output_text` | `docs/responses.md#L3-L21`, `README.md#L31-L47`, `src/resources/responses/responses.ts#L15679-L15684` |
| Env defaults for `OPENAI_API_KEY`, `OPENAI_ADMIN_KEY`, `OPENAI_ORG_ID`, `OPENAI_PROJECT_ID`, `OPENAI_BASE_URL`, `OPENAI_WEBHOOK_SECRET` | `docs/configuration.md#L9-L21`, `docs/authentication.md#L47-L60` |
| Missing-credentials message text (7.79.0 wording) | `src/client.ts#L640-L645` |
| `OpenAI.APIError` subclasses and status table | `README.md#L401-L436`, `docs/configuration.md#L44-L75` |
| Node.js 22 LTS minimum; Web types for `withResponse`/`asResponse`/`APIError.headers` | `MIGRATION.md#L5-L33`, `README.md#L895-L905`, `package.json#L19-L21` |
| `dangerouslyAllowBrowser` browser safety | `docs/configuration.md#L211-L215`, `src/client.ts#L647-L654` |
| Project key vs `OPENAI_ADMIN_KEY` | `docs/authentication.md#L7-L28`, `docs/authentication.md#L47-L60` |
| Workload identity / `azureADTokenProvider` exclusivity with `apiKey` | `docs/authentication.md#L61-L100`, `src/client.ts#L637-L638`, `src/azure.ts#L115-L118` |
| `logLevel` / `OPENAI_LOG` levels and debug-log sensitivity | `docs/configuration.md#L146-L167`, `README.md#L667-L703` (JSON bodies are logged only by format and length in 7.79.0) |
| Azure v1 API via plain `OpenAI` + `baseURL`; `AzureOpenAI` for dated `apiVersion` | `docs/azure.md#L3-L30`, `docs/azure.md#L34-L56`, `src/azure.ts#L88-L140` |
| Responses vs Chat Completions request shapes | `docs/responses.md#L1-L21`, `src/resources/responses/responses.ts#L15725-L15730` |
| `previous_response_id`, `toResponseInputItems()`, `store` | `docs/responses.md#L23-L71`, `src/resources/responses/responses.ts#L15742-L15748`, `src/resources/responses/responses.ts#L15852-L15858`, `src/resources/responses/responses.ts#L15667-L15671` |
| `background: true` responses, retrieve/cancel | `docs/responses.md#L72-L100`, https://developers.openai.com/api/docs/guides/background |
| Raw stream events, `response.completed`, `maxRetries: 0`, `stream.tee()` | `docs/streaming.md#L6-L49` |
| `responses.stream()` listener order and `finalResponse()` checks | `docs/streaming.md#L50-L95` |
| `AbortSignal`, `APIUserAbortError`, `stream.abort()`/`stream.controller.abort()` | `docs/streaming.md#L96-L147`, `README.md#L504-L508` |
| `stream.toReadableStream()` proxying and `ResponseStream.fromReadableStream()` | `docs/streaming.md#L240-L263` |
| `responses.parse()` + `zodTextFormat()` + `output_parsed` | `docs/structured-outputs.md#L7-L53`, `src/helpers/zod.ts#L353-L371` |
| `chat.completions.parse()` + `zodResponseFormat()` | `docs/structured-outputs.md#L267-L291`, `src/helpers/zod.ts#L306-L330` |
| Strict schema requirements and the Zod `.optional()` error | `docs/structured-outputs.md#L230-L265`, `src/lib/transform.ts#L752-L761` (Zod v4), `src/_vendor/zod-to-json-schema/parsers/object.ts#L52-L61` (Zod v3), `MIGRATION.md#L385-L412` |
| Function tools need `strict: true`; the SDK does not execute tools | `docs/tools.md#L7-L95`, `docs/tools.md#L97-L146`, `docs/structured-outputs.md#L83-L138` |
| Raw `json_schema` yields `unknown`; last `configuration_update` wins; Standard Schema helpers | `docs/structured-outputs.md#L55-L82`, `docs/structured-outputs.md#L139-L175`, `docs/helpers.md#L8-L47` |
| Retries default 2, 408/409/429/>=500, `onRetry`/`onCallFinished` | `README.md#L438-L456`, `README.md#L459-L481`, `docs/configuration.md#L76-L91` |
| `maxRetries` invalid values normalize to 2 | `src/client.ts#L1056-L1058` |
| 10 minute default timeout and per-request `timeout` | `README.md#L483-L502`, `src/internal/utils/values.ts#L46-L53` |
| Flex processing is being retired; background completion windows and the Batch API are the alternatives | https://developers.openai.com/api/docs/guides/flex-processing, https://developers.openai.com/api/docs/guides/background |
| Upload purposes, `toFile`/`toStreamingFile`, streamed uploads not retried | `docs/uploads.md#L7-L30`, `docs/uploads.md#L89-L137`, `src/internal/uploads.ts#L676-L681` |
| `files.waitForProcessing()` defaults (5s poll, 30 min wait) | `docs/uploads.md#L139-L158` |
| Batch `completion_window: '24h'` and supported endpoints; JSONL `custom_id` | `src/resources/batches.ts#L326-L352`, `src/resources/batches.ts#L122-L153`, https://developers.openai.com/api/docs/guides/batch |
| Webhooks: async verification, `unwrap`/`verifySignature`, raw body, `OPENAI_WEBHOOK_SECRET` | `docs/webhooks.md#L14-L45`, `src/resources/webhooks/webhooks.ts#L198-L252`, `README.md#L319-L332` |
| Webhook tolerance default and explicit secret argument | `docs/webhooks.md#L84-L105` |
| Params and request options are separate arguments; query/options mixing throws | `MIGRATION.md#L132-L160`, `src/internal/query-request-options.ts#L49-L72`, `docs/configuration.md#L23-L41` |
| Removed `httpAgent`, `beta.chat`, `runFunctions`, `openai/src`, `uploads` helpers | `MIGRATION.md#L247-L279`, `MIGRATION.md#L452-L481`, `MIGRATION.md#L321-L344`, `MIGRATION.md#L521-L535` |
| `runTools()` event/method renames | `MIGRATION.md#L483-L520` |
| Auto-pagination and Web `Response` access | `README.md#L533-L556`, `README.md#L640-L666`, `MIGRATION.md#L17-L33` |
| Assistants API shut down on August 26, 2026 while `beta.threads` still ships in 7.79.0 | `src/resources/beta/threads/threads.ts#L91-L98`, https://developers.openai.com/api/docs/assistants/migration, `src/resources/beta/beta.ts#L445-L451` |

## Engine Gaps

Real openai contracts the current engine cannot express cleanly (verified with
smoke probes against the shipped pack). Details and permalinks are in
[sdk-contracts.md](sdk-contracts.md#engine-gaps); in short:

1. `chat.completions.parse()` tool validation — needs per-element inspection of
   `tools[].type` / `tools[].function.strict`
   (`src/lib/parser.ts#L469-L487`).
2. Per-request `{ timeout: undefined }` — explicit `undefined` is
   indistinguishable from an absent key (`src/client.ts#L2487-L2489`).
3. Calculated timeouts such as `1.5 * 1000` — the value of an arithmetic
   expression is not resolved (`src/internal/utils/values.ts#L46-L53`).
4. Missing-credentials detection — env/provider dependent, and `whenArg` guards
   only one sibling field (`src/client.ts#L640-L645`).
5. `dangerouslyAllowBrowser` — runtime browser/worker predicate
   (`src/client.ts#L309-L326`, `#L647-L654`).
6. Azure env-dependent guards — `apiVersion`, credentials and
   `baseURL`/`endpoint` presence (`src/azure.ts#L98-L140`).
7. Webhook secret and required headers — runtime request data
   (`src/resources/webhooks/webhooks.ts#L247-L263`).
8. Zod `.optional()` rejection inside `zodResponseFormat`/`zodTextFormat` —
   needs the schema builder chain
   (`src/lib/transform.ts#L752-L761`, `src/_vendor/zod-to-json-schema/parsers/object.ts#L52-L61`).
9. `maxRetries` / `logLevel` — never throw
   (`src/client.ts#L1056-L1058`, `src/internal/utils/log.ts#L22-L39`).
10. `responses.parse()` tool validation — `validateInputTools` has no call site
    in `src/` (`src/lib/ResponsesParser.ts#L466-L480`).
11. `parseAs` with a plain-text format — needs `input` scanning
    (`src/lib/ResponsesParser.ts#L140-L142`).
12. `models.list({ limit })` silently dropping query fields
    (`src/resources/models.ts#L17-L38`).
13. `provider` / `x509Transport` option conflicts — multi-field guards
    (`src/client.ts#L578-L590`, `#L612-L614`).

### Verified contracts delivered as best practices only (no expressible rejection)

- Chat Completions `runTools()`/`zodFunction()` and the Responses tool loop
  (OPENAI-BP-021, OPENAI-BP-034): behavioral contracts, not throws.
- Batch JSONL line schema (`custom_id`, `url`, `body`) and `completion_window`
  semantics (OPENAI-BP-029): service-side rules.
- Assistants shutdown vs the shipped `beta.threads` namespace (OPENAI-BP-013):
  the bindings still send requests, the hosted endpoints are gone.
- `httpAgent` → `fetchOptions` migration (OPENAI-BP-033): provenance guidance
  around the shipped advisory OPENAI-003.

## Case verification

33 permanent cases cover the nine blocking rules. Each rule has at least one case
that must block and one close neighbour that must not. Every case was run twice:
through the engine with this pack, and with the published package against a local
server. The blocked forms threw the documented error and the neighbours ran,
including `client.files.list({ headers })`,
`client.files.list({ limit: 20 }, { headers })`, `{ file: undefined }`,
`{ apiKey: '', workloadIdentity }` and `client.models.list({}, { timeout: 1.5 })`.
The advisory rules have no permanent case.

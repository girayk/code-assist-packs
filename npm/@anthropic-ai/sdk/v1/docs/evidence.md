# Release evidence for 1.23.0

The npm release [1.23.0](https://registry.npmjs.org/@anthropic-ai/sdk/1.23.0) is pinned to commit
[`bd0947d98665dabee7932e46e961d84e5fd3ece0`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/README.md#L1-L1)
(lightweight tag `sdk-v1.23.0`) of `anthropics/anthropic-sdk-typescript`. The repository root is the
package root, so every blob path below is repo-root relative.

The published `package.json` declares **no** `engines` field, so this pack carries **no `manifest`
block and no Node engines rule**; the documented runtime baseline (Node.js 20 or later, only versions that are not end-of-life,
TypeScript >= 5.0) is a best practice only (`ANTHROPIC-BP-005`).

## Rules

| Rule | Status | Detail |
| --- | --- | --- |
| ANTHROPIC-001 | Reproduced (blocking) | [`new Anthropic()`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) filters [`CREDENTIAL_OPTIONS`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/internal/utils/values.ts#L56-L56) = `['apiKey', 'authToken', 'credentials', 'config', 'profile']` for non-null values and throws `TypeError: Pass at most one of \`apiKey\`, \`authToken\`, \`credentials\`, \`config\`, \`profile\`. Received ...` when two or more are passed. Selector: `checks` on argument 0 with `expect: exclusiveKeys`, which counts only non-null values, matching the `!= null` filter. Paired test: [tests/lib/credentials/client-integration.test.ts#L1090-L1101](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/tests/lib/credentials/client-integration.test.ts#L1090-L1101) rejects every pair at construction and through `withOptions()`. |
| ANTHROPIC-002 | Reproduced (blocking) | The constructor calls [`validatePositiveInteger('maxRetries', options.maxRetries ?? 2)`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167), which throws `AnthropicError: maxRetries must be an integer` for a non-integer and `AnthropicError: maxRetries must be a positive integer` for a negative value ([values.ts#L46-L54](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/internal/utils/values.ts#L46-L54)). The check is `expect: number, integer: true, min: 0, allowMissing: true, allowNull: true, objectOnly: true`, so `null` keeps the default, an argument that is not an object is not judged, and `maxRetries: 0` stays clean (`n < 0`, not `n <= 0`). Paired test: [tests/index.test.ts#L1231-L1244](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/tests/index.test.ts#L1231-L1244) asserts `construct(-1)` and `construct(1.5)` throw `maxRetries must be`. |
| ANTHROPIC-003 | Hold (advisory) | `messages.create()` requires `model` ([MessageCreateParamsBase.model](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7902-L7908)). The SDK never validates it at runtime, so there is no throw to pair: the failure is a type error or a 400 from the API. Advisory. |
| ANTHROPIC-004 | Hold (advisory) | `messages.create()` requires `max_tokens` ([messages.ts#L7811-L7827](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7811-L7827)). `min: 0` because the doc comment documents `0` as the prompt-cache pre-warm value; nothing in `repo/src` throws for a bad value, so advisory. |
| ANTHROPIC-005 | Hold (advisory) | `messages.create()` requires a non-empty `messages` array ([messages.ts#L7898-L7900](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7898-L7900)); the same doc block records the 100,000-message cap. No runtime throw in `repo/src`, so advisory. |
| ANTHROPIC-006 | Hold (advisory) | `requireAwait` on `messages.create`. All three overloads take `(params, options?)` and the SDK has **no callback form** ([messages.ts#L385-L397](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L385-L397)), so `requireAwaitUnlessCallback` is deliberately **not** set. Advisory: an un-awaited call is not a documented throw and no upstream rejection test asserts the await contract, so the blocking bar is not met. |
| ANTHROPIC-007 | Reproduced (blocking) | `prohibit` on `completions.create`. The legacy Text Completions resource is **absent** at the pinned commit: `Anthropic` declares only [`messages`, `models`, `files`, `skills`, `userProfiles`, `organization` and `beta`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L2405-L2414), `src/resources/completions.ts` does not exist, and no `.completions` member appears anywhere under `src/`. `client.completions` is therefore `undefined` at runtime and the call throws `TypeError: Cannot read properties of undefined (reading 'create')`. Blocking without a `test` under the prohibit-for-absent-symbol rule. |
| ANTHROPIC-008 | Reproduced (blocking) | The agent-toolset factories and tool builders in [`@anthropic-ai/sdk/tools/agent-toolset/node`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/tools/agent-toolset/node.ts#L124-L132) call `rejectUnrestrictedPaths(ctx.unrestrictedPaths)`, which throws `AnthropicError` whenever the property is present — `true` **and** `false` (`value === undefined` is the only exempt case), hence `expect: absent`. Paired test: [tests/tools/agent-toolset.test.ts#L118-L122](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/tests/tools/agent-toolset.test.ts#L118-L122) runs all seven factories with `unrestrictedPaths` `true` and `false` and expects the guidance message. |

## Synthetic examples

| Rule | Violation | Valid neighbor | Unresolved |
| --- | --- | --- | --- |
| ANTHROPIC-001 | `new Anthropic({ apiKey, authToken })` | `new Anthropic({ apiKey })`, `new Anthropic({ apiKey, baseURL })` | options object returned from a function |
| ANTHROPIC-002 | `new Anthropic({ maxRetries: -1 })` | `new Anthropic({ maxRetries: 4 })`, `maxRetries: 0` | `maxRetries` from a function result |
| ANTHROPIC-003 | `messages.create({ max_tokens, messages })` | `messages.create({ model: 'claude-sonnet-5-5', ... })`, `model` folded from a `const` | params object built by a helper |
| ANTHROPIC-004 | `messages.create({ ..., max_tokens: -5 })` | `max_tokens: 1024`, `max_tokens: 0` | `max_tokens: maxTokens()` |
| ANTHROPIC-005 | `messages.create({ ..., messages: [] })` | a one-turn `[{ role: 'user', content: 'hi' }]`, a content-block array | `messages: loadTurns()` |
| ANTHROPIC-006 | `client.messages.create({...});` as a statement | `await client.messages.create({...})`, `.then(...)` chain | — (see post-audit note) |
| ANTHROPIC-007 | `client.completions.create({...})` | `client.messages.create({...})`, a plain object that happens to hold a `completions` key | — (receiver resolved by type annotation is inapplicable) |
| ANTHROPIC-008 | `betaReadTool({ workdir, unrestrictedPaths: true })` | `betaReadTool({ workdir, allowedRoots })`, `unrestrictedPaths: undefined` | `betaReadTool(loadContext())` |

## Deliberate zero-FP omissions

| Candidate | Why it is not a deterministic rule |
| --- | --- |
| Long non-streaming `messages.create` (`Streaming is required ...`) | The throw depends on runtime configuration the selector language cannot see: it fires only when neither `options.timeout` nor the client `timeout` is set and `stream` is falsy ([messages.ts#L416-L420](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L416-L420), [client.ts#L2212-L2222](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L2212-L2222)). The upstream tests explicitly assert that a per-request and a client-level timeout both bypass it, so a `max_tokens > 21333` rule would false-positive on every correctly-configured long call. Documented as `ANTHROPIC-BP-011` and contracts C-21/C-22. |
| `messages.stream()` must be awaited | `messages.stream()` returns a `MessageStream` synchronously, not a Promise, so `requireAwait` would flag nothing and mean nothing. The genuine hazard — an error or abort with no `error`/`abort` listener and no promise-returning method called — depends on which event arrives at runtime, not on the call site. Documented as `ANTHROPIC-BP-008`/`ANTHROPIC-BP-009` and contracts C-24 to C-29. |
| `new Anthropic()` without an inline `apiKey` | The constructor reads `ANTHROPIC_API_KEY` and falls back to a credential chain ([client.ts#L1114-L1127](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1114-L1127)); the README's own example marks the option as omittable. Requiring it would flag every correct server-side client. |
| `dangerouslyAllowBrowser` | The throw is gated on `isRunningInBrowser()` at runtime, which no static rule can evaluate. Documented as `ANTHROPIC-BP-004`. |
| Batch limits (`100,000` requests / 256 MB / `max_tokens >= 1` inside a batch) | These are arithmetic limits over array lengths and serialized byte sizes that the check language cannot express; they also live in vendor documentation rather than in `repo/`. Documented as `ANTHROPIC-BP-021`. |
| `tool_use` → `tool_result` pairing | Requires cross-message analysis of ids produced by a previous response; a single-call argument rule cannot see them. Documented as `ANTHROPIC-BP-014` and contract C-36. |
| Prompt-cache minimum length and breakpoint count | Both need token counting (`client.messages.countTokens`, a separate request) and a whole-project inventory of `cache_control` markers. Documented as `ANTHROPIC-BP-018`/`ANTHROPIC-BP-019`. |
| `client.messages.toolRunner` (doc/code mismatch) | One heading in `helpers.md` spells the helper runner `client.messages.toolRunner`, but at the pinned commit the method exists only on the beta resource ([beta/messages/messages.ts#L322-L338](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/beta/messages/messages.ts#L322-L338)). A `prohibit` on the non-beta path was rejected: a project may legitimately alias or wrap the runner, and the symbol does exist in the package. Documented as `ANTHROPIC-BP-015` and contract C-38. |
| `per-request timeout` validation | `validatePositiveInteger('timeout', ...)` runs inside `buildRequest` ([client.ts#L2243-L2243](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L2243-L2243)), so it covers every method's options argument; expressing it would need one selector per API member for a condition the type system reports only in part: `-1`, `1.5` and `undefined` compile and are rejected. |

## Post-audit adjustment

- `ANTHROPIC-006` originally carried a fourth smoke case expecting an `unknown` outcome. The
  `requireAwait` evaluation is driven by `isUnhandledCallStatement()`, which always returns a
  boolean, so the rule can only evaluate to `violation` or `pass`; the fixture case now documents
  the typed-receiver path (`client: Anthropic`, where the engine marks the rule inapplicable) instead.
- `ANTHROPIC-007` was kept as a `prohibit` only after confirming, by searching `repo/src`, that no
  `completions` resource and no `.completions` member exists at the pinned commit; the legacy
  resource is not a deprecated-but-present surface in 1.23.0.

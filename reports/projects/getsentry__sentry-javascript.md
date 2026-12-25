# getsentry/sentry-javascript

The scan reported 15 warnings. The review gave each of them a verdict: 1 right, 2 wrong, 12 unclear.

| | |
|---|---|
| Project | [getsentry/sentry-javascript](https://github.com/getsentry/sentry-javascript) |
| Commit | [`1d22b6e`](https://github.com/getsentry/sentry-javascript/tree/1d22b6e37eb7d705d766438ad0a656762f1211dc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-24 |
| Source files | 9,999 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,498 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 15 | Code Assist found that the code breaks the rule |
| Passed | 483 | The code follows the rule |
| Open | 87 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,913 | The rule does not concern this place or the installed version |
| **Total** | **3,498** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [getsentry__sentry-javascript.csv.gz](getsentry__sentry-javascript.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `ANTHROPIC-004`, 12 places

| | |
|---|---|
| Rule | `ANTHROPIC-004` ([source](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7811-L7827)) |
| Severity | Warning |
| Library | `@anthropic-ai/sdk` 1.3.0 |
| Review | Unclear |

**Problem.** @anthropic-ai/sdk#default requires max_tokens.

**Fix.** Pass max_tokens as a non-negative number, for example max_tokens: 1024, or max_tokens: 0 to pre-warm the prompt cache.

<details>
<summary>All 12 places</summary>

- [dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-errors.mjs:42](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-errors.mjs#L42). Max_tokens is missing and the API requires it, but this test talks to a mock server.
- [dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-errors.mjs:59](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-errors.mjs#L59). Max_tokens is missing and the API requires it, but this test talks to a mock server.
- [dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-stream-errors.mjs:70](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-stream-errors.mjs#L70). Max_tokens is missing and the API requires it, but this test talks to a mock server.
- [dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-stream-errors.mjs:97](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-stream-errors.mjs#L97). Max_tokens is missing and the API requires it, but this test talks to a mock server.
- [dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-stream-tools.mjs:45](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-stream-tools.mjs#L45). Max_tokens is missing and the API requires it, but this test talks to a mock server.
- [dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-stream.mjs:30](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-stream.mjs#L30). Max_tokens is missing and the API requires it, but this test talks to a mock server.
- [dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-tools.mjs:36](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-tools.mjs#L36). Max_tokens is missing and the API requires it, but this test talks to a mock server.
- [dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-with-response.mjs:46](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-with-response.mjs#L46). Max_tokens is missing and the API requires it, but this test talks to a mock server.
- [dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-with-response.mjs:100](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-with-response.mjs#L100). Max_tokens is missing and the API requires it, but this test talks to a mock server.
- [dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-with-response.mjs:133](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-with-response.mjs#L133). Max_tokens is missing and the API requires it, but this test talks to a mock server.
- [dev-packages/node-integration-tests/suites/tracing/anthropic/scenario.mjs:60](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/anthropic/scenario.mjs#L60). Max_tokens is missing and the API requires it, but this test talks to a mock server.
- [dev-packages/node-integration-tests/suites/tracing/anthropic/scenario.mjs:69](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/anthropic/scenario.mjs#L69). Max_tokens is missing and the API requires it, but this test talks to a mock server.

</details>

### 2. Warning: `ANTHROPIC-007`, 2 places

| | |
|---|---|
| Rule | `ANTHROPIC-007` ([source](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L2405-L2414)) |
| Severity | Warning, because this version of the library was not reviewed for the rule |
| Library | `@anthropic-ai/sdk` 1.3.0 |
| Review | Wrong finding |

**Problem.** The legacy Text Completions resource does not exist in @anthropic-ai/sdk 1.23.0: Anthropic exposes messages, models, files, skills, userProfiles, organization and beta only, so client.completions.create is undefined at runtime and the call throws TypeError.

**Fix.** Use client.messages.create({ model, max_tokens, messages }) instead of the removed completions API.

<details>
<summary>All 2 places</summary>

- [dev-packages/node-integration-tests/suites/tracing/anthropic/v0/scenario.mjs:71](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/anthropic/v0/scenario.mjs#L71). The test installs @anthropic-ai/sdk 0.133.0 for this file, which has completions.
- [dev-packages/node-integration-tests/suites/tracing/anthropic/v0/scenario.mjs:76](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/anthropic/v0/scenario.mjs#L76). The test installs @anthropic-ai/sdk 0.133.0 for this file, which has completions.

</details>

### 3. Warning: `RXJS-011`, 1 place

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The place</summary>

- [packages/angular/src/tracing.ts:51](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/packages/angular/src/tracing.ts#L51)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 66 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| No separate reason recorded | 10 | Usually a project-wide gap, listed below, keeps these checks open. |
| A configuration value cannot be read | 9 | For example, a function builds the configuration. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **87** | |

The scan also recorded these project-wide gaps:

- No verified release binding for vite (missing lock evidence for vite)
- No verified release binding for react (missing lock evidence for react)
- No verified release binding for @sentry/node (missing lock evidence for @sentry/node)
- No verified release binding for react-dom (missing lock evidence for react-dom)
- No verified release binding for rxjs (missing lock evidence for rxjs)
- No verified release binding for express (missing lock evidence for express)
- No verified release binding for next (missing lock evidence for next)
- No verified release binding for @vitejs/plugin-react (missing lock evidence for @vitejs/plugin-react)
- No verified release binding for ioredis (missing lock evidence for ioredis)
- No verified release binding for zod (missing lock evidence for zod)
- and 37 more

<details>
<summary>All 87 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ANTHROPIC-003` | [dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-abort.mjs:41](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-abort.mjs#L41) | Cannot verify @anthropic-ai/sdk#default model |
| 2 | `ANTHROPIC-005` | [dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-abort.mjs:41](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/anthropic/scenario-abort.mjs#L41) | Cannot verify @anthropic-ai/sdk#default messages |
| 3 | `FASTIFY-014` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario-error-handler.mjs:8](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario-error-handler.mjs#L8) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario-error-handler.mjs:12](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario-error-handler.mjs#L12) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-014` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario-hooks.mjs:20](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario-hooks.mjs#L20) | Cannot verify fastify#default handlerTimeout |
| 6 | `FASTIFY-014` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs:25](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs#L25) | Cannot verify fastify#default handlerTimeout |
| 7 | `FASTIFY-014` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs:29](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs#L29) | Cannot verify fastify#default handlerTimeout |
| 8 | `FASTIFY-014` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs:33](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs#L33) | Cannot verify fastify#default handlerTimeout |
| 9 | `FASTIFY-014` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs:38](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs#L38) | Cannot verify fastify#default handlerTimeout |
| 10 | `FASTIFY-014` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs:42](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs#L42) | Cannot verify fastify#default handlerTimeout |
| 11 | `FASTIFY-014` | [dev-packages/node-integration-tests/suites/tracing/http2-server/scenario-fastify.mjs:7](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/http2-server/scenario-fastify.mjs#L7) | Cannot verify fastify#default handlerTimeout |
| 12 | `FASTIFY-014` | [dev-packages/node-integration-tests/suites/tunnel/manual-wiring/fastify.mjs:17](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tunnel/manual-wiring/fastify.mjs#L17) | Cannot verify fastify#default handlerTimeout |
| 13 | `FASTIFY-014` | [dev-packages/node-integration-tests/suites/tunnel/manual-wiring/fastify.mjs:20](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tunnel/manual-wiring/fastify.mjs#L20) | Cannot verify fastify#default handlerTimeout |
| 14 | `FASTIFY-016` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario-error-handler.mjs:8](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario-error-handler.mjs#L8) | Cannot verify fastify#default bodyLimit |
| 15 | `FASTIFY-016` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario-error-handler.mjs:12](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario-error-handler.mjs#L12) | Cannot verify fastify#default bodyLimit |
| 16 | `FASTIFY-016` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario-hooks.mjs:20](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario-hooks.mjs#L20) | Cannot verify fastify#default bodyLimit |
| 17 | `FASTIFY-016` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs:25](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs#L25) | Cannot verify fastify#default bodyLimit |
| 18 | `FASTIFY-016` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs:29](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs#L29) | Cannot verify fastify#default bodyLimit |
| 19 | `FASTIFY-016` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs:33](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs#L33) | Cannot verify fastify#default bodyLimit |
| 20 | `FASTIFY-016` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs:38](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs#L38) | Cannot verify fastify#default bodyLimit |
| 21 | `FASTIFY-016` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs:42](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs#L42) | Cannot verify fastify#default bodyLimit |
| 22 | `FASTIFY-016` | [dev-packages/node-integration-tests/suites/tracing/http2-server/scenario-fastify.mjs:7](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/http2-server/scenario-fastify.mjs#L7) | Cannot verify fastify#default bodyLimit |
| 23 | `FASTIFY-016` | [dev-packages/node-integration-tests/suites/tunnel/manual-wiring/fastify.mjs:17](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tunnel/manual-wiring/fastify.mjs#L17) | Cannot verify fastify#default bodyLimit |
| 24 | `FASTIFY-016` | [dev-packages/node-integration-tests/suites/tunnel/manual-wiring/fastify.mjs:20](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tunnel/manual-wiring/fastify.mjs#L20) | Cannot verify fastify#default bodyLimit |
| 25 | `FASTIFY-021` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario-error-handler.mjs:8](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario-error-handler.mjs#L8) | Cannot verify fastify#default schema.body |
| 26 | `FASTIFY-021` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario-error-handler.mjs:12](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario-error-handler.mjs#L12) | Cannot verify fastify#default schema.body |
| 27 | `FASTIFY-021` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario-hooks.mjs:20](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario-hooks.mjs#L20) | Cannot verify fastify#default schema.body |
| 28 | `FASTIFY-021` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs:25](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs#L25) | Cannot verify fastify#default schema.body |
| 29 | `FASTIFY-021` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs:33](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs#L33) | Cannot verify fastify#default schema.body |
| 30 | `FASTIFY-021` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs:38](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs#L38) | Cannot verify fastify#default schema.body |
| 31 | `FASTIFY-021` | [dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs:42](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/fastify/scenario.mjs#L42) | Cannot verify fastify#default schema.body |
| 32 | `FASTIFY-021` | [dev-packages/node-integration-tests/suites/tracing/http2-server/scenario-fastify.mjs:7](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/http2-server/scenario-fastify.mjs#L7) | Cannot verify fastify#default schema.body |
| 33 | `FASTIFY-021` | [dev-packages/node-integration-tests/suites/tunnel/manual-wiring/fastify.mjs:17](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tunnel/manual-wiring/fastify.mjs#L17) | Cannot verify fastify#default schema.body |
| 34 | `FASTIFY-021` | [dev-packages/node-integration-tests/suites/tunnel/manual-wiring/fastify.mjs:20](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tunnel/manual-wiring/fastify.mjs#L20) | Cannot verify fastify#default schema.body |
| 35 | `MYSQL2-002` | [dev-packages/node-integration-tests/suites/tracing/knex/mysql2/scenario.mjs:23](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/knex/mysql2/scenario.mjs#L23) | Cannot verify mysql2/promise#default.createConnection ssl |
| 36 | `MYSQL2-002` | [dev-packages/node-integration-tests/suites/tracing/mysql2-tracing-channel/scenario.mjs:17](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/mysql2-tracing-channel/scenario.mjs#L17) | Cannot verify mysql2/promise#default.createConnection ssl |
| 37 | `MYSQL2-002` | [dev-packages/node-integration-tests/suites/tracing/mysql2-tracing-channel/scenario.mjs:21](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/mysql2-tracing-channel/scenario.mjs#L21) | Cannot verify mysql2/promise#default.createConnection ssl |
| 38 | `MYSQL2-002` | [dev-packages/node-integration-tests/suites/tracing/mysql2/scenario.mjs:15](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/mysql2/scenario.mjs#L15) | Cannot verify mysql2/promise#default.createConnection ssl |
| 39 | `MYSQL2-002` | [dev-packages/node-integration-tests/suites/tracing/mysql2/scenario.mjs:19](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/mysql2/scenario.mjs#L19) | Cannot verify mysql2/promise#default.createConnection ssl |
| 40 | `MYSQL2-003` | [dev-packages/node-integration-tests/suites/tracing/knex/mysql2/scenario.mjs:23](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/knex/mysql2/scenario.mjs#L23) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 41 | `MYSQL2-003` | [dev-packages/node-integration-tests/suites/tracing/mysql2-tracing-channel/scenario.mjs:17](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/mysql2-tracing-channel/scenario.mjs#L17) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 42 | `MYSQL2-003` | [dev-packages/node-integration-tests/suites/tracing/mysql2-tracing-channel/scenario.mjs:21](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/mysql2-tracing-channel/scenario.mjs#L21) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 43 | `MYSQL2-003` | [dev-packages/node-integration-tests/suites/tracing/mysql2/scenario.mjs:15](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/mysql2/scenario.mjs#L15) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 44 | `MYSQL2-003` | [dev-packages/node-integration-tests/suites/tracing/mysql2/scenario.mjs:19](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/mysql2/scenario.mjs#L19) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 45 | `NEXT-APP-001` | [dev-packages/size-limit-gh-action/fixtures/nextjs/app/page.jsx:1](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/size-limit-gh-action/fixtures/nextjs/app/page.jsx#L1) | - |
| 46 | `NEXT-CONFIG-001` | [dev-packages/size-limit-gh-action/fixtures/nextjs/next.config.js:1](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/size-limit-gh-action/fixtures/nextjs/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 47 | `NEXT-CONFIG-002` | [dev-packages/size-limit-gh-action/fixtures/nextjs/next.config.js:1](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/size-limit-gh-action/fixtures/nextjs/next.config.js#L1) | Unresolved configuration field distDir |
| 48 | `NEXT-CONFIG-003` | [dev-packages/size-limit-gh-action/fixtures/nextjs/next.config.js:1](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/size-limit-gh-action/fixtures/nextjs/next.config.js#L1) | Unresolved configuration field basePath |
| 49 | `NEXT-EXPORT-001` | [dev-packages/size-limit-gh-action/fixtures/nextjs/next.config.js:1](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/size-limit-gh-action/fixtures/nextjs/next.config.js#L1) | Unresolved configuration combination |
| 50 | `NEXT-FETCH-001` | [dev-packages/size-limit-gh-action/fixtures/nextjs/app/layout.jsx:1](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/size-limit-gh-action/fixtures/nextjs/app/layout.jsx#L1) | - |
| 51 | `NEXT-FETCH-001` | [dev-packages/size-limit-gh-action/fixtures/nextjs/app/page.jsx:1](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/size-limit-gh-action/fixtures/nextjs/app/page.jsx#L1) | - |
| 52 | `NEXT-GROUP-001` | [dev-packages/size-limit-gh-action/fixtures/nextjs/app/page.jsx:1](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/size-limit-gh-action/fixtures/nextjs/app/page.jsx#L1) | - |
| 53 | `NEXT-LAYOUT-001` | [dev-packages/size-limit-gh-action/fixtures/nextjs/app/layout.jsx:1](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/size-limit-gh-action/fixtures/nextjs/app/layout.jsx#L1) | - |
| 54 | `NEXT-LOCALE-001` | [dev-packages/size-limit-gh-action/fixtures/nextjs/next.config.js:1](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/size-limit-gh-action/fixtures/nextjs/next.config.js#L1) | Unresolved configuration combination |
| 55 | `NEXT-META-001` | [dev-packages/size-limit-gh-action/fixtures/nextjs/app/layout.jsx:1](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/size-limit-gh-action/fixtures/nextjs/app/layout.jsx#L1) | - |
| 56 | `NEXT-META-001` | [dev-packages/size-limit-gh-action/fixtures/nextjs/app/page.jsx:1](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/size-limit-gh-action/fixtures/nextjs/app/page.jsx#L1) | - |
| 57 | `NEXT-RSC-001` | [dev-packages/size-limit-gh-action/fixtures/nextjs/app/layout.jsx:1](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/size-limit-gh-action/fixtures/nextjs/app/layout.jsx#L1) | - |
| 58 | `NEXT-RSC-001` | [dev-packages/size-limit-gh-action/fixtures/nextjs/app/page.jsx:1](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/size-limit-gh-action/fixtures/nextjs/app/page.jsx#L1) | - |
| 59 | `NEXT-RUNTIME-002` | [dev-packages/size-limit-gh-action/fixtures/nextjs/app/layout.jsx:1](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/size-limit-gh-action/fixtures/nextjs/app/layout.jsx#L1) | Unresolved configuration field cacheComponents |
| 60 | `NEXT-RUNTIME-002` | [dev-packages/size-limit-gh-action/fixtures/nextjs/app/page.jsx:1](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/size-limit-gh-action/fixtures/nextjs/app/page.jsx#L1) | Unresolved configuration field cacheComponents |
| 61 | `NEXT-SCRIPT-001` | [dev-packages/size-limit-gh-action/fixtures/nextjs/app/page.jsx:1](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/size-limit-gh-action/fixtures/nextjs/app/page.jsx#L1) | - |
| 62 | `NEXT-TARGET-001` | [dev-packages/size-limit-gh-action/fixtures/nextjs/next.config.js:1](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/size-limit-gh-action/fixtures/nextjs/next.config.js#L1) | Unresolved configuration field target |
| 63 | `NEXT-WORKSPACE-001` | [dev-packages/size-limit-gh-action/fixtures/nextjs/next.config.js:1](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/size-limit-gh-action/fixtures/nextjs/next.config.js#L1) | Unresolved configuration field transpilePackages |
| 64 | `PG-011` | [dev-packages/node-integration-tests/suites/tracing/postgres/scenario-connect-then.mjs:10](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/postgres/scenario-connect-then.mjs#L10) | Cannot verify pg#Client sslnegotiation |
| 65 | `PG-011` | [dev-packages/node-integration-tests/suites/tracing/postgres/scenario-connect-then.mjs:25](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/postgres/scenario-connect-then.mjs#L25) | Cannot verify pg#Client sslnegotiation |
| 66 | `PG-011` | [dev-packages/node-integration-tests/suites/tracing/postgres/scenario-no-parent.mjs:6](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/postgres/scenario-no-parent.mjs#L6) | Cannot verify pg#Client sslnegotiation |
| 67 | `PG-011` | [dev-packages/node-integration-tests/suites/tracing/postgres/scenario-no-parent.mjs:11](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/postgres/scenario-no-parent.mjs#L11) | Cannot verify pg#Client sslnegotiation |
| 68 | `PG-011` | [dev-packages/node-integration-tests/suites/tracing/postgres/scenario.mjs:7](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/postgres/scenario.mjs#L7) | Cannot verify pg#Client sslnegotiation |
| 69 | `PG-011` | [dev-packages/node-integration-tests/suites/tracing/postgres/scenario.mjs:12](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/postgres/scenario.mjs#L12) | Cannot verify pg#Client sslnegotiation |
| 70 | `PG-014` | [dev-packages/node-integration-tests/suites/tracing/postgres/scenario-connect-then.mjs:10](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/postgres/scenario-connect-then.mjs#L10) | Cannot verify pg#Client ssl |
| 71 | `PG-014` | [dev-packages/node-integration-tests/suites/tracing/postgres/scenario-connect-then.mjs:25](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/postgres/scenario-connect-then.mjs#L25) | Cannot verify pg#Client ssl |
| 72 | `PG-014` | [dev-packages/node-integration-tests/suites/tracing/postgres/scenario-no-parent.mjs:6](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/postgres/scenario-no-parent.mjs#L6) | Cannot verify pg#Client ssl |
| 73 | `PG-014` | [dev-packages/node-integration-tests/suites/tracing/postgres/scenario-no-parent.mjs:11](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/postgres/scenario-no-parent.mjs#L11) | Cannot verify pg#Client ssl |
| 74 | `PG-014` | [dev-packages/node-integration-tests/suites/tracing/postgres/scenario.mjs:7](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/postgres/scenario.mjs#L7) | Cannot verify pg#Client ssl |
| 75 | `PG-014` | [dev-packages/node-integration-tests/suites/tracing/postgres/scenario.mjs:12](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/dev-packages/node-integration-tests/suites/tracing/postgres/scenario.mjs#L12) | Cannot verify pg#Client ssl |
| 76 | `VITE-001` | [packages/react-router/test/vite/sourceMaps.test.ts:56](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/packages/react-router/test/vite/sourceMaps.test.ts#L56) | Unresolved argument of vite#mergeConfig |
| 77 | `VITE-001` | [packages/solidstart/test/vite/sentrySolidStart.test.ts:170](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/packages/solidstart/test/vite/sentrySolidStart.test.ts#L170) | Unresolved argument of vite#mergeConfig |
| 78 | `VITE-001` | [packages/solidstart/test/vite/sentrySolidStart.test.ts:235](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/packages/solidstart/test/vite/sentrySolidStart.test.ts#L235) | Unresolved argument of vite#mergeConfig |
| 79 | `VITE-001` | [packages/tanstackstart-react/test/vite/sourceMapScenarios.test.ts:89](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/packages/tanstackstart-react/test/vite/sourceMapScenarios.test.ts#L89) | Unresolved argument of vite#mergeConfig |
| 80 | `VITE-001` | [packages/tanstackstart-react/test/vite/sourceMapScenarios.test.ts:103](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/packages/tanstackstart-react/test/vite/sourceMapScenarios.test.ts#L103) | A condition decides whether vite#mergeConfig runs |
| 81 | `VITE-001` | [packages/tanstackstart-react/test/vite/sourceMaps.test.ts:104](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/packages/tanstackstart-react/test/vite/sourceMaps.test.ts#L104) | Unresolved argument of vite#mergeConfig |
| 82 | `VITE-002` | [packages/react-router/test/vite/sourceMaps.test.ts:56](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/packages/react-router/test/vite/sourceMaps.test.ts#L56) | Unresolved argument of vite#mergeConfig |
| 83 | `VITE-002` | [packages/solidstart/test/vite/sentrySolidStart.test.ts:170](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/packages/solidstart/test/vite/sentrySolidStart.test.ts#L170) | Unresolved argument of vite#mergeConfig |
| 84 | `VITE-002` | [packages/solidstart/test/vite/sentrySolidStart.test.ts:235](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/packages/solidstart/test/vite/sentrySolidStart.test.ts#L235) | Unresolved argument of vite#mergeConfig |
| 85 | `VITE-002` | [packages/tanstackstart-react/test/vite/sourceMapScenarios.test.ts:103](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/packages/tanstackstart-react/test/vite/sourceMapScenarios.test.ts#L103) | A condition decides whether vite#mergeConfig runs |
| 86 | `VITE-002` | [packages/tanstackstart-react/test/vite/sourceMapScenarios.test.ts:109](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/packages/tanstackstart-react/test/vite/sourceMapScenarios.test.ts#L109) | Unresolved argument of vite#mergeConfig |
| 87 | `VITE-002` | [packages/tanstackstart-react/test/vite/sourceMaps.test.ts:104](https://github.com/getsentry/sentry-javascript/blob/1d22b6e37eb7d705d766438ad0a656762f1211dc/packages/tanstackstart-react/test/vite/sourceMaps.test.ts#L104) | Unresolved argument of vite#mergeConfig |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.29, 16.5.1 | 0 | 0 | 19 | 1,024 |
| `express` | 4.22.3 | 0 | 0 | 0 | 589 |
| `@testing-library/react` | 15.0.5 | 0 | 0 | 0 | 368 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 271 |
| `@anthropic-ai/sdk` | 0.133.0, 1.3.0 | 14 | 130 | 2 | 4 |
| `ai` | 4.3.16, 7.1.16 | 0 | 3 | 0 | 144 |
| `zod` | 4.6.7 | 0 | 130 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 78 | 12 | 12 |
| `openai` | 5.18.1 | 0 | 0 | 0 | 96 |
| `fastify` | 5.12.7 | 0 | 19 | 32 | 26 |
| `cors` | 2.8.6 | 0 | 1 | 0 | 74 |
| `mongoose` | 6.13.13 | 0 | 0 | 0 | 71 |
| `pino` | 10.4.0 | 0 | 24 | 0 | 28 |
| `bullmq` | 5.81.5 | 0 | 0 | 0 | 42 |
| `react` | 18.3.1, 19.1.0 | 0 | 0 | 0 | 36 |
| `@apollo/server` | 5.5.0 | 0 | 0 | 0 | 35 |
| `mysql2` | 3.27.0 | 0 | 23 | 10 | 0 |
| `vue` | 3.5.44 | 0 | 33 | 0 | 0 |
| `@prisma/client` | 6.15.0 | 0 | 0 | 0 | 31 |
| `vite` | 8.4.4 | 0 | 16 | 12 | 0 |
| `graphql` | 16.12.0 | 0 | 0 | 0 | 23 |
| `ioredis` | 5.10.1 | 0 | 0 | 0 | 18 |
| `@supabase/supabase-js` | 2.109.0 | 0 | 7 | 0 | 0 |
| `@testing-library/user-event` | 14.6.8 | 0 | 7 | 0 | 0 |
| `@nestjs/core` | 10.4.22 | 0 | 0 | 0 | 5 |
| `axios` | 1.21.0 | 0 | 3 | 0 | 1 |
| `hono` | 4.13.26 | 0 | 0 | 0 | 4 |
| `rxjs` | 7.8.2 | 1 | 3 | 0 | 0 |
| `svelte` | 3.59.2, 4.2.8 | 0 | 0 | 0 | 4 |
| `@aws-sdk/client-s3` | 3.1161.0 | 0 | 2 | 0 | 1 |
| `@sveltejs/kit` | 2.70.4 | 0 | 0 | 0 | 3 |
| `valibot` | 1.5.0 | 0 | 3 | 0 | 0 |
| `react-router` | 7.18.7 | 0 | 0 | 0 | 2 |
| `astro` | 4.16.19 | 0 | 0 | 0 | 1 |
| `nuxt` | 4.6.4 | 0 | 1 | 0 | 0 |
| `elysia` | 1.4.29 | 0 | 0 | 0 | 0 |
| `react-dom` | 18.3.1, 19.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **15** | **483** | **87** | **2,913** |

<details>
<summary>Results by rule (194 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 1 | 0 | 1 |
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 1 | 0 | 49 |
| [`AI-SDK-007`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/agent/agent.ts#L206-L218) | 0 | 0 | 0 | 1 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 0 | 0 | 20 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 1 | 0 | 73 |
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 22 | 0 | 2 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 22 | 0 | 2 |
| [`ANTHROPIC-003`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7902-L7908) | 0 | 24 | 1 | 0 |
| [`ANTHROPIC-004`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7811-L7827) | 12 | 13 | 0 | 0 |
| [`ANTHROPIC-005`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7830-L7900) | 0 | 24 | 1 | 0 |
| [`ANTHROPIC-006`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L385-L397) | 0 | 25 | 0 | 0 |
| [`ANTHROPIC-007`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L2405-L2414) | 2 | 0 | 0 | 0 |
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`APOLLO-004`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L227-L236) | 0 | 0 | 0 | 2 |
| [`APOLLO-008`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L728-L742) | 0 | 0 | 0 | 2 |
| [`APOLLO-009`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 0 | 0 | 2 |
| [`APOLLO-010`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 0 | 0 | 2 |
| [`APOLLO-011`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L706-L726) | 0 | 0 | 0 | 2 |
| [`APOLLO-012`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 2 |
| [`APOLLO-013`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 2 |
| [`APOLLO-014`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 2 |
| [`APOLLO-015`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 2 |
| [`APOLLO-016`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 2 |
| [`APOLLO-017`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 2 |
| [`APOLLO-018`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 2 |
| [`APOLLO-019`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 2 |
| [`APOLLO-020`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 2 |
| [`APOLLO-021`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L319-L321) | 0 | 0 | 0 | 2 |
| [`APOLLO-022`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L346-L352) | 0 | 0 | 0 | 2 |
| [`APOLLO-023`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L432-L449) | 0 | 0 | 0 | 2 |
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 0 | 0 | 1 |
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 0 | 0 | 1 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 4 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 4 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 0 | 5 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 5 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 0 | 5 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 0 | 5 |
| [`BULLMQ-012`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L137-L141) | 0 | 0 | 0 | 1 |
| [`BULLMQ-013`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L143-L147) | 0 | 0 | 0 | 1 |
| [`BULLMQ-014`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L149-L153) | 0 | 0 | 0 | 1 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 5 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 5 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 37 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 37 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 2 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 169 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 39 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 24 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 97 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 258 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 4 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 4 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 5 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 13 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 2 | 11 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 13 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 2 | 11 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 2 | 10 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-023`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L232-L248) | 0 | 0 | 0 | 11 |
| [`GRAPHQL-028`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L164-L167) | 0 | 0 | 0 | 11 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 4 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 2 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 5 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 2 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 2 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 2 |
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 0 | 0 | 1 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 7 |
| [`MONGOOSE-006`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2135-L2139) | 0 | 0 | 0 | 1 |
| [`MONGOOSE-007`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330) | 0 | 0 | 0 | 27 |
| [`MONGOOSE-008`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4981-L4983) | 0 | 0 | 0 | 28 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 7 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 0 | 5 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 5 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 9 | 0 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 13 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 0 | 4 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 510 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 1 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 510 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 2 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 1 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 2 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 2 | 0 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 2 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 0 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 0 | 0 | 2 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 20 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 21 |
| [`OPENAI-004`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/azure.ts#L115-L118) | 0 | 0 | 0 | 1 |
| [`OPENAI-005`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/azure.ts#L139-L140) | 0 | 0 | 0 | 1 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 51 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 10 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 3 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 10 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 10 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 0 | 10 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 10 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 10 | 0 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 2 | 6 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 6 | 2 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 7 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 6 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 10 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 7 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 7 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 7 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 7 |
| [`PINO-008`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88) | 0 | 3 | 0 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 7 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 7 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 7 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 0 | 1 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 0 | 0 | 2 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 4 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 4 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 4 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 4 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 4 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 4 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 4 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 0 | 0 | 14 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 0 | 0 | 3 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 4 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 2 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 6 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 6 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 0 | 0 | 2 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 3 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 2 | 0 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 2 | 0 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 2 | 0 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 0 | 0 | 2 |
| [`SVELTE-004`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/index-client.js#L196-L233) | 0 | 0 | 0 | 2 |
| [`SVELTEKIT-001`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/package.json#L197-L199) | 0 | 0 | 0 | 1 |
| [`SVELTEKIT-004`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/stores.js#L1-L20) | 0 | 0 | 0 | 2 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 118 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 0 | 0 | 2 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 0 | 118 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 0 | 0 | 12 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 118 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 2 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 1 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 1 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 1 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 1 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 1 | 0 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 3 | 0 | 0 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 1 | 6 | 0 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 1 | 6 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 14 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 107 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 118 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 16 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 26 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 4 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 12 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 12 | 0 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 8 | 0 | 0 |
| [`VUE-011`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiAsyncComponent.ts#L47-L65) | 0 | 1 | 0 | 0 |
| [`ZOD-016`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 57 | 0 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-030`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 66 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.133.0 (rules cover 1.x), `@apollo/server` 5.5.0 (rules cover 6.x), `@nestjs/core` 10.4.22 (rules cover 12.x), `@prisma/client` 6.15.0 (rules cover 7.x), `@sveltejs/kit` 2.70.4 (rules cover 3.x), `@testing-library/react` 15.0.5 (rules cover 16.x), `ai` 4.3.16 (rules cover 7.x), `astro` 4.16.19 (rules cover 7.x), `bullmq` 5.81.5 (rules cover 6.x), `express` 4.22.3 (rules cover 5.x), `graphql` 16.12.0 (rules cover 17.x), `hono` 4.13.26 (rules cover 5.x), `ioredis` 5.10.1 (rules cover 6.x), `mongoose` 6.13.13 (rules cover 9.x), `openai` 5.18.1 (rules cover 7.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `react-router` 7.18.7 (rules cover 8.x), `svelte` 3.59.2, 4.2.8 (rules cover 5.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `elysia`, `react-dom` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@anthropic-ai/sdk`, `@apollo/server`, `@nestjs/bullmq`, `@nestjs/cli`, `@nestjs/core`, `@nestjs/event-emitter`, `@nestjs/graphql`, `@nestjs/microservices`, `@nestjs/platform-fastify`, `@nestjs/schedule`, `@nestjs/websockets`, `@sentry/node`, `@supabase/supabase-js`, `@sveltejs/kit`, `@tanstack/react-router`, `@trpc/server`, `@vitejs/plugin-react`, `ai`, `astro`, `axios`, `bullmq`, `elysia`, `express`, `fastify`, `graphql`, `hono`, `ioredis`, `mongoose`, `next`, `nuxt`, `openai`, `pg`, `react`, `react-dom`, `react-router`, `redis`, `rxjs`, `svelte`, `tailwindcss`, `valibot`, `vite`, `vitest`, `vue`, `zod`, so their rules did not run.
- **Not checked:** `packages/bundler-plugins/test/core/fixtures/nested-error-package/deeply/nested` (package.json is not valid JSON).
- **No rule pack.** 421 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@actions/artifact`, `@actions/core`, `@actions/exec`, `@actions/github`, `@ai-sdk/openai`, `@angular-devkit/build-angular`, `@angular/animations`, `@angular/build`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/router`, `@apm-js-collab/code-transformer`, `@apm-js-collab/code-transformer-bundler-plugins`, `@apm-js-collab/tracing-hooks`, `@astrojs/check`, `@astrojs/cloudflare`, `@astrojs/internal-helpers`, `@astrojs/node`, `@aws-sdk/client-bedrock-runtime`, `@aws-sdk/client-dynamodb`, `@aws-sdk/client-kinesis`, `@aws-sdk/client-lambda`, `@aws-sdk/client-secrets-manager`, `@aws-sdk/client-sfn`, `@aws-sdk/client-sns`, `@aws-sdk/client-sqs`, `@babel/core`, `@babel/eslint-parser`, `@babel/parser`, `@babel/plugin-proposal-decorators`, `@babel/plugin-transform-runtime`, `@babel/plugin-transform-typescript`, `@babel/preset-env`, `@babel/preset-react`, `@babel/preset-typescript`, `@babel/runtime`, `@cfworker/json-schema`, `@clickhouse/client`, `@clickhouse/client-web`, `@cloudflare/ai-chat`, `@cloudflare/config`, `@cloudflare/think`, `@cloudflare/vite-plugin`, `@cloudflare/workers-types`, `@cloudflare/workers-types-v5`, `@earendil-works/chord`, `@earendil-works/pi-ai`, `@earendil-works/pi-durable`, `@edge-runtime/types`, `@effect/platform`, `@effect/platform-node`, `@effect/vitest`, `@elysiajs/node`, `@ember/app-tsconfig`, `@ember/library-tsconfig`, `@ember/optional-features`, `@ember/string`, `@ember/test-helpers`, `@embroider/addon-dev`, `@embroider/addon-shim`, `@embroider/compat`, `@embroider/config-meta-loader`, `@embroider/core`, `@embroider/legacy-inspector-support`, `@embroider/macros`, `@embroider/router`, `@embroider/vite`, `@embroider/webpack`, `@firebase/app`, `@flue/cli`, `@flue/runtime`, `@flue/vite`, `@glimmer/component`, `@glimmer/tracking`, `@glint/ember-tsc`, `@glint/template`, `@glint/tsserver-plugin`, `@google-cloud/bigquery`, `@google-cloud/common`, `@google/genai`, `@graphql-codegen/cli`, `@growthbook/growthbook`, `@hapi/boom`, `@hapi/hapi`, `@hono/node-server`, `@koa/bodyparser`, `@koa/router`, `@langchain/anthropic`, `@langchain/core`, `@langchain/langgraph`, `@langchain/openai`, `@langchain/typesafe`, `@mastra/core`, `@mastra/deployer`, `@mastra/libsql`, `@mastra/memory`, `@mastra/observability`, `@mistralai/mistralai`, `@modelcontextprotocol/client`, `@modelcontextprotocol/node`, `@modelcontextprotocol/sdk`, `@modelcontextprotocol/server`, `@module-federation/vite`, `@neondatabase/serverless`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-node`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@nuxt/kit`, `@nuxt/nitro-server`, `@nuxt/schema`, `@opennextjs/cloudflare`, `@openrouter/ai-sdk-provider`, `@openrouter/sdk`, `@opentelemetry/api`, `@opentelemetry/context-async-hooks`, `@opentelemetry/core`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-http`, `@opentelemetry/resources`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace`, `@orpc/client`, `@orpc/server`, `@pinia/nuxt`, `@playwright/test`, `@prisma/adapter-d1`, `@prisma/adapter-pg`, `@prisma/orm-family-sql`, `@prisma/orm-framework`, `@prisma/orm-postgres`, `@prisma/orm-target-postgres`, `@prisma/orm-toolchain`, `@react-router/dev`, `@react-router/fs-routes`, `@react-router/node`, `@react-router/serve`, `@remix-run/cloudflare-pages`, `@remix-run/css-bundle`, `@remix-run/dev`, `@remix-run/express`, `@remix-run/node`, `@remix-run/react`, `@remix-run/route-pattern`, `@remix-run/router`, `@remix-run/serve`, `@remix-run/server-runtime`, `@rollup/plugin-babel`, `@rollup/plugin-commonjs`, `@rollup/plugin-node-resolve`, `@sentry/conventions`, `@sentry/node-cpu-profiler`, `@sentry/node-native-stacktrace`, `@sentry/rrweb`, `@sentry/rrweb-snapshot`, `@sentry/rrweb-types`, `@shopify/cli`, `@shopify/hydrogen`, `@shopify/hydrogen-codegen`, `@shopify/mini-oxygen`, `@shopify/oxygen-workers-types`, `@shopify/remix-oxygen`, `@smithy/core`, `@smithy/node-http-handler`, `@solidjs/meta`, `@solidjs/router`, `@solidjs/router-2`, `@solidjs/start`, `@solidjs/testing-library`, `@solidjs/vite-plugin`, `@solidjs/web`, `@spotlightjs/astro`, `@spotlightjs/spotlight`, `@supabase/auth-helpers-react`, `@supabase/auth-ui-react`, `@sveltejs/adapter-auto`, `@sveltejs/adapter-cloudflare`, `@sveltejs/adapter-node`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@tanstack/ai`, `@tanstack/react-start`, `@tanstack/solid-router`, `@tanstack/vue-router`, `@testing-library/dom`, `@testing-library/jest-dom`, `@testing-library/react-hooks`, `@testing-library/svelte`, `@total-typescript/ts-reset`, `@trpc/client`, `@tsconfig/ember`, `@tsconfig/node18`, `@tsconfig/node20`, `@tsconfig/svelte`, `@types/aws-lambda`, `@types/babel__core`, `@types/compression`, `@types/ember`, `@types/ember-resolver`, `@types/ember__application`, `@types/ember__array`, `@types/ember__component`, `@types/ember__controller`, `@types/ember__debug`, `@types/ember__destroyable`, `@types/ember__engine`, `@types/ember__error`, `@types/ember__object`, `@types/ember__polyfills`, `@types/ember__routing`, `@types/ember__runloop`, `@types/ember__service`, `@types/ember__string`, `@types/ember__template`, `@types/ember__utils`, `@types/eslint`, `@types/express`, `@types/history`, `@types/history-4`, `@types/jsdom`, `@types/morgan`, `@types/mysql`, `@types/node`, `@types/node-schedule`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/react-router-4`, `@types/react-router-5`, `@types/react-router-dom`, `@types/rsvp`, `@types/semver`, `@types/ws`, `@typesafe-ai/sdk`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vercel/nft`, `@vercel/queue`, `@vinext/cloudflare`, `@vitejs/plugin-react-swc`, `@vitejs/plugin-rsc`, `@vitejs/plugin-vue`, `@vitejs/plugin-vue-jsx`, `@vitest/coverage-v8`, `@vue/tsconfig`, `acorn`, `agents`, `ai-v6`, `amqplib`, `autoprefixer`, `aws-cdk-lib`, `babel-loader`, `babel-plugin-ember-template-compilation`, `body-parser`, `broccoli-asset-rev`, `bun-types`, `bytes-iec`, `cf`, `cjs-module-lexer`, `compression`, `concurrently`, `consola`, `constructs`, `cron`, `cross-env`, `dataloader`, `db0`, `decorator-transforms`, `deepmerge`, `effect`, `ember-auto-import`, `ember-cli`, `ember-cli-app-version`, `ember-cli-babel`, `ember-cli-clean-css`, `ember-cli-dependency-checker`, `ember-cli-htmlbars`, `ember-cli-inject-live-reload`, `ember-cli-sri`, `ember-cli-terser`, `ember-cli-typescript`, `ember-fetch`, `ember-load-initializers`, `ember-modifier`, `ember-page-title`, `ember-resolver`, `ember-source`, `ember-strict-application-resolver`, `esbuild`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-deprecation`, `eslint-plugin-import`, `eslint-plugin-jsdoc`, `eslint-plugin-simple-import-sort`, `esm-app-dependency`, `esm-app-missing-dependency`, `eve`, `fake-indexeddb`, `fflate`, `firebase`, `firebase-admin`, `firebase-functions`, `firebase-tools`, `generic-pool`, `glob`, `graphql-tag`, `groq-sdk`, `h3`, `history`, `history-4`, `html-webpack-plugin`, `http-server`, `ioredis-5`, `ioredis-6`, `isbot`, `jsdom`, `jsdom-worker`, `kafkajs`, `knex`, `koa`, `left-pad`, `loader.js`, `lru-memoizer`, `magic-string`, `markdown-table`, `mastra`, `meriyah`, `mongodb`, `mongodb-memory-server-global`, `morgan`, `mysql`, `next-intl`, `ng-packagr`, `nitro`, `nitropack`, `nock`, `node-cron`, `node-schedule`, `nuxt-security`, `nx`, `ofetch`, `oxc-parser`, `oxfmt`, `oxlint`, `pinia`, `pino-next`, `postcss`, `postgres`, `preact`, `prisma`, `proxy`, `react-router-3`, `react-router-4`, `react-router-5`, `react-router-6`, `react-router-dom`, `react-scripts`, `react-server-dom-webpack`, `redis-4`, `redis-5`, `redis-5-tracing`, `redux`, `reflect-metadata`, `remix`, `rimraf`, `rolldown`, `rollup`, `rollup-plugin-license`, `semver`, `serve`, `socket.io-client`, `solid-js`, `solid-js-2`, `sorcery`, `srvx`, `supabase`, `supports-color`, `svelte-check`, `tedious`, `terser-webpack-plugin`, `testem`, `together-ai`, `tracked-built-ins`, `ts-loader`, `ts-node`, `tslib`, `tsrs`, `tsx`, `typebox`, `typescript`, `unstorage`, `vinext`, `vinxi`, `vite-plugin-solid`, `vite-plugin-sri3`, `vite-tsconfig-paths`, `vue-router`, `vue-tsc`, `web-vitals`, `webpack`, `webpack-cli`, `webpack-subresource-integrity`, `winston`, `winston-transport`, `workers-ai-provider`, `wrangler`, `ws`, `yaml`, `yargs`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/getsentry/sentry-javascript.git
cd sentry-javascript
git checkout 1d22b6e37eb7d705d766438ad0a656762f1211dc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

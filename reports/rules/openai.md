# Rules for openai

This page shows the evidence for each of the 13 rules for `openai`. The rules were reviewed for release 7.79.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 9 |
| Catches known mistakes, no decision in real code | 4 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`OPENAI-001`](#openai-001) | Warning | Catches known mistakes, decides in real code | 39 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`OPENAI-002`](#openai-002) | Error | Catches known mistakes, decides in real code | 187 | 53 | 0 | 0 | 0 | 12 of 12 |
| [`OPENAI-003`](#openai-003) | Warning | Catches known mistakes, decides in real code | 193 | 60 | 0 | 0 | 0 | 9 of 9 |
| [`OPENAI-004`](#openai-004) | Error | Catches known mistakes, decides in real code | 6 | 7 | 0 | 0 | 0 | 9 of 9 |
| [`OPENAI-005`](#openai-005) | Error | Catches known mistakes, decides in real code | 6 | 7 | 0 | 0 | 0 | 9 of 9 |
| [`OPENAI-006`](#openai-006) | Error | Catches known mistakes, decides in real code | 15 | 135 | 0 | 0 | 0 | 228 of 228 |
| [`OPENAI-007`](#openai-007) | Warning | Catches known mistakes, decides in real code | 2 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`OPENAI-008`](#openai-008) | Error | Catches known mistakes, no decision in real code | 0 | 10 | 0 | 0 | 0 | 3 of 3 |
| [`OPENAI-009`](#openai-009) | Error | Catches known mistakes, decides in real code | 1 | 9 | 0 | 0 | 0 | 9 of 9 |
| [`OPENAI-010`](#openai-010) | Error | Catches known mistakes, no decision in real code | 0 | 2 | 0 | 0 | 0 | 327 of 327 |
| [`OPENAI-011`](#openai-011) | Error | Catches known mistakes, decides in real code | 5 | 11 | 0 | 0 | 0 | 330 of 330 |
| [`OPENAI-012`](#openai-012) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`OPENAI-013`](#openai-013) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |

## OPENAI-001

openai 7.x declares engines.node >=22.0.0; the consumer package.json engines.node range must overlap a Node.js version the SDK supports. ([source](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 39 checks passed and 0 stayed open. The rule reached a decision in 33 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([saeeddehghan450/extractor](https://github.com/saeeddehghan450/extractor/tree/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c) with release 7.42.0: 1 of 1, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.4.0: 1 of 1, [hhtower/price-comparison](https://github.com/hhtower/price-comparison/tree/ebac80b9ba70d162e94b91304d281dbe96bf60e5) with release 7.70.0: 1 of 1).

## OPENAI-002

new OpenAI() cannot be given both `apiKey` and `workloadIdentity`; the constructor throws OpenAIError: The `apiKey` and `workloadIdentity` options are mutually exclusive. ([source](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 187 checks passed and 53 stayed open. The rule reached a decision in 50 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([saeeddehghan450/extractor](https://github.com/saeeddehghan450/extractor/tree/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c) with release 7.42.0: 4 of 4, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.4.0: 4 of 4, [hhtower/price-comparison](https://github.com/hhtower/price-comparison/tree/ebac80b9ba70d162e94b91304d281dbe96bf60e5) with release 7.70.0: 4 of 4).

## OPENAI-003

The `httpAgent` client option was removed in openai v5 and is no longer read from ClientOptions, so passing it is silently ignored; transport settings belong in `fetchOptions`. ([source](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 193 checks passed and 60 stayed open. The rule reached a decision in 50 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([saeeddehghan450/extractor](https://github.com/saeeddehghan450/extractor/tree/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c) with release 7.42.0: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.4.0: 3 of 3, [hhtower/price-comparison](https://github.com/hhtower/price-comparison/tree/ebac80b9ba70d162e94b91304d281dbe96bf60e5) with release 7.70.0: 3 of 3).

## OPENAI-004

new AzureOpenAI() cannot be given both `apiKey` and `azureADTokenProvider`; the constructor throws OpenAIError: The `apiKey` and `azureADTokenProvider` arguments are mutually exclusive; only one can be passed at a time. ([source](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/azure.ts#L115-L118))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 6 checks passed and 7 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 9 of 9 caught ([saeeddehghan450/extractor](https://github.com/saeeddehghan450/extractor/tree/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c) with release 7.42.0: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.4.0: 3 of 3, [hhtower/price-comparison](https://github.com/hhtower/price-comparison/tree/ebac80b9ba70d162e94b91304d281dbe96bf60e5) with release 7.70.0: 3 of 3).

## OPENAI-005

new AzureOpenAI() cannot be given both `baseURL` and `endpoint`; the constructor throws OpenAIError: baseURL and endpoint are mutually exclusive. ([source](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/azure.ts#L139-L140))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 6 checks passed and 7 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 9 of 9 caught ([saeeddehghan450/extractor](https://github.com/saeeddehghan450/extractor/tree/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c) with release 7.42.0: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.4.0: 3 of 3, [hhtower/price-comparison](https://github.com/hhtower/price-comparison/tree/ebac80b9ba70d162e94b91304d281dbe96bf60e5) with release 7.70.0: 3 of 3).

## OPENAI-006

A per-request `timeout` in the request options argument must be a non-negative integer; a fraction throws OpenAIError: timeout must be an integer and a negative number throws OpenAIError: timeout must be a positive integer. ([source](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 15 checks passed and 135 stayed open. The rule reached a decision in 6 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 228 of 228 caught ([saeeddehghan450/extractor](https://github.com/saeeddehghan450/extractor/tree/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c) with release 7.42.0: 76 of 76, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.4.0: 76 of 76, [hhtower/price-comparison](https://github.com/hhtower/price-comparison/tree/ebac80b9ba70d162e94b91304d281dbe96bf60e5) with release 7.70.0: 76 of 76).

## OPENAI-007

client.webhooks.unwrap() and client.webhooks.verifySignature() are async; without await, later code runs before the signature is checked, the event is still a Promise, and a bad signature becomes an unhandled rejection that try/catch does not see. ([source](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/resources/webhooks/webhooks.ts#L198-L245))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 0 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 12 of 12 caught ([saeeddehghan450/extractor](https://github.com/saeeddehghan450/extractor/tree/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c) with release 7.42.0: 4 of 4, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.4.0: 4 of 4, [hhtower/price-comparison](https://github.com/hhtower/price-comparison/tree/ebac80b9ba70d162e94b91304d281dbe96bf60e5) with release 7.70.0: 4 of 4).

## OPENAI-008

Multipart form fields reject a literal null: client.files.create({ file: null }) throws TypeError: Received null for "file"; to pass null in FormData, you must use the string 'null'. ([source](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/uploads.ts#L676-L681))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 10 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([saeeddehghan450/extractor](https://github.com/saeeddehghan450/extractor/tree/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c) with release 7.42.0: 1 of 1, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.4.0: 1 of 1, [hhtower/price-comparison](https://github.com/hhtower/price-comparison/tree/ebac80b9ba70d162e94b91304d281dbe96bf60e5) with release 7.70.0: 1 of 1).

## OPENAI-009

toStreamingFile() requires a non-empty file name string; an empty or non-string name throws TypeError: toStreamingFile requires a non-empty file name. ([source](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/uploads.ts#L63-L70))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 9 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 9 of 9 caught ([saeeddehghan450/extractor](https://github.com/saeeddehghan450/extractor/tree/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c) with release 7.42.0: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.4.0: 3 of 3, [hhtower/price-comparison](https://github.com/hhtower/price-comparison/tree/ebac80b9ba70d162e94b91304d281dbe96bf60e5) with release 7.70.0: 3 of 3).

## OPENAI-010

Query parameters and request options must be separate arguments: passing request options such as `headers` together with a declared query field such as `limit` or `after` in one object throws TypeError: Query parameters and request options must be passed as separate arguments. ([source](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/query-request-options.ts#L49-L72))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 2 stayed open. The rule reached no decision.
- **Known mistakes:** 327 of 327 caught ([saeeddehghan450/extractor](https://github.com/saeeddehghan450/extractor/tree/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c) with release 7.42.0: 109 of 109, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.4.0: 109 of 109, [hhtower/price-comparison](https://github.com/hhtower/price-comparison/tree/ebac80b9ba70d162e94b91304d281dbe96bf60e5) with release 7.70.0: 109 of 109).

## OPENAI-011

Methods that take an id first need the query fields and the request options as separate arguments: combining `headers` with `include`, `starting_after`, `stream`, `after` or `limit` in one object throws TypeError: Query parameters and request options must be passed as separate arguments. ([source](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/query-request-options.ts#L49-L72))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5 checks passed and 11 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 330 of 330 caught ([saeeddehghan450/extractor](https://github.com/saeeddehghan450/extractor/tree/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c) with release 7.42.0: 110 of 110, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.4.0: 110 of 110, [hhtower/price-comparison](https://github.com/hhtower/price-comparison/tree/ebac80b9ba70d162e94b91304d281dbe96bf60e5) with release 7.70.0: 110 of 110).

## OPENAI-012

The client.beta.chat namespace was removed, so client.beta.chat is undefined and client.beta.chat.completions.* throws TypeError: Cannot read properties of undefined (reading 'completions'); the methods now live on client.chat.completions. ([source](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L452-L476))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([saeeddehghan450/extractor](https://github.com/saeeddehghan450/extractor/tree/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c) with release 7.42.0: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.4.0: 3 of 3, [hhtower/price-comparison](https://github.com/hhtower/price-comparison/tree/ebac80b9ba70d162e94b91304d281dbe96bf60e5) with release 7.70.0: 3 of 3).

## OPENAI-013

client.chat.completions.runFunctions() was removed and throws TypeError: client.chat.completions.runFunctions is not a function; the function runner is runTools(). ([source](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L478-L481))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([saeeddehghan450/extractor](https://github.com/saeeddehghan450/extractor/tree/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c) with release 7.42.0: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.4.0: 3 of 3, [hhtower/price-comparison](https://github.com/hhtower/price-comparison/tree/ebac80b9ba70d162e94b91304d281dbe96bf60e5) with release 7.70.0: 3 of 3).

[All rules](../rules.md)

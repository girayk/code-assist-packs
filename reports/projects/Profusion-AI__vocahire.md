# Profusion-AI/vocahire

The scan reported no problems. 21 of the 90 checks stayed open.

| | |
|---|---|
| Project | [Profusion-AI/vocahire](https://github.com/Profusion-AI/vocahire), "vocahire coach project" |
| Commit | [`d6f47ef`](https://github.com/Profusion-AI/vocahire/tree/d6f47ef49745c2cf70953920d232ca5acfd3f9b5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 162 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 90 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 24 | The code follows the rule |
| Open | 21 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 45 | The rule does not concern this place or the installed version |
| **Total** | **90** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Profusion-AI__vocahire.csv](Profusion-AI__vocahire.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 12 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **21** | |

<details>
<summary>All 21 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [streaming-server/src/authUtils.js:190](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/streaming-server/src/authUtils.js#L190) | Unresolved condition argument of jsonwebtoken#default.sign |
| 2 | `JWT-003` | [streaming-server/src/authUtils.js:145](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/streaming-server/src/authUtils.js#L145) | Unresolved argument of jsonwebtoken#default.verify |
| 3 | `JWT-004` | [streaming-server/src/authUtils.js:145](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/streaming-server/src/authUtils.js#L145) | Unresolved argument of jsonwebtoken#default.verify |
| 4 | `JWT-006` | [streaming-server/src/authUtils.js:190](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/streaming-server/src/authUtils.js#L190) | Cannot verify jsonwebtoken#default.sign expiresInSeconds |
| 5 | `JWT-007` | [streaming-server/src/authUtils.js:190](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/streaming-server/src/authUtils.js#L190) | Cannot verify jsonwebtoken#default.sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 6 | `JWT-008` | [streaming-server/src/authUtils.js:190](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/streaming-server/src/authUtils.js#L190) | Cannot verify jsonwebtoken#default.sign algorithm |
| 7 | `JWT-011` | [streaming-server/src/authUtils.js:190](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/streaming-server/src/authUtils.js#L190) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 8 | `JWT-012` | [streaming-server/src/authUtils.js:190](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/streaming-server/src/authUtils.js#L190) | Cannot verify jsonwebtoken#default.sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 9 | `JWT-015` | [streaming-server/src/authUtils.js:190](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/streaming-server/src/authUtils.js#L190) | Cannot verify jsonwebtoken#default.sign header |
| 10 | `PG-002` | [server/index.js:342](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/server/index.js#L342) | A condition decides whether pg#Pool runs |
| 11 | `PG-002` | [server/index.js:454](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/server/index.js#L454) | A condition decides whether pg#Pool runs |
| 12 | `PG-005` | [server/index.js:342](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/server/index.js#L342) | A condition decides whether pg#Pool runs |
| 13 | `PG-005` | [server/index.js:454](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/server/index.js#L454) | A condition decides whether pg#Pool runs |
| 14 | `PG-006` | [server/index.js:342](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/server/index.js#L342) | A condition decides whether pg#Pool runs |
| 15 | `PG-006` | [server/index.js:454](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/server/index.js#L454) | A condition decides whether pg#Pool runs |
| 16 | `PG-008` | [server/index.js:342](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/server/index.js#L342) | A condition decides whether pg#Pool runs |
| 17 | `PG-008` | [server/index.js:454](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/server/index.js#L454) | A condition decides whether pg#Pool runs |
| 18 | `PG-010` | [server/index.js:342](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/server/index.js#L342) | A condition decides whether pg#Pool runs |
| 19 | `PG-010` | [server/index.js:454](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/server/index.js#L454) | A condition decides whether pg#Pool runs |
| 20 | `PG-019` | [server/index.js:342](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/server/index.js#L342) | A condition decides whether pg#Pool runs |
| 21 | `PG-019` | [server/index.js:454](https://github.com/Profusion-AI/vocahire/blob/d6f47ef49745c2cf70953920d232ca5acfd3f9b5/server/index.js#L454) | A condition decides whether pg#Pool runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.21.2, 5.1.0 | 0 | 11 | 0 | 18 |
| `pg` | 8.14.1 | 0 | 11 | 12 | 1 |
| `jsonwebtoken` | 9.0.2 | 0 | 2 | 9 | 5 |
| `helmet` | 6.2.0 | 0 | 0 | 0 | 14 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 4 |
| `openai` | 4.91.1 | 0 | 0 | 0 | 3 |
| **Total** | | **0** | **24** | **21** | **45** |

<details>
<summary>Results by rule (47 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 2 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 2 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 2 | 0 | 11 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 5 | 0 | 3 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 4 | 0 | 2 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 1 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 1 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 1 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 1 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 1 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 1 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 1 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 1 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 1 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 1 | 2 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 1 | 2 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 2 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 1 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 3 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 1 | 2 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 1 | 2 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.21.2 (rules cover 5.x), `helmet` 6.2.0 (rules cover 9.x), `openai` 4.91.1 (rules cover 7.x).
- **Compiled files.** 5 bundled or binary files were left out.
- **Not checked:** `ai-services/sentiment-service`, `ai-services/transcription-service`, `web`, `web/src/generated/prisma` (package.json is not valid JSON).
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@playwright/test`, `@sentry/nextjs`, `@types/bull`, `@types/cors`, `@types/express`, `@types/jest`, `@types/jsonwebtoken`, `@types/morgan`, `@types/node`, `@types/uuid`, `@types/ws`, `body-parser`, `bull`, `dotenv`, `express-rate-limit`, `express-validator`, `jest`, `morgan`, `node-fetch`, `nodemon`, `ts-jest`, `ts-node-dev`, `typescript`, `uuid`, `winston`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Profusion-AI/vocahire.git
cd vocahire
git checkout d6f47ef49745c2cf70953920d232ca5acfd3f9b5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# CitizensFoundation/policy-synth

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [CitizensFoundation/policy-synth](https://github.com/CitizensFoundation/policy-synth) |
| Commit | [`54a4db4`](https://github.com/CitizensFoundation/policy-synth/tree/54a4db4d035bee94aa81778eec718fd94840b371) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-24 |
| Source files | 914 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 266 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 81 | The code follows the rule |
| Open | 62 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 122 | The rule does not concern this place or the installed version |
| **Total** | **266** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CitizensFoundation__policy-synth.csv](CitizensFoundation__policy-synth.csv).

## Findings

### 1. Warning: `SEQUELIZE-006`, 1 place

| | |
|---|---|
| Rule | `SEQUELIZE-006` ([source](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1050-L1061)) |
| Severity | Warning |
| Library | `sequelize` 6.37.5 |
| Review | Confirmed by reading the code |

**Problem.** Sequelize.literal() wraps its argument in a value that is not escaped, so the string is emitted into the SQL text verbatim; interpolating runtime input into it is a SQL injection sink.

**Fix.** Pass a constant fragment to literal() and bind runtime values, for example where: { id } or Sequelize.where(Sequelize.col('id'), Op.eq, id).

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 38 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **62** | |

<details>
<summary>All 62 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ANTHROPIC-001` | [agents/src/aiModels/claudeChat.ts:380](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/aiModels/claudeChat.ts#L380) | A condition decides whether @anthropic-ai/sdk#default runs |
| 2 | `ANTHROPIC-002` | [agents/src/aiModels/claudeChat.ts:380](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/aiModels/claudeChat.ts#L380) | A condition decides whether @anthropic-ai/sdk#default runs |
| 3 | `AXIOS-007` | [agents/src/connectors/collaboration/yourPrioritiesConnector.ts:220](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/connectors/collaboration/yourPrioritiesConnector.ts#L220) | A condition decides whether axios#default.post runs |
| 4 | `AXIOS-010` | [agents/src/connectors/collaboration/yourPrioritiesConnector.ts:220](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/connectors/collaboration/yourPrioritiesConnector.ts#L220) | A condition decides whether axios#default.post runs |
| 5 | `AXIOS-013` | [agents/src/connectors/collaboration/yourPrioritiesConnector.ts:220](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/connectors/collaboration/yourPrioritiesConnector.ts#L220) | A condition decides whether axios#default.post runs |
| 6 | `IOREDIS-009` | [agents/src/aiModels/openAiResponsesCleanup.ts:969](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/aiModels/openAiResponsesCleanup.ts#L969) | A condition decides whether ioredis#default runs |
| 7 | `IOREDIS-009` | [agents/src/base/redisClient.ts:2](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/base/redisClient.ts#L2) | Cannot verify ioredis#default protocol |
| 8 | `IOREDIS-009` | [agents/src/base/simpleAgent.ts:17](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/base/simpleAgent.ts#L17) | Cannot verify ioredis#default protocol |
| 9 | `IOREDIS-010` | [agents/src/aiModels/openAiResponsesCleanup.ts:969](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/aiModels/openAiResponsesCleanup.ts#L969) | A condition decides whether ioredis#default runs |
| 10 | `IOREDIS-010` | [agents/src/base/redisClient.ts:2](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/base/redisClient.ts#L2) | Cannot verify ioredis#default sentinels |
| 11 | `IOREDIS-010` | [agents/src/base/simpleAgent.ts:17](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/base/simpleAgent.ts#L17) | Cannot verify ioredis#default sentinels |
| 12 | `IOREDIS-011` | [agents/src/aiModels/openAiResponsesCleanup.ts:969](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/aiModels/openAiResponsesCleanup.ts#L969) | A condition decides whether ioredis#default runs |
| 13 | `IOREDIS-016` | [agents/src/aiModels/openAiResponsesCleanup.ts:969](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/aiModels/openAiResponsesCleanup.ts#L969) | A condition decides whether ioredis#default runs |
| 14 | `IOREDIS-016` | [agents/src/base/redisClient.ts:2](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/base/redisClient.ts#L2) | Cannot verify ioredis#default retryStrategy |
| 15 | `IOREDIS-016` | [agents/src/base/simpleAgent.ts:17](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/base/simpleAgent.ts#L17) | Cannot verify ioredis#default retryStrategy |
| 16 | `IOREDIS-017` | [agents/src/aiModels/openAiResponsesCleanup.ts:969](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/aiModels/openAiResponsesCleanup.ts#L969) | A condition decides whether ioredis#default runs |
| 17 | `IOREDIS-017` | [agents/src/base/redisClient.ts:2](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/base/redisClient.ts#L2) | Cannot verify ioredis#default maxRetriesPerRequest |
| 18 | `IOREDIS-017` | [agents/src/base/simpleAgent.ts:17](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/base/simpleAgent.ts#L17) | Cannot verify ioredis#default maxRetriesPerRequest |
| 19 | `IOREDIS-019` | [agents/src/aiModels/openAiResponsesCleanup.ts:969](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/aiModels/openAiResponsesCleanup.ts#L969) | A condition decides whether ioredis#default runs |
| 20 | `IOREDIS-019` | [agents/src/base/redisClient.ts:2](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/base/redisClient.ts#L2) | Cannot verify ioredis#default himportFieldsets |
| 21 | `IOREDIS-019` | [agents/src/base/simpleAgent.ts:17](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/base/simpleAgent.ts#L17) | Cannot verify ioredis#default himportFieldsets |
| 22 | `JWT-002` | [projects/ecasEric/webApi/dist/src/services/authService.js:32](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/projects/ecasEric/webApi/dist/src/services/authService.js#L32) | Unresolved argument of jsonwebtoken#default.sign |
| 23 | `JWT-002` | [projects/ecasEric/webApi/src/services/authService.ts:44](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/projects/ecasEric/webApi/src/services/authService.ts#L44) | Unresolved argument of jsonwebtoken#default.sign |
| 24 | `JWT-003` | [projects/ecasEric/webApi/dist/src/middlewares/authMiddleware.js:10](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/projects/ecasEric/webApi/dist/src/middlewares/authMiddleware.js#L10) | Unresolved argument of jsonwebtoken#default.verify |
| 25 | `JWT-003` | [projects/ecasEric/webApi/src/middlewares/authMiddleware.ts:40](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/projects/ecasEric/webApi/src/middlewares/authMiddleware.ts#L40) | Unresolved argument of jsonwebtoken#default.verify |
| 26 | `JWT-004` | [projects/ecasEric/webApi/dist/src/middlewares/authMiddleware.js:10](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/projects/ecasEric/webApi/dist/src/middlewares/authMiddleware.js#L10) | Unresolved argument of jsonwebtoken#default.verify |
| 27 | `JWT-004` | [projects/ecasEric/webApi/src/middlewares/authMiddleware.ts:40](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/projects/ecasEric/webApi/src/middlewares/authMiddleware.ts#L40) | Unresolved argument of jsonwebtoken#default.verify |
| 28 | `OPENAI-002` | [agents/src/aiModels/openAiResponses.ts:410](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/aiModels/openAiResponses.ts#L410) | A condition decides whether openai#default runs |
| 29 | `OPENAI-002` | [agents/src/aiModels/openAiResponses.ts:458](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/aiModels/openAiResponses.ts#L458) | A condition decides whether openai#default runs |
| 30 | `OPENAI-002` | [agents/src/aiModels/openAiResponses.ts:493](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/aiModels/openAiResponses.ts#L493) | A condition decides whether openai#default runs |
| 31 | `OPENAI-002` | [agents/src/tools/generateDocumentation.ts:111](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/tools/generateDocumentation.ts#L111) | Unresolved argument of openai#OpenAI |
| 32 | `OPENAI-003` | [agents/src/aiModels/openAiResponses.ts:410](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/aiModels/openAiResponses.ts#L410) | A condition decides whether openai#default runs |
| 33 | `OPENAI-003` | [agents/src/aiModels/openAiResponses.ts:458](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/aiModels/openAiResponses.ts#L458) | A condition decides whether openai#default runs |
| 34 | `OPENAI-003` | [agents/src/aiModels/openAiResponses.ts:493](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/aiModels/openAiResponses.ts#L493) | A condition decides whether openai#default runs |
| 35 | `OPENAI-003` | [agents/src/tools/generateDocumentation.ts:111](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/tools/generateDocumentation.ts#L111) | Cannot verify openai#OpenAI httpAgent |
| 36 | `OPENAI-006` | [agents/src/aiModels/openAiChat.ts:377](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/aiModels/openAiChat.ts#L377) | Cannot verify openai#default timeout |
| 37 | `OPENAI-006` | [agents/src/aiModels/openAiResponses.ts:1766](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/aiModels/openAiResponses.ts#L1766) | Cannot verify openai#default timeout |
| 38 | `OPENAI-006` | [agents/src/aiModels/openAiResponses.ts:2040](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/aiModels/openAiResponses.ts#L2040) | Cannot verify openai#default timeout |
| 39 | `OPENAI-006` | [agents/src/aiModels/openAiResponses.ts:2121](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/aiModels/openAiResponses.ts#L2121) | Cannot verify openai#default timeout |
| 40 | `OPENAI-006` | [agents/src/aiModels/openAiResponses.ts:2232](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/aiModels/openAiResponses.ts#L2232) | Cannot verify openai#default timeout |
| 41 | `OPENAI-011` | [agents/src/aiModels/openAiResponses.ts:2168](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/aiModels/openAiResponses.ts#L2168) | Cannot verify openai#default include, include_obfuscation, starting_after, stream, betas, after, before, limit, order |
| 42 | `SEQUELIZE-005` | [agents/src/dbModels/sequelize.ts:48](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/dbModels/sequelize.ts#L48) | A condition decides whether sequelize#Sequelize runs |
| 43 | `SEQUELIZE-005` | [agents/src/dbModels/sequelize.ts:56](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/dbModels/sequelize.ts#L56) | A condition decides whether sequelize#Sequelize runs |
| 44 | `SEQUELIZE-005` | [agents/src/dbModels/sequelize.ts:85](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/dbModels/sequelize.ts#L85) | A condition decides whether sequelize#Sequelize runs |
| 45 | `SEQUELIZE-005` | [projects/ecasEric/webApi/dist/src/models/index.js:14](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/projects/ecasEric/webApi/dist/src/models/index.js#L14) | A condition decides whether sequelize#Sequelize runs |
| 46 | `SEQUELIZE-005` | [projects/ecasEric/webApi/dist/src/models/index.js:21](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/projects/ecasEric/webApi/dist/src/models/index.js#L21) | A condition decides whether sequelize#Sequelize runs |
| 47 | `SEQUELIZE-005` | [projects/ecasEric/webApi/src/models/index.ts:18](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/projects/ecasEric/webApi/src/models/index.ts#L18) | A condition decides whether sequelize#Sequelize runs |
| 48 | `SEQUELIZE-005` | [projects/ecasEric/webApi/src/models/index.ts:24](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/projects/ecasEric/webApi/src/models/index.ts#L24) | A condition decides whether sequelize#Sequelize runs |
| 49 | `SEQUELIZE-009` | [agents/src/dbModels/sequelize.ts:48](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/dbModels/sequelize.ts#L48) | A condition decides whether sequelize#Sequelize runs |
| 50 | `SEQUELIZE-009` | [agents/src/dbModels/sequelize.ts:56](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/dbModels/sequelize.ts#L56) | A condition decides whether sequelize#Sequelize runs |
| 51 | `SEQUELIZE-009` | [agents/src/dbModels/sequelize.ts:85](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/dbModels/sequelize.ts#L85) | A condition decides whether sequelize#Sequelize runs |
| 52 | `SEQUELIZE-009` | [projects/ecasEric/webApi/dist/src/models/index.js:14](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/projects/ecasEric/webApi/dist/src/models/index.js#L14) | A condition decides whether sequelize#Sequelize runs |
| 53 | `SEQUELIZE-009` | [projects/ecasEric/webApi/dist/src/models/index.js:21](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/projects/ecasEric/webApi/dist/src/models/index.js#L21) | A condition decides whether sequelize#Sequelize runs |
| 54 | `SEQUELIZE-009` | [projects/ecasEric/webApi/src/models/index.ts:18](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/projects/ecasEric/webApi/src/models/index.ts#L18) | A condition decides whether sequelize#Sequelize runs |
| 55 | `SEQUELIZE-009` | [projects/ecasEric/webApi/src/models/index.ts:24](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/projects/ecasEric/webApi/src/models/index.ts#L24) | A condition decides whether sequelize#Sequelize runs |
| 56 | `SEQUELIZE-010` | [agents/src/dbModels/sequelize.ts:48](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/dbModels/sequelize.ts#L48) | A condition decides whether sequelize#Sequelize runs |
| 57 | `SEQUELIZE-010` | [agents/src/dbModels/sequelize.ts:56](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/dbModels/sequelize.ts#L56) | A condition decides whether sequelize#Sequelize runs |
| 58 | `SEQUELIZE-010` | [agents/src/dbModels/sequelize.ts:85](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/agents/src/dbModels/sequelize.ts#L85) | A condition decides whether sequelize#Sequelize runs |
| 59 | `SEQUELIZE-010` | [projects/ecasEric/webApi/dist/src/models/index.js:14](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/projects/ecasEric/webApi/dist/src/models/index.js#L14) | A condition decides whether sequelize#Sequelize runs |
| 60 | `SEQUELIZE-010` | [projects/ecasEric/webApi/dist/src/models/index.js:21](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/projects/ecasEric/webApi/dist/src/models/index.js#L21) | A condition decides whether sequelize#Sequelize runs |
| 61 | `SEQUELIZE-010` | [projects/ecasEric/webApi/src/models/index.ts:18](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/projects/ecasEric/webApi/src/models/index.ts#L18) | A condition decides whether sequelize#Sequelize runs |
| 62 | `SEQUELIZE-010` | [projects/ecasEric/webApi/src/models/index.ts:24](https://github.com/CitizensFoundation/policy-synth/blob/54a4db4d035bee94aa81778eec718fd94840b371/projects/ecasEric/webApi/src/models/index.ts#L24) | A condition decides whether sequelize#Sequelize runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `axios` | 1.22.0, 1.7.9 | 0 | 43 | 3 | 17 |
| `openai` | 4.104.0, 4.26.0, 4.51.0, 4.52.7 and 2 more | 0 | 14 | 14 | 27 |
| `jsonwebtoken` | 9.0.2 | 0 | 16 | 6 | 10 |
| `ioredis` | 5.5.0, 5.6.1, 6.2.0 | 0 | 2 | 16 | 13 |
| `sequelize` | 6.37.5, 6.37.7, 6.37.8 | 1 | 4 | 21 | 0 |
| `redis` | 4.6.15, 4.7.0 | 0 | 0 | 0 | 20 |
| `multer` | 1.4.5-lts.2 | 0 | 0 | 0 | 16 |
| `express` | 4.19.2, 4.21.2 | 0 | 0 | 0 | 12 |
| `bullmq` | 5.44.0, 5.58.4, 6.7.14 | 0 | 1 | 0 | 7 |
| `@anthropic-ai/sdk` | 1.20.0 | 0 | 0 | 2 | 0 |
| `pg` | 8.13.3, 8.16.0, 8.23.1 | 0 | 1 | 0 | 0 |
| `socket.io` | 4.7.5 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **81** | **62** | **122** |

<details>
<summary>Results by rule (72 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 1 | 0 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 1 | 0 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 15 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 7 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 7 | 1 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 5 | 0 | 2 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 7 | 1 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 7 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 7 |
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 1 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 0 | 1 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 1 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 0 | 1 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 0 | 1 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 1 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 6 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 6 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 3 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 3 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 3 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 1 | 0 | 5 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 3 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 3 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 3 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 2 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 0 | 0 | 2 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 0 | 0 | 2 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 2 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 2 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 2 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 2 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 0 | 0 | 2 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 0 | 0 | 2 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 5 | 4 | 9 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 6 | 4 | 9 |
| [`OPENAI-004`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/azure.ts#L115-L118) | 0 | 1 | 0 | 0 |
| [`OPENAI-005`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/azure.ts#L139-L140) | 0 | 1 | 0 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 5 | 9 |
| [`OPENAI-011`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/query-request-options.ts#L49-L72) | 0 | 0 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 0 | 4 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 4 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 4 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 4 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 4 |
| [`SEQUELIZE-001`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/package.json#L41-L43) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 7 | 0 |
| [`SEQUELIZE-006`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1050-L1061) | 1 | 3 | 0 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 7 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 7 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `bullmq` 5.44.0, 5.58.4 (rules cover 6.x), `express` 4.19.2, 4.21.2 (rules cover 5.x), `ioredis` 5.5.0, 5.6.1 (rules cover 6.x), `multer` 1.4.5-lts.2 (rules cover 2.x), `openai` 4.104.0, 4.26.0, 4.51.0, 4.52.7 (rules cover 7.x), `redis` 4.6.15, 4.7.0 (rules cover 6.x).
- **No matching code.** The rules for `socket.io` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `axios`, `express`, `ioredis`, `pg`, `redis`, `sequelize`, `socket.io`, so their rules did not run.
- **Compiled files.** 4 bundled or binary files were left out.
- **No rule pack.** 149 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@airbrake/node`, `@anthropic-ai/bedrock-sdk`, `@anthropic-ai/vertex-sdk`, `@azure/identity`, `@babel/plugin-transform-runtime`, `@babel/preset-env`, `@babel/runtime`, `@custom-elements-manifest/analyzer`, `@google-cloud/vertexai`, `@google/genai`, `@google/generative-ai`, `@joint/core`, `@joint/layout-directed-graph`, `@langchain/openai`, `@mendable/firecrawl-js`, `@open-wc/building-rollup`, `@open-wc/eslint-config`, `@open-wc/testing`, `@open-wc/testing-helpers`, `@policysynth/webapp`, `@rollup/plugin-babel`, `@rollup/plugin-commonjs`, `@rollup/plugin-json`, `@rollup/plugin-node-resolve`, `@rollup/plugin-replace`, `@rollup/plugin-terser`, `@tsconfig/node18`, `@tsconfig/node20`, `@tsconfig/node24`, `@types/axios`, `@types/bcrypt`, `@types/body-parser`, `@types/express`, `@types/express-session`, `@types/google.analytics`, `@types/html-to-text`, `@types/jsdom`, `@types/jsonwebtoken`, `@types/lodash`, `@types/marked`, `@types/multer`, `@types/node`, `@types/office-js`, `@types/pdf-parse`, `@types/pdfjs-dist`, `@types/pg`, `@types/qs`, `@types/redis`, `@types/sanitize-html`, `@types/sequelize`, `@types/socket.io`, `@types/string-similarity`, `@types/strip-comments`, `@types/utf8`, `@types/uuid`, `@types/validator`, `@types/ws`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@web/dev-server`, `@web/dev-server-rollup`, `@web/rollup-plugin-html`, `@web/rollup-plugin-import-meta-assets`, `@web/test-runner`, `@yrpri/webapp`, `babel-plugin-template-html-minifier`, `bcrypt`, `c8`, `chai`, `chalk`, `colors`, `concurrently`, `connect-redis`, `csv-parser`, `csv-stringify`, `deepmerge`, `discord.js`, `dotenv`, `eslint`, `eslint-config-prettier`, `express-session`, `fast-xml-parser`, `fetch-mock`, `flesch-kincaid`, `form-data`, `glob`, `google-auth-library`, `googleapis`, `html-to-text`, `http2-proxy`, `jsdom`, `jsonrepair`, `jwt-decode`, `koa-proxies`, `langchain`, `lint-staged`, `lodash`, `mammoth`, `marked`, `metascraper`, `metascraper-author`, `metascraper-clearbit`, `metascraper-date`, `metascraper-description`, `metascraper-image`, `metascraper-logo`, `metascraper-publisher`, `metascraper-title`, `metascraper-url`, `node-fetch`, `nodemon`, `p-limit`, `pdf-parse`, `pdfjs-dist`, `pdfreader`, `pg-hstore`, `pgvector`, `prettier`, `ps`, `puppeteer`, `puppeteer-extra`, `puppeteer-extra-plugin-stealth`, `qs`, `rimraf`, `rollup`, `rollup-plugin-analyzer`, `rollup-plugin-commonjs`, `rollup-plugin-copy`, `rollup-plugin-polyfill-node`, `rollup-plugin-terser`, `rollup-plugin-workbox`, `sanitize-html`, `sequelize-cli`, `sinon`, `string-similarity`, `strip-comments`, `syllable`, `tar`, `tiktoken`, `tldts`, `ts-morph`, `ts-node`, `tslib`, `typescript`, `uuid`, `weaviate-ts-client`, `winston`, `ws`, `xlsx`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CitizensFoundation/policy-synth.git
cd policy-synth
git checkout 54a4db4d035bee94aa81778eec718fd94840b371
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

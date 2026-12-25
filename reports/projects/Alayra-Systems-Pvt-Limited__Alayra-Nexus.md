# Alayra-Systems-Pvt-Limited/Alayra-Nexus

The scan reported no problems. 80 of the 1,302 checks stayed open.

| | |
|---|---|
| Project | [Alayra-Systems-Pvt-Limited/Alayra-Nexus](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus), "AI key pool proxy — route Claude, Gemini, GPT through one OpenAI-compatible endpoint" |
| Commit | [`cef97e8`](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/tree/cef97e801a052d400b239fc618f29b26e176fca2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-24 |
| Source files | 689 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,302 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,164 | The code follows the rule |
| Open | 80 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 58 | The rule does not concern this place or the installed version |
| **Total** | **1,302** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Alayra-Systems-Pvt-Limited__Alayra-Nexus.csv](Alayra-Systems-Pvt-Limited__Alayra-Nexus.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 54 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 26 | It is added in a way that the source does not show completely. |
| **Total** | **80** | |

<details>
<summary>All 80 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [src/lib/kvUnavailable.test.ts:78](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/kvUnavailable.test.ts#L78) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [src/lib/kvUnavailable.test.ts:130](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/kvUnavailable.test.ts#L130) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-014` | [src/server.ts:262](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/server.ts#L262) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [src/server.ts:263](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/server.ts#L263) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-016` | [src/lib/kvUnavailable.test.ts:78](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/kvUnavailable.test.ts#L78) | Cannot verify fastify#default bodyLimit |
| 6 | `FASTIFY-016` | [src/lib/kvUnavailable.test.ts:130](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/kvUnavailable.test.ts#L130) | Cannot verify fastify#default bodyLimit |
| 7 | `FASTIFY-016` | [src/server.ts:262](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/server.ts#L262) | Cannot verify fastify#default bodyLimit |
| 8 | `FASTIFY-016` | [src/server.ts:263](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/server.ts#L263) | Cannot verify fastify#default bodyLimit |
| 9 | `FASTIFY-021` | [src/lib/kvUnavailable.test.ts:78](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/kvUnavailable.test.ts#L78) | Cannot verify fastify#default schema.body |
| 10 | `FASTIFY-021` | [src/lib/kvUnavailable.test.ts:130](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/kvUnavailable.test.ts#L130) | Cannot verify fastify#default schema.body |
| 11 | `FASTIFY-021` | [src/server.ts:262](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/server.ts#L262) | Cannot verify fastify#default schema.body |
| 12 | `FASTIFY-021` | [src/server.ts:263](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/server.ts#L263) | Cannot verify fastify#default schema.body |
| 13 | `IOREDIS-009` | [scripts/bench/guard.ts:136](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/guard.ts#L136) | Cannot verify ioredis#default protocol |
| 14 | `IOREDIS-009` | [scripts/bench/guard.ts:417](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/guard.ts#L417) | Cannot verify ioredis#default protocol |
| 15 | `IOREDIS-009` | [scripts/bench/guard.ts:497](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/guard.ts#L497) | A condition decides whether ioredis#default runs |
| 16 | `IOREDIS-009` | [scripts/bench/multiInstance.ts:182](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/multiInstance.ts#L182) | Cannot verify ioredis#default protocol |
| 17 | `IOREDIS-009` | [scripts/bench/resources.ts:435](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/resources.ts#L435) | A condition decides whether ioredis#default runs |
| 18 | `IOREDIS-009` | [scripts/e2eFlushRedis.ts:34](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/e2eFlushRedis.ts#L34) | Cannot verify ioredis#default protocol |
| 19 | `IOREDIS-009` | [src/lib/kv/parity.test.ts:56](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/kv/parity.test.ts#L56) | A condition decides whether ioredis#default runs |
| 20 | `IOREDIS-009` | [src/lib/kv/tpmCharge.parity.test.ts:54](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/kv/tpmCharge.parity.test.ts#L54) | A condition decides whether ioredis#default runs |
| 21 | `IOREDIS-009` | [src/lib/redisClient.ts:59](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/redisClient.ts#L59) | Cannot verify ioredis#default protocol |
| 22 | `IOREDIS-010` | [scripts/bench/guard.ts:136](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/guard.ts#L136) | Cannot verify ioredis#default sentinels |
| 23 | `IOREDIS-010` | [scripts/bench/guard.ts:417](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/guard.ts#L417) | Cannot verify ioredis#default sentinels |
| 24 | `IOREDIS-010` | [scripts/bench/guard.ts:497](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/guard.ts#L497) | A condition decides whether ioredis#default runs |
| 25 | `IOREDIS-010` | [scripts/bench/multiInstance.ts:182](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/multiInstance.ts#L182) | Cannot verify ioredis#default sentinels |
| 26 | `IOREDIS-010` | [scripts/bench/resources.ts:435](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/resources.ts#L435) | A condition decides whether ioredis#default runs |
| 27 | `IOREDIS-010` | [scripts/e2eFlushRedis.ts:34](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/e2eFlushRedis.ts#L34) | Cannot verify ioredis#default sentinels |
| 28 | `IOREDIS-010` | [src/lib/kv/parity.test.ts:56](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/kv/parity.test.ts#L56) | A condition decides whether ioredis#default runs |
| 29 | `IOREDIS-010` | [src/lib/kv/tpmCharge.parity.test.ts:54](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/kv/tpmCharge.parity.test.ts#L54) | A condition decides whether ioredis#default runs |
| 30 | `IOREDIS-010` | [src/lib/redisClient.ts:59](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/redisClient.ts#L59) | Cannot verify ioredis#default sentinels |
| 31 | `IOREDIS-011` | [scripts/bench/guard.ts:136](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/guard.ts#L136) | Cannot verify ioredis#default name |
| 32 | `IOREDIS-011` | [scripts/bench/guard.ts:417](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/guard.ts#L417) | Cannot verify ioredis#default name |
| 33 | `IOREDIS-011` | [scripts/bench/guard.ts:497](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/guard.ts#L497) | A condition decides whether ioredis#default runs |
| 34 | `IOREDIS-011` | [scripts/bench/multiInstance.ts:182](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/multiInstance.ts#L182) | Cannot verify ioredis#default name |
| 35 | `IOREDIS-011` | [scripts/bench/resources.ts:435](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/resources.ts#L435) | A condition decides whether ioredis#default runs |
| 36 | `IOREDIS-011` | [scripts/e2eFlushRedis.ts:34](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/e2eFlushRedis.ts#L34) | Cannot verify ioredis#default name |
| 37 | `IOREDIS-011` | [src/lib/kv/parity.test.ts:56](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/kv/parity.test.ts#L56) | A condition decides whether ioredis#default runs |
| 38 | `IOREDIS-011` | [src/lib/kv/tpmCharge.parity.test.ts:54](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/kv/tpmCharge.parity.test.ts#L54) | A condition decides whether ioredis#default runs |
| 39 | `IOREDIS-016` | [scripts/bench/guard.ts:136](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/guard.ts#L136) | Cannot verify ioredis#default retryStrategy |
| 40 | `IOREDIS-016` | [scripts/bench/guard.ts:417](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/guard.ts#L417) | Cannot verify ioredis#default retryStrategy |
| 41 | `IOREDIS-016` | [scripts/bench/guard.ts:497](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/guard.ts#L497) | A condition decides whether ioredis#default runs |
| 42 | `IOREDIS-016` | [scripts/bench/multiInstance.ts:182](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/multiInstance.ts#L182) | Cannot verify ioredis#default retryStrategy |
| 43 | `IOREDIS-016` | [scripts/bench/resources.ts:435](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/resources.ts#L435) | A condition decides whether ioredis#default runs |
| 44 | `IOREDIS-016` | [scripts/e2eFlushRedis.ts:34](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/e2eFlushRedis.ts#L34) | Cannot verify ioredis#default retryStrategy |
| 45 | `IOREDIS-016` | [src/lib/kv/parity.test.ts:56](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/kv/parity.test.ts#L56) | A condition decides whether ioredis#default runs |
| 46 | `IOREDIS-016` | [src/lib/kv/tpmCharge.parity.test.ts:54](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/kv/tpmCharge.parity.test.ts#L54) | A condition decides whether ioredis#default runs |
| 47 | `IOREDIS-016` | [src/lib/redisClient.ts:59](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/redisClient.ts#L59) | Cannot verify ioredis#default retryStrategy |
| 48 | `IOREDIS-017` | [scripts/bench/guard.ts:136](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/guard.ts#L136) | Cannot verify ioredis#default maxRetriesPerRequest |
| 49 | `IOREDIS-017` | [scripts/bench/guard.ts:417](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/guard.ts#L417) | Cannot verify ioredis#default maxRetriesPerRequest |
| 50 | `IOREDIS-017` | [scripts/bench/guard.ts:497](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/guard.ts#L497) | A condition decides whether ioredis#default runs |
| 51 | `IOREDIS-017` | [scripts/bench/multiInstance.ts:182](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/multiInstance.ts#L182) | Cannot verify ioredis#default maxRetriesPerRequest |
| 52 | `IOREDIS-017` | [scripts/bench/resources.ts:435](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/resources.ts#L435) | A condition decides whether ioredis#default runs |
| 53 | `IOREDIS-017` | [scripts/e2eFlushRedis.ts:34](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/e2eFlushRedis.ts#L34) | Cannot verify ioredis#default maxRetriesPerRequest |
| 54 | `IOREDIS-017` | [src/lib/kv/parity.test.ts:56](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/kv/parity.test.ts#L56) | A condition decides whether ioredis#default runs |
| 55 | `IOREDIS-017` | [src/lib/kv/tpmCharge.parity.test.ts:54](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/kv/tpmCharge.parity.test.ts#L54) | A condition decides whether ioredis#default runs |
| 56 | `IOREDIS-017` | [src/lib/redisClient.ts:59](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/redisClient.ts#L59) | Cannot verify ioredis#default maxRetriesPerRequest |
| 57 | `IOREDIS-019` | [scripts/bench/guard.ts:136](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/guard.ts#L136) | Cannot verify ioredis#default himportFieldsets |
| 58 | `IOREDIS-019` | [scripts/bench/guard.ts:417](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/guard.ts#L417) | Cannot verify ioredis#default himportFieldsets |
| 59 | `IOREDIS-019` | [scripts/bench/guard.ts:497](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/guard.ts#L497) | A condition decides whether ioredis#default runs |
| 60 | `IOREDIS-019` | [scripts/bench/multiInstance.ts:182](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/multiInstance.ts#L182) | Cannot verify ioredis#default himportFieldsets |
| 61 | `IOREDIS-019` | [scripts/bench/resources.ts:435](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/bench/resources.ts#L435) | A condition decides whether ioredis#default runs |
| 62 | `IOREDIS-019` | [scripts/e2eFlushRedis.ts:34](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/scripts/e2eFlushRedis.ts#L34) | Cannot verify ioredis#default himportFieldsets |
| 63 | `IOREDIS-019` | [src/lib/kv/parity.test.ts:56](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/kv/parity.test.ts#L56) | A condition decides whether ioredis#default runs |
| 64 | `IOREDIS-019` | [src/lib/kv/tpmCharge.parity.test.ts:54](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/kv/tpmCharge.parity.test.ts#L54) | A condition decides whether ioredis#default runs |
| 65 | `IOREDIS-019` | [src/lib/redisClient.ts:59](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/redisClient.ts#L59) | Cannot verify ioredis#default himportFieldsets |
| 66 | `JOSE-007` | [src/services/sso.service.ts:261](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/services/sso.service.ts#L261) | A condition decides whether jose#createRemoteJWKSet runs |
| 67 | `JOSE-009` | [src/services/sso.jose.test.ts:60](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/services/sso.jose.test.ts#L60) | Unresolved argument of jose#createRemoteJWKSet |
| 68 | `JOSE-009` | [src/services/sso.jose.test.ts:78](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/services/sso.jose.test.ts#L78) | Unresolved argument of jose#createRemoteJWKSet |
| 69 | `JOSE-009` | [src/services/sso.jose.test.ts:84](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/services/sso.jose.test.ts#L84) | Unresolved argument of jose#createRemoteJWKSet |
| 70 | `JOSE-009` | [src/services/sso.jose.test.ts:90](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/services/sso.jose.test.ts#L90) | Unresolved argument of jose#createRemoteJWKSet |
| 71 | `JOSE-009` | [src/services/sso.jose.test.ts:96](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/services/sso.jose.test.ts#L96) | Unresolved argument of jose#createRemoteJWKSet |
| 72 | `JOSE-009` | [src/services/sso.jose.test.ts:105](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/services/sso.jose.test.ts#L105) | Unresolved argument of jose#createRemoteJWKSet |
| 73 | `JOSE-009` | [src/services/sso.service.ts:261](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/services/sso.service.ts#L261) | A condition decides whether jose#createRemoteJWKSet runs |
| 74 | `JOSE-011` | [src/services/sso.jose.test.ts:44](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/services/sso.jose.test.ts#L44) | Unresolved argument of jose#SignJWT |
| 75 | `PRISMA-001` | [src/lib/parity/engines.ts:103](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/parity/engines.ts#L103) | Unresolved argument of @prisma/client#PrismaClient |
| 76 | `PRISMA-009` | [src/services/pgMigrate.service.ts:162](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/services/pgMigrate.service.ts#L162) | Unresolved argument of @prisma/client#PrismaClient |
| 77 | `PRISMA-010` | [src/lib/parity/engines.ts:183](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/parity/engines.ts#L183) | Unresolved argument of @prisma/client#PrismaClient |
| 78 | `PRISMA-010` | [src/lib/parity/engines.ts:184](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/parity/engines.ts#L184) | Unresolved argument of @prisma/client#PrismaClient |
| 79 | `ZOD-027` | [src/lib/invalidBody.test.ts:58](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/invalidBody.test.ts#L58) | Unresolved argument of zod#z.object |
| 80 | `ZOD-027` | [src/lib/patchSchema.ts:64](https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus/blob/cef97e801a052d400b239fc618f29b26e176fca2/src/lib/patchSchema.ts#L64) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.0.1, 5.1.1 | 0 | 752 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 216 | 2 | 0 |
| `@testing-library/user-event` | 14.6.1 | 0 | 116 | 0 | 0 |
| `ioredis` | 6.0.0 | 0 | 1 | 53 | 38 |
| `fastify` | 5.12.6 | 0 | 31 | 12 | 14 |
| `@prisma/client` | 7.10.1 | 0 | 35 | 4 | 0 |
| `jose` | 6.2.12 | 0 | 13 | 9 | 6 |
| `vite` | 8.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,164** | **80** | **58** |

<details>
<summary>Results by rule (60 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 3 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 18 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 7 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 3 | 4 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 7 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 3 | 4 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 2 | 4 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 0 | 0 | 2 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 9 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 9 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 8 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 35 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 9 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 9 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 9 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 1 | 6 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 0 | 7 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 10 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 2 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 1 | 0 |
| [`PRISMA-004`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766) | 0 | 1 | 0 | 0 |
| [`PRISMA-005`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658) | 0 | 2 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`PRISMA-009`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766) | 0 | 0 | 1 | 0 |
| [`PRISMA-010`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658) | 0 | 0 | 2 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 4 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 4 | 0 | 0 |
| [`PRISMA-014`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/core/request/createPrismaPromise.ts#L24-L74) | 0 | 3 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 4 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 4 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 4 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 4 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 4 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 30 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 19 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 7 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 3 | 0 | 0 |
| [`TLUE-016`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L34-L55) | 0 | 1 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 7 | 0 | 0 |
| [`TLUE-025`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L37) | 0 | 1 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 9 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 9 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 7 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 22 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 21 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 252 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 62 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 404 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 12 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 45 | 2 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 25 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 9 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 136 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `fastify`, `ioredis`, so their rules did not run.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@fastify/cors`, `@fastify/helmet`, `@fastify/multipart`, `@fastify/rate-limit`, `@fastify/static`, `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, `@opentelemetry/api`, `@playwright/test`, `@preact/preset-vite`, `@prisma/adapter-better-sqlite3`, `@prisma/adapter-pg`, `@testing-library/jest-dom`, `@testing-library/preact`, `@types/node`, `@types/redis-errors`, `clsx`, `dotenv`, `eslint`, `globals`, `js-tiktoken`, `jsdom`, `lucide-preact`, `preact`, `preact-iso`, `prisma`, `prom-client`, `qrcode-generator`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Alayra-Systems-Pvt-Limited/Alayra-Nexus.git
cd Alayra-Nexus
git checkout cef97e801a052d400b239fc618f29b26e176fca2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

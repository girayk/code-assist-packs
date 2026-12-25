# DavideCarvalho/adonis-agora-durable

The scan reported no problems. 108 of the 1,753 checks stayed open.

| | |
|---|---|
| Project | [DavideCarvalho/adonis-agora-durable](https://github.com/DavideCarvalho/adonis-agora-durable), "Durable cross-app workflows for the Agora AdonisJS ecosystem." |
| Commit | [`788b198`](https://github.com/DavideCarvalho/adonis-agora-durable/tree/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 964 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,753 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,495 | The code follows the rule |
| Open | 108 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 150 | The rule does not concern this place or the installed version |
| **Total** | **1,753** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DavideCarvalho__adonis-agora-durable.csv](DavideCarvalho__adonis-agora-durable.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 93 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 15 | It is added in a way that the source does not show completely. |
| **Total** | **108** | |

<details>
<summary>All 108 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [packages/adonis/test/engine/transports/bullmq/bullmq-lost-step-recovery.integration.spec.ts:131](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/transports/bullmq/bullmq-lost-step-recovery.integration.spec.ts#L131) | Unresolved argument of bullmq#Queue |
| 2 | `BULLMQ-002` | [packages/adonis/test/engine/transports/bullmq/bullmq-lost-step-recovery.integration.spec.ts:146](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/transports/bullmq/bullmq-lost-step-recovery.integration.spec.ts#L146) | Unresolved argument of bullmq#Queue |
| 3 | `IOREDIS-009` | [packages/adonis/test/admission-redis/conformance.spec.ts:22](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/admission-redis/conformance.spec.ts#L22) | Cannot verify ioredis#Redis protocol |
| 4 | `IOREDIS-009` | [packages/adonis/test/admission-redis/redis-admission-backend.spec.ts:26](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/admission-redis/redis-admission-backend.spec.ts#L26) | Cannot verify ioredis#Redis protocol |
| 5 | `IOREDIS-009` | [packages/adonis/test/dashboard/federated-console-pg.spec.ts:66](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/dashboard/federated-console-pg.spec.ts#L66) | Cannot verify ioredis#Redis protocol |
| 6 | `IOREDIS-009` | [packages/adonis/test/dashboard/federated-console-pg.spec.ts:112](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/dashboard/federated-console-pg.spec.ts#L112) | A condition decides whether ioredis#Redis runs |
| 7 | `IOREDIS-009` | [packages/adonis/test/diagnostics/two-process.spec.ts:162](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/diagnostics/two-process.spec.ts#L162) | Cannot verify ioredis#Redis protocol |
| 8 | `IOREDIS-009` | [packages/adonis/test/engine/redis-control-plane-console-adonis.spec.ts:51](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane-console-adonis.spec.ts#L51) | Cannot verify ioredis#Redis protocol |
| 9 | `IOREDIS-009` | [packages/adonis/test/engine/redis-control-plane-console.spec.ts:31](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane-console.spec.ts#L31) | Cannot verify ioredis#Redis protocol |
| 10 | `IOREDIS-009` | [packages/adonis/test/engine/redis-control-plane.spec.ts:33](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane.spec.ts#L33) | Cannot verify ioredis#Redis protocol |
| 11 | `IOREDIS-009` | [packages/adonis/test/engine/redis-control-plane.spec.ts:46](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane.spec.ts#L46) | Cannot verify ioredis#Redis protocol |
| 12 | `IOREDIS-009` | [packages/adonis/test/engine/transports/bullmq/bullmq-lost-step-recovery.integration.spec.ts:77](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/transports/bullmq/bullmq-lost-step-recovery.integration.spec.ts#L77) | A condition decides whether ioredis#Redis runs |
| 13 | `IOREDIS-009` | [packages/adonis/test/support/diagnostics-node.ts:40](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/support/diagnostics-node.ts#L40) | Cannot verify ioredis#Redis protocol |
| 14 | `IOREDIS-010` | [packages/adonis/test/admission-redis/conformance.spec.ts:22](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/admission-redis/conformance.spec.ts#L22) | Cannot verify ioredis#Redis sentinels |
| 15 | `IOREDIS-010` | [packages/adonis/test/admission-redis/redis-admission-backend.spec.ts:26](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/admission-redis/redis-admission-backend.spec.ts#L26) | Cannot verify ioredis#Redis sentinels |
| 16 | `IOREDIS-010` | [packages/adonis/test/dashboard/federated-console-pg.spec.ts:66](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/dashboard/federated-console-pg.spec.ts#L66) | Cannot verify ioredis#Redis sentinels |
| 17 | `IOREDIS-010` | [packages/adonis/test/dashboard/federated-console-pg.spec.ts:112](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/dashboard/federated-console-pg.spec.ts#L112) | A condition decides whether ioredis#Redis runs |
| 18 | `IOREDIS-010` | [packages/adonis/test/diagnostics/two-process.spec.ts:162](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/diagnostics/two-process.spec.ts#L162) | Cannot verify ioredis#Redis sentinels |
| 19 | `IOREDIS-010` | [packages/adonis/test/engine/redis-control-plane-console-adonis.spec.ts:51](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane-console-adonis.spec.ts#L51) | Cannot verify ioredis#Redis sentinels |
| 20 | `IOREDIS-010` | [packages/adonis/test/engine/redis-control-plane-console.spec.ts:31](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane-console.spec.ts#L31) | Cannot verify ioredis#Redis sentinels |
| 21 | `IOREDIS-010` | [packages/adonis/test/engine/redis-control-plane.spec.ts:33](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane.spec.ts#L33) | Cannot verify ioredis#Redis sentinels |
| 22 | `IOREDIS-010` | [packages/adonis/test/engine/redis-control-plane.spec.ts:46](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane.spec.ts#L46) | Cannot verify ioredis#Redis sentinels |
| 23 | `IOREDIS-010` | [packages/adonis/test/engine/transports/bullmq/bullmq-lost-step-recovery.integration.spec.ts:77](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/transports/bullmq/bullmq-lost-step-recovery.integration.spec.ts#L77) | A condition decides whether ioredis#Redis runs |
| 24 | `IOREDIS-010` | [packages/adonis/test/support/diagnostics-node.ts:40](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/support/diagnostics-node.ts#L40) | Cannot verify ioredis#Redis sentinels |
| 25 | `IOREDIS-011` | [packages/adonis/test/admission-redis/conformance.spec.ts:22](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/admission-redis/conformance.spec.ts#L22) | Cannot verify ioredis#Redis name |
| 26 | `IOREDIS-011` | [packages/adonis/test/admission-redis/redis-admission-backend.spec.ts:26](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/admission-redis/redis-admission-backend.spec.ts#L26) | Cannot verify ioredis#Redis name |
| 27 | `IOREDIS-011` | [packages/adonis/test/dashboard/federated-console-pg.spec.ts:66](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/dashboard/federated-console-pg.spec.ts#L66) | Cannot verify ioredis#Redis name |
| 28 | `IOREDIS-011` | [packages/adonis/test/dashboard/federated-console-pg.spec.ts:112](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/dashboard/federated-console-pg.spec.ts#L112) | A condition decides whether ioredis#Redis runs |
| 29 | `IOREDIS-011` | [packages/adonis/test/diagnostics/two-process.spec.ts:162](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/diagnostics/two-process.spec.ts#L162) | Cannot verify ioredis#Redis name |
| 30 | `IOREDIS-011` | [packages/adonis/test/engine/redis-control-plane-console-adonis.spec.ts:51](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane-console-adonis.spec.ts#L51) | Cannot verify ioredis#Redis name |
| 31 | `IOREDIS-011` | [packages/adonis/test/engine/redis-control-plane.spec.ts:33](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane.spec.ts#L33) | Cannot verify ioredis#Redis name |
| 32 | `IOREDIS-011` | [packages/adonis/test/engine/redis-control-plane.spec.ts:46](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane.spec.ts#L46) | Cannot verify ioredis#Redis name |
| 33 | `IOREDIS-011` | [packages/adonis/test/engine/transports/bullmq/bullmq-lost-step-recovery.integration.spec.ts:77](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/transports/bullmq/bullmq-lost-step-recovery.integration.spec.ts#L77) | A condition decides whether ioredis#Redis runs |
| 34 | `IOREDIS-016` | [packages/adonis/test/admission-redis/conformance.spec.ts:22](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/admission-redis/conformance.spec.ts#L22) | Cannot verify ioredis#Redis retryStrategy |
| 35 | `IOREDIS-016` | [packages/adonis/test/admission-redis/redis-admission-backend.spec.ts:26](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/admission-redis/redis-admission-backend.spec.ts#L26) | Cannot verify ioredis#Redis retryStrategy |
| 36 | `IOREDIS-016` | [packages/adonis/test/dashboard/federated-console-pg.spec.ts:66](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/dashboard/federated-console-pg.spec.ts#L66) | Cannot verify ioredis#Redis retryStrategy |
| 37 | `IOREDIS-016` | [packages/adonis/test/dashboard/federated-console-pg.spec.ts:112](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/dashboard/federated-console-pg.spec.ts#L112) | A condition decides whether ioredis#Redis runs |
| 38 | `IOREDIS-016` | [packages/adonis/test/diagnostics/two-process.spec.ts:162](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/diagnostics/two-process.spec.ts#L162) | Cannot verify ioredis#Redis retryStrategy |
| 39 | `IOREDIS-016` | [packages/adonis/test/engine/redis-control-plane-console-adonis.spec.ts:51](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane-console-adonis.spec.ts#L51) | Cannot verify ioredis#Redis retryStrategy |
| 40 | `IOREDIS-016` | [packages/adonis/test/engine/redis-control-plane-console.spec.ts:31](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane-console.spec.ts#L31) | Cannot verify ioredis#Redis retryStrategy |
| 41 | `IOREDIS-016` | [packages/adonis/test/engine/redis-control-plane.spec.ts:33](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane.spec.ts#L33) | Cannot verify ioredis#Redis retryStrategy |
| 42 | `IOREDIS-016` | [packages/adonis/test/engine/redis-control-plane.spec.ts:46](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane.spec.ts#L46) | Cannot verify ioredis#Redis retryStrategy |
| 43 | `IOREDIS-016` | [packages/adonis/test/engine/transports/bullmq/bullmq-lost-step-recovery.integration.spec.ts:77](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/transports/bullmq/bullmq-lost-step-recovery.integration.spec.ts#L77) | A condition decides whether ioredis#Redis runs |
| 44 | `IOREDIS-016` | [packages/adonis/test/support/diagnostics-node.ts:40](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/support/diagnostics-node.ts#L40) | Cannot verify ioredis#Redis retryStrategy |
| 45 | `IOREDIS-017` | [packages/adonis/test/admission-redis/conformance.spec.ts:22](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/admission-redis/conformance.spec.ts#L22) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 46 | `IOREDIS-017` | [packages/adonis/test/admission-redis/redis-admission-backend.spec.ts:26](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/admission-redis/redis-admission-backend.spec.ts#L26) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 47 | `IOREDIS-017` | [packages/adonis/test/dashboard/federated-console-pg.spec.ts:66](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/dashboard/federated-console-pg.spec.ts#L66) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 48 | `IOREDIS-017` | [packages/adonis/test/dashboard/federated-console-pg.spec.ts:112](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/dashboard/federated-console-pg.spec.ts#L112) | A condition decides whether ioredis#Redis runs |
| 49 | `IOREDIS-017` | [packages/adonis/test/diagnostics/two-process.spec.ts:162](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/diagnostics/two-process.spec.ts#L162) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 50 | `IOREDIS-017` | [packages/adonis/test/engine/redis-control-plane-console-adonis.spec.ts:51](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane-console-adonis.spec.ts#L51) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 51 | `IOREDIS-017` | [packages/adonis/test/engine/redis-control-plane-console.spec.ts:31](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane-console.spec.ts#L31) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 52 | `IOREDIS-017` | [packages/adonis/test/engine/redis-control-plane.spec.ts:33](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane.spec.ts#L33) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 53 | `IOREDIS-017` | [packages/adonis/test/engine/redis-control-plane.spec.ts:46](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane.spec.ts#L46) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 54 | `IOREDIS-017` | [packages/adonis/test/engine/transports/bullmq/bullmq-lost-step-recovery.integration.spec.ts:77](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/transports/bullmq/bullmq-lost-step-recovery.integration.spec.ts#L77) | A condition decides whether ioredis#Redis runs |
| 55 | `IOREDIS-017` | [packages/adonis/test/support/diagnostics-node.ts:40](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/support/diagnostics-node.ts#L40) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 56 | `IOREDIS-019` | [packages/adonis/test/admission-redis/conformance.spec.ts:22](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/admission-redis/conformance.spec.ts#L22) | Cannot verify ioredis#Redis himportFieldsets |
| 57 | `IOREDIS-019` | [packages/adonis/test/admission-redis/redis-admission-backend.spec.ts:26](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/admission-redis/redis-admission-backend.spec.ts#L26) | Cannot verify ioredis#Redis himportFieldsets |
| 58 | `IOREDIS-019` | [packages/adonis/test/dashboard/federated-console-pg.spec.ts:66](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/dashboard/federated-console-pg.spec.ts#L66) | Cannot verify ioredis#Redis himportFieldsets |
| 59 | `IOREDIS-019` | [packages/adonis/test/dashboard/federated-console-pg.spec.ts:112](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/dashboard/federated-console-pg.spec.ts#L112) | A condition decides whether ioredis#Redis runs |
| 60 | `IOREDIS-019` | [packages/adonis/test/diagnostics/two-process.spec.ts:162](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/diagnostics/two-process.spec.ts#L162) | Cannot verify ioredis#Redis himportFieldsets |
| 61 | `IOREDIS-019` | [packages/adonis/test/engine/redis-control-plane-console-adonis.spec.ts:51](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane-console-adonis.spec.ts#L51) | Cannot verify ioredis#Redis himportFieldsets |
| 62 | `IOREDIS-019` | [packages/adonis/test/engine/redis-control-plane-console.spec.ts:31](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane-console.spec.ts#L31) | Cannot verify ioredis#Redis himportFieldsets |
| 63 | `IOREDIS-019` | [packages/adonis/test/engine/redis-control-plane.spec.ts:33](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane.spec.ts#L33) | Cannot verify ioredis#Redis himportFieldsets |
| 64 | `IOREDIS-019` | [packages/adonis/test/engine/redis-control-plane.spec.ts:46](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/redis-control-plane.spec.ts#L46) | Cannot verify ioredis#Redis himportFieldsets |
| 65 | `IOREDIS-019` | [packages/adonis/test/engine/transports/bullmq/bullmq-lost-step-recovery.integration.spec.ts:77](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/transports/bullmq/bullmq-lost-step-recovery.integration.spec.ts#L77) | A condition decides whether ioredis#Redis runs |
| 66 | `IOREDIS-019` | [packages/adonis/test/support/diagnostics-node.ts:40](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/support/diagnostics-node.ts#L40) | Cannot verify ioredis#Redis himportFieldsets |
| 67 | `REACT-013` | [packages/dashboard/src/app/RunEvents.tsx:88](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/dashboard/src/app/RunEvents.tsx#L88) | Unresolved argument of react#useSyncExternalStore |
| 68 | `REACT-014` | [packages/dashboard/src/app/RunEvents.tsx:88](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/dashboard/src/app/RunEvents.tsx#L88) | Unresolved argument of react#useSyncExternalStore |
| 69 | `TQ-QUERY-007` | [packages/dashboard/src/app/SpansTimeline.tsx:31](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/dashboard/src/app/SpansTimeline.tsx#L31) | Cannot verify @tanstack/react-query#useQueries queries |
| 70 | `TQ-QUERY-007` | [packages/dashboard/src/app/SpansTimeline.tsx:610](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/dashboard/src/app/SpansTimeline.tsx#L610) | Cannot verify @tanstack/react-query#useQueries queries |
| 71 | `TQ-QUERY-007` | [packages/dashboard/src/app/WorkflowGraph.tsx:91](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/dashboard/src/app/WorkflowGraph.tsx#L91) | Cannot verify @tanstack/react-query#useQueries queries |
| 72 | `TQ-QUERY-012` | [packages/dashboard/src/app/SpansTimeline.tsx:212](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/dashboard/src/app/SpansTimeline.tsx#L212) | Cannot verify @tanstack/react-query#useQuery enabled |
| 73 | `TQ-QUERY-012` | [packages/dashboard/src/app/runs/RunDetail.tsx:164](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/dashboard/src/app/runs/RunDetail.tsx#L164) | Cannot verify @tanstack/react-query#useQuery enabled |
| 74 | `TQ-QUERY-013` | [packages/dashboard/src/app/ProtectionBadges.spec.tsx:21](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/dashboard/src/app/ProtectionBadges.spec.tsx#L21) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 75 | `VALIBOT-007` | [packages/adonis/test/engine/standard-schema.spec.ts:64](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/standard-schema.spec.ts#L64) | Cannot verify valibot#pipe ~run |
| 76 | `VALIBOT-007` | [packages/adonis/test/engine/standard-schema.spec.ts:89](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/standard-schema.spec.ts#L89) | Cannot verify valibot#pipe ~run |
| 77 | `VALIBOT-007` | [packages/adonis/test/engine/standard-schema.spec.ts:119](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/standard-schema.spec.ts#L119) | Cannot verify valibot#pipe ~run |
| 78 | `VALIBOT-007` | [packages/adonis/test/engine/standard-schema.spec.ts:181](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/standard-schema.spec.ts#L181) | Cannot verify valibot#pipe ~run |
| 79 | `VALIBOT-007` | [packages/adonis/test/engine/standard-schema.spec.ts:235](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/standard-schema.spec.ts#L235) | Cannot verify valibot#pipe ~run |
| 80 | `VALIBOT-007` | [packages/adonis/test/engine/workflow-input-per-turn.spec.ts:118](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/workflow-input-per-turn.spec.ts#L118) | Cannot verify valibot#pipe ~run |
| 81 | `VALIBOT-007` | [packages/adonis/test/types/standard-schema-inference.ts:32](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/types/standard-schema-inference.ts#L32) | Cannot verify valibot#pipe ~run |
| 82 | `VALIBOT-008` | [packages/adonis/test/engine/standard-schema.spec.ts:64](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/standard-schema.spec.ts#L64) | Unresolved argument of valibot#pipe |
| 83 | `VALIBOT-008` | [packages/adonis/test/engine/standard-schema.spec.ts:89](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/standard-schema.spec.ts#L89) | Unresolved argument of valibot#pipe |
| 84 | `VALIBOT-008` | [packages/adonis/test/engine/standard-schema.spec.ts:119](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/standard-schema.spec.ts#L119) | Unresolved argument of valibot#pipe |
| 85 | `VALIBOT-008` | [packages/adonis/test/engine/standard-schema.spec.ts:181](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/standard-schema.spec.ts#L181) | Unresolved argument of valibot#pipe |
| 86 | `VALIBOT-008` | [packages/adonis/test/engine/standard-schema.spec.ts:235](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/standard-schema.spec.ts#L235) | Unresolved argument of valibot#pipe |
| 87 | `VALIBOT-008` | [packages/adonis/test/engine/workflow-input-per-turn.spec.ts:118](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/workflow-input-per-turn.spec.ts#L118) | Unresolved argument of valibot#pipe |
| 88 | `VALIBOT-008` | [packages/adonis/test/types/standard-schema-inference.ts:32](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/types/standard-schema-inference.ts#L32) | Unresolved argument of valibot#pipe |
| 89 | `VALIBOT-013` | [packages/adonis/test/engine/standard-schema.spec.ts:64](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/standard-schema.spec.ts#L64) | Unresolved argument of valibot#transform |
| 90 | `VALIBOT-013` | [packages/adonis/test/engine/standard-schema.spec.ts:89](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/standard-schema.spec.ts#L89) | Unresolved argument of valibot#transform |
| 91 | `VALIBOT-013` | [packages/adonis/test/engine/standard-schema.spec.ts:119](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/standard-schema.spec.ts#L119) | Unresolved argument of valibot#transform |
| 92 | `VALIBOT-013` | [packages/adonis/test/engine/standard-schema.spec.ts:181](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/standard-schema.spec.ts#L181) | Unresolved argument of valibot#transform |
| 93 | `VALIBOT-013` | [packages/adonis/test/engine/workflow-input-per-turn.spec.ts:118](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/workflow-input-per-turn.spec.ts#L118) | Unresolved argument of valibot#transform |
| 94 | `VALIBOT-013` | [packages/adonis/test/types/standard-schema-inference.ts:32](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/types/standard-schema-inference.ts#L32) | Unresolved argument of valibot#transform |
| 95 | `VALIBOT-015` | [packages/adonis/test/engine/standard-schema.spec.ts:269](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/standard-schema.spec.ts#L269) | Cannot verify valibot#optional ~run |
| 96 | `VALIBOT-015` | [packages/adonis/test/types/standard-schema-inference.ts:99](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/types/standard-schema-inference.ts#L99) | Cannot verify valibot#optional ~run |
| 97 | `VALIBOT-016` | [packages/adonis/test/types/standard-schema-inference.ts:79](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/types/standard-schema-inference.ts#L79) | Unresolved argument of valibot#object |
| 98 | `VITEST-001` | [packages/adonis/test/engine/crash-recovery.spec.ts:345](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/crash-recovery.spec.ts#L345) | A condition decides whether vitest#vi.spyOn runs |
| 99 | `VITEST-001` | [packages/adonis/test/engine/cross-branch-remote-decisions.spec.ts:302](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/cross-branch-remote-decisions.spec.ts#L302) | A condition decides whether vitest#vi.spyOn runs |
| 100 | `VITEST-001` | [packages/adonis/test/engine/cross-branch-remote-decisions.spec.ts:303](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/cross-branch-remote-decisions.spec.ts#L303) | A condition decides whether vitest#vi.spyOn runs |
| 101 | `VITEST-002` | [packages/dashboard/src/agora-kit/blocks/app-mode.spec.tsx:11](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/dashboard/src/agora-kit/blocks/app-mode.spec.tsx#L11) | Unresolved argument of vitest#afterEach |
| 102 | `VITEST-002` | [packages/dashboard/src/agora-kit/blocks/combo-field.spec.tsx:7](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/dashboard/src/agora-kit/blocks/combo-field.spec.tsx#L7) | Unresolved argument of vitest#afterEach |
| 103 | `VITEST-002` | [packages/dashboard/src/agora-kit/blocks/scope-menu.spec.tsx:6](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/dashboard/src/agora-kit/blocks/scope-menu.spec.tsx#L6) | Unresolved argument of vitest#afterEach |
| 104 | `VITEST-002` | [packages/dashboard/src/agora-kit/charts/charts.spec.tsx:43](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/dashboard/src/agora-kit/charts/charts.spec.tsx#L43) | Unresolved argument of vitest#afterEach |
| 105 | `VITEST-002` | [packages/dashboard/src/app/ProtectionBadges.spec.tsx:38](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/dashboard/src/app/ProtectionBadges.spec.tsx#L38) | Unresolved argument of vitest#afterEach |
| 106 | `ZOD-027` | [packages/adonis/test/engine/step-decorator.spec.ts:49](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/step-decorator.spec.ts#L49) | Unresolved argument of zod#z.object |
| 107 | `ZOD-056` | [packages/adonis/test/engine/step-decorator.spec.ts:49](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/step-decorator.spec.ts#L49) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 108 | `ZOD-056` | [packages/adonis/test/engine/step-decorator.spec.ts:50](https://github.com/DavideCarvalho/adonis-agora-durable/blob/788b198c7bdc86f5c2ba68bd9cf7a703fd29a237/packages/adonis/test/engine/step-decorator.spec.ts#L50) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 631 | 0 | 147 |
| `vitest` | 5.1.2 | 0 | 431 | 8 | 0 |
| `@tanstack/react-query` | 5.108.9 | 0 | 243 | 6 | 0 |
| `react` | 19.3.1 | 0 | 140 | 2 | 0 |
| `ioredis` | 6.2.0 | 0 | 1 | 64 | 2 |
| `valibot` | 1.6.0 | 0 | 15 | 23 | 0 |
| `zod` | 4.6.7 | 0 | 18 | 3 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 6 | 0 | 1 |
| `jose` | 6.3.1 | 0 | 4 | 0 | 0 |
| `bullmq` | 6.7.15 | 0 | 1 | 2 | 0 |
| `react-dom` | 19.3.1 | 0 | 2 | 0 | 0 |
| `mysql2` | 3.24.6 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,495** | **108** | **150** |

<details>
<summary>Results by rule (68 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 2 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 11 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 11 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 9 | 2 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 11 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 11 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 11 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 2 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 18 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 37 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 74 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 90 | 0 | 57 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 147 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 57 | 0 | 90 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 110 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 77 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 147 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 33 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 20 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 19 | 0 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 17 | 2 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 20 | 1 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 33 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 20 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 0 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 7 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 7 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 2 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 0 | 6 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 2 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 13 | 1 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 86 | 3 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 282 | 5 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 5 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 29 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 4 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 25 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 8 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 9 | 2 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 52 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@adonis-agora/authkit-client`, `@adonis-agora/diagnostics`, `@adonis-agora/filter`, `@adonis-agora/filter-client`, `@adonis-agora/telescope`, `@adonisjs/assembler`, `@adonisjs/auth`, `@adonisjs/core`, `@adonisjs/lucid`, `@adonisjs/queue`, `@adonisjs/redis`, `@arethetypeswrong/cli`, `@base-ui/react`, `@biomejs/biome`, `@changesets/changelog-github`, `@changesets/cli`, `@fontsource/jetbrains-mono`, `@fontsource/sora`, `@opentelemetry/api`, `@opentelemetry/context-async-hooks`, `@opentelemetry/sdk-trace-base`, `@poppinss/hooks`, `@swc/core`, `@tailwindcss/postcss`, `@tanstack/charts`, `@tanstack/intent`, `@tanstack/react-virtual`, `@testing-library/dom`, `@types/better-sqlite3`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/parser`, `@typescript-eslint/rule-tester`, `@typescript-eslint/utils`, `@xyflow/react`, `arktype`, `better-sqlite3`, `class-variance-authority`, `clsx`, `cmdk`, `cron-parser`, `eslint`, `happy-dom`, `jsdom`, `nuqs`, `publint`, `tailwind-merge`, `turbo`, `tw-animate-css`, `typescript`, `unplugin-swc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DavideCarvalho/adonis-agora-durable.git
cd adonis-agora-durable
git checkout 788b198c7bdc86f5c2ba68bd9cf7a703fd29a237
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

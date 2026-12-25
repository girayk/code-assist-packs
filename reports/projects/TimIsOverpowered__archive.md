# TimIsOverpowered/archive

The scan reported no problems. 270 of the 606 checks stayed open.

| | |
|---|---|
| Project | [TimIsOverpowered/archive](https://github.com/TimIsOverpowered/archive) |
| Commit | [`7beed99`](https://github.com/TimIsOverpowered/archive/tree/7beed991b753961bed98705271692e8c0608f22a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 278 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 606 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 335 | The code follows the rule |
| Open | 270 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **606** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [TimIsOverpowered__archive.csv](TimIsOverpowered__archive.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 257 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 13 | It is added in a way that the source does not show completely. |
| **Total** | **270** | |

<details>
<summary>All 270 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [src/api/routes/health.ts:162](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/api/routes/health.ts#L162) | Unresolved argument of bullmq#Queue |
| 2 | `BULLMQ-002` | [src/workers/index.ts:55](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/workers/index.ts#L55) | Unresolved argument of bullmq#Queue |
| 3 | `BULLMQ-002` | [src/workers/queues/queue.ts:113](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/workers/queues/queue.ts#L113) | Unresolved argument of bullmq#Queue |
| 4 | `BULLMQ-003` | [src/workers/create-worker.ts:65](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/workers/create-worker.ts#L65) | Unresolved argument of bullmq#Worker |
| 5 | `IOREDIS-009` | [src/utils/redis-service.ts:143](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/utils/redis-service.ts#L143) | Cannot verify ioredis#Redis protocol |
| 6 | `IOREDIS-010` | [src/utils/redis-service.ts:143](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/utils/redis-service.ts#L143) | Cannot verify ioredis#Redis sentinels |
| 7 | `IOREDIS-016` | [src/utils/redis-service.ts:143](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/utils/redis-service.ts#L143) | Cannot verify ioredis#Redis retryStrategy |
| 8 | `IOREDIS-017` | [src/utils/redis-service.ts:143](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/utils/redis-service.ts#L143) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 9 | `IOREDIS-019` | [src/utils/redis-service.ts:143](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/utils/redis-service.ts#L143) | Cannot verify ioredis#Redis himportFieldsets |
| 10 | `KYSELY-003` | [src/db/utils/migrations.ts:154](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/db/utils/migrations.ts#L154) | Unresolved argument of kysely#sql.raw |
| 11 | `PG-002` | [scripts/create-tenant.ts:47](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L47) | Unresolved argument of pg#Pool |
| 12 | `PG-002` | [scripts/create-tenant.ts:81](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L81) | Unresolved argument of pg#Pool |
| 13 | `PG-002` | [scripts/create-tenant.ts:99](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L99) | Unresolved argument of pg#Pool |
| 14 | `PG-002` | [scripts/create-tenant.ts:127](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L127) | Unresolved argument of pg#Pool |
| 15 | `PG-002` | [scripts/migrate-streamer.ts:514](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L514) | Unresolved argument of pg#default.Pool |
| 16 | `PG-002` | [scripts/migrate-streamer.ts:518](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L518) | Unresolved argument of pg#default.Pool |
| 17 | `PG-002` | [scripts/migrate-streamer.ts:532](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L532) | Unresolved argument of pg#default.Pool |
| 18 | `PG-002` | [scripts/migrate-streamer.ts:533](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L533) | Unresolved argument of pg#default.Pool |
| 19 | `PG-002` | [scripts/migrate-streamer.ts:534](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L534) | Unresolved argument of pg#default.Pool |
| 20 | `PG-002` | [scripts/migrate-streamer.ts:535](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L535) | Unresolved argument of pg#default.Pool |
| 21 | `PG-002` | [scripts/migrate-streamer.ts:588](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L588) | Unresolved argument of pg#default.Pool |
| 22 | `PG-002` | [scripts/migrate-streamer.ts:598](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L598) | Unresolved argument of pg#default.Pool |
| 23 | `PG-002` | [scripts/migrate-streamer.ts:709](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L709) | Unresolved argument of pg#default.Pool |
| 24 | `PG-002` | [scripts/migrate-streamer.ts:737](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L737) | Unresolved argument of pg#default.Pool |
| 25 | `PG-002` | [scripts/migrate-streamer.ts:828](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L828) | Unresolved argument of pg#default.Pool |
| 26 | `PG-002` | [scripts/migrate-streamer.ts:838](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L838) | Unresolved argument of pg#default.Pool |
| 27 | `PG-002` | [scripts/migrate-streamer.ts:842](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L842) | Unresolved argument of pg#default.Pool |
| 28 | `PG-002` | [scripts/migrate-streamer.ts:843](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L843) | Unresolved argument of pg#default.Pool |
| 29 | `PG-002` | [scripts/migrate-streamer.ts:861](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L861) | Unresolved argument of pg#default.Pool |
| 30 | `PG-002` | [scripts/migrate-streamer.ts:862](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L862) | Unresolved argument of pg#default.Pool |
| 31 | `PG-002` | [scripts/migrate-streamer.ts:869](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L869) | Unresolved argument of pg#default.Pool |
| 32 | `PG-002` | [scripts/migrate-streamer.ts:892](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L892) | Unresolved argument of pg#default.Pool |
| 33 | `PG-002` | [scripts/migrate-streamer.ts:893](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L893) | Unresolved argument of pg#default.Pool |
| 34 | `PG-002` | [scripts/migrate-streamer.ts:897](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L897) | Unresolved argument of pg#default.Pool |
| 35 | `PG-002` | [scripts/migrate-streamer.ts:908](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L908) | Unresolved argument of pg#default.Pool |
| 36 | `PG-002` | [scripts/migrate-streamer.ts:934](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L934) | Unresolved argument of pg#default.Pool |
| 37 | `PG-002` | [scripts/migrate-streamer.ts:935](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L935) | Unresolved argument of pg#default.Pool |
| 38 | `PG-002` | [scripts/migrate-streamer.ts:936](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L936) | Unresolved argument of pg#default.Pool |
| 39 | `PG-002` | [scripts/migrate-streamer.ts:937](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L937) | Unresolved argument of pg#default.Pool |
| 40 | `PG-002` | [scripts/migrate-streamer.ts:938](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L938) | Unresolved argument of pg#default.Pool |
| 41 | `PG-002` | [scripts/migrate-streamer.ts:939](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L939) | Unresolved argument of pg#default.Pool |
| 42 | `PG-002` | [scripts/migrate-streamer.ts:952](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L952) | Unresolved argument of pg#default.Pool |
| 43 | `PG-002` | [scripts/migrate-streamer.ts:953](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L953) | Unresolved argument of pg#default.Pool |
| 44 | `PG-002` | [scripts/migrate-streamer.ts:954](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L954) | Unresolved argument of pg#default.Pool |
| 45 | `PG-002` | [scripts/migrate-streamer.ts:955](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L955) | Unresolved argument of pg#default.Pool |
| 46 | `PG-002` | [scripts/migrate-streamer.ts:956](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L956) | Unresolved argument of pg#default.Pool |
| 47 | `PG-002` | [scripts/migrate-streamer.ts:957](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L957) | Unresolved argument of pg#default.Pool |
| 48 | `PG-002` | [scripts/migrate-streamer.ts:958](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L958) | Unresolved argument of pg#default.Pool |
| 49 | `PG-002` | [scripts/migrate-streamer.ts:959](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L959) | Unresolved argument of pg#default.Pool |
| 50 | `PG-002` | [scripts/migrate-streamer.ts:962](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L962) | Unresolved argument of pg#default.Pool |
| 51 | `PG-005` | [scripts/create-tenant.ts:47](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L47) | Unresolved argument of pg#Pool |
| 52 | `PG-005` | [scripts/create-tenant.ts:81](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L81) | Unresolved argument of pg#Pool |
| 53 | `PG-005` | [scripts/create-tenant.ts:99](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L99) | Unresolved argument of pg#Pool |
| 54 | `PG-005` | [scripts/create-tenant.ts:127](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L127) | Unresolved argument of pg#Pool |
| 55 | `PG-005` | [scripts/migrate-streamer.ts:514](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L514) | Unresolved argument of pg#default.Pool |
| 56 | `PG-005` | [scripts/migrate-streamer.ts:518](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L518) | Unresolved argument of pg#default.Pool |
| 57 | `PG-005` | [scripts/migrate-streamer.ts:532](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L532) | Unresolved argument of pg#default.Pool |
| 58 | `PG-005` | [scripts/migrate-streamer.ts:533](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L533) | Unresolved argument of pg#default.Pool |
| 59 | `PG-005` | [scripts/migrate-streamer.ts:534](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L534) | Unresolved argument of pg#default.Pool |
| 60 | `PG-005` | [scripts/migrate-streamer.ts:535](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L535) | Unresolved argument of pg#default.Pool |
| 61 | `PG-005` | [scripts/migrate-streamer.ts:588](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L588) | Unresolved argument of pg#default.Pool |
| 62 | `PG-005` | [scripts/migrate-streamer.ts:598](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L598) | Unresolved argument of pg#default.Pool |
| 63 | `PG-005` | [scripts/migrate-streamer.ts:709](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L709) | Unresolved argument of pg#default.Pool |
| 64 | `PG-005` | [scripts/migrate-streamer.ts:737](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L737) | Unresolved argument of pg#default.Pool |
| 65 | `PG-005` | [scripts/migrate-streamer.ts:828](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L828) | Unresolved argument of pg#default.Pool |
| 66 | `PG-005` | [scripts/migrate-streamer.ts:838](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L838) | Unresolved argument of pg#default.Pool |
| 67 | `PG-005` | [scripts/migrate-streamer.ts:842](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L842) | Unresolved argument of pg#default.Pool |
| 68 | `PG-005` | [scripts/migrate-streamer.ts:843](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L843) | Unresolved argument of pg#default.Pool |
| 69 | `PG-005` | [scripts/migrate-streamer.ts:861](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L861) | Unresolved argument of pg#default.Pool |
| 70 | `PG-005` | [scripts/migrate-streamer.ts:862](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L862) | Unresolved argument of pg#default.Pool |
| 71 | `PG-005` | [scripts/migrate-streamer.ts:869](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L869) | Unresolved argument of pg#default.Pool |
| 72 | `PG-005` | [scripts/migrate-streamer.ts:892](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L892) | Unresolved argument of pg#default.Pool |
| 73 | `PG-005` | [scripts/migrate-streamer.ts:893](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L893) | Unresolved argument of pg#default.Pool |
| 74 | `PG-005` | [scripts/migrate-streamer.ts:897](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L897) | Unresolved argument of pg#default.Pool |
| 75 | `PG-005` | [scripts/migrate-streamer.ts:908](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L908) | Unresolved argument of pg#default.Pool |
| 76 | `PG-005` | [scripts/migrate-streamer.ts:934](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L934) | Unresolved argument of pg#default.Pool |
| 77 | `PG-005` | [scripts/migrate-streamer.ts:935](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L935) | Unresolved argument of pg#default.Pool |
| 78 | `PG-005` | [scripts/migrate-streamer.ts:936](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L936) | Unresolved argument of pg#default.Pool |
| 79 | `PG-005` | [scripts/migrate-streamer.ts:937](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L937) | Unresolved argument of pg#default.Pool |
| 80 | `PG-005` | [scripts/migrate-streamer.ts:938](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L938) | Unresolved argument of pg#default.Pool |
| 81 | `PG-005` | [scripts/migrate-streamer.ts:939](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L939) | Unresolved argument of pg#default.Pool |
| 82 | `PG-005` | [scripts/migrate-streamer.ts:952](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L952) | Unresolved argument of pg#default.Pool |
| 83 | `PG-005` | [scripts/migrate-streamer.ts:953](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L953) | Unresolved argument of pg#default.Pool |
| 84 | `PG-005` | [scripts/migrate-streamer.ts:954](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L954) | Unresolved argument of pg#default.Pool |
| 85 | `PG-005` | [scripts/migrate-streamer.ts:955](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L955) | Unresolved argument of pg#default.Pool |
| 86 | `PG-005` | [scripts/migrate-streamer.ts:956](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L956) | Unresolved argument of pg#default.Pool |
| 87 | `PG-005` | [scripts/migrate-streamer.ts:957](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L957) | Unresolved argument of pg#default.Pool |
| 88 | `PG-005` | [scripts/migrate-streamer.ts:958](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L958) | Unresolved argument of pg#default.Pool |
| 89 | `PG-005` | [scripts/migrate-streamer.ts:959](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L959) | Unresolved argument of pg#default.Pool |
| 90 | `PG-005` | [scripts/migrate-streamer.ts:962](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L962) | Unresolved argument of pg#default.Pool |
| 91 | `PG-006` | [scripts/create-tenant.ts:47](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L47) | Unresolved argument of pg#Pool |
| 92 | `PG-006` | [scripts/create-tenant.ts:81](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L81) | Unresolved argument of pg#Pool |
| 93 | `PG-006` | [scripts/create-tenant.ts:99](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L99) | Unresolved argument of pg#Pool |
| 94 | `PG-006` | [scripts/create-tenant.ts:127](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L127) | Unresolved argument of pg#Pool |
| 95 | `PG-006` | [scripts/migrate-streamer.ts:514](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L514) | Unresolved argument of pg#default.Pool |
| 96 | `PG-006` | [scripts/migrate-streamer.ts:518](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L518) | Unresolved argument of pg#default.Pool |
| 97 | `PG-006` | [scripts/migrate-streamer.ts:532](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L532) | Unresolved argument of pg#default.Pool |
| 98 | `PG-006` | [scripts/migrate-streamer.ts:533](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L533) | Unresolved argument of pg#default.Pool |
| 99 | `PG-006` | [scripts/migrate-streamer.ts:534](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L534) | Unresolved argument of pg#default.Pool |
| 100 | `PG-006` | [scripts/migrate-streamer.ts:535](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L535) | Unresolved argument of pg#default.Pool |
| 101 | `PG-006` | [scripts/migrate-streamer.ts:588](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L588) | Unresolved argument of pg#default.Pool |
| 102 | `PG-006` | [scripts/migrate-streamer.ts:598](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L598) | Unresolved argument of pg#default.Pool |
| 103 | `PG-006` | [scripts/migrate-streamer.ts:709](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L709) | Unresolved argument of pg#default.Pool |
| 104 | `PG-006` | [scripts/migrate-streamer.ts:737](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L737) | Unresolved argument of pg#default.Pool |
| 105 | `PG-006` | [scripts/migrate-streamer.ts:828](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L828) | Unresolved argument of pg#default.Pool |
| 106 | `PG-006` | [scripts/migrate-streamer.ts:838](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L838) | Unresolved argument of pg#default.Pool |
| 107 | `PG-006` | [scripts/migrate-streamer.ts:842](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L842) | Unresolved argument of pg#default.Pool |
| 108 | `PG-006` | [scripts/migrate-streamer.ts:843](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L843) | Unresolved argument of pg#default.Pool |
| 109 | `PG-006` | [scripts/migrate-streamer.ts:861](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L861) | Unresolved argument of pg#default.Pool |
| 110 | `PG-006` | [scripts/migrate-streamer.ts:862](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L862) | Unresolved argument of pg#default.Pool |
| 111 | `PG-006` | [scripts/migrate-streamer.ts:869](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L869) | Unresolved argument of pg#default.Pool |
| 112 | `PG-006` | [scripts/migrate-streamer.ts:892](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L892) | Unresolved argument of pg#default.Pool |
| 113 | `PG-006` | [scripts/migrate-streamer.ts:893](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L893) | Unresolved argument of pg#default.Pool |
| 114 | `PG-006` | [scripts/migrate-streamer.ts:897](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L897) | Unresolved argument of pg#default.Pool |
| 115 | `PG-006` | [scripts/migrate-streamer.ts:908](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L908) | Unresolved argument of pg#default.Pool |
| 116 | `PG-006` | [scripts/migrate-streamer.ts:934](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L934) | Unresolved argument of pg#default.Pool |
| 117 | `PG-006` | [scripts/migrate-streamer.ts:935](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L935) | Unresolved argument of pg#default.Pool |
| 118 | `PG-006` | [scripts/migrate-streamer.ts:936](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L936) | Unresolved argument of pg#default.Pool |
| 119 | `PG-006` | [scripts/migrate-streamer.ts:937](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L937) | Unresolved argument of pg#default.Pool |
| 120 | `PG-006` | [scripts/migrate-streamer.ts:938](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L938) | Unresolved argument of pg#default.Pool |
| 121 | `PG-006` | [scripts/migrate-streamer.ts:939](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L939) | Unresolved argument of pg#default.Pool |
| 122 | `PG-006` | [scripts/migrate-streamer.ts:952](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L952) | Unresolved argument of pg#default.Pool |
| 123 | `PG-006` | [scripts/migrate-streamer.ts:953](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L953) | Unresolved argument of pg#default.Pool |
| 124 | `PG-006` | [scripts/migrate-streamer.ts:954](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L954) | Unresolved argument of pg#default.Pool |
| 125 | `PG-006` | [scripts/migrate-streamer.ts:955](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L955) | Unresolved argument of pg#default.Pool |
| 126 | `PG-006` | [scripts/migrate-streamer.ts:956](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L956) | Unresolved argument of pg#default.Pool |
| 127 | `PG-006` | [scripts/migrate-streamer.ts:957](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L957) | Unresolved argument of pg#default.Pool |
| 128 | `PG-006` | [scripts/migrate-streamer.ts:958](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L958) | Unresolved argument of pg#default.Pool |
| 129 | `PG-006` | [scripts/migrate-streamer.ts:959](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L959) | Unresolved argument of pg#default.Pool |
| 130 | `PG-006` | [scripts/migrate-streamer.ts:962](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L962) | Unresolved argument of pg#default.Pool |
| 131 | `PG-008` | [scripts/create-tenant.ts:47](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L47) | Cannot verify pg#Pool text |
| 132 | `PG-008` | [scripts/create-tenant.ts:81](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L81) | Cannot verify pg#Pool text |
| 133 | `PG-008` | [scripts/create-tenant.ts:99](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L99) | Cannot verify pg#Pool text |
| 134 | `PG-008` | [scripts/create-tenant.ts:127](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L127) | Cannot verify pg#Pool text |
| 135 | `PG-008` | [scripts/migrate-streamer.ts:514](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L514) | Cannot verify pg#default.Pool text |
| 136 | `PG-008` | [scripts/migrate-streamer.ts:518](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L518) | Cannot verify pg#default.Pool text |
| 137 | `PG-008` | [scripts/migrate-streamer.ts:532](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L532) | Cannot verify pg#default.Pool text |
| 138 | `PG-008` | [scripts/migrate-streamer.ts:533](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L533) | Cannot verify pg#default.Pool text |
| 139 | `PG-008` | [scripts/migrate-streamer.ts:534](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L534) | Cannot verify pg#default.Pool text |
| 140 | `PG-008` | [scripts/migrate-streamer.ts:535](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L535) | Cannot verify pg#default.Pool text |
| 141 | `PG-008` | [scripts/migrate-streamer.ts:588](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L588) | Cannot verify pg#default.Pool text |
| 142 | `PG-008` | [scripts/migrate-streamer.ts:598](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L598) | Cannot verify pg#default.Pool text |
| 143 | `PG-008` | [scripts/migrate-streamer.ts:709](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L709) | Cannot verify pg#default.Pool text |
| 144 | `PG-008` | [scripts/migrate-streamer.ts:737](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L737) | Cannot verify pg#default.Pool text |
| 145 | `PG-008` | [scripts/migrate-streamer.ts:828](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L828) | Cannot verify pg#default.Pool text |
| 146 | `PG-008` | [scripts/migrate-streamer.ts:838](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L838) | Cannot verify pg#default.Pool text |
| 147 | `PG-008` | [scripts/migrate-streamer.ts:842](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L842) | Cannot verify pg#default.Pool text |
| 148 | `PG-008` | [scripts/migrate-streamer.ts:843](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L843) | Cannot verify pg#default.Pool text |
| 149 | `PG-008` | [scripts/migrate-streamer.ts:861](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L861) | Cannot verify pg#default.Pool text |
| 150 | `PG-008` | [scripts/migrate-streamer.ts:862](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L862) | Cannot verify pg#default.Pool text |
| 151 | `PG-008` | [scripts/migrate-streamer.ts:869](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L869) | Cannot verify pg#default.Pool text |
| 152 | `PG-008` | [scripts/migrate-streamer.ts:892](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L892) | Cannot verify pg#default.Pool text |
| 153 | `PG-008` | [scripts/migrate-streamer.ts:893](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L893) | Cannot verify pg#default.Pool text |
| 154 | `PG-008` | [scripts/migrate-streamer.ts:897](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L897) | Cannot verify pg#default.Pool text |
| 155 | `PG-008` | [scripts/migrate-streamer.ts:908](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L908) | Cannot verify pg#default.Pool text |
| 156 | `PG-008` | [scripts/migrate-streamer.ts:934](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L934) | Cannot verify pg#default.Pool text |
| 157 | `PG-008` | [scripts/migrate-streamer.ts:935](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L935) | Cannot verify pg#default.Pool text |
| 158 | `PG-008` | [scripts/migrate-streamer.ts:936](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L936) | Cannot verify pg#default.Pool text |
| 159 | `PG-008` | [scripts/migrate-streamer.ts:937](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L937) | Cannot verify pg#default.Pool text |
| 160 | `PG-008` | [scripts/migrate-streamer.ts:938](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L938) | Cannot verify pg#default.Pool text |
| 161 | `PG-008` | [scripts/migrate-streamer.ts:939](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L939) | Cannot verify pg#default.Pool text |
| 162 | `PG-008` | [scripts/migrate-streamer.ts:952](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L952) | Cannot verify pg#default.Pool text |
| 163 | `PG-008` | [scripts/migrate-streamer.ts:953](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L953) | Cannot verify pg#default.Pool text |
| 164 | `PG-008` | [scripts/migrate-streamer.ts:954](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L954) | Cannot verify pg#default.Pool text |
| 165 | `PG-008` | [scripts/migrate-streamer.ts:955](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L955) | Cannot verify pg#default.Pool text |
| 166 | `PG-008` | [scripts/migrate-streamer.ts:956](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L956) | Cannot verify pg#default.Pool text |
| 167 | `PG-008` | [scripts/migrate-streamer.ts:957](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L957) | Cannot verify pg#default.Pool text |
| 168 | `PG-008` | [scripts/migrate-streamer.ts:958](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L958) | Cannot verify pg#default.Pool text |
| 169 | `PG-008` | [scripts/migrate-streamer.ts:959](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L959) | Cannot verify pg#default.Pool text |
| 170 | `PG-008` | [scripts/migrate-streamer.ts:962](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L962) | Cannot verify pg#default.Pool text |
| 171 | `PG-010` | [scripts/create-tenant.ts:47](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L47) | Unresolved argument of pg#Pool |
| 172 | `PG-010` | [scripts/create-tenant.ts:81](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L81) | Unresolved argument of pg#Pool |
| 173 | `PG-010` | [scripts/create-tenant.ts:99](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L99) | Unresolved argument of pg#Pool |
| 174 | `PG-010` | [scripts/create-tenant.ts:127](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L127) | Unresolved argument of pg#Pool |
| 175 | `PG-010` | [scripts/migrate-streamer.ts:514](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L514) | Unresolved argument of pg#default.Pool |
| 176 | `PG-010` | [scripts/migrate-streamer.ts:518](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L518) | Unresolved argument of pg#default.Pool |
| 177 | `PG-010` | [scripts/migrate-streamer.ts:532](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L532) | Unresolved argument of pg#default.Pool |
| 178 | `PG-010` | [scripts/migrate-streamer.ts:533](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L533) | Unresolved argument of pg#default.Pool |
| 179 | `PG-010` | [scripts/migrate-streamer.ts:534](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L534) | Unresolved argument of pg#default.Pool |
| 180 | `PG-010` | [scripts/migrate-streamer.ts:535](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L535) | Unresolved argument of pg#default.Pool |
| 181 | `PG-010` | [scripts/migrate-streamer.ts:588](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L588) | Unresolved argument of pg#default.Pool |
| 182 | `PG-010` | [scripts/migrate-streamer.ts:598](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L598) | Unresolved argument of pg#default.Pool |
| 183 | `PG-010` | [scripts/migrate-streamer.ts:709](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L709) | Unresolved argument of pg#default.Pool |
| 184 | `PG-010` | [scripts/migrate-streamer.ts:737](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L737) | Unresolved argument of pg#default.Pool |
| 185 | `PG-010` | [scripts/migrate-streamer.ts:828](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L828) | Unresolved argument of pg#default.Pool |
| 186 | `PG-010` | [scripts/migrate-streamer.ts:838](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L838) | Unresolved argument of pg#default.Pool |
| 187 | `PG-010` | [scripts/migrate-streamer.ts:842](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L842) | Unresolved argument of pg#default.Pool |
| 188 | `PG-010` | [scripts/migrate-streamer.ts:843](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L843) | Unresolved argument of pg#default.Pool |
| 189 | `PG-010` | [scripts/migrate-streamer.ts:861](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L861) | Unresolved argument of pg#default.Pool |
| 190 | `PG-010` | [scripts/migrate-streamer.ts:862](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L862) | Unresolved argument of pg#default.Pool |
| 191 | `PG-010` | [scripts/migrate-streamer.ts:869](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L869) | Unresolved argument of pg#default.Pool |
| 192 | `PG-010` | [scripts/migrate-streamer.ts:892](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L892) | Unresolved argument of pg#default.Pool |
| 193 | `PG-010` | [scripts/migrate-streamer.ts:893](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L893) | Unresolved argument of pg#default.Pool |
| 194 | `PG-010` | [scripts/migrate-streamer.ts:897](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L897) | Unresolved argument of pg#default.Pool |
| 195 | `PG-010` | [scripts/migrate-streamer.ts:908](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L908) | Unresolved argument of pg#default.Pool |
| 196 | `PG-010` | [scripts/migrate-streamer.ts:934](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L934) | Unresolved argument of pg#default.Pool |
| 197 | `PG-010` | [scripts/migrate-streamer.ts:935](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L935) | Unresolved argument of pg#default.Pool |
| 198 | `PG-010` | [scripts/migrate-streamer.ts:936](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L936) | Unresolved argument of pg#default.Pool |
| 199 | `PG-010` | [scripts/migrate-streamer.ts:937](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L937) | Unresolved argument of pg#default.Pool |
| 200 | `PG-010` | [scripts/migrate-streamer.ts:938](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L938) | Unresolved argument of pg#default.Pool |
| 201 | `PG-010` | [scripts/migrate-streamer.ts:939](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L939) | Unresolved argument of pg#default.Pool |
| 202 | `PG-010` | [scripts/migrate-streamer.ts:952](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L952) | Unresolved argument of pg#default.Pool |
| 203 | `PG-010` | [scripts/migrate-streamer.ts:953](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L953) | Unresolved argument of pg#default.Pool |
| 204 | `PG-010` | [scripts/migrate-streamer.ts:954](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L954) | Unresolved argument of pg#default.Pool |
| 205 | `PG-010` | [scripts/migrate-streamer.ts:955](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L955) | Unresolved argument of pg#default.Pool |
| 206 | `PG-010` | [scripts/migrate-streamer.ts:956](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L956) | Unresolved argument of pg#default.Pool |
| 207 | `PG-010` | [scripts/migrate-streamer.ts:957](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L957) | Unresolved argument of pg#default.Pool |
| 208 | `PG-010` | [scripts/migrate-streamer.ts:958](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L958) | Unresolved argument of pg#default.Pool |
| 209 | `PG-010` | [scripts/migrate-streamer.ts:959](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L959) | Unresolved argument of pg#default.Pool |
| 210 | `PG-010` | [scripts/migrate-streamer.ts:962](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L962) | Unresolved argument of pg#default.Pool |
| 211 | `PG-018` | [scripts/create-tenant.ts:48](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L48) | pg#Pool.end is guarded or defined by the project |
| 212 | `PG-018` | [scripts/create-tenant.ts:93](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L93) | pg#Pool.end is guarded or defined by the project |
| 213 | `PG-018` | [scripts/create-tenant.ts:101](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L101) | pg#Pool.end is guarded or defined by the project |
| 214 | `PG-018` | [scripts/create-tenant.ts:128](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L128) | pg#Pool.end is guarded or defined by the project |
| 215 | `PG-019` | [scripts/create-tenant.ts:47](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L47) | Unresolved argument of pg#Pool |
| 216 | `PG-019` | [scripts/create-tenant.ts:81](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L81) | Unresolved argument of pg#Pool |
| 217 | `PG-019` | [scripts/create-tenant.ts:99](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L99) | Unresolved argument of pg#Pool |
| 218 | `PG-019` | [scripts/create-tenant.ts:127](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/create-tenant.ts#L127) | Unresolved argument of pg#Pool |
| 219 | `PG-019` | [scripts/migrate-streamer.ts:514](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L514) | Unresolved argument of pg#default.Pool |
| 220 | `PG-019` | [scripts/migrate-streamer.ts:518](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L518) | Unresolved argument of pg#default.Pool |
| 221 | `PG-019` | [scripts/migrate-streamer.ts:532](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L532) | Unresolved argument of pg#default.Pool |
| 222 | `PG-019` | [scripts/migrate-streamer.ts:533](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L533) | Unresolved argument of pg#default.Pool |
| 223 | `PG-019` | [scripts/migrate-streamer.ts:534](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L534) | Unresolved argument of pg#default.Pool |
| 224 | `PG-019` | [scripts/migrate-streamer.ts:535](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L535) | Unresolved argument of pg#default.Pool |
| 225 | `PG-019` | [scripts/migrate-streamer.ts:588](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L588) | Unresolved argument of pg#default.Pool |
| 226 | `PG-019` | [scripts/migrate-streamer.ts:598](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L598) | Unresolved argument of pg#default.Pool |
| 227 | `PG-019` | [scripts/migrate-streamer.ts:709](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L709) | Unresolved argument of pg#default.Pool |
| 228 | `PG-019` | [scripts/migrate-streamer.ts:737](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L737) | Unresolved argument of pg#default.Pool |
| 229 | `PG-019` | [scripts/migrate-streamer.ts:828](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L828) | Unresolved argument of pg#default.Pool |
| 230 | `PG-019` | [scripts/migrate-streamer.ts:838](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L838) | Unresolved argument of pg#default.Pool |
| 231 | `PG-019` | [scripts/migrate-streamer.ts:842](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L842) | Unresolved argument of pg#default.Pool |
| 232 | `PG-019` | [scripts/migrate-streamer.ts:843](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L843) | Unresolved argument of pg#default.Pool |
| 233 | `PG-019` | [scripts/migrate-streamer.ts:861](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L861) | Unresolved argument of pg#default.Pool |
| 234 | `PG-019` | [scripts/migrate-streamer.ts:862](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L862) | Unresolved argument of pg#default.Pool |
| 235 | `PG-019` | [scripts/migrate-streamer.ts:869](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L869) | Unresolved argument of pg#default.Pool |
| 236 | `PG-019` | [scripts/migrate-streamer.ts:892](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L892) | Unresolved argument of pg#default.Pool |
| 237 | `PG-019` | [scripts/migrate-streamer.ts:893](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L893) | Unresolved argument of pg#default.Pool |
| 238 | `PG-019` | [scripts/migrate-streamer.ts:897](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L897) | Unresolved argument of pg#default.Pool |
| 239 | `PG-019` | [scripts/migrate-streamer.ts:908](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L908) | Unresolved argument of pg#default.Pool |
| 240 | `PG-019` | [scripts/migrate-streamer.ts:934](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L934) | Unresolved argument of pg#default.Pool |
| 241 | `PG-019` | [scripts/migrate-streamer.ts:935](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L935) | Unresolved argument of pg#default.Pool |
| 242 | `PG-019` | [scripts/migrate-streamer.ts:936](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L936) | Unresolved argument of pg#default.Pool |
| 243 | `PG-019` | [scripts/migrate-streamer.ts:937](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L937) | Unresolved argument of pg#default.Pool |
| 244 | `PG-019` | [scripts/migrate-streamer.ts:938](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L938) | Unresolved argument of pg#default.Pool |
| 245 | `PG-019` | [scripts/migrate-streamer.ts:939](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L939) | Unresolved argument of pg#default.Pool |
| 246 | `PG-019` | [scripts/migrate-streamer.ts:952](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L952) | Unresolved argument of pg#default.Pool |
| 247 | `PG-019` | [scripts/migrate-streamer.ts:953](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L953) | Unresolved argument of pg#default.Pool |
| 248 | `PG-019` | [scripts/migrate-streamer.ts:954](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L954) | Unresolved argument of pg#default.Pool |
| 249 | `PG-019` | [scripts/migrate-streamer.ts:955](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L955) | Unresolved argument of pg#default.Pool |
| 250 | `PG-019` | [scripts/migrate-streamer.ts:956](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L956) | Unresolved argument of pg#default.Pool |
| 251 | `PG-019` | [scripts/migrate-streamer.ts:957](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L957) | Unresolved argument of pg#default.Pool |
| 252 | `PG-019` | [scripts/migrate-streamer.ts:958](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L958) | Unresolved argument of pg#default.Pool |
| 253 | `PG-019` | [scripts/migrate-streamer.ts:959](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L959) | Unresolved argument of pg#default.Pool |
| 254 | `PG-019` | [scripts/migrate-streamer.ts:962](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L962) | Unresolved argument of pg#default.Pool |
| 255 | `PG-022` | [scripts/migrate-streamer.ts:1018](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L1018) | pg#default.Pool.end may run after the instance was ended |
| 256 | `PG-023` | [scripts/migrate-streamer.ts:822](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/scripts/migrate-streamer.ts#L822) | pg#default.Pool.release may run after the instance was ended |
| 257 | `PINO-001` | [src/utils/logger.ts:66](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/utils/logger.ts#L66) | A condition decides whether pino#default runs |
| 258 | `PINO-001` | [src/utils/logger.ts:79](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/utils/logger.ts#L79) | Cannot verify pino#default prettyPrint |
| 259 | `PINO-002` | [src/utils/logger.ts:66](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/utils/logger.ts#L66) | A condition decides whether pino#default runs |
| 260 | `PINO-002` | [src/utils/logger.ts:79](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/utils/logger.ts#L79) | Cannot verify pino#default customLevels |
| 261 | `PINO-003` | [src/utils/logger.ts:66](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/utils/logger.ts#L66) | A condition decides whether pino#default runs |
| 262 | `PINO-003` | [src/utils/logger.ts:79](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/utils/logger.ts#L79) | Cannot verify pino#default transport |
| 263 | `PINO-007` | [src/utils/logger.ts:66](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/utils/logger.ts#L66) | A condition decides whether pino#default runs |
| 264 | `PINO-007` | [src/utils/logger.ts:79](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/utils/logger.ts#L79) | Cannot verify pino#default transport.targets |
| 265 | `PINO-009` | [src/utils/logger.ts:66](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/utils/logger.ts#L66) | A condition decides whether pino#default runs |
| 266 | `PINO-009` | [src/utils/logger.ts:79](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/utils/logger.ts#L79) | Cannot verify pino#default mixin |
| 267 | `PINO-010` | [src/utils/logger.ts:66](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/utils/logger.ts#L66) | A condition decides whether pino#default runs |
| 268 | `PINO-010` | [src/utils/logger.ts:79](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/utils/logger.ts#L79) | Cannot verify pino#default levelComparison |
| 269 | `PINO-011` | [src/utils/logger.ts:66](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/utils/logger.ts#L66) | A condition decides whether pino#default runs |
| 270 | `PINO-011` | [src/utils/logger.ts:79](https://github.com/TimIsOverpowered/archive/blob/7beed991b753961bed98705271692e8c0608f22a/src/utils/logger.ts#L79) | Cannot verify pino#default redact.paths |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.0 | 0 | 104 | 246 | 0 |
| `zod` | 4.6.1 | 0 | 217 | 0 | 0 |
| `pino` | 10.3.1 | 0 | 1 | 14 | 0 |
| `fastify` | 5.12.3 | 0 | 8 | 0 | 0 |
| `ioredis` | 6.0.0 | 0 | 1 | 5 | 1 |
| `bullmq` | 6.3.4 | 0 | 1 | 4 | 0 |
| `kysely` | 0.29.5 | 0 | 3 | 1 | 0 |
| **Total** | | **0** | **335** | **270** | **1** |

<details>
<summary>Results by rule (45 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 3 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 2 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 2 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 2 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 2 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 2 | 0 | 0 |
| [`KYSELY-003`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/raw-builder/sql.ts#L429-L441) | 0 | 0 | 1 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 40 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 40 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 40 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 40 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 40 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 40 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 2 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 2 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 6 | 4 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 40 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 42 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 9 | 1 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 2 | 1 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 2 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 2 | 0 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 2 | 0 |
| [`PINO-006`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 1 | 0 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 2 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 2 | 0 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 2 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 2 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 31 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 17 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 163 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 31 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@fastify/compress`, `@fastify/cors`, `@fastify/helmet`, `@fastify/swagger`, `@fastify/swagger-ui`, `@types/bcrypt`, `@types/ioredis-mock`, `@types/node`, `@types/pg`, `bcrypt`, `cheerio`, `commander`, `concurrently`, `cross-env`, `dayjs`, `dotenv`, `googleapis`, `hls-parser`, `impit`, `ioredis-mock`, `ipaddr.js`, `knip`, `lru-cache`, `open`, `p-limit`, `pino-pretty`, `rate-limiter-flexible`, `tsx`, `typescript`, `undici`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/TimIsOverpowered/archive.git
cd archive
git checkout 7beed991b753961bed98705271692e8c0608f22a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

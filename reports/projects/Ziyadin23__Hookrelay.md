# Ziyadin23/Hookrelay

The scan reported no problems. 91 of the 620 checks stayed open.

| | |
|---|---|
| Project | [Ziyadin23/Hookrelay](https://github.com/Ziyadin23/Hookrelay), "Open-source webhook delivery service: signed, retried, at-least-once." |
| Commit | [`ab64f22`](https://github.com/Ziyadin23/Hookrelay/tree/ab64f22eb241a431ccd81b8731f5ecf859f0092e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 205 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 620 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 328 | The code follows the rule |
| Open | 91 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 201 | The rule does not concern this place or the installed version |
| **Total** | **620** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Ziyadin23__Hookrelay.csv](Ziyadin23__Hookrelay.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 35 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 20 | Another function builds it. |
| The rendered output cannot be read | 12 | It comes from other components or from a condition. |
| **Total** | **91** | |

<details>
<summary>All 91 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-013` | [test/maintenance-isolation.e2e-spec.ts:38](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/test/maintenance-isolation.e2e-spec.ts#L38) | Cannot verify bullmq#Queue pattern, every |
| 2 | `NEST-CIRC-002` | [src/redis/redis.module.ts:38](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/redis/redis.module.ts#L38) | Unresolved factory cycle |
| 3 | `NEST-CIRC-002` | [src/redis/redis.module.ts:38](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/redis/redis.module.ts#L38) | Unresolved factory cycle |
| 4 | `NEST-CIRC-003` | [src/redis/redis.module.ts:38](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/redis/redis.module.ts#L38) | Unresolved factory cycle |
| 5 | `NEST-CIRC-003` | [src/redis/redis.module.ts:38](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/redis/redis.module.ts#L38) | Unresolved factory cycle |
| 6 | `NEST-DI-001` | [src/redis/redis.module.ts:40](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/redis/redis.module.ts#L40) | unavailable value ConfigService at src/redis/redis.module.ts:40 |
| 7 | `NEST-DI-001` | [src/redis/redis.module.ts:40](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/redis/redis.module.ts#L40) | unavailable value ConfigService at src/redis/redis.module.ts:40 |
| 8 | `NEST-DI-006` | [src/auth/admin.guard.ts:17](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/auth/admin.guard.ts#L17) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/delivery/delivery-attempt.service.ts:166](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/delivery/delivery-attempt.service.ts#L166) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/delivery/delivery.processor.ts:26](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/delivery/delivery.processor.ts#L26) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/delivery/maintenance.processor.ts:27](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/delivery/maintenance.processor.ts#L27) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/delivery/retention.processor.ts:26](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/delivery/retention.processor.ts#L26) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/delivery/retention.ts:90](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/delivery/retention.ts#L90) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/endpoints/endpoints.service.ts:77](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/endpoints/endpoints.service.ts#L77) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/prisma/prisma.service.ts:22](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/prisma/prisma.service.ts#L22) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [src/prisma/prisma.service.ts:22](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/prisma/prisma.service.ts#L22) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/queue/delivery-queue.ts:18](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/delivery-queue.ts#L18) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/queue/delivery-queue.ts:18](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/delivery-queue.ts#L18) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/rate-limit/ingest-rate-limiter.ts:73](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/rate-limit/ingest-rate-limiter.ts#L73) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/redis/redis.module.ts:40](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/redis/redis.module.ts#L40) | unavailable value ConfigService at src/redis/redis.module.ts:40 |
| 21 | `NEST-DI-006` | [src/redis/redis.module.ts:40](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/redis/redis.module.ts#L40) | unavailable value ConfigService at src/redis/redis.module.ts:40 |
| 22 | `NEST-DI-006` | [src/security/url-policy.ts:70](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/security/url-policy.ts#L70) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [src/security/url-policy.ts:70](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/security/url-policy.ts#L70) | Unsupported or implicit key |
| 24 | `NEST-DI-009` | [src/redis/redis.module.ts:40](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/redis/redis.module.ts#L40) | unavailable value ConfigService at src/redis/redis.module.ts:40 |
| 25 | `NEST-DI-009` | [src/redis/redis.module.ts:40](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/redis/redis.module.ts#L40) | unavailable value ConfigService at src/redis/redis.module.ts:40 |
| 26 | `NEST-MOD-001` | [src/config/config.module.ts:7](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/config/config.module.ts#L7) | Unresolved import marker |
| 27 | `NEST-MOD-001` | [src/config/config.module.ts:7](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/config/config.module.ts#L7) | Unresolved import marker |
| 28 | `NEST-MOD-001` | [src/logging/logging.module.ts:20](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/logging/logging.module.ts#L20) | Unresolved import marker |
| 29 | `NEST-MOD-001` | [src/logging/logging.module.ts:20](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/logging/logging.module.ts#L20) | Unresolved import marker |
| 30 | `NEST-MOD-001` | [src/queue/queue.module.ts:35](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L35) | Unresolved import marker |
| 31 | `NEST-MOD-001` | [src/queue/queue.module.ts:35](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L35) | Unresolved import marker |
| 32 | `NEST-MOD-001` | [src/queue/queue.module.ts:64](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L64) | Unresolved import marker |
| 33 | `NEST-MOD-001` | [src/queue/queue.module.ts:64](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L64) | Unresolved import marker |
| 34 | `NEST-MOD-002` | [src/config/config.module.ts:7](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/config/config.module.ts#L7) | Unresolved import marker |
| 35 | `NEST-MOD-002` | [src/config/config.module.ts:7](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/config/config.module.ts#L7) | Unresolved import marker |
| 36 | `NEST-MOD-002` | [src/logging/logging.module.ts:20](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/logging/logging.module.ts#L20) | Unresolved import marker |
| 37 | `NEST-MOD-002` | [src/logging/logging.module.ts:20](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/logging/logging.module.ts#L20) | Unresolved import marker |
| 38 | `NEST-MOD-002` | [src/queue/queue.module.ts:35](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L35) | Unresolved import marker |
| 39 | `NEST-MOD-002` | [src/queue/queue.module.ts:35](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L35) | Unresolved import marker |
| 40 | `NEST-MOD-002` | [src/queue/queue.module.ts:64](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L64) | Unresolved import marker |
| 41 | `NEST-MOD-002` | [src/queue/queue.module.ts:64](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L64) | Unresolved import marker |
| 42 | `NEST-MOD-003` | [src/config/config.module.ts:7](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/config/config.module.ts#L7) | Unresolved import marker |
| 43 | `NEST-MOD-003` | [src/config/config.module.ts:7](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/config/config.module.ts#L7) | Unresolved import marker |
| 44 | `NEST-MOD-003` | [src/logging/logging.module.ts:20](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/logging/logging.module.ts#L20) | Unresolved import marker |
| 45 | `NEST-MOD-003` | [src/logging/logging.module.ts:20](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/logging/logging.module.ts#L20) | Unresolved import marker |
| 46 | `NEST-MOD-003` | [src/queue/queue.module.ts:35](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L35) | Unresolved import marker |
| 47 | `NEST-MOD-003` | [src/queue/queue.module.ts:35](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L35) | Unresolved import marker |
| 48 | `NEST-MOD-003` | [src/queue/queue.module.ts:64](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L64) | Unresolved import marker |
| 49 | `NEST-MOD-003` | [src/queue/queue.module.ts:64](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L64) | Unresolved import marker |
| 50 | `NEST-MOD-004` | [src/config/config.module.ts:7](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/config/config.module.ts#L7) | Unresolved collection entry |
| 51 | `NEST-MOD-004` | [src/config/config.module.ts:7](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/config/config.module.ts#L7) | Unresolved collection entry |
| 52 | `NEST-MOD-004` | [src/logging/logging.module.ts:20](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/logging/logging.module.ts#L20) | Unresolved collection entry |
| 53 | `NEST-MOD-004` | [src/logging/logging.module.ts:20](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/logging/logging.module.ts#L20) | Unresolved collection entry |
| 54 | `NEST-MOD-004` | [src/queue/queue.module.ts:35](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L35) | Unresolved collection entry |
| 55 | `NEST-MOD-004` | [src/queue/queue.module.ts:35](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L35) | Unresolved collection entry |
| 56 | `NEST-MOD-004` | [src/queue/queue.module.ts:64](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L64) | Unresolved collection entry |
| 57 | `NEST-MOD-004` | [src/queue/queue.module.ts:64](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L64) | Unresolved collection entry |
| 58 | `NEST-MOD-005` | [src/config/config.module.ts:7](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/config/config.module.ts#L7) | Unresolved collection entry |
| 59 | `NEST-MOD-005` | [src/config/config.module.ts:7](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/config/config.module.ts#L7) | Unresolved collection entry |
| 60 | `NEST-MOD-005` | [src/logging/logging.module.ts:20](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/logging/logging.module.ts#L20) | Unresolved collection entry |
| 61 | `NEST-MOD-005` | [src/logging/logging.module.ts:20](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/logging/logging.module.ts#L20) | Unresolved collection entry |
| 62 | `NEST-MOD-005` | [src/queue/queue.module.ts:35](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L35) | Unresolved collection entry |
| 63 | `NEST-MOD-005` | [src/queue/queue.module.ts:35](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L35) | Unresolved collection entry |
| 64 | `NEST-MOD-005` | [src/queue/queue.module.ts:64](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L64) | Unresolved collection entry |
| 65 | `NEST-MOD-005` | [src/queue/queue.module.ts:64](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L64) | Unresolved collection entry |
| 66 | `NEST-MOD-008` | [src/queue/queue.module.ts:42](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L42) | Unresolved collection entry |
| 67 | `NEST-MOD-008` | [src/queue/queue.module.ts:42](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L42) | Unresolved collection entry |
| 68 | `NEST-MOD-009` | [src/queue/queue.module.ts:42](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L42) | Unresolved local export token |
| 69 | `NEST-MOD-009` | [src/queue/queue.module.ts:42](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/queue/queue.module.ts#L42) | Unresolved local export token |
| 70 | `NEST-QUEUE-004` | [src/delivery/maintenance.processor.ts:27](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/delivery/maintenance.processor.ts#L27) | Unproven registration of "maintenance" in MaintenanceProcessor |
| 71 | `NEST-QUEUE-004` | [src/delivery/retention.processor.ts:26](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/src/delivery/retention.processor.ts#L26) | Unproven registration of "retention" in RetentionProcessor |
| 72 | `NEXT-FETCH-001` | [dashboard/app/endpoints/\[id\]/page.tsx:1](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/dashboard/app/endpoints/%5Bid%5D/page.tsx#L1) | Unresolved view entry |
| 73 | `NEXT-FETCH-001` | [dashboard/app/endpoints/page.tsx:1](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/dashboard/app/endpoints/page.tsx#L1) | Unresolved view entry |
| 74 | `NEXT-FETCH-001` | [dashboard/app/events/\[id\]/page.tsx:1](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/dashboard/app/events/%5Bid%5D/page.tsx#L1) | Unresolved view entry |
| 75 | `NEXT-FETCH-001` | [dashboard/app/events/page.tsx:1](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/dashboard/app/events/page.tsx#L1) | Unresolved view entry |
| 76 | `NEXT-LINK-001` | [dashboard/components/InvalidListParams.tsx:11](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/dashboard/components/InvalidListParams.tsx#L11) | Cannot verify next/link#default href, as |
| 77 | `NEXT-RSC-001` | [dashboard/app/endpoints/\[id\]/page.tsx:1](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/dashboard/app/endpoints/%5Bid%5D/page.tsx#L1) | Unresolved view entry |
| 78 | `NEXT-RSC-001` | [dashboard/app/endpoints/page.tsx:1](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/dashboard/app/endpoints/page.tsx#L1) | Unresolved view entry |
| 79 | `NEXT-RSC-001` | [dashboard/app/events/\[id\]/page.tsx:1](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/dashboard/app/events/%5Bid%5D/page.tsx#L1) | Unresolved view entry |
| 80 | `NEXT-RSC-001` | [dashboard/app/events/page.tsx:1](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/dashboard/app/events/page.tsx#L1) | Unresolved view entry |
| 81 | `NEXT-SCRIPT-001` | [dashboard/app/endpoints/\[id\]/page.tsx:1](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/dashboard/app/endpoints/%5Bid%5D/page.tsx#L1) | Unresolved view entry |
| 82 | `NEXT-SCRIPT-001` | [dashboard/app/endpoints/page.tsx:1](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/dashboard/app/endpoints/page.tsx#L1) | Unresolved view entry |
| 83 | `NEXT-SCRIPT-001` | [dashboard/app/events/\[id\]/page.tsx:1](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/dashboard/app/events/%5Bid%5D/page.tsx#L1) | Unresolved view entry |
| 84 | `NEXT-SCRIPT-001` | [dashboard/app/events/page.tsx:1](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/dashboard/app/events/page.tsx#L1) | Unresolved view entry |
| 85 | `PG-001` | [scripts/setup-worktree.ts:148](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/scripts/setup-worktree.ts#L148) | A condition decides whether pg#Client runs |
| 86 | `PG-004` | [scripts/setup-worktree.ts:148](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/scripts/setup-worktree.ts#L148) | A condition decides whether pg#Client runs |
| 87 | `PG-006` | [scripts/setup-worktree.ts:148](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/scripts/setup-worktree.ts#L148) | A condition decides whether pg#Client runs |
| 88 | `PG-008` | [scripts/setup-worktree.ts:148](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/scripts/setup-worktree.ts#L148) | A condition decides whether pg#Client runs |
| 89 | `PG-010` | [scripts/setup-worktree.ts:148](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/scripts/setup-worktree.ts#L148) | A condition decides whether pg#Client runs |
| 90 | `PG-011` | [scripts/setup-worktree.ts:95](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/scripts/setup-worktree.ts#L95) | Cannot verify pg#Client sslnegotiation |
| 91 | `REACT-012` | [dashboard/components/ActionForm.tsx:26](https://github.com/Ziyadin23/Hookrelay/blob/ab64f22eb241a431ccd81b8731f5ecf859f0092e/dashboard/components/ActionForm.tsx#L26) | Unresolved argument of react#useActionState |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 234 | 68 | 24 |
| `next` | 16.5.1 | 0 | 57 | 13 | 134 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 38 |
| `pg` | 8.23.1 | 0 | 17 | 6 | 3 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 3 | 2 | 0 |
| `bullmq` | 6.7.13 | 0 | 4 | 1 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 4 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 0 | 1 |
| `react` | 19.3.1 | 0 | 2 | 1 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 1 | 0 | 1 |
| `supertest` | 7.3.2 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 1 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **328** | **91** | **201** |

<details>
<summary>Results by rule (84 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 1 | 0 | 0 |
| [`BULLMQ-012`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L137-L141) | 0 | 1 | 0 | 0 |
| [`BULLMQ-013`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L143-L147) | 0 | 0 | 1 | 0 |
| [`BULLMQ-014`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L149-L153) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 6 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 6 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 6 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 6 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 6 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 6 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 2 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 4 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 2 | 2 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 41 | 16 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 55 | 2 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 4 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 10 | 8 | 8 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 10 | 8 | 8 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 10 | 8 | 8 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 18 | 8 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 18 | 8 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 30 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 4 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 14 | 2 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 2 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 9 | 0 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 1 | 2 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 4 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 3 | 0 | 52 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 5 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 55 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 12 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 4 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 3 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 15 | 1 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 6 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 19 | 4 | 0 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 6 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 4 | 0 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 2 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 2 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 3 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 2 | 1 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 1 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 3 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ioredis` 5.11.1 (rules cover 6.x).
- **No matching code.** The rules for `pino`, `react-dom`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@prisma/adapter-pg`, `@types/express`, `@types/jest`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `class-transformer`, `class-validator`, `dotenv`, `jest`, `nestjs-pino`, `oxlint`, `oxlint-tsgolint`, `pino-http`, `pino-pretty`, `prettier`, `prisma`, `reflect-metadata`, `server-only`, `standardwebhooks`, `ts-jest`, `typescript`, `undici`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Ziyadin23/Hookrelay.git
cd Hookrelay
git checkout ab64f22eb241a431ccd81b8731f5ecf859f0092e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

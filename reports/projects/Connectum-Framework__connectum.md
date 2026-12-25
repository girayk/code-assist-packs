# Connectum-Framework/connectum

The scan reported no problems. 118 of the 234 checks stayed open.

| | |
|---|---|
| Project | [Connectum-Framework/connectum](https://github.com/Connectum-Framework/connectum), "Connectum framework development workspace for Node.js 26+" |
| Commit | [`6e76bd7`](https://github.com/Connectum-Framework/connectum/tree/6e76bd7c40df13ab75f7427aef64d5b57501e39c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 833 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 234 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 104 | The code follows the rule |
| Open | 118 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 12 | The rule does not concern this place or the installed version |
| **Total** | **234** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Connectum-Framework__connectum.csv](Connectum-Framework__connectum.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 110 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| **Total** | **118** | |

<details>
<summary>All 118 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-002` | [packages/events-redis/tests/integration/AckAfterUnsubscribe.integration.test.ts:81](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/AckAfterUnsubscribe.integration.test.ts#L81) | Unresolved argument of ioredis#Redis |
| 2 | `IOREDIS-002` | [packages/events-redis/tests/integration/RedisAdapter.integration.test.ts:107](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisAdapter.integration.test.ts#L107) | Unresolved argument of ioredis#Redis |
| 3 | `IOREDIS-002` | [packages/events-redis/tests/integration/RedisAdapter.integration.test.ts:113](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisAdapter.integration.test.ts#L113) | Unresolved argument of ioredis#Redis |
| 4 | `IOREDIS-002` | [packages/events-redis/tests/integration/RedisAdapter.integration.test.ts:123](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisAdapter.integration.test.ts#L123) | Unresolved argument of ioredis#Redis |
| 5 | `IOREDIS-002` | [packages/events-redis/tests/integration/RedisBrokerContract.integration.test.ts:54](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisBrokerContract.integration.test.ts#L54) | Unresolved argument of ioredis#Redis |
| 6 | `IOREDIS-002` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:107](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L107) | Unresolved argument of ioredis#Redis |
| 7 | `IOREDIS-002` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:151](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L151) | Unresolved argument of ioredis#Redis |
| 8 | `IOREDIS-002` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:179](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L179) | Unresolved argument of ioredis#Redis |
| 9 | `IOREDIS-002` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:193](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L193) | Unresolved argument of ioredis#Redis |
| 10 | `IOREDIS-002` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:41](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L41) | Unresolved argument of ioredis#Redis |
| 11 | `IOREDIS-002` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:48](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L48) | Unresolved argument of ioredis#Redis |
| 12 | `IOREDIS-002` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:133](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L133) | Unresolved argument of ioredis#Redis |
| 13 | `IOREDIS-002` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:195](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L195) | Unresolved argument of ioredis#Redis |
| 14 | `IOREDIS-002` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:255](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L255) | Unresolved argument of ioredis#Redis |
| 15 | `IOREDIS-002` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:259](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L259) | Unresolved argument of ioredis#Redis |
| 16 | `IOREDIS-009` | [packages/events-redis/src/RedisAdapter.ts:129](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/src/RedisAdapter.ts#L129) | A condition decides whether ioredis#Redis runs |
| 17 | `IOREDIS-009` | [packages/events-redis/src/RedisAdapter.ts:131](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/src/RedisAdapter.ts#L131) | Cannot verify ioredis#Redis protocol |
| 18 | `IOREDIS-009` | [packages/events-redis/tests/integration/AbortReception.integration.test.ts:53](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/AbortReception.integration.test.ts#L53) | Cannot verify ioredis#Redis protocol |
| 19 | `IOREDIS-009` | [packages/events-redis/tests/integration/AckAfterUnsubscribe.integration.test.ts:45](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/AckAfterUnsubscribe.integration.test.ts#L45) | Cannot verify ioredis#Redis protocol |
| 20 | `IOREDIS-009` | [packages/events-redis/tests/integration/RedisAdapter.integration.test.ts:73](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisAdapter.integration.test.ts#L73) | Cannot verify ioredis#Redis protocol |
| 21 | `IOREDIS-009` | [packages/events-redis/tests/integration/RedisBrokerContract.integration.test.ts:63](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisBrokerContract.integration.test.ts#L63) | Cannot verify ioredis#Redis protocol |
| 22 | `IOREDIS-009` | [packages/events-redis/tests/integration/RedisConnectTimeout.integration.test.ts:45](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisConnectTimeout.integration.test.ts#L45) | Cannot verify ioredis#Redis protocol |
| 23 | `IOREDIS-009` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:73](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L73) | Cannot verify ioredis#Redis protocol |
| 24 | `IOREDIS-009` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:131](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L131) | Cannot verify ioredis#Redis protocol |
| 25 | `IOREDIS-009` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:168](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L168) | Cannot verify ioredis#Redis protocol |
| 26 | `IOREDIS-009` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:89](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L89) | Cannot verify ioredis#Redis protocol |
| 27 | `IOREDIS-009` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:168](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L168) | Cannot verify ioredis#Redis protocol |
| 28 | `IOREDIS-009` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:230](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L230) | Cannot verify ioredis#Redis protocol |
| 29 | `IOREDIS-009` | [packages/events-redis/tests/integration/RedisReclaimWindow.integration.test.ts:98](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaimWindow.integration.test.ts#L98) | Cannot verify ioredis#Redis protocol |
| 30 | `IOREDIS-009` | [packages/events-redis/tests/integration/RelayDuringStop.integration.test.ts:59](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RelayDuringStop.integration.test.ts#L59) | Cannot verify ioredis#Redis protocol |
| 31 | `IOREDIS-009` | [packages/events-redis/tests/integration/RelayDuringStop.integration.test.ts:130](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RelayDuringStop.integration.test.ts#L130) | Cannot verify ioredis#Redis protocol |
| 32 | `IOREDIS-009` | [packages/events-redis/tests/integration/empty-segment-topics.test.ts:27](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/empty-segment-topics.test.ts#L27) | Cannot verify ioredis#Redis protocol |
| 33 | `IOREDIS-010` | [packages/events-redis/src/RedisAdapter.ts:129](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/src/RedisAdapter.ts#L129) | A condition decides whether ioredis#Redis runs |
| 34 | `IOREDIS-010` | [packages/events-redis/src/RedisAdapter.ts:131](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/src/RedisAdapter.ts#L131) | Cannot verify ioredis#Redis sentinels |
| 35 | `IOREDIS-010` | [packages/events-redis/tests/integration/AbortReception.integration.test.ts:53](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/AbortReception.integration.test.ts#L53) | Cannot verify ioredis#Redis sentinels |
| 36 | `IOREDIS-010` | [packages/events-redis/tests/integration/AckAfterUnsubscribe.integration.test.ts:45](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/AckAfterUnsubscribe.integration.test.ts#L45) | Cannot verify ioredis#Redis sentinels |
| 37 | `IOREDIS-010` | [packages/events-redis/tests/integration/RedisAdapter.integration.test.ts:73](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisAdapter.integration.test.ts#L73) | Cannot verify ioredis#Redis sentinels |
| 38 | `IOREDIS-010` | [packages/events-redis/tests/integration/RedisBrokerContract.integration.test.ts:63](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisBrokerContract.integration.test.ts#L63) | Cannot verify ioredis#Redis sentinels |
| 39 | `IOREDIS-010` | [packages/events-redis/tests/integration/RedisConnectTimeout.integration.test.ts:45](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisConnectTimeout.integration.test.ts#L45) | Cannot verify ioredis#Redis sentinels |
| 40 | `IOREDIS-010` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:73](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L73) | Cannot verify ioredis#Redis sentinels |
| 41 | `IOREDIS-010` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:131](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L131) | Cannot verify ioredis#Redis sentinels |
| 42 | `IOREDIS-010` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:168](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L168) | Cannot verify ioredis#Redis sentinels |
| 43 | `IOREDIS-010` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:89](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L89) | Cannot verify ioredis#Redis sentinels |
| 44 | `IOREDIS-010` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:168](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L168) | Cannot verify ioredis#Redis sentinels |
| 45 | `IOREDIS-010` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:230](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L230) | Cannot verify ioredis#Redis sentinels |
| 46 | `IOREDIS-010` | [packages/events-redis/tests/integration/RedisReclaimWindow.integration.test.ts:98](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaimWindow.integration.test.ts#L98) | Cannot verify ioredis#Redis sentinels |
| 47 | `IOREDIS-010` | [packages/events-redis/tests/integration/RelayDuringStop.integration.test.ts:59](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RelayDuringStop.integration.test.ts#L59) | Cannot verify ioredis#Redis sentinels |
| 48 | `IOREDIS-010` | [packages/events-redis/tests/integration/RelayDuringStop.integration.test.ts:130](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RelayDuringStop.integration.test.ts#L130) | Cannot verify ioredis#Redis sentinels |
| 49 | `IOREDIS-010` | [packages/events-redis/tests/integration/empty-segment-topics.test.ts:27](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/empty-segment-topics.test.ts#L27) | Cannot verify ioredis#Redis sentinels |
| 50 | `IOREDIS-011` | [packages/events-redis/src/RedisAdapter.ts:129](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/src/RedisAdapter.ts#L129) | A condition decides whether ioredis#Redis runs |
| 51 | `IOREDIS-011` | [packages/events-redis/src/RedisAdapter.ts:131](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/src/RedisAdapter.ts#L131) | Cannot verify ioredis#Redis name |
| 52 | `IOREDIS-011` | [packages/events-redis/tests/integration/RedisConnectTimeout.integration.test.ts:45](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisConnectTimeout.integration.test.ts#L45) | Cannot verify ioredis#Redis name |
| 53 | `IOREDIS-011` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:73](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L73) | Cannot verify ioredis#Redis name |
| 54 | `IOREDIS-011` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:131](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L131) | Cannot verify ioredis#Redis name |
| 55 | `IOREDIS-011` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:168](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L168) | Cannot verify ioredis#Redis name |
| 56 | `IOREDIS-011` | [packages/events-redis/tests/integration/empty-segment-topics.test.ts:27](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/empty-segment-topics.test.ts#L27) | Cannot verify ioredis#Redis name |
| 57 | `IOREDIS-016` | [packages/events-redis/src/RedisAdapter.ts:129](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/src/RedisAdapter.ts#L129) | A condition decides whether ioredis#Redis runs |
| 58 | `IOREDIS-016` | [packages/events-redis/src/RedisAdapter.ts:131](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/src/RedisAdapter.ts#L131) | Cannot verify ioredis#Redis retryStrategy |
| 59 | `IOREDIS-016` | [packages/events-redis/tests/integration/AbortReception.integration.test.ts:53](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/AbortReception.integration.test.ts#L53) | Cannot verify ioredis#Redis retryStrategy |
| 60 | `IOREDIS-016` | [packages/events-redis/tests/integration/AckAfterUnsubscribe.integration.test.ts:45](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/AckAfterUnsubscribe.integration.test.ts#L45) | Cannot verify ioredis#Redis retryStrategy |
| 61 | `IOREDIS-016` | [packages/events-redis/tests/integration/RedisAdapter.integration.test.ts:73](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisAdapter.integration.test.ts#L73) | Cannot verify ioredis#Redis retryStrategy |
| 62 | `IOREDIS-016` | [packages/events-redis/tests/integration/RedisBrokerContract.integration.test.ts:63](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisBrokerContract.integration.test.ts#L63) | Cannot verify ioredis#Redis retryStrategy |
| 63 | `IOREDIS-016` | [packages/events-redis/tests/integration/RedisConnectTimeout.integration.test.ts:45](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisConnectTimeout.integration.test.ts#L45) | Cannot verify ioredis#Redis retryStrategy |
| 64 | `IOREDIS-016` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:73](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L73) | Cannot verify ioredis#Redis retryStrategy |
| 65 | `IOREDIS-016` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:131](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L131) | Cannot verify ioredis#Redis retryStrategy |
| 66 | `IOREDIS-016` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:168](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L168) | Cannot verify ioredis#Redis retryStrategy |
| 67 | `IOREDIS-016` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:89](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L89) | Cannot verify ioredis#Redis retryStrategy |
| 68 | `IOREDIS-016` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:168](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L168) | Cannot verify ioredis#Redis retryStrategy |
| 69 | `IOREDIS-016` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:230](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L230) | Cannot verify ioredis#Redis retryStrategy |
| 70 | `IOREDIS-016` | [packages/events-redis/tests/integration/RedisReclaimWindow.integration.test.ts:98](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaimWindow.integration.test.ts#L98) | Cannot verify ioredis#Redis retryStrategy |
| 71 | `IOREDIS-016` | [packages/events-redis/tests/integration/RelayDuringStop.integration.test.ts:59](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RelayDuringStop.integration.test.ts#L59) | Cannot verify ioredis#Redis retryStrategy |
| 72 | `IOREDIS-016` | [packages/events-redis/tests/integration/RelayDuringStop.integration.test.ts:130](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RelayDuringStop.integration.test.ts#L130) | Cannot verify ioredis#Redis retryStrategy |
| 73 | `IOREDIS-016` | [packages/events-redis/tests/integration/empty-segment-topics.test.ts:27](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/empty-segment-topics.test.ts#L27) | Cannot verify ioredis#Redis retryStrategy |
| 74 | `IOREDIS-017` | [packages/events-redis/src/RedisAdapter.ts:129](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/src/RedisAdapter.ts#L129) | A condition decides whether ioredis#Redis runs |
| 75 | `IOREDIS-017` | [packages/events-redis/src/RedisAdapter.ts:131](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/src/RedisAdapter.ts#L131) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 76 | `IOREDIS-017` | [packages/events-redis/tests/integration/AbortReception.integration.test.ts:53](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/AbortReception.integration.test.ts#L53) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 77 | `IOREDIS-017` | [packages/events-redis/tests/integration/AckAfterUnsubscribe.integration.test.ts:45](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/AckAfterUnsubscribe.integration.test.ts#L45) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 78 | `IOREDIS-017` | [packages/events-redis/tests/integration/RedisAdapter.integration.test.ts:73](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisAdapter.integration.test.ts#L73) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 79 | `IOREDIS-017` | [packages/events-redis/tests/integration/RedisBrokerContract.integration.test.ts:63](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisBrokerContract.integration.test.ts#L63) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 80 | `IOREDIS-017` | [packages/events-redis/tests/integration/RedisConnectTimeout.integration.test.ts:45](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisConnectTimeout.integration.test.ts#L45) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 81 | `IOREDIS-017` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:73](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L73) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 82 | `IOREDIS-017` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:131](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L131) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 83 | `IOREDIS-017` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:168](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L168) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 84 | `IOREDIS-017` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:89](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L89) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 85 | `IOREDIS-017` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:168](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L168) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 86 | `IOREDIS-017` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:230](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L230) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 87 | `IOREDIS-017` | [packages/events-redis/tests/integration/RedisReclaimWindow.integration.test.ts:98](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaimWindow.integration.test.ts#L98) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 88 | `IOREDIS-017` | [packages/events-redis/tests/integration/RelayDuringStop.integration.test.ts:59](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RelayDuringStop.integration.test.ts#L59) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 89 | `IOREDIS-017` | [packages/events-redis/tests/integration/RelayDuringStop.integration.test.ts:130](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RelayDuringStop.integration.test.ts#L130) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 90 | `IOREDIS-017` | [packages/events-redis/tests/integration/empty-segment-topics.test.ts:27](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/empty-segment-topics.test.ts#L27) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 91 | `IOREDIS-019` | [packages/events-redis/src/RedisAdapter.ts:129](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/src/RedisAdapter.ts#L129) | A condition decides whether ioredis#Redis runs |
| 92 | `IOREDIS-019` | [packages/events-redis/src/RedisAdapter.ts:131](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/src/RedisAdapter.ts#L131) | Cannot verify ioredis#Redis himportFieldsets |
| 93 | `IOREDIS-019` | [packages/events-redis/tests/integration/AbortReception.integration.test.ts:53](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/AbortReception.integration.test.ts#L53) | Cannot verify ioredis#Redis himportFieldsets |
| 94 | `IOREDIS-019` | [packages/events-redis/tests/integration/AckAfterUnsubscribe.integration.test.ts:45](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/AckAfterUnsubscribe.integration.test.ts#L45) | Cannot verify ioredis#Redis himportFieldsets |
| 95 | `IOREDIS-019` | [packages/events-redis/tests/integration/RedisAdapter.integration.test.ts:73](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisAdapter.integration.test.ts#L73) | Cannot verify ioredis#Redis himportFieldsets |
| 96 | `IOREDIS-019` | [packages/events-redis/tests/integration/RedisBrokerContract.integration.test.ts:63](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisBrokerContract.integration.test.ts#L63) | Cannot verify ioredis#Redis himportFieldsets |
| 97 | `IOREDIS-019` | [packages/events-redis/tests/integration/RedisConnectTimeout.integration.test.ts:45](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisConnectTimeout.integration.test.ts#L45) | Cannot verify ioredis#Redis himportFieldsets |
| 98 | `IOREDIS-019` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:73](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L73) | Cannot verify ioredis#Redis himportFieldsets |
| 99 | `IOREDIS-019` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:131](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L131) | Cannot verify ioredis#Redis himportFieldsets |
| 100 | `IOREDIS-019` | [packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts:168](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisGroupRecovery.integration.test.ts#L168) | Cannot verify ioredis#Redis himportFieldsets |
| 101 | `IOREDIS-019` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:89](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L89) | Cannot verify ioredis#Redis himportFieldsets |
| 102 | `IOREDIS-019` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:168](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L168) | Cannot verify ioredis#Redis himportFieldsets |
| 103 | `IOREDIS-019` | [packages/events-redis/tests/integration/RedisReclaim.integration.test.ts:230](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaim.integration.test.ts#L230) | Cannot verify ioredis#Redis himportFieldsets |
| 104 | `IOREDIS-019` | [packages/events-redis/tests/integration/RedisReclaimWindow.integration.test.ts:98](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RedisReclaimWindow.integration.test.ts#L98) | Cannot verify ioredis#Redis himportFieldsets |
| 105 | `IOREDIS-019` | [packages/events-redis/tests/integration/RelayDuringStop.integration.test.ts:59](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RelayDuringStop.integration.test.ts#L59) | Cannot verify ioredis#Redis himportFieldsets |
| 106 | `IOREDIS-019` | [packages/events-redis/tests/integration/RelayDuringStop.integration.test.ts:130](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/RelayDuringStop.integration.test.ts#L130) | Cannot verify ioredis#Redis himportFieldsets |
| 107 | `IOREDIS-019` | [packages/events-redis/tests/integration/empty-segment-topics.test.ts:27](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/events-redis/tests/integration/empty-segment-topics.test.ts#L27) | Cannot verify ioredis#Redis himportFieldsets |
| 108 | `JOSE-005` | [packages/auth/src/internal-auth-interceptor.ts:302](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/auth/src/internal-auth-interceptor.ts#L302) | Unresolved argument of jose#decodeJwt |
| 109 | `JOSE-005` | [packages/auth/src/option-validation.ts:85](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/auth/src/option-validation.ts#L85) | Unresolved argument of jose#decodeJwt |
| 110 | `JOSE-005` | [packages/auth/tests/integration/jwt-auth.test.ts:60](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/auth/tests/integration/jwt-auth.test.ts#L60) | Unresolved argument of jose#decodeJwt |
| 111 | `JOSE-005` | [packages/auth/tests/integration/jwt-auth.test.ts:77](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/auth/tests/integration/jwt-auth.test.ts#L77) | Unresolved argument of jose#decodeJwt |
| 112 | `JOSE-005` | [packages/auth/tests/unit/internal-auth-interceptor.test.ts:388](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/auth/tests/unit/internal-auth-interceptor.test.ts#L388) | Unresolved argument of jose#decodeJwt |
| 113 | `JOSE-005` | [packages/auth/tests/unit/test-jwt-rs256.test.ts:125](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/auth/tests/unit/test-jwt-rs256.test.ts#L125) | Unresolved argument of jose#decodeJwt |
| 114 | `JOSE-007` | [packages/auth/src/jwt-auth-interceptor.ts:43](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/auth/src/jwt-auth-interceptor.ts#L43) | A condition decides whether jose#createRemoteJWKSet runs |
| 115 | `JOSE-009` | [packages/auth/src/jwt-auth-interceptor.ts:43](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/auth/src/jwt-auth-interceptor.ts#L43) | A condition decides whether jose#createRemoteJWKSet runs |
| 116 | `JOSE-011` | [packages/auth/src/testing/test-jwt-rs256.ts:143](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/auth/src/testing/test-jwt-rs256.ts#L143) | Unresolved argument of jose#SignJWT |
| 117 | `JOSE-011` | [packages/auth/src/testing/test-jwt.ts:57](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/auth/src/testing/test-jwt.ts#L57) | Unresolved argument of jose#SignJWT |
| 118 | `JOSE-011` | [packages/auth/tests/unit/jwt-access-token-only.test.ts:34](https://github.com/Connectum-Framework/connectum/blob/6e76bd7c40df13ab75f7427aef64d5b57501e39c/packages/auth/tests/unit/jwt-access-token-only.test.ts#L34) | Unresolved argument of jose#SignJWT |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ioredis` | 6.1.1 | 0 | 10 | 107 | 11 |
| `jose` | 6.3.1 | 0 | 76 | 11 | 1 |
| `zod` | 4.6.7 | 0 | 18 | 0 | 0 |
| **Total** | | **0** | **104** | **118** | **12** |

<details>
<summary>Results by rule (20 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-002`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L155) | 0 | 0 | 15 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 17 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 17 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 7 | 10 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 9 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 17 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 17 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 17 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 6 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 1 | 1 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 25 | 3 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 24 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 26 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 3 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 6 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 5 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 53 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@bufbuild/buf`, `@bufbuild/protoc-gen-es`, `@bufbuild/protoplugin`, `@bufbuild/protovalidate`, `@changesets/changelog-github`, `@changesets/cli`, `@clack/prompts`, `@commitlint/cli`, `@commitlint/config-conventional`, `@connectrpc/validate`, `@exodus/test`, `@nats-io/jetstream`, `@nats-io/transport-node`, `@opentelemetry/api`, `@opentelemetry/api-logs`, `@opentelemetry/context-async-hooks`, `@opentelemetry/core`, `@opentelemetry/exporter-logs-otlp-grpc`, `@opentelemetry/exporter-logs-otlp-http`, `@opentelemetry/exporter-logs-otlp-proto`, `@opentelemetry/exporter-metrics-otlp-grpc`, `@opentelemetry/exporter-metrics-otlp-http`, `@opentelemetry/exporter-metrics-otlp-proto`, `@opentelemetry/exporter-trace-otlp-grpc`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/exporter-trace-otlp-proto`, `@opentelemetry/resources`, `@opentelemetry/sdk-logs`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/sdk-trace-node`, `@opentelemetry/semantic-conventions`, `@testcontainers/toxiproxy`, `@types/node`, `amqplib`, `c8`, `citty`, `cockatiel`, `env-var`, `fast-check`, `giget`, `husky`, `kafkajs`, `semver`, `testcontainers`, `tsup`, `turbo`, `typedoc`, `typedoc-plugin-markdown`, `typedoc-vitepress-theme`, `typescript`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Connectum-Framework/connectum.git
cd connectum
git checkout 6e76bd7c40df13ab75f7427aef64d5b57501e39c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

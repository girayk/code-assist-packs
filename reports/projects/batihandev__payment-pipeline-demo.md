# batihandev/payment-pipeline-demo

The scan reported 2 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [batihandev/payment-pipeline-demo](https://github.com/batihandev/payment-pipeline-demo) |
| Commit | [`8ec7fc0`](https://github.com/batihandev/payment-pipeline-demo/tree/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 271 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 641 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 455 | The code follows the rule |
| Open | 156 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 28 | The rule does not concern this place or the installed version |
| **Total** | **641** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [batihandev__payment-pipeline-demo.csv](batihandev__payment-pipeline-demo.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `PRISMA-010`, 2 places

| | |
|---|---|
| Rule | `PRISMA-010` ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658)) |
| Severity | Warning |
| Library | `@prisma/client` 7.10.1 |
| Review | Not reviewed |

**Problem.** $executeRawUnsafe() receives the SQL text verbatim, so interpolated runtime values bypass parameter binding.

**Fix.** Keep the SQL static and pass values as parameters: prisma.$executeRawUnsafe('UPDATE t SET a = $1 WHERE id = $2', a, id).

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 152 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **156** | |

<details>
<summary>All 156 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [apps/buyer/src/app.module.spec.ts:77](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/app.module.spec.ts#L77) | Unresolved argument of bullmq#Queue |
| 2 | `BULLMQ-002` | [apps/buyer/src/jobs/holds.spec.ts:35](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L35) | Unresolved argument of bullmq#Queue |
| 3 | `BULLMQ-002` | [apps/buyer/src/jobs/holds.spec.ts:168](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L168) | Unresolved argument of bullmq#Queue |
| 4 | `BULLMQ-002` | [apps/buyer/src/jobs/holds.spec.ts:222](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L222) | Unresolved argument of bullmq#Queue |
| 5 | `BULLMQ-002` | [apps/buyer/src/jobs/pace.service.spec.ts:27](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/pace.service.spec.ts#L27) | Unresolved argument of bullmq#Queue |
| 6 | `BULLMQ-002` | [apps/tracker/src/app.module.spec.ts:146](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/app.module.spec.ts#L146) | Unresolved argument of bullmq#Queue |
| 7 | `BULLMQ-002` | [apps/tracker/src/delivery/delivery.service.spec.ts:29](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/delivery/delivery.service.spec.ts#L29) | Unresolved argument of bullmq#Queue |
| 8 | `BULLMQ-002` | [apps/tracker/src/notices/notice-sender.service.spec.ts:128](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/notices/notice-sender.service.spec.ts#L128) | Unresolved argument of bullmq#Queue |
| 9 | `BULLMQ-002` | [libs/orders/src/order-queue.service.spec.ts:25](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/orders/src/order-queue.service.spec.ts#L25) | Unresolved argument of bullmq#Queue |
| 10 | `BULLMQ-003` | [apps/buyer/src/jobs/holds.spec.ts:92](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L92) | Unresolved argument of bullmq#Worker |
| 11 | `BULLMQ-003` | [apps/buyer/src/jobs/holds.spec.ts:137](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L137) | Unresolved argument of bullmq#Worker |
| 12 | `BULLMQ-003` | [apps/buyer/src/jobs/holds.spec.ts:173](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L173) | Unresolved argument of bullmq#Worker |
| 13 | `BULLMQ-003` | [apps/buyer/src/jobs/holds.spec.ts:191](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L191) | Unresolved argument of bullmq#Worker |
| 14 | `BULLMQ-003` | [apps/buyer/src/jobs/holds.spec.ts:237](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L237) | Unresolved argument of bullmq#Worker |
| 15 | `BULLMQ-003` | [apps/buyer/src/jobs/holds.spec.ts:255](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L255) | Unresolved argument of bullmq#Worker |
| 16 | `BULLMQ-003` | [apps/tracker/src/notices/notice-sender.service.spec.ts:134](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/notices/notice-sender.service.spec.ts#L134) | Unresolved argument of bullmq#Worker |
| 17 | `BULLMQ-003` | [libs/orders/src/order-queue.service.spec.ts:57](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/orders/src/order-queue.service.spec.ts#L57) | Unresolved argument of bullmq#Worker |
| 18 | `BULLMQ-005` | [apps/buyer/src/jobs/holds.spec.ts:89](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L89) | Cannot verify bullmq#Queue debounce |
| 19 | `BULLMQ-005` | [apps/buyer/src/jobs/holds.spec.ts:133](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L133) | Cannot verify bullmq#Queue debounce |
| 20 | `BULLMQ-005` | [apps/buyer/src/jobs/holds.spec.ts:200](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L200) | Cannot verify bullmq#Queue debounce |
| 21 | `BULLMQ-005` | [apps/buyer/src/jobs/holds.spec.ts:264](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L264) | Cannot verify bullmq#Queue debounce |
| 22 | `BULLMQ-006` | [apps/buyer/src/jobs/holds.spec.ts:89](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L89) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 23 | `BULLMQ-006` | [apps/buyer/src/jobs/holds.spec.ts:133](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L133) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 24 | `BULLMQ-006` | [apps/buyer/src/jobs/holds.spec.ts:200](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L200) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 25 | `BULLMQ-006` | [apps/buyer/src/jobs/holds.spec.ts:264](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L264) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 26 | `BULLMQ-007` | [apps/buyer/src/jobs/holds.spec.ts:89](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L89) | Cannot verify bullmq#Queue priority |
| 27 | `BULLMQ-007` | [apps/buyer/src/jobs/holds.spec.ts:133](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L133) | Cannot verify bullmq#Queue priority |
| 28 | `BULLMQ-007` | [apps/buyer/src/jobs/holds.spec.ts:200](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L200) | Cannot verify bullmq#Queue priority |
| 29 | `BULLMQ-007` | [apps/buyer/src/jobs/holds.spec.ts:264](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L264) | Cannot verify bullmq#Queue priority |
| 30 | `BULLMQ-008` | [apps/buyer/src/jobs/holds.spec.ts:89](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L89) | Cannot verify bullmq#Queue repeat |
| 31 | `BULLMQ-008` | [apps/buyer/src/jobs/holds.spec.ts:133](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L133) | Cannot verify bullmq#Queue repeat |
| 32 | `BULLMQ-008` | [apps/buyer/src/jobs/holds.spec.ts:200](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L200) | Cannot verify bullmq#Queue repeat |
| 33 | `BULLMQ-008` | [apps/buyer/src/jobs/holds.spec.ts:264](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L264) | Cannot verify bullmq#Queue repeat |
| 34 | `BULLMQ-016` | [apps/buyer/src/jobs/holds.spec.ts:89](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L89) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 35 | `BULLMQ-016` | [apps/buyer/src/jobs/holds.spec.ts:133](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L133) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 36 | `BULLMQ-016` | [apps/buyer/src/jobs/holds.spec.ts:200](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L200) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 37 | `BULLMQ-016` | [apps/buyer/src/jobs/holds.spec.ts:264](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L264) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 38 | `BULLMQ-017` | [apps/buyer/src/jobs/holds.spec.ts:89](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L89) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 39 | `BULLMQ-017` | [apps/buyer/src/jobs/holds.spec.ts:133](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L133) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 40 | `BULLMQ-017` | [apps/buyer/src/jobs/holds.spec.ts:200](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L200) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 41 | `BULLMQ-017` | [apps/buyer/src/jobs/holds.spec.ts:264](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/holds.spec.ts#L264) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 42 | `IOREDIS-009` | [apps/api/src/events/events.service.spec.ts:30](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/src/events/events.service.spec.ts#L30) | Cannot verify ioredis#Redis protocol |
| 43 | `IOREDIS-009` | [apps/api/src/test-purchases/test-purchases.controller.spec.ts:91](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/src/test-purchases/test-purchases.controller.spec.ts#L91) | Cannot verify ioredis#Redis protocol |
| 44 | `IOREDIS-009` | [apps/api/src/test-purchases/visitor-limits.spec.ts:10](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/src/test-purchases/visitor-limits.spec.ts#L10) | Cannot verify ioredis#Redis protocol |
| 45 | `IOREDIS-009` | [apps/api/testing/read-api.ts:71](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/testing/read-api.ts#L71) | Cannot verify ioredis#Redis protocol |
| 46 | `IOREDIS-009` | [apps/buyer/src/cards/card-reconciler.service.spec.ts:25](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/cards/card-reconciler.service.spec.ts#L25) | Cannot verify ioredis#Redis protocol |
| 47 | `IOREDIS-009` | [apps/buyer/src/cards/card-sender.service.spec.ts:27](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/cards/card-sender.service.spec.ts#L27) | Cannot verify ioredis#Redis protocol |
| 48 | `IOREDIS-009` | [apps/buyer/src/refill/refill.service.spec.ts:23](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/refill/refill.service.spec.ts#L23) | Cannot verify ioredis#Redis protocol |
| 49 | `IOREDIS-009` | [apps/buyer/src/sending/nonce-pool.spec.ts:38](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/sending/nonce-pool.spec.ts#L38) | Cannot verify ioredis#Redis protocol |
| 50 | `IOREDIS-009` | [apps/buyer/src/sending/order-sender.service.spec.ts:22](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/sending/order-sender.service.spec.ts#L22) | Cannot verify ioredis#Redis protocol |
| 51 | `IOREDIS-009` | [apps/buyer/src/sweep/sweep.service.spec.ts:21](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/sweep/sweep.service.spec.ts#L21) | Cannot verify ioredis#Redis protocol |
| 52 | `IOREDIS-009` | [apps/tracker/src/buyer-link.spec.ts:26](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/buyer-link.spec.ts#L26) | Cannot verify ioredis#Redis protocol |
| 53 | `IOREDIS-009` | [apps/tracker/src/delivery/delivery.service.spec.ts:28](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/delivery/delivery.service.spec.ts#L28) | Cannot verify ioredis#Redis protocol |
| 54 | `IOREDIS-009` | [apps/tracker/src/delivery/delivery.service.spec.ts:83](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/delivery/delivery.service.spec.ts#L83) | Cannot verify ioredis#Redis protocol |
| 55 | `IOREDIS-009` | [apps/tracker/src/delivery/delivery.service.spec.ts:167](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/delivery/delivery.service.spec.ts#L167) | Cannot verify ioredis#Redis protocol |
| 56 | `IOREDIS-009` | [libs/events/src/publish-payment.spec.ts:9](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/events/src/publish-payment.spec.ts#L9) | Cannot verify ioredis#Redis protocol |
| 57 | `IOREDIS-009` | [libs/events/src/publish-payment.spec.ts:10](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/events/src/publish-payment.spec.ts#L10) | Cannot verify ioredis#Redis protocol |
| 58 | `IOREDIS-009` | [libs/redis/src/redis.module.ts:23](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/redis/src/redis.module.ts#L23) | Cannot verify ioredis#Redis protocol |
| 59 | `IOREDIS-010` | [apps/api/src/events/events.service.spec.ts:30](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/src/events/events.service.spec.ts#L30) | Cannot verify ioredis#Redis sentinels |
| 60 | `IOREDIS-010` | [apps/api/src/test-purchases/test-purchases.controller.spec.ts:91](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/src/test-purchases/test-purchases.controller.spec.ts#L91) | Cannot verify ioredis#Redis sentinels |
| 61 | `IOREDIS-010` | [apps/api/src/test-purchases/visitor-limits.spec.ts:10](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/src/test-purchases/visitor-limits.spec.ts#L10) | Cannot verify ioredis#Redis sentinels |
| 62 | `IOREDIS-010` | [apps/api/testing/read-api.ts:71](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/testing/read-api.ts#L71) | Cannot verify ioredis#Redis sentinels |
| 63 | `IOREDIS-010` | [apps/buyer/src/cards/card-reconciler.service.spec.ts:25](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/cards/card-reconciler.service.spec.ts#L25) | Cannot verify ioredis#Redis sentinels |
| 64 | `IOREDIS-010` | [apps/buyer/src/cards/card-sender.service.spec.ts:27](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/cards/card-sender.service.spec.ts#L27) | Cannot verify ioredis#Redis sentinels |
| 65 | `IOREDIS-010` | [apps/buyer/src/refill/refill.service.spec.ts:23](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/refill/refill.service.spec.ts#L23) | Cannot verify ioredis#Redis sentinels |
| 66 | `IOREDIS-010` | [apps/buyer/src/sending/nonce-pool.spec.ts:38](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/sending/nonce-pool.spec.ts#L38) | Cannot verify ioredis#Redis sentinels |
| 67 | `IOREDIS-010` | [apps/buyer/src/sending/order-sender.service.spec.ts:22](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/sending/order-sender.service.spec.ts#L22) | Cannot verify ioredis#Redis sentinels |
| 68 | `IOREDIS-010` | [apps/buyer/src/sweep/sweep.service.spec.ts:21](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/sweep/sweep.service.spec.ts#L21) | Cannot verify ioredis#Redis sentinels |
| 69 | `IOREDIS-010` | [apps/tracker/src/buyer-link.spec.ts:26](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/buyer-link.spec.ts#L26) | Cannot verify ioredis#Redis sentinels |
| 70 | `IOREDIS-010` | [apps/tracker/src/delivery/delivery.service.spec.ts:28](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/delivery/delivery.service.spec.ts#L28) | Cannot verify ioredis#Redis sentinels |
| 71 | `IOREDIS-010` | [apps/tracker/src/delivery/delivery.service.spec.ts:83](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/delivery/delivery.service.spec.ts#L83) | Cannot verify ioredis#Redis sentinels |
| 72 | `IOREDIS-010` | [apps/tracker/src/delivery/delivery.service.spec.ts:167](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/delivery/delivery.service.spec.ts#L167) | Cannot verify ioredis#Redis sentinels |
| 73 | `IOREDIS-010` | [libs/events/src/publish-payment.spec.ts:9](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/events/src/publish-payment.spec.ts#L9) | Cannot verify ioredis#Redis sentinels |
| 74 | `IOREDIS-010` | [libs/events/src/publish-payment.spec.ts:10](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/events/src/publish-payment.spec.ts#L10) | Cannot verify ioredis#Redis sentinels |
| 75 | `IOREDIS-010` | [libs/redis/src/redis.module.ts:23](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/redis/src/redis.module.ts#L23) | Cannot verify ioredis#Redis sentinels |
| 76 | `IOREDIS-011` | [apps/api/src/events/events.service.spec.ts:30](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/src/events/events.service.spec.ts#L30) | Cannot verify ioredis#Redis name |
| 77 | `IOREDIS-011` | [apps/api/src/test-purchases/test-purchases.controller.spec.ts:91](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/src/test-purchases/test-purchases.controller.spec.ts#L91) | Cannot verify ioredis#Redis name |
| 78 | `IOREDIS-011` | [apps/api/src/test-purchases/visitor-limits.spec.ts:10](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/src/test-purchases/visitor-limits.spec.ts#L10) | Cannot verify ioredis#Redis name |
| 79 | `IOREDIS-011` | [apps/api/testing/read-api.ts:71](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/testing/read-api.ts#L71) | Cannot verify ioredis#Redis name |
| 80 | `IOREDIS-011` | [apps/buyer/src/refill/refill.service.spec.ts:23](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/refill/refill.service.spec.ts#L23) | Cannot verify ioredis#Redis name |
| 81 | `IOREDIS-011` | [apps/buyer/src/sweep/sweep.service.spec.ts:21](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/sweep/sweep.service.spec.ts#L21) | Cannot verify ioredis#Redis name |
| 82 | `IOREDIS-011` | [apps/tracker/src/buyer-link.spec.ts:26](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/buyer-link.spec.ts#L26) | Cannot verify ioredis#Redis name |
| 83 | `IOREDIS-011` | [apps/tracker/src/delivery/delivery.service.spec.ts:28](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/delivery/delivery.service.spec.ts#L28) | Cannot verify ioredis#Redis name |
| 84 | `IOREDIS-011` | [apps/tracker/src/delivery/delivery.service.spec.ts:83](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/delivery/delivery.service.spec.ts#L83) | Cannot verify ioredis#Redis name |
| 85 | `IOREDIS-011` | [apps/tracker/src/delivery/delivery.service.spec.ts:167](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/delivery/delivery.service.spec.ts#L167) | Cannot verify ioredis#Redis name |
| 86 | `IOREDIS-011` | [libs/events/src/publish-payment.spec.ts:9](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/events/src/publish-payment.spec.ts#L9) | Cannot verify ioredis#Redis name |
| 87 | `IOREDIS-011` | [libs/events/src/publish-payment.spec.ts:10](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/events/src/publish-payment.spec.ts#L10) | Cannot verify ioredis#Redis name |
| 88 | `IOREDIS-016` | [apps/api/src/events/events.service.spec.ts:30](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/src/events/events.service.spec.ts#L30) | Cannot verify ioredis#Redis retryStrategy |
| 89 | `IOREDIS-016` | [apps/api/src/test-purchases/test-purchases.controller.spec.ts:91](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/src/test-purchases/test-purchases.controller.spec.ts#L91) | Cannot verify ioredis#Redis retryStrategy |
| 90 | `IOREDIS-016` | [apps/api/src/test-purchases/visitor-limits.spec.ts:10](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/src/test-purchases/visitor-limits.spec.ts#L10) | Cannot verify ioredis#Redis retryStrategy |
| 91 | `IOREDIS-016` | [apps/api/testing/read-api.ts:71](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/testing/read-api.ts#L71) | Cannot verify ioredis#Redis retryStrategy |
| 92 | `IOREDIS-016` | [apps/buyer/src/cards/card-reconciler.service.spec.ts:25](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/cards/card-reconciler.service.spec.ts#L25) | Cannot verify ioredis#Redis retryStrategy |
| 93 | `IOREDIS-016` | [apps/buyer/src/cards/card-sender.service.spec.ts:27](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/cards/card-sender.service.spec.ts#L27) | Cannot verify ioredis#Redis retryStrategy |
| 94 | `IOREDIS-016` | [apps/buyer/src/refill/refill.service.spec.ts:23](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/refill/refill.service.spec.ts#L23) | Cannot verify ioredis#Redis retryStrategy |
| 95 | `IOREDIS-016` | [apps/buyer/src/sending/nonce-pool.spec.ts:38](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/sending/nonce-pool.spec.ts#L38) | Cannot verify ioredis#Redis retryStrategy |
| 96 | `IOREDIS-016` | [apps/buyer/src/sending/order-sender.service.spec.ts:22](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/sending/order-sender.service.spec.ts#L22) | Cannot verify ioredis#Redis retryStrategy |
| 97 | `IOREDIS-016` | [apps/buyer/src/sweep/sweep.service.spec.ts:21](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/sweep/sweep.service.spec.ts#L21) | Cannot verify ioredis#Redis retryStrategy |
| 98 | `IOREDIS-016` | [apps/tracker/src/buyer-link.spec.ts:26](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/buyer-link.spec.ts#L26) | Cannot verify ioredis#Redis retryStrategy |
| 99 | `IOREDIS-016` | [apps/tracker/src/delivery/delivery.service.spec.ts:28](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/delivery/delivery.service.spec.ts#L28) | Cannot verify ioredis#Redis retryStrategy |
| 100 | `IOREDIS-016` | [apps/tracker/src/delivery/delivery.service.spec.ts:83](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/delivery/delivery.service.spec.ts#L83) | Cannot verify ioredis#Redis retryStrategy |
| 101 | `IOREDIS-016` | [apps/tracker/src/delivery/delivery.service.spec.ts:167](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/delivery/delivery.service.spec.ts#L167) | Cannot verify ioredis#Redis retryStrategy |
| 102 | `IOREDIS-016` | [libs/events/src/publish-payment.spec.ts:9](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/events/src/publish-payment.spec.ts#L9) | Cannot verify ioredis#Redis retryStrategy |
| 103 | `IOREDIS-016` | [libs/events/src/publish-payment.spec.ts:10](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/events/src/publish-payment.spec.ts#L10) | Cannot verify ioredis#Redis retryStrategy |
| 104 | `IOREDIS-016` | [libs/redis/src/redis.module.ts:23](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/redis/src/redis.module.ts#L23) | Cannot verify ioredis#Redis retryStrategy |
| 105 | `IOREDIS-017` | [apps/api/src/events/events.service.spec.ts:30](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/src/events/events.service.spec.ts#L30) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 106 | `IOREDIS-017` | [apps/api/src/test-purchases/test-purchases.controller.spec.ts:91](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/src/test-purchases/test-purchases.controller.spec.ts#L91) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 107 | `IOREDIS-017` | [apps/api/src/test-purchases/visitor-limits.spec.ts:10](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/src/test-purchases/visitor-limits.spec.ts#L10) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 108 | `IOREDIS-017` | [apps/api/testing/read-api.ts:71](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/testing/read-api.ts#L71) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 109 | `IOREDIS-017` | [apps/buyer/src/cards/card-reconciler.service.spec.ts:25](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/cards/card-reconciler.service.spec.ts#L25) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 110 | `IOREDIS-017` | [apps/buyer/src/cards/card-sender.service.spec.ts:27](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/cards/card-sender.service.spec.ts#L27) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 111 | `IOREDIS-017` | [apps/buyer/src/refill/refill.service.spec.ts:23](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/refill/refill.service.spec.ts#L23) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 112 | `IOREDIS-017` | [apps/buyer/src/sending/nonce-pool.spec.ts:38](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/sending/nonce-pool.spec.ts#L38) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 113 | `IOREDIS-017` | [apps/buyer/src/sending/order-sender.service.spec.ts:22](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/sending/order-sender.service.spec.ts#L22) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 114 | `IOREDIS-017` | [apps/buyer/src/sweep/sweep.service.spec.ts:21](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/sweep/sweep.service.spec.ts#L21) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 115 | `IOREDIS-017` | [apps/tracker/src/buyer-link.spec.ts:26](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/buyer-link.spec.ts#L26) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 116 | `IOREDIS-017` | [apps/tracker/src/delivery/delivery.service.spec.ts:28](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/delivery/delivery.service.spec.ts#L28) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 117 | `IOREDIS-017` | [apps/tracker/src/delivery/delivery.service.spec.ts:83](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/delivery/delivery.service.spec.ts#L83) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 118 | `IOREDIS-017` | [apps/tracker/src/delivery/delivery.service.spec.ts:167](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/delivery/delivery.service.spec.ts#L167) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 119 | `IOREDIS-017` | [libs/events/src/publish-payment.spec.ts:9](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/events/src/publish-payment.spec.ts#L9) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 120 | `IOREDIS-017` | [libs/events/src/publish-payment.spec.ts:10](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/events/src/publish-payment.spec.ts#L10) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 121 | `IOREDIS-017` | [libs/redis/src/redis.module.ts:23](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/redis/src/redis.module.ts#L23) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 122 | `IOREDIS-019` | [apps/api/src/events/events.service.spec.ts:30](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/src/events/events.service.spec.ts#L30) | Cannot verify ioredis#Redis himportFieldsets |
| 123 | `IOREDIS-019` | [apps/api/src/test-purchases/test-purchases.controller.spec.ts:91](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/src/test-purchases/test-purchases.controller.spec.ts#L91) | Cannot verify ioredis#Redis himportFieldsets |
| 124 | `IOREDIS-019` | [apps/api/src/test-purchases/visitor-limits.spec.ts:10](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/src/test-purchases/visitor-limits.spec.ts#L10) | Cannot verify ioredis#Redis himportFieldsets |
| 125 | `IOREDIS-019` | [apps/api/testing/read-api.ts:71](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/testing/read-api.ts#L71) | Cannot verify ioredis#Redis himportFieldsets |
| 126 | `IOREDIS-019` | [apps/buyer/src/cards/card-reconciler.service.spec.ts:25](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/cards/card-reconciler.service.spec.ts#L25) | Cannot verify ioredis#Redis himportFieldsets |
| 127 | `IOREDIS-019` | [apps/buyer/src/cards/card-sender.service.spec.ts:27](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/cards/card-sender.service.spec.ts#L27) | Cannot verify ioredis#Redis himportFieldsets |
| 128 | `IOREDIS-019` | [apps/buyer/src/refill/refill.service.spec.ts:23](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/refill/refill.service.spec.ts#L23) | Cannot verify ioredis#Redis himportFieldsets |
| 129 | `IOREDIS-019` | [apps/buyer/src/sending/nonce-pool.spec.ts:38](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/sending/nonce-pool.spec.ts#L38) | Cannot verify ioredis#Redis himportFieldsets |
| 130 | `IOREDIS-019` | [apps/buyer/src/sending/order-sender.service.spec.ts:22](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/sending/order-sender.service.spec.ts#L22) | Cannot verify ioredis#Redis himportFieldsets |
| 131 | `IOREDIS-019` | [apps/buyer/src/sweep/sweep.service.spec.ts:21](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/sweep/sweep.service.spec.ts#L21) | Cannot verify ioredis#Redis himportFieldsets |
| 132 | `IOREDIS-019` | [apps/tracker/src/buyer-link.spec.ts:26](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/buyer-link.spec.ts#L26) | Cannot verify ioredis#Redis himportFieldsets |
| 133 | `IOREDIS-019` | [apps/tracker/src/delivery/delivery.service.spec.ts:28](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/delivery/delivery.service.spec.ts#L28) | Cannot verify ioredis#Redis himportFieldsets |
| 134 | `IOREDIS-019` | [apps/tracker/src/delivery/delivery.service.spec.ts:83](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/delivery/delivery.service.spec.ts#L83) | Cannot verify ioredis#Redis himportFieldsets |
| 135 | `IOREDIS-019` | [apps/tracker/src/delivery/delivery.service.spec.ts:167](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/delivery/delivery.service.spec.ts#L167) | Cannot verify ioredis#Redis himportFieldsets |
| 136 | `IOREDIS-019` | [libs/events/src/publish-payment.spec.ts:9](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/events/src/publish-payment.spec.ts#L9) | Cannot verify ioredis#Redis himportFieldsets |
| 137 | `IOREDIS-019` | [libs/events/src/publish-payment.spec.ts:10](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/events/src/publish-payment.spec.ts#L10) | Cannot verify ioredis#Redis himportFieldsets |
| 138 | `IOREDIS-019` | [libs/redis/src/redis.module.ts:23](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/redis/src/redis.module.ts#L23) | Cannot verify ioredis#Redis himportFieldsets |
| 139 | `NEST-QUEUE-004` | [apps/buyer/src/jobs/schedules.service.ts:28](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/schedules.service.ts#L28) | Unresolved token in InjectQueue |
| 140 | `NEST-QUEUE-004` | [apps/buyer/src/jobs/schedules.service.ts:29](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/buyer/src/jobs/schedules.service.ts#L29) | Unresolved token in InjectQueue |
| 141 | `NEST-QUEUE-004` | [apps/tracker/src/delivery/delivery.service.ts:16](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/tracker/src/delivery/delivery.service.ts#L16) | Unresolved token in InjectQueue |
| 142 | `NEST-QUEUE-004` | [libs/orders/src/order-queue.service.ts:11](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/orders/src/order-queue.service.ts#L11) | Unresolved token in InjectQueue |
| 143 | `NEST-QUEUE-005` | [apps/api/src/health/health.module.ts:23](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/src/health/health.module.ts#L23) | Unresolved argument of @nestjs/bullmq#BullModule.registerQueue |
| 144 | `NEST-VALIDATE-002` | [apps/api/src/common/validation.ts:35](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/apps/api/src/common/validation.ts#L35) | Unresolved argument of @nestjs/common#ValidationPipe |
| 145 | `REACT-013` | [web/src/payments/use-payments.ts:16](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/web/src/payments/use-payments.ts#L16) | Unresolved argument of react#useSyncExternalStore |
| 146 | `REACT-014` | [web/src/payments/use-payments.ts:16](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/web/src/payments/use-payments.ts#L16) | Unresolved argument of react#useSyncExternalStore |
| 147 | `REACT-DOM-001` | [web/src/main.tsx:9](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/web/src/main.tsx#L9) | Unresolved argument of react-dom/client#createRoot |
| 148 | `STRIPE-002` | [libs/stripe/src/stripe.module.ts:28](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/stripe/src/stripe.module.ts#L28) | Unresolved argument of stripe#default |
| 149 | `STRIPE-002` | [scripts/stripe-setup.ts:24](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/scripts/stripe-setup.ts#L24) | Unresolved argument of stripe#default |
| 150 | `STRIPE-003` | [libs/stripe/src/stripe.module.ts:28](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/stripe/src/stripe.module.ts#L28) | Unresolved argument of stripe#default |
| 151 | `STRIPE-005` | [libs/stripe/src/stripe-event-verifier.ts:13](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/stripe/src/stripe-event-verifier.ts#L13) | Unresolved argument of stripe#default.webhooks.constructEvent |
| 152 | `STRIPE-006` | [libs/stripe/src/stripe-event-verifier.ts:13](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/stripe/src/stripe-event-verifier.ts#L13) | Unresolved argument of stripe#default.webhooks.constructEvent |
| 153 | `STRIPE-007` | [libs/stripe/src/stripe-event-verifier.ts:13](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/stripe/src/stripe-event-verifier.ts#L13) | Unresolved argument of stripe#default.webhooks.constructEvent |
| 154 | `STRIPE-008` | [libs/stripe/src/stripe.module.ts:28](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/stripe/src/stripe.module.ts#L28) | Unresolved argument of stripe#default |
| 155 | `STRIPE-009` | [libs/stripe/src/stripe.module.ts:28](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/stripe/src/stripe.module.ts#L28) | Cannot verify stripe#default authenticator, apiVersion, typescript, maxNetworkRetries, httpAgent, httpClient, timeout, host, port, protocol, telemetry, emitEven |
| 156 | `STRIPE-010` | [libs/stripe/src/stripe.module.ts:28](https://github.com/batihandev/payment-pipeline-demo/blob/8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b/libs/stripe/src/stripe.module.ts#L28) | Cannot verify stripe#default appInfo |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.0.3 | 0 | 163 | 0 | 0 |
| `supertest` | 7.3.1 | 0 | 114 | 0 | 0 |
| `ioredis` | 6.0.0 | 0 | 1 | 97 | 11 |
| `bullmq` | 6.4.0 | 0 | 12 | 41 | 9 |
| `zod` | 4.6.7 | 0 | 61 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 2 | 33 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 12 | 0 | 4 |
| `react` | 19.3.1 | 0 | 14 | 2 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 15 | 0 | 0 |
| `stripe` | 23.0.1 | 0 | 3 | 9 | 2 |
| `@nestjs/bullmq` | 12.0.0 | 0 | 7 | 5 | 1 |
| `@nestjs/testing` | 12.2.0 | 0 | 8 | 0 | 0 |
| `@vitejs/plugin-react` | 6.1.2 | 0 | 5 | 0 | 1 |
| `@nestjs/core` | 12.2.0 | 0 | 4 | 1 | 0 |
| `@nestjs/cli` | 12.0.10 | 0 | 1 | 0 | 0 |
| `@nestjs/throttler` | 6.7.1 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 1 | 0 |
| `vite` | 8.3.4 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **455** | **156** | **28** |

<details>
<summary>Results by rule (82 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 2 | 9 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 8 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 3 | 4 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 4 | 3 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 3 | 4 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 3 | 4 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 4 | 3 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 4 | 3 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 17 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 17 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 12 | 5 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 6 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 17 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 17 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 17 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 5 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 5 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 5 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 2 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 0 | 4 | 1 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 4 | 1 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 3 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 8 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 1 | 0 |
| [`PRISMA-005`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658) | 0 | 2 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`PRISMA-010`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658) | 2 | 0 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 4 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 4 | 0 | 0 |
| [`PRISMA-014`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/core/request/createPrismaPromise.ts#L24-L74) | 0 | 2 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 4 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 4 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 4 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 4 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 4 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 7 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 2 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 1 | 0 |
| [`STRIPE-005`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 1 | 0 |
| [`STRIPE-006`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 1 | 0 |
| [`STRIPE-007`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 1 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 1 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 1 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 1 | 1 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 28 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 57 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 28 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 4 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 4 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 4 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 4 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 23 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 123 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 3 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 13 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 5 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 5 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 14 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 30 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@prisma/adapter-pg`, `@stylistic/eslint-plugin`, `@testing-library/dom`, `@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/supertest`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react-hooks`, `jsdom`, `prettier`, `prisma`, `reflect-metadata`, `tsx`, `typescript`, `typescript-eslint`, `viem`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/batihandev/payment-pipeline-demo.git
cd payment-pipeline-demo
git checkout 8ec7fc07a94f7f35f1a21ba8162fffc2efc9ce6b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

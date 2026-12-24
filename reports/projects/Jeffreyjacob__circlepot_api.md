# Jeffreyjacob/circlepot_api

The scan reported 2 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [Jeffreyjacob/circlepot_api](https://github.com/Jeffreyjacob/circlepot_api) |
| Commit | [`b74d7f4`](https://github.com/Jeffreyjacob/circlepot_api/tree/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 109 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 614 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 458 | The code follows the rule |
| Open | 130 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 24 | The rule does not concern this place or the installed version |
| **Total** | **614** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Jeffreyjacob__circlepot_api.csv](Jeffreyjacob__circlepot_api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `NEST-QUEUE-004`, 2 places

| | |
|---|---|
| Rule | `NEST-QUEUE-004` ([source](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209)) |
| Severity | Warning |
| Library | `@nestjs/bullmq` 12.0.1 |
| Review | Not reviewed |

**Problem.** "webhooks" (context: default) is not registered via BullModule.registerQueue in CyclesModule.

**Fix.** Register the queue with BullModule.registerQueue in the owning module, or import a module that exports the queue provider.

<details>
<summary>All 2 places</summary>

- [src/modules/cycles/cycle-engine.service.ts:34](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/cycles/cycle-engine.service.ts#L34)
- [src/modules/webhooks/sweeper/sweeper.scheduler.ts:10](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/sweeper/sweeper.scheduler.ts#L10)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 64 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 48 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 18 | Another function builds it. |
| **Total** | **130** | |

<details>
<summary>All 130 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-005` | [src/modules/cycles/cycle-engine.service.ts:412](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/cycles/cycle-engine.service.ts#L412) | Cannot verify bullmq#Queue debounce |
| 2 | `BULLMQ-005` | [src/modules/mail/mail.queue.service.ts:14](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/mail/mail.queue.service.ts#L14) | Cannot verify bullmq#Queue debounce |
| 3 | `BULLMQ-005` | [src/modules/payouts/payout.service.ts:58](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/payouts/payout.service.ts#L58) | Cannot verify bullmq#Queue debounce |
| 4 | `BULLMQ-005` | [src/modules/webhooks/webhook.queue.ts:15](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/webhook.queue.ts#L15) | Cannot verify bullmq#Queue debounce |
| 5 | `BULLMQ-006` | [src/modules/cycles/cycle-engine.service.ts:412](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/cycles/cycle-engine.service.ts#L412) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 6 | `BULLMQ-006` | [src/modules/mail/mail.queue.service.ts:14](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/mail/mail.queue.service.ts#L14) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 7 | `BULLMQ-006` | [src/modules/payouts/payout.service.ts:58](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/payouts/payout.service.ts#L58) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 8 | `BULLMQ-006` | [src/modules/webhooks/webhook.queue.ts:15](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/webhook.queue.ts#L15) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 9 | `BULLMQ-007` | [src/modules/cycles/cycle-engine.service.ts:412](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/cycles/cycle-engine.service.ts#L412) | Cannot verify bullmq#Queue priority |
| 10 | `BULLMQ-007` | [src/modules/mail/mail.queue.service.ts:14](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/mail/mail.queue.service.ts#L14) | Cannot verify bullmq#Queue priority |
| 11 | `BULLMQ-007` | [src/modules/payouts/payout.service.ts:58](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/payouts/payout.service.ts#L58) | Cannot verify bullmq#Queue priority |
| 12 | `BULLMQ-007` | [src/modules/webhooks/webhook.queue.ts:15](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/webhook.queue.ts#L15) | Cannot verify bullmq#Queue priority |
| 13 | `BULLMQ-008` | [src/modules/cycles/cycle-engine.service.ts:412](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/cycles/cycle-engine.service.ts#L412) | Cannot verify bullmq#Queue repeat |
| 14 | `BULLMQ-008` | [src/modules/mail/mail.queue.service.ts:14](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/mail/mail.queue.service.ts#L14) | Cannot verify bullmq#Queue repeat |
| 15 | `BULLMQ-008` | [src/modules/payouts/payout.service.ts:58](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/payouts/payout.service.ts#L58) | Cannot verify bullmq#Queue repeat |
| 16 | `BULLMQ-008` | [src/modules/webhooks/webhook.queue.ts:15](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/webhook.queue.ts#L15) | Cannot verify bullmq#Queue repeat |
| 17 | `BULLMQ-012` | [src/modules/cycles/cycle-scheduler.service.ts:16](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/cycles/cycle-scheduler.service.ts#L16) | Unresolved argument of bullmq#Queue |
| 18 | `BULLMQ-012` | [src/modules/webhooks/sweeper/sweeper.scheduler.ts:16](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/sweeper/sweeper.scheduler.ts#L16) | Unresolved argument of bullmq#Queue |
| 19 | `BULLMQ-013` | [src/modules/cycles/cycle-scheduler.service.ts:16](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/cycles/cycle-scheduler.service.ts#L16) | Cannot verify bullmq#Queue pattern, every |
| 20 | `BULLMQ-013` | [src/modules/webhooks/sweeper/sweeper.scheduler.ts:16](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/sweeper/sweeper.scheduler.ts#L16) | Cannot verify bullmq#Queue pattern, every |
| 21 | `BULLMQ-014` | [src/modules/cycles/cycle-scheduler.service.ts:16](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/cycles/cycle-scheduler.service.ts#L16) | Unresolved argument of bullmq#Queue |
| 22 | `BULLMQ-014` | [src/modules/webhooks/sweeper/sweeper.scheduler.ts:16](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/sweeper/sweeper.scheduler.ts#L16) | Unresolved argument of bullmq#Queue |
| 23 | `BULLMQ-016` | [src/modules/cycles/cycle-engine.service.ts:412](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/cycles/cycle-engine.service.ts#L412) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 24 | `BULLMQ-016` | [src/modules/mail/mail.queue.service.ts:14](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/mail/mail.queue.service.ts#L14) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 25 | `BULLMQ-016` | [src/modules/payouts/payout.service.ts:58](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/payouts/payout.service.ts#L58) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 26 | `BULLMQ-016` | [src/modules/webhooks/webhook.queue.ts:15](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/webhook.queue.ts#L15) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 27 | `BULLMQ-017` | [src/modules/cycles/cycle-engine.service.ts:412](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/cycles/cycle-engine.service.ts#L412) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 28 | `BULLMQ-017` | [src/modules/mail/mail.queue.service.ts:14](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/mail/mail.queue.service.ts#L14) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 29 | `BULLMQ-017` | [src/modules/payouts/payout.service.ts:58](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/payouts/payout.service.ts#L58) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 30 | `BULLMQ-017` | [src/modules/webhooks/webhook.queue.ts:15](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/webhook.queue.ts#L15) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 31 | `IOREDIS-009` | [src/infra/redis/redis.module.ts:13](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/infra/redis/redis.module.ts#L13) | Cannot verify ioredis#Redis protocol |
| 32 | `IOREDIS-010` | [src/infra/redis/redis.module.ts:13](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/infra/redis/redis.module.ts#L13) | Cannot verify ioredis#Redis sentinels |
| 33 | `IOREDIS-011` | [src/infra/redis/redis.module.ts:13](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/infra/redis/redis.module.ts#L13) | Cannot verify ioredis#Redis name |
| 34 | `IOREDIS-016` | [src/infra/redis/redis.module.ts:13](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/infra/redis/redis.module.ts#L13) | Cannot verify ioredis#Redis retryStrategy |
| 35 | `IOREDIS-017` | [src/infra/redis/redis.module.ts:13](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/infra/redis/redis.module.ts#L13) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 36 | `IOREDIS-019` | [src/infra/redis/redis.module.ts:13](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/infra/redis/redis.module.ts#L13) | Cannot verify ioredis#Redis himportFieldsets |
| 37 | `NEST-CIRC-002` | [src/infra/redis/redis.module.ts:9](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/infra/redis/redis.module.ts#L9) | Unresolved factory cycle |
| 38 | `NEST-CIRC-003` | [src/infra/redis/redis.module.ts:9](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/infra/redis/redis.module.ts#L9) | Unresolved factory cycle |
| 39 | `NEST-DI-001` | [src/infra/redis/redis.module.ts:11](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/infra/redis/redis.module.ts#L11) | unavailable value ConfigService at src/infra/redis/redis.module.ts:11 |
| 40 | `NEST-DI-002` | [src/main.ts:15](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/main.ts#L15) | Unresolved lookup lifetime |
| 41 | `NEST-DI-003` | [src/main.ts:15](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/main.ts#L15) | Unresolved lookup lifetime |
| 42 | `NEST-DI-006` | [src/infra/database/database.service.ts:11](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/infra/database/database.service.ts#L11) | Unsupported or implicit key |
| 43 | `NEST-DI-006` | [src/infra/paystack/paystack.client.ts:56](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/infra/paystack/paystack.client.ts#L56) | Unsupported or implicit key |
| 44 | `NEST-DI-006` | [src/infra/paystack/paystack.client.ts:56](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/infra/paystack/paystack.client.ts#L56) | Unsupported or implicit key |
| 45 | `NEST-DI-006` | [src/infra/redis/redis.module.ts:11](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/infra/redis/redis.module.ts#L11) | unavailable value ConfigService at src/infra/redis/redis.module.ts:11 |
| 46 | `NEST-DI-006` | [src/modules/authentication/auth.controller.ts:27](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.controller.ts#L27) | Unresolved registration path declaration:src/modules/authentication/auth.service.ts#AuthService |
| 47 | `NEST-DI-006` | [src/modules/authentication/auth.controller.ts:28](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.controller.ts#L28) | Unsupported or implicit key |
| 48 | `NEST-DI-006` | [src/modules/authentication/auth.service.ts:27](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.service.ts#L27) | Unresolved registration path declaration:src/infra/database/database.service.ts#PrismaService |
| 49 | `NEST-DI-006` | [src/modules/authentication/auth.service.ts:28](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.service.ts#L28) | Unsupported or implicit key |
| 50 | `NEST-DI-006` | [src/modules/authentication/auth.service.ts:29](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.service.ts#L29) | Unresolved registration path declaration:src/modules/mail/mail.queue.service.ts#MailQueueService |
| 51 | `NEST-DI-006` | [src/modules/authentication/auth.service.ts:30](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.service.ts#L30) | Unresolved registration path declaration:src/modules/authentication/auth.tokens.service.ts#TokenService |
| 52 | `NEST-DI-006` | [src/modules/authentication/auth.tokens.service.ts:17](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.tokens.service.ts#L17) | Unresolved registration path declaration:src/infra/database/database.service.ts#PrismaService |
| 53 | `NEST-DI-006` | [src/modules/authentication/auth.tokens.service.ts:18](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.tokens.service.ts#L18) | Unsupported or implicit key |
| 54 | `NEST-DI-006` | [src/modules/authentication/auth.tokens.service.ts:19](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.tokens.service.ts#L19) | Unsupported or implicit key |
| 55 | `NEST-DI-006` | [src/modules/authentication/auth.tokens.service.ts:20](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.tokens.service.ts#L20) | Unresolved registration path symbol:src/infra/redis/redis.constants.ts#REDIS |
| 56 | `NEST-DI-006` | [src/modules/cycles/cycle-engine.service.ts:34](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/cycles/cycle-engine.service.ts#L34) | Unsupported or implicit key |
| 57 | `NEST-DI-006` | [src/modules/cycles/cycle-engine.service.ts:37](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/cycles/cycle-engine.service.ts#L37) | Unsupported or implicit key |
| 58 | `NEST-DI-006` | [src/modules/cycles/cycle-scheduler.service.ts:10](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/cycles/cycle-scheduler.service.ts#L10) | Unsupported or implicit key |
| 59 | `NEST-DI-006` | [src/modules/cycles/cycle-scheduler.service.ts:11](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/cycles/cycle-scheduler.service.ts#L11) | Unsupported or implicit key |
| 60 | `NEST-DI-006` | [src/modules/groups/invite.service.ts:18](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/groups/invite.service.ts#L18) | Unsupported or implicit key |
| 61 | `NEST-DI-006` | [src/modules/mail/mail.queue.service.ts:10](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/mail/mail.queue.service.ts#L10) | Unsupported or implicit key |
| 62 | `NEST-DI-006` | [src/modules/mail/mail.service.ts:11](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/mail/mail.service.ts#L11) | Unsupported or implicit key |
| 63 | `NEST-DI-006` | [src/modules/payments/payments.service.ts:42](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/payments/payments.service.ts#L42) | Unsupported or implicit key |
| 64 | `NEST-DI-006` | [src/modules/payouts/payout.service.ts:39](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/payouts/payout.service.ts#L39) | Unsupported or implicit key |
| 65 | `NEST-DI-006` | [src/modules/savings/savings-payments.service.ts:53](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/savings/savings-payments.service.ts#L53) | Unsupported or implicit key |
| 66 | `NEST-DI-006` | [src/modules/savings/savings-reminders.service.ts:14](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/savings/savings-reminders.service.ts#L14) | Unsupported or implicit key |
| 67 | `NEST-DI-006` | [src/modules/webhooks/sweeper/sweeper.scheduler.ts:10](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/sweeper/sweeper.scheduler.ts#L10) | Unsupported or implicit key |
| 68 | `NEST-DI-006` | [src/modules/webhooks/sweeper/sweeper.scheduler.ts:11](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/sweeper/sweeper.scheduler.ts#L11) | Unsupported or implicit key |
| 69 | `NEST-DI-006` | [src/modules/webhooks/webhook.queue.ts:10](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/webhook.queue.ts#L10) | Unsupported or implicit key |
| 70 | `NEST-DI-006` | [src/modules/webhooks/webhooks.service.ts:22](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/webhooks.service.ts#L22) | Unsupported or implicit key |
| 71 | `NEST-DI-009` | [src/infra/redis/redis.module.ts:11](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/infra/redis/redis.module.ts#L11) | unavailable value ConfigService at src/infra/redis/redis.module.ts:11 |
| 72 | `NEST-GLOBAL-001` | [src/modules/authentication/auth.module.ts:43](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.module.ts#L43) | Unresolved shared registration |
| 73 | `NEST-GLOBAL-002` | [src/modules/authentication/auth.module.ts:43](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.module.ts#L43) | Unresolved shared registration |
| 74 | `NEST-GLOBAL-003` | [src/modules/authentication/auth.module.ts:43](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.module.ts#L43) | Unresolved shared registration |
| 75 | `NEST-JWT-001` | [src/modules/authentication/auth.tokens.service.ts:24](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.tokens.service.ts#L24) | Unresolved payload or options |
| 76 | `NEST-MOD-001` | [src/app.module.ts:28](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/app.module.ts#L28) | Unresolved import marker |
| 77 | `NEST-MOD-001` | [src/app.module.ts:33](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/app.module.ts#L33) | Unresolved import marker |
| 78 | `NEST-MOD-001` | [src/infra/queue/queue.module.ts:8](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/infra/queue/queue.module.ts#L8) | Unresolved import marker |
| 79 | `NEST-MOD-001` | [src/modules/authentication/auth.module.ts:19](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.module.ts#L19) | Unresolved import marker |
| 80 | `NEST-MOD-001` | [src/modules/authentication/auth.module.ts:31](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.module.ts#L31) | Unresolved import marker |
| 81 | `NEST-MOD-001` | [src/modules/cycles/cycles.module.ts:16](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/cycles/cycles.module.ts#L16) | Unresolved import marker |
| 82 | `NEST-MOD-001` | [src/modules/mail/mail.module.ts:9](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/mail/mail.module.ts#L9) | Unresolved import marker |
| 83 | `NEST-MOD-001` | [src/modules/payouts/payouts.module.ts:14](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/payouts/payouts.module.ts#L14) | Unresolved import marker |
| 84 | `NEST-MOD-001` | [src/modules/webhooks/webhooks.module.ts:22](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/webhooks.module.ts#L22) | Unresolved import marker |
| 85 | `NEST-MOD-002` | [src/app.module.ts:28](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/app.module.ts#L28) | Unresolved import marker |
| 86 | `NEST-MOD-002` | [src/app.module.ts:33](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/app.module.ts#L33) | Unresolved import marker |
| 87 | `NEST-MOD-002` | [src/infra/queue/queue.module.ts:8](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/infra/queue/queue.module.ts#L8) | Unresolved import marker |
| 88 | `NEST-MOD-002` | [src/modules/authentication/auth.module.ts:19](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.module.ts#L19) | Unresolved import marker |
| 89 | `NEST-MOD-002` | [src/modules/authentication/auth.module.ts:31](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.module.ts#L31) | Unresolved import marker |
| 90 | `NEST-MOD-002` | [src/modules/cycles/cycles.module.ts:16](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/cycles/cycles.module.ts#L16) | Unresolved import marker |
| 91 | `NEST-MOD-002` | [src/modules/mail/mail.module.ts:9](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/mail/mail.module.ts#L9) | Unresolved import marker |
| 92 | `NEST-MOD-002` | [src/modules/payouts/payouts.module.ts:14](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/payouts/payouts.module.ts#L14) | Unresolved import marker |
| 93 | `NEST-MOD-002` | [src/modules/webhooks/webhooks.module.ts:22](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/webhooks.module.ts#L22) | Unresolved import marker |
| 94 | `NEST-MOD-003` | [src/app.module.ts:28](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/app.module.ts#L28) | Unresolved import marker |
| 95 | `NEST-MOD-003` | [src/app.module.ts:33](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/app.module.ts#L33) | Unresolved import marker |
| 96 | `NEST-MOD-003` | [src/infra/queue/queue.module.ts:8](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/infra/queue/queue.module.ts#L8) | Unresolved import marker |
| 97 | `NEST-MOD-003` | [src/modules/authentication/auth.module.ts:19](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.module.ts#L19) | Unresolved import marker |
| 98 | `NEST-MOD-003` | [src/modules/authentication/auth.module.ts:31](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.module.ts#L31) | Unresolved import marker |
| 99 | `NEST-MOD-003` | [src/modules/cycles/cycles.module.ts:16](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/cycles/cycles.module.ts#L16) | Unresolved import marker |
| 100 | `NEST-MOD-003` | [src/modules/mail/mail.module.ts:9](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/mail/mail.module.ts#L9) | Unresolved import marker |
| 101 | `NEST-MOD-003` | [src/modules/payouts/payouts.module.ts:14](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/payouts/payouts.module.ts#L14) | Unresolved import marker |
| 102 | `NEST-MOD-003` | [src/modules/webhooks/webhooks.module.ts:22](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/webhooks.module.ts#L22) | Unresolved import marker |
| 103 | `NEST-MOD-004` | [src/app.module.ts:28](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/app.module.ts#L28) | Unresolved collection entry |
| 104 | `NEST-MOD-004` | [src/app.module.ts:33](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/app.module.ts#L33) | Unresolved collection entry |
| 105 | `NEST-MOD-004` | [src/infra/queue/queue.module.ts:8](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/infra/queue/queue.module.ts#L8) | Unresolved collection entry |
| 106 | `NEST-MOD-004` | [src/modules/authentication/auth.module.ts:19](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.module.ts#L19) | Unresolved collection entry |
| 107 | `NEST-MOD-004` | [src/modules/authentication/auth.module.ts:31](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.module.ts#L31) | Unresolved collection entry |
| 108 | `NEST-MOD-004` | [src/modules/cycles/cycles.module.ts:16](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/cycles/cycles.module.ts#L16) | Unresolved collection entry |
| 109 | `NEST-MOD-004` | [src/modules/mail/mail.module.ts:9](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/mail/mail.module.ts#L9) | Unresolved collection entry |
| 110 | `NEST-MOD-004` | [src/modules/payouts/payouts.module.ts:14](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/payouts/payouts.module.ts#L14) | Unresolved collection entry |
| 111 | `NEST-MOD-004` | [src/modules/webhooks/webhooks.module.ts:22](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/webhooks.module.ts#L22) | Unresolved collection entry |
| 112 | `NEST-MOD-005` | [src/app.module.ts:28](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/app.module.ts#L28) | Unresolved collection entry |
| 113 | `NEST-MOD-005` | [src/app.module.ts:33](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/app.module.ts#L33) | Unresolved collection entry |
| 114 | `NEST-MOD-005` | [src/infra/queue/queue.module.ts:8](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/infra/queue/queue.module.ts#L8) | Unresolved collection entry |
| 115 | `NEST-MOD-005` | [src/modules/authentication/auth.module.ts:19](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.module.ts#L19) | Unresolved collection entry |
| 116 | `NEST-MOD-005` | [src/modules/authentication/auth.module.ts:31](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.module.ts#L31) | Unresolved collection entry |
| 117 | `NEST-MOD-005` | [src/modules/cycles/cycles.module.ts:16](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/cycles/cycles.module.ts#L16) | Unresolved collection entry |
| 118 | `NEST-MOD-005` | [src/modules/mail/mail.module.ts:9](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/mail/mail.module.ts#L9) | Unresolved collection entry |
| 119 | `NEST-MOD-005` | [src/modules/payouts/payouts.module.ts:14](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/payouts/payouts.module.ts#L14) | Unresolved collection entry |
| 120 | `NEST-MOD-005` | [src/modules/webhooks/webhooks.module.ts:22](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/webhooks.module.ts#L22) | Unresolved collection entry |
| 121 | `NEST-PIPE-002` | [src/main.ts:29](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/main.ts#L29) | Unproven argument context |
| 122 | `NEST-PRV-001` | [src/modules/authentication/auth.module.ts:43](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/authentication/auth.module.ts#L43) | Unresolved registration strategy |
| 123 | `NEST-QUEUE-001` | [src/modules/cycles/cycle.processor.ts:5](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/cycles/cycle.processor.ts#L5) | Unresolved participant shape |
| 124 | `NEST-QUEUE-001` | [src/modules/mail/mail.processor.ts:17](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/mail/mail.processor.ts#L17) | Unresolved participant shape |
| 125 | `NEST-QUEUE-001` | [src/modules/payouts/payout.processor.ts:6](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/payouts/payout.processor.ts#L6) | Unresolved participant shape |
| 126 | `NEST-QUEUE-001` | [src/modules/webhooks/sweeper/sweeper.processor.ts:5](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/sweeper/sweeper.processor.ts#L5) | Unresolved participant shape |
| 127 | `NEST-QUEUE-001` | [src/modules/webhooks/webhooks.processer.ts:16](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/webhooks/webhooks.processer.ts#L16) | Unresolved participant shape |
| 128 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 129 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 130 | `NODEMAILER-009` | [src/modules/mail/mail.service.ts:15](https://github.com/Jeffreyjacob/circlepot_api/blob/b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e/src/modules/mail/mail.service.ts#L15) | Cannot verify nodemailer#createTransport secure |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.3.2 | 0 | 403 | 85 | 0 |
| `bullmq` | 6.7.2 | 0 | 1 | 30 | 0 |
| `@nestjs/throttler` | 6.7.1 | 0 | 21 | 0 | 0 |
| `@nestjs/bullmq` | 12.0.1 | 2 | 9 | 5 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 15 |
| `ioredis` | 6.0.0 | 0 | 1 | 6 | 2 |
| `nodemailer` | 10.4.0 | 0 | 4 | 1 | 3 |
| `supertest` | 7.3.1 | 0 | 8 | 0 | 0 |
| `@nestjs/jwt` | 12.0.4 | 0 | 2 | 1 | 2 |
| `@nestjs/testing` | 12.3.2 | 0 | 2 | 2 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 2 | 0 | 1 |
| `@nestjs/swagger` | 12.1.3 | 0 | 1 | 0 | 1 |
| `@nestjs/cli` | 12.0.11 | 0 | 1 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 1 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **458** | **130** | **24** |

<details>
<summary>Results by rule (95 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 4 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 4 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 4 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 4 | 0 |
| [`BULLMQ-012`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L137-L141) | 0 | 0 | 2 | 0 |
| [`BULLMQ-013`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L143-L147) | 0 | 0 | 2 | 0 |
| [`BULLMQ-014`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L149-L153) | 0 | 0 | 2 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 4 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 4 | 0 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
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
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 1 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 12 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 1 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 56 | 29 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 84 | 1 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 8 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 37 | 9 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 37 | 9 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 37 | 9 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 37 | 9 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 37 | 9 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 34 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 12 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 9 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 1 | 1 | 0 |
| [`NEST-QUEUE-001`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.explorer.ts#L112-L113) | 0 | 0 | 5 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 2 | 4 | 0 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 4 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 9 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 9 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/mau`, `@nestjs/observe`, `@nestjs/platform-express`, `@nestjs/schematics`, `@prisma/adapter-pg`, `@types/cookie-parser`, `@types/express`, `@types/jest`, `@types/node`, `@types/nodemailer`, `@types/supertest`, `argon2`, `class-transformer`, `class-validator`, `jest`, `oxlint`, `prettier`, `prisma`, `reflect-metadata`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Jeffreyjacob/circlepot_api.git
cd circlepot_api
git checkout b74d7f4e418e305e9d01d6e7a0b5b08d0b4c076e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

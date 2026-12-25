# PHTixiliski/backend-challenge

The scan reported no problems. 140 of the 326 checks stayed open.

| | |
|---|---|
| Project | [PHTixiliski/backend-challenge](https://github.com/PHTixiliski/backend-challenge) |
| Commit | [`3a4d5ff`](https://github.com/PHTixiliski/backend-challenge/tree/3a4d5ffa90bf3872ef004a0622206b14025768bf) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 101 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 326 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 184 | The code follows the rule |
| Open | 140 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **326** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [PHTixiliski__backend-challenge.csv](PHTixiliski__backend-challenge.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 88 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 28 | It is added in a way that the source does not show completely. |
| A configuration value cannot be read | 12 | For example, a function builds the configuration. |
| An export or result cannot be read | 10 | Another function builds it. |
| The application object cannot be followed | 2 | Code Assist could not connect this code to the place where the application starts. |
| **Total** | **140** | |

<details>
<summary>All 140 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MIKRO-012` | [src/shared/infrastructure/idempotency.service.ts:25](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/shared/infrastructure/idempotency.service.ts#L25) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 2 | `MIKRO-012` | [src/wager/infrastructure/transactional-wager-transaction.repository.ts:39](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wager/infrastructure/transactional-wager-transaction.repository.ts#L39) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 3 | `MIKRO-012` | [src/wager/infrastructure/transactional-wager-transaction.repository.ts:50](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wager/infrastructure/transactional-wager-transaction.repository.ts#L50) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 4 | `MIKRO-012` | [src/wager/infrastructure/transactional-wager-transaction.repository.ts:113](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wager/infrastructure/transactional-wager-transaction.repository.ts#L113) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 5 | `MIKRO-012` | [src/wallet/infrastructure/transactional-wallet.repository.ts:48](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wallet/infrastructure/transactional-wallet.repository.ts#L48) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 6 | `MIKRO-012` | [src/wallet/infrastructure/transactional-wallet.repository.ts:74](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wallet/infrastructure/transactional-wallet.repository.ts#L74) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 7 | `MIKRO-012` | [test/integration/messaging/inbox-message.repository.spec.ts:60](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/inbox-message.repository.spec.ts#L60) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 8 | `MIKRO-012` | [test/integration/messaging/inbox-message.repository.spec.ts:97](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/inbox-message.repository.spec.ts#L97) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 9 | `MIKRO-012` | [test/integration/messaging/inbox-message.repository.spec.ts:130](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/inbox-message.repository.spec.ts#L130) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 10 | `MIKRO-012` | [test/integration/messaging/inbox-message.repository.spec.ts:165](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/inbox-message.repository.spec.ts#L165) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 11 | `MIKRO-012` | [test/integration/messaging/inbox-message.repository.spec.ts:190](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/inbox-message.repository.spec.ts#L190) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 12 | `MIKRO-012` | [test/integration/messaging/inbox-message.repository.spec.ts:218](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/inbox-message.repository.spec.ts#L218) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 13 | `MIKRO-012` | [test/integration/messaging/outbox-crash-recovery.spec.ts:150](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/outbox-crash-recovery.spec.ts#L150) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 14 | `MIKRO-012` | [test/integration/messaging/outbox-publisher.repository.spec.ts:92](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/outbox-publisher.repository.spec.ts#L92) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 15 | `MIKRO-012` | [test/integration/messaging/outbox-publisher.repository.spec.ts:120](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/outbox-publisher.repository.spec.ts#L120) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 16 | `MIKRO-012` | [test/integration/messaging/outbox-publisher.repository.spec.ts:136](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/outbox-publisher.repository.spec.ts#L136) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 17 | `MIKRO-012` | [test/integration/messaging/outbox-publisher.repository.spec.ts:159](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/outbox-publisher.repository.spec.ts#L159) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 18 | `MIKRO-012` | [test/integration/messaging/outbox-publisher.spec.ts:118](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/outbox-publisher.spec.ts#L118) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 19 | `MIKRO-012` | [test/integration/messaging/outbox-publisher.spec.ts:192](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/outbox-publisher.spec.ts#L192) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 20 | `MIKRO-012` | [test/integration/messaging/sqs-commit-before-ack.spec.ts:188](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/sqs-commit-before-ack.spec.ts#L188) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 21 | `MIKRO-012` | [test/integration/messaging/sqs-commit-before-ack.spec.ts:190](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/sqs-commit-before-ack.spec.ts#L190) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 22 | `MIKRO-012` | [test/integration/messaging/sqs-commit-before-ack.spec.ts:204](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/sqs-commit-before-ack.spec.ts#L204) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 23 | `MIKRO-012` | [test/integration/messaging/sqs-commit-before-ack.spec.ts:208](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/sqs-commit-before-ack.spec.ts#L208) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 24 | `MIKRO-012` | [test/integration/messaging/sqs-commit-before-ack.spec.ts:211](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/sqs-commit-before-ack.spec.ts#L211) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 25 | `MIKRO-012` | [test/integration/messaging/sqs-commit-before-ack.spec.ts:291](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/sqs-commit-before-ack.spec.ts#L291) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 26 | `MIKRO-012` | [test/integration/messaging/sqs-commit-before-ack.spec.ts:292](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/sqs-commit-before-ack.spec.ts#L292) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 27 | `MIKRO-012` | [test/integration/messaging/sqs-commit-before-ack.spec.ts:293](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/sqs-commit-before-ack.spec.ts#L293) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 28 | `MIKRO-012` | [test/integration/wager/multi-process-validation.spec.ts:86](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/multi-process-validation.spec.ts#L86) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 29 | `MIKRO-012` | [test/integration/wager/multi-process-validation.spec.ts:87](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/multi-process-validation.spec.ts#L87) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 30 | `MIKRO-012` | [test/integration/wager/multi-process-validation.spec.ts:130](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/multi-process-validation.spec.ts#L130) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 31 | `MIKRO-012` | [test/integration/wager/multi-process-validation.spec.ts:131](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/multi-process-validation.spec.ts#L131) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 32 | `MIKRO-012` | [test/integration/wager/multi-process-validation.spec.ts:167](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/multi-process-validation.spec.ts#L167) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 33 | `MIKRO-012` | [test/integration/wager/multi-process-validation.spec.ts:168](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/multi-process-validation.spec.ts#L168) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 34 | `MIKRO-012` | [test/integration/wager/multi-process-validation.spec.ts:225](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/multi-process-validation.spec.ts#L225) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 35 | `MIKRO-012` | [test/integration/wager/multi-process-validation.spec.ts:228](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/multi-process-validation.spec.ts#L228) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 36 | `MIKRO-012` | [test/integration/wager/multi-process-validation.spec.ts:229](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/multi-process-validation.spec.ts#L229) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 37 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:93](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L93) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 38 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:104](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L104) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 39 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:112](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L112) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 40 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:128](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L128) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 41 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:167](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L167) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 42 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:175](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L175) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 43 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:181](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L181) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 44 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:240](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L240) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 45 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:270](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L270) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 46 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:307](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L307) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 47 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:314](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L314) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 48 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:319](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L319) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 49 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:359](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L359) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 50 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:366](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L366) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 51 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:395](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L395) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 52 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:398](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L398) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 53 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:433](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L433) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 54 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:440](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L440) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 55 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:445](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L445) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 56 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:479](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L479) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 57 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:480](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L480) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 58 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:484](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L484) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 59 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:534](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L534) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 60 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:543](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L543) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 61 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:548](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L548) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 62 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:565](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L565) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 63 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:578](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L578) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 64 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:587](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L587) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 65 | `MIKRO-012` | [test/integration/wager/process-bet.use-case.spec.ts:595](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/wager/process-bet.use-case.spec.ts#L595) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 66 | `NEST-CIRC-002` | [test/integration/messaging/sqs-shutdown.worker.ts:54](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/sqs-shutdown.worker.ts#L54) | Unresolved factory cycle in open module |
| 67 | `NEST-CIRC-003` | [test/integration/messaging/sqs-shutdown.worker.ts:54](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/sqs-shutdown.worker.ts#L54) | Unresolved factory cycle in open module |
| 68 | `NEST-DI-001` | [test/integration/messaging/sqs-shutdown.worker.ts:56](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/sqs-shutdown.worker.ts#L56) | unavailable value SQSClient at test/integration/messaging/sqs-shutdown.worker.ts:56 |
| 69 | `NEST-DI-006` | [src/health/health.controller.ts:13](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/health/health.controller.ts#L13) | unavailable value EntityManager at src/health/health.controller.ts:13 |
| 70 | `NEST-DI-006` | [src/health/health.controller.ts:15](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/health/health.controller.ts#L15) | Unsupported or implicit key |
| 71 | `NEST-DI-006` | [src/messaging/infrastructure/outbox-publisher.repository.ts:17](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/infrastructure/outbox-publisher.repository.ts#L17) | Unsupported or implicit key |
| 72 | `NEST-DI-006` | [src/messaging/infrastructure/outbox-publisher.ts:12](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/infrastructure/outbox-publisher.ts#L12) | Unsupported or implicit key |
| 73 | `NEST-DI-006` | [src/messaging/infrastructure/outbox-publisher.ts:13](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/infrastructure/outbox-publisher.ts#L13) | Unresolved registration path declaration:src/messaging/infrastructure/outbox-publisher.repository.ts#OutboxPublisherRepository |
| 74 | `NEST-DI-006` | [src/messaging/infrastructure/outbox-publisher.worker.ts:28](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/infrastructure/outbox-publisher.worker.ts#L28) | Unresolved registration path declaration:src/messaging/infrastructure/outbox-publisher.ts#OutboxPublisher |
| 75 | `NEST-DI-006` | [src/messaging/infrastructure/sqs-consumer.ts:47](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/infrastructure/sqs-consumer.ts#L47) | unavailable value SQSClient at src/messaging/infrastructure/sqs-consumer.ts:47 |
| 76 | `NEST-DI-006` | [src/messaging/infrastructure/sqs-consumer.ts:47](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/infrastructure/sqs-consumer.ts#L47) | unavailable value SQSClient at src/messaging/infrastructure/sqs-consumer.ts:47 |
| 77 | `NEST-DI-006` | [src/messaging/infrastructure/sqs-consumer.ts:49](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/infrastructure/sqs-consumer.ts#L49) | Unresolved registration path declaration:src/shared/infrastructure/postgres-transaction-manager.ts#PostgresTransactionManager |
| 78 | `NEST-DI-006` | [src/messaging/infrastructure/sqs-consumer.ts:49](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/infrastructure/sqs-consumer.ts#L49) | Unresolved registration path declaration:src/shared/infrastructure/postgres-transaction-manager.ts#PostgresTransactionManager |
| 79 | `NEST-DI-006` | [src/messaging/infrastructure/sqs-consumer.ts:50](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/infrastructure/sqs-consumer.ts#L50) | Unresolved registration path declaration:src/messaging/infrastructure/inbox-message.repository.ts#InboxMessageRepository |
| 80 | `NEST-DI-006` | [src/messaging/infrastructure/sqs-consumer.ts:50](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/infrastructure/sqs-consumer.ts#L50) | Unresolved registration path declaration:src/messaging/infrastructure/inbox-message.repository.ts#InboxMessageRepository |
| 81 | `NEST-DI-006` | [src/messaging/infrastructure/sqs-consumer.ts:51](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/infrastructure/sqs-consumer.ts#L51) | Unresolved registration path declaration:src/wager/application/process-bet.use-case.ts#ProcessBetUseCase |
| 82 | `NEST-DI-006` | [src/messaging/infrastructure/sqs-consumer.ts:51](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/infrastructure/sqs-consumer.ts#L51) | Unresolved registration path declaration:src/wager/application/process-bet.use-case.ts#ProcessBetUseCase |
| 83 | `NEST-DI-006` | [src/shared/infrastructure/postgres-transaction-manager.ts:8](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/shared/infrastructure/postgres-transaction-manager.ts#L8) | unavailable value EntityManager at src/shared/infrastructure/postgres-transaction-manager.ts:8 |
| 84 | `NEST-DI-006` | [src/shared/infrastructure/postgres-transaction-manager.ts:8](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/shared/infrastructure/postgres-transaction-manager.ts#L8) | unavailable value EntityManager at src/shared/infrastructure/postgres-transaction-manager.ts:8 |
| 85 | `NEST-DI-006` | [src/wager/application/get-wager-transaction.use-case.ts:10](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wager/application/get-wager-transaction.use-case.ts#L10) | Unsupported or implicit key |
| 86 | `NEST-DI-006` | [src/wallet/application/list-wallet-ledger.use-case.ts:13](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wallet/application/list-wallet-ledger.use-case.ts#L13) | unavailable value EntityManager at src/wallet/application/list-wallet-ledger.use-case.ts:13 |
| 87 | `NEST-DI-006` | [src/wallet/application/reconcile-wallet.use-case.ts:12](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wallet/application/reconcile-wallet.use-case.ts#L12) | unavailable value EntityManager at src/wallet/application/reconcile-wallet.use-case.ts:12 |
| 88 | `NEST-DI-006` | [src/wallet/infrastructure/mikro-orm-wallet.repository.ts:14](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wallet/infrastructure/mikro-orm-wallet.repository.ts#L14) | Unsupported or implicit key |
| 89 | `NEST-DI-006` | [test/integration/messaging/sqs-shutdown.worker.ts:56](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/sqs-shutdown.worker.ts#L56) | unavailable value SQSClient at test/integration/messaging/sqs-shutdown.worker.ts:56 |
| 90 | `NEST-DI-009` | [src/health/health.controller.ts:13](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/health/health.controller.ts#L13) | unavailable value EntityManager at src/health/health.controller.ts:13 |
| 91 | `NEST-DI-009` | [src/messaging/infrastructure/sqs-consumer.ts:47](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/infrastructure/sqs-consumer.ts#L47) | unavailable value SQSClient at src/messaging/infrastructure/sqs-consumer.ts:47 |
| 92 | `NEST-DI-009` | [src/messaging/infrastructure/sqs-consumer.ts:47](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/infrastructure/sqs-consumer.ts#L47) | unavailable value SQSClient at src/messaging/infrastructure/sqs-consumer.ts:47 |
| 93 | `NEST-DI-009` | [src/shared/infrastructure/postgres-transaction-manager.ts:8](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/shared/infrastructure/postgres-transaction-manager.ts#L8) | unavailable value EntityManager at src/shared/infrastructure/postgres-transaction-manager.ts:8 |
| 94 | `NEST-DI-009` | [src/shared/infrastructure/postgres-transaction-manager.ts:8](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/shared/infrastructure/postgres-transaction-manager.ts#L8) | unavailable value EntityManager at src/shared/infrastructure/postgres-transaction-manager.ts:8 |
| 95 | `NEST-DI-009` | [src/wallet/application/list-wallet-ledger.use-case.ts:13](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wallet/application/list-wallet-ledger.use-case.ts#L13) | unavailable value EntityManager at src/wallet/application/list-wallet-ledger.use-case.ts:13 |
| 96 | `NEST-DI-009` | [src/wallet/application/reconcile-wallet.use-case.ts:12](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wallet/application/reconcile-wallet.use-case.ts#L12) | unavailable value EntityManager at src/wallet/application/reconcile-wallet.use-case.ts:12 |
| 97 | `NEST-DI-009` | [test/integration/messaging/sqs-shutdown.worker.ts:56](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/sqs-shutdown.worker.ts#L56) | unavailable value SQSClient at test/integration/messaging/sqs-shutdown.worker.ts:56 |
| 98 | `NEST-GLOBAL-001` | [src/messaging/messaging.module.ts:17](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/messaging.module.ts#L17) | Unresolved shared token |
| 99 | `NEST-GLOBAL-001` | [test/integration/messaging/sqs-shutdown.worker.ts:38](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/sqs-shutdown.worker.ts#L38) | Unresolved shared token |
| 100 | `NEST-GLOBAL-002` | [src/messaging/messaging.module.ts:17](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/messaging.module.ts#L17) | Unresolved shared token |
| 101 | `NEST-GLOBAL-002` | [test/integration/messaging/sqs-shutdown.worker.ts:38](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/sqs-shutdown.worker.ts#L38) | Unresolved shared token |
| 102 | `NEST-GLOBAL-003` | [src/messaging/messaging.module.ts:17](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/messaging.module.ts#L17) | Unresolved shared token |
| 103 | `NEST-GLOBAL-003` | [test/integration/messaging/sqs-shutdown.worker.ts:38](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/sqs-shutdown.worker.ts#L38) | Unresolved shared token |
| 104 | `NEST-MIKRO-001` | [src/app.module.ts:13](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/app.module.ts#L13) | Unresolved argument of @mikro-orm/nestjs#MikroOrmModule.forRoot |
| 105 | `NEST-MOD-001` | [src/app.module.ts:13](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/app.module.ts#L13) | Unresolved import marker |
| 106 | `NEST-MOD-001` | [src/messaging/messaging.module.ts:15](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/messaging.module.ts#L15) | Unresolved import marker |
| 107 | `NEST-MOD-001` | [src/wager/wager.module.ts:24](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wager/wager.module.ts#L24) | Unresolved import marker |
| 108 | `NEST-MOD-001` | [src/wallet/wallet.module.ts:22](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wallet/wallet.module.ts#L22) | Unresolved import marker |
| 109 | `NEST-MOD-002` | [src/app.module.ts:13](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/app.module.ts#L13) | Unresolved import marker |
| 110 | `NEST-MOD-002` | [src/messaging/messaging.module.ts:15](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/messaging.module.ts#L15) | Unresolved import marker |
| 111 | `NEST-MOD-002` | [src/wager/wager.module.ts:24](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wager/wager.module.ts#L24) | Unresolved import marker |
| 112 | `NEST-MOD-002` | [src/wallet/wallet.module.ts:22](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wallet/wallet.module.ts#L22) | Unresolved import marker |
| 113 | `NEST-MOD-003` | [src/app.module.ts:13](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/app.module.ts#L13) | Unresolved import marker |
| 114 | `NEST-MOD-003` | [src/messaging/messaging.module.ts:15](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/messaging.module.ts#L15) | Unresolved import marker |
| 115 | `NEST-MOD-003` | [src/wager/wager.module.ts:24](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wager/wager.module.ts#L24) | Unresolved import marker |
| 116 | `NEST-MOD-003` | [src/wallet/wallet.module.ts:22](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wallet/wallet.module.ts#L22) | Unresolved import marker |
| 117 | `NEST-MOD-004` | [src/app.module.ts:13](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/app.module.ts#L13) | Unresolved collection entry |
| 118 | `NEST-MOD-004` | [src/messaging/messaging.module.ts:15](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/messaging.module.ts#L15) | Unresolved collection entry |
| 119 | `NEST-MOD-004` | [src/wager/wager.module.ts:24](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wager/wager.module.ts#L24) | Unresolved collection entry |
| 120 | `NEST-MOD-004` | [src/wallet/wallet.module.ts:22](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wallet/wallet.module.ts#L22) | Unresolved collection entry |
| 121 | `NEST-MOD-005` | [src/app.module.ts:13](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/app.module.ts#L13) | Unresolved collection entry |
| 122 | `NEST-MOD-005` | [src/messaging/messaging.module.ts:15](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/messaging.module.ts#L15) | Unresolved collection entry |
| 123 | `NEST-MOD-005` | [src/wager/wager.module.ts:24](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wager/wager.module.ts#L24) | Unresolved collection entry |
| 124 | `NEST-MOD-005` | [src/wallet/wallet.module.ts:22](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/wallet/wallet.module.ts#L22) | Unresolved collection entry |
| 125 | `NEST-MOD-008` | [src/messaging/messaging.module.ts:28](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/messaging.module.ts#L28) | Unresolved collection entry |
| 126 | `NEST-MOD-009` | [src/messaging/messaging.module.ts:28](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/messaging.module.ts#L28) | Unresolved local export token |
| 127 | `NEST-PRV-001` | [src/messaging/messaging.module.ts:17](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/messaging/messaging.module.ts#L17) | Unresolved registration token |
| 128 | `NEST-PRV-001` | [test/integration/messaging/sqs-shutdown.worker.ts:38](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/test/integration/messaging/sqs-shutdown.worker.ts#L38) | Unresolved registration token |
| 129 | `NEST-RESP-001` | [src/health/health.controller.ts:18](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/health/health.controller.ts#L18) | Unresolved application route settings |
| 130 | `NEST-RESP-001` | [src/health/health.controller.ts:23](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/health/health.controller.ts#L23) | Unresolved application route settings |
| 131 | `NEST-RESP-001` | [src/observability/metrics.controller.ts:8](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/observability/metrics.controller.ts#L8) | Unresolved application route settings |
| 132 | `NEST-RESP-002` | [src/health/health.controller.ts:18](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/health/health.controller.ts#L18) | Unresolved application route settings |
| 133 | `NEST-RESP-002` | [src/health/health.controller.ts:23](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/health/health.controller.ts#L23) | Unresolved application route settings |
| 134 | `NEST-RESP-002` | [src/observability/metrics.controller.ts:8](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/observability/metrics.controller.ts#L8) | Unresolved application route settings |
| 135 | `NEST-ROUTE-001` | [src/health/health.controller.ts:18](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/health/health.controller.ts#L18) | Unresolved application route settings |
| 136 | `NEST-ROUTE-001` | [src/health/health.controller.ts:23](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/health/health.controller.ts#L23) | Unresolved application route settings |
| 137 | `NEST-ROUTE-001` | [src/observability/metrics.controller.ts:8](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/observability/metrics.controller.ts#L8) | Unresolved application route settings |
| 138 | `NEST-ROUTE-002` | [src/health/health.controller.ts:18](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/health/health.controller.ts#L18) | Unresolved application route settings |
| 139 | `NEST-ROUTE-002` | [src/health/health.controller.ts:23](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/health/health.controller.ts#L23) | Unresolved application route settings |
| 140 | `NEST-ROUTE-002` | [src/observability/metrics.controller.ts:8](https://github.com/PHTixiliski/backend-challenge/blob/3a4d5ffa90bf3872ef004a0622206b14025768bf/src/observability/metrics.controller.ts#L8) | Unresolved application route settings |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.1.3 | 0 | 168 | 74 | 0 |
| `@mikro-orm/core` | 7.2.5 | 0 | 0 | 65 | 0 |
| `@mikro-orm/postgresql` | 7.2.5 | 0 | 13 | 0 | 0 |
| `@mikro-orm/nestjs` | 7.1.0 | 0 | 2 | 1 | 2 |
| `@nestjs/cli` | 12.0.8 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **184** | **140** | **2** |

<details>
<summary>Results by rule (31 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 0 | 65 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 13 | 0 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 1 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 4 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 31 | 21 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 44 | 8 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 2 | 0 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 2 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 2 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 2 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 2 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 2 | 0 | 0 |
| [`NEST-MIKRO-001`](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L57-L60) | 0 | 0 | 1 | 0 |
| [`NEST-MIKRO-002`](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L83-L119) | 0 | 2 | 0 | 2 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 6 | 4 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 6 | 4 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 6 | 4 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 6 | 4 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 6 | 4 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 34 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 4 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 10 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 5 | 2 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 3 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 3 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 3 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 3 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `pg`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-sqs`, `@mikro-orm/cli`, `@mikro-orm/decorators`, `@mikro-orm/migrations`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@swc-node/register`, `@swc/core`, `@types/bun`, `@types/node`, `decimal.js`, `reflect-metadata`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/PHTixiliski/backend-challenge.git
cd backend-challenge
git checkout 3a4d5ffa90bf3872ef004a0622206b14025768bf
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

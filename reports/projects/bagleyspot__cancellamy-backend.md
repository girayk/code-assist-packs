# bagleyspot/cancellamy-backend

The scan reported no problems. 26 of the 815 checks stayed open.

| | |
|---|---|
| Project | [bagleyspot/cancellamy-backend](https://github.com/bagleyspot/cancellamy-backend), "Cancellamy backend: free open-source GDPR data-removal service for Italy" |
| Commit | [`0cfbc92`](https://github.com/bagleyspot/cancellamy-backend/tree/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 131 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 815 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 29 | The code follows the rule |
| Open | 26 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 760 | The rule does not concern this place or the installed version |
| **Total** | **815** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bagleyspot__cancellamy-backend.csv](bagleyspot__cancellamy-backend.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 26 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **26** | |

<details>
<summary>All 26 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-005` | [src/queue/dispatch-queue.service.ts:122](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L122) | Cannot verify bullmq#Queue debounce |
| 2 | `BULLMQ-005` | [src/queue/dispatch-queue.service.ts:215](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L215) | Cannot verify bullmq#Queue debounce |
| 3 | `BULLMQ-005` | [src/queue/dispatch-queue.service.ts:229](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L229) | Cannot verify bullmq#Queue debounce |
| 4 | `BULLMQ-006` | [src/queue/dispatch-queue.service.ts:122](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L122) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 5 | `BULLMQ-006` | [src/queue/dispatch-queue.service.ts:215](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L215) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 6 | `BULLMQ-006` | [src/queue/dispatch-queue.service.ts:229](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L229) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 7 | `BULLMQ-007` | [src/queue/dispatch-queue.service.ts:122](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L122) | Cannot verify bullmq#Queue priority |
| 8 | `BULLMQ-007` | [src/queue/dispatch-queue.service.ts:215](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L215) | Cannot verify bullmq#Queue priority |
| 9 | `BULLMQ-007` | [src/queue/dispatch-queue.service.ts:229](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L229) | Cannot verify bullmq#Queue priority |
| 10 | `BULLMQ-008` | [src/queue/dispatch-queue.service.ts:122](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L122) | Cannot verify bullmq#Queue repeat |
| 11 | `BULLMQ-008` | [src/queue/dispatch-queue.service.ts:215](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L215) | Cannot verify bullmq#Queue repeat |
| 12 | `BULLMQ-008` | [src/queue/dispatch-queue.service.ts:229](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L229) | Cannot verify bullmq#Queue repeat |
| 13 | `BULLMQ-016` | [src/queue/dispatch-queue.service.ts:122](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L122) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 14 | `BULLMQ-016` | [src/queue/dispatch-queue.service.ts:215](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L215) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 15 | `BULLMQ-016` | [src/queue/dispatch-queue.service.ts:229](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L229) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 16 | `BULLMQ-017` | [src/queue/dispatch-queue.service.ts:122](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L122) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 17 | `BULLMQ-017` | [src/queue/dispatch-queue.service.ts:215](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L215) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 18 | `BULLMQ-017` | [src/queue/dispatch-queue.service.ts:229](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L229) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 19 | `IOREDIS-009` | [src/queue/dispatch-queue.service.ts:36](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L36) | Cannot verify ioredis#default protocol |
| 20 | `IOREDIS-010` | [src/queue/dispatch-queue.service.ts:36](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L36) | Cannot verify ioredis#default sentinels |
| 21 | `IOREDIS-016` | [src/queue/dispatch-queue.service.ts:36](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L36) | Cannot verify ioredis#default retryStrategy |
| 22 | `IOREDIS-017` | [src/queue/dispatch-queue.service.ts:36](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L36) | Cannot verify ioredis#default maxRetriesPerRequest |
| 23 | `IOREDIS-019` | [src/queue/dispatch-queue.service.ts:36](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/queue/dispatch-queue.service.ts#L36) | Cannot verify ioredis#default himportFieldsets |
| 24 | `NODEMAILER-009` | [src/sender/smtp-sender.service.ts:74](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/sender/smtp-sender.service.ts#L74) | Cannot verify nodemailer#createTransport secure |
| 25 | `RESEND-004` | [src/mail/transports.ts:32](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/mail/transports.ts#L32) | Unresolved argument of resend#Resend |
| 26 | `RESEND-005` | [src/mail/transports.ts:38](https://github.com/bagleyspot/cancellamy-backend/blob/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb/src/mail/transports.ts#L38) | Cannot verify resend#Resend idempotencyKey |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 11.2.7 | 0 | 0 | 0 | 581 |
| `@nestjs/mongoose` | 11.0.4 | 0 | 0 | 0 | 148 |
| `bullmq` | 6.4.0 | 0 | 3 | 18 | 0 |
| `@nestjs/throttler` | 6.7.1 | 0 | 15 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 15 |
| `nodemailer` | 10.2.1 | 0 | 4 | 1 | 3 |
| `ioredis` | 6.0.0 | 0 | 1 | 5 | 1 |
| `resend` | 6.34.1 | 0 | 1 | 2 | 1 |
| `@nestjs/jwt` | 11.0.2 | 0 | 0 | 0 | 3 |
| `@nestjs/testing` | 11.2.7 | 0 | 0 | 0 | 3 |
| `@nestjs/swagger` | 11.4.7 | 0 | 0 | 0 | 2 |
| `supertest` | 7.3.1 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 11.0.24 | 0 | 0 | 0 | 1 |
| `@nestjs/passport` | 11.0.5 | 0 | 0 | 0 | 1 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `mongoose` | 8.24.6 | 0 | 0 | 0 | 1 |
| `multer` | 2.5.0 | 0 | 1 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **29** | **26** | **760** |

<details>
<summary>Results by rule (90 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 1 | 0 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 1 | 0 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 3 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 3 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 3 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 3 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 3 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 3 | 0 |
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
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 0 | 0 | 1 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 0 | 1 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 18 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 0 | 1 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 201 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 201 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 4 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 4 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 0 | 4 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 12 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 12 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 12 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 12 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 12 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 38 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 18 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 16 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 0 | 1 |
| [`NEST-MONGOOSE-001`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L87) | 0 | 0 | 0 | 1 |
| [`NEST-MONGOOSE-002`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44) | 0 | 0 | 0 | 60 |
| [`NEST-MONGOOSE-004`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose-core.module.ts#L105-L111) | 0 | 0 | 0 | 1 |
| [`NEST-MONGOOSE-005`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14) | 0 | 0 | 0 | 60 |
| [`NEST-MONGOOSE-006`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/factories/definitions.factory.ts#L18-L23) | 0 | 0 | 0 | 26 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 7 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 0 | 3 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 3 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 6 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 6 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 0 | 0 | 1 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 0 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/cli` 11.0.24 (rules cover 12.x), `@nestjs/core` 11.2.7 (rules cover 12.x), `@nestjs/jwt` 11.0.2 (rules cover 12.x), `@nestjs/mongoose` 11.0.4 (rules cover 12.x), `@nestjs/passport` 11.0.5 (rules cover 12.x), `@nestjs/swagger` 11.4.7 (rules cover 12.x), `@nestjs/testing` 11.2.7 (rules cover 12.x), `helmet` 8.3.0 (rules cover 9.x), `mongoose` 8.24.6 (rules cover 9.x).
- **No matching code.** The rules for `pino`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 36 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/cookie-parser`, `@types/express`, `@types/jest`, `@types/js-yaml`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/passport-jwt`, `@types/smtp-server`, `@types/supertest`, `argon2`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `fflate`, `globals`, `jest`, `js-yaml`, `license-checker-rseidelsohn`, `nestjs-pino`, `passport-jwt`, `pdf-lib`, `pino-http`, `prettier`, `reflect-metadata`, `smtp-server`, `standardwebhooks`, `ts-jest`, `ts-node`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bagleyspot/cancellamy-backend.git
cd cancellamy-backend
git checkout 0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

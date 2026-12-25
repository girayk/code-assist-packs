# dev-enoch/relay

The scan reported no problems. 51 of the 146 checks stayed open.

| | |
|---|---|
| Project | [dev-enoch/relay](https://github.com/dev-enoch/relay) |
| Commit | [`fd9a942`](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 31 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 146 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 91 | The code follows the rule |
| Open | 51 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **146** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [dev-enoch__relay.csv](dev-enoch__relay.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 24 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 12 | Another function builds it. |
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 4 | For example, a function builds the configuration. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **51** | |

<details>
<summary>All 51 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-005` | [apps/api/src/outbox/outbox.service.ts:53](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/outbox/outbox.service.ts#L53) | Cannot verify bullmq#Queue debounce |
| 2 | `BULLMQ-006` | [apps/api/src/outbox/outbox.service.ts:53](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/outbox/outbox.service.ts#L53) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 3 | `BULLMQ-007` | [apps/api/src/outbox/outbox.service.ts:53](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/outbox/outbox.service.ts#L53) | Cannot verify bullmq#Queue priority |
| 4 | `BULLMQ-008` | [apps/api/src/outbox/outbox.service.ts:53](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/outbox/outbox.service.ts#L53) | Cannot verify bullmq#Queue repeat |
| 5 | `BULLMQ-016` | [apps/api/src/outbox/outbox.service.ts:53](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/outbox/outbox.service.ts#L53) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 6 | `BULLMQ-017` | [apps/api/src/outbox/outbox.service.ts:53](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/outbox/outbox.service.ts#L53) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 7 | `NEST-DI-006` | [apps/api/src/health/health.controller.ts:8](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/health/health.controller.ts#L8) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [apps/api/src/health/health.controller.ts:9](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/health/health.controller.ts#L9) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [apps/api/src/jobs/jobs.service.ts:15](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/jobs/jobs.service.ts#L15) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [apps/api/src/outbox/outbox.service.ts:15](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/outbox/outbox.service.ts#L15) | Unsupported or implicit key |
| 11 | `NEST-HEALTH-002` | [apps/api/src/health/health.controller.ts:42](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/health/health.controller.ts#L42) | Unresolved unit value |
| 12 | `NEST-MOD-001` | [apps/api/src/app.module.ts:14](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.module.ts#L14) | Unresolved import marker |
| 13 | `NEST-MOD-001` | [apps/api/src/app.module.ts:15](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.module.ts#L15) | Unresolved import marker |
| 14 | `NEST-MOD-001` | [apps/api/src/app.module.ts:21](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.module.ts#L21) | Unresolved import marker |
| 15 | `NEST-MOD-001` | [apps/api/src/health/health.module.ts:7](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/health/health.module.ts#L7) | Unresolved import marker |
| 16 | `NEST-MOD-001` | [apps/api/src/jobs/jobs.module.ts:10](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/jobs/jobs.module.ts#L10) | Unresolved import marker |
| 17 | `NEST-MOD-001` | [apps/api/src/outbox/outbox.module.ts:7](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/outbox/outbox.module.ts#L7) | Unresolved import marker |
| 18 | `NEST-MOD-002` | [apps/api/src/app.module.ts:14](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.module.ts#L14) | Unresolved import marker |
| 19 | `NEST-MOD-002` | [apps/api/src/app.module.ts:15](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.module.ts#L15) | Unresolved import marker |
| 20 | `NEST-MOD-002` | [apps/api/src/app.module.ts:21](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.module.ts#L21) | Unresolved import marker |
| 21 | `NEST-MOD-002` | [apps/api/src/health/health.module.ts:7](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/health/health.module.ts#L7) | Unresolved import marker |
| 22 | `NEST-MOD-002` | [apps/api/src/jobs/jobs.module.ts:10](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/jobs/jobs.module.ts#L10) | Unresolved import marker |
| 23 | `NEST-MOD-002` | [apps/api/src/outbox/outbox.module.ts:7](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/outbox/outbox.module.ts#L7) | Unresolved import marker |
| 24 | `NEST-MOD-003` | [apps/api/src/app.module.ts:14](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.module.ts#L14) | Unresolved import marker |
| 25 | `NEST-MOD-003` | [apps/api/src/app.module.ts:15](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.module.ts#L15) | Unresolved import marker |
| 26 | `NEST-MOD-003` | [apps/api/src/app.module.ts:21](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.module.ts#L21) | Unresolved import marker |
| 27 | `NEST-MOD-003` | [apps/api/src/health/health.module.ts:7](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/health/health.module.ts#L7) | Unresolved import marker |
| 28 | `NEST-MOD-003` | [apps/api/src/jobs/jobs.module.ts:10](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/jobs/jobs.module.ts#L10) | Unresolved import marker |
| 29 | `NEST-MOD-003` | [apps/api/src/outbox/outbox.module.ts:7](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/outbox/outbox.module.ts#L7) | Unresolved import marker |
| 30 | `NEST-MOD-004` | [apps/api/src/app.module.ts:14](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.module.ts#L14) | Unresolved collection entry |
| 31 | `NEST-MOD-004` | [apps/api/src/app.module.ts:15](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.module.ts#L15) | Unresolved collection entry |
| 32 | `NEST-MOD-004` | [apps/api/src/app.module.ts:21](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.module.ts#L21) | Unresolved collection entry |
| 33 | `NEST-MOD-004` | [apps/api/src/health/health.module.ts:7](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/health/health.module.ts#L7) | Unresolved collection entry |
| 34 | `NEST-MOD-004` | [apps/api/src/jobs/jobs.module.ts:10](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/jobs/jobs.module.ts#L10) | Unresolved collection entry |
| 35 | `NEST-MOD-004` | [apps/api/src/outbox/outbox.module.ts:7](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/outbox/outbox.module.ts#L7) | Unresolved collection entry |
| 36 | `NEST-MOD-005` | [apps/api/src/app.module.ts:14](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.module.ts#L14) | Unresolved collection entry |
| 37 | `NEST-MOD-005` | [apps/api/src/app.module.ts:15](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.module.ts#L15) | Unresolved collection entry |
| 38 | `NEST-MOD-005` | [apps/api/src/app.module.ts:21](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.module.ts#L21) | Unresolved collection entry |
| 39 | `NEST-MOD-005` | [apps/api/src/health/health.module.ts:7](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/health/health.module.ts#L7) | Unresolved collection entry |
| 40 | `NEST-MOD-005` | [apps/api/src/jobs/jobs.module.ts:10](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/jobs/jobs.module.ts#L10) | Unresolved collection entry |
| 41 | `NEST-MOD-005` | [apps/api/src/outbox/outbox.module.ts:7](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/outbox/outbox.module.ts#L7) | Unresolved collection entry |
| 42 | `NEST-PIPE-002` | [apps/api/src/main.ts:36](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/main.ts#L36) | Unresolved callable member transform |
| 43 | `NEST-QUEUE-001` | [apps/api/src/workers/jobs.processor.ts:7](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/workers/jobs.processor.ts#L7) | Unresolved participant shape |
| 44 | `NEST-RESP-001` | [apps/api/src/app.controller.ts:8](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.controller.ts#L8) | Unresolved application route settings |
| 45 | `NEST-RESP-002` | [apps/api/src/app.controller.ts:8](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.controller.ts#L8) | Unresolved application route settings |
| 46 | `NEST-ROUTE-001` | [apps/api/src/app.controller.ts:8](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.controller.ts#L8) | Unresolved application route settings |
| 47 | `NEST-ROUTE-002` | [apps/api/src/app.controller.ts:8](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.controller.ts#L8) | Unresolved application route settings |
| 48 | `NEST-SCHED-001` | [apps/api/src/main.ts:17](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/main.ts#L17) | Unresolved named registration |
| 49 | `NEST-SCHED-001` | [apps/api/src/main.ts:17](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/main.ts#L17) | Unresolved named registration |
| 50 | `NEST-TEST-001` | [apps/api/src/app.controller.spec.ts:14](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 51 | `NEST-TEST-001` | [apps/api/src/app.controller.spec.ts:14](https://github.com/dev-enoch/relay/blob/fd9a942a35804e7612a9ffa5b20a7889d8b91f94/apps/api/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.1.2 | 0 | 68 | 39 | 0 |
| `supertest` | 7.3.1 | 0 | 8 | 0 | 0 |
| `bullmq` | 6.3.12 | 0 | 1 | 6 | 0 |
| `@nestjs/bullmq` | 12.0.0 | 0 | 5 | 1 | 0 |
| `@nestjs/testing` | 12.1.2 | 0 | 3 | 2 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 3 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 3 |
| `@nestjs/schedule` | 12.0.2 | 0 | 0 | 2 | 0 |
| `@nestjs/cli` | 12.0.8 | 0 | 1 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 1 | 0 |
| `@prisma/client` | 6.0.0 | 0 | 0 | 0 | 1 |
| `ioredis` | 6.0.0 | 0 | 1 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **91** | **51** | **4** |

<details>
<summary>Results by rule (49 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 1 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 1 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 1 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 3 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 6 | 4 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 10 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 0 | 0 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 1 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 7 | 6 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 7 | 6 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 7 | 6 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 7 | 6 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 7 | 6 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 3 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-QUEUE-001`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.explorer.ts#L112-L113) | 0 | 0 | 1 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 2 | 0 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 2 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 1 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 1 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 1 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 1 | 0 |
| [`NEST-SCHED-001`](https://github.com/nestjs/schedule/blob/3c29c582c4ce17a080d0e9451f64a91c4ccb7cc1/lib/scheduler.orchestrator.ts#L133-L165) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 3 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 2 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 4 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 2 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.0.0 (rules cover 7.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/passport`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/cron`, `@types/express`, `@types/node`, `@types/passport`, `@types/supertest`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `oxlint`, `passport-headerapikey`, `prettier`, `prisma`, `reflect-metadata`, `source-map-support`, `typescript`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/dev-enoch/relay.git
cd relay
git checkout fd9a942a35804e7612a9ffa5b20a7889d8b91f94
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

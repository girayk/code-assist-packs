# daetojecactus/report-daily

The scan reported no problems. 51 of the 440 checks stayed open.

| | |
|---|---|
| Project | [daetojecactus/report-daily](https://github.com/daetojecactus/report-daily) |
| Commit | [`0f9ba7c`](https://github.com/daetojecactus/report-daily/tree/0f9ba7ce7b64b11ab98d958042432bacd658cd8d) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 510 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 440 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 383 | The code follows the rule |
| Open | 51 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **440** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [daetojecactus__report-daily.csv](daetojecactus__report-daily.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 50 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **51** | |

<details>
<summary>All 51 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ANTHROPIC-001` | [src/modules/vendors/llm/\_\_test\_\_/llm.service.spec.ts:88](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/vendors/llm/__test__/llm.service.spec.ts#L88) | Cannot verify @anthropic-ai/sdk#default apiKey, authToken, credentials, config, profile |
| 2 | `ANTHROPIC-001` | [src/modules/vendors/llm/llm.client.ts:30](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/vendors/llm/llm.client.ts#L30) | Cannot verify @anthropic-ai/sdk#default apiKey, authToken, credentials, config, profile |
| 3 | `ANTHROPIC-002` | [src/modules/vendors/llm/\_\_test\_\_/llm.service.spec.ts:88](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/vendors/llm/__test__/llm.service.spec.ts#L88) | Cannot verify @anthropic-ai/sdk#default maxRetries |
| 4 | `ANTHROPIC-002` | [src/modules/vendors/llm/llm.client.ts:30](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/vendors/llm/llm.client.ts#L30) | Cannot verify @anthropic-ai/sdk#default maxRetries |
| 5 | `DRIZZLE-005` | [src/modules/application/trait/trait.schema.ts:35](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/trait/trait.schema.ts#L35) | Unresolved argument of drizzle-orm#sql.join |
| 6 | `DRIZZLE-008` | [src/modules/application/report/template/template.schema.ts:20](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/report/template/template.schema.ts#L20) | Unresolved argument of drizzle-orm#sql.raw |
| 7 | `DRIZZLE-008` | [src/modules/application/report/template/template.schema.ts:24](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/report/template/template.schema.ts#L24) | Unresolved argument of drizzle-orm#sql.raw |
| 8 | `DRIZZLE-008` | [src/modules/application/settings/settings.schema.ts:17](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/settings/settings.schema.ts#L17) | Unresolved argument of drizzle-orm#sql.raw |
| 9 | `DRIZZLE-008` | [src/modules/application/trait/trait-name/trait-name.schema.ts:23](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/trait/trait-name/trait-name.schema.ts#L23) | Unresolved argument of drizzle-orm#sql.raw |
| 10 | `DRIZZLE-008` | [src/modules/application/trait/trait.schema.ts:31](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/trait/trait.schema.ts#L31) | Unresolved argument of drizzle-orm#sql.raw |
| 11 | `DRIZZLE-008` | [src/modules/application/trait/trait.schema.ts:38](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/trait/trait.schema.ts#L38) | Unresolved argument of drizzle-orm#sql.raw |
| 12 | `DRIZZLE-008` | [src/modules/application/trait/trait.schema.ts:38](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/trait/trait.schema.ts#L38) | Unresolved argument of drizzle-orm#sql.raw |
| 13 | `DRIZZLE-008` | [src/modules/application/user/user.schema.ts:55](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/user/user.schema.ts#L55) | Unresolved argument of drizzle-orm#sql.raw |
| 14 | `DRIZZLE-008` | [src/modules/application/user/user.schema.ts:59](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/user/user.schema.ts#L59) | Unresolved argument of drizzle-orm#sql.raw |
| 15 | `IOREDIS-009` | [src/modules/api/telegram/\_\_test\_\_/telegram.poller.int.spec.ts:148](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/api/telegram/__test__/telegram.poller.int.spec.ts#L148) | Cannot verify ioredis#Redis protocol |
| 16 | `IOREDIS-009` | [src/modules/infrastructure/redis/redis.client.ts:19](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/infrastructure/redis/redis.client.ts#L19) | Cannot verify ioredis#Redis protocol |
| 17 | `IOREDIS-010` | [src/modules/api/telegram/\_\_test\_\_/telegram.poller.int.spec.ts:148](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/api/telegram/__test__/telegram.poller.int.spec.ts#L148) | Cannot verify ioredis#Redis sentinels |
| 18 | `IOREDIS-010` | [src/modules/infrastructure/redis/redis.client.ts:19](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/infrastructure/redis/redis.client.ts#L19) | Cannot verify ioredis#Redis sentinels |
| 19 | `IOREDIS-011` | [src/modules/api/telegram/\_\_test\_\_/telegram.poller.int.spec.ts:148](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/api/telegram/__test__/telegram.poller.int.spec.ts#L148) | Cannot verify ioredis#Redis name |
| 20 | `IOREDIS-016` | [src/modules/api/telegram/\_\_test\_\_/telegram.poller.int.spec.ts:148](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/api/telegram/__test__/telegram.poller.int.spec.ts#L148) | Cannot verify ioredis#Redis retryStrategy |
| 21 | `IOREDIS-016` | [src/modules/infrastructure/redis/redis.client.ts:19](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/infrastructure/redis/redis.client.ts#L19) | Cannot verify ioredis#Redis retryStrategy |
| 22 | `IOREDIS-017` | [src/modules/api/telegram/\_\_test\_\_/telegram.poller.int.spec.ts:148](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/api/telegram/__test__/telegram.poller.int.spec.ts#L148) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 23 | `IOREDIS-017` | [src/modules/infrastructure/redis/redis.client.ts:19](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/infrastructure/redis/redis.client.ts#L19) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 24 | `IOREDIS-019` | [src/modules/api/telegram/\_\_test\_\_/telegram.poller.int.spec.ts:148](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/api/telegram/__test__/telegram.poller.int.spec.ts#L148) | Cannot verify ioredis#Redis himportFieldsets |
| 25 | `IOREDIS-019` | [src/modules/infrastructure/redis/redis.client.ts:19](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/infrastructure/redis/redis.client.ts#L19) | Cannot verify ioredis#Redis himportFieldsets |
| 26 | `NEST-LOG-001` | [src/modules/api/slack/\_\_test\_\_/slack.listener.spec.ts:40](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/api/slack/__test__/slack.listener.spec.ts#L40) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 27 | `NEST-LOG-001` | [src/modules/api/telegram/\_\_test\_\_/telegram.poller.int.spec.ts:42](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/api/telegram/__test__/telegram.poller.int.spec.ts#L42) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 28 | `NEST-LOG-001` | [src/modules/application/ai/\_\_test\_\_/ai.service.spec.ts:75](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/ai/__test__/ai.service.spec.ts#L75) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 29 | `NEST-LOG-001` | [src/modules/application/bot/\_\_test\_\_/bot.service.spec.ts:162](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/bot/__test__/bot.service.spec.ts#L162) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 30 | `NEST-LOG-001` | [src/modules/application/bot/admin/broadcast/\_\_test\_\_/broadcast.handler.spec.ts:65](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/bot/admin/broadcast/__test__/broadcast.handler.spec.ts#L65) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 31 | `NEST-LOG-001` | [src/modules/application/bot/admin/settings/\_\_test\_\_/admin-settings.handler.spec.ts:74](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/bot/admin/settings/__test__/admin-settings.handler.spec.ts#L74) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 32 | `NEST-LOG-001` | [src/modules/application/bot/employees/add/\_\_test\_\_/employee-add.handler.spec.ts:89](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/bot/employees/add/__test__/employee-add.handler.spec.ts#L89) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 33 | `NEST-LOG-001` | [src/modules/application/bot/employees/bind/\_\_test\_\_/employee-bind.handler.spec.ts:92](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/bot/employees/bind/__test__/employee-bind.handler.spec.ts#L92) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 34 | `NEST-LOG-001` | [src/modules/application/bot/employees/manage/\_\_test\_\_/employee-manage.handler.spec.ts:79](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/bot/employees/manage/__test__/employee-manage.handler.spec.ts#L79) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 35 | `NEST-LOG-001` | [src/modules/application/bot/templates/add/\_\_test\_\_/template-add.handler.spec.ts:83](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/bot/templates/add/__test__/template-add.handler.spec.ts#L83) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 36 | `NEST-LOG-001` | [src/modules/application/bot/templates/edit/\_\_test\_\_/template-edit.handler.spec.ts:95](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/bot/templates/edit/__test__/template-edit.handler.spec.ts#L95) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 37 | `NEST-LOG-001` | [src/modules/application/bot/templates/shared/\_\_test\_\_/shared-templates.handler.spec.ts:57](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/bot/templates/shared/__test__/shared-templates.handler.spec.ts#L57) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 38 | `NEST-LOG-001` | [src/modules/application/report/\_\_test\_\_/report.composer.spec.ts:82](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/report/__test__/report.composer.spec.ts#L82) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 39 | `NEST-LOG-001` | [src/modules/application/schedule/\_\_test\_\_/schedule.service.spec.ts:37](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/schedule/__test__/schedule.service.spec.ts#L37) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 40 | `NEST-LOG-001` | [src/modules/application/source/gitlab/\_\_test\_\_/gitlab-source.builder.spec.ts:125](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/source/gitlab/__test__/gitlab-source.builder.spec.ts#L125) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 41 | `NEST-LOG-001` | [src/modules/application/source/gitlab/\_\_test\_\_/gitlab-source.scanner.spec.ts:75](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/source/gitlab/__test__/gitlab-source.scanner.spec.ts#L75) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 42 | `NEST-LOG-001` | [src/modules/application/system/\_\_test\_\_/system.cleanup.spec.ts:20](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/system/__test__/system.cleanup.spec.ts#L20) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 43 | `NEST-LOG-001` | [src/modules/application/system/\_\_test\_\_/system.service.spec.ts:29](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/application/system/__test__/system.service.spec.ts#L29) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 44 | `NEST-LOG-001` | [src/modules/queue/\_\_test\_\_/queue.host.spec.ts:23](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/queue/__test__/queue.host.spec.ts#L23) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 45 | `NEST-LOG-001` | [src/modules/queue/inbound/\_\_test\_\_/inbound-queue.processor.spec.ts:35](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/queue/inbound/__test__/inbound-queue.processor.spec.ts#L35) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 46 | `NEST-LOG-001` | [src/modules/tasks/cleanup/\_\_test\_\_/cleanup.task.spec.ts:14](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/tasks/cleanup/__test__/cleanup.task.spec.ts#L14) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 47 | `NEST-LOG-001` | [src/modules/tasks/schedule/\_\_test\_\_/schedule.task.spec.ts:14](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/tasks/schedule/__test__/schedule.task.spec.ts#L14) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 48 | `NEST-LOG-001` | [src/modules/vendors/gitlab/\_\_test\_\_/gitlab.repository.spec.ts:40](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/vendors/gitlab/__test__/gitlab.repository.spec.ts#L40) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 49 | `NEST-LOG-001` | [src/modules/vendors/llm/\_\_test\_\_/llm.service.spec.ts:108](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/vendors/llm/__test__/llm.service.spec.ts#L108) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 50 | `NEST-QUEUE-004` | [src/modules/queue/delivery/delivery-queue.producer.ts:27](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/queue/delivery/delivery-queue.producer.ts#L27) | Unproven registration of "delivery-slack" in DeliveryQueueProducer |
| 51 | `PINO-011` | [src/modules/infrastructure/logger/\_\_test\_\_/logger.constants.spec.ts:15](https://github.com/daetojecactus/report-daily/blob/0f9ba7ce7b64b11ab98d958042432bacd658cd8d/src/modules/infrastructure/logger/__test__/logger.constants.spec.ts#L15) | Cannot verify pino#pino redact.paths |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 192 | 0 | 0 |
| `vitest` | 5.0.5 | 0 | 153 | 0 | 0 |
| `@nestjs/core` | 12.3.2 | 0 | 1 | 24 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 11 | 10 | 0 |
| `ioredis` | 6.0.0 | 0 | 1 | 11 | 1 |
| `@nestjs/bullmq` | 12.0.0 | 0 | 7 | 1 | 0 |
| `pino` | 10.4.0 | 0 | 3 | 1 | 3 |
| `openai` | 7.45.1 | 0 | 5 | 0 | 0 |
| `@anthropic-ai/sdk` | 1.3.0 | 0 | 0 | 4 | 0 |
| `@nestjs/testing` | 12.3.2 | 0 | 4 | 0 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 2 | 0 | 1 |
| `pg` | 8.23.1 | 0 | 2 | 0 | 1 |
| `@nestjs/cli` | 12.0.11 | 0 | 1 | 0 | 0 |
| `bullmq` | 6.5.3 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.3.2 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.2 | 0 | 0 | 0 | 0 |
| `fastify` | 5.12.7 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **383** | **51** | **6** |

<details>
<summary>Results by rule (48 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 2 | 0 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 2 | 0 |
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 9 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 9 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 2 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 2 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 2 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 2 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-LOG-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts#L304-L309) | 0 | 0 | 24 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 3 | 1 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 3 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 4 | 0 | 0 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 2 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 2 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 1 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 0 | 0 | 1 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 1 | 0 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 19 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 122 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 11 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 19 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 60 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 22 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 41 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 6 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 42 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/platform-fastify`, `@nestjs/schedule`, `fastify`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@nestjs-cls/transactional`, `@nestjs-cls/transactional-adapter-drizzle-orm`, `@nestjs/common`, `@slack/socket-mode`, `@slack/web-api`, `@swc/cli`, `@swc/core`, `@testcontainers/postgresql`, `@testcontainers/redis`, `@types/node`, `@types/pg`, `class-transformer`, `class-validator`, `concurrently`, `drizzle-kit`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `liquidjs`, `nestjs-cls`, `nestjs-pino`, `pino-http`, `pino-pretty`, `prettier`, `reflect-metadata`, `typescript`, `typescript-eslint`, `unplugin-swc`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/daetojecactus/report-daily.git
cd report-daily
git checkout 0f9ba7ce7b64b11ab98d958042432bacd658cd8d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

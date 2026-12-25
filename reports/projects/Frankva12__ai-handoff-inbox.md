# Frankva12/ai-handoff-inbox

The scan reported no problems. 64 of the 266 checks stayed open.

| | |
|---|---|
| Project | [Frankva12/ai-handoff-inbox](https://github.com/Frankva12/ai-handoff-inbox), "Support inbox where an LLM agent answers WhatsApp customers first and hands conversations to people safely." |
| Commit | [`34e9cbe`](https://github.com/Frankva12/ai-handoff-inbox/tree/34e9cbea8fc16516a20e8b801c37aca4c6badd76) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 51 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 266 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 189 | The code follows the rule |
| Open | 64 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 13 | The rule does not concern this place or the installed version |
| **Total** | **266** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Frankva12__ai-handoff-inbox.csv](Frankva12__ai-handoff-inbox.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 30 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 22 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 12 | Another function builds it. |
| **Total** | **64** | |

<details>
<summary>All 64 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CIRC-002` | [src/agent/agent.module.ts:45](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/agent/agent.module.ts#L45) | Unresolved factory cycle |
| 2 | `NEST-CIRC-002` | [src/outbound/outbound.module.ts:19](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/outbound/outbound.module.ts#L19) | Unresolved factory cycle |
| 3 | `NEST-CIRC-003` | [src/agent/agent.module.ts:45](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/agent/agent.module.ts#L45) | Unresolved factory cycle |
| 4 | `NEST-CIRC-003` | [src/outbound/outbound.module.ts:19](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/outbound/outbound.module.ts#L19) | Unresolved factory cycle |
| 5 | `NEST-DI-001` | [src/agent/agent.module.ts:47](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/agent/agent.module.ts#L47) | unavailable value ConfigService at src/agent/agent.module.ts:47 |
| 6 | `NEST-DI-001` | [src/outbound/outbound.module.ts:21](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/outbound/outbound.module.ts#L21) | unavailable value ConfigService at src/outbound/outbound.module.ts:21 |
| 7 | `NEST-DI-006` | [src/agent/agent.module.ts:47](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/agent/agent.module.ts#L47) | unavailable value ConfigService at src/agent/agent.module.ts:47 |
| 8 | `NEST-DI-006` | [src/agent/agent.service.ts:34](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/agent/agent.service.ts#L34) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/agent/agent.service.ts:35](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/agent/agent.service.ts#L35) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/conversations/api-key.guard.ts:14](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/conversations/api-key.guard.ts#L14) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/conversations/inbox.service.ts:17](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/conversations/inbox.service.ts#L17) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/db/database.ts:11](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/db/database.ts#L11) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/outbound/outbound.module.ts:21](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/outbound/outbound.module.ts#L21) | unavailable value ConfigService at src/outbound/outbound.module.ts:21 |
| 14 | `NEST-DI-006` | [src/webhooks/inbound.service.ts:18](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/webhooks/inbound.service.ts#L18) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/webhooks/webhooks.controller.ts:25](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/webhooks/webhooks.controller.ts#L25) | Unsupported or implicit key |
| 16 | `NEST-DI-009` | [src/agent/agent.module.ts:47](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/agent/agent.module.ts#L47) | unavailable value ConfigService at src/agent/agent.module.ts:47 |
| 17 | `NEST-DI-009` | [src/agent/agent.service.ts:34](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/agent/agent.service.ts#L34) | Unsupported or implicit key |
| 18 | `NEST-DI-009` | [src/conversations/inbox.service.ts:17](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/conversations/inbox.service.ts#L17) | Unsupported or implicit key |
| 19 | `NEST-DI-009` | [src/outbound/outbound.module.ts:21](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/outbound/outbound.module.ts#L21) | unavailable value ConfigService at src/outbound/outbound.module.ts:21 |
| 20 | `NEST-DI-009` | [src/webhooks/inbound.service.ts:18](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/webhooks/inbound.service.ts#L18) | Unsupported or implicit key |
| 21 | `NEST-MOD-001` | [src/agent/agent.module.ts:40](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/agent/agent.module.ts#L40) | Unresolved import marker |
| 22 | `NEST-MOD-001` | [src/app.module.ts:13](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/app.module.ts#L13) | Unresolved import marker |
| 23 | `NEST-MOD-001` | [src/app.module.ts:14](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/app.module.ts#L14) | Unresolved import marker |
| 24 | `NEST-MOD-001` | [src/conversations/conversations.module.ts:10](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/conversations/conversations.module.ts#L10) | Unresolved import marker |
| 25 | `NEST-MOD-001` | [src/outbound/outbound.module.ts:15](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/outbound/outbound.module.ts#L15) | Unresolved import marker |
| 26 | `NEST-MOD-001` | [src/webhooks/webhooks.module.ts:11](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/webhooks/webhooks.module.ts#L11) | Unresolved import marker |
| 27 | `NEST-MOD-002` | [src/agent/agent.module.ts:40](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/agent/agent.module.ts#L40) | Unresolved import marker |
| 28 | `NEST-MOD-002` | [src/app.module.ts:13](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/app.module.ts#L13) | Unresolved import marker |
| 29 | `NEST-MOD-002` | [src/app.module.ts:14](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/app.module.ts#L14) | Unresolved import marker |
| 30 | `NEST-MOD-002` | [src/conversations/conversations.module.ts:10](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/conversations/conversations.module.ts#L10) | Unresolved import marker |
| 31 | `NEST-MOD-002` | [src/outbound/outbound.module.ts:15](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/outbound/outbound.module.ts#L15) | Unresolved import marker |
| 32 | `NEST-MOD-002` | [src/webhooks/webhooks.module.ts:11](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/webhooks/webhooks.module.ts#L11) | Unresolved import marker |
| 33 | `NEST-MOD-003` | [src/agent/agent.module.ts:40](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/agent/agent.module.ts#L40) | Unresolved import marker |
| 34 | `NEST-MOD-003` | [src/app.module.ts:13](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/app.module.ts#L13) | Unresolved import marker |
| 35 | `NEST-MOD-003` | [src/app.module.ts:14](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/app.module.ts#L14) | Unresolved import marker |
| 36 | `NEST-MOD-003` | [src/conversations/conversations.module.ts:10](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/conversations/conversations.module.ts#L10) | Unresolved import marker |
| 37 | `NEST-MOD-003` | [src/outbound/outbound.module.ts:15](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/outbound/outbound.module.ts#L15) | Unresolved import marker |
| 38 | `NEST-MOD-003` | [src/webhooks/webhooks.module.ts:11](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/webhooks/webhooks.module.ts#L11) | Unresolved import marker |
| 39 | `NEST-MOD-004` | [src/agent/agent.module.ts:40](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/agent/agent.module.ts#L40) | Unresolved collection entry |
| 40 | `NEST-MOD-004` | [src/app.module.ts:13](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/app.module.ts#L13) | Unresolved collection entry |
| 41 | `NEST-MOD-004` | [src/app.module.ts:14](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/app.module.ts#L14) | Unresolved collection entry |
| 42 | `NEST-MOD-004` | [src/conversations/conversations.module.ts:10](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/conversations/conversations.module.ts#L10) | Unresolved collection entry |
| 43 | `NEST-MOD-004` | [src/outbound/outbound.module.ts:15](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/outbound/outbound.module.ts#L15) | Unresolved collection entry |
| 44 | `NEST-MOD-004` | [src/webhooks/webhooks.module.ts:11](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/webhooks/webhooks.module.ts#L11) | Unresolved collection entry |
| 45 | `NEST-MOD-005` | [src/agent/agent.module.ts:40](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/agent/agent.module.ts#L40) | Unresolved collection entry |
| 46 | `NEST-MOD-005` | [src/app.module.ts:13](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/app.module.ts#L13) | Unresolved collection entry |
| 47 | `NEST-MOD-005` | [src/app.module.ts:14](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/app.module.ts#L14) | Unresolved collection entry |
| 48 | `NEST-MOD-005` | [src/conversations/conversations.module.ts:10](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/conversations/conversations.module.ts#L10) | Unresolved collection entry |
| 49 | `NEST-MOD-005` | [src/outbound/outbound.module.ts:15](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/outbound/outbound.module.ts#L15) | Unresolved collection entry |
| 50 | `NEST-MOD-005` | [src/webhooks/webhooks.module.ts:11](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/webhooks/webhooks.module.ts#L11) | Unresolved collection entry |
| 51 | `PG-004` | [src/db/migrate.ts:30](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/db/migrate.ts#L30) | Unresolved condition argument of pg#default.Client |
| 52 | `PG-004` | [test/global-setup.ts:18](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/test/global-setup.ts#L18) | Unresolved condition argument of pg#default.Client |
| 53 | `PG-004` | [test/global-setup.ts:19](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/test/global-setup.ts#L19) | Unresolved condition argument of pg#default.Client |
| 54 | `PG-006` | [src/db/migrate.ts:30](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/db/migrate.ts#L30) | Unresolved argument of pg#default.Client |
| 55 | `PG-006` | [test/global-setup.ts:18](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/test/global-setup.ts#L18) | Unresolved argument of pg#default.Client |
| 56 | `PG-006` | [test/global-setup.ts:19](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/test/global-setup.ts#L19) | Unresolved argument of pg#default.Client |
| 57 | `PG-008` | [src/db/migrate.ts:30](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/db/migrate.ts#L30) | Cannot verify pg#default.Client text |
| 58 | `PG-008` | [test/global-setup.ts:18](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/test/global-setup.ts#L18) | Cannot verify pg#default.Client text |
| 59 | `PG-008` | [test/global-setup.ts:19](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/test/global-setup.ts#L19) | Cannot verify pg#default.Client text |
| 60 | `PG-010` | [src/db/migrate.ts:30](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/db/migrate.ts#L30) | Unresolved condition argument of pg#default.Client |
| 61 | `PG-010` | [test/global-setup.ts:18](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/test/global-setup.ts#L18) | Unresolved condition argument of pg#default.Client |
| 62 | `PG-010` | [test/global-setup.ts:19](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/test/global-setup.ts#L19) | Unresolved condition argument of pg#default.Client |
| 63 | `PG-011` | [src/db/migrate.ts:10](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/src/db/migrate.ts#L10) | Cannot verify pg#default.Client sslnegotiation |
| 64 | `PG-011` | [test/global-setup.ts:12](https://github.com/Frankva12/ai-handoff-inbox/blob/34e9cbea8fc16516a20e8b801c37aca4c6badd76/test/global-setup.ts#L12) | Cannot verify pg#default.Client sslnegotiation |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.5.0 | 0 | 86 | 50 | 0 |
| `pg` | 8.23.1 | 0 | 50 | 14 | 8 |
| `zod` | 4.6.7 | 0 | 35 | 0 | 0 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 8 | 0 | 0 |
| `@anthropic-ai/sdk` | 1.8.0 | 0 | 2 | 0 | 2 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 0 | 1 |
| `@nestjs/swagger` | 12.1.2 | 0 | 1 | 0 | 1 |
| `@nestjs/cli` | 12.0.13 | 0 | 1 | 0 | 0 |
| `bullmq` | 6.7.6 | 0 | 1 | 0 | 0 |
| `ioredis` | 6.0.0 | 0 | 1 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 1 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 1 |
| `@nestjs/testing` | 12.5.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **189** | **64** | **13** |

<details>
<summary>Results by rule (50 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 2 | 0 | 0 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 2 |
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 2 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 2 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 2 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 10 | 9 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 14 | 5 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 8 | 6 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 8 | 6 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 8 | 6 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 8 | 6 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 8 | 6 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 10 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 3 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 2 | 0 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 3 | 0 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 4 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 9 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 3 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 3 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 3 | 6 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 9 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 6 | 3 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 2 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 2 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 2 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 9 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 9 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 19 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/testing`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/node`, `@types/pg`, `@types/supertest`, `@vitest/coverage-v8`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `source-map-support`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Frankva12/ai-handoff-inbox.git
cd ai-handoff-inbox
git checkout 34e9cbea8fc16516a20e8b801c37aca4c6badd76
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

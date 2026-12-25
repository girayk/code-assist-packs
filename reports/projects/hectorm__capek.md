# hectorm/capek

The scan reported no problems. 127 of the 1,291 checks stayed open.

| | |
|---|---|
| Project | [hectorm/capek](https://github.com/hectorm/capek), "Conversational AI platform" |
| Commit | [`6296dfd`](https://github.com/hectorm/capek/tree/6296dfd2c2a8c0472224b9483ec57df5d46bb723) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 315 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,291 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,158 | The code follows the rule |
| Open | 127 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **1,291** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [hectorm__capek.csv](hectorm__capek.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 84 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 43 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **127** | |

<details>
<summary>All 127 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-007` | [features/core/server/lib/authn/oidc.ts:399](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/lib/authn/oidc.ts#L399) | A condition decides whether jose#createRemoteJWKSet runs |
| 2 | `JOSE-009` | [features/core/server/lib/authn/oidc.ts:399](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/lib/authn/oidc.ts#L399) | A condition decides whether jose#createRemoteJWKSet runs |
| 3 | `KYSELY-002` | [features/core/server/lib/database/index.ts:122](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/lib/database/index.ts#L122) | Cannot verify kysely#Kysely dialect |
| 4 | `KYSELY-003` | [features/connectors/server/lib/connections.ts:43](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/connections.ts#L43) | Unresolved argument of kysely#sql.raw |
| 5 | `KYSELY-003` | [features/connectors/server/trpc/routers/connection.ts:37](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/trpc/routers/connection.ts#L37) | Unresolved argument of kysely#sql.raw |
| 6 | `KYSELY-003` | [features/core/server/lib/authz/resources.ts:94](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/lib/authz/resources.ts#L94) | Unresolved argument of kysely#sql.raw |
| 7 | `KYSELY-003` | [features/core/server/lib/authz/resources.ts:109](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/lib/authz/resources.ts#L109) | Unresolved argument of kysely#sql.raw |
| 8 | `KYSELY-003` | [features/core/server/lib/database/pagination.ts:43](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/lib/database/pagination.ts#L43) | A condition decides whether kysely#sql.raw runs |
| 9 | `KYSELY-003` | [features/core/server/lib/database/schema.ts:12](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/lib/database/schema.ts#L12) | A condition decides whether kysely#sql.raw runs |
| 10 | `KYSELY-003` | [features/core/server/lib/database/schema.ts:12](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/lib/database/schema.ts#L12) | A condition decides whether kysely#sql.raw runs |
| 11 | `KYSELY-003` | [features/core/server/lib/database/security.ts:640](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/lib/database/security.ts#L640) | A condition decides whether kysely#sql.raw runs |
| 12 | `KYSELY-003` | [features/core/server/lib/database/security.ts:670](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/lib/database/security.ts#L670) | Unresolved argument of kysely#sql.raw |
| 13 | `KYSELY-003` | [features/core/tests/unit/rls.test.ts:215](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/tests/unit/rls.test.ts#L215) | Unresolved argument of kysely#sql.raw |
| 14 | `KYSELY-003` | [features/core/tests/unit/rls.test.ts:219](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/tests/unit/rls.test.ts#L219) | Unresolved argument of kysely#sql.raw |
| 15 | `KYSELY-003` | [features/core/tests/unit/rls.test.ts:230](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/tests/unit/rls.test.ts#L230) | Unresolved argument of kysely#sql.raw |
| 16 | `NUXT-002` | [features/core/app/composables/payload-data.ts:16](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/app/composables/payload-data.ts#L16) | Unresolved argument of nuxt/app#useAsyncData |
| 17 | `NUXT-012` | [features/core/app/composables/collection-layout.ts:9](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/app/composables/collection-layout.ts#L9) | Unresolved argument of nuxt/app#useCookie |
| 18 | `PG-001` | [features/connectors/server/lib/sql/drivers/postgres.ts:87](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/drivers/postgres.ts#L87) | A condition decides whether pg#default.Client runs |
| 19 | `PG-001` | [features/connectors/server/lib/sql/drivers/postgres.ts:92](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/drivers/postgres.ts#L92) | A condition decides whether pg#default.Client runs |
| 20 | `PG-002` | [features/core/tests/unit/helpers/postgres.ts:27](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/tests/unit/helpers/postgres.ts#L27) | Unresolved argument of pg#default.Pool |
| 21 | `PG-004` | [features/connectors/server/lib/sql/drivers/postgres.ts:87](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/drivers/postgres.ts#L87) | A condition decides whether pg#default.Client runs |
| 22 | `PG-004` | [features/connectors/server/lib/sql/drivers/postgres.ts:92](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/drivers/postgres.ts#L92) | A condition decides whether pg#default.Client runs |
| 23 | `PG-004` | [features/connectors/server/lib/sql/drivers/postgres.ts:104](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/drivers/postgres.ts#L104) | Unresolved condition argument of pg#default.Client |
| 24 | `PG-005` | [features/core/tests/unit/helpers/postgres.ts:27](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/tests/unit/helpers/postgres.ts#L27) | Unresolved argument of pg#default.Pool |
| 25 | `PG-006` | [features/connectors/server/lib/sql/drivers/postgres.ts:87](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/drivers/postgres.ts#L87) | A condition decides whether pg#default.Client runs |
| 26 | `PG-006` | [features/connectors/server/lib/sql/drivers/postgres.ts:92](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/drivers/postgres.ts#L92) | A condition decides whether pg#default.Client runs |
| 27 | `PG-006` | [features/connectors/server/lib/sql/drivers/postgres.ts:104](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/drivers/postgres.ts#L104) | Unresolved argument of pg#default.Client |
| 28 | `PG-006` | [features/core/tests/unit/helpers/postgres.ts:27](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/tests/unit/helpers/postgres.ts#L27) | Unresolved argument of pg#default.Pool |
| 29 | `PG-006` | [features/core/tests/unit/helpers/postgres.ts:38](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/tests/unit/helpers/postgres.ts#L38) | Unresolved argument of pg#default.Pool |
| 30 | `PG-006` | [features/core/tests/unit/helpers/postgres.ts:39](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/tests/unit/helpers/postgres.ts#L39) | Unresolved argument of pg#default.Pool |
| 31 | `PG-008` | [features/connectors/server/lib/sql/drivers/postgres.ts:87](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/drivers/postgres.ts#L87) | A condition decides whether pg#default.Client runs |
| 32 | `PG-008` | [features/connectors/server/lib/sql/drivers/postgres.ts:92](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/drivers/postgres.ts#L92) | A condition decides whether pg#default.Client runs |
| 33 | `PG-008` | [features/connectors/server/lib/sql/drivers/postgres.ts:104](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/drivers/postgres.ts#L104) | Cannot verify pg#default.Client text |
| 34 | `PG-008` | [features/core/tests/unit/helpers/postgres.ts:27](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/tests/unit/helpers/postgres.ts#L27) | Cannot verify pg#default.Pool text |
| 35 | `PG-008` | [features/core/tests/unit/helpers/postgres.ts:38](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/tests/unit/helpers/postgres.ts#L38) | Cannot verify pg#default.Pool text |
| 36 | `PG-008` | [features/core/tests/unit/helpers/postgres.ts:39](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/tests/unit/helpers/postgres.ts#L39) | Cannot verify pg#default.Pool text |
| 37 | `PG-010` | [features/connectors/server/lib/sql/drivers/postgres.ts:87](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/drivers/postgres.ts#L87) | A condition decides whether pg#default.Client runs |
| 38 | `PG-010` | [features/connectors/server/lib/sql/drivers/postgres.ts:92](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/drivers/postgres.ts#L92) | A condition decides whether pg#default.Client runs |
| 39 | `PG-010` | [features/connectors/server/lib/sql/drivers/postgres.ts:104](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/drivers/postgres.ts#L104) | Unresolved condition argument of pg#default.Client |
| 40 | `PG-010` | [features/core/tests/unit/helpers/postgres.ts:27](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/tests/unit/helpers/postgres.ts#L27) | Unresolved argument of pg#default.Pool |
| 41 | `PG-010` | [features/core/tests/unit/helpers/postgres.ts:38](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/tests/unit/helpers/postgres.ts#L38) | Unresolved condition argument of pg#default.Pool |
| 42 | `PG-010` | [features/core/tests/unit/helpers/postgres.ts:39](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/tests/unit/helpers/postgres.ts#L39) | Unresolved condition argument of pg#default.Pool |
| 43 | `PG-011` | [features/connectors/server/lib/sql/drivers/postgres.ts:46](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/drivers/postgres.ts#L46) | Cannot verify pg#default.Client sslnegotiation |
| 44 | `PG-011` | [features/connectors/server/lib/sql/drivers/postgres.ts:50](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/drivers/postgres.ts#L50) | Cannot verify pg#default.Client sslnegotiation |
| 45 | `PG-014` | [features/connectors/server/lib/sql/drivers/postgres.ts:50](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/drivers/postgres.ts#L50) | Cannot verify pg#default.Client ssl |
| 46 | `PG-019` | [features/core/tests/unit/helpers/postgres.ts:27](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/tests/unit/helpers/postgres.ts#L27) | Unresolved argument of pg#default.Pool |
| 47 | `PINO-001` | [features/core/server/lib/logger.ts:13](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/lib/logger.ts#L13) | Cannot verify pino#default prettyPrint |
| 48 | `PINO-002` | [features/core/server/lib/logger.ts:13](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/lib/logger.ts#L13) | Cannot verify pino#default customLevels |
| 49 | `PINO-003` | [features/core/server/lib/logger.ts:13](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/lib/logger.ts#L13) | Cannot verify pino#default transport |
| 50 | `PINO-007` | [features/core/server/lib/logger.ts:13](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/lib/logger.ts#L13) | Cannot verify pino#default transport.targets |
| 51 | `PINO-009` | [features/core/server/lib/logger.ts:13](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/lib/logger.ts#L13) | Cannot verify pino#default mixin |
| 52 | `PINO-010` | [features/core/server/lib/logger.ts:13](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/lib/logger.ts#L13) | Cannot verify pino#default levelComparison |
| 53 | `PINO-011` | [features/core/server/lib/logger.ts:13](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/lib/logger.ts#L13) | Cannot verify pino#default redact.paths |
| 54 | `TRPC-009` | [features/core/server/trpc/init.ts:24](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/init.ts#L24) | Cannot verify @trpc/server#initTRPC.context transformer |
| 55 | `TRPC-010` | [features/ai/server/trpc/routers/agent.ts:47](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/agent.ts#L47) | A condition decides whether @trpc/server#TRPCError runs |
| 56 | `TRPC-010` | [features/ai/server/trpc/routers/agent.ts:107](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/agent.ts#L107) | A condition decides whether @trpc/server#TRPCError runs |
| 57 | `TRPC-010` | [features/ai/server/trpc/routers/agent.ts:139](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/agent.ts#L139) | A condition decides whether @trpc/server#TRPCError runs |
| 58 | `TRPC-010` | [features/ai/server/trpc/routers/agent.ts:479](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/agent.ts#L479) | A condition decides whether @trpc/server#TRPCError runs |
| 59 | `TRPC-010` | [features/ai/server/trpc/routers/chat-session.ts:172](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/chat-session.ts#L172) | A condition decides whether @trpc/server#TRPCError runs |
| 60 | `TRPC-010` | [features/ai/server/trpc/routers/chat-session.ts:297](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/chat-session.ts#L297) | A condition decides whether @trpc/server#TRPCError runs |
| 61 | `TRPC-010` | [features/ai/server/trpc/routers/llm-provider.ts:210](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/llm-provider.ts#L210) | A condition decides whether @trpc/server#TRPCError runs |
| 62 | `TRPC-010` | [features/ai/server/trpc/routers/skill.ts:109](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/skill.ts#L109) | A condition decides whether @trpc/server#TRPCError runs |
| 63 | `TRPC-010` | [features/ai/server/trpc/routers/skill.ts:117](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/skill.ts#L117) | A condition decides whether @trpc/server#TRPCError runs |
| 64 | `TRPC-010` | [features/ai/server/trpc/routers/skill.ts:197](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/skill.ts#L197) | A condition decides whether @trpc/server#TRPCError runs |
| 65 | `TRPC-010` | [features/ai/server/trpc/routers/skill.ts:205](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/skill.ts#L205) | A condition decides whether @trpc/server#TRPCError runs |
| 66 | `TRPC-010` | [features/ai/server/trpc/routers/skill.ts:235](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/skill.ts#L235) | A condition decides whether @trpc/server#TRPCError runs |
| 67 | `TRPC-010` | [features/connectors/server/lib/sql/index.ts:53](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/index.ts#L53) | A condition decides whether @trpc/server#TRPCError runs |
| 68 | `TRPC-010` | [features/connectors/server/lib/sql/index.ts:60](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/index.ts#L60) | A condition decides whether @trpc/server#TRPCError runs |
| 69 | `TRPC-010` | [features/connectors/server/trpc/routers/connection.ts:49](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/trpc/routers/connection.ts#L49) | A condition decides whether @trpc/server#TRPCError runs |
| 70 | `TRPC-010` | [features/core/server/trpc/access.ts:90](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/access.ts#L90) | A condition decides whether @trpc/server#TRPCError runs |
| 71 | `TRPC-010` | [features/core/server/trpc/init.ts:94](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/init.ts#L94) | A condition decides whether @trpc/server#TRPCError runs |
| 72 | `TRPC-010` | [features/core/server/trpc/routers/group.ts:210](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/routers/group.ts#L210) | A condition decides whether @trpc/server#TRPCError runs |
| 73 | `TRPC-010` | [features/core/server/trpc/routers/group.ts:266](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/routers/group.ts#L266) | A condition decides whether @trpc/server#TRPCError runs |
| 74 | `TRPC-010` | [features/core/server/trpc/routers/settings.ts:103](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/routers/settings.ts#L103) | A condition decides whether @trpc/server#TRPCError runs |
| 75 | `TRPC-010` | [features/core/server/trpc/routers/user.ts:292](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/routers/user.ts#L292) | A condition decides whether @trpc/server#TRPCError runs |
| 76 | `TRPC-010` | [features/core/server/trpc/routers/user.ts:366](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/routers/user.ts#L366) | A condition decides whether @trpc/server#TRPCError runs |
| 77 | `TRPC-011` | [features/ai/server/trpc/routers/agent.ts:47](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/agent.ts#L47) | A condition decides whether @trpc/server#TRPCError runs |
| 78 | `TRPC-011` | [features/ai/server/trpc/routers/agent.ts:107](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/agent.ts#L107) | A condition decides whether @trpc/server#TRPCError runs |
| 79 | `TRPC-011` | [features/ai/server/trpc/routers/agent.ts:139](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/agent.ts#L139) | A condition decides whether @trpc/server#TRPCError runs |
| 80 | `TRPC-011` | [features/ai/server/trpc/routers/agent.ts:479](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/agent.ts#L479) | A condition decides whether @trpc/server#TRPCError runs |
| 81 | `TRPC-011` | [features/ai/server/trpc/routers/chat-session.ts:172](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/chat-session.ts#L172) | A condition decides whether @trpc/server#TRPCError runs |
| 82 | `TRPC-011` | [features/ai/server/trpc/routers/chat-session.ts:297](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/chat-session.ts#L297) | A condition decides whether @trpc/server#TRPCError runs |
| 83 | `TRPC-011` | [features/ai/server/trpc/routers/llm-provider.ts:210](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/llm-provider.ts#L210) | A condition decides whether @trpc/server#TRPCError runs |
| 84 | `TRPC-011` | [features/ai/server/trpc/routers/skill.ts:109](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/skill.ts#L109) | A condition decides whether @trpc/server#TRPCError runs |
| 85 | `TRPC-011` | [features/ai/server/trpc/routers/skill.ts:117](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/skill.ts#L117) | A condition decides whether @trpc/server#TRPCError runs |
| 86 | `TRPC-011` | [features/ai/server/trpc/routers/skill.ts:197](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/skill.ts#L197) | A condition decides whether @trpc/server#TRPCError runs |
| 87 | `TRPC-011` | [features/ai/server/trpc/routers/skill.ts:205](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/skill.ts#L205) | A condition decides whether @trpc/server#TRPCError runs |
| 88 | `TRPC-011` | [features/ai/server/trpc/routers/skill.ts:235](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/skill.ts#L235) | A condition decides whether @trpc/server#TRPCError runs |
| 89 | `TRPC-011` | [features/connectors/server/lib/sql/index.ts:53](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/index.ts#L53) | A condition decides whether @trpc/server#TRPCError runs |
| 90 | `TRPC-011` | [features/connectors/server/lib/sql/index.ts:60](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/index.ts#L60) | A condition decides whether @trpc/server#TRPCError runs |
| 91 | `TRPC-011` | [features/connectors/server/trpc/routers/connection.ts:49](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/trpc/routers/connection.ts#L49) | A condition decides whether @trpc/server#TRPCError runs |
| 92 | `TRPC-011` | [features/core/server/trpc/access.ts:90](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/access.ts#L90) | A condition decides whether @trpc/server#TRPCError runs |
| 93 | `TRPC-011` | [features/core/server/trpc/init.ts:94](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/init.ts#L94) | A condition decides whether @trpc/server#TRPCError runs |
| 94 | `TRPC-011` | [features/core/server/trpc/routers/group.ts:210](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/routers/group.ts#L210) | A condition decides whether @trpc/server#TRPCError runs |
| 95 | `TRPC-011` | [features/core/server/trpc/routers/group.ts:266](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/routers/group.ts#L266) | A condition decides whether @trpc/server#TRPCError runs |
| 96 | `TRPC-011` | [features/core/server/trpc/routers/settings.ts:103](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/routers/settings.ts#L103) | A condition decides whether @trpc/server#TRPCError runs |
| 97 | `TRPC-011` | [features/core/server/trpc/routers/user.ts:292](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/routers/user.ts#L292) | A condition decides whether @trpc/server#TRPCError runs |
| 98 | `TRPC-011` | [features/core/server/trpc/routers/user.ts:366](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/routers/user.ts#L366) | A condition decides whether @trpc/server#TRPCError runs |
| 99 | `TRPC-012` | [features/ai/server/trpc/routers/agent.ts:47](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/agent.ts#L47) | A condition decides whether @trpc/server#TRPCError runs |
| 100 | `TRPC-012` | [features/ai/server/trpc/routers/agent.ts:107](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/agent.ts#L107) | A condition decides whether @trpc/server#TRPCError runs |
| 101 | `TRPC-012` | [features/ai/server/trpc/routers/agent.ts:139](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/agent.ts#L139) | A condition decides whether @trpc/server#TRPCError runs |
| 102 | `TRPC-012` | [features/ai/server/trpc/routers/agent.ts:479](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/agent.ts#L479) | A condition decides whether @trpc/server#TRPCError runs |
| 103 | `TRPC-012` | [features/ai/server/trpc/routers/chat-session.ts:172](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/chat-session.ts#L172) | A condition decides whether @trpc/server#TRPCError runs |
| 104 | `TRPC-012` | [features/ai/server/trpc/routers/chat-session.ts:297](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/chat-session.ts#L297) | A condition decides whether @trpc/server#TRPCError runs |
| 105 | `TRPC-012` | [features/ai/server/trpc/routers/llm-provider.ts:210](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/llm-provider.ts#L210) | A condition decides whether @trpc/server#TRPCError runs |
| 106 | `TRPC-012` | [features/ai/server/trpc/routers/skill.ts:109](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/skill.ts#L109) | A condition decides whether @trpc/server#TRPCError runs |
| 107 | `TRPC-012` | [features/ai/server/trpc/routers/skill.ts:117](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/skill.ts#L117) | A condition decides whether @trpc/server#TRPCError runs |
| 108 | `TRPC-012` | [features/ai/server/trpc/routers/skill.ts:197](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/skill.ts#L197) | A condition decides whether @trpc/server#TRPCError runs |
| 109 | `TRPC-012` | [features/ai/server/trpc/routers/skill.ts:205](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/skill.ts#L205) | A condition decides whether @trpc/server#TRPCError runs |
| 110 | `TRPC-012` | [features/ai/server/trpc/routers/skill.ts:235](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/server/trpc/routers/skill.ts#L235) | A condition decides whether @trpc/server#TRPCError runs |
| 111 | `TRPC-012` | [features/connectors/server/lib/sql/index.ts:53](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/index.ts#L53) | A condition decides whether @trpc/server#TRPCError runs |
| 112 | `TRPC-012` | [features/connectors/server/lib/sql/index.ts:60](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/lib/sql/index.ts#L60) | A condition decides whether @trpc/server#TRPCError runs |
| 113 | `TRPC-012` | [features/connectors/server/trpc/routers/connection.ts:49](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/server/trpc/routers/connection.ts#L49) | A condition decides whether @trpc/server#TRPCError runs |
| 114 | `TRPC-012` | [features/core/server/trpc/access.ts:90](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/access.ts#L90) | A condition decides whether @trpc/server#TRPCError runs |
| 115 | `TRPC-012` | [features/core/server/trpc/init.ts:94](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/init.ts#L94) | A condition decides whether @trpc/server#TRPCError runs |
| 116 | `TRPC-012` | [features/core/server/trpc/routers/group.ts:210](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/routers/group.ts#L210) | A condition decides whether @trpc/server#TRPCError runs |
| 117 | `TRPC-012` | [features/core/server/trpc/routers/group.ts:266](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/routers/group.ts#L266) | A condition decides whether @trpc/server#TRPCError runs |
| 118 | `TRPC-012` | [features/core/server/trpc/routers/settings.ts:103](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/routers/settings.ts#L103) | A condition decides whether @trpc/server#TRPCError runs |
| 119 | `TRPC-012` | [features/core/server/trpc/routers/user.ts:292](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/routers/user.ts#L292) | A condition decides whether @trpc/server#TRPCError runs |
| 120 | `TRPC-012` | [features/core/server/trpc/routers/user.ts:366](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/trpc/routers/user.ts#L366) | A condition decides whether @trpc/server#TRPCError runs |
| 121 | `VUE-010` | [features/ai/app/stores/chat.ts:76](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/ai/app/stores/chat.ts#L76) | Unresolved argument of vue#shallowReactive |
| 122 | `VUE-011` | [features/connectors/app/utils/editors.ts:49](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/connectors/app/utils/editors.ts#L49) | Unresolved argument of vue#defineAsyncComponent |
| 123 | `VUE-011` | [features/core/app/composables/features.ts:17](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/app/composables/features.ts#L17) | Unresolved argument of vue#defineAsyncComponent |
| 124 | `ZOD-028` | [features/core/server/tasks/database/seed.ts:136](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/tasks/database/seed.ts#L136) | A condition decides whether zod/v4#z.object runs |
| 125 | `ZOD-028` | [features/core/server/tasks/database/seed.ts:156](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/tasks/database/seed.ts#L156) | Unresolved argument of zod/v4#z.object |
| 126 | `ZOD-028` | [features/core/server/tasks/database/seed.ts:173](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/server/tasks/database/seed.ts#L173) | A condition decides whether zod/v4#z.object runs |
| 127 | `ZOD-028` | [features/core/tests/unit/helpers/db.ts:89](https://github.com/hectorm/capek/blob/6296dfd2c2a8c0472224b9483ec57df5d46bb723/features/core/tests/unit/helpers/db.ts#L89) | Unresolved argument of zod/v4#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 697 | 4 | 0 |
| `@trpc/server` | 11.35.2 | 0 | 251 | 67 | 0 |
| `vitest` | 5.1.2 | 0 | 133 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 50 | 29 | 5 |
| `kysely` | 0.29.9 | 0 | 3 | 13 | 0 |
| `vue` | 3.5.46 | 0 | 12 | 3 | 0 |
| `jose` | 6.2.19 | 0 | 6 | 2 | 0 |
| `nuxt` | 4.7.1 | 0 | 5 | 2 | 1 |
| `pino` | 10.4.0 | 0 | 0 | 7 | 0 |
| `vite` | 8.4.0 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,158** | **127** | **6** |

<details>
<summary>Results by rule (63 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 1 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 0 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 4 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 0 | 1 | 0 |
| [`KYSELY-003`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/raw-builder/sql.ts#L429-L441) | 0 | 2 | 12 | 0 |
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`NUXT-002`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L411-L415) | 0 | 0 | 1 | 0 |
| [`NUXT-003`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 0 | 0 | 1 |
| [`NUXT-007`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/index.ts#L6-L8) | 0 | 4 | 0 | 0 |
| [`NUXT-012`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 0 | 1 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 5 | 2 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 2 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 4 | 3 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 2 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 4 | 6 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 6 | 4 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 10 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 4 | 6 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 2 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 1 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 2 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 2 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 1 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 2 | 1 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 7 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 3 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 1 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 1 | 0 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 1 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 1 | 0 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 1 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 1 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 83 | 22 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 83 | 22 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 83 | 22 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 5 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 96 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 2 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 26 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 3 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 12 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 0 | 1 | 0 |
| [`VUE-011`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiAsyncComponent.ts#L47-L65) | 0 | 0 | 2 | 0 |
| [`ZOD-004`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 11 | 0 | 0 |
| [`ZOD-016`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 9 | 0 | 0 |
| [`ZOD-018`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 1 | 0 | 0 |
| [`ZOD-020`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 7 | 0 | 0 |
| [`ZOD-022`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 7 | 0 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 174 | 4 | 0 |
| [`ZOD-030`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 45 | 0 | 0 |
| [`ZOD-032`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 71 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 372 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 59 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@azure/identity`, `@clickhouse/client`, `@electric-sql/pglite`, `@electric-sql/pglite-socket`, `@eslint/js`, `@ianvs/prettier-plugin-sort-imports`, `@iconify-json/lucide`, `@iconify-json/simple-icons`, `@jitl/quickjs-wasmfile-release-asyncify`, `@nuxt/devtools`, `@nuxt/eslint`, `@nuxt/fonts`, `@nuxt/icon`, `@nuxt/image`, `@nuxt/ui`, `@nuxtjs/color-mode`, `@nuxtjs/i18n`, `@pinia/nuxt`, `@playwright/test`, `@tediousjs/connection-string`, `@trpc/client`, `@types/jmespath`, `@types/node`, `@types/pg`, `@vue/devtools-api`, `@vueuse/core`, `@vueuse/nuxt`, `comment-parser`, `dompurify`, `echarts`, `echarts-gl`, `eslint`, `eslint-config-prettier`, `eslint-plugin-better-tailwindcss`, `eslint-plugin-vue`, `github-markdown-css`, `globals`, `h3`, `jmespath`, `jsdom`, `mariadb`, `marked`, `nitropack`, `npm-run-all2`, `oauth4webapi`, `pinia`, `pino-pretty`, `prettier`, `prettier-plugin-tailwindcss`, `quickjs-emscripten-core`, `superjson`, `tedious`, `trpc-nuxt`, `typescript`, `typescript-eslint`, `vue-i18n`, `vue-router`, `vue-tsc`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/hectorm/capek.git
cd capek
git checkout 6296dfd2c2a8c0472224b9483ec57df5d46bb723
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

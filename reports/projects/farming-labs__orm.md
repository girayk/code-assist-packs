# farming-labs/orm

The scan reported no problems. 251 of the 1,034 checks stayed open.

| | |
|---|---|
| Project | [farming-labs/orm](https://github.com/farming-labs/orm) |
| Commit | [`32e3559`](https://github.com/farming-labs/orm/tree/32e355926dfe09d7cf299ec58f935abbbe531284) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 178 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,034 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 617 | The code follows the rule |
| Open | 251 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 166 | The rule does not concern this place or the installed version |
| **Total** | **1,034** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [farming-labs__orm.csv](farming-labs__orm.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 194 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| No separate reason recorded | 28 | Usually a project-wide gap, listed below, keeps these checks open. |
| A configuration value cannot be read | 13 | For example, a function builds the configuration. |
| An export or result cannot be read | 12 | Another function builds it. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **251** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([apps/docs/next.config.ts:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/next.config.ts#L1))

<details>
<summary>All 251 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MYSQL2-002` | [apps/demo/src/runtime/drizzle/mysql.ts:18](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/mysql.ts#L18) | Cannot verify mysql2/promise#default.createPool ssl |
| 2 | `MYSQL2-002` | [apps/demo/src/runtime/drizzle/mysql.ts:29](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/mysql.ts#L29) | Cannot verify mysql2/promise#default.createPool ssl |
| 3 | `MYSQL2-002` | [apps/demo/src/runtime/drizzle/mysql.ts:45](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/mysql.ts#L45) | Cannot verify mysql2/promise#default.createPool ssl |
| 4 | `MYSQL2-002` | [apps/demo/src/runtime/shared/availability.ts:37](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/shared/availability.ts#L37) | Cannot verify mysql2/promise#default.createPool ssl |
| 5 | `MYSQL2-002` | [apps/demo/src/runtime/sql/mysql.ts:18](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/mysql.ts#L18) | Cannot verify mysql2/promise#default.createPool ssl |
| 6 | `MYSQL2-002` | [apps/demo/src/runtime/sql/mysql.ts:29](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/mysql.ts#L29) | Cannot verify mysql2/promise#default.createPool ssl |
| 7 | `MYSQL2-002` | [apps/demo/src/runtime/sql/mysql.ts:45](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/mysql.ts#L45) | Cannot verify mysql2/promise#default.createPool ssl |
| 8 | `MYSQL2-002` | [apps/demo/src/runtime/sql/mysql.ts:83](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/mysql.ts#L83) | Cannot verify mysql2/promise#default.createPool ssl |
| 9 | `MYSQL2-002` | [apps/demo/src/runtime/sql/mysql.ts:99](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/mysql.ts#L99) | Cannot verify mysql2/promise#default.createPool ssl |
| 10 | `MYSQL2-002` | [packages/kysely/test/local.integration.ts:218](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L218) | Cannot verify mysql2/promise#default.createPool ssl |
| 11 | `MYSQL2-002` | [packages/kysely/test/local.integration.ts:335](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L335) | Cannot verify mysql2/promise#default.createPool ssl |
| 12 | `MYSQL2-002` | [packages/kysely/test/local.integration.ts:351](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L351) | Cannot verify mysql2/promise#default.createPool ssl |
| 13 | `MYSQL2-002` | [packages/kysely/test/local.integration.ts:360](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L360) | Cannot verify mysql2/promise#default.createPool ssl |
| 14 | `MYSQL2-002` | [packages/kysely/test/local.integration.ts:368](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L368) | Cannot verify mysql2#default.createPool ssl |
| 15 | `MYSQL2-002` | [packages/kysely/test/local.integration.ts:388](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L388) | Cannot verify mysql2/promise#default.createPool ssl |
| 16 | `MYSQL2-002` | [packages/prisma/test/local.integration.ts:256](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/prisma/test/local.integration.ts#L256) | Cannot verify mysql2/promise#default.createPool ssl |
| 17 | `MYSQL2-002` | [packages/prisma/test/local.integration.ts:339](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/prisma/test/local.integration.ts#L339) | Cannot verify mysql2/promise#default.createPool ssl |
| 18 | `MYSQL2-002` | [packages/prisma/test/local.integration.ts:359](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/prisma/test/local.integration.ts#L359) | Cannot verify mysql2/promise#default.createPool ssl |
| 19 | `MYSQL2-002` | [packages/prisma/test/local.integration.ts:372](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/prisma/test/local.integration.ts#L372) | Cannot verify mysql2/promise#default.createPool ssl |
| 20 | `MYSQL2-003` | [apps/demo/src/runtime/drizzle/mysql.ts:18](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/mysql.ts#L18) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 21 | `MYSQL2-003` | [apps/demo/src/runtime/drizzle/mysql.ts:29](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/mysql.ts#L29) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 22 | `MYSQL2-003` | [apps/demo/src/runtime/drizzle/mysql.ts:45](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/mysql.ts#L45) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 23 | `MYSQL2-003` | [apps/demo/src/runtime/shared/availability.ts:37](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/shared/availability.ts#L37) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 24 | `MYSQL2-003` | [apps/demo/src/runtime/sql/mysql.ts:18](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/mysql.ts#L18) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 25 | `MYSQL2-003` | [apps/demo/src/runtime/sql/mysql.ts:29](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/mysql.ts#L29) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 26 | `MYSQL2-003` | [apps/demo/src/runtime/sql/mysql.ts:45](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/mysql.ts#L45) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 27 | `MYSQL2-003` | [apps/demo/src/runtime/sql/mysql.ts:83](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/mysql.ts#L83) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 28 | `MYSQL2-003` | [apps/demo/src/runtime/sql/mysql.ts:99](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/mysql.ts#L99) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 29 | `MYSQL2-003` | [packages/drizzle/test/local.integration.ts:78](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/drizzle/test/local.integration.ts#L78) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 30 | `MYSQL2-003` | [packages/kysely/test/local.integration.ts:218](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L218) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 31 | `MYSQL2-003` | [packages/kysely/test/local.integration.ts:335](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L335) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 32 | `MYSQL2-003` | [packages/kysely/test/local.integration.ts:351](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L351) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 33 | `MYSQL2-003` | [packages/kysely/test/local.integration.ts:360](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L360) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 34 | `MYSQL2-003` | [packages/kysely/test/local.integration.ts:368](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L368) | Cannot verify mysql2#default.createPool maxPreparedStatements |
| 35 | `MYSQL2-003` | [packages/kysely/test/local.integration.ts:388](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L388) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 36 | `MYSQL2-003` | [packages/mikroorm/test/local.integration.ts:80](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/mikroorm/test/local.integration.ts#L80) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 37 | `MYSQL2-003` | [packages/prisma/test/local.integration.ts:256](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/prisma/test/local.integration.ts#L256) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 38 | `MYSQL2-003` | [packages/prisma/test/local.integration.ts:339](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/prisma/test/local.integration.ts#L339) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 39 | `MYSQL2-003` | [packages/prisma/test/local.integration.ts:359](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/prisma/test/local.integration.ts#L359) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 40 | `MYSQL2-003` | [packages/prisma/test/local.integration.ts:372](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/prisma/test/local.integration.ts#L372) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 41 | `MYSQL2-003` | [packages/sequelize/test/local.integration.ts:72](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sequelize/test/local.integration.ts#L72) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 42 | `MYSQL2-003` | [packages/sql/test/local.integration.ts:231](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L231) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 43 | `MYSQL2-003` | [packages/typeorm/test/local.integration.ts:93](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/typeorm/test/local.integration.ts#L93) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 44 | `MYSQL2-004` | [apps/demo/src/runtime/drizzle/mysql.ts:21](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/mysql.ts#L21) | Unresolved argument of mysql2/promise#default.createPool |
| 45 | `MYSQL2-004` | [apps/demo/src/runtime/drizzle/mysql.ts:32](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/mysql.ts#L32) | Unresolved argument of mysql2/promise#default.createPool |
| 46 | `MYSQL2-004` | [apps/demo/src/runtime/drizzle/mysql.ts:49](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/mysql.ts#L49) | Unresolved argument of mysql2/promise#default.createPool |
| 47 | `MYSQL2-004` | [apps/demo/src/runtime/sql/mysql.ts:21](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/mysql.ts#L21) | Unresolved argument of mysql2/promise#default.createPool |
| 48 | `MYSQL2-004` | [apps/demo/src/runtime/sql/mysql.ts:32](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/mysql.ts#L32) | Unresolved argument of mysql2/promise#default.createPool |
| 49 | `MYSQL2-004` | [apps/demo/src/runtime/sql/mysql.ts:49](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/mysql.ts#L49) | Unresolved argument of mysql2/promise#default.createPool |
| 50 | `MYSQL2-004` | [apps/demo/src/runtime/sql/mysql.ts:86](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/mysql.ts#L86) | Unresolved argument of mysql2/promise#default.createPool |
| 51 | `MYSQL2-004` | [packages/drizzle/test/local.integration.ts:267](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/drizzle/test/local.integration.ts#L267) | Unresolved argument of mysql2/promise#default.createPool |
| 52 | `MYSQL2-004` | [packages/drizzle/test/local.integration.ts:284](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/drizzle/test/local.integration.ts#L284) | Unresolved argument of mysql2/promise#default.createPool |
| 53 | `MYSQL2-004` | [packages/drizzle/test/local.integration.ts:290](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/drizzle/test/local.integration.ts#L290) | Unresolved argument of mysql2/promise#default.createPool |
| 54 | `MYSQL2-004` | [packages/drizzle/test/local.integration.ts:312](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/drizzle/test/local.integration.ts#L312) | Unresolved argument of mysql2/promise#default.createPool |
| 55 | `MYSQL2-004` | [packages/kysely/test/local.integration.ts:338](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L338) | Unresolved argument of mysql2/promise#default.createPool |
| 56 | `MYSQL2-004` | [packages/kysely/test/local.integration.ts:355](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L355) | Unresolved argument of mysql2/promise#default.createPool |
| 57 | `MYSQL2-004` | [packages/kysely/test/local.integration.ts:361](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L361) | Unresolved argument of mysql2/promise#default.createPool |
| 58 | `MYSQL2-004` | [packages/kysely/test/local.integration.ts:389](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L389) | Unresolved argument of mysql2/promise#default.createPool |
| 59 | `MYSQL2-004` | [packages/mikroorm/test/local.integration.ts:205](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/mikroorm/test/local.integration.ts#L205) | Unresolved argument of mysql2/promise#default.createPool |
| 60 | `MYSQL2-004` | [packages/mikroorm/test/local.integration.ts:255](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/mikroorm/test/local.integration.ts#L255) | Unresolved argument of mysql2/promise#default.createPool |
| 61 | `MYSQL2-004` | [packages/prisma/test/local.integration.ts:342](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/prisma/test/local.integration.ts#L342) | Unresolved argument of mysql2/promise#default.createPool |
| 62 | `MYSQL2-004` | [packages/prisma/test/local.integration.ts:360](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/prisma/test/local.integration.ts#L360) | Unresolved argument of mysql2/promise#default.createPool |
| 63 | `MYSQL2-004` | [packages/prisma/test/local.integration.ts:373](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/prisma/test/local.integration.ts#L373) | Unresolved argument of mysql2/promise#default.createPool |
| 64 | `MYSQL2-004` | [packages/sequelize/test/local.integration.ts:191](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sequelize/test/local.integration.ts#L191) | Unresolved argument of mysql2/promise#default.createPool |
| 65 | `MYSQL2-004` | [packages/sequelize/test/local.integration.ts:235](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sequelize/test/local.integration.ts#L235) | Unresolved argument of mysql2/promise#default.createPool |
| 66 | `MYSQL2-004` | [packages/sql/test/local.integration.ts:1092](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L1092) | Unresolved argument of mysql2/promise#default.createPool |
| 67 | `MYSQL2-004` | [packages/sql/test/local.integration.ts:1109](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L1109) | Unresolved argument of mysql2/promise#default.createPool |
| 68 | `MYSQL2-004` | [packages/sql/test/local.integration.ts:1115](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L1115) | Unresolved argument of mysql2/promise#default.createPool |
| 69 | `MYSQL2-004` | [packages/sql/test/local.integration.ts:1132](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L1132) | Unresolved argument of mysql2/promise#default.createPool |
| 70 | `MYSQL2-004` | [packages/sql/test/local.integration.ts:1144](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L1144) | Unresolved argument of mysql2/promise#default.createPool |
| 71 | `MYSQL2-004` | [packages/sql/test/local.integration.ts:1169](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L1169) | Unresolved argument of mysql2/promise#default.createPool |
| 72 | `MYSQL2-004` | [packages/sql/test/local.integration.ts:1187](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L1187) | Unresolved argument of mysql2/promise#default.createPool |
| 73 | `MYSQL2-004` | [packages/typeorm/test/local.integration.ts:246](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/typeorm/test/local.integration.ts#L246) | Unresolved argument of mysql2/promise#default.createPool |
| 74 | `MYSQL2-004` | [packages/typeorm/test/local.integration.ts:289](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/typeorm/test/local.integration.ts#L289) | Unresolved argument of mysql2/promise#default.createPool |
| 75 | `MYSQL2-007` | [apps/demo/src/runtime/sql/mysql.ts:103](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/mysql.ts#L103) | Unresolved chain completion for mysql2/promise#default.createPool.getConnection |
| 76 | `NEXT-ACTION-001` | [apps/docs/lib/feedback.ts:6](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/lib/feedback.ts#L6) | - |
| 77 | `NEXT-APP-001` | [apps/docs/app/api/docs/mcp/route.ts:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/docs/mcp/route.ts#L1) | - |
| 78 | `NEXT-APP-001` | [apps/docs/app/api/docs/route.ts:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/docs/route.ts#L1) | - |
| 79 | `NEXT-APP-001` | [apps/docs/app/api/og/route.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/og/route.tsx#L1) | - |
| 80 | `NEXT-APP-001` | [apps/docs/app/changelogs/page.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/changelogs/page.tsx#L1) | - |
| 81 | `NEXT-APP-001` | [apps/docs/app/page.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/page.tsx#L1) | - |
| 82 | `NEXT-CONFIG-001` | [apps/docs/next.config.ts:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 83 | `NEXT-CONFIG-002` | [apps/docs/next.config.ts:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/next.config.ts#L1) | Unresolved configuration field distDir |
| 84 | `NEXT-CONFIG-003` | [apps/docs/next.config.ts:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/next.config.ts#L1) | Unresolved configuration field basePath |
| 85 | `NEXT-EXPORT-001` | [apps/docs/next.config.ts:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/next.config.ts#L1) | Unresolved configuration combination |
| 86 | `NEXT-FETCH-001` | [apps/docs/app/changelogs/page.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/changelogs/page.tsx#L1) | - |
| 87 | `NEXT-FETCH-001` | [apps/docs/app/layout.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/layout.tsx#L1) | - |
| 88 | `NEXT-FETCH-001` | [apps/docs/app/page.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/page.tsx#L1) | Unresolved nested view calls |
| 89 | `NEXT-GROUP-001` | [apps/docs/app/changelogs/page.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/changelogs/page.tsx#L1) | - |
| 90 | `NEXT-GROUP-001` | [apps/docs/app/page.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/page.tsx#L1) | - |
| 91 | `NEXT-HANDLER-001` | [apps/docs/app/api/docs/mcp/route.ts:8](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/docs/mcp/route.ts#L8) | Unresolved entry DELETE |
| 92 | `NEXT-HANDLER-001` | [apps/docs/app/api/docs/mcp/route.ts:8](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/docs/mcp/route.ts#L8) | Unresolved entry GET |
| 93 | `NEXT-HANDLER-001` | [apps/docs/app/api/docs/mcp/route.ts:8](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/docs/mcp/route.ts#L8) | Unresolved entry POST |
| 94 | `NEXT-HANDLER-001` | [apps/docs/app/api/docs/route.ts:6](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/docs/route.ts#L6) | Unresolved entry GET |
| 95 | `NEXT-HANDLER-001` | [apps/docs/app/api/docs/route.ts:6](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/docs/route.ts#L6) | Unresolved entry POST |
| 96 | `NEXT-HANDLER-001` | [apps/docs/app/api/og/route.tsx:5](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/og/route.tsx#L5) | Unresolved result flow for GET |
| 97 | `NEXT-ISR-001` | [apps/docs/app/api/docs/mcp/route.ts:8](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/docs/mcp/route.ts#L8) | Unresolved entry DELETE |
| 98 | `NEXT-ISR-001` | [apps/docs/app/api/docs/mcp/route.ts:8](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/docs/mcp/route.ts#L8) | Unresolved entry GET |
| 99 | `NEXT-ISR-001` | [apps/docs/app/api/docs/mcp/route.ts:8](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/docs/mcp/route.ts#L8) | Unresolved entry POST |
| 100 | `NEXT-ISR-001` | [apps/docs/app/api/docs/route.ts:6](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/docs/route.ts#L6) | Unresolved entry GET |
| 101 | `NEXT-ISR-001` | [apps/docs/app/api/docs/route.ts:6](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/docs/route.ts#L6) | Unresolved entry POST |
| 102 | `NEXT-ISR-001` | [apps/docs/app/api/og/route.tsx:5](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/og/route.tsx#L5) | Unresolved invocation target |
| 103 | `NEXT-LAYOUT-001` | [apps/docs/app/layout.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/layout.tsx#L1) | - |
| 104 | `NEXT-LINK-001` | [apps/docs/app/page.tsx:274](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/page.tsx#L274) | Cannot verify next/link#default href, as |
| 105 | `NEXT-LINK-001` | [apps/docs/components/ui/features.tsx:68](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/components/ui/features.tsx#L68) | Cannot verify next/link#default href, as |
| 106 | `NEXT-LOCALE-001` | [apps/docs/next.config.ts:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/next.config.ts#L1) | Unresolved configuration combination |
| 107 | `NEXT-META-001` | [apps/docs/app/changelogs/page.tsx:8](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/changelogs/page.tsx#L8) | - |
| 108 | `NEXT-META-001` | [apps/docs/app/layout.tsx:17](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/layout.tsx#L17) | - |
| 109 | `NEXT-META-001` | [apps/docs/app/page.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/page.tsx#L1) | - |
| 110 | `NEXT-RSC-001` | [apps/docs/app/api/docs/mcp/route.ts:3](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/docs/mcp/route.ts#L3) | - |
| 111 | `NEXT-RSC-001` | [apps/docs/app/api/docs/route.ts:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/docs/route.ts#L1) | - |
| 112 | `NEXT-RSC-001` | [apps/docs/app/api/og/route.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/og/route.tsx#L1) | - |
| 113 | `NEXT-RSC-001` | [apps/docs/app/changelogs/page.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/changelogs/page.tsx#L1) | - |
| 114 | `NEXT-RSC-001` | [apps/docs/app/layout.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/layout.tsx#L1) | - |
| 115 | `NEXT-RSC-001` | [apps/docs/app/page.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/page.tsx#L1) | Unresolved nested view calls |
| 116 | `NEXT-RSC-001` | [apps/docs/components/docs/changelog-page.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/components/docs/changelog-page.tsx#L1) | - |
| 117 | `NEXT-RSC-001` | [apps/docs/components/ui/pattern-text.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/components/ui/pattern-text.tsx#L1) | - |
| 118 | `NEXT-RSC-001` | [apps/docs/docs.config.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/docs.config.tsx#L1) | - |
| 119 | `NEXT-RSC-001` | [apps/docs/lib/changelog.ts:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/lib/changelog.ts#L1) | - |
| 120 | `NEXT-RSC-001` | [apps/docs/lib/feedback-store.ts:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/lib/feedback-store.ts#L1) | - |
| 121 | `NEXT-RSC-001` | [apps/docs/lib/feedback.ts:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/lib/feedback.ts#L1) | - |
| 122 | `NEXT-RSC-001` | [apps/docs/lib/og.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/lib/og.tsx#L1) | - |
| 123 | `NEXT-RSC-001` | [apps/docs/lib/prisma.ts:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/lib/prisma.ts#L1) | - |
| 124 | `NEXT-RSC-001` | [apps/docs/lib/utils.ts:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/lib/utils.ts#L1) | - |
| 125 | `NEXT-RUNTIME-001` | [apps/docs/app/api/og/route.tsx:5](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/og/route.tsx#L5) | Unresolved entry mode |
| 126 | `NEXT-RUNTIME-002` | [apps/docs/app/api/docs/mcp/route.ts:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/docs/mcp/route.ts#L1) | Unresolved configuration field cacheComponents |
| 127 | `NEXT-RUNTIME-002` | [apps/docs/app/api/docs/route.ts:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/docs/route.ts#L1) | Unresolved configuration field cacheComponents |
| 128 | `NEXT-RUNTIME-002` | [apps/docs/app/api/og/route.tsx:3](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/api/og/route.tsx#L3) | Unresolved configuration field cacheComponents |
| 129 | `NEXT-RUNTIME-002` | [apps/docs/app/changelogs/page.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/changelogs/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 130 | `NEXT-RUNTIME-002` | [apps/docs/app/layout.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 131 | `NEXT-RUNTIME-002` | [apps/docs/app/page.tsx:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/app/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 132 | `NEXT-TARGET-001` | [apps/docs/next.config.ts:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/next.config.ts#L1) | Unresolved configuration field target |
| 133 | `NEXT-WORKSPACE-001` | [apps/docs/next.config.ts:1](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/docs/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 134 | `PG-004` | [apps/demo/src/runtime/sql/postgres.ts:110](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/postgres.ts#L110) | Unresolved condition argument of pg#Client |
| 135 | `PG-006` | [apps/demo/src/runtime/drizzle/postgres.ts:22](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/postgres.ts#L22) | Unresolved argument of pg#Pool |
| 136 | `PG-006` | [apps/demo/src/runtime/drizzle/postgres.ts:39](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/postgres.ts#L39) | Unresolved argument of pg#Pool |
| 137 | `PG-006` | [apps/demo/src/runtime/drizzle/postgres.ts:45](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/postgres.ts#L45) | Unresolved argument of pg#Pool |
| 138 | `PG-006` | [apps/demo/src/runtime/drizzle/postgres.ts:77](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/postgres.ts#L77) | Unresolved argument of pg#Pool |
| 139 | `PG-006` | [apps/demo/src/runtime/sql/postgres.ts:27](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/postgres.ts#L27) | Unresolved argument of pg#Pool |
| 140 | `PG-006` | [apps/demo/src/runtime/sql/postgres.ts:38](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/postgres.ts#L38) | Unresolved argument of pg#Pool |
| 141 | `PG-006` | [apps/demo/src/runtime/sql/postgres.ts:55](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/postgres.ts#L55) | Unresolved argument of pg#Pool |
| 142 | `PG-006` | [apps/demo/src/runtime/sql/postgres.ts:92](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/postgres.ts#L92) | Unresolved argument of pg#Pool |
| 143 | `PG-006` | [apps/demo/src/runtime/sql/postgres.ts:110](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/postgres.ts#L110) | Unresolved argument of pg#Client |
| 144 | `PG-006` | [packages/drizzle/test/local.integration.ts:206](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/drizzle/test/local.integration.ts#L206) | Unresolved argument of pg#Pool |
| 145 | `PG-006` | [packages/drizzle/test/local.integration.ts:223](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/drizzle/test/local.integration.ts#L223) | Unresolved argument of pg#Pool |
| 146 | `PG-006` | [packages/drizzle/test/local.integration.ts:229](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/drizzle/test/local.integration.ts#L229) | Unresolved argument of pg#Pool |
| 147 | `PG-006` | [packages/drizzle/test/local.integration.ts:255](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/drizzle/test/local.integration.ts#L255) | Unresolved argument of pg#Pool |
| 148 | `PG-006` | [packages/kysely/test/local.integration.ts:273](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L273) | Unresolved argument of pg#Pool |
| 149 | `PG-006` | [packages/kysely/test/local.integration.ts:291](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L291) | Unresolved argument of pg#Pool |
| 150 | `PG-006` | [packages/kysely/test/local.integration.ts:297](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L297) | Unresolved argument of pg#Pool |
| 151 | `PG-006` | [packages/kysely/test/local.integration.ts:326](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L326) | Unresolved argument of pg#Pool |
| 152 | `PG-006` | [packages/mikroorm/test/local.integration.ts:147](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/mikroorm/test/local.integration.ts#L147) | Unresolved argument of pg#Pool |
| 153 | `PG-006` | [packages/mikroorm/test/local.integration.ts:191](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/mikroorm/test/local.integration.ts#L191) | Unresolved argument of pg#Pool |
| 154 | `PG-006` | [packages/prisma/test/local.integration.ts:295](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/prisma/test/local.integration.ts#L295) | Unresolved argument of pg#Pool |
| 155 | `PG-006` | [packages/prisma/test/local.integration.ts:313](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/prisma/test/local.integration.ts#L313) | Unresolved argument of pg#Pool |
| 156 | `PG-006` | [packages/prisma/test/local.integration.ts:330](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/prisma/test/local.integration.ts#L330) | Unresolved argument of pg#Pool |
| 157 | `PG-006` | [packages/sequelize/test/local.integration.ts:139](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sequelize/test/local.integration.ts#L139) | Unresolved argument of pg#Pool |
| 158 | `PG-006` | [packages/sequelize/test/local.integration.ts:177](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sequelize/test/local.integration.ts#L177) | Unresolved argument of pg#Pool |
| 159 | `PG-006` | [packages/sql/test/local.integration.ts:956](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L956) | Unresolved argument of pg#Pool |
| 160 | `PG-006` | [packages/sql/test/local.integration.ts:973](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L973) | Unresolved argument of pg#Pool |
| 161 | `PG-006` | [packages/sql/test/local.integration.ts:979](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L979) | Unresolved argument of pg#Pool |
| 162 | `PG-006` | [packages/sql/test/local.integration.ts:998](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L998) | Unresolved argument of pg#Pool |
| 163 | `PG-006` | [packages/sql/test/local.integration.ts:1035](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L1035) | Unresolved argument of pg#Pool |
| 164 | `PG-006` | [packages/sql/test/local.integration.ts:1060](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L1060) | Unresolved argument of pg#Pool |
| 165 | `PG-006` | [packages/sql/test/local.integration.ts:1080](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L1080) | Unresolved argument of pg#Pool |
| 166 | `PG-006` | [packages/typeorm/test/local.integration.ts:191](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/typeorm/test/local.integration.ts#L191) | Unresolved argument of pg#Pool |
| 167 | `PG-006` | [packages/typeorm/test/local.integration.ts:232](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/typeorm/test/local.integration.ts#L232) | Unresolved argument of pg#Pool |
| 168 | `PG-006` | [packages/xata/test/support/local-xata.ts:182](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/xata/test/support/local-xata.ts#L182) | Unresolved argument of pg#Pool |
| 169 | `PG-006` | [packages/xata/test/support/local-xata.ts:222](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/xata/test/support/local-xata.ts#L222) | Unresolved argument of pg#Pool |
| 170 | `PG-008` | [apps/demo/src/runtime/drizzle/postgres.ts:22](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/postgres.ts#L22) | Cannot verify pg#Pool text |
| 171 | `PG-008` | [apps/demo/src/runtime/drizzle/postgres.ts:39](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/postgres.ts#L39) | Cannot verify pg#Pool text |
| 172 | `PG-008` | [apps/demo/src/runtime/drizzle/postgres.ts:45](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/postgres.ts#L45) | Cannot verify pg#Pool text |
| 173 | `PG-008` | [apps/demo/src/runtime/drizzle/postgres.ts:77](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/postgres.ts#L77) | Cannot verify pg#Pool text |
| 174 | `PG-008` | [apps/demo/src/runtime/sql/postgres.ts:27](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/postgres.ts#L27) | Cannot verify pg#Pool text |
| 175 | `PG-008` | [apps/demo/src/runtime/sql/postgres.ts:38](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/postgres.ts#L38) | Cannot verify pg#Pool text |
| 176 | `PG-008` | [apps/demo/src/runtime/sql/postgres.ts:55](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/postgres.ts#L55) | Cannot verify pg#Pool text |
| 177 | `PG-008` | [apps/demo/src/runtime/sql/postgres.ts:92](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/postgres.ts#L92) | Cannot verify pg#Pool text |
| 178 | `PG-008` | [apps/demo/src/runtime/sql/postgres.ts:110](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/postgres.ts#L110) | Cannot verify pg#Client text |
| 179 | `PG-008` | [packages/drizzle/test/local.integration.ts:206](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/drizzle/test/local.integration.ts#L206) | Cannot verify pg#Pool text |
| 180 | `PG-008` | [packages/drizzle/test/local.integration.ts:223](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/drizzle/test/local.integration.ts#L223) | Cannot verify pg#Pool text |
| 181 | `PG-008` | [packages/drizzle/test/local.integration.ts:229](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/drizzle/test/local.integration.ts#L229) | Cannot verify pg#Pool text |
| 182 | `PG-008` | [packages/drizzle/test/local.integration.ts:255](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/drizzle/test/local.integration.ts#L255) | Cannot verify pg#Pool text |
| 183 | `PG-008` | [packages/kysely/test/local.integration.ts:273](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L273) | Cannot verify pg#Pool text |
| 184 | `PG-008` | [packages/kysely/test/local.integration.ts:291](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L291) | Cannot verify pg#Pool text |
| 185 | `PG-008` | [packages/kysely/test/local.integration.ts:297](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L297) | Cannot verify pg#Pool text |
| 186 | `PG-008` | [packages/kysely/test/local.integration.ts:326](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L326) | Cannot verify pg#Pool text |
| 187 | `PG-008` | [packages/mikroorm/test/local.integration.ts:147](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/mikroorm/test/local.integration.ts#L147) | Cannot verify pg#Pool text |
| 188 | `PG-008` | [packages/mikroorm/test/local.integration.ts:191](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/mikroorm/test/local.integration.ts#L191) | Cannot verify pg#Pool text |
| 189 | `PG-008` | [packages/prisma/test/local.integration.ts:295](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/prisma/test/local.integration.ts#L295) | Cannot verify pg#Pool text |
| 190 | `PG-008` | [packages/prisma/test/local.integration.ts:313](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/prisma/test/local.integration.ts#L313) | Cannot verify pg#Pool text |
| 191 | `PG-008` | [packages/prisma/test/local.integration.ts:330](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/prisma/test/local.integration.ts#L330) | Cannot verify pg#Pool text |
| 192 | `PG-008` | [packages/sequelize/test/local.integration.ts:139](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sequelize/test/local.integration.ts#L139) | Cannot verify pg#Pool text |
| 193 | `PG-008` | [packages/sequelize/test/local.integration.ts:177](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sequelize/test/local.integration.ts#L177) | Cannot verify pg#Pool text |
| 194 | `PG-008` | [packages/sql/test/local.integration.ts:956](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L956) | Cannot verify pg#Pool text |
| 195 | `PG-008` | [packages/sql/test/local.integration.ts:973](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L973) | Cannot verify pg#Pool text |
| 196 | `PG-008` | [packages/sql/test/local.integration.ts:979](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L979) | Cannot verify pg#Pool text |
| 197 | `PG-008` | [packages/sql/test/local.integration.ts:998](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L998) | Cannot verify pg#Pool text |
| 198 | `PG-008` | [packages/sql/test/local.integration.ts:1035](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L1035) | Cannot verify pg#Pool text |
| 199 | `PG-008` | [packages/sql/test/local.integration.ts:1060](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L1060) | Cannot verify pg#Pool text |
| 200 | `PG-008` | [packages/sql/test/local.integration.ts:1080](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L1080) | Cannot verify pg#Pool text |
| 201 | `PG-008` | [packages/typeorm/test/local.integration.ts:191](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/typeorm/test/local.integration.ts#L191) | Cannot verify pg#Pool text |
| 202 | `PG-008` | [packages/typeorm/test/local.integration.ts:232](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/typeorm/test/local.integration.ts#L232) | Cannot verify pg#Pool text |
| 203 | `PG-008` | [packages/xata/test/support/local-xata.ts:182](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/xata/test/support/local-xata.ts#L182) | Cannot verify pg#Pool text |
| 204 | `PG-008` | [packages/xata/test/support/local-xata.ts:222](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/xata/test/support/local-xata.ts#L222) | Cannot verify pg#Pool text |
| 205 | `PG-010` | [apps/demo/src/runtime/drizzle/postgres.ts:22](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/postgres.ts#L22) | Unresolved condition argument of pg#Pool |
| 206 | `PG-010` | [apps/demo/src/runtime/drizzle/postgres.ts:39](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/postgres.ts#L39) | Unresolved condition argument of pg#Pool |
| 207 | `PG-010` | [apps/demo/src/runtime/drizzle/postgres.ts:45](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/postgres.ts#L45) | Unresolved condition argument of pg#Pool |
| 208 | `PG-010` | [apps/demo/src/runtime/drizzle/postgres.ts:77](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/postgres.ts#L77) | Unresolved condition argument of pg#Pool |
| 209 | `PG-010` | [apps/demo/src/runtime/sql/postgres.ts:27](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/postgres.ts#L27) | Unresolved condition argument of pg#Pool |
| 210 | `PG-010` | [apps/demo/src/runtime/sql/postgres.ts:38](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/postgres.ts#L38) | Unresolved condition argument of pg#Pool |
| 211 | `PG-010` | [apps/demo/src/runtime/sql/postgres.ts:55](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/postgres.ts#L55) | Unresolved condition argument of pg#Pool |
| 212 | `PG-010` | [apps/demo/src/runtime/sql/postgres.ts:92](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/postgres.ts#L92) | Unresolved condition argument of pg#Pool |
| 213 | `PG-010` | [apps/demo/src/runtime/sql/postgres.ts:110](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/postgres.ts#L110) | Unresolved condition argument of pg#Client |
| 214 | `PG-010` | [packages/drizzle/test/local.integration.ts:206](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/drizzle/test/local.integration.ts#L206) | Unresolved condition argument of pg#Pool |
| 215 | `PG-010` | [packages/drizzle/test/local.integration.ts:223](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/drizzle/test/local.integration.ts#L223) | Unresolved condition argument of pg#Pool |
| 216 | `PG-010` | [packages/drizzle/test/local.integration.ts:229](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/drizzle/test/local.integration.ts#L229) | Unresolved condition argument of pg#Pool |
| 217 | `PG-010` | [packages/drizzle/test/local.integration.ts:255](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/drizzle/test/local.integration.ts#L255) | Unresolved condition argument of pg#Pool |
| 218 | `PG-010` | [packages/kysely/test/local.integration.ts:273](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L273) | Unresolved condition argument of pg#Pool |
| 219 | `PG-010` | [packages/kysely/test/local.integration.ts:291](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L291) | Unresolved condition argument of pg#Pool |
| 220 | `PG-010` | [packages/kysely/test/local.integration.ts:297](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L297) | Unresolved condition argument of pg#Pool |
| 221 | `PG-010` | [packages/kysely/test/local.integration.ts:326](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L326) | Unresolved condition argument of pg#Pool |
| 222 | `PG-010` | [packages/mikroorm/test/local.integration.ts:147](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/mikroorm/test/local.integration.ts#L147) | Unresolved condition argument of pg#Pool |
| 223 | `PG-010` | [packages/mikroorm/test/local.integration.ts:191](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/mikroorm/test/local.integration.ts#L191) | Unresolved condition argument of pg#Pool |
| 224 | `PG-010` | [packages/prisma/test/local.integration.ts:295](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/prisma/test/local.integration.ts#L295) | Unresolved condition argument of pg#Pool |
| 225 | `PG-010` | [packages/prisma/test/local.integration.ts:313](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/prisma/test/local.integration.ts#L313) | Unresolved condition argument of pg#Pool |
| 226 | `PG-010` | [packages/prisma/test/local.integration.ts:330](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/prisma/test/local.integration.ts#L330) | Unresolved condition argument of pg#Pool |
| 227 | `PG-010` | [packages/sequelize/test/local.integration.ts:139](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sequelize/test/local.integration.ts#L139) | Unresolved condition argument of pg#Pool |
| 228 | `PG-010` | [packages/sequelize/test/local.integration.ts:177](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sequelize/test/local.integration.ts#L177) | Unresolved condition argument of pg#Pool |
| 229 | `PG-010` | [packages/sql/test/local.integration.ts:956](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L956) | Unresolved condition argument of pg#Pool |
| 230 | `PG-010` | [packages/sql/test/local.integration.ts:973](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L973) | Unresolved condition argument of pg#Pool |
| 231 | `PG-010` | [packages/sql/test/local.integration.ts:979](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L979) | Unresolved condition argument of pg#Pool |
| 232 | `PG-010` | [packages/sql/test/local.integration.ts:998](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L998) | Unresolved condition argument of pg#Pool |
| 233 | `PG-010` | [packages/sql/test/local.integration.ts:1035](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L1035) | Unresolved condition argument of pg#Pool |
| 234 | `PG-010` | [packages/sql/test/local.integration.ts:1060](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L1060) | Unresolved condition argument of pg#Pool |
| 235 | `PG-010` | [packages/sql/test/local.integration.ts:1080](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L1080) | Unresolved condition argument of pg#Pool |
| 236 | `PG-010` | [packages/typeorm/test/local.integration.ts:191](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/typeorm/test/local.integration.ts#L191) | Unresolved condition argument of pg#Pool |
| 237 | `PG-010` | [packages/typeorm/test/local.integration.ts:232](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/typeorm/test/local.integration.ts#L232) | Unresolved condition argument of pg#Pool |
| 238 | `PG-010` | [packages/xata/test/support/local-xata.ts:182](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/xata/test/support/local-xata.ts#L182) | Unresolved condition argument of pg#Pool |
| 239 | `PG-010` | [packages/xata/test/support/local-xata.ts:222](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/xata/test/support/local-xata.ts#L222) | Unresolved condition argument of pg#Pool |
| 240 | `PG-011` | [apps/demo/src/runtime/sql/postgres.ts:105](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/postgres.ts#L105) | Cannot verify pg#Client sslnegotiation |
| 241 | `PG-019` | [apps/demo/src/runtime/drizzle/postgres.ts:39](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/drizzle/postgres.ts#L39) | Unresolved argument of pg#Pool |
| 242 | `PG-019` | [apps/demo/src/runtime/sql/postgres.ts:55](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/apps/demo/src/runtime/sql/postgres.ts#L55) | Unresolved argument of pg#Pool |
| 243 | `PG-019` | [packages/drizzle/test/local.integration.ts:223](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/drizzle/test/local.integration.ts#L223) | Unresolved argument of pg#Pool |
| 244 | `PG-019` | [packages/kysely/test/local.integration.ts:291](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/kysely/test/local.integration.ts#L291) | Unresolved argument of pg#Pool |
| 245 | `PG-019` | [packages/sql/test/local.integration.ts:973](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sql/test/local.integration.ts#L973) | Unresolved argument of pg#Pool |
| 246 | `SEQUELIZE-005` | [packages/sequelize/test/local.integration.ts:152](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sequelize/test/local.integration.ts#L152) | Cannot verify sequelize#Sequelize operatorsAliases |
| 247 | `SEQUELIZE-005` | [packages/sequelize/test/local.integration.ts:204](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sequelize/test/local.integration.ts#L204) | Cannot verify sequelize#Sequelize operatorsAliases |
| 248 | `SEQUELIZE-009` | [packages/sequelize/test/local.integration.ts:152](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sequelize/test/local.integration.ts#L152) | Cannot verify sequelize#Sequelize dialect |
| 249 | `SEQUELIZE-009` | [packages/sequelize/test/local.integration.ts:204](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sequelize/test/local.integration.ts#L204) | Cannot verify sequelize#Sequelize dialect |
| 250 | `SEQUELIZE-010` | [packages/sequelize/test/local.integration.ts:152](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sequelize/test/local.integration.ts#L152) | Cannot verify sequelize#Sequelize timezone |
| 251 | `SEQUELIZE-010` | [packages/sequelize/test/local.integration.ts:204](https://github.com/farming-labs/orm/blob/32e355926dfe09d7cf299ec58f935abbbe531284/packages/sequelize/test/local.integration.ts#L204) | Cannot verify sequelize#Sequelize timezone |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.20.0 | 0 | 459 | 112 | 25 |
| `mysql2` | 3.22.3 | 0 | 120 | 75 | 0 |
| `next` | 16.2.6 | 0 | 9 | 58 | 97 |
| `react` | 19.2.0 | 0 | 26 | 0 | 0 |
| `@prisma/client` | 6.19.2 | 0 | 0 | 0 | 14 |
| `redis` | 5.11.0 | 0 | 0 | 0 | 14 |
| `sequelize` | 6.37.8 | 0 | 0 | 6 | 0 |
| `kysely` | 0.28.17 | 0 | 0 | 0 | 5 |
| `mongoose` | 8.23.0 | 0 | 0 | 0 | 5 |
| `drizzle-orm` | 0.45.2 | 0 | 2 | 0 | 2 |
| `typeorm` | 0.3.28 | 0 | 0 | 0 | 4 |
| `@mikro-orm/postgresql` | 7.0.17 | 0 | 1 | 0 | 0 |
| `@mikro-orm/core` | 7.0.17 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **617** | **251** | **166** |

<details>
<summary>Results by rule (75 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 0 | 2 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 0 | 0 | 5 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 0 | 0 | 5 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 5 | 19 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 24 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 9 | 31 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 105 | 0 | 0 |
| [`MYSQL2-007`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/pool.js#L21) | 0 | 1 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 1 | 41 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 5 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 42 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 6 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 3 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 2 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 6 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 6 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 9 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 3 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 15 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 1 | 5 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 6 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 2 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 2 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 53 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 1 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 53 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 20 | 35 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 35 | 20 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 55 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 20 | 35 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 1 | 0 | 1 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 2 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 1 | 0 | 1 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 72 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 48 | 5 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 2 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 54 | 0 | 1 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 72 | 0 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 2 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 2 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 2 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 2 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 2 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 2 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 2 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 2 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 7 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 6 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 9 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 0 | 2 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 0 | 0 | 4 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 2 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 2 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 2 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.2 (rules cover 7.x), `kysely` 0.28.17 (rules cover 0.x), `mongoose` 8.23.0 (rules cover 9.x), `redis` 5.11.0 (rules cover 6.x), `typeorm` 0.3.28 (rules cover 1.x), `vitest` 3.2.4 (rules cover 5.x).
- **No matching code.** The rules for `@mikro-orm/core`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 42 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-dynamodb`, `@aws-sdk/lib-dynamodb`, `@databuddy/sdk`, `@farming-labs/docs`, `@farming-labs/next`, `@farming-labs/theme`, `@google-cloud/firestore`, `@mikro-orm/mysql`, `@react-three/drei`, `@react-three/fiber`, `@surrealdb/node`, `@tailwindcss/postcss`, `@types/mdx`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/sql.js`, `@types/three`, `@xata.io/client`, `bumpp`, `clsx`, `commander`, `dynalite`, `jiti`, `lucide-react`, `miniflare`, `mongodb`, `neo4j-driver`, `oxfmt`, `oxlint`, `pg-mem`, `prisma`, `simple-icons`, `sql.js`, `surrealdb`, `tailwind-merge`, `three`, `tsup`, `tsx`, `typescript`, `unstorage`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/farming-labs/orm.git
cd orm
git checkout 32e355926dfe09d7cf299ec58f935abbbe531284
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

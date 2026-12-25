# Anpes99/Reddit-Clone-Backend

The scan reported no problems. 180 of the 531 checks stayed open.

| | |
|---|---|
| Project | [Anpes99/Reddit-Clone-Backend](https://github.com/Anpes99/Reddit-Clone-Backend) |
| Commit | [`f8801e6`](https://github.com/Anpes99/Reddit-Clone-Backend/tree/f8801e6ea580ce41b96b60091467dbc0858f9064) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 108 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 531 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 155 | The code follows the rule |
| Open | 180 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 196 | The rule does not concern this place or the installed version |
| **Total** | **531** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Anpes99__Reddit-Clone-Backend.csv](Anpes99__Reddit-Clone-Backend.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 158 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 22 | It is added in a way that the source does not show completely. |
| **Total** | **180** | |

<details>
<summary>All 180 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-005` | [controllers/posts.ts:96](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/posts.ts#L96) | A condition decides whether bullmq#Queue runs |
| 2 | `BULLMQ-006` | [controllers/posts.ts:96](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/posts.ts#L96) | A condition decides whether bullmq#Queue runs |
| 3 | `BULLMQ-007` | [controllers/posts.ts:96](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/posts.ts#L96) | A condition decides whether bullmq#Queue runs |
| 4 | `BULLMQ-008` | [controllers/posts.ts:96](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/posts.ts#L96) | A condition decides whether bullmq#Queue runs |
| 5 | `BULLMQ-016` | [controllers/posts.ts:96](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/posts.ts#L96) | A condition decides whether bullmq#Queue runs |
| 6 | `BULLMQ-017` | [controllers/posts.ts:96](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/posts.ts#L96) | A condition decides whether bullmq#Queue runs |
| 7 | `CORS-002` | [app.ts:63](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/app.ts#L63) | Cannot verify cors#default origin |
| 8 | `IOREDIS-009` | [utils/bullmq.ts:3](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/bullmq.ts#L3) | Cannot verify ioredis#Redis protocol |
| 9 | `IOREDIS-009` | [utils/socketRedisAdapter.ts:6](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/socketRedisAdapter.ts#L6) | Cannot verify ioredis#Redis protocol |
| 10 | `IOREDIS-010` | [utils/bullmq.ts:3](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/bullmq.ts#L3) | Cannot verify ioredis#Redis sentinels |
| 11 | `IOREDIS-010` | [utils/socketRedisAdapter.ts:6](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/socketRedisAdapter.ts#L6) | Cannot verify ioredis#Redis sentinels |
| 12 | `IOREDIS-011` | [utils/socketRedisAdapter.ts:6](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/socketRedisAdapter.ts#L6) | Cannot verify ioredis#Redis name |
| 13 | `IOREDIS-016` | [utils/bullmq.ts:3](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/bullmq.ts#L3) | Cannot verify ioredis#Redis retryStrategy |
| 14 | `IOREDIS-016` | [utils/socketRedisAdapter.ts:6](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/socketRedisAdapter.ts#L6) | Cannot verify ioredis#Redis retryStrategy |
| 15 | `IOREDIS-017` | [utils/bullmq.ts:3](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/bullmq.ts#L3) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 16 | `IOREDIS-017` | [utils/socketRedisAdapter.ts:6](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/socketRedisAdapter.ts#L6) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 17 | `IOREDIS-019` | [utils/bullmq.ts:3](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/bullmq.ts#L3) | Cannot verify ioredis#Redis himportFieldsets |
| 18 | `IOREDIS-019` | [utils/socketRedisAdapter.ts:6](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/socketRedisAdapter.ts#L6) | Cannot verify ioredis#Redis himportFieldsets |
| 19 | `JWT-001` | [tests/logged-in-user.test.ts:90](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/logged-in-user.test.ts#L90) | Unresolved argument of jsonwebtoken#default.sign |
| 20 | `JWT-002` | [controllers/auth.ts:121](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/auth.ts#L121) | Unresolved argument of jsonwebtoken#default.sign |
| 21 | `JWT-002` | [controllers/auth.ts:135](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/auth.ts#L135) | Unresolved argument of jsonwebtoken#default.sign |
| 22 | `JWT-002` | [controllers/auth.ts:238](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/auth.ts#L238) | Unresolved argument of jsonwebtoken#default.sign |
| 23 | `JWT-002` | [controllers/auth.ts:253](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/auth.ts#L253) | Unresolved argument of jsonwebtoken#default.sign |
| 24 | `JWT-002` | [tests/auth.test.ts:131](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/auth.test.ts#L131) | Unresolved argument of jsonwebtoken#default.sign |
| 25 | `JWT-002` | [tests/logged-in-user.test.ts:90](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/logged-in-user.test.ts#L90) | Unresolved argument of jsonwebtoken#default.sign |
| 26 | `JWT-003` | [controllers/auth.ts:183](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/auth.ts#L183) | Unresolved argument of jsonwebtoken#default.verify |
| 27 | `JWT-003` | [controllers/auth.ts:297](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/auth.ts#L297) | A condition decides whether jsonwebtoken#default.verify runs |
| 28 | `JWT-003` | [index.ts:27](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/index.ts#L27) | Unresolved argument of jsonwebtoken#default.verify |
| 29 | `JWT-003` | [tests/auth.test.ts:303](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/auth.test.ts#L303) | Unresolved argument of jsonwebtoken#default.verify |
| 30 | `JWT-003` | [utils/middleware/middleware.ts:39](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/middleware/middleware.ts#L39) | A condition decides whether jsonwebtoken#default.verify runs |
| 31 | `JWT-004` | [controllers/auth.ts:297](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/auth.ts#L297) | A condition decides whether jsonwebtoken#default.verify runs |
| 32 | `JWT-004` | [index.ts:27](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/index.ts#L27) | Unresolved argument of jsonwebtoken#default.verify |
| 33 | `JWT-004` | [tests/auth.test.ts:303](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/auth.test.ts#L303) | Unresolved argument of jsonwebtoken#default.verify |
| 34 | `JWT-004` | [utils/middleware/middleware.ts:39](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/middleware/middleware.ts#L39) | A condition decides whether jsonwebtoken#default.verify runs |
| 35 | `JWT-006` | [tests/logged-in-user.test.ts:90](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/logged-in-user.test.ts#L90) | Cannot verify jsonwebtoken#default.sign expiresInSeconds |
| 36 | `JWT-007` | [tests/logged-in-user.test.ts:90](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/logged-in-user.test.ts#L90) | Cannot verify jsonwebtoken#default.sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 37 | `JWT-008` | [tests/logged-in-user.test.ts:90](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/logged-in-user.test.ts#L90) | Cannot verify jsonwebtoken#default.sign algorithm |
| 38 | `JWT-009` | [controllers/auth.ts:297](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/auth.ts#L297) | A condition decides whether jsonwebtoken#default.verify runs |
| 39 | `JWT-009` | [utils/middleware/middleware.ts:39](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/middleware/middleware.ts#L39) | A condition decides whether jsonwebtoken#default.verify runs |
| 40 | `JWT-010` | [controllers/auth.ts:297](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/auth.ts#L297) | A condition decides whether jsonwebtoken#default.verify runs |
| 41 | `JWT-010` | [utils/middleware/middleware.ts:39](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/middleware/middleware.ts#L39) | A condition decides whether jsonwebtoken#default.verify runs |
| 42 | `JWT-011` | [tests/logged-in-user.test.ts:90](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/logged-in-user.test.ts#L90) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 43 | `JWT-012` | [tests/logged-in-user.test.ts:90](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/logged-in-user.test.ts#L90) | Cannot verify jsonwebtoken#default.sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 44 | `JWT-013` | [controllers/auth.ts:297](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/auth.ts#L297) | A condition decides whether jsonwebtoken#default.verify runs |
| 45 | `JWT-013` | [utils/middleware/middleware.ts:39](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/middleware/middleware.ts#L39) | A condition decides whether jsonwebtoken#default.verify runs |
| 46 | `JWT-014` | [controllers/auth.ts:297](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/auth.ts#L297) | A condition decides whether jsonwebtoken#default.verify runs |
| 47 | `JWT-014` | [utils/middleware/middleware.ts:39](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/middleware/middleware.ts#L39) | A condition decides whether jsonwebtoken#default.verify runs |
| 48 | `JWT-015` | [tests/logged-in-user.test.ts:90](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/logged-in-user.test.ts#L90) | Cannot verify jsonwebtoken#default.sign header |
| 49 | `JWT-016` | [controllers/auth.ts:297](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/auth.ts#L297) | A condition decides whether jsonwebtoken#default.verify runs |
| 50 | `JWT-016` | [utils/middleware/middleware.ts:39](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/middleware/middleware.ts#L39) | A condition decides whether jsonwebtoken#default.verify runs |
| 51 | `JWT-017` | [controllers/auth.ts:297](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/auth.ts#L297) | A condition decides whether jsonwebtoken#default.verify runs |
| 52 | `JWT-017` | [utils/middleware/middleware.ts:39](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/middleware/middleware.ts#L39) | A condition decides whether jsonwebtoken#default.verify runs |
| 53 | `PINO-007` | [utils/logger.ts:3](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/logger.ts#L3) | Cannot verify pino#default transport.targets |
| 54 | `SEQUELIZE-002` | [controllers/search.ts:64](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/search.ts#L64) | Unresolved argument of sequelize#Sequelize |
| 55 | `SEQUELIZE-002` | [controllers/search.ts:67](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/search.ts#L67) | Unresolved argument of sequelize#Sequelize |
| 56 | `SEQUELIZE-002` | [controllers/search.ts:122](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/search.ts#L122) | Unresolved argument of sequelize#Sequelize |
| 57 | `SEQUELIZE-002` | [controllers/search.ts:181](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/search.ts#L181) | Unresolved argument of sequelize#Sequelize |
| 58 | `SEQUELIZE-002` | [controllers/search.ts:386](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/search.ts#L386) | Unresolved argument of sequelize#Sequelize |
| 59 | `SEQUELIZE-002` | [controllers/subreddits.ts:96](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/subreddits.ts#L96) | Unresolved argument of sequelize#Sequelize |
| 60 | `SEQUELIZE-002` | [controllers/subreddits.ts:253](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/subreddits.ts#L253) | Unresolved argument of sequelize#Sequelize |
| 61 | `SEQUELIZE-002` | [controllers/users.ts:137](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/users.ts#L137) | Unresolved argument of sequelize#Sequelize |
| 62 | `SEQUELIZE-002` | [controllers/users.ts:331](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/users.ts#L331) | Unresolved argument of sequelize#Sequelize |
| 63 | `SEQUELIZE-002` | [jobs/update-top-communities-task.ts:24](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/jobs/update-top-communities-task.ts#L24) | Unresolved argument of sequelize#Sequelize |
| 64 | `SEQUELIZE-002` | [tests/counters.integration.test.ts:16](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L16) | Unresolved argument of sequelize#Sequelize |
| 65 | `SEQUELIZE-002` | [tests/counters.integration.test.ts:51](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L51) | Unresolved argument of sequelize#Sequelize |
| 66 | `SEQUELIZE-002` | [tests/counters.integration.test.ts:56](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L56) | Unresolved argument of sequelize#Sequelize |
| 67 | `SEQUELIZE-002` | [tests/counters.integration.test.ts:64](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L64) | Unresolved argument of sequelize#Sequelize |
| 68 | `SEQUELIZE-002` | [tests/counters.integration.test.ts:72](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L72) | Unresolved argument of sequelize#Sequelize |
| 69 | `SEQUELIZE-002` | [tests/counters.integration.test.ts:80](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L80) | Unresolved argument of sequelize#Sequelize |
| 70 | `SEQUELIZE-002` | [tests/counters.integration.test.ts:87](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L87) | Unresolved argument of sequelize#Sequelize |
| 71 | `SEQUELIZE-002` | [tests/counters.integration.test.ts:116](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L116) | Unresolved argument of sequelize#Sequelize |
| 72 | `SEQUELIZE-002` | [tests/counters.integration.test.ts:146](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L146) | Unresolved argument of sequelize#Sequelize |
| 73 | `SEQUELIZE-002` | [tests/counters.integration.test.ts:151](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L151) | Unresolved argument of sequelize#Sequelize |
| 74 | `SEQUELIZE-002` | [tests/counters.integration.test.ts:155](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L155) | Unresolved argument of sequelize#Sequelize |
| 75 | `SEQUELIZE-002` | [tests/counters.integration.test.ts:160](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L160) | Unresolved argument of sequelize#Sequelize |
| 76 | `SEQUELIZE-002` | [tests/search.integration.test.ts:107](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/search.integration.test.ts#L107) | Unresolved argument of sequelize#Sequelize |
| 77 | `SEQUELIZE-002` | [tests/search.integration.test.ts:139](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/search.integration.test.ts#L139) | Unresolved argument of sequelize#Sequelize |
| 78 | `SEQUELIZE-002` | [tests/search.integration.test.ts:155](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/search.integration.test.ts#L155) | Unresolved argument of sequelize#Sequelize |
| 79 | `SEQUELIZE-002` | [tests/search.integration.test.ts:196](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/search.integration.test.ts#L196) | Unresolved argument of sequelize#Sequelize |
| 80 | `SEQUELIZE-002` | [tests/search.integration.test.ts:204](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/search.integration.test.ts#L204) | Unresolved argument of sequelize#Sequelize |
| 81 | `SEQUELIZE-002` | [tests/search.integration.test.ts:210](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/search.integration.test.ts#L210) | Unresolved argument of sequelize#Sequelize |
| 82 | `SEQUELIZE-002` | [tests/subreddit-search.integration.test.ts:89](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/subreddit-search.integration.test.ts#L89) | Unresolved argument of sequelize#Sequelize |
| 83 | `SEQUELIZE-002` | [tests/subreddit-search.integration.test.ts:115](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/subreddit-search.integration.test.ts#L115) | Unresolved argument of sequelize#Sequelize |
| 84 | `SEQUELIZE-002` | [tests/subreddit-search.integration.test.ts:145](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/subreddit-search.integration.test.ts#L145) | Unresolved argument of sequelize#Sequelize |
| 85 | `SEQUELIZE-002` | [tests/subreddit-search.integration.test.ts:151](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/subreddit-search.integration.test.ts#L151) | Unresolved argument of sequelize#Sequelize |
| 86 | `SEQUELIZE-002` | [tests/voting.integration.test.ts:68](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L68) | Unresolved argument of sequelize#Sequelize |
| 87 | `SEQUELIZE-002` | [tests/voting.integration.test.ts:90](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L90) | Unresolved argument of sequelize#Sequelize |
| 88 | `SEQUELIZE-002` | [tests/voting.integration.test.ts:129](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L129) | Unresolved argument of sequelize#Sequelize |
| 89 | `SEQUELIZE-002` | [tests/voting.integration.test.ts:145](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L145) | Unresolved argument of sequelize#Sequelize |
| 90 | `SEQUELIZE-002` | [tests/voting.integration.test.ts:157](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L157) | Unresolved argument of sequelize#Sequelize |
| 91 | `SEQUELIZE-002` | [tests/voting.integration.test.ts:175](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L175) | Unresolved argument of sequelize#Sequelize |
| 92 | `SEQUELIZE-002` | [tests/voting.integration.test.ts:206](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L206) | Unresolved argument of sequelize#Sequelize |
| 93 | `SEQUELIZE-002` | [tests/voting.integration.test.ts:211](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L211) | Unresolved argument of sequelize#Sequelize |
| 94 | `SEQUELIZE-002` | [tests/voting.integration.test.ts:216](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L216) | Unresolved argument of sequelize#Sequelize |
| 95 | `SEQUELIZE-005` | [utils/db.ts:5](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/db.ts#L5) | Cannot verify sequelize#Sequelize operatorsAliases |
| 96 | `SEQUELIZE-007` | [controllers/search.ts:64](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/search.ts#L64) | Cannot verify sequelize#Sequelize bind |
| 97 | `SEQUELIZE-007` | [controllers/search.ts:67](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/search.ts#L67) | Cannot verify sequelize#Sequelize bind |
| 98 | `SEQUELIZE-007` | [controllers/search.ts:122](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/search.ts#L122) | Cannot verify sequelize#Sequelize bind |
| 99 | `SEQUELIZE-007` | [controllers/search.ts:181](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/search.ts#L181) | Cannot verify sequelize#Sequelize bind |
| 100 | `SEQUELIZE-007` | [controllers/search.ts:386](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/search.ts#L386) | Cannot verify sequelize#Sequelize bind |
| 101 | `SEQUELIZE-007` | [controllers/subreddits.ts:96](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/subreddits.ts#L96) | Cannot verify sequelize#Sequelize bind |
| 102 | `SEQUELIZE-007` | [controllers/subreddits.ts:253](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/subreddits.ts#L253) | Cannot verify sequelize#Sequelize bind |
| 103 | `SEQUELIZE-007` | [controllers/users.ts:137](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/users.ts#L137) | Cannot verify sequelize#Sequelize bind |
| 104 | `SEQUELIZE-007` | [controllers/users.ts:331](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/users.ts#L331) | Cannot verify sequelize#Sequelize bind |
| 105 | `SEQUELIZE-007` | [jobs/update-top-communities-task.ts:24](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/jobs/update-top-communities-task.ts#L24) | Cannot verify sequelize#Sequelize bind |
| 106 | `SEQUELIZE-007` | [tests/counters.integration.test.ts:16](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L16) | Cannot verify sequelize#Sequelize bind |
| 107 | `SEQUELIZE-007` | [tests/counters.integration.test.ts:51](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L51) | Cannot verify sequelize#Sequelize bind |
| 108 | `SEQUELIZE-007` | [tests/counters.integration.test.ts:56](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L56) | Cannot verify sequelize#Sequelize bind |
| 109 | `SEQUELIZE-007` | [tests/counters.integration.test.ts:64](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L64) | Cannot verify sequelize#Sequelize bind |
| 110 | `SEQUELIZE-007` | [tests/counters.integration.test.ts:72](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L72) | Cannot verify sequelize#Sequelize bind |
| 111 | `SEQUELIZE-007` | [tests/counters.integration.test.ts:80](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L80) | Cannot verify sequelize#Sequelize bind |
| 112 | `SEQUELIZE-007` | [tests/counters.integration.test.ts:87](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L87) | Cannot verify sequelize#Sequelize bind |
| 113 | `SEQUELIZE-007` | [tests/counters.integration.test.ts:116](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L116) | Cannot verify sequelize#Sequelize bind |
| 114 | `SEQUELIZE-007` | [tests/counters.integration.test.ts:146](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L146) | Cannot verify sequelize#Sequelize bind |
| 115 | `SEQUELIZE-007` | [tests/counters.integration.test.ts:151](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L151) | Cannot verify sequelize#Sequelize bind |
| 116 | `SEQUELIZE-007` | [tests/counters.integration.test.ts:155](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L155) | Cannot verify sequelize#Sequelize bind |
| 117 | `SEQUELIZE-007` | [tests/counters.integration.test.ts:160](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L160) | Cannot verify sequelize#Sequelize bind |
| 118 | `SEQUELIZE-007` | [tests/search.integration.test.ts:107](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/search.integration.test.ts#L107) | Cannot verify sequelize#Sequelize bind |
| 119 | `SEQUELIZE-007` | [tests/search.integration.test.ts:139](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/search.integration.test.ts#L139) | Cannot verify sequelize#Sequelize bind |
| 120 | `SEQUELIZE-007` | [tests/search.integration.test.ts:155](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/search.integration.test.ts#L155) | Cannot verify sequelize#Sequelize bind |
| 121 | `SEQUELIZE-007` | [tests/search.integration.test.ts:196](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/search.integration.test.ts#L196) | Cannot verify sequelize#Sequelize bind |
| 122 | `SEQUELIZE-007` | [tests/search.integration.test.ts:204](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/search.integration.test.ts#L204) | Cannot verify sequelize#Sequelize bind |
| 123 | `SEQUELIZE-007` | [tests/search.integration.test.ts:210](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/search.integration.test.ts#L210) | Cannot verify sequelize#Sequelize bind |
| 124 | `SEQUELIZE-007` | [tests/subreddit-search.integration.test.ts:89](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/subreddit-search.integration.test.ts#L89) | Cannot verify sequelize#Sequelize bind |
| 125 | `SEQUELIZE-007` | [tests/subreddit-search.integration.test.ts:115](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/subreddit-search.integration.test.ts#L115) | Cannot verify sequelize#Sequelize bind |
| 126 | `SEQUELIZE-007` | [tests/subreddit-search.integration.test.ts:145](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/subreddit-search.integration.test.ts#L145) | Cannot verify sequelize#Sequelize bind |
| 127 | `SEQUELIZE-007` | [tests/subreddit-search.integration.test.ts:151](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/subreddit-search.integration.test.ts#L151) | Cannot verify sequelize#Sequelize bind |
| 128 | `SEQUELIZE-007` | [tests/voting.integration.test.ts:68](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L68) | Cannot verify sequelize#Sequelize bind |
| 129 | `SEQUELIZE-007` | [tests/voting.integration.test.ts:90](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L90) | Cannot verify sequelize#Sequelize bind |
| 130 | `SEQUELIZE-007` | [tests/voting.integration.test.ts:129](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L129) | Cannot verify sequelize#Sequelize bind |
| 131 | `SEQUELIZE-007` | [tests/voting.integration.test.ts:145](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L145) | Cannot verify sequelize#Sequelize bind |
| 132 | `SEQUELIZE-007` | [tests/voting.integration.test.ts:157](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L157) | Cannot verify sequelize#Sequelize bind |
| 133 | `SEQUELIZE-007` | [tests/voting.integration.test.ts:175](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L175) | Cannot verify sequelize#Sequelize bind |
| 134 | `SEQUELIZE-007` | [tests/voting.integration.test.ts:206](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L206) | Cannot verify sequelize#Sequelize bind |
| 135 | `SEQUELIZE-007` | [tests/voting.integration.test.ts:211](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L211) | Cannot verify sequelize#Sequelize bind |
| 136 | `SEQUELIZE-007` | [tests/voting.integration.test.ts:216](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L216) | Cannot verify sequelize#Sequelize bind |
| 137 | `SEQUELIZE-008` | [controllers/search.ts:64](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/search.ts#L64) | Cannot verify sequelize#Sequelize replacements |
| 138 | `SEQUELIZE-008` | [controllers/search.ts:67](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/search.ts#L67) | Cannot verify sequelize#Sequelize replacements |
| 139 | `SEQUELIZE-008` | [controllers/search.ts:122](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/search.ts#L122) | Cannot verify sequelize#Sequelize replacements |
| 140 | `SEQUELIZE-008` | [controllers/search.ts:181](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/search.ts#L181) | Cannot verify sequelize#Sequelize replacements |
| 141 | `SEQUELIZE-008` | [controllers/search.ts:386](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/search.ts#L386) | Cannot verify sequelize#Sequelize replacements |
| 142 | `SEQUELIZE-008` | [controllers/subreddits.ts:96](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/subreddits.ts#L96) | Cannot verify sequelize#Sequelize replacements |
| 143 | `SEQUELIZE-008` | [controllers/subreddits.ts:253](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/subreddits.ts#L253) | Cannot verify sequelize#Sequelize replacements |
| 144 | `SEQUELIZE-008` | [controllers/users.ts:137](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/users.ts#L137) | Cannot verify sequelize#Sequelize replacements |
| 145 | `SEQUELIZE-008` | [controllers/users.ts:331](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/controllers/users.ts#L331) | Cannot verify sequelize#Sequelize replacements |
| 146 | `SEQUELIZE-008` | [jobs/update-top-communities-task.ts:24](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/jobs/update-top-communities-task.ts#L24) | Cannot verify sequelize#Sequelize replacements |
| 147 | `SEQUELIZE-008` | [tests/counters.integration.test.ts:16](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L16) | Cannot verify sequelize#Sequelize replacements |
| 148 | `SEQUELIZE-008` | [tests/counters.integration.test.ts:51](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L51) | Cannot verify sequelize#Sequelize replacements |
| 149 | `SEQUELIZE-008` | [tests/counters.integration.test.ts:56](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L56) | Cannot verify sequelize#Sequelize replacements |
| 150 | `SEQUELIZE-008` | [tests/counters.integration.test.ts:64](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L64) | Cannot verify sequelize#Sequelize replacements |
| 151 | `SEQUELIZE-008` | [tests/counters.integration.test.ts:72](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L72) | Cannot verify sequelize#Sequelize replacements |
| 152 | `SEQUELIZE-008` | [tests/counters.integration.test.ts:80](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L80) | Cannot verify sequelize#Sequelize replacements |
| 153 | `SEQUELIZE-008` | [tests/counters.integration.test.ts:87](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L87) | Cannot verify sequelize#Sequelize replacements |
| 154 | `SEQUELIZE-008` | [tests/counters.integration.test.ts:116](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L116) | Cannot verify sequelize#Sequelize replacements |
| 155 | `SEQUELIZE-008` | [tests/counters.integration.test.ts:146](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L146) | Cannot verify sequelize#Sequelize replacements |
| 156 | `SEQUELIZE-008` | [tests/counters.integration.test.ts:151](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L151) | Cannot verify sequelize#Sequelize replacements |
| 157 | `SEQUELIZE-008` | [tests/counters.integration.test.ts:155](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L155) | Cannot verify sequelize#Sequelize replacements |
| 158 | `SEQUELIZE-008` | [tests/counters.integration.test.ts:160](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/counters.integration.test.ts#L160) | Cannot verify sequelize#Sequelize replacements |
| 159 | `SEQUELIZE-008` | [tests/search.integration.test.ts:107](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/search.integration.test.ts#L107) | Cannot verify sequelize#Sequelize replacements |
| 160 | `SEQUELIZE-008` | [tests/search.integration.test.ts:139](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/search.integration.test.ts#L139) | Cannot verify sequelize#Sequelize replacements |
| 161 | `SEQUELIZE-008` | [tests/search.integration.test.ts:155](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/search.integration.test.ts#L155) | Cannot verify sequelize#Sequelize replacements |
| 162 | `SEQUELIZE-008` | [tests/search.integration.test.ts:196](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/search.integration.test.ts#L196) | Cannot verify sequelize#Sequelize replacements |
| 163 | `SEQUELIZE-008` | [tests/search.integration.test.ts:204](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/search.integration.test.ts#L204) | Cannot verify sequelize#Sequelize replacements |
| 164 | `SEQUELIZE-008` | [tests/search.integration.test.ts:210](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/search.integration.test.ts#L210) | Cannot verify sequelize#Sequelize replacements |
| 165 | `SEQUELIZE-008` | [tests/subreddit-search.integration.test.ts:89](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/subreddit-search.integration.test.ts#L89) | Cannot verify sequelize#Sequelize replacements |
| 166 | `SEQUELIZE-008` | [tests/subreddit-search.integration.test.ts:115](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/subreddit-search.integration.test.ts#L115) | Cannot verify sequelize#Sequelize replacements |
| 167 | `SEQUELIZE-008` | [tests/subreddit-search.integration.test.ts:145](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/subreddit-search.integration.test.ts#L145) | Cannot verify sequelize#Sequelize replacements |
| 168 | `SEQUELIZE-008` | [tests/subreddit-search.integration.test.ts:151](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/subreddit-search.integration.test.ts#L151) | Cannot verify sequelize#Sequelize replacements |
| 169 | `SEQUELIZE-008` | [tests/voting.integration.test.ts:68](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L68) | Cannot verify sequelize#Sequelize replacements |
| 170 | `SEQUELIZE-008` | [tests/voting.integration.test.ts:90](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L90) | Cannot verify sequelize#Sequelize replacements |
| 171 | `SEQUELIZE-008` | [tests/voting.integration.test.ts:129](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L129) | Cannot verify sequelize#Sequelize replacements |
| 172 | `SEQUELIZE-008` | [tests/voting.integration.test.ts:145](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L145) | Cannot verify sequelize#Sequelize replacements |
| 173 | `SEQUELIZE-008` | [tests/voting.integration.test.ts:157](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L157) | Cannot verify sequelize#Sequelize replacements |
| 174 | `SEQUELIZE-008` | [tests/voting.integration.test.ts:175](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L175) | Cannot verify sequelize#Sequelize replacements |
| 175 | `SEQUELIZE-008` | [tests/voting.integration.test.ts:206](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L206) | Cannot verify sequelize#Sequelize replacements |
| 176 | `SEQUELIZE-008` | [tests/voting.integration.test.ts:211](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L211) | Cannot verify sequelize#Sequelize replacements |
| 177 | `SEQUELIZE-008` | [tests/voting.integration.test.ts:216](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/tests/voting.integration.test.ts#L216) | Cannot verify sequelize#Sequelize replacements |
| 178 | `SEQUELIZE-009` | [utils/db.ts:5](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/db.ts#L5) | Cannot verify sequelize#Sequelize dialect |
| 179 | `SEQUELIZE-010` | [utils/db.ts:5](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/utils/db.ts#L5) | Cannot verify sequelize#Sequelize timezone |
| 180 | `SOCKETIO-004` | [index.ts:19](https://github.com/Anpes99/Reddit-Clone-Backend/blob/f8801e6ea580ce41b96b60091467dbc0858f9064/index.ts#L19) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `sequelize` | 6.37.8 | 0 | 48 | 126 | 0 |
| `express` | 4.22.3 | 0 | 0 | 0 | 133 |
| `jsonwebtoken` | 9.0.3 | 0 | 62 | 34 | 32 |
| `redis` | 6.3.0 | 0 | 25 | 0 | 4 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `ioredis` | 6.0.0 | 0 | 0 | 11 | 1 |
| `nodemailer` | 10.2.1 | 0 | 5 | 0 | 4 |
| `axios` | 1.21.0 | 0 | 5 | 0 | 3 |
| `bullmq` | 6.5.3 | 0 | 2 | 6 | 0 |
| `pino` | 10.4.0 | 0 | 3 | 1 | 3 |
| `openai` | 7.47.0 | 0 | 2 | 0 | 1 |
| `@aws-sdk/client-s3` | 3.1164.0 | 0 | 1 | 0 | 1 |
| `cors` | 2.8.5 | 0 | 1 | 1 | 0 |
| `socket.io` | 4.8.4 | 0 | 1 | 1 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `pg` | 8.7.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **155** | **180** | **196** |

<details>
<summary>Results by rule (98 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 2 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 1 | 0 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 1 | 0 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 1 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 1 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 1 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 60 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 18 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 13 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 36 |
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
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 2 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 2 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 2 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 2 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 10 | 1 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 5 | 6 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 5 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 4 | 1 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 10 | 1 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 10 | 1 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 5 | 1 | 5 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 3 | 2 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 2 | 3 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 5 | 1 | 5 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 5 | 1 | 5 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 1 | 2 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 1 | 2 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 5 | 1 | 5 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 1 | 2 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 1 | 2 | 2 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 0 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 1 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 1 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 1 | 0 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-009`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/multi-command.ts#L232-L242) | 0 | 2 | 0 | 0 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 22 | 0 | 0 |
| [`SEQUELIZE-002`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L605-L619) | 0 | 0 | 41 | 0 |
| [`SEQUELIZE-003`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L535-L540) | 0 | 41 | 0 | 0 |
| [`SEQUELIZE-004`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1178-L1189) | 0 | 7 | 0 | 0 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-007`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L607-L609) | 0 | 0 | 41 | 0 |
| [`SEQUELIZE-008`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L585-L591) | 0 | 0 | 41 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.22.3 (rules cover 5.x), `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `cookie-parser`, `pg` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-presigned-post`, `@eslint/js`, `@socket.io/redis-adapter`, `@types/bcrypt`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/jest`, `@types/jsonwebtoken`, `@types/node`, `@types/nodemailer`, `bcrypt`, `cross-env`, `dotenv`, `eslint`, `express-async-errors`, `express-rate-limit`, `globals`, `jest`, `joi`, `moment`, `moment-timezone`, `node-cron`, `nodemon`, `pgvector`, `pino-http`, `pino-pretty`, `prettier`, `rate-limit-redis`, `sequelize-cli`, `ts-jest`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Anpes99/Reddit-Clone-Backend.git
cd Reddit-Clone-Backend
git checkout f8801e6ea580ce41b96b60091467dbc0858f9064
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# bjohnson1279/graphql-api

The scan reported no problems. 90 of the 348 checks stayed open.

| | |
|---|---|
| Project | [bjohnson1279/graphql-api](https://github.com/bjohnson1279/graphql-api) |
| Commit | [`1cd9d25`](https://github.com/bjohnson1279/graphql-api/tree/1cd9d25133b9bb761c98fa010ac6a01d150d5208) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 232 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 348 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 243 | The code follows the rule |
| Open | 90 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 15 | The rule does not concern this place or the installed version |
| **Total** | **348** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bjohnson1279__graphql-api.csv](bjohnson1279__graphql-api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 72 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 18 | It is added in a way that the source does not show completely. |
| **Total** | **90** | |

<details>
<summary>All 90 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `APOLLO-008` | [src/index.ts:75](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L75) | Cannot verify @apollo/server#ApolloServer schema, typeDefs, gateway |
| 2 | `APOLLO-023` | [src/index.ts:75](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L75) | Cannot verify @apollo/server#ApolloServer plugins |
| 3 | `EXPRESS-005` | [src/index.ts:84](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L84) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [src/index.ts:94](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L94) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [src/index.ts:115](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L115) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [src/index.ts:116](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L116) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [src/index.ts:119](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L119) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [src/index.ts:120](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L120) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [src/index.ts:121](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L121) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-005` | [src/index.ts:122](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L122) | Unresolved condition argument of express#default |
| 11 | `EXPRESS-005` | [src/index.ts:123](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L123) | Unresolved condition argument of express#default |
| 12 | `EXPRESS-005` | [src/index.ts:124](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L124) | Unresolved condition argument of express#default |
| 13 | `EXPRESS-005` | [src/index.ts:125](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L125) | Unresolved condition argument of express#default |
| 14 | `EXPRESS-005` | [src/index.ts:126](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L126) | Unresolved condition argument of express#default |
| 15 | `EXPRESS-005` | [src/index.ts:127](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L127) | Unresolved condition argument of express#default |
| 16 | `EXPRESS-005` | [src/index.ts:128](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L128) | Unresolved condition argument of express#default |
| 17 | `EXPRESS-005` | [src/index.ts:129](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L129) | Unresolved condition argument of express#default |
| 18 | `EXPRESS-005` | [src/index.ts:130](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L130) | Unresolved condition argument of express#default |
| 19 | `EXPRESS-005` | [src/index.ts:131](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L131) | Unresolved condition argument of express#default |
| 20 | `EXPRESS-005` | [src/index.ts:132](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L132) | Unresolved condition argument of express#default |
| 21 | `EXPRESS-005` | [src/index.ts:133](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L133) | Unresolved condition argument of express#default |
| 22 | `EXPRESS-005` | [src/index.ts:134](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L134) | Unresolved condition argument of express#default |
| 23 | `EXPRESS-005` | [src/index.ts:135](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L135) | Unresolved condition argument of express#default |
| 24 | `EXPRESS-005` | [src/index.ts:136](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L136) | Unresolved condition argument of express#default |
| 25 | `EXPRESS-005` | [src/index.ts:137](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L137) | Unresolved condition argument of express#default |
| 26 | `EXPRESS-005` | [src/index.ts:138](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L138) | Unresolved condition argument of express#default |
| 27 | `EXPRESS-005` | [src/index.ts:139](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L139) | Unresolved condition argument of express#default |
| 28 | `EXPRESS-005` | [src/index.ts:140](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L140) | Unresolved condition argument of express#default |
| 29 | `EXPRESS-005` | [src/index.ts:141](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L141) | Unresolved condition argument of express#default |
| 30 | `EXPRESS-005` | [src/index.ts:142](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L142) | Unresolved condition argument of express#default |
| 31 | `EXPRESS-005` | [src/index.ts:143](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L143) | Unresolved condition argument of express#default |
| 32 | `EXPRESS-005` | [src/index.ts:144](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L144) | Unresolved condition argument of express#default |
| 33 | `EXPRESS-005` | [src/index.ts:145](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L145) | Unresolved condition argument of express#default |
| 34 | `EXPRESS-005` | [src/index.ts:146](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L146) | Unresolved condition argument of express#default |
| 35 | `EXPRESS-005` | [src/index.ts:147](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L147) | Unresolved condition argument of express#default |
| 36 | `EXPRESS-005` | [src/index.ts:148](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L148) | Unresolved condition argument of express#default |
| 37 | `EXPRESS-005` | [src/index.ts:149](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L149) | Unresolved condition argument of express#default |
| 38 | `EXPRESS-005` | [src/index.ts:150](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L150) | Unresolved condition argument of express#default |
| 39 | `EXPRESS-005` | [src/index.ts:151](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L151) | Unresolved condition argument of express#default |
| 40 | `EXPRESS-005` | [src/index.ts:152](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L152) | Unresolved condition argument of express#default |
| 41 | `EXPRESS-005` | [src/index.ts:153](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L153) | Unresolved condition argument of express#default |
| 42 | `EXPRESS-005` | [src/index.ts:154](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L154) | Unresolved condition argument of express#default |
| 43 | `EXPRESS-005` | [src/index.ts:155](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L155) | Unresolved condition argument of express#default |
| 44 | `EXPRESS-005` | [src/index.ts:156](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L156) | Unresolved condition argument of express#default |
| 45 | `EXPRESS-005` | [src/index.ts:157](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L157) | Unresolved condition argument of express#default |
| 46 | `EXPRESS-005` | [src/index.ts:158](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L158) | Unresolved condition argument of express#default |
| 47 | `EXPRESS-005` | [src/index.ts:159](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L159) | Unresolved condition argument of express#default |
| 48 | `EXPRESS-005` | [src/index.ts:160](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L160) | Unresolved condition argument of express#default |
| 49 | `EXPRESS-005` | [src/index.ts:161](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L161) | Unresolved condition argument of express#default |
| 50 | `EXPRESS-005` | [src/index.ts:162](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L162) | Unresolved condition argument of express#default |
| 51 | `EXPRESS-005` | [src/index.ts:163](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L163) | Unresolved condition argument of express#default |
| 52 | `EXPRESS-005` | [src/index.ts:164](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L164) | Unresolved condition argument of express#default |
| 53 | `EXPRESS-005` | [src/index.ts:165](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L165) | Unresolved condition argument of express#default |
| 54 | `EXPRESS-005` | [src/index.ts:166](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L166) | Unresolved condition argument of express#default |
| 55 | `EXPRESS-005` | [src/index.ts:171](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L171) | Unresolved condition argument of express#default |
| 56 | `EXPRESS-005` | [tests/jobPagination.test.ts:41](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/tests/jobPagination.test.ts#L41) | Unresolved condition argument of express#default |
| 57 | `EXPRESS-005` | [tests/jobPagination.test.ts:41](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/tests/jobPagination.test.ts#L41) | Unresolved condition argument of express#default |
| 58 | `EXPRESS-005` | [tests/safetyChecklists.test.ts:36](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/tests/safetyChecklists.test.ts#L36) | Unresolved condition argument of express#default |
| 59 | `EXPRESS-005` | [tests/visitCalendar.test.ts:37](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/tests/visitCalendar.test.ts#L37) | Unresolved condition argument of express#default |
| 60 | `EXPRESS-007` | [src/domains/analytics/analyticsRoutes.ts:10](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/domains/analytics/analyticsRoutes.ts#L10) | Unresolved argument of express#Router |
| 61 | `EXPRESS-007` | [src/domains/analytics/analyticsRoutes.ts:83](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/domains/analytics/analyticsRoutes.ts#L83) | A condition decides whether express#Router runs |
| 62 | `EXPRESS-007` | [src/domains/crm/callbackRoutes.ts:23](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/domains/crm/callbackRoutes.ts#L23) | Unresolved argument of express#Router |
| 63 | `EXPRESS-007` | [src/domains/dispatch/routingRoutes.ts:11](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/domains/dispatch/routingRoutes.ts#L11) | A condition decides whether express#Router runs |
| 64 | `EXPRESS-007` | [src/index.ts:112](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/index.ts#L112) | Unresolved argument of express#default |
| 65 | `EXPRESS-007` | [src/shared/auth/authRoutes.ts:12](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/shared/auth/authRoutes.ts#L12) | A condition decides whether express#Router runs |
| 66 | `EXPRESS-007` | [src/shared/auth/authRoutes.ts:31](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/shared/auth/authRoutes.ts#L31) | Unresolved argument of express#Router |
| 67 | `EXPRESS-007` | [src/shared/restParityRoutes.ts:164](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/shared/restParityRoutes.ts#L164) | A condition decides whether express#Router runs |
| 68 | `EXPRESS-022` | [src/domains/dispatch/propertyRoutes.ts:22](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/domains/dispatch/propertyRoutes.ts#L22) | Unresolved argument of express#Router |
| 69 | `EXPRESS-022` | [src/domains/hr/hrRoutes.ts:14](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/domains/hr/hrRoutes.ts#L14) | Unresolved argument of express#Router |
| 70 | `EXPRESS-022` | [src/shared/auth/authRoutes.ts:9](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/shared/auth/authRoutes.ts#L9) | Unresolved argument of express#Router |
| 71 | `GRAPHQL-014` | [src/resolvers/index.ts:119](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/resolvers/index.ts#L119) | A condition decides whether graphql#GraphQLError runs |
| 72 | `GRAPHQL-015` | [src/resolvers/index.ts:119](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/resolvers/index.ts#L119) | A condition decides whether graphql#GraphQLError runs |
| 73 | `GRAPHQL-023` | [tests/jobPagination.test.ts:35](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/tests/jobPagination.test.ts#L35) | Cannot verify graphql#graphql schema, source |
| 74 | `IOREDIS-009` | [src/shared/middleware/rateLimiter.ts:11](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/shared/middleware/rateLimiter.ts#L11) | A condition decides whether ioredis#default runs |
| 75 | `IOREDIS-009` | [src/shared/middleware/rateLimiter.ts:12](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/shared/middleware/rateLimiter.ts#L12) | A condition decides whether ioredis#default runs |
| 76 | `IOREDIS-010` | [src/shared/middleware/rateLimiter.ts:11](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/shared/middleware/rateLimiter.ts#L11) | A condition decides whether ioredis#default runs |
| 77 | `IOREDIS-010` | [src/shared/middleware/rateLimiter.ts:12](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/shared/middleware/rateLimiter.ts#L12) | A condition decides whether ioredis#default runs |
| 78 | `IOREDIS-011` | [src/shared/middleware/rateLimiter.ts:11](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/shared/middleware/rateLimiter.ts#L11) | A condition decides whether ioredis#default runs |
| 79 | `IOREDIS-011` | [src/shared/middleware/rateLimiter.ts:12](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/shared/middleware/rateLimiter.ts#L12) | A condition decides whether ioredis#default runs |
| 80 | `IOREDIS-016` | [src/shared/middleware/rateLimiter.ts:11](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/shared/middleware/rateLimiter.ts#L11) | A condition decides whether ioredis#default runs |
| 81 | `IOREDIS-016` | [src/shared/middleware/rateLimiter.ts:12](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/shared/middleware/rateLimiter.ts#L12) | A condition decides whether ioredis#default runs |
| 82 | `IOREDIS-017` | [src/shared/middleware/rateLimiter.ts:11](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/shared/middleware/rateLimiter.ts#L11) | A condition decides whether ioredis#default runs |
| 83 | `IOREDIS-017` | [src/shared/middleware/rateLimiter.ts:12](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/shared/middleware/rateLimiter.ts#L12) | A condition decides whether ioredis#default runs |
| 84 | `IOREDIS-019` | [src/shared/middleware/rateLimiter.ts:11](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/shared/middleware/rateLimiter.ts#L11) | A condition decides whether ioredis#default runs |
| 85 | `IOREDIS-019` | [src/shared/middleware/rateLimiter.ts:12](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/shared/middleware/rateLimiter.ts#L12) | A condition decides whether ioredis#default runs |
| 86 | `MULTER-004` | [src/domains/hr/OnboardingController.ts:24](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/domains/hr/OnboardingController.ts#L24) | Cannot verify multer#default limits.fileSize |
| 87 | `STRIPE-002` | [src/domains/billing/stripeService.ts:3](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/domains/billing/stripeService.ts#L3) | Unresolved argument of stripe#default |
| 88 | `STRIPE-011` | [src/domains/billing/stripeService.ts:22](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/domains/billing/stripeService.ts#L22) | Unresolved argument of stripe#default |
| 89 | `STRIPE-012` | [src/domains/billing/stripeService.ts:22](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/domains/billing/stripeService.ts#L22) | Unresolved argument of stripe#default |
| 90 | `STRIPE-013` | [src/domains/billing/stripeService.ts:22](https://github.com/bjohnson1279/graphql-api/blob/1cd9d25133b9bb761c98fa010ac6a01d150d5208/src/domains/billing/stripeService.ts#L22) | Unresolved argument of stripe#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.3.0 | 0 | 128 | 68 | 10 |
| `graphql` | 17.1.0 | 0 | 63 | 3 | 0 |
| `@apollo/server` | 6.0.1 | 0 | 16 | 2 | 0 |
| `multer` | 2.5.0 | 0 | 15 | 1 | 0 |
| `stripe` | 23.3.0 | 0 | 8 | 4 | 1 |
| `ioredis` | 6.2.0 | 0 | 0 | 12 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 7 | 0 | 0 |
| `nodemailer` | 10.6.8 | 0 | 4 | 0 | 3 |
| `cors` | 2.8.6 | 0 | 1 | 0 | 1 |
| `fastify` | 5.12.10 | 0 | 1 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **243** | **90** | **15** |

<details>
<summary>Results by rule (71 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-004`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L227-L236) | 0 | 1 | 0 | 0 |
| [`APOLLO-008`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L728-L742) | 0 | 0 | 1 | 0 |
| [`APOLLO-009`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 1 | 0 | 0 |
| [`APOLLO-010`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 1 | 0 | 0 |
| [`APOLLO-011`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L706-L726) | 0 | 1 | 0 | 0 |
| [`APOLLO-012`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 1 | 0 | 0 |
| [`APOLLO-013`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 1 | 0 | 0 |
| [`APOLLO-014`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 1 | 0 | 0 |
| [`APOLLO-015`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 1 | 0 | 0 |
| [`APOLLO-016`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 1 | 0 | 0 |
| [`APOLLO-017`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 1 | 0 | 0 |
| [`APOLLO-018`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 1 | 0 | 0 |
| [`APOLLO-019`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 1 | 0 | 0 |
| [`APOLLO-020`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 1 | 0 | 0 |
| [`APOLLO-021`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L319-L321) | 0 | 1 | 0 | 0 |
| [`APOLLO-022`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L346-L352) | 0 | 1 | 0 | 0 |
| [`APOLLO-023`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L432-L449) | 0 | 0 | 1 | 0 |
| [`APOLLO-027`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L382-L400) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 12 | 57 | 1 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 36 | 8 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 2 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 2 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 3 | 0 | 3 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 6 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 3 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 68 | 3 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 31 | 1 | 0 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 31 | 1 | 0 |
| [`GRAPHQL-023`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L232-L248) | 0 | 0 | 1 | 0 |
| [`GRAPHQL-028`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L164-L167) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 2 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 2 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 2 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 2 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 2 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 2 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 2 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 1 | 0 | 0 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 1 | 0 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 1 | 0 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 1 | 0 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 3 | 0 | 0 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `pino` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@fastify/express`, `@prisma/adapter-pg`, `@types/cors`, `@types/express`, `@types/jest`, `@types/multer`, `@types/node`, `@types/node-cron`, `@types/nodemailer`, `@types/pdfkit`, `@types/stripe`, `@types/swagger-ui-express`, `@typescript/native`, `dotenv`, `express-list-endpoints`, `express-rate-limit`, `graphql-tag`, `graphql-upload-minimal`, `jest`, `node-cron`, `nodemon`, `pdfkit`, `prisma`, `rate-limit-redis`, `swagger-ui-express`, `ts-jest`, `ts-node`, `twilio`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bjohnson1279/graphql-api.git
cd graphql-api
git checkout 1cd9d25133b9bb761c98fa010ac6a01d150d5208
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

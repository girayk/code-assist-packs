# cerinoligutom/GraphQL-Starter

The scan reported no problems. 30 of the 197 checks stayed open.

| | |
|---|---|
| Project | [cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter) |
| Commit | [`ea30488`](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 119 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 197 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 164 | The code follows the rule |
| Open | 30 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **197** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cerinoligutom__GraphQL-Starter.csv](cerinoligutom__GraphQL-Starter.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 28 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **30** | |

<details>
<summary>All 30 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `APOLLO-008` | [src/graphql/index.ts:163](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/src/graphql/index.ts#L163) | Cannot verify @apollo/server#ApolloServer schema, typeDefs, gateway |
| 2 | `APOLLO-023` | [src/graphql/index.ts:163](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/src/graphql/index.ts#L163) | Cannot verify @apollo/server#ApolloServer plugins |
| 3 | `APOLLO-026` | [src/graphql/index.ts:170](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/src/graphql/index.ts#L170) | Cannot verify @apollo/server/plugin/drainHttpServer#ApolloServerPluginDrainHttpServer httpServer |
| 4 | `CORS-002` | [src/middlewares/cors.middleware.ts:21](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/src/middlewares/cors.middleware.ts#L21) | Cannot verify cors#default origin |
| 5 | `EXPRESS-005` | [src/create-app.ts:41](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/src/create-app.ts#L41) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-022` | [src/modules/auth/routes/index.ts:15](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/src/modules/auth/routes/index.ts#L15) | A condition decides whether express#default.Router runs |
| 7 | `EXPRESS-022` | [src/modules/auth/routes/index.ts:17](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/src/modules/auth/routes/index.ts#L17) | A condition decides whether express#default.Router runs |
| 8 | `IOREDIS-009` | [src/redis/index.ts:12](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/src/redis/index.ts#L12) | Cannot verify ioredis#Redis protocol |
| 9 | `IOREDIS-010` | [src/redis/index.ts:12](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/src/redis/index.ts#L12) | Cannot verify ioredis#Redis sentinels |
| 10 | `IOREDIS-011` | [src/redis/index.ts:12](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/src/redis/index.ts#L12) | Cannot verify ioredis#Redis name |
| 11 | `IOREDIS-016` | [src/redis/index.ts:12](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/src/redis/index.ts#L12) | Cannot verify ioredis#Redis retryStrategy |
| 12 | `IOREDIS-017` | [src/redis/index.ts:12](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/src/redis/index.ts#L12) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 13 | `IOREDIS-019` | [src/redis/index.ts:12](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/src/redis/index.ts#L12) | Cannot verify ioredis#Redis himportFieldsets |
| 14 | `PG-004` | [tests/integration/global-setup.ts:60](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/tests/integration/global-setup.ts#L60) | Unresolved condition argument of pg#default.Client |
| 15 | `PG-004` | [tests/integration/setup.ts:16](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/tests/integration/setup.ts#L16) | Unresolved condition argument of pg#default.Client |
| 16 | `PG-004` | [tests/integration/setup.ts:17](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/tests/integration/setup.ts#L17) | Unresolved condition argument of pg#default.Client |
| 17 | `PG-006` | [tests/integration/global-setup.ts:60](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/tests/integration/global-setup.ts#L60) | Unresolved argument of pg#default.Client |
| 18 | `PG-006` | [tests/integration/setup.ts:16](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/tests/integration/setup.ts#L16) | Unresolved argument of pg#default.Client |
| 19 | `PG-006` | [tests/integration/setup.ts:17](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/tests/integration/setup.ts#L17) | Unresolved argument of pg#default.Client |
| 20 | `PG-008` | [tests/integration/global-setup.ts:60](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/tests/integration/global-setup.ts#L60) | Cannot verify pg#default.Client text |
| 21 | `PG-008` | [tests/integration/setup.ts:16](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/tests/integration/setup.ts#L16) | Cannot verify pg#default.Client text |
| 22 | `PG-008` | [tests/integration/setup.ts:17](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/tests/integration/setup.ts#L17) | Cannot verify pg#default.Client text |
| 23 | `PG-010` | [tests/integration/global-setup.ts:60](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/tests/integration/global-setup.ts#L60) | Unresolved condition argument of pg#default.Client |
| 24 | `PG-010` | [tests/integration/setup.ts:16](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/tests/integration/setup.ts#L16) | Unresolved condition argument of pg#default.Client |
| 25 | `PG-010` | [tests/integration/setup.ts:17](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/tests/integration/setup.ts#L17) | Unresolved condition argument of pg#default.Client |
| 26 | `PG-011` | [tests/integration/global-setup.ts:57](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/tests/integration/global-setup.ts#L57) | Cannot verify pg#default.Client sslnegotiation |
| 27 | `PG-011` | [tests/integration/setup.ts:14](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/tests/integration/setup.ts#L14) | Cannot verify pg#default.Client sslnegotiation |
| 28 | `PG-014` | [tests/integration/global-setup.ts:57](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/tests/integration/global-setup.ts#L57) | Cannot verify pg#default.Client ssl |
| 29 | `PG-014` | [tests/integration/setup.ts:14](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/tests/integration/setup.ts#L14) | Cannot verify pg#default.Client ssl |
| 30 | `VITEST-002` | [tests/integration/helpers/start-app.ts:18](https://github.com/cerinoligutom/GraphQL-Starter/blob/ea30488c2c0d5eff57907facb52cccecde37fbb4/tests/integration/helpers/start-app.ts#L18) | Unresolved argument of vitest#afterAll |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `kysely` | 0.29.10 | 0 | 46 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 14 | 16 | 0 |
| `express` | 5.3.0 | 0 | 19 | 3 | 3 |
| `zod` | 4.6.7 | 0 | 25 | 0 | 0 |
| `@apollo/server` | 6.0.1 | 0 | 18 | 3 | 0 |
| `helmet` | 9.0.0 | 0 | 15 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 14 | 1 | 0 |
| `graphql` | 17.1.0 | 0 | 9 | 0 | 0 |
| `ioredis` | 6.2.0 | 0 | 1 | 6 | 0 |
| `cors` | 2.8.6 | 0 | 2 | 1 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **164** | **30** | **3** |

<details>
<summary>Results by rule (82 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 1 | 0 | 0 |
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
| [`APOLLO-026`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/plugin/drainHttpServer/index.ts#L27-L35) | 0 | 0 | 1 | 0 |
| [`APOLLO-027`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L382-L400) | 0 | 1 | 0 | 0 |
| [`APOLLO-028`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L764-L772) | 0 | 1 | 0 | 0 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 10 | 1 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 1 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 6 | 2 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 3 | 0 | 0 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 3 | 0 | 0 |
| [`GRAPHQL-019`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L36-L45) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-020`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L171-L173) | 0 | 1 | 0 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 1 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 1 | 0 | 0 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 1 | 0 | 0 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 1 | 0 | 0 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 1 | 0 | 0 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 1 | 0 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 43 | 0 | 0 |
| [`KYSELY-006`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L1056-L1081) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 3 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 3 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 3 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 3 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 3 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 3 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 2 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 2 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 3 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 7 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 3 | 1 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 2 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 14 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 11 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 31 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@graphile/depth-limit`, `@graphql-codegen/add`, `@graphql-codegen/cli`, `@graphql-codegen/introspection`, `@graphql-codegen/typescript`, `@graphql-codegen/typescript-resolvers`, `@graphql-tools/load-files`, `@graphql-tools/merge`, `@graphql-tools/schema`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/node`, `@types/pg`, `@types/ws`, `bcryptjs`, `dataloader`, `graphql-redis-subscriptions`, `graphql-scalars`, `graphql-subscriptions`, `graphql-ws`, `husky`, `kysely-codegen`, `lint-staged`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `supertokens-node`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cerinoligutom/GraphQL-Starter.git
cd GraphQL-Starter
git checkout ea30488c2c0d5eff57907facb52cccecde37fbb4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

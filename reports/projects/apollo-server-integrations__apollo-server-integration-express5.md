# apollo-server-integrations/apollo-server-integration-express5

The scan reported no problems. 21 of the 206 checks stayed open.

| | |
|---|---|
| Project | [apollo-server-integrations/apollo-server-integration-express5](https://github.com/apollo-server-integrations/apollo-server-integration-express5), "An Apollo Server integration for use with Express v5" |
| Commit | [`4e46503`](https://github.com/apollo-server-integrations/apollo-server-integration-express5/tree/4e46503f8f9d4b7f668f91f27d795a7a561c06a9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 6 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 206 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 177 | The code follows the rule |
| Open | 21 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 8 | The rule does not concern this place or the installed version |
| **Total** | **206** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [apollo-server-integrations__apollo-server-integration-express5.csv](apollo-server-integrations__apollo-server-integration-express5.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 21 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **21** | |

<details>
<summary>All 21 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `APOLLO-004` | [src/\_\_tests\_\_/integration.test.ts:26](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/integration.test.ts#L26) | Cannot verify @apollo/server#ApolloServer hideSchemaDetailsFromClientErrors |
| 2 | `APOLLO-008` | [src/\_\_tests\_\_/integration.test.ts:26](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/integration.test.ts#L26) | Cannot verify @apollo/server#ApolloServer schema, typeDefs, gateway |
| 3 | `APOLLO-009` | [src/\_\_tests\_\_/integration.test.ts:26](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/integration.test.ts#L26) | Unresolved argument of @apollo/server#ApolloServer |
| 4 | `APOLLO-010` | [src/\_\_tests\_\_/integration.test.ts:26](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/integration.test.ts#L26) | Unresolved argument of @apollo/server#ApolloServer |
| 5 | `APOLLO-011` | [src/\_\_tests\_\_/integration.test.ts:26](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/integration.test.ts#L26) | Unresolved argument of @apollo/server#ApolloServer |
| 6 | `APOLLO-012` | [src/\_\_tests\_\_/integration.test.ts:26](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/integration.test.ts#L26) | Cannot verify @apollo/server#ApolloServer dataSources |
| 7 | `APOLLO-013` | [src/\_\_tests\_\_/integration.test.ts:26](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/integration.test.ts#L26) | Cannot verify @apollo/server#ApolloServer mocks, mockEntireSchema |
| 8 | `APOLLO-014` | [src/\_\_tests\_\_/integration.test.ts:26](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/integration.test.ts#L26) | Cannot verify @apollo/server#ApolloServer formatResponse |
| 9 | `APOLLO-015` | [src/\_\_tests\_\_/integration.test.ts:26](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/integration.test.ts#L26) | Cannot verify @apollo/server#ApolloServer debug, modules |
| 10 | `APOLLO-016` | [src/\_\_tests\_\_/integration.test.ts:26](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/integration.test.ts#L26) | Cannot verify @apollo/server#ApolloServer executor |
| 11 | `APOLLO-017` | [src/\_\_tests\_\_/integration.test.ts:26](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/integration.test.ts#L26) | Cannot verify @apollo/server#ApolloServer context |
| 12 | `APOLLO-018` | [src/\_\_tests\_\_/integration.test.ts:26](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/integration.test.ts#L26) | Cannot verify @apollo/server#ApolloServer tracing, engine |
| 13 | `APOLLO-019` | [src/\_\_tests\_\_/integration.test.ts:26](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/integration.test.ts#L26) | Cannot verify @apollo/server#ApolloServer subscriptions, uploads, playground |
| 14 | `APOLLO-020` | [src/\_\_tests\_\_/integration.test.ts:26](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/integration.test.ts#L26) | Cannot verify @apollo/server#ApolloServer status400ForVariableCoercionErrors, legacyExperimentalExecuteIncrementally |
| 15 | `APOLLO-021` | [src/\_\_tests\_\_/integration.test.ts:26](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/integration.test.ts#L26) | Cannot verify @apollo/server#ApolloServer includeStacktraceInErrorResponses |
| 16 | `APOLLO-022` | [src/\_\_tests\_\_/integration.test.ts:26](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/integration.test.ts#L26) | Cannot verify @apollo/server#ApolloServer csrfPrevention.requestHeaders |
| 17 | `APOLLO-023` | [src/\_\_tests\_\_/integration.test.ts:26](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/integration.test.ts#L26) | Cannot verify @apollo/server#ApolloServer plugins |
| 18 | `APOLLO-026` | [src/\_\_tests\_\_/integration.test.ts:30](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/integration.test.ts#L30) | Cannot verify @apollo/server/plugin/drainHttpServer#ApolloServerPluginDrainHttpServer httpServer |
| 19 | `EXPRESS-005` | [src/\_\_tests\_\_/expressSpecific.test.ts:81](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/expressSpecific.test.ts#L81) | Unresolved condition argument of express#default |
| 20 | `EXPRESS-005` | [src/\_\_tests\_\_/expressSpecific.test.ts:221](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/expressSpecific.test.ts#L221) | Unresolved condition argument of express#default |
| 21 | `EXPRESS-005` | [src/\_\_tests\_\_/integration.test.ts:37](https://github.com/apollo-server-integrations/apollo-server-integration-express5/blob/4e46503f8f9d4b7f668f91f27d795a7a561c06a9/src/__tests__/integration.test.ts#L37) | Unresolved condition argument of express#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@apollo/server` | 6.0.0 | 0 | 131 | 18 | 0 |
| `supertest` | 7.3.2 | 0 | 37 | 0 | 0 |
| `express` | 5.3.0 | 0 | 6 | 3 | 4 |
| `cors` | 2.8.6 | 0 | 1 | 0 | 4 |
| `graphql` | 17.1.0 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **177** | **21** | **8** |

<details>
<summary>Results by rule (35 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 1 | 0 | 0 |
| [`APOLLO-004`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L227-L236) | 0 | 7 | 1 | 0 |
| [`APOLLO-008`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L728-L742) | 0 | 7 | 1 | 0 |
| [`APOLLO-009`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 7 | 1 | 0 |
| [`APOLLO-010`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 7 | 1 | 0 |
| [`APOLLO-011`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L706-L726) | 0 | 7 | 1 | 0 |
| [`APOLLO-012`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 7 | 1 | 0 |
| [`APOLLO-013`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 7 | 1 | 0 |
| [`APOLLO-014`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 7 | 1 | 0 |
| [`APOLLO-015`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 7 | 1 | 0 |
| [`APOLLO-016`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 7 | 1 | 0 |
| [`APOLLO-017`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 7 | 1 | 0 |
| [`APOLLO-018`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 7 | 1 | 0 |
| [`APOLLO-019`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 7 | 1 | 0 |
| [`APOLLO-020`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 7 | 1 | 0 |
| [`APOLLO-021`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L319-L321) | 0 | 7 | 1 | 0 |
| [`APOLLO-022`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L346-L352) | 0 | 7 | 1 | 0 |
| [`APOLLO-023`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L432-L449) | 0 | 7 | 1 | 0 |
| [`APOLLO-026`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/plugin/drainHttpServer/index.ts#L27-L35) | 0 | 0 | 1 | 0 |
| [`APOLLO-027`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L382-L400) | 0 | 7 | 0 | 0 |
| [`APOLLO-028`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L764-L772) | 0 | 4 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 2 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 2 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 4 | 3 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 4 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 6 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 19 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 6 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 5 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/server-integration-testsuite`, `@apollo/utils.withrequired`, `@changesets/changelog-github`, `@changesets/cli`, `@eslint/js`, `@types/compression`, `@types/cors`, `@types/express`, `@types/express-serve-static-core`, `@types/node`, `@types/supertest`, `compression`, `cspell`, `eslint`, `prettier`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/apollo-server-integrations/apollo-server-integration-express5.git
cd apollo-server-integration-express5
git checkout 4e46503f8f9d4b7f668f91f27d795a7a561c06a9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

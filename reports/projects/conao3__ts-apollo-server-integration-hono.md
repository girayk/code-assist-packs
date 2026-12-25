# conao3/ts-apollo-server-integration-hono

The scan reported no problems. 17 of the 262 checks stayed open.

| | |
|---|---|
| Project | [conao3/ts-apollo-server-integration-hono](https://github.com/conao3/ts-apollo-server-integration-hono), "Apollo Server integration for Hono" |
| Commit | [`f27d45d`](https://github.com/conao3/ts-apollo-server-integration-hono/tree/f27d45d889e344bda552531a39fbcd94dc24a182) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 7 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 262 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 245 | The code follows the rule |
| Open | 17 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **262** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [conao3__ts-apollo-server-integration-hono.csv](conao3__ts-apollo-server-integration-hono.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 17 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **17** | |

<details>
<summary>All 17 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `APOLLO-004` | [test/integration/integration.test.ts:17](https://github.com/conao3/ts-apollo-server-integration-hono/blob/f27d45d889e344bda552531a39fbcd94dc24a182/test/integration/integration.test.ts#L17) | Cannot verify @apollo/server#ApolloServer hideSchemaDetailsFromClientErrors |
| 2 | `APOLLO-008` | [test/integration/integration.test.ts:17](https://github.com/conao3/ts-apollo-server-integration-hono/blob/f27d45d889e344bda552531a39fbcd94dc24a182/test/integration/integration.test.ts#L17) | Cannot verify @apollo/server#ApolloServer schema, typeDefs, gateway |
| 3 | `APOLLO-009` | [test/integration/integration.test.ts:17](https://github.com/conao3/ts-apollo-server-integration-hono/blob/f27d45d889e344bda552531a39fbcd94dc24a182/test/integration/integration.test.ts#L17) | Unresolved argument of @apollo/server#ApolloServer |
| 4 | `APOLLO-010` | [test/integration/integration.test.ts:17](https://github.com/conao3/ts-apollo-server-integration-hono/blob/f27d45d889e344bda552531a39fbcd94dc24a182/test/integration/integration.test.ts#L17) | Unresolved argument of @apollo/server#ApolloServer |
| 5 | `APOLLO-011` | [test/integration/integration.test.ts:17](https://github.com/conao3/ts-apollo-server-integration-hono/blob/f27d45d889e344bda552531a39fbcd94dc24a182/test/integration/integration.test.ts#L17) | Unresolved argument of @apollo/server#ApolloServer |
| 6 | `APOLLO-012` | [test/integration/integration.test.ts:17](https://github.com/conao3/ts-apollo-server-integration-hono/blob/f27d45d889e344bda552531a39fbcd94dc24a182/test/integration/integration.test.ts#L17) | Cannot verify @apollo/server#ApolloServer dataSources |
| 7 | `APOLLO-013` | [test/integration/integration.test.ts:17](https://github.com/conao3/ts-apollo-server-integration-hono/blob/f27d45d889e344bda552531a39fbcd94dc24a182/test/integration/integration.test.ts#L17) | Cannot verify @apollo/server#ApolloServer mocks, mockEntireSchema |
| 8 | `APOLLO-014` | [test/integration/integration.test.ts:17](https://github.com/conao3/ts-apollo-server-integration-hono/blob/f27d45d889e344bda552531a39fbcd94dc24a182/test/integration/integration.test.ts#L17) | Cannot verify @apollo/server#ApolloServer formatResponse |
| 9 | `APOLLO-015` | [test/integration/integration.test.ts:17](https://github.com/conao3/ts-apollo-server-integration-hono/blob/f27d45d889e344bda552531a39fbcd94dc24a182/test/integration/integration.test.ts#L17) | Cannot verify @apollo/server#ApolloServer debug, modules |
| 10 | `APOLLO-016` | [test/integration/integration.test.ts:17](https://github.com/conao3/ts-apollo-server-integration-hono/blob/f27d45d889e344bda552531a39fbcd94dc24a182/test/integration/integration.test.ts#L17) | Cannot verify @apollo/server#ApolloServer executor |
| 11 | `APOLLO-017` | [test/integration/integration.test.ts:17](https://github.com/conao3/ts-apollo-server-integration-hono/blob/f27d45d889e344bda552531a39fbcd94dc24a182/test/integration/integration.test.ts#L17) | Cannot verify @apollo/server#ApolloServer context |
| 12 | `APOLLO-018` | [test/integration/integration.test.ts:17](https://github.com/conao3/ts-apollo-server-integration-hono/blob/f27d45d889e344bda552531a39fbcd94dc24a182/test/integration/integration.test.ts#L17) | Cannot verify @apollo/server#ApolloServer tracing, engine |
| 13 | `APOLLO-019` | [test/integration/integration.test.ts:17](https://github.com/conao3/ts-apollo-server-integration-hono/blob/f27d45d889e344bda552531a39fbcd94dc24a182/test/integration/integration.test.ts#L17) | Cannot verify @apollo/server#ApolloServer subscriptions, uploads, playground |
| 14 | `APOLLO-020` | [test/integration/integration.test.ts:17](https://github.com/conao3/ts-apollo-server-integration-hono/blob/f27d45d889e344bda552531a39fbcd94dc24a182/test/integration/integration.test.ts#L17) | Cannot verify @apollo/server#ApolloServer status400ForVariableCoercionErrors, legacyExperimentalExecuteIncrementally |
| 15 | `APOLLO-021` | [test/integration/integration.test.ts:17](https://github.com/conao3/ts-apollo-server-integration-hono/blob/f27d45d889e344bda552531a39fbcd94dc24a182/test/integration/integration.test.ts#L17) | Cannot verify @apollo/server#ApolloServer includeStacktraceInErrorResponses |
| 16 | `APOLLO-022` | [test/integration/integration.test.ts:17](https://github.com/conao3/ts-apollo-server-integration-hono/blob/f27d45d889e344bda552531a39fbcd94dc24a182/test/integration/integration.test.ts#L17) | Cannot verify @apollo/server#ApolloServer csrfPrevention.requestHeaders |
| 17 | `APOLLO-023` | [test/integration/integration.test.ts:17](https://github.com/conao3/ts-apollo-server-integration-hono/blob/f27d45d889e344bda552531a39fbcd94dc24a182/test/integration/integration.test.ts#L17) | Cannot verify @apollo/server#ApolloServer plugins |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@apollo/server` | 6.0.1 | 0 | 241 | 17 | 0 |
| `graphql` | 17.1.0 | 0 | 3 | 0 | 0 |
| `hono` | 5.0.3 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **245** | **17** | **0** |

<details>
<summary>Results by rule (24 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 1 | 0 | 0 |
| [`APOLLO-004`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L227-L236) | 0 | 14 | 1 | 0 |
| [`APOLLO-008`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L728-L742) | 0 | 14 | 1 | 0 |
| [`APOLLO-009`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 14 | 1 | 0 |
| [`APOLLO-010`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 14 | 1 | 0 |
| [`APOLLO-011`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L706-L726) | 0 | 14 | 1 | 0 |
| [`APOLLO-012`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 14 | 1 | 0 |
| [`APOLLO-013`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 14 | 1 | 0 |
| [`APOLLO-014`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 14 | 1 | 0 |
| [`APOLLO-015`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 14 | 1 | 0 |
| [`APOLLO-016`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 14 | 1 | 0 |
| [`APOLLO-017`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 14 | 1 | 0 |
| [`APOLLO-018`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 14 | 1 | 0 |
| [`APOLLO-019`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 14 | 1 | 0 |
| [`APOLLO-020`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 14 | 1 | 0 |
| [`APOLLO-021`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L319-L321) | 0 | 14 | 1 | 0 |
| [`APOLLO-022`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L346-L352) | 0 | 14 | 1 | 0 |
| [`APOLLO-023`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L432-L449) | 0 | 14 | 1 | 0 |
| [`APOLLO-027`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L382-L400) | 0 | 1 | 0 | 0 |
| [`APOLLO-028`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L764-L772) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 1 | 0 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 8 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/server-integration-testsuite`, `@hono/node-server`, `@jest/globals`, `@swc/core`, `@swc/jest`, `@types/node`, `jest`, `vite-plus`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/conao3/ts-apollo-server-integration-hono.git
cd ts-apollo-server-integration-hono
git checkout f27d45d889e344bda552531a39fbcd94dc24a182
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

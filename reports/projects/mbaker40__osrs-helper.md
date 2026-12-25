# mbaker40/osrs-helper

The scan reported no problems. 47 of the 556 checks stayed open.

| | |
|---|---|
| Project | [mbaker40/osrs-helper](https://github.com/mbaker40/osrs-helper) |
| Commit | [`d137689`](https://github.com/mbaker40/osrs-helper/tree/d13768941c3775bad2d78544fa650ad632392669) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 488 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 556 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 504 | The code follows the rule |
| Open | 47 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **556** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mbaker40__osrs-helper.csv](mbaker40__osrs-helper.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 38 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 9 | It is added in a way that the source does not show completely. |
| **Total** | **47** | |

<details>
<summary>All 47 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `APOLLO-004` | [server/src/index.ts:84](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/index.ts#L84) | Cannot verify @apollo/server#ApolloServer hideSchemaDetailsFromClientErrors |
| 2 | `APOLLO-004` | [server/test/security.test.ts:19](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/test/security.test.ts#L19) | Cannot verify @apollo/server#ApolloServer hideSchemaDetailsFromClientErrors |
| 3 | `APOLLO-008` | [server/src/index.ts:84](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/index.ts#L84) | Cannot verify @apollo/server#ApolloServer schema, typeDefs, gateway |
| 4 | `APOLLO-008` | [server/test/resolvers.test.ts:54](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/test/resolvers.test.ts#L54) | Cannot verify @apollo/server#ApolloServer schema, typeDefs, gateway |
| 5 | `APOLLO-008` | [server/test/resolvers.test.ts:65](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/test/resolvers.test.ts#L65) | Cannot verify @apollo/server#ApolloServer schema, typeDefs, gateway |
| 6 | `APOLLO-008` | [server/test/security.test.ts:19](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/test/security.test.ts#L19) | Cannot verify @apollo/server#ApolloServer schema, typeDefs, gateway |
| 7 | `APOLLO-009` | [server/src/index.ts:84](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/index.ts#L84) | Unresolved argument of @apollo/server#ApolloServer |
| 8 | `APOLLO-009` | [server/test/security.test.ts:19](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/test/security.test.ts#L19) | Unresolved argument of @apollo/server#ApolloServer |
| 9 | `APOLLO-010` | [server/src/index.ts:84](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/index.ts#L84) | Unresolved argument of @apollo/server#ApolloServer |
| 10 | `APOLLO-010` | [server/test/security.test.ts:19](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/test/security.test.ts#L19) | Unresolved argument of @apollo/server#ApolloServer |
| 11 | `APOLLO-011` | [server/src/index.ts:84](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/index.ts#L84) | Unresolved argument of @apollo/server#ApolloServer |
| 12 | `APOLLO-011` | [server/test/security.test.ts:19](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/test/security.test.ts#L19) | Unresolved argument of @apollo/server#ApolloServer |
| 13 | `APOLLO-012` | [server/src/index.ts:84](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/index.ts#L84) | Cannot verify @apollo/server#ApolloServer dataSources |
| 14 | `APOLLO-012` | [server/test/security.test.ts:19](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/test/security.test.ts#L19) | Cannot verify @apollo/server#ApolloServer dataSources |
| 15 | `APOLLO-013` | [server/src/index.ts:84](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/index.ts#L84) | Cannot verify @apollo/server#ApolloServer mocks, mockEntireSchema |
| 16 | `APOLLO-013` | [server/test/security.test.ts:19](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/test/security.test.ts#L19) | Cannot verify @apollo/server#ApolloServer mocks, mockEntireSchema |
| 17 | `APOLLO-014` | [server/src/index.ts:84](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/index.ts#L84) | Cannot verify @apollo/server#ApolloServer formatResponse |
| 18 | `APOLLO-014` | [server/test/security.test.ts:19](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/test/security.test.ts#L19) | Cannot verify @apollo/server#ApolloServer formatResponse |
| 19 | `APOLLO-015` | [server/src/index.ts:84](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/index.ts#L84) | Cannot verify @apollo/server#ApolloServer debug, modules |
| 20 | `APOLLO-015` | [server/test/security.test.ts:19](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/test/security.test.ts#L19) | Cannot verify @apollo/server#ApolloServer debug, modules |
| 21 | `APOLLO-016` | [server/src/index.ts:84](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/index.ts#L84) | Cannot verify @apollo/server#ApolloServer executor |
| 22 | `APOLLO-016` | [server/test/security.test.ts:19](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/test/security.test.ts#L19) | Cannot verify @apollo/server#ApolloServer executor |
| 23 | `APOLLO-017` | [server/src/index.ts:84](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/index.ts#L84) | Cannot verify @apollo/server#ApolloServer context |
| 24 | `APOLLO-017` | [server/test/security.test.ts:19](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/test/security.test.ts#L19) | Cannot verify @apollo/server#ApolloServer context |
| 25 | `APOLLO-018` | [server/src/index.ts:84](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/index.ts#L84) | Cannot verify @apollo/server#ApolloServer tracing, engine |
| 26 | `APOLLO-018` | [server/test/security.test.ts:19](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/test/security.test.ts#L19) | Cannot verify @apollo/server#ApolloServer tracing, engine |
| 27 | `APOLLO-019` | [server/src/index.ts:84](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/index.ts#L84) | Cannot verify @apollo/server#ApolloServer subscriptions, uploads, playground |
| 28 | `APOLLO-019` | [server/test/security.test.ts:19](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/test/security.test.ts#L19) | Cannot verify @apollo/server#ApolloServer subscriptions, uploads, playground |
| 29 | `APOLLO-020` | [server/src/index.ts:84](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/index.ts#L84) | Cannot verify @apollo/server#ApolloServer status400ForVariableCoercionErrors, legacyExperimentalExecuteIncrementally |
| 30 | `APOLLO-020` | [server/test/security.test.ts:19](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/test/security.test.ts#L19) | Cannot verify @apollo/server#ApolloServer status400ForVariableCoercionErrors, legacyExperimentalExecuteIncrementally |
| 31 | `APOLLO-021` | [server/src/index.ts:84](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/index.ts#L84) | Cannot verify @apollo/server#ApolloServer includeStacktraceInErrorResponses |
| 32 | `APOLLO-021` | [server/test/security.test.ts:19](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/test/security.test.ts#L19) | Cannot verify @apollo/server#ApolloServer includeStacktraceInErrorResponses |
| 33 | `APOLLO-022` | [server/src/index.ts:84](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/index.ts#L84) | Cannot verify @apollo/server#ApolloServer csrfPrevention.requestHeaders |
| 34 | `APOLLO-022` | [server/test/security.test.ts:19](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/test/security.test.ts#L19) | Cannot verify @apollo/server#ApolloServer csrfPrevention.requestHeaders |
| 35 | `APOLLO-023` | [server/src/index.ts:84](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/index.ts#L84) | Cannot verify @apollo/server#ApolloServer plugins |
| 36 | `APOLLO-023` | [server/test/security.test.ts:19](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/test/security.test.ts#L19) | Cannot verify @apollo/server#ApolloServer plugins |
| 37 | `APOLLO-023` | [server/test/security.test.ts:67](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/test/security.test.ts#L67) | Cannot verify @apollo/server#ApolloServer plugins |
| 38 | `APOLLO-026` | [server/src/httpServer.ts:113](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/httpServer.ts#L113) | Cannot verify @apollo/server/plugin/drainHttpServer#ApolloServerPluginDrainHttpServer httpServer |
| 39 | `GRAPHQL-014` | [server/src/hub/hub.ts:333](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/hub/hub.ts#L333) | A condition decides whether graphql#GraphQLError runs |
| 40 | `GRAPHQL-014` | [server/src/security.ts:34](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/security.ts#L34) | A condition decides whether graphql#GraphQLError runs |
| 41 | `GRAPHQL-014` | [server/src/sources/exchange.ts:42](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/sources/exchange.ts#L42) | A condition decides whether graphql#GraphQLError runs |
| 42 | `GRAPHQL-014` | [server/src/sources/prices.ts:348](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/sources/prices.ts#L348) | A condition decides whether graphql#GraphQLError runs |
| 43 | `GRAPHQL-015` | [server/src/hub/hub.ts:333](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/hub/hub.ts#L333) | A condition decides whether graphql#GraphQLError runs |
| 44 | `GRAPHQL-015` | [server/src/security.ts:34](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/security.ts#L34) | A condition decides whether graphql#GraphQLError runs |
| 45 | `GRAPHQL-015` | [server/src/sources/exchange.ts:42](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/sources/exchange.ts#L42) | A condition decides whether graphql#GraphQLError runs |
| 46 | `GRAPHQL-015` | [server/src/sources/prices.ts:348](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/server/src/sources/prices.ts#L348) | A condition decides whether graphql#GraphQLError runs |
| 47 | `REACT-007` | [client/src/hubs/SkillHubPage.tsx:35](https://github.com/mbaker40/osrs-helper/blob/d13768941c3775bad2d78544fa650ad632392669/client/src/hubs/SkillHubPage.tsx#L35) | A condition decides whether react#lazy runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 426 | 1 | 0 |
| `@apollo/server` | 6.0.0 | 0 | 51 | 38 | 0 |
| `graphql` | 17.1.0 | 0 | 18 | 8 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 5 | 0 | 1 |
| `react-router` | 7.18.7 | 0 | 0 | 0 | 4 |
| `vitest` | 5.1.2 | 0 | 3 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **504** | **47** | **5** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-004`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L227-L236) | 0 | 3 | 2 | 0 |
| [`APOLLO-008`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L728-L742) | 0 | 1 | 4 | 0 |
| [`APOLLO-009`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 3 | 2 | 0 |
| [`APOLLO-010`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 3 | 2 | 0 |
| [`APOLLO-011`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L706-L726) | 0 | 3 | 2 | 0 |
| [`APOLLO-012`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 3 | 2 | 0 |
| [`APOLLO-013`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 3 | 2 | 0 |
| [`APOLLO-014`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 3 | 2 | 0 |
| [`APOLLO-015`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 3 | 2 | 0 |
| [`APOLLO-016`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 3 | 2 | 0 |
| [`APOLLO-017`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 3 | 2 | 0 |
| [`APOLLO-018`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 3 | 2 | 0 |
| [`APOLLO-019`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 3 | 2 | 0 |
| [`APOLLO-020`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 3 | 2 | 0 |
| [`APOLLO-021`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L319-L321) | 0 | 3 | 2 | 0 |
| [`APOLLO-022`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L346-L352) | 0 | 3 | 2 | 0 |
| [`APOLLO-023`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L432-L449) | 0 | 2 | 3 | 0 |
| [`APOLLO-026`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/plugin/drainHttpServer/index.ts#L27-L35) | 0 | 0 | 1 | 0 |
| [`APOLLO-030`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L1207-L1225) | 0 | 3 | 0 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 9 | 4 | 0 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 9 | 4 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 1 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 8 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 203 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 212 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 0 | 0 | 1 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 0 | 1 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 0 | 0 | 1 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react-router` 7.18.7 (rules cover 8.x).
- **No matching code.** The rules for `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/client`, `@eslint/js`, `@graphql-codegen/cli`, `@graphql-codegen/client-preset`, `@graphql-codegen/typescript`, `@graphql-codegen/typescript-resolvers`, `@graphql-typed-document-node/core`, `@mantine/charts`, `@mantine/core`, `@mantine/hooks`, `@mantine/spotlight`, `@types/node`, `@types/react`, `@types/react-dom`, `concurrently`, `eslint`, `eslint-plugin-react-hooks`, `fengari`, `globals`, `postcss`, `postcss-preset-mantine`, `postcss-simple-vars`, `prettier`, `recharts`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mbaker40/osrs-helper.git
cd osrs-helper
git checkout d13768941c3775bad2d78544fa650ad632392669
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

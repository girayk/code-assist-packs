# electerious/Ackee

The scan reported no problems. 40 of the 607 checks stayed open.

| | |
|---|---|
| Project | [electerious/Ackee](https://github.com/electerious/Ackee), "Self-hosted, Node.js based analytics tool for those who care about privacy" |
| Commit | [`bc120b9`](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 358 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 607 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 566 | The code follows the rule |
| Open | 40 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **607** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [electerious__Ackee.csv](electerious__Ackee.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 20 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 20 | It is added in a way that the source does not show completely. |
| **Total** | **40** | |

<details>
<summary>All 40 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `APOLLO-004` | [src/utils/create-apollo-server.js:56](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/utils/create-apollo-server.js#L56) | Cannot verify @apollo/server#ApolloServer hideSchemaDetailsFromClientErrors |
| 2 | `APOLLO-008` | [src/utils/create-apollo-server.js:56](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/utils/create-apollo-server.js#L56) | Cannot verify @apollo/server#ApolloServer schema, typeDefs, gateway |
| 3 | `APOLLO-009` | [src/utils/create-apollo-server.js:56](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/utils/create-apollo-server.js#L56) | Unresolved argument of @apollo/server#ApolloServer |
| 4 | `APOLLO-010` | [src/utils/create-apollo-server.js:56](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/utils/create-apollo-server.js#L56) | Unresolved argument of @apollo/server#ApolloServer |
| 5 | `APOLLO-011` | [src/utils/create-apollo-server.js:56](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/utils/create-apollo-server.js#L56) | Unresolved argument of @apollo/server#ApolloServer |
| 6 | `APOLLO-012` | [src/utils/create-apollo-server.js:56](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/utils/create-apollo-server.js#L56) | Cannot verify @apollo/server#ApolloServer dataSources |
| 7 | `APOLLO-013` | [src/utils/create-apollo-server.js:56](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/utils/create-apollo-server.js#L56) | Cannot verify @apollo/server#ApolloServer mocks, mockEntireSchema |
| 8 | `APOLLO-014` | [src/utils/create-apollo-server.js:56](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/utils/create-apollo-server.js#L56) | Cannot verify @apollo/server#ApolloServer formatResponse |
| 9 | `APOLLO-015` | [src/utils/create-apollo-server.js:56](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/utils/create-apollo-server.js#L56) | Cannot verify @apollo/server#ApolloServer debug, modules |
| 10 | `APOLLO-016` | [src/utils/create-apollo-server.js:56](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/utils/create-apollo-server.js#L56) | Cannot verify @apollo/server#ApolloServer executor |
| 11 | `APOLLO-017` | [src/utils/create-apollo-server.js:56](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/utils/create-apollo-server.js#L56) | Cannot verify @apollo/server#ApolloServer context |
| 12 | `APOLLO-018` | [src/utils/create-apollo-server.js:56](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/utils/create-apollo-server.js#L56) | Cannot verify @apollo/server#ApolloServer tracing, engine |
| 13 | `APOLLO-019` | [src/utils/create-apollo-server.js:56](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/utils/create-apollo-server.js#L56) | Cannot verify @apollo/server#ApolloServer subscriptions, uploads, playground |
| 14 | `APOLLO-020` | [src/utils/create-apollo-server.js:56](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/utils/create-apollo-server.js#L56) | Cannot verify @apollo/server#ApolloServer status400ForVariableCoercionErrors, legacyExperimentalExecuteIncrementally |
| 15 | `APOLLO-021` | [src/utils/create-apollo-server.js:56](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/utils/create-apollo-server.js#L56) | Cannot verify @apollo/server#ApolloServer includeStacktraceInErrorResponses |
| 16 | `APOLLO-022` | [src/utils/create-apollo-server.js:56](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/utils/create-apollo-server.js#L56) | Cannot verify @apollo/server#ApolloServer csrfPrevention.requestHeaders |
| 17 | `APOLLO-023` | [src/utils/create-apollo-server.js:56](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/utils/create-apollo-server.js#L56) | Cannot verify @apollo/server#ApolloServer plugins |
| 18 | `APOLLO-026` | [src/server.js:77](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/server.js#L77) | Cannot verify @apollo/server/plugin/drainHttpServer#ApolloServerPluginDrainHttpServer httpServer |
| 19 | `EXPRESS-005` | [src/server.js:128](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/server.js#L128) | Unresolved condition argument of express#default |
| 20 | `EXPRESS-022` | [src/server.js:120](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/server.js#L120) | A condition decides whether express#default runs |
| 21 | `REACT-001` | [src/ui/scripts/components/cards/card-facts.js:38](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/ui/scripts/components/cards/card-facts.js#L38) | A condition decides whether react#createElement runs |
| 22 | `REACT-001` | [src/ui/scripts/components/context.js:48](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/ui/scripts/components/context.js#L48) | A condition decides whether react#createElement runs |
| 23 | `REACT-001` | [src/ui/scripts/components/context.js:50](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/ui/scripts/components/context.js#L50) | A condition decides whether react#createElement runs |
| 24 | `REACT-001` | [src/ui/scripts/components/context.js:94](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/ui/scripts/components/context.js#L94) | A condition decides whether react#createElement runs |
| 25 | `REACT-001` | [src/ui/scripts/components/context.js:100](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/ui/scripts/components/context.js#L100) | A condition decides whether react#createElement runs |
| 26 | `REACT-001` | [src/ui/scripts/components/context.js:110](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/ui/scripts/components/context.js#L110) | A condition decides whether react#createElement runs |
| 27 | `REACT-001` | [src/ui/scripts/components/error-boundary.js:19](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/ui/scripts/components/error-boundary.js#L19) | A condition decides whether react#createElement runs |
| 28 | `REACT-001` | [src/ui/scripts/components/header.js:120](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/ui/scripts/components/header.js#L120) | A condition decides whether react#createElement runs |
| 29 | `REACT-001` | [src/ui/scripts/components/header.js:130](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/ui/scripts/components/header.js#L130) | A condition decides whether react#createElement runs |
| 30 | `REACT-001` | [src/ui/scripts/components/input.js:46](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/ui/scripts/components/input.js#L46) | A condition decides whether react#createElement runs |
| 31 | `REACT-001` | [src/ui/scripts/components/link-item.js:19](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/ui/scripts/components/link-item.js#L19) | A condition decides whether react#createElement runs |
| 32 | `REACT-001` | [src/ui/scripts/components/main.js:16](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/ui/scripts/components/main.js#L16) | A condition decides whether react#createElement runs |
| 33 | `REACT-001` | [src/ui/scripts/components/main.js:22](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/ui/scripts/components/main.js#L22) | A condition decides whether react#createElement runs |
| 34 | `REACT-001` | [src/ui/scripts/components/overlays/overlay-login.js:63](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/ui/scripts/components/overlays/overlay-login.js#L63) | A condition decides whether react#createElement runs |
| 35 | `REACT-001` | [src/ui/scripts/components/presentations/presentation-icon-list.js:17](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/ui/scripts/components/presentations/presentation-icon-list.js#L17) | A condition decides whether react#createElement runs |
| 36 | `REACT-001` | [src/ui/scripts/components/presentations/presentation-icon-list.js:91](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/ui/scripts/components/presentations/presentation-icon-list.js#L91) | A condition decides whether react#createElement runs |
| 37 | `REACT-001` | [src/ui/scripts/components/renderers/renderer-list.js:31](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/ui/scripts/components/renderers/renderer-list.js#L31) | A condition decides whether react#createElement runs |
| 38 | `REACT-001` | [src/ui/scripts/components/status.js:11](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/ui/scripts/components/status.js#L11) | A condition decides whether react#createElement runs |
| 39 | `REACT-001` | [src/ui/scripts/components/textarea.js:24](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/ui/scripts/components/textarea.js#L24) | A condition decides whether react#createElement runs |
| 40 | `REACT-018` | [src/ui/scripts/hooks/use-hotkey.js:40](https://github.com/electerious/Ackee/blob/bc120b9607bbf1e39b01eda11754b52ed467f504/src/ui/scripts/hooks/use-hotkey.js#L40) | Unresolved argument of react#useCallback |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 412 | 20 | 0 |
| `mongoose` | 9.13.6 | 0 | 115 | 0 | 0 |
| `@apollo/server` | 6.0.1 | 0 | 3 | 18 | 0 |
| `express` | 5.3.0 | 0 | 12 | 2 | 1 |
| `helmet` | 9.0.0 | 0 | 15 | 0 | 0 |
| `graphql` | 17.1.0 | 0 | 6 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 3 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **566** | **40** | **1** |

<details>
<summary>Results by rule (62 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 1 | 0 | 0 |
| [`APOLLO-004`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L227-L236) | 0 | 0 | 1 | 0 |
| [`APOLLO-008`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L728-L742) | 0 | 0 | 1 | 0 |
| [`APOLLO-009`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 0 | 1 | 0 |
| [`APOLLO-010`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 0 | 1 | 0 |
| [`APOLLO-011`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L706-L726) | 0 | 0 | 1 | 0 |
| [`APOLLO-012`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 1 | 0 |
| [`APOLLO-013`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 1 | 0 |
| [`APOLLO-014`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 1 | 0 |
| [`APOLLO-015`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 1 | 0 |
| [`APOLLO-016`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 1 | 0 |
| [`APOLLO-017`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 1 | 0 |
| [`APOLLO-018`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 1 | 0 |
| [`APOLLO-019`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 1 | 0 |
| [`APOLLO-020`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 1 | 0 |
| [`APOLLO-021`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L319-L321) | 0 | 0 | 1 | 0 |
| [`APOLLO-022`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L346-L352) | 0 | 0 | 1 | 0 |
| [`APOLLO-023`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L432-L449) | 0 | 0 | 1 | 0 |
| [`APOLLO-026`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/plugin/drainHttpServer/index.ts#L27-L35) | 0 | 0 | 1 | 0 |
| [`APOLLO-027`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L382-L400) | 0 | 2 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 3 | 1 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 7 | 1 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 1 | 0 | 0 |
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
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-006`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2135-L2139) | 0 | 9 | 0 | 0 |
| [`MONGOOSE-007`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330) | 0 | 40 | 0 | 0 |
| [`MONGOOSE-008`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4981-L4983) | 0 | 50 | 0 | 0 |
| [`MONGOOSE-009`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L95-L114) | 0 | 6 | 0 | 0 |
| [`MONGOOSE-011`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L3605-L3612) | 0 | 7 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 352 | 19 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 2 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 10 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 40 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `date-fns` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 38 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/client`, `@as-integrations/express5`, `@electerious/eslint-config`, `@electerious/prettier-config`, `@graphql-tools/merge`, `ackee-tracker`, `ava`, `classnames`, `date-fns-tz`, `debounce-promise`, `eslint`, `globals`, `graphql-scalars`, `graphql-tag`, `history`, `human-number`, `is-url`, `is-valid-domain`, `mocked-env`, `mongodb-memory-server`, `node-schedule`, `nodemon`, `normalize-url`, `prettier`, `prop-types`, `react-apollo-network-status`, `react-fast-compare`, `react-use`, `request-ip`, `rosid-handler-css`, `rosid-handler-js-next`, `s-ago`, `sanitize-filename`, `shortid`, `signale`, `test-listen`, `url-pattern`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/electerious/Ackee.git
cd Ackee
git checkout bc120b9607bbf1e39b01eda11754b52ed467f504
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# Rules for @apollo/server

This page shows the evidence for each of the 30 rules for `@apollo/server`. The rules were reviewed for release 6.0.1. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 2 |
| Catches known mistakes, decides in real code | 23 |
| Catches known mistakes, no decision in real code | 5 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`APOLLO-001`](#apollo-001) | Warning | Catches known mistakes, decides in real code | 10 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`APOLLO-002`](#apollo-002) | Error | Confirmed in real code | 0 | 0 | 0 | 0 | 0 | 15 of 15 |
| [`APOLLO-003`](#apollo-003) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 21 of 21 |
| [`APOLLO-004`](#apollo-004) | Error | Catches known mistakes, decides in real code | 45 | 5 | 0 | 0 | 0 | 9 of 9 |
| [`APOLLO-005`](#apollo-005) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`APOLLO-006`](#apollo-006) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 24 of 24 |
| [`APOLLO-007`](#apollo-007) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`APOLLO-008`](#apollo-008) | Error | Catches known mistakes, decides in real code | 34 | 16 | 0 | 0 | 0 | 15 of 15 |
| [`APOLLO-009`](#apollo-009) | Warning | Catches known mistakes, decides in real code | 45 | 5 | 0 | 0 | 0 | 3 of 3 |
| [`APOLLO-010`](#apollo-010) | Warning | Catches known mistakes, decides in real code | 45 | 5 | 0 | 0 | 0 | 3 of 3 |
| [`APOLLO-011`](#apollo-011) | Warning | Catches known mistakes, decides in real code | 45 | 5 | 0 | 0 | 0 | 3 of 3 |
| [`APOLLO-012`](#apollo-012) | Warning | Catches known mistakes, decides in real code | 45 | 5 | 0 | 0 | 0 | 3 of 3 |
| [`APOLLO-013`](#apollo-013) | Warning | Catches known mistakes, decides in real code | 45 | 5 | 0 | 0 | 0 | 6 of 6 |
| [`APOLLO-014`](#apollo-014) | Warning | Catches known mistakes, decides in real code | 45 | 5 | 0 | 0 | 0 | 3 of 3 |
| [`APOLLO-015`](#apollo-015) | Warning | Catches known mistakes, decides in real code | 45 | 5 | 0 | 0 | 0 | 6 of 6 |
| [`APOLLO-016`](#apollo-016) | Warning | Catches known mistakes, decides in real code | 45 | 5 | 0 | 0 | 0 | 3 of 3 |
| [`APOLLO-017`](#apollo-017) | Warning | Catches known mistakes, decides in real code | 45 | 5 | 0 | 0 | 0 | 3 of 3 |
| [`APOLLO-018`](#apollo-018) | Warning | Catches known mistakes, decides in real code | 45 | 5 | 0 | 0 | 0 | 6 of 6 |
| [`APOLLO-019`](#apollo-019) | Warning | Catches known mistakes, decides in real code | 45 | 5 | 0 | 0 | 0 | 9 of 9 |
| [`APOLLO-020`](#apollo-020) | Warning | Catches known mistakes, decides in real code | 45 | 5 | 0 | 0 | 0 | 6 of 6 |
| [`APOLLO-021`](#apollo-021) | Warning | Catches known mistakes, decides in real code | 45 | 5 | 0 | 0 | 0 | 3 of 3 |
| [`APOLLO-022`](#apollo-022) | Warning | Catches known mistakes, decides in real code | 45 | 5 | 0 | 0 | 0 | 3 of 3 |
| [`APOLLO-023`](#apollo-023) | Warning | Catches known mistakes, decides in real code | 41 | 9 | 0 | 0 | 0 | 3 of 3 |
| [`APOLLO-024`](#apollo-024) | Warning | Catches known mistakes, decides in real code | 6 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`APOLLO-025`](#apollo-025) | Warning | Catches known mistakes, decides in real code | 6 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`APOLLO-026`](#apollo-026) | Error | Catches known mistakes, no decision in real code | 0 | 8 | 0 | 0 | 0 | 9 of 9 |
| [`APOLLO-027`](#apollo-027) | Warning | Catches known mistakes, decides in real code | 26 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`APOLLO-028`](#apollo-028) | Warning | Catches known mistakes, decides in real code | 12 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`APOLLO-029`](#apollo-029) | Warning | Confirmed in real code | 5 | 0 | 1 | 0 | 0 | 3 of 3 |
| [`APOLLO-030`](#apollo-030) | Warning | Catches known mistakes, decides in real code | 1 | 0 | 0 | 0 | 0 | 3 of 3 |

## APOLLO-001

@apollo/server 6.0.1 declares engines.node >=22.18; the consumer package.json engines.node range must allow a Node.js version this release supports. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 10 checks passed and 0 stayed open. The rule reached a decision in 10 repositories.
- **Known mistakes:** 3 of 3 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 1 of 1, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 1 of 1).

## APOLLO-002

@apollo/server 6 no longer publishes an Express entry point: the exports map has no ./express, ./express4 or ./express5 subpath. These imports resolve to nothing and fail at load time. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L9-L65))

- **Verdict:** Confirmed in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **New projects:** 1 decision, 1 finding: 1 right.
- **Known mistakes:** 15 of 15 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 5 of 5, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 5 of 5, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 5 of 5).

## APOLLO-003

@apollo/server 6 is a single package: the v2/v3 `apollo-server*` packages are not among its exports or its dependencies, so importing them in a v6 project pulls in a separately installed legacy package (built for graphql v16) or resolves to nothing. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L9-L65))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 21 of 21 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 7 of 7, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 7 of 7, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 7 of 7).

## APOLLO-004

new ApolloServer() throws when hideSchemaDetailsFromClientErrors is present in the config object: "The `hideSchemaDetailsFromClientErrors` option was removed in Apollo Server 6. Use `validationOptions: { hideSuggestions: true }` instead." ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L227-L236))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 45 checks passed and 5 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 3 of 3, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 3 of 3).

## APOLLO-005

@apollo/server 6 exports no ApolloError class (the errors entry point exports only ApolloServerErrorCode, ApolloServerValidationErrorCode and unwrapResolverError), so `new ApolloError(...)` throws TypeError at runtime. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/errors/index.ts#L1-L34))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 3 of 3, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 3 of 3).

## APOLLO-006

@apollo/server 6 exports none of the Apollo Server 3 error classes; constructing one from this package yields undefined and throws TypeError. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/errors/index.ts#L1-L34))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 24 of 24 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 8 of 8, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 8 of 8, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 8 of 8).

## APOLLO-007

@apollo/server's root entry point exports only ApolloServer, HeaderMap and types; startStandaloneServer lives in the '@apollo/server/standalone' subpath, so calling it after importing it from the root throws TypeError. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/index.ts#L1-L4))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 2 of 2, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 2 of 2).

## APOLLO-008

new ApolloServer() needs one schema source: `schema`, `typeDefs` (+ optional `resolvers`), or `gateway`. Without one the constructor throws "Query root type must be provided." (or "... defined in resolvers, but not in schema"). ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L728-L742))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 34 checks passed and 16 stayed open. The rule reached a decision in 7 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 15 of 15 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 5 of 5, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 5 of 5, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 5 of 5).

## APOLLO-009

`schema` and `gateway` are alternative schema sources: when both are truthy the constructor silently takes the gateway branch and ignores the schema you passed. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 45 checks passed and 5 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 1 of 1, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 1 of 1).

## APOLLO-010

`typeDefs` and `gateway` are alternative schema sources: with a truthy `gateway` the constructor takes the gateway branch, so the SDL and resolvers you passed are never used. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 45 checks passed and 5 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 1 of 1, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 1 of 1).

## APOLLO-011

`schema` and `typeDefs` are alternative schema sources: constructSchema() returns config.schema and never runs makeExecutableSchema, so any `typeDefs`/`resolvers` passed alongside are ignored. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L706-L726))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 45 checks passed and 5 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 1 of 1, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 1 of 1).

## APOLLO-012

`dataSources` is not an Apollo Server 6 constructor option: the option list has no such field, so the value is silently ignored and your context never gets a dataSources property. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 45 checks passed and 5 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 1 of 1, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 1 of 1).

## APOLLO-013

`mocks` and `mockEntireSchema` are not Apollo Server 6 constructor options; passing them is silently ignored and resolvers run for real. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 45 checks passed and 5 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 2 of 2, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 2 of 2).

## APOLLO-014

`formatResponse` is not an Apollo Server 6 constructor option: the hook was removed and the value is silently ignored, so responses are sent unmodified. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 45 checks passed and 5 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 1 of 1, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 1 of 1).

## APOLLO-015

`debug` and `modules` are not Apollo Server 6 constructor options; they are silently ignored. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 45 checks passed and 5 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 2 of 2, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 2 of 2).

## APOLLO-016

`executor` is not an Apollo Server 6 constructor option; a custom executor is supplied through `gateway` (GatewayInterface) or by passing a prebuilt `schema`. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 45 checks passed and 5 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 1 of 1, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 1 of 1).

## APOLLO-017

`context` is not an Apollo Server 6 constructor option: the constructor list has no such field, so the function is silently ignored and your resolvers receive an empty context. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 45 checks passed and 5 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 1 of 1, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 1 of 1).

## APOLLO-018

`tracing` and `engine` are not Apollo Server 6 constructor options; traffic reporting is handled by the usage reporting plugin and `apollo: { key, graphRef }`. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 45 checks passed and 5 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 2 of 2, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 2 of 2).

## APOLLO-019

`subscriptions`, `uploads` and `playground` are not Apollo Server 6 constructor options; all three are silently ignored, so no subscription server, upload handling or Playground is installed. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 45 checks passed and 5 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 3 of 3, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 3 of 3).

## APOLLO-020

`status400ForVariableCoercionErrors` and `legacyExperimentalExecuteIncrementally` were removed in Apollo Server 6: variable coercion errors always return 400 and the pre-release @defer/@stream wire format is gone. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 45 checks passed and 5 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 2 of 2, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 2 of 2).

## APOLLO-021

includeStacktraceInErrorResponses is read as a boolean (default: true outside production/test). A non-boolean such as the string "false" is truthy, so stack traces are returned to clients. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L319-L321))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 45 checks passed and 5 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 1 of 1, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 1 of 1).

## APOLLO-022

csrfPrevention.requestHeaders replaces the default header list and is used as an array (csrfPreventionRequestHeaders.some(...)). With another value every request without a content type that forces a preflight, such as a GET, fails with a TypeError; JSON POST requests still work. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L346-L352))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 45 checks passed and 5 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 1 of 1, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 1 of 1).

## APOLLO-023

Every element of `plugins` must be an ApolloServerPlugin object. A string, number, null or undefined makes start() throw a TypeError; an array or a function installs nothing and is silently ignored. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L432-L449))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 41 checks passed and 9 stayed open. The rule reached a decision in 10 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 1 of 1, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 1 of 1).

## APOLLO-024

startStandaloneServer uses options.context as a ContextFunction and calls context({ req, res }) per request; a plain object is not callable and fails on the first request. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/standalone/index.ts#L146-L150))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 6 checks passed and 0 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 3 of 3 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 1 of 1, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 1 of 1).

## APOLLO-025

StartStandaloneServerOptions only reads `context` and `listen`; any other key (cors, stopGracePeriodMillis, introspection, ...) is silently ignored by startStandaloneServer. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/standalone/index.ts#L51-L66))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 6 checks passed and 0 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 3 of 3 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 1 of 1, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 1 of 1).

## APOLLO-026

ApolloServerPluginDrainHttpServer needs options.httpServer: it subscribes to that server at once, so a call without it throws "Cannot read properties of undefined (reading 'on')". ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/plugin/drainHttpServer/index.ts#L27-L35))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 8 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 3 of 3, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 3 of 3).

## APOLLO-027

ApolloServer.start() is async: it loads the schema and runs every plugin's serverWillStart. Without await, integrations that call assertStarted throw "You must `await server.start()` before calling ...". ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L382-L400))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 26 checks passed and 0 stayed open. The rule reached a decision in 11 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 1 of 1, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 1 of 1).

## APOLLO-028

ApolloServer.stop() is async: it drains HTTP servers and awaits serverWillStop hooks, and it throws if start() never completed. An un-awaited stop() lets the process exit before draining and turns those failures into unhandled rejections. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L764-L772))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 12 checks passed and 0 stayed open. The rule reached a decision in 6 repositories.
- **Known mistakes:** 3 of 3 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 1 of 1, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 1 of 1).

## APOLLO-029

startStandaloneServer() is async and resolves with { url } only after the HTTP server listens; the returned url is the only way to learn the bound address (especially with listen: { port: 0 }). ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/standalone/index.ts#L178-L187))

- **Verdict:** Confirmed in real code.
- **Real code:** 5 checks passed and 0 stayed open. The rule reached a decision in 3 repositories.
- **Findings:** 1 right.
- **Known mistakes:** 3 of 3 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 1 of 1, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 1 of 1).

## APOLLO-030

ApolloServer.executeOperation() is async and resolves with the GraphQL response; an un-awaited call discards the result and any error it rejects with. ([source](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L1207-L1225))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 0 stayed open. The rule reached a decision in 1 repository.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 6.0.0: 1 of 1, [syzygyhack/open-foundry](https://github.com/syzygyhack/open-foundry/tree/9601c23aec86858fceba87ca069fc16a173f3974) with release 6.0.0: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 6.0.1: 1 of 1).

Every finding with its verdict is listed in [apollo-server.csv](apollo-server.csv).

[All rules](../rules.md)

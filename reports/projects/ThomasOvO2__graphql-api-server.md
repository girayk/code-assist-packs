# ThomasOvO2/graphql-api-server

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [ThomasOvO2/graphql-api-server](https://github.com/ThomasOvO2/graphql-api-server) |
| Commit | [`f6c3f51`](https://github.com/ThomasOvO2/graphql-api-server/tree/f6c3f51e75e5be47103bda96f14511c8be51b2d5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 8 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 29 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 23 | The code follows the rule |
| Open | 5 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **29** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ThomasOvO2__graphql-api-server.csv](ThomasOvO2__graphql-api-server.csv).

## Findings

### 1. Warning: `GRAPHQL-027`, 1 place

| | |
|---|---|
| Rule | `GRAPHQL-027` ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/type/definition.ts#L2315-L2332)) |
| Severity | Warning |
| Library | `graphql` 17.1.0 |
| Review | Confirmed by reading the code |

**Problem.** The GraphQLScalarType config hooks `serialize`, `parseValue` and `parseLiteral` are deprecated in graphql 17 (removed in v18) in favour of the coercion-model names.

**Fix.** Configure `coerceOutputValue`, `coerceInputValue` and `coerceInputLiteral` (plus `valueToLiteral`) on the scalar config instead.

<details>
<summary>The place</summary>

- [src/resolvers.ts:28](https://github.com/ThomasOvO2/graphql-api-server/blob/f6c3f51e75e5be47103bda96f14511c8be51b2d5/src/resolvers.ts#L28)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **5** | |

<details>
<summary>All 5 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `APOLLO-008` | [src/server.ts:16](https://github.com/ThomasOvO2/graphql-api-server/blob/f6c3f51e75e5be47103bda96f14511c8be51b2d5/src/server.ts#L16) | Cannot verify @apollo/server#ApolloServer schema, typeDefs, gateway |
| 2 | `GRAPHQL-014` | [src/resolvers.ts:7](https://github.com/ThomasOvO2/graphql-api-server/blob/f6c3f51e75e5be47103bda96f14511c8be51b2d5/src/resolvers.ts#L7) | A condition decides whether graphql#GraphQLError runs |
| 3 | `GRAPHQL-014` | [src/server.ts:41](https://github.com/ThomasOvO2/graphql-api-server/blob/f6c3f51e75e5be47103bda96f14511c8be51b2d5/src/server.ts#L41) | A condition decides whether graphql#GraphQLError runs |
| 4 | `GRAPHQL-015` | [src/resolvers.ts:7](https://github.com/ThomasOvO2/graphql-api-server/blob/f6c3f51e75e5be47103bda96f14511c8be51b2d5/src/resolvers.ts#L7) | A condition decides whether graphql#GraphQLError runs |
| 5 | `GRAPHQL-015` | [src/server.ts:41](https://github.com/ThomasOvO2/graphql-api-server/blob/f6c3f51e75e5be47103bda96f14511c8be51b2d5/src/server.ts#L41) | A condition decides whether graphql#GraphQLError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@apollo/server` | 6.0.0 | 0 | 20 | 1 | 0 |
| `graphql` | 17.1.0 | 1 | 3 | 4 | 0 |
| **Total** | | **1** | **23** | **5** | **0** |

<details>
<summary>Results by rule (25 rules)</summary>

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
| [`APOLLO-023`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L432-L449) | 0 | 1 | 0 | 0 |
| [`APOLLO-024`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/standalone/index.ts#L146-L150) | 0 | 1 | 0 | 0 |
| [`APOLLO-025`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/standalone/index.ts#L51-L66) | 0 | 1 | 0 | 0 |
| [`APOLLO-029`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/standalone/index.ts#L178-L187) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 1 | 2 | 0 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 1 | 2 | 0 |
| [`GRAPHQL-027`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/type/definition.ts#L2315-L2332) | 1 | 0 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 5 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@graphile/depth-limit`, `@types/node`, `graphql-type-json`, `prettier`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ThomasOvO2/graphql-api-server.git
cd graphql-api-server
git checkout f6c3f51e75e5be47103bda96f14511c8be51b2d5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# apollographql/docs-examples

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [apollographql/docs-examples](https://github.com/apollographql/docs-examples) |
| Commit | [`f0f5997`](https://github.com/apollographql/docs-examples/tree/f0f599706ebea98661479f44ec0d4f8cdff3d8a3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 114 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 514 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 126 | The code follows the rule |
| Open | 10 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 377 | The rule does not concern this place or the installed version |
| **Total** | **514** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [apollographql__docs-examples.csv](apollographql__docs-examples.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TLUE-008`, 1 place

| | |
|---|---|
| Rule | `TLUE-008` ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98)) |
| Severity | Warning |
| Library | `@testing-library/user-event` 14.4.3 |
| Review | Confirmed by reading the code |

**Problem.** Direct user-event APIs return a Promise, so an unawaited statement drops the interaction result and any rejection.

**Fix.** Await or return the call, or chain .then/.catch that handles a rejection. void or an assignment that is never awaited leaves the rejection unhandled.

<details>
<summary>The place</summary>

- [apollo-client/v3/testing-react-components/src/delete-dog.test.tsx:35](https://github.com/apollographql/docs-examples/blob/f0f599706ebea98661479f44ec0d4f8cdff3d8a3/apollo-client/v3/testing-react-components/src/delete-dog.test.tsx#L35)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **10** | |

<details>
<summary>All 10 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `APOLLO-008` | [apollo-server/v6/custom-directives/upper-case-directive/src/index.ts:63](https://github.com/apollographql/docs-examples/blob/f0f599706ebea98661479f44ec0d4f8cdff3d8a3/apollo-server/v6/custom-directives/upper-case-directive/src/index.ts#L63) | Cannot verify @apollo/server#ApolloServer schema, typeDefs, gateway |
| 2 | `APOLLO-008` | [apollo-server/v6/generated-types/src/index.ts:19](https://github.com/apollographql/docs-examples/blob/f0f599706ebea98661479f44ec0d4f8cdff3d8a3/apollo-server/v6/generated-types/src/index.ts#L19) | Cannot verify @apollo/server#ApolloServer schema, typeDefs, gateway |
| 3 | `APOLLO-008` | [apollo-server/v6/mern-stack/server/src/server.ts:30](https://github.com/apollographql/docs-examples/blob/f0f599706ebea98661479f44ec0d4f8cdff3d8a3/apollo-server/v6/mern-stack/server/src/server.ts#L30) | Cannot verify @apollo/server#ApolloServer schema, typeDefs, gateway |
| 4 | `APOLLO-008` | [apollo-server/v6/subscriptions-graphql-ws/src/index.ts:60](https://github.com/apollographql/docs-examples/blob/f0f599706ebea98661479f44ec0d4f8cdff3d8a3/apollo-server/v6/subscriptions-graphql-ws/src/index.ts#L60) | Cannot verify @apollo/server#ApolloServer schema, typeDefs, gateway |
| 5 | `APOLLO-023` | [apollo-server/v6/subscriptions-graphql-ws/src/index.ts:60](https://github.com/apollographql/docs-examples/blob/f0f599706ebea98661479f44ec0d4f8cdff3d8a3/apollo-server/v6/subscriptions-graphql-ws/src/index.ts#L60) | Cannot verify @apollo/server#ApolloServer plugins |
| 6 | `APOLLO-026` | [apollo-server/v6/subscriptions-graphql-ws/src/index.ts:64](https://github.com/apollographql/docs-examples/blob/f0f599706ebea98661479f44ec0d4f8cdff3d8a3/apollo-server/v6/subscriptions-graphql-ws/src/index.ts#L64) | Cannot verify @apollo/server/plugin/drainHttpServer#ApolloServerPluginDrainHttpServer httpServer |
| 7 | `EXPRESS-005` | [apollo-server/v5/mern-stack/server/src/server.ts:37](https://github.com/apollographql/docs-examples/blob/f0f599706ebea98661479f44ec0d4f8cdff3d8a3/apollo-server/v5/mern-stack/server/src/server.ts#L37) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [apollo-server/v5/subscriptions-graphql-ws/src/index.ts:81](https://github.com/apollographql/docs-examples/blob/f0f599706ebea98661479f44ec0d4f8cdff3d8a3/apollo-server/v5/subscriptions-graphql-ws/src/index.ts#L81) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [apollo-server/v6/mern-stack/server/src/server.ts:37](https://github.com/apollographql/docs-examples/blob/f0f599706ebea98661479f44ec0d4f8cdff3d8a3/apollo-server/v6/mern-stack/server/src/server.ts#L37) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-005` | [apollo-server/v6/subscriptions-graphql-ws/src/index.ts:80](https://github.com/apollographql/docs-examples/blob/f0f599706ebea98661479f44ec0d4f8cdff3d8a3/apollo-server/v6/subscriptions-graphql-ws/src/index.ts#L80) | Unresolved condition argument of express#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@apollo/server` | 4.7.5, 4.8.1, 5.0.0, 6.0.0 | 0 | 111 | 6 | 256 |
| `@testing-library/react` | 13.4.0, 14.0.0, 15.0.4 | 0 | 0 | 0 | 43 |
| `@vitejs/plugin-react` | 4.2.1, 4.3.1 | 0 | 0 | 0 | 24 |
| `express` | 4.17.2, 4.18.2, 5.1.0, 5.3.0 | 0 | 4 | 4 | 11 |
| `cors` | 2.8.5, 2.8.6 | 0 | 0 | 0 | 18 |
| `supertest` | 6.2.2, 6.3.3, 7.1.3, 7.3.2 | 0 | 8 | 0 | 8 |
| `react-dom` | 18.2.0 | 0 | 0 | 0 | 8 |
| `graphql` | 15.5.1, 15.8.0, 16.11.0, 16.6.0 and 3 more | 0 | 0 | 0 | 6 |
| `react` | 18.2.0 | 0 | 0 | 0 | 3 |
| `@testing-library/user-event` | 13.5.0, 14.4.3, 14.5.2 | 1 | 1 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 2 | 0 | 0 |
| `vite` | 5.2.10, 5.3.4, 5.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **126** | **10** | **377** |

<details>
<summary>Results by rule (52 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-002`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L9-L65) | 0 | 0 | 0 | 2 |
| [`APOLLO-004`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L227-L236) | 0 | 6 | 0 | 13 |
| [`APOLLO-008`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L728-L742) | 0 | 2 | 4 | 13 |
| [`APOLLO-009`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 6 | 0 | 13 |
| [`APOLLO-010`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 6 | 0 | 13 |
| [`APOLLO-011`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L706-L726) | 0 | 6 | 0 | 13 |
| [`APOLLO-012`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 6 | 0 | 13 |
| [`APOLLO-013`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 6 | 0 | 13 |
| [`APOLLO-014`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 6 | 0 | 13 |
| [`APOLLO-015`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 6 | 0 | 13 |
| [`APOLLO-016`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 6 | 0 | 13 |
| [`APOLLO-017`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 6 | 0 | 13 |
| [`APOLLO-018`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 6 | 0 | 13 |
| [`APOLLO-019`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 6 | 0 | 13 |
| [`APOLLO-020`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 6 | 0 | 13 |
| [`APOLLO-021`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L319-L321) | 0 | 6 | 0 | 13 |
| [`APOLLO-022`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L346-L352) | 0 | 6 | 0 | 13 |
| [`APOLLO-023`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L432-L449) | 0 | 5 | 1 | 13 |
| [`APOLLO-024`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/standalone/index.ts#L146-L150) | 0 | 4 | 0 | 9 |
| [`APOLLO-025`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/standalone/index.ts#L51-L66) | 0 | 4 | 0 | 9 |
| [`APOLLO-026`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/plugin/drainHttpServer/index.ts#L27-L35) | 0 | 0 | 1 | 2 |
| [`APOLLO-027`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L382-L400) | 0 | 2 | 0 | 4 |
| [`APOLLO-029`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/standalone/index.ts#L178-L187) | 0 | 4 | 0 | 9 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 9 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 9 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 4 | 4 | 4 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 7 |
| [`GRAPHQL-021`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/execute.ts#L725-L752) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-022`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/ExecutionArgs.ts#L23-L27) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-023`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L232-L248) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-028`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L164-L167) | 0 | 0 | 0 | 2 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 0 | 0 | 1 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 1 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 1 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 4 |
| [`REACT-DOM-004`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315) | 0 | 0 | 0 | 4 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 2 | 0 | 2 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 4 | 0 | 4 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 2 | 0 | 2 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 7 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 0 | 7 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 0 | 0 | 22 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 7 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 1 | 0 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 4 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 4 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 4 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 4 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 4 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 4 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 4.7.5, 4.8.1, 5.0.0 (rules cover 6.x), `@testing-library/react` 13.4.0, 14.0.0, 15.0.4 (rules cover 16.x), `@testing-library/user-event` 13.5.0 (rules cover 14.x), `@vitejs/plugin-react` 4.2.1, 4.3.1 (rules cover 6.x), `express` 4.17.2, 4.18.2 (rules cover 5.x), `graphql` 15.5.1, 15.8.0, 16.11.0, 16.6.0 (rules cover 17.x), `react` 18.2.0 (rules cover 19.x), `react-dom` 18.2.0 (rules cover 19.x), `supertest` 6.2.2, 6.3.3 (rules cover 7.x), `vite` 5.2.10, 5.3.4, 5.3.5 (rules cover 8.x).
- **No rule pack.** 58 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/client`, `@apollo/gateway`, `@apollo/subgraph`, `@as-integrations/express5`, `@babel/plugin-proposal-private-property-in-object`, `@graphql-codegen/cli`, `@graphql-codegen/typescript`, `@graphql-codegen/typescript-operations`, `@graphql-codegen/typescript-resolvers`, `@graphql-tools/jest-transform`, `@graphql-tools/schema`, `@graphql-tools/utils`, `@jest/globals`, `@testing-library/jest-dom`, `@types/cors`, `@types/express`, `@types/graphql`, `@types/jest`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/ws`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `apollo-server`, `apollo-server-core`, `apollo-server-express`, `bootstrap`, `concurrently`, `dotenv`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `graphql-subscriptions`, `graphql-tag`, `graphql-ws`, `jest`, `jest-environment-jsdom`, `jsdom`, `lru-cache`, `mongodb`, `msw`, `nodemon`, `prettier`, `react-error-boundary`, `react-router-dom`, `react-scripts`, `shortid`, `subscriptions-transport-ws`, `ts-jest`, `ts-jest-resolver`, `ts-node`, `typescript`, `undici`, `vite-plugin-graphql-loader`, `vite-tsconfig-paths`, `web-vitals`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/apollographql/docs-examples.git
cd docs-examples
git checkout f0f599706ebea98661479f44ec0d4f8cdff3d8a3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

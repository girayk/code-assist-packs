# nestjs/graphql

The scan reported no problems. 29 of the 526 checks stayed open.

| | |
|---|---|
| Project | [nestjs/graphql](https://github.com/nestjs/graphql), "Nest - modern, fast, powerful node.js web framework. GraphQL monorepo" |
| Commit | [`ca146bb`](https://github.com/nestjs/graphql/tree/ca146bb5661a33afcf6bf24beea538d641fd8022) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 843 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 526 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 288 | The code follows the rule |
| Open | 29 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 209 | The rule does not concern this place or the installed version |
| **Total** | **526** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nestjs__graphql.csv](nestjs__graphql.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 14 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 7 | Another function builds it. |
| The call cannot be followed | 5 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **29** | |

<details>
<summary>All 29 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [packages/apollo/tests/graphql/cats/cats.resolvers.ts:19](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/graphql/cats/cats.resolvers.ts#L19) | Unresolved registration path declaration:packages/apollo/tests/graphql/cats/cats.service.ts#CatsService |
| 2 | `NEST-FILTER-001` | [packages/apollo/tests/e2e/request-scoped-provider-exception.spec.ts:58](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/e2e/request-scoped-provider-exception.spec.ts#L58) | Unproven argument context |
| 3 | `NEST-FILTER-001` | [packages/apollo/tests/e2e/request-scoped-provider-exception.spec.ts:195](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/e2e/request-scoped-provider-exception.spec.ts#L195) | Unproven argument context |
| 4 | `NEST-FILTER-001` | [packages/apollo/tests/e2e/request-scoped-provider-exception.spec.ts:233](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/e2e/request-scoped-provider-exception.spec.ts#L233) | Unproven argument context |
| 5 | `NEST-GLOBAL-001` | [packages/apollo/tests/graphql/cats/cats.module.ts:7](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/graphql/cats/cats.module.ts#L7) | Unresolved shared token |
| 6 | `NEST-GLOBAL-002` | [packages/apollo/tests/graphql/cats/cats.module.ts:7](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/graphql/cats/cats.module.ts#L7) | Unresolved shared token |
| 7 | `NEST-GLOBAL-003` | [packages/apollo/tests/graphql/cats/cats.module.ts:7](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/graphql/cats/cats.module.ts#L7) | Unresolved shared token |
| 8 | `NEST-GUARD-001` | [packages/apollo/tests/code-first/cats/guarded-cats.resolver.ts:22](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/code-first/cats/guarded-cats.resolver.ts#L22) | Unresolved callable member canActivate |
| 9 | `NEST-GUARD-001` | [packages/apollo/tests/graphql/hello/hello.resolver.ts:19](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/graphql/hello/hello.resolver.ts#L19) | Unresolved callable member canActivate |
| 10 | `NEST-INT-001` | [packages/apollo/tests/graphql/hello/hello.resolver.ts:20](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/graphql/hello/hello.resolver.ts#L20) | Unresolved callable member intercept |
| 11 | `NEST-MOD-001` | [packages/apollo/tests/code-first-federation/app.module.ts:18](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/code-first-federation/app.module.ts#L18) | Unresolved import marker |
| 12 | `NEST-MOD-001` | [packages/apollo/tests/code-first/app.module.ts:12](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/code-first/app.module.ts#L12) | Unresolved import marker |
| 13 | `NEST-MOD-001` | [packages/apollo/tests/graphql/app.module.ts:11](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/graphql/app.module.ts#L11) | Unresolved import marker |
| 14 | `NEST-MOD-002` | [packages/apollo/tests/code-first-federation/app.module.ts:18](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/code-first-federation/app.module.ts#L18) | Unresolved import marker |
| 15 | `NEST-MOD-002` | [packages/apollo/tests/code-first/app.module.ts:12](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/code-first/app.module.ts#L12) | Unresolved import marker |
| 16 | `NEST-MOD-002` | [packages/apollo/tests/graphql/app.module.ts:11](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/graphql/app.module.ts#L11) | Unresolved import marker |
| 17 | `NEST-MOD-003` | [packages/apollo/tests/code-first-federation/app.module.ts:18](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/code-first-federation/app.module.ts#L18) | Unresolved import marker |
| 18 | `NEST-MOD-003` | [packages/apollo/tests/code-first/app.module.ts:12](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/code-first/app.module.ts#L12) | Unresolved import marker |
| 19 | `NEST-MOD-003` | [packages/apollo/tests/graphql/app.module.ts:11](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/graphql/app.module.ts#L11) | Unresolved import marker |
| 20 | `NEST-MOD-004` | [packages/apollo/tests/code-first-federation/app.module.ts:18](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/code-first-federation/app.module.ts#L18) | Unresolved collection entry |
| 21 | `NEST-MOD-004` | [packages/apollo/tests/code-first/app.module.ts:12](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/code-first/app.module.ts#L12) | Unresolved collection entry |
| 22 | `NEST-MOD-004` | [packages/apollo/tests/graphql/app.module.ts:11](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/graphql/app.module.ts#L11) | Unresolved collection entry |
| 23 | `NEST-MOD-005` | [packages/apollo/tests/code-first-federation/app.module.ts:18](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/code-first-federation/app.module.ts#L18) | Unresolved collection entry |
| 24 | `NEST-MOD-005` | [packages/apollo/tests/code-first/app.module.ts:12](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/code-first/app.module.ts#L12) | Unresolved collection entry |
| 25 | `NEST-MOD-005` | [packages/apollo/tests/graphql/app.module.ts:11](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/graphql/app.module.ts#L11) | Unresolved collection entry |
| 26 | `NEST-MOD-006` | [packages/apollo/tests/graphql/cats/cats.module.ts:7](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/graphql/cats/cats.module.ts#L7) | Unresolved collection entry |
| 27 | `NEST-PIPE-002` | [packages/apollo/tests/code-first-federation/main.ts:7](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/code-first-federation/main.ts#L7) | Unresolved callable member transform |
| 28 | `NEST-PIPE-002` | [packages/apollo/tests/code-first/main.ts:7](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/code-first/main.ts#L7) | Unresolved callable member transform |
| 29 | `NEST-PRV-001` | [packages/apollo/tests/graphql/cats/cats.module.ts:7](https://github.com/nestjs/graphql/blob/ca146bb5661a33afcf6bf24beea538d641fd8022/packages/apollo/tests/graphql/cats/cats.module.ts#L7) | Unresolved registration token |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/testing` | 12.6.3 | 0 | 195 | 0 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 93 | 29 | 2 |
| `graphql` | 16.15.0 | 0 | 0 | 0 | 104 |
| `@apollo/server` | 5.5.4 | 0 | 0 | 0 | 103 |
| `@nestjs/platform-fastify` | 12.6.3 | 0 | 0 | 0 | 0 |
| `fastify` | 5.12.9 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **288** | **29** | **209** |

<details>
<summary>Results by rule (50 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-004`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L227-L236) | 0 | 0 | 0 | 2 |
| [`APOLLO-008`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L728-L742) | 0 | 0 | 0 | 2 |
| [`APOLLO-009`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 0 | 0 | 2 |
| [`APOLLO-010`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 0 | 0 | 2 |
| [`APOLLO-011`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L706-L726) | 0 | 0 | 0 | 2 |
| [`APOLLO-012`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 2 |
| [`APOLLO-013`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 2 |
| [`APOLLO-014`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 2 |
| [`APOLLO-015`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 2 |
| [`APOLLO-016`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 2 |
| [`APOLLO-017`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 2 |
| [`APOLLO-018`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 2 |
| [`APOLLO-019`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 2 |
| [`APOLLO-020`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 2 |
| [`APOLLO-021`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L319-L321) | 0 | 0 | 0 | 2 |
| [`APOLLO-022`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L346-L352) | 0 | 0 | 0 | 2 |
| [`APOLLO-023`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L432-L449) | 0 | 0 | 0 | 2 |
| [`APOLLO-026`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/plugin/drainHttpServer/index.ts#L27-L35) | 0 | 0 | 0 | 1 |
| [`APOLLO-027`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L382-L400) | 0 | 0 | 0 | 2 |
| [`APOLLO-028`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L764-L772) | 0 | 0 | 0 | 1 |
| [`APOLLO-030`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L1207-L1225) | 0 | 0 | 0 | 65 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 0 | 0 | 8 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 0 | 0 | 8 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 0 | 0 | 3 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 0 | 0 | 3 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 0 | 0 | 3 |
| [`GRAPHQL-023`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L232-L248) | 0 | 0 | 0 | 37 |
| [`GRAPHQL-024`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/utilities/index.ts#L67-L76) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-027`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/type/definition.ts#L2315-L2332) | 0 | 0 | 0 | 8 |
| [`GRAPHQL-028`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L164-L167) | 0 | 0 | 0 | 33 |
| [`NEST-CONTEXT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/execution-context-host.ts#L38-L55) | 0 | 0 | 0 | 2 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 3 | 1 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 4 | 0 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 1 | 3 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 24 | 2 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 8 | 3 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 8 | 3 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 8 | 3 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 8 | 3 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 8 | 3 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 13 | 1 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 1 | 0 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 2 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 1 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 195 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.4 (rules cover 6.x), `graphql` 16.15.0 (rules cover 17.x).
- **No matching code.** The rules for `@nestjs/platform-fastify`, `fastify`, `rxjs`, `supertest`, `vite`, `vitest` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/graphql`, `@nestjs/testing`, `graphql`, so their rules did not run.
- **No rule pack.** 49 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/gateway`, `@apollo/server-plugin-response-cache`, `@apollo/subgraph`, `@as-integrations/express5`, `@as-integrations/fastify`, `@commitlint/cli`, `@commitlint/config-angular`, `@graphql-tools/merge`, `@graphql-tools/schema`, `@graphql-tools/utils`, `@mercuriusjs/federation`, `@mercuriusjs/gateway`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@nestjs/platform-node`, `@types/node`, `@types/node-fetch`, `@types/normalize-path`, `@types/supertest`, `@types/ws`, `apollo-cache-inmemory`, `apollo-client`, `chokidar`, `class-transformer`, `class-validator`, `es-toolkit`, `graphql-subscriptions`, `graphql-tag`, `graphql-ws`, `husky`, `iterall`, `lerna`, `lerna-changelog`, `lint-staged`, `mercurius`, `mercurius-integration-testing`, `normalize-path`, `oxlint`, `prettier`, `prettierv2`, `reflect-metadata`, `release-it`, `rimraf`, `tinyglobby`, `ts-morph`, `tslib`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nestjs/graphql.git
cd graphql
git checkout ca146bb5661a33afcf6bf24beea538d641fd8022
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

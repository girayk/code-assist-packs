# Manuel-Antunes/apigw-ws-nest

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [Manuel-Antunes/apigw-ws-nest](https://github.com/Manuel-Antunes/apigw-ws-nest), "NestJS custom WebSocketAdapter over AWS API Gateway WebSocket + DynamoDB, with a Lambda handler and a local emulator" |
| Commit | [`46f0eb9`](https://github.com/Manuel-Antunes/apigw-ws-nest/tree/46f0eb92663df75836940d6a08bb7a3cad4322ae) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 65 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 140 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 103 | The code follows the rule |
| Open | 10 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 26 | The rule does not concern this place or the installed version |
| **Total** | **140** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Manuel-Antunes__apigw-ws-nest.csv](Manuel-Antunes__apigw-ws-nest.csv).

## Findings

### 1. Warning: `RXJS-011`, 1 place

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The place</summary>

- [src/ws-adapter.ts:33](https://github.com/Manuel-Antunes/apigw-ws-nest/blob/46f0eb92663df75836940d6a08bb7a3cad4322ae/src/ws-adapter.ts#L33)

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
| 1 | `NEST-GQL-005` | [src/example/src/app.module.ts:25](https://github.com/Manuel-Antunes/apigw-ws-nest/blob/46f0eb92663df75836940d6a08bb7a3cad4322ae/src/example/src/app.module.ts#L25) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 2 | `NEST-GQL-005` | [test/integration/graphql.test.ts:59](https://github.com/Manuel-Antunes/apigw-ws-nest/blob/46f0eb92663df75836940d6a08bb7a3cad4322ae/test/integration/graphql.test.ts#L59) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 3 | `NEST-WS-003` | [test/integration/adapter.test.ts:266](https://github.com/Manuel-Antunes/apigw-ws-nest/blob/46f0eb92663df75836940d6a08bb7a3cad4322ae/test/integration/adapter.test.ts#L266) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 4 | `NEST-WS-003` | [test/integration/adapter.test.ts:285](https://github.com/Manuel-Antunes/apigw-ws-nest/blob/46f0eb92663df75836940d6a08bb7a3cad4322ae/test/integration/adapter.test.ts#L285) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 5 | `NEST-WS-004` | [test/integration/adapter.test.ts:263](https://github.com/Manuel-Antunes/apigw-ws-nest/blob/46f0eb92663df75836940d6a08bb7a3cad4322ae/test/integration/adapter.test.ts#L263) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 6 | `NEST-WS-004` | [test/integration/adapter.test.ts:283](https://github.com/Manuel-Antunes/apigw-ws-nest/blob/46f0eb92663df75836940d6a08bb7a3cad4322ae/test/integration/adapter.test.ts#L283) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 7 | `NEST-WS-005` | [test/integration/adapter.test.ts:263](https://github.com/Manuel-Antunes/apigw-ws-nest/blob/46f0eb92663df75836940d6a08bb7a3cad4322ae/test/integration/adapter.test.ts#L263) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 8 | `NEST-WS-005` | [test/integration/adapter.test.ts:283](https://github.com/Manuel-Antunes/apigw-ws-nest/blob/46f0eb92663df75836940d6a08bb7a3cad4322ae/test/integration/adapter.test.ts#L283) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 9 | `NEST-WS-006` | [test/integration/adapter.test.ts:266](https://github.com/Manuel-Antunes/apigw-ws-nest/blob/46f0eb92663df75836940d6a08bb7a3cad4322ae/test/integration/adapter.test.ts#L266) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 10 | `NEST-WS-006` | [test/integration/adapter.test.ts:285](https://github.com/Manuel-Antunes/apigw-ws-nest/blob/46f0eb92663df75836940d6a08bb7a3cad4322ae/test/integration/adapter.test.ts#L285) | Unresolved argument of @nestjs/websockets#SubscribeMessage |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.0.3 | 0 | 62 | 0 | 0 |
| `@nestjs/websockets` | 12.1.2 | 0 | 36 | 8 | 0 |
| `graphql` | 16.14.2 | 0 | 0 | 0 | 25 |
| `@nestjs/core` | 12.1.2 | 0 | 3 | 0 | 0 |
| `@nestjs/graphql` | 14.0.3 | 0 | 0 | 2 | 0 |
| `rxjs` | 7.8.2 | 1 | 1 | 0 | 0 |
| `@apollo/server` | 5.5.1 | 0 | 0 | 0 | 1 |
| `vite` | 8.3.4 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.1.2 | 0 | 0 | 0 | 0 |
| `fastify` | 5.12.5 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **103** | **10** | **26** |

<details>
<summary>Results by rule (27 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-013`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/execute.ts#L645-L652) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 0 | 0 | 5 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 0 | 0 | 5 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-019`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L36-L45) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-020`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L171-L173) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-021`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/execute.ts#L725-L752) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-022`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/ExecutionArgs.ts#L23-L27) | 0 | 0 | 0 | 2 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 2 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 2 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 13 | 2 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 5 | 2 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 5 | 2 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 13 | 2 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 32 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 24 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 3 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.1 (rules cover 6.x), `graphql` 16.14.2 (rules cover 17.x).
- **No matching code.** The rules for `@nestjs/platform-fastify`, `fastify` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@as-integrations/fastify`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-ws`, `@swc/core`, `@types/aws-lambda`, `@types/node`, `@types/ws`, `@vitest/coverage-v8`, `dotenv`, `esbuild`, `graphql-subscriptions`, `graphql-ws`, `reflect-metadata`, `sst`, `ts-node`, `typescript`, `unplugin-swc`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Manuel-Antunes/apigw-ws-nest.git
cd apigw-ws-nest
git checkout 46f0eb92663df75836940d6a08bb7a3cad4322ae
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

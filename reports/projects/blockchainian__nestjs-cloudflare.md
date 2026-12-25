# blockchainian/nestjs-cloudflare

The scan reported no problems. 20 of the 158 checks stayed open.

| | |
|---|---|
| Project | [blockchainian/nestjs-cloudflare](https://github.com/blockchainian/nestjs-cloudflare), "NestJS integrations for Cloudflare Workers, Queues, scheduled events, and Durable Objects." |
| Commit | [`376a180`](https://github.com/blockchainian/nestjs-cloudflare/tree/376a180aa74139e4745ebabb8d437403df1904e0) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 117 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 158 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 130 | The code follows the rule |
| Open | 20 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 8 | The rule does not concern this place or the installed version |
| **Total** | **158** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [blockchainian__nestjs-cloudflare.csv](blockchainian__nestjs-cloudflare.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **20** | |

<details>
<summary>All 20 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-ASYNC-CONTEXT-001` | [src/typeorm/typeorm-scope.service.ts:136](https://github.com/blockchainian/nestjs-cloudflare/blob/376a180aa74139e4745ebabb8d437403df1904e0/src/typeorm/typeorm-scope.service.ts#L136) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 2 | `NEST-ASYNC-CONTEXT-001` | [src/typeorm/typeorm-scope.service.ts:212](https://github.com/blockchainian/nestjs-cloudflare/blob/376a180aa74139e4745ebabb8d437403df1904e0/src/typeorm/typeorm-scope.service.ts#L212) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 3 | `NEST-ASYNC-CONTEXT-001` | [src/typeorm/typeorm-scope.service.ts:261](https://github.com/blockchainian/nestjs-cloudflare/blob/376a180aa74139e4745ebabb8d437403df1904e0/src/typeorm/typeorm-scope.service.ts#L261) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 4 | `NEST-ASYNC-CONTEXT-001` | [src/worker/request-context.ts:26](https://github.com/blockchainian/nestjs-cloudflare/blob/376a180aa74139e4745ebabb8d437403df1904e0/src/worker/request-context.ts#L26) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 5 | `NEST-ASYNC-CONTEXT-001` | [test/typeorm/worker.ts:177](https://github.com/blockchainian/nestjs-cloudflare/blob/376a180aa74139e4745ebabb8d437403df1904e0/test/typeorm/worker.ts#L177) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 6 | `NEST-ASYNC-CONTEXT-001` | [test/ws-worker.ts:50](https://github.com/blockchainian/nestjs-cloudflare/blob/376a180aa74139e4745ebabb8d437403df1904e0/test/ws-worker.ts#L50) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 7 | `NEST-LOG-001` | [test/worker/worker-capabilities.spec.ts:123](https://github.com/blockchainian/nestjs-cloudflare/blob/376a180aa74139e4745ebabb8d437403df1904e0/test/worker/worker-capabilities.spec.ts#L123) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 8 | `NEST-LOG-001` | [test/worker/worker-capabilities.spec.ts:154](https://github.com/blockchainian/nestjs-cloudflare/blob/376a180aa74139e4745ebabb8d437403df1904e0/test/worker/worker-capabilities.spec.ts#L154) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 9 | `NEST-LOG-001` | [test/worker/worker-capabilities.spec.ts:676](https://github.com/blockchainian/nestjs-cloudflare/blob/376a180aa74139e4745ebabb8d437403df1904e0/test/worker/worker-capabilities.spec.ts#L676) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 10 | `NEST-LOG-001` | [test/worker/worker-capabilities.spec.ts:712](https://github.com/blockchainian/nestjs-cloudflare/blob/376a180aa74139e4745ebabb8d437403df1904e0/test/worker/worker-capabilities.spec.ts#L712) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 11 | `NEST-LOG-001` | [test/worker/worker-capabilities.spec.ts:757](https://github.com/blockchainian/nestjs-cloudflare/blob/376a180aa74139e4745ebabb8d437403df1904e0/test/worker/worker-capabilities.spec.ts#L757) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 12 | `NEST-REFLECTOR-002` | [src/durable-objects/transport-initialization.ts:101](https://github.com/blockchainian/nestjs-cloudflare/blob/376a180aa74139e4745ebabb8d437403df1904e0/src/durable-objects/transport-initialization.ts#L101) | Unresolved argument of @nestjs/core#Reflector |
| 13 | `NEST-REFLECTOR-002` | [src/durable-objects/transport-initialization.ts:107](https://github.com/blockchainian/nestjs-cloudflare/blob/376a180aa74139e4745ebabb8d437403df1904e0/src/durable-objects/transport-initialization.ts#L107) | Unresolved argument of @nestjs/core#Reflector |
| 14 | `NEST-REFLECTOR-002` | [src/schedule/cron.explorer.ts:206](https://github.com/blockchainian/nestjs-cloudflare/blob/376a180aa74139e4745ebabb8d437403df1904e0/src/schedule/cron.explorer.ts#L206) | Unresolved argument of @nestjs/core#Reflector |
| 15 | `NEST-REFLECTOR-002` | [src/schedule/cron.explorer.ts:219](https://github.com/blockchainian/nestjs-cloudflare/blob/376a180aa74139e4745ebabb8d437403df1904e0/src/schedule/cron.explorer.ts#L219) | Unresolved argument of @nestjs/core#Reflector |
| 16 | `NEST-TYPEORM-005` | [src/typeorm/typeorm.module.ts:85](https://github.com/blockchainian/nestjs-cloudflare/blob/376a180aa74139e4745ebabb8d437403df1904e0/src/typeorm/typeorm.module.ts#L85) | Unresolved argument of @nestjs/typeorm#TypeOrmModule.forRootAsync |
| 17 | `PG-011` | [test/typeorm/worker.spec.ts:114](https://github.com/blockchainian/nestjs-cloudflare/blob/376a180aa74139e4745ebabb8d437403df1904e0/test/typeorm/worker.spec.ts#L114) | Cannot verify pg#Client sslnegotiation |
| 18 | `RXJS-007` | [src/durable-objects/server.ts:130](https://github.com/blockchainian/nestjs-cloudflare/blob/376a180aa74139e4745ebabb8d437403df1904e0/src/durable-objects/server.ts#L130) | A condition decides whether rxjs#lastValueFrom runs |
| 19 | `RXJS-007` | [src/queue/server.ts:66](https://github.com/blockchainian/nestjs-cloudflare/blob/376a180aa74139e4745ebabb8d437403df1904e0/src/queue/server.ts#L66) | A condition decides whether rxjs#lastValueFrom runs |
| 20 | `TYPEORM-013` | [src/typeorm/typeorm.module.ts:97](https://github.com/blockchainian/nestjs-cloudflare/blob/376a180aa74139e4745ebabb8d437403df1904e0/src/typeorm/typeorm.module.ts#L97) | Unresolved argument of typeorm#DataSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/websockets` | 12.4.2 | 0 | 60 | 0 | 0 |
| `@nestjs/testing` | 12.4.2 | 0 | 33 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 19 | 2 | 0 |
| `@nestjs/core` | 12.4.2 | 0 | 2 | 15 | 0 |
| `pg` | 8.16.3 | 0 | 11 | 1 | 2 |
| `vitest` | 4.1.0 | 0 | 0 | 0 | 6 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 3 | 1 | 0 |
| `typeorm` | 1.1.3 | 0 | 1 | 1 | 0 |
| `vite` | 8.3.8 | 0 | 1 | 0 | 0 |
| `@nestjs/microservices` | 12.4.2 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **130** | **20** | **8** |

<details>
<summary>Results by rule (37 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 6 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 0 | 0 |
| [`NEST-LOG-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts#L304-L309) | 0 | 0 | 5 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 4 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 33 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 0 | 1 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 21 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 9 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 9 | 0 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 21 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 0 | 1 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 1 | 0 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 1 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 1 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 1 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 1 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 17 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 1 | 2 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 0 | 1 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 4 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.0 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/microservices`, `@nestjs/schedule` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/vitest-plugin`, `@cloudflare/workers-types`, `@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@stylistic/eslint-plugin`, `@types/node`, `@types/pg`, `@vitest/eslint-plugin`, `eslint`, `eslint-config-prettier`, `eslint-plugin-simple-import-sort`, `prettier`, `reflect-metadata`, `typescript`, `typescript-eslint`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/blockchainian/nestjs-cloudflare.git
cd nestjs-cloudflare
git checkout 376a180aa74139e4745ebabb8d437403df1904e0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

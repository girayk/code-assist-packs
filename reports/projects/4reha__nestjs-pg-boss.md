# 4reha/nestjs-pg-boss

The scan reported no problems. 12 of the 71 checks stayed open.

| | |
|---|---|
| Project | [4reha/nestjs-pg-boss](https://github.com/4reha/nestjs-pg-boss), "NestJS module for pg-boss: declarative queues, decorator-based workers and schedules, and transactional enqueueing." |
| Commit | [`4fa92ab`](https://github.com/4reha/nestjs-pg-boss/tree/4fa92ab9ba6b9f3d46ddb93fd8491e7d0af645f5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 32 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 71 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 8 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 51 | The rule does not concern this place or the installed version |
| **Total** | **71** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [4reha__nestjs-pg-boss.csv](4reha__nestjs-pg-boss.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PG-002` | [examples/orders-api/src/orders/orders.service.ts:18](https://github.com/4reha/nestjs-pg-boss/blob/4fa92ab9ba6b9f3d46ddb93fd8491e7d0af645f5/examples/orders-api/src/orders/orders.service.ts#L18) | Unresolved argument of pg#Pool |
| 2 | `PG-002` | [examples/orders-api/src/orders/orders.service.ts:52](https://github.com/4reha/nestjs-pg-boss/blob/4fa92ab9ba6b9f3d46ddb93fd8491e7d0af645f5/examples/orders-api/src/orders/orders.service.ts#L52) | Unresolved argument of pg#Pool |
| 3 | `PG-005` | [examples/orders-api/src/orders/orders.service.ts:18](https://github.com/4reha/nestjs-pg-boss/blob/4fa92ab9ba6b9f3d46ddb93fd8491e7d0af645f5/examples/orders-api/src/orders/orders.service.ts#L18) | Unresolved argument of pg#Pool |
| 4 | `PG-005` | [examples/orders-api/src/orders/orders.service.ts:52](https://github.com/4reha/nestjs-pg-boss/blob/4fa92ab9ba6b9f3d46ddb93fd8491e7d0af645f5/examples/orders-api/src/orders/orders.service.ts#L52) | Unresolved argument of pg#Pool |
| 5 | `PG-006` | [examples/orders-api/src/orders/orders.service.ts:18](https://github.com/4reha/nestjs-pg-boss/blob/4fa92ab9ba6b9f3d46ddb93fd8491e7d0af645f5/examples/orders-api/src/orders/orders.service.ts#L18) | Unresolved argument of pg#Pool |
| 6 | `PG-006` | [examples/orders-api/src/orders/orders.service.ts:52](https://github.com/4reha/nestjs-pg-boss/blob/4fa92ab9ba6b9f3d46ddb93fd8491e7d0af645f5/examples/orders-api/src/orders/orders.service.ts#L52) | Unresolved argument of pg#Pool |
| 7 | `PG-008` | [examples/orders-api/src/orders/orders.service.ts:18](https://github.com/4reha/nestjs-pg-boss/blob/4fa92ab9ba6b9f3d46ddb93fd8491e7d0af645f5/examples/orders-api/src/orders/orders.service.ts#L18) | Cannot verify pg#Pool text |
| 8 | `PG-008` | [examples/orders-api/src/orders/orders.service.ts:52](https://github.com/4reha/nestjs-pg-boss/blob/4fa92ab9ba6b9f3d46ddb93fd8491e7d0af645f5/examples/orders-api/src/orders/orders.service.ts#L52) | Cannot verify pg#Pool text |
| 9 | `PG-010` | [examples/orders-api/src/orders/orders.service.ts:18](https://github.com/4reha/nestjs-pg-boss/blob/4fa92ab9ba6b9f3d46ddb93fd8491e7d0af645f5/examples/orders-api/src/orders/orders.service.ts#L18) | Unresolved argument of pg#Pool |
| 10 | `PG-010` | [examples/orders-api/src/orders/orders.service.ts:52](https://github.com/4reha/nestjs-pg-boss/blob/4fa92ab9ba6b9f3d46ddb93fd8491e7d0af645f5/examples/orders-api/src/orders/orders.service.ts#L52) | Unresolved argument of pg#Pool |
| 11 | `PG-019` | [examples/orders-api/src/orders/orders.service.ts:18](https://github.com/4reha/nestjs-pg-boss/blob/4fa92ab9ba6b9f3d46ddb93fd8491e7d0af645f5/examples/orders-api/src/orders/orders.service.ts#L18) | Unresolved argument of pg#Pool |
| 12 | `PG-019` | [examples/orders-api/src/orders/orders.service.ts:52](https://github.com/4reha/nestjs-pg-boss/blob/4fa92ab9ba6b9f3d46ddb93fd8491e7d0af645f5/examples/orders-api/src/orders/orders.service.ts#L52) | Unresolved argument of pg#Pool |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 11.2.8, 12.3.2 | 0 | 1 | 0 | 43 |
| `pg` | 8.23.1 | 0 | 1 | 12 | 8 |
| `@nestjs/testing` | 12.3.2 | 0 | 3 | 0 | 0 |
| `pg-boss` | 12.38.0 | 0 | 3 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **8** | **12** | **51** |

<details>
<summary>Results by rule (33 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 1 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 3 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 3 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 4 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 4 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 4 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 4 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 4 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 3 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 1 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 1 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 0 | 2 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 0 | 2 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 0 | 2 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 0 | 2 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 3 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 2 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 2 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 2 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 0 | 2 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 2 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 0 | 0 | 1 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 0 | 0 | 1 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 2 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 3 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 0 | 0 | 1 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 1 | 0 | 0 |
| [`PGBOSS-006`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/package.json#L1-L13) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/core` 11.2.8 (rules cover 12.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@electric-sql/pglite`, `@jest/globals`, `@nestjs/common`, `@nestjs/platform-express`, `@swc/core`, `@swc/jest`, `@testcontainers/postgresql`, `@types/node`, `@types/pg`, `jest`, `publint`, `reflect-metadata`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/4reha/nestjs-pg-boss.git
cd nestjs-pg-boss
git checkout 4fa92ab9ba6b9f3d46ddb93fd8491e7d0af645f5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

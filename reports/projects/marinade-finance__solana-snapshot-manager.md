# marinade-finance/solana-snapshot-manager

The scan reported no problems. 26 of the 193 checks stayed open.

| | |
|---|---|
| Project | [marinade-finance/solana-snapshot-manager](https://github.com/marinade-finance/solana-snapshot-manager) |
| Commit | [`458b9e1`](https://github.com/marinade-finance/solana-snapshot-manager/tree/458b9e1400fc34933688ed59de915109a418cc5f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 48 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 193 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 166 | The code follows the rule |
| Open | 26 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **193** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [marinade-finance__solana-snapshot-manager.csv](marinade-finance__solana-snapshot-manager.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 12 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 8 | Another function builds it. |
| The call cannot be followed | 5 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **26** | |

<details>
<summary>All 26 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-ASYNC-CONTEXT-001` | [src/rds/pool-checkout.ts:121](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/rds/pool-checkout.ts#L121) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 2 | `NEST-INT-001` | [src/snapshot/snapshot.controller.ts:25](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/snapshot/snapshot.controller.ts#L25) | Unresolved callable member intercept |
| 3 | `NEST-INT-001` | [src/stakers/stakers.controller.ts:24](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/stakers/stakers.controller.ts#L24) | Unresolved callable member intercept |
| 4 | `NEST-INT-001` | [src/votes/votes.controller.ts:24](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/votes/votes.controller.ts#L24) | Unresolved callable member intercept |
| 5 | `NEST-INT-002` | [src/main.ts:13](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/main.ts#L13) | Unresolved callable member intercept |
| 6 | `NEST-MOD-001` | [src/interceptors/interceptors.module.ts:6](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/interceptors/interceptors.module.ts#L6) | Unresolved import marker |
| 7 | `NEST-MOD-001` | [src/snapshot/snapshot.module.ts:14](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/snapshot/snapshot.module.ts#L14) | Unresolved import marker |
| 8 | `NEST-MOD-001` | [src/stakers/stakers.module.ts:9](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/stakers/stakers.module.ts#L9) | Unresolved import marker |
| 9 | `NEST-MOD-001` | [src/votes/votes.module.ts:15](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/votes/votes.module.ts#L15) | Unresolved import marker |
| 10 | `NEST-MOD-002` | [src/interceptors/interceptors.module.ts:6](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/interceptors/interceptors.module.ts#L6) | Unresolved import marker |
| 11 | `NEST-MOD-002` | [src/snapshot/snapshot.module.ts:14](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/snapshot/snapshot.module.ts#L14) | Unresolved import marker |
| 12 | `NEST-MOD-002` | [src/stakers/stakers.module.ts:9](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/stakers/stakers.module.ts#L9) | Unresolved import marker |
| 13 | `NEST-MOD-002` | [src/votes/votes.module.ts:15](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/votes/votes.module.ts#L15) | Unresolved import marker |
| 14 | `NEST-MOD-003` | [src/interceptors/interceptors.module.ts:6](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/interceptors/interceptors.module.ts#L6) | Unresolved import marker |
| 15 | `NEST-MOD-003` | [src/snapshot/snapshot.module.ts:14](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/snapshot/snapshot.module.ts#L14) | Unresolved import marker |
| 16 | `NEST-MOD-003` | [src/stakers/stakers.module.ts:9](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/stakers/stakers.module.ts#L9) | Unresolved import marker |
| 17 | `NEST-MOD-003` | [src/votes/votes.module.ts:15](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/votes/votes.module.ts#L15) | Unresolved import marker |
| 18 | `NEST-MOD-004` | [src/interceptors/interceptors.module.ts:6](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/interceptors/interceptors.module.ts#L6) | Unresolved collection entry |
| 19 | `NEST-MOD-004` | [src/snapshot/snapshot.module.ts:14](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/snapshot/snapshot.module.ts#L14) | Unresolved collection entry |
| 20 | `NEST-MOD-004` | [src/stakers/stakers.module.ts:9](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/stakers/stakers.module.ts#L9) | Unresolved collection entry |
| 21 | `NEST-MOD-004` | [src/votes/votes.module.ts:15](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/votes/votes.module.ts#L15) | Unresolved collection entry |
| 22 | `NEST-MOD-005` | [src/interceptors/interceptors.module.ts:6](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/interceptors/interceptors.module.ts#L6) | Unresolved collection entry |
| 23 | `NEST-MOD-005` | [src/snapshot/snapshot.module.ts:14](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/snapshot/snapshot.module.ts#L14) | Unresolved collection entry |
| 24 | `NEST-MOD-005` | [src/stakers/stakers.module.ts:9](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/stakers/stakers.module.ts#L9) | Unresolved collection entry |
| 25 | `NEST-MOD-005` | [src/votes/votes.module.ts:15](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/votes/votes.module.ts#L15) | Unresolved collection entry |
| 26 | `NEST-PIPE-002` | [src/main.ts:14](https://github.com/marinade-finance/solana-snapshot-manager/blob/458b9e1400fc34933688ed59de915109a418cc5f/src/main.ts#L14) | Unresolved callable member transform |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.3.2 | 0 | 157 | 26 | 0 |
| `supertest` | 7.3.1 | 0 | 7 | 0 | 0 |
| `@nestjs/cli` | 12.0.11 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.0.5 | 0 | 0 | 0 | 1 |
| `@nestjs/testing` | 12.3.2 | 0 | 1 | 0 | 0 |
| `@nestjs/cache-manager` | 12.0.2 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **166** | **26** | **1** |

<details>
<summary>Results by rule (28 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 1 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 0 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 3 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 1 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 13 | 0 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 13 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 7 | 3 | 0 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 19 | 4 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 19 | 4 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 19 | 4 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 19 | 4 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 19 | 4 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 9 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 3 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/cache-manager`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 49 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@coral-xyz/anchor`, `@marinade.finance/directed-stake-sdk`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@solana/web3.js`, `@streamparser/json-node`, `@types/better-sqlite3`, `@types/bn.js`, `@types/express`, `@types/inquirer`, `@types/isomorphic-fetch`, `@types/jest`, `@types/node`, `@types/pg`, `@types/streaming-json-stringify`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `better-sqlite3`, `bn.js`, `cache-manager`, `class-transformer`, `class-validator`, `csv`, `decimal.js`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-node`, `eslint-plugin-prettier`, `gts`, `isomorphic-fetch`, `jest`, `jsbi`, `json-stream-stringify`, `keyv`, `log4js`, `nest-commander`, `pq`, `prettier`, `reflect-metadata`, `slonik`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/marinade-finance/solana-snapshot-manager.git
cd solana-snapshot-manager
git checkout 458b9e1400fc34933688ed59de915109a418cc5f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

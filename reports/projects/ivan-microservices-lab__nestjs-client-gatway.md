# ivan-microservices-lab/nestjs-client-gatway

The scan reported no problems. 13 of the 45 checks stayed open.

| | |
|---|---|
| Project | [ivan-microservices-lab/nestjs-client-gatway](https://github.com/ivan-microservices-lab/nestjs-client-gatway) |
| Commit | [`0035f5c`](https://github.com/ivan-microservices-lab/nestjs-client-gatway/tree/0035f5ceabc974984e2792ab693884f83f78c709) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 21 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 45 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 31 | The code follows the rule |
| Open | 13 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **45** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ivan-microservices-lab__nestjs-client-gatway.csv](ivan-microservices-lab__nestjs-client-gatway.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 4 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **13** | |

<details>
<summary>All 13 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [src/orders/orders.controller.ts:11](https://github.com/ivan-microservices-lab/nestjs-client-gatway/blob/0035f5ceabc974984e2792ab693884f83f78c709/src/orders/orders.controller.ts#L11) | Unresolved registration path string:ORDERS_SERVICE |
| 2 | `NEST-DI-006` | [src/products/products.controller.ts:13](https://github.com/ivan-microservices-lab/nestjs-client-gatway/blob/0035f5ceabc974984e2792ab693884f83f78c709/src/products/products.controller.ts#L13) | Unresolved registration path string:PRODUCT_SERVICE |
| 3 | `NEST-MOD-001` | [src/orders/orders.module.ts:9](https://github.com/ivan-microservices-lab/nestjs-client-gatway/blob/0035f5ceabc974984e2792ab693884f83f78c709/src/orders/orders.module.ts#L9) | Unresolved import marker |
| 4 | `NEST-MOD-001` | [src/products/products.module.ts:11](https://github.com/ivan-microservices-lab/nestjs-client-gatway/blob/0035f5ceabc974984e2792ab693884f83f78c709/src/products/products.module.ts#L11) | Unresolved import marker |
| 5 | `NEST-MOD-002` | [src/orders/orders.module.ts:9](https://github.com/ivan-microservices-lab/nestjs-client-gatway/blob/0035f5ceabc974984e2792ab693884f83f78c709/src/orders/orders.module.ts#L9) | Unresolved import marker |
| 6 | `NEST-MOD-002` | [src/products/products.module.ts:11](https://github.com/ivan-microservices-lab/nestjs-client-gatway/blob/0035f5ceabc974984e2792ab693884f83f78c709/src/products/products.module.ts#L11) | Unresolved import marker |
| 7 | `NEST-MOD-003` | [src/orders/orders.module.ts:9](https://github.com/ivan-microservices-lab/nestjs-client-gatway/blob/0035f5ceabc974984e2792ab693884f83f78c709/src/orders/orders.module.ts#L9) | Unresolved import marker |
| 8 | `NEST-MOD-003` | [src/products/products.module.ts:11](https://github.com/ivan-microservices-lab/nestjs-client-gatway/blob/0035f5ceabc974984e2792ab693884f83f78c709/src/products/products.module.ts#L11) | Unresolved import marker |
| 9 | `NEST-MOD-004` | [src/orders/orders.module.ts:9](https://github.com/ivan-microservices-lab/nestjs-client-gatway/blob/0035f5ceabc974984e2792ab693884f83f78c709/src/orders/orders.module.ts#L9) | Unresolved collection entry |
| 10 | `NEST-MOD-004` | [src/products/products.module.ts:11](https://github.com/ivan-microservices-lab/nestjs-client-gatway/blob/0035f5ceabc974984e2792ab693884f83f78c709/src/products/products.module.ts#L11) | Unresolved collection entry |
| 11 | `NEST-MOD-005` | [src/orders/orders.module.ts:9](https://github.com/ivan-microservices-lab/nestjs-client-gatway/blob/0035f5ceabc974984e2792ab693884f83f78c709/src/orders/orders.module.ts#L9) | Unresolved collection entry |
| 12 | `NEST-MOD-005` | [src/products/products.module.ts:11](https://github.com/ivan-microservices-lab/nestjs-client-gatway/blob/0035f5ceabc974984e2792ab693884f83f78c709/src/products/products.module.ts#L11) | Unresolved collection entry |
| 13 | `NEST-PIPE-002` | [src/main.ts:15](https://github.com/ivan-microservices-lab/nestjs-client-gatway/blob/0035f5ceabc974984e2792ab693884f83f78c709/src/main.ts#L15) | Unresolved callable member transform |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 17 | 13 | 0 |
| `supertest` | 7.3.2 | 0 | 7 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 5 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 1 |
| `@nestjs/testing` | 12.6.3 | 0 | 1 | 0 | 0 |
| `@nestjs/microservices` | 12.6.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **31** | **13** | **1** |

<details>
<summary>Results by rule (19 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 2 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 2 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 2 | 2 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 2 | 2 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 2 | 2 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 2 | 2 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 2 | 2 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 2 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 5 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/microservices` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/jest`, `@types/node`, `@types/supertest`, `class-transformer`, `class-validator`, `dotenv`, `jest`, `joi`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ivan-microservices-lab/nestjs-client-gatway.git
cd nestjs-client-gatway
git checkout 0035f5ceabc974984e2792ab693884f83f78c709
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

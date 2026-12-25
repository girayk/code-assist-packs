# UK-Export-Finance/mdm-api

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [UK-Export-Finance/mdm-api](https://github.com/UK-Export-Finance/mdm-api), "Master Data Management API" |
| Commit | [`389c3b5`](https://github.com/UK-Export-Finance/mdm-api/tree/389c3b5446be1f6551aec1d5f2059b700340935a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 490 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 91 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 64 | The code follows the rule |
| Open | 24 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **91** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [UK-Export-Finance__mdm-api.csv](UK-Export-Finance__mdm-api.csv).

## Findings

### 1. Warning: `RXJS-011`, 2 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 2 places</summary>

- [src/helpers/transform-interceptor.helper.ts:3](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/helpers/transform-interceptor.helper.ts#L3)
- [src/logging/logging-interceptor.helper.ts:4](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/logging/logging-interceptor.helper.ts#L4)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 11 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 8 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **24** | |

<details>
<summary>All 24 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-AXIOS-003` | [src/modules/http/http.client.ts:19](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/http/http.client.ts#L19) | Unresolved argument of @nestjs/axios#HttpService |
| 2 | `NEST-HEALTH-002` | [src/modules/healthcheck/healthcheck.controller.ts:35](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/healthcheck/healthcheck.controller.ts#L35) | Unresolved unit value |
| 3 | `NEST-INT-001` | [src/modules/currencies/entities/currency-exchange.entity.ts:9](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/currencies/entities/currency-exchange.entity.ts#L9) | Unresolved callable member intercept |
| 4 | `NEST-INT-001` | [src/modules/currencies/entities/currency.entity.ts:9](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/currencies/entities/currency.entity.ts#L9) | Unresolved callable member intercept |
| 5 | `NEST-INT-001` | [src/modules/dom/entities/credit-risk-rating.entity.ts:9](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/dom/entities/credit-risk-rating.entity.ts#L9) | Unresolved callable member intercept |
| 6 | `NEST-INT-001` | [src/modules/interest-rates/entities/interest-rate.entity.ts:9](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/interest-rates/entities/interest-rate.entity.ts#L9) | Unresolved callable member intercept |
| 7 | `NEST-INT-001` | [src/modules/markets/entities/market.entity.ts:10](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/markets/entities/market.entity.ts#L10) | Unresolved callable member intercept |
| 8 | `NEST-INT-001` | [src/modules/premium-schedules/entities/premium-schedule.entity.ts:9](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/premium-schedules/entities/premium-schedule.entity.ts#L9) | Unresolved callable member intercept |
| 9 | `NEST-INT-001` | [src/modules/sector-industries/entities/sector-industry.entity.ts:9](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/sector-industries/entities/sector-industry.entity.ts#L9) | Unresolved callable member intercept |
| 10 | `NEST-INT-001` | [src/modules/yield-rates/entities/yield-rate.entity.ts:10](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/yield-rates/entities/yield-rate.entity.ts#L10) | Unresolved callable member intercept |
| 11 | `NEST-PASSPORT-001` | [src/modules/auth/strategy/api-key.strategy.ts:32](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/auth/strategy/api-key.strategy.ts#L32) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 12 | `NEST-TYPEORM-003` | [src/modules/currencies/currencies.service.ts:14](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/currencies/currencies.service.ts#L14) | Unresolved token in InjectRepository |
| 13 | `NEST-TYPEORM-003` | [src/modules/currencies/currencies.service.ts:16](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/currencies/currencies.service.ts#L16) | Unresolved token in InjectRepository |
| 14 | `NEST-TYPEORM-003` | [src/modules/currencies/currencies.service.ts:18](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/currencies/currencies.service.ts#L18) | Unresolved token in InjectRepository |
| 15 | `NEST-TYPEORM-003` | [src/modules/dom/credit-risk-ratings/credit-risk-ratings.service.ts:12](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/dom/credit-risk-ratings/credit-risk-ratings.service.ts#L12) | Unresolved token in InjectRepository |
| 16 | `NEST-TYPEORM-003` | [src/modules/interest-rates/interest-rates.service.ts:12](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/interest-rates/interest-rates.service.ts#L12) | Unresolved token in InjectRepository |
| 17 | `NEST-TYPEORM-003` | [src/modules/markets/markets.service.ts:13](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/markets/markets.service.ts#L13) | Unresolved token in InjectRepository |
| 18 | `NEST-TYPEORM-003` | [src/modules/numbers/numbers.service.ts:13](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/numbers/numbers.service.ts#L13) | Unresolved token in InjectRepository |
| 19 | `NEST-TYPEORM-003` | [src/modules/premium-schedules/premium-schedules.service.ts:15](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/premium-schedules/premium-schedules.service.ts#L15) | Unresolved token in InjectRepository |
| 20 | `NEST-TYPEORM-003` | [src/modules/sector-industries/sector-industries.service.ts:12](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/sector-industries/sector-industries.service.ts#L12) | Unresolved token in InjectRepository |
| 21 | `NEST-TYPEORM-003` | [src/modules/yield-rates/yield-rates.service.ts:12](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/yield-rates/yield-rates.service.ts#L12) | Unresolved token in InjectRepository |
| 22 | `TYPEORM-011` | [src/modules/currencies/currencies.service.ts:77](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/currencies/currencies.service.ts#L77) | Unresolved argument of typeorm#DataSource |
| 23 | `TYPEORM-011` | [src/modules/exposure-period/exposure-period.service.ts:20](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/exposure-period/exposure-period.service.ts#L20) | Unresolved argument of typeorm#DataSource |
| 24 | `TYPEORM-012` | [src/modules/ods/ods-stored-procedure.service.ts:45](https://github.com/UK-Export-Finance/mdm-api/blob/389c3b5446be1f6551aec1d5f2059b700340935a/src/modules/ods/ods-stored-procedure.service.ts#L45) | Unresolved argument of typeorm#DataSource.createQueryRunner |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/typeorm` | 12.0.4 | 0 | 16 | 10 | 0 |
| `rxjs` | 7.8.2 | 2 | 15 | 0 | 0 |
| `@nestjs/config` | 12.1.2 | 0 | 10 | 0 | 0 |
| `@nestjs/core` | 12.7.6 | 0 | 2 | 8 | 0 |
| `@nestjs/testing` | 12.7.6 | 0 | 9 | 0 | 0 |
| `express` | 5.3.0 | 0 | 4 | 0 | 0 |
| `typeorm` | 1.1.4 | 0 | 1 | 3 | 0 |
| `@nestjs/swagger` | 12.2.0 | 0 | 2 | 0 | 1 |
| `@nestjs/axios` | 12.0.3 | 0 | 1 | 1 | 0 |
| `supertest` | 7.3.2 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.1.0 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.3 | 0 | 0 | 1 | 0 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 1 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `axios` | 1.22.0 | 0 | 0 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **64** | **24** | **1** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`NEST-AXIOS-002`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.module.ts#L50-L55) | 0 | 1 | 0 | 0 |
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-003`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45) | 0 | 7 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 1 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 8 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-005`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L219-L235) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 9 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 10 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 0 | 10 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 5 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 1 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 14 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 2 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 2 | 0 |
| [`TYPEORM-012`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/query-runner/QueryRunner.ts#L131) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `axios`, `date-fns` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 58 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@eslint/js`, `@jest/globals`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@tsconfig/node21`, `@types/chance`, `@types/compression`, `@types/express`, `@types/jest`, `@types/lodash`, `@types/node`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `chance`, `class-transformer`, `class-validator`, `compression`, `cspell`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-check-file`, `eslint-plugin-import-x`, `eslint-plugin-jest`, `eslint-plugin-no-relative-import-paths`, `eslint-plugin-prettier`, `express-basic-auth`, `globals`, `husky`, `jest`, `jest-when`, `lint-staged`, `lodash`, `markdownlint-cli`, `mssql`, `nestjs-pino`, `nock`, `notifications-node-client`, `passport-headerapikey`, `pino-http`, `pino-pretty`, `prettier`, `reflect-metadata`, `sort-package-json`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tslib`, `typeorm-extension`, `typescript`, `typescript-eslint`, `yaml-lint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/UK-Export-Finance/mdm-api.git
cd mdm-api
git checkout 389c3b5446be1f6551aec1d5f2059b700340935a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

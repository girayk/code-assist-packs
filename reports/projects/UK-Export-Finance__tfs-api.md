# UK-Export-Finance/tfs-api

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [UK-Export-Finance/tfs-api](https://github.com/UK-Export-Finance/tfs-api), "Trade Finance Services API" |
| Commit | [`e77d63e`](https://github.com/UK-Export-Finance/tfs-api/tree/e77d63e853197d44006caa723b93d9b7e8d834eb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 814 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 216 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 186 | The code follows the rule |
| Open | 23 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **216** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [UK-Export-Finance__tfs-api.csv](UK-Export-Finance__tfs-api.csv).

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

- [src/helpers/transform-interceptor.helper.ts:3](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/helpers/transform-interceptor.helper.ts#L3)
- [src/logging/logging-interceptor.helper.ts:4](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/logging/logging-interceptor.helper.ts#L4)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 4 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **23** | |

<details>
<summary>All 23 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-AXIOS-003` | [src/modules/acbs-authentication/base-acbs-authentication.service.ts:83](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/modules/acbs-authentication/base-acbs-authentication.service.ts#L83) | Unresolved argument of @nestjs/axios#HttpService |
| 2 | `NEST-AXIOS-003` | [src/modules/acbs/acbs-http.service.ts:51](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/modules/acbs/acbs-http.service.ts#L51) | Unresolved argument of @nestjs/axios#HttpService |
| 3 | `NEST-AXIOS-003` | [src/modules/http/http.client.ts:38](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/modules/http/http.client.ts#L38) | Unresolved argument of @nestjs/axios#HttpService |
| 4 | `NEST-DI-006` | [src/logging/logging-interceptor.helper.ts:8](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/logging/logging-interceptor.helper.ts#L8) | Unsupported or implicit key |
| 5 | `NEST-DI-009` | [src/logging/logging-interceptor.helper.ts:8](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/logging/logging-interceptor.helper.ts#L8) | Unsupported or implicit key |
| 6 | `NEST-MOD-001` | [src/main.module.ts:21](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/main.module.ts#L21) | Unresolved import marker |
| 7 | `NEST-MOD-001` | [src/main.module.ts:25](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/main.module.ts#L25) | Unresolved import marker |
| 8 | `NEST-MOD-002` | [src/main.module.ts:21](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/main.module.ts#L21) | Unresolved import marker |
| 9 | `NEST-MOD-002` | [src/main.module.ts:25](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/main.module.ts#L25) | Unresolved import marker |
| 10 | `NEST-MOD-003` | [src/main.module.ts:21](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/main.module.ts#L21) | Unresolved import marker |
| 11 | `NEST-MOD-003` | [src/main.module.ts:25](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/main.module.ts#L25) | Unresolved import marker |
| 12 | `NEST-MOD-004` | [src/main.module.ts:21](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/main.module.ts#L21) | Unresolved collection entry |
| 13 | `NEST-MOD-004` | [src/main.module.ts:25](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/main.module.ts#L25) | Unresolved collection entry |
| 14 | `NEST-MOD-005` | [src/main.module.ts:21](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/main.module.ts#L21) | Unresolved collection entry |
| 15 | `NEST-MOD-005` | [src/main.module.ts:25](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/main.module.ts#L25) | Unresolved collection entry |
| 16 | `NEST-PASSPORT-001` | [src/modules/auth/strategy/api-key.strategy.ts:9](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/modules/auth/strategy/api-key.strategy.ts#L9) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 17 | `NEST-PIPE-001` | [src/modules/deal-guarantee/deal-guarantee.controller.ts:54](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/modules/deal-guarantee/deal-guarantee.controller.ts#L54) | Unresolved callable member transform |
| 18 | `NEST-PIPE-001` | [src/modules/facility-guarantee/facility-guarantee.controller.ts:78](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/modules/facility-guarantee/facility-guarantee.controller.ts#L78) | Unproven argument context |
| 19 | `NEST-PIPE-001` | [src/modules/facility-loan/facility-loan.controller.ts:90](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/modules/facility-loan/facility-loan.controller.ts#L90) | Unproven argument context |
| 20 | `NEST-PIPE-001` | [src/modules/facility-loan/facility-loan.controller.ts:120](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/modules/facility-loan/facility-loan.controller.ts#L120) | Unproven argument context |
| 21 | `NEST-VALIDATE-002` | [src/modules/deal-guarantee/deal-guarantee.controller.ts:54](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/modules/deal-guarantee/deal-guarantee.controller.ts#L54) | Unresolved argument of @nestjs/common#ValidationPipe |
| 22 | `NEST-VALIDATE-002` | [src/modules/facility-guarantee/facility-guarantee.controller.ts:78](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/modules/facility-guarantee/facility-guarantee.controller.ts#L78) | Unresolved argument of @nestjs/common#ValidationPipe |
| 23 | `RXJS-008` | [src/modules/acbs/wrap-acbs-http-error-callback.ts:40](https://github.com/UK-Export-Finance/tfs-api/blob/e77d63e853197d44006caa723b93d9b7e8d834eb/src/modules/acbs/wrap-acbs-http-error-callback.ts#L40) | A condition decides whether rxjs#throwError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `rxjs` | 7.8.2 | 2 | 134 | 1 | 0 |
| `@nestjs/core` | 12.6.1 | 0 | 18 | 18 | 0 |
| `axios` | 1.21.1 | 0 | 15 | 0 | 4 |
| `@nestjs/config` | 12.1.1 | 0 | 10 | 0 | 0 |
| `@nestjs/axios` | 12.0.2 | 0 | 1 | 3 | 0 |
| `@nestjs/swagger` | 12.1.2 | 0 | 2 | 0 | 1 |
| `supertest` | 7.3.2 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 1 | 0 |
| `@nestjs/testing` | 12.6.1 | 0 | 1 | 0 | 0 |
| `express` | 5.3.0 | 0 | 1 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `@nestjs/cache-manager` | 12.0.5 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **186** | **23** | **5** |

<details>
<summary>Results by rule (42 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 4 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 1 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 3 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`NEST-AXIOS-002`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.module.ts#L50-L55) | 0 | 1 | 0 | 0 |
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 0 | 3 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-003`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45) | 0 | 7 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 1 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 1 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 1 | 2 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 1 | 2 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 1 | 2 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 1 | 2 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 1 | 2 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 2 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-005`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L219-L235) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-001`](https://docs.nestjs.com/pipes) | 0 | 0 | 4 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 2 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 3 | 2 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 9 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 125 | 1 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 2 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/cache-manager` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 63 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@azure/functions`, `@azure/identity`, `@azure/storage-queue`, `@commitlint/cli`, `@commitlint/config-conventional`, `@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@tsconfig/node21`, `@types/chance`, `@types/compression`, `@types/express`, `@types/jest`, `@types/jest-when`, `@types/luxon`, `@types/node`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `azure-functions-core-tools`, `cache-manager`, `chance`, `class-transformer`, `class-validator`, `compression`, `cross-env`, `cspell`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-check-file`, `eslint-plugin-import-x`, `eslint-plugin-jest`, `eslint-plugin-no-relative-import-paths`, `eslint-plugin-prettier`, `express-basic-auth`, `globals`, `husky`, `jest`, `jest-when`, `keyv`, `lint-staged`, `luxon`, `markdownlint-cli`, `nestjs-pino`, `nock`, `passport-headerapikey`, `pino-http`, `pino-pretty`, `prettier`, `reflect-metadata`, `rimraf`, `sort-package-json`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tslib`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/UK-Export-Finance/tfs-api.git
cd tfs-api
git checkout e77d63e853197d44006caa723b93d9b7e8d834eb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# Adamant-im/currencyinfo

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [Adamant-im/currencyinfo](https://github.com/Adamant-im/currencyinfo), "Universal self-hosted crypto and fiat exchange rates service aggregating multiple sources behind one REST API" |
| Commit | [`43243f0`](https://github.com/Adamant-im/currencyinfo/tree/43243f0cce14e7367923d2de84948aef41d431be) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 72 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 229 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 157 | The code follows the rule |
| Open | 54 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 17 | The rule does not concern this place or the installed version |
| **Total** | **229** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Adamant-im__currencyinfo.csv](Adamant-im__currencyinfo.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 1 place

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Not reviewed |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The place</summary>

- [src/rates/rates.interceptor.ts:4](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/rates.interceptor.ts#L4)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 30 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 11 | Another function builds it. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **54** | |

<details>
<summary>All 54 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [src/rates/sources/api/coinmarketcap.ts:173](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/sources/api/coinmarketcap.ts#L173) | Cannot verify axios#default baseUrl, withXsrfToken |
| 2 | `AXIOS-006` | [src/rates/sources/api/coinpaprika.ts:140](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/sources/api/coinpaprika.ts#L140) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 3 | `AXIOS-008` | [src/rates/sources/api/coinmarketcap.ts:173](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/sources/api/coinmarketcap.ts#L173) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 4 | `AXIOS-009` | [src/rates/sources/api/coinpaprika.ts:140](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/sources/api/coinpaprika.ts#L140) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 5 | `AXIOS-011` | [src/rates/sources/api/coinmarketcap.ts:173](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/sources/api/coinmarketcap.ts#L173) | Cannot verify axios#default validateStatus |
| 6 | `AXIOS-012` | [src/rates/sources/api/coinpaprika.ts:140](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/sources/api/coinpaprika.ts#L140) | Cannot verify axios#default.get validateStatus |
| 7 | `NEST-DI-002` | [src/main.ts:22](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/main.ts#L22) | Unresolved lookup lifetime |
| 8 | `NEST-DI-002` | [src/main.ts:23](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/main.ts#L23) | Unresolved lookup lifetime |
| 9 | `NEST-DI-002` | [src/main.ts:32](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/main.ts#L32) | Unresolved lookup lifetime |
| 10 | `NEST-DI-003` | [src/main.ts:22](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/main.ts#L22) | Unresolved lookup lifetime |
| 11 | `NEST-DI-003` | [src/main.ts:23](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/main.ts#L23) | Unresolved lookup lifetime |
| 12 | `NEST-DI-003` | [src/main.ts:32](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/main.ts#L32) | Unresolved lookup lifetime |
| 13 | `NEST-DI-006` | [src/global/logger/logger.service.ts:22](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/global/logger/logger.service.ts#L22) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/global/notifier/notifier.service.ts:37](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/global/notifier/notifier.service.ts#L37) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/rates/rates.controller.ts:19](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/rates.controller.ts#L19) | Unresolved registration path declaration:src/rates/rates.service.ts#RatesService |
| 16 | `NEST-DI-006` | [src/rates/sources/sources-manager.ts:45](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/sources/sources-manager.ts#L45) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/rates/sources/sources-manager.ts:46](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/sources/sources-manager.ts#L46) | Unresolved registration path declaration:src/global/notifier/notifier.service.ts#Notifier |
| 18 | `NEST-DI-006` | [src/rates/sources/sources-manager.ts:47](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/sources/sources-manager.ts#L47) | Unresolved registration path declaration:src/global/logger/logger.service.ts#Logger |
| 19 | `NEST-GLOBAL-001` | [src/rates/rates.module.ts:19](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/rates.module.ts#L19) | Unresolved shared token |
| 20 | `NEST-GLOBAL-002` | [src/rates/rates.module.ts:19](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/rates.module.ts#L19) | Unresolved shared token |
| 21 | `NEST-GLOBAL-003` | [src/rates/rates.module.ts:19](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/rates.module.ts#L19) | Unresolved shared token |
| 22 | `NEST-MOD-001` | [src/app.module.ts:18](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/app.module.ts#L18) | Unresolved import marker |
| 23 | `NEST-MOD-001` | [src/app.module.ts:21](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/app.module.ts#L21) | Unresolved import marker |
| 24 | `NEST-MOD-001` | [src/app.module.ts:26](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/app.module.ts#L26) | Unresolved import marker |
| 25 | `NEST-MOD-001` | [src/global/logger/logger.module.ts:7](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/global/logger/logger.module.ts#L7) | Unresolved import marker |
| 26 | `NEST-MOD-001` | [src/rates/rates.module.ts:13](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/rates.module.ts#L13) | Unresolved import marker |
| 27 | `NEST-MOD-002` | [src/app.module.ts:18](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/app.module.ts#L18) | Unresolved import marker |
| 28 | `NEST-MOD-002` | [src/app.module.ts:21](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/app.module.ts#L21) | Unresolved import marker |
| 29 | `NEST-MOD-002` | [src/app.module.ts:26](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/app.module.ts#L26) | Unresolved import marker |
| 30 | `NEST-MOD-002` | [src/global/logger/logger.module.ts:7](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/global/logger/logger.module.ts#L7) | Unresolved import marker |
| 31 | `NEST-MOD-002` | [src/rates/rates.module.ts:13](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/rates.module.ts#L13) | Unresolved import marker |
| 32 | `NEST-MOD-003` | [src/app.module.ts:18](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/app.module.ts#L18) | Unresolved import marker |
| 33 | `NEST-MOD-003` | [src/app.module.ts:21](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/app.module.ts#L21) | Unresolved import marker |
| 34 | `NEST-MOD-003` | [src/app.module.ts:26](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/app.module.ts#L26) | Unresolved import marker |
| 35 | `NEST-MOD-003` | [src/global/logger/logger.module.ts:7](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/global/logger/logger.module.ts#L7) | Unresolved import marker |
| 36 | `NEST-MOD-003` | [src/rates/rates.module.ts:13](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/rates.module.ts#L13) | Unresolved import marker |
| 37 | `NEST-MOD-004` | [src/app.module.ts:18](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/app.module.ts#L18) | Unresolved collection entry |
| 38 | `NEST-MOD-004` | [src/app.module.ts:21](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/app.module.ts#L21) | Unresolved collection entry |
| 39 | `NEST-MOD-004` | [src/app.module.ts:26](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/app.module.ts#L26) | Unresolved collection entry |
| 40 | `NEST-MOD-004` | [src/global/logger/logger.module.ts:7](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/global/logger/logger.module.ts#L7) | Unresolved collection entry |
| 41 | `NEST-MOD-004` | [src/rates/rates.module.ts:13](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/rates.module.ts#L13) | Unresolved collection entry |
| 42 | `NEST-MOD-005` | [src/app.module.ts:18](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/app.module.ts#L18) | Unresolved collection entry |
| 43 | `NEST-MOD-005` | [src/app.module.ts:21](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/app.module.ts#L21) | Unresolved collection entry |
| 44 | `NEST-MOD-005` | [src/app.module.ts:26](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/app.module.ts#L26) | Unresolved collection entry |
| 45 | `NEST-MOD-005` | [src/global/logger/logger.module.ts:7](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/global/logger/logger.module.ts#L7) | Unresolved collection entry |
| 46 | `NEST-MOD-005` | [src/rates/rates.module.ts:13](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/rates.module.ts#L13) | Unresolved collection entry |
| 47 | `NEST-MOD-006` | [src/rates/rates.module.ts:19](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/rates.module.ts#L19) | Unresolved collection entry |
| 48 | `NEST-MONGOOSE-002` | [src/rates/rates.service.ts:92](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/rates.service.ts#L92) | Unresolved token in InjectModel |
| 49 | `NEST-MONGOOSE-002` | [src/rates/rates.service.ts:93](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/rates.service.ts#L93) | Unresolved token in InjectModel |
| 50 | `NEST-MONGOOSE-005` | [src/rates/rates.service.ts:92](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/rates.service.ts#L92) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 51 | `NEST-MONGOOSE-005` | [src/rates/rates.service.ts:93](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/rates.service.ts#L93) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 52 | `NEST-PIPE-001` | [src/rates/rates.controller.ts:27](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/rates.controller.ts#L27) | Unresolved callable member transform |
| 53 | `NEST-PIPE-001` | [src/rates/rates.controller.ts:42](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/rates.controller.ts#L42) | Unresolved callable member transform |
| 54 | `NEST-PRV-001` | [src/rates/rates.module.ts:19](https://github.com/Adamant-im/currencyinfo/blob/43243f0cce14e7367923d2de84948aef41d431be/src/rates/rates.module.ts#L19) | Unresolved registration token |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.7.3 | 0 | 31 | 44 | 0 |
| `axios` | 1.22.0 | 0 | 51 | 6 | 17 |
| `zod` | 4.6.7 | 0 | 61 | 0 | 0 |
| `@nestjs/mongoose` | 12.0.2 | 0 | 4 | 4 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/testing` | 12.7.3 | 0 | 3 | 0 | 0 |
| `mongoose` | 9.13.6 | 0 | 3 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 1 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **157** | **54** | **17** |

<details>
<summary>Results by rule (50 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 17 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 1 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 14 | 1 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 1 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 14 | 1 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 14 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 3 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 3 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 6 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 6 | 0 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 1 | 0 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 3 | 5 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 3 | 5 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 3 | 5 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 3 | 5 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 3 | 5 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 3 | 1 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 2 | 0 | 0 |
| [`NEST-MONGOOSE-001`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L87) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-002`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44) | 0 | 0 | 2 | 0 |
| [`NEST-MONGOOSE-004`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose-core.module.ts#L105-L111) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-005`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14) | 0 | 0 | 2 | 0 |
| [`NEST-MONGOOSE-006`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/factories/definitions.factory.ts#L18-L23) | 0 | 2 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-PIPE-001`](https://docs.nestjs.com/pipes) | 0 | 0 | 2 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 3 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 9 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 13 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 33 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/schedule` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@swc/cli`, `@swc/core`, `@types/express`, `@types/jest`, `@types/ms`, `@types/node`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `adamant-api`, `chalk`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `jest`, `json5`, `ms`, `prettier`, `reflect-metadata`, `source-map-support`, `ts-jest`, `ts-node`, `tsconfig-paths`, `typescript`, `typescript-eslint`, `vitepress`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Adamant-im/currencyinfo.git
cd currencyinfo
git checkout 43243f0cce14e7367923d2de84948aef41d431be
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

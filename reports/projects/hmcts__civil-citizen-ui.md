# hmcts/civil-citizen-ui

The scan reported 4 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [hmcts/civil-citizen-ui](https://github.com/hmcts/civil-citizen-ui) |
| Commit | [`5df7ea1`](https://github.com/hmcts/civil-citizen-ui/tree/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 3,120 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,977 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 4 | Code Assist found that the code breaks the rule |
| Passed | 2,851 | The code follows the rule |
| Open | 41 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 81 | The rule does not concern this place or the installed version |
| **Total** | **2,977** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [hmcts__civil-citizen-ui.csv.gz](hmcts__civil-citizen-ui.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `I18NEXT-015`, 3 places

| | |
|---|---|
| Rule | `I18NEXT-015` ([source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814)) |
| Severity | Warning |
| Library | `i18next` 27.2.9 |
| Review | Not reviewed |

**Problem.** An instance from createInstance() has the same promise-returning init(), changeLanguage(), loadNamespaces(), loadLanguages() and reloadResources(); a bare call discards the promise.

**Fix.** Await the call (or pass its callback) before reading translations from the instance.

<details>
<summary>All 3 places</summary>

- [src/test/utils/renderFormControls.ts:29](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/test/utils/renderFormControls.ts#L29)
- [src/test/utils/renderPostcodeLookup.ts:24](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/test/utils/renderPostcodeLookup.ts#L24)
- [src/test/utils/renderTaskLists.ts:24](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/test/utils/renderTaskLists.ts#L24)

</details>

### 2. Warning: `I18NEXT-007`, 1 place

| | |
|---|---|
| Rule | `I18NEXT-007` ([source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L297-L304)) |
| Severity | Warning |
| Library | `i18next` 27.2.9 |
| Review | Not reviewed |

**Problem.** i18next.init() returns a promise that settles once the resources are loaded; a bare call discards it.

**Fix.** Await the init() promise (or pass its finished callback) before the first t() call.

<details>
<summary>The place</summary>

- [src/test/utils/renderPresentationPages.ts:170](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/test/utils/renderPresentationPages.ts#L170)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 41 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **41** | |

<details>
<summary>All 41 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [src/main/app.ts:402](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/app.ts#L402) | Unresolved argument of express#default |
| 2 | `EXPRESS-007` | [src/main/routes/features/response/citizenDetails/postcodeLookupController.ts:41](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/routes/features/response/citizenDetails/postcodeLookupController.ts#L41) | Unresolved argument of express#Router |
| 3 | `EXPRESS-022` | [src/main/routes/info.ts:7](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/routes/info.ts#L7) | Unresolved argument of express#Router |
| 4 | `HELMET-002` | [src/main/modules/helmet/index.ts:97](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/helmet/index.ts#L97) | Unresolved argument of helmet#default |
| 5 | `HELMET-005` | [src/main/modules/helmet/index.ts:97](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/helmet/index.ts#L97) | Cannot verify helmet#default strictTransportSecurity, hsts |
| 6 | `HELMET-006` | [src/main/modules/helmet/index.ts:97](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/helmet/index.ts#L97) | Cannot verify helmet#default xContentTypeOptions, noSniff |
| 7 | `HELMET-007` | [src/main/modules/helmet/index.ts:97](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/helmet/index.ts#L97) | Cannot verify helmet#default xDnsPrefetchControl, dnsPrefetchControl |
| 8 | `HELMET-008` | [src/main/modules/helmet/index.ts:97](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/helmet/index.ts#L97) | Cannot verify helmet#default xDownloadOptions, ieNoOpen |
| 9 | `HELMET-009` | [src/main/modules/helmet/index.ts:97](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/helmet/index.ts#L97) | Cannot verify helmet#default xFrameOptions, frameguard |
| 10 | `HELMET-010` | [src/main/modules/helmet/index.ts:97](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/helmet/index.ts#L97) | Cannot verify helmet#default xPermittedCrossDomainPolicies, permittedCrossDomainPolicies |
| 11 | `HELMET-011` | [src/main/modules/helmet/index.ts:97](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/helmet/index.ts#L97) | Cannot verify helmet#default xPoweredBy, hidePoweredBy |
| 12 | `HELMET-012` | [src/main/modules/helmet/index.ts:97](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/helmet/index.ts#L97) | Cannot verify helmet#default xXssProtection, xssFilter |
| 13 | `HELMET-013` | [src/main/modules/helmet/index.ts:97](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/helmet/index.ts#L97) | Cannot verify helmet#default xPoweredBy, hidePoweredBy |
| 14 | `HELMET-014` | [src/main/modules/helmet/index.ts:97](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/helmet/index.ts#L97) | Cannot verify helmet#default xDownloadOptions, ieNoOpen |
| 15 | `HELMET-015` | [src/main/modules/helmet/index.ts:97](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/helmet/index.ts#L97) | Cannot verify helmet#default originAgentCluster |
| 16 | `HELMET-016` | [src/main/modules/helmet/index.ts:97](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/helmet/index.ts#L97) | Cannot verify helmet#default xContentTypeOptions, noSniff |
| 17 | `HELMET-017` | [src/main/modules/helmet/index.ts:97](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/helmet/index.ts#L97) | Cannot verify helmet#default xXssProtection, xssFilter |
| 18 | `I18NEXT-001` | [src/test/unit/routes/features/dashboard/viewBreathingSpaceInformationController.test.ts:55](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/test/unit/routes/features/dashboard/viewBreathingSpaceInformationController.test.ts#L55) | Unresolved argument of i18next#default.use |
| 19 | `I18NEXT-012` | [src/test/unit/routes/features/dashboard/claimSummaryController.test.ts:450](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/test/unit/routes/features/dashboard/claimSummaryController.test.ts#L450) | Cannot verify i18next#default.init compatibilityJSON, initImmediate, showSupportNotice |
| 20 | `I18NEXT-012` | [src/test/unit/routes/features/dashboard/claimantDashboardController.test.ts:626](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/test/unit/routes/features/dashboard/claimantDashboardController.test.ts#L626) | Cannot verify i18next#default.init compatibilityJSON, initImmediate, showSupportNotice |
| 21 | `I18NEXT-012` | [src/test/utils/renderPresentationPages.ts:170](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/test/utils/renderPresentationPages.ts#L170) | Cannot verify i18next#default.init compatibilityJSON, initImmediate, showSupportNotice |
| 22 | `I18NEXT-013` | [src/test/unit/routes/features/dashboard/claimSummaryController.test.ts:450](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/test/unit/routes/features/dashboard/claimSummaryController.test.ts#L450) | Cannot verify i18next#default.init interpolation.prefixEscaped, interpolation.suffixEscaped, interpolation.nestingPrefixEscaped, interpolation.nestingSuffixEsca |
| 23 | `I18NEXT-013` | [src/test/unit/routes/features/dashboard/claimantDashboardController.test.ts:626](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/test/unit/routes/features/dashboard/claimantDashboardController.test.ts#L626) | Cannot verify i18next#default.init interpolation.prefixEscaped, interpolation.suffixEscaped, interpolation.nestingPrefixEscaped, interpolation.nestingSuffixEsca |
| 24 | `I18NEXT-013` | [src/test/utils/renderPresentationPages.ts:170](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/test/utils/renderPresentationPages.ts#L170) | Cannot verify i18next#default.init interpolation.prefixEscaped, interpolation.suffixEscaped, interpolation.nestingPrefixEscaped, interpolation.nestingSuffixEsca |
| 25 | `I18NEXT-014` | [src/test/unit/routes/features/dashboard/claimSummaryController.test.ts:450](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/test/unit/routes/features/dashboard/claimSummaryController.test.ts#L450) | Cannot verify i18next#default.init interpolation.format |
| 26 | `I18NEXT-014` | [src/test/unit/routes/features/dashboard/claimantDashboardController.test.ts:626](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/test/unit/routes/features/dashboard/claimantDashboardController.test.ts#L626) | Cannot verify i18next#default.init interpolation.format |
| 27 | `I18NEXT-014` | [src/test/utils/renderPresentationPages.ts:170](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/test/utils/renderPresentationPages.ts#L170) | Cannot verify i18next#default.init interpolation.format |
| 28 | `IOREDIS-009` | [src/main/modules/draft-store/index.ts:20](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/draft-store/index.ts#L20) | Cannot verify ioredis#default protocol |
| 29 | `IOREDIS-009` | [src/main/modules/utilityService.ts:137](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/utilityService.ts#L137) | Cannot verify ioredis#default protocol |
| 30 | `IOREDIS-010` | [src/main/modules/draft-store/index.ts:20](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/draft-store/index.ts#L20) | Cannot verify ioredis#default sentinels |
| 31 | `IOREDIS-010` | [src/main/modules/utilityService.ts:137](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/utilityService.ts#L137) | Cannot verify ioredis#default sentinels |
| 32 | `IOREDIS-011` | [src/main/modules/draft-store/index.ts:20](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/draft-store/index.ts#L20) | Cannot verify ioredis#default name |
| 33 | `IOREDIS-011` | [src/main/modules/utilityService.ts:137](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/utilityService.ts#L137) | Cannot verify ioredis#default name |
| 34 | `IOREDIS-016` | [src/main/modules/draft-store/index.ts:20](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/draft-store/index.ts#L20) | Cannot verify ioredis#default retryStrategy |
| 35 | `IOREDIS-016` | [src/main/modules/utilityService.ts:137](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/utilityService.ts#L137) | Cannot verify ioredis#default retryStrategy |
| 36 | `IOREDIS-017` | [src/main/modules/draft-store/index.ts:20](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/draft-store/index.ts#L20) | Cannot verify ioredis#default maxRetriesPerRequest |
| 37 | `IOREDIS-017` | [src/main/modules/utilityService.ts:137](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/utilityService.ts#L137) | Cannot verify ioredis#default maxRetriesPerRequest |
| 38 | `IOREDIS-019` | [src/main/modules/draft-store/index.ts:20](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/draft-store/index.ts#L20) | Cannot verify ioredis#default himportFieldsets |
| 39 | `IOREDIS-019` | [src/main/modules/utilityService.ts:137](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/modules/utilityService.ts#L137) | Cannot verify ioredis#default himportFieldsets |
| 40 | `MULTER-004` | [src/main/common/utils/fileUploadUtils.ts:100](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/common/utils/fileUploadUtils.ts#L100) | Cannot verify multer#default limits.fileSize |
| 41 | `MULTER-006` | [src/main/common/utils/fileUploadUtils.ts:100](https://github.com/hmcts/civil-citizen-ui/blob/5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e/src/main/common/utils/fileUploadUtils.ts#L100) | Cannot verify multer#default limits.files |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 2,053 | 0 | 0 |
| `express` | 5.3.0 | 0 | 701 | 3 | 20 |
| `axios` | 1.21.1 | 0 | 47 | 0 | 19 |
| `ioredis` | 6.1.0 | 0 | 3 | 12 | 42 |
| `i18next` | 27.2.9 | 4 | 24 | 10 | 0 |
| `helmet` | 9.0.0 | 0 | 15 | 14 | 0 |
| `multer` | 2.5.0 | 0 | 7 | 2 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| **Total** | | **4** | **2,851** | **41** | **81** |

<details>
<summary>Results by rule (69 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 11 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 1 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 7 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 6 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 5 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 7 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 5 | 0 | 1 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 5 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 7 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 6 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 5 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 2 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-004`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L294-L297) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 44 | 1 | 13 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 19 | 1 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 2 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 2 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 5 | 0 | 1 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 4 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 625 | 1 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 1 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 1 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 1 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 1 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 1 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 1 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 1 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 1 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 1 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 1 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 1 | 1 | 0 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 1 | 1 | 0 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 1 | 1 | 0 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 1 | 1 | 0 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 1 | 1 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 1 | 0 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`I18NEXT-007`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L297-L304) | 1 | 7 | 0 | 0 |
| [`I18NEXT-012`](https://www.i18next.com/misc/migration-guide.md) | 0 | 5 | 3 | 0 |
| [`I18NEXT-013`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/CHANGELOG.md#L140-L142) | 0 | 5 | 3 | 0 |
| [`I18NEXT-014`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L194-L200) | 0 | 5 | 3 | 0 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 3 | 0 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 2 | 7 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 7 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 7 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 2 | 0 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 2 | 7 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 2 | 7 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 2 | 7 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 359 | 0 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 16 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 903 | 0 | 0 |
| [`SUPERTEST-006`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88) | 0 | 28 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 387 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 359 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 114 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@babel/preset-env`, `@dr.pogodin/csurf`, `@eslint/js`, `@hmcts/cookie-manager`, `@hmcts/info-provider`, `@hmcts/nodejs-healthcheck`, `@hmcts/nodejs-logging`, `@hmcts/properties-volume`, `@launchdarkly/node-server-sdk`, `@pact-foundation/pact`, `@pact-foundation/pact-cli`, `@pact-foundation/pact-node`, `@playwright/test`, `@types/chai`, `@types/cookie-parser`, `@types/csurf`, `@types/es6-promisify`, `@types/express`, `@types/express-session`, `@types/git-rev-sync`, `@types/jest`, `@types/js-yaml`, `@types/jsdom`, `@types/lodash`, `@types/luxon`, `@types/multer`, `@types/node`, `@types/nunjucks`, `@types/require-directory`, `@types/serve-favicon`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `allure-codeceptjs`, `allure-commandline`, `allure-js-commons`, `allure-playwright`, `applicationinsights`, `babel-jest`, `babel-loader`, `chai`, `class-transformer`, `class-validator`, `codeceptjs`, `config`, `connect-redis`, `copy-webpack-plugin`, `css-loader`, `dayjs`, `debug`, `deep-equal-in-any-order`, `dotenv`, `eslint`, `eslint-plugin-codeceptjs`, `express-rate-limit`, `express-session`, `follow-redirects`, `git-rev-sync`, `glob`, `globals`, `govuk-frontend`, `html-webpack-plugin`, `html_codesniffer`, `i18next-fs-backend`, `i18next-http-middleware`, `ioredis-mock`, `jest`, `jest-environment-jsdom`, `jest-junit`, `jest-launchdarkly-mock`, `jsdom`, `jwt-decode`, `lodash`, `luxon`, `mini-css-extract-plugin`, `minimatch`, `mocha`, `mocha-junit-reporter`, `mocha-multi`, `mochawesome`, `moment`, `nock`, `node-cache`, `nodemon`, `nunjucks`, `otplib`, `pa11y`, `proper-lockfile`, `rate-limit-redis`, `reflect-metadata`, `require-directory`, `sass`, `sass-loader`, `serve-favicon`, `sonar-scanner`, `style-loader`, `stylelint`, `stylelint-config-standard-scss`, `supertest-session`, `totp-generator`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `uuid`, `validator`, `webdriverio`, `webpack`, `webpack-cli`, `webpack-dev-middleware`, `webpack-node-externals`, `wiremock-standalone`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/hmcts/civil-citizen-ui.git
cd civil-citizen-ui
git checkout 5df7ea1f0e0a5025c7ac13692ee5ec9601b7f58e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

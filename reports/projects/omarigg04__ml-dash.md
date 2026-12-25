# omarigg04/ml-dash

The scan reported 6 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [omarigg04/ml-dash](https://github.com/omarigg04/ml-dash) |
| Commit | [`b69fcbb`](https://github.com/omarigg04/ml-dash/tree/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 97 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 382 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 6 | Code Assist found that the code breaks the rule |
| Passed | 183 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 175 | The rule does not concern this place or the installed version |
| **Total** | **382** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [omarigg04__ml-dash.csv](omarigg04__ml-dash.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 6 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.1 |
| Review | Confirmed by reading the code |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 6 places</summary>

- [src/app/analytics/analytics.component.ts:5](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/src/app/analytics/analytics.component.ts#L5)
- [src/app/interceptors/auth.interceptor.ts:6](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/src/app/interceptors/auth.interceptor.ts#L6)
- [src/app/interceptors/caching.interceptor.ts:10](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/src/app/interceptors/caching.interceptor.ts#L10)
- [src/app/layout/sidebar.component.ts:5](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/src/app/layout/sidebar.component.ts#L5)
- [src/app/publish-product/publish-product.component.ts:4](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/src/app/publish-product/publish-product.component.ts#L4)
- [src/app/services/category-predictor.service.ts:4](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/src/app/services/category-predictor.service.ts#L4)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 17 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-006` | [backend/src/routes/items.ts:554](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/backend/src/routes/items.ts#L554) | A condition decides whether axios#default.get runs |
| 2 | `AXIOS-007` | [backend/src/routes/items.ts:1112](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/backend/src/routes/items.ts#L1112) | A condition decides whether axios#default.put runs |
| 3 | `AXIOS-007` | [backend/src/routes/items.ts:1121](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/backend/src/routes/items.ts#L1121) | A condition decides whether axios#default.put runs |
| 4 | `AXIOS-007` | [backend/src/routes/items.ts:1138](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/backend/src/routes/items.ts#L1138) | A condition decides whether axios#default.put runs |
| 5 | `AXIOS-007` | [backend/src/routes/items.ts:1141](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/backend/src/routes/items.ts#L1141) | A condition decides whether axios#default.post runs |
| 6 | `AXIOS-009` | [backend/src/routes/items.ts:554](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/backend/src/routes/items.ts#L554) | A condition decides whether axios#default.get runs |
| 7 | `AXIOS-010` | [backend/src/routes/items.ts:1112](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/backend/src/routes/items.ts#L1112) | A condition decides whether axios#default.put runs |
| 8 | `AXIOS-010` | [backend/src/routes/items.ts:1121](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/backend/src/routes/items.ts#L1121) | A condition decides whether axios#default.put runs |
| 9 | `AXIOS-010` | [backend/src/routes/items.ts:1138](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/backend/src/routes/items.ts#L1138) | A condition decides whether axios#default.put runs |
| 10 | `AXIOS-010` | [backend/src/routes/items.ts:1141](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/backend/src/routes/items.ts#L1141) | A condition decides whether axios#default.post runs |
| 11 | `AXIOS-012` | [backend/src/routes/items.ts:554](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/backend/src/routes/items.ts#L554) | A condition decides whether axios#default.get runs |
| 12 | `AXIOS-013` | [backend/src/routes/items.ts:1112](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/backend/src/routes/items.ts#L1112) | A condition decides whether axios#default.put runs |
| 13 | `AXIOS-013` | [backend/src/routes/items.ts:1121](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/backend/src/routes/items.ts#L1121) | A condition decides whether axios#default.put runs |
| 14 | `AXIOS-013` | [backend/src/routes/items.ts:1138](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/backend/src/routes/items.ts#L1138) | A condition decides whether axios#default.put runs |
| 15 | `AXIOS-013` | [backend/src/routes/items.ts:1141](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/backend/src/routes/items.ts#L1141) | A condition decides whether axios#default.post runs |
| 16 | `MULTER-004` | [backend/src/routes/images.ts:14](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/backend/src/routes/images.ts#L14) | Cannot verify multer#default limits.fileSize |
| 17 | `RXJS-006` | [src/app/bulk-uploads/bulk-uploads.component.ts:223](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/src/app/bulk-uploads/bulk-uploads.component.ts#L223) | A condition decides whether rxjs#firstValueFrom runs |
| 18 | `RXJS-006` | [src/app/bulk-uploads/bulk-uploads.component.ts:226](https://github.com/omarigg04/ml-dash/blob/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb/src/app/bulk-uploads/bulk-uploads.component.ts#L226) | A condition decides whether rxjs#firstValueFrom runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `axios` | 1.21.0 | 0 | 124 | 15 | 41 |
| `express` | 4.22.3 | 0 | 0 | 0 | 134 |
| `rxjs` | 7.8.1 | 6 | 24 | 2 | 0 |
| `zod` | 4.6.7 | 0 | 24 | 0 | 0 |
| `multer` | 2.5.0 | 0 | 7 | 1 | 0 |
| `@anthropic-ai/sdk` | 1.4.0 | 0 | 2 | 0 | 0 |
| `cors` | 2.8.5 | 0 | 2 | 0 | 0 |
| `helmet` | 8.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **6** | **183** | **18** | **175** |

<details>
<summary>Results by rule (33 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 1 | 0 | 0 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 1 | 0 | 0 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 45 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 30 | 1 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 10 | 4 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 30 | 1 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 8 | 4 | 2 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 30 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 1 | 4 | 9 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 16 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 79 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-020`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L753-L755) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 35 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 23 | 2 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 6 | 0 | 0 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 7 | 0 | 0 |
| [`ZOD-030`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-032`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 11 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.22.3 (rules cover 5.x), `helmet` 8.1.0 (rules cover 9.x).
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular-devkit/build-angular`, `@angular/animations`, `@angular/cdk`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/material`, `@angular/material-moment-adapter`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/router`, `@google/genai`, `@types/cors`, `@types/express`, `@types/jasmine`, `@types/multer`, `@types/node`, `@types/node-cron`, `ag-charts-angular`, `ag-charts-community`, `ag-grid-angular`, `ag-grid-community`, `dotenv`, `express-rate-limit`, `form-data`, `jasmine-core`, `karma`, `karma-chrome-launcher`, `karma-coverage`, `karma-jasmine`, `karma-jasmine-html-reporter`, `mkcert`, `ts-node-dev`, `tslib`, `typescript`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/omarigg04/ml-dash.git
cd ml-dash
git checkout b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

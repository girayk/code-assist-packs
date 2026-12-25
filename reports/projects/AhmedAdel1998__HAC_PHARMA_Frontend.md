# AhmedAdel1998/HAC_PHARMA_Frontend

The scan reported 4 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [AhmedAdel1998/HAC_PHARMA_Frontend](https://github.com/AhmedAdel1998/HAC_PHARMA_Frontend) |
| Commit | [`10f85d2`](https://github.com/AhmedAdel1998/HAC_PHARMA_Frontend/tree/10f85d2ca41c93d5184c31ea499aecd7135d8506) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 76 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 10 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 4 | Code Assist found that the code breaks the rule |
| Passed | 6 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **10** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AhmedAdel1998__HAC_PHARMA_Frontend.csv](AhmedAdel1998__HAC_PHARMA_Frontend.csv).

## Findings

### 1. Warning: `RXJS-011`, 4 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 4 places</summary>

- [src/app/core/interceptors/auth.interceptor.ts:4](https://github.com/AhmedAdel1998/HAC_PHARMA_Frontend/blob/10f85d2ca41c93d5184c31ea499aecd7135d8506/src/app/core/interceptors/auth.interceptor.ts#L4)
- [src/app/core/services/activity.service.ts:4](https://github.com/AhmedAdel1998/HAC_PHARMA_Frontend/blob/10f85d2ca41c93d5184c31ea499aecd7135d8506/src/app/core/services/activity.service.ts#L4)
- [src/app/core/services/career.service.ts:5](https://github.com/AhmedAdel1998/HAC_PHARMA_Frontend/blob/10f85d2ca41c93d5184c31ea499aecd7135d8506/src/app/core/services/career.service.ts#L5)
- [src/app/core/services/seo.service.ts:5](https://github.com/AhmedAdel1998/HAC_PHARMA_Frontend/blob/10f85d2ca41c93d5184c31ea499aecd7135d8506/src/app/core/services/seo.service.ts#L5)

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 5 | 0 | 0 |
| `rxjs` | 7.8.2 | 4 | 1 | 0 | 0 |
| **Total** | | **4** | **6** | **0** | **0** |

<details>
<summary>Results by rule (5 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 3 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 4 | 0 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular/build`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/platform-browser`, `@angular/platform-server`, `@angular/router`, `@angular/ssr`, `@microsoft/signalr`, `@ngx-translate/core`, `@ngx-translate/http-loader`, `@types/express`, `@types/jasmine`, `@types/node`, `jasmine-core`, `karma`, `karma-chrome-launcher`, `karma-coverage`, `karma-jasmine`, `karma-jasmine-html-reporter`, `tslib`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AhmedAdel1998/HAC_PHARMA_Frontend.git
cd HAC_PHARMA_Frontend
git checkout 10f85d2ca41c93d5184c31ea499aecd7135d8506
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

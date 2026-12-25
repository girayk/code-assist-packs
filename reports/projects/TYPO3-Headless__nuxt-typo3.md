# TYPO3-Headless/nuxt-typo3

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [TYPO3-Headless/nuxt-typo3](https://github.com/TYPO3-Headless/nuxt-typo3) |
| Commit | [`ee970ee`](https://github.com/TYPO3-Headless/nuxt-typo3/tree/ee970ee4bd726bdffae16bc557e4a4ba755853ab) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 63 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 12 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 6 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **12** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [TYPO3-Headless__nuxt-typo3.csv](TYPO3-Headless__nuxt-typo3.csv).

## Findings

### 1. Warning: `NUXT-006`, 1 place

| | |
|---|---|
| Rule | `NUXT-006` ([source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/error.ts#L57-L70)) |
| Severity | Warning |
| Library | `nuxt` 4.6.4 |
| Review | Confirmed by reading the code |

**Problem.** createError() reads status and statusText; statusCode and statusMessage are deprecated aliases kept only until Nuxt 5.

**Fix.** Write createError({ status: 404, statusText: 'Not Found' }) instead of statusCode/statusMessage.

<details>
<summary>The place</summary>

- [src/runtime/composables/useT3Page.ts:40](https://github.com/TYPO3-Headless/nuxt-typo3/blob/ee970ee4bd726bdffae16bc557e4a4ba755853ab/src/runtime/composables/useT3Page.ts#L40)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NUXT-002` | [src/runtime/composables/useT3Page.ts:34](https://github.com/TYPO3-Headless/nuxt-typo3/blob/ee970ee4bd726bdffae16bc557e4a4ba755853ab/src/runtime/composables/useT3Page.ts#L34) | Unresolved argument of #app#useAsyncData |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `nuxt` | 4.4.2, 4.6.4 | 1 | 5 | 1 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 4 |
| `playwright` | 1.64.1 | 0 | 1 | 0 | 0 |
| **Total** | | **1** | **6** | **1** | **4** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`NUXT-002`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L411-L415) | 0 | 0 | 1 | 0 |
| [`NUXT-004`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L23-L28) | 0 | 4 | 0 | 0 |
| [`NUXT-006`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/error.ts#L57-L70) | 1 | 0 | 0 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 3 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@nuxt/kit`, `@nuxt/module-builder`, `@nuxt/schema`, `@nuxt/test-utils`, `@nuxtjs/eslint-config-typescript`, `@types/semver`, `better-sqlite3`, `defu`, `docus`, `dot-prop`, `eslint`, `h3`, `husky`, `listhen`, `nuxt-typo3`, `ofetch`, `ohash`, `scule`, `standard-version`, `typescript`, `ufo`, `unbuild`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/TYPO3-Headless/nuxt-typo3.git
cd nuxt-typo3
git checkout ee970ee4bd726bdffae16bc557e4a4ba755853ab
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

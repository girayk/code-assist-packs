# vidya1926/PlaywrightFramework

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [vidya1926/PlaywrightFramework](https://github.com/vidya1926/PlaywrightFramework), "Playwright Automation for Expertus One" |
| Commit | [`5060ff3`](https://github.com/vidya1926/PlaywrightFramework/tree/5060ff3291cede88b05afb5213c58c592e776c78) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 17 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 20 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 14 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **20** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [vidya1926__PlaywrightFramework.csv](vidya1926__PlaywrightFramework.csv).

## Findings

### 1. Warning: `AXIOS-003`, 1 place

| | |
|---|---|
| Rule | `AXIOS-003` ([source](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365)) |
| Severity | Warning |
| Library | `axios` 1.6.8 |
| Review | Confirmed by reading the code |

**Problem.** Every method alias of the default axios object (get, delete, head, options, post, put, patch, query, postForm, putForm, patchForm) and axios.request are async and return the promise from this.request(). Used as a bare statement the promise is discarded, so neither the response nor a rejection ever reaches the caller.

**Fix.** await the call, return it to the caller, or chain .then/.catch/.finally on it; use Promise.all([...]) with the returned promises for parallel requests.

<details>
<summary>The place</summary>

- [utils/jira-integration.ts:28](https://github.com/vidya1926/PlaywrightFramework/blob/5060ff3291cede88b05afb5213c58c592e776c78/utils/jira-integration.ts#L28)

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `axios` | 1.6.8 | 1 | 14 | 0 | 5 |
| `playwright` | 1.43.1 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **14** | **0** | **5** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 1 | 4 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 4 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 4 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **No matching code.** The rules for `playwright` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 7 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@faker-js/faker`, `@playwright/test`, `@types/node`, `allure-commandline`, `allure-playwright`, `csv-parser`, `jira-client`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/vidya1926/PlaywrightFramework.git
cd PlaywrightFramework
git checkout 5060ff3291cede88b05afb5213c58c592e776c78
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

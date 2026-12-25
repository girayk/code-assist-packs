# honeyhiveai/typescript-api-client

The scan reported no problems. 6 of the 12 checks stayed open.

| | |
|---|---|
| Project | [honeyhiveai/typescript-api-client](https://github.com/honeyhiveai/typescript-api-client), "Client for interacting with the HoneyHive REST API" |
| Commit | [`dfa4625`](https://github.com/honeyhiveai/typescript-api-client/tree/dfa4625e5a70bc4ed9129f2e96e2d25b7b3b18ee) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 16 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 12 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 6 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **12** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [honeyhiveai__typescript-api-client.csv](honeyhiveai__typescript-api-client.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **6** | |

<details>
<summary>All 6 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `OPENAPI-FETCH-005` | [dist/util.js:179](https://github.com/honeyhiveai/typescript-api-client/blob/dfa4625e5a70bc4ed9129f2e96e2d25b7b3b18ee/dist/util.js#L179) | Cannot verify openapi-fetch#default fetch |
| 2 | `OPENAPI-FETCH-005` | [src/util.ts:307](https://github.com/honeyhiveai/typescript-api-client/blob/dfa4625e5a70bc4ed9129f2e96e2d25b7b3b18ee/src/util.ts#L307) | Cannot verify openapi-fetch#default fetch |
| 3 | `OPENAPI-FETCH-006` | [dist/util.js:179](https://github.com/honeyhiveai/typescript-api-client/blob/dfa4625e5a70bc4ed9129f2e96e2d25b7b3b18ee/dist/util.js#L179) | Cannot verify openapi-fetch#default bodySerializer |
| 4 | `OPENAPI-FETCH-006` | [src/util.ts:307](https://github.com/honeyhiveai/typescript-api-client/blob/dfa4625e5a70bc4ed9129f2e96e2d25b7b3b18ee/src/util.ts#L307) | Cannot verify openapi-fetch#default bodySerializer |
| 5 | `OPENAPI-FETCH-009` | [dist/util.js:186](https://github.com/honeyhiveai/typescript-api-client/blob/dfa4625e5a70bc4ed9129f2e96e2d25b7b3b18ee/dist/util.js#L186) | A condition decides whether openapi-fetch#default runs |
| 6 | `OPENAPI-FETCH-009` | [src/util.ts:314](https://github.com/honeyhiveai/typescript-api-client/blob/dfa4625e5a70bc4ed9129f2e96e2d25b7b3b18ee/src/util.ts#L314) | A condition decides whether openapi-fetch#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `openapi-fetch` | 0.17.0 | 0 | 6 | 6 | 0 |
| `axios` | 1.22.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **6** | **6** | **0** |

<details>
<summary>Results by rule (5 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 2 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 2 | 0 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 2 | 0 | 0 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 2 | 0 | 0 |
| [`OPENAPI-FETCH-009`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L314-L324) | 0 | 2 | 2 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `axios` found no place to check. This does not mean that their use is correct.

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/honeyhiveai/typescript-api-client.git
cd typescript-api-client
git checkout dfa4625e5a70bc4ed9129f2e96e2d25b7b3b18ee
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

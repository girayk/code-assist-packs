# jacobhumston/roblox-openapi-ts

The scan reported no problems. 3 of the 4 checks stayed open.

| | |
|---|---|
| Project | [jacobhumston/roblox-openapi-ts](https://github.com/jacobhumston/roblox-openapi-ts), "An automatically updated Roblox API client based on their OpenAPI documentation." |
| Commit | [`418631e`](https://github.com/jacobhumston/roblox-openapi-ts/tree/418631e061107e6aaecc177598adb9b861a7b72b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 3 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **4** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [jacobhumston__roblox-openapi-ts.csv](jacobhumston__roblox-openapi-ts.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **3** | |

<details>
<summary>All 3 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `OPENAPI-FETCH-005` | [src/index.ts:12](https://github.com/jacobhumston/roblox-openapi-ts/blob/418631e061107e6aaecc177598adb9b861a7b72b/src/index.ts#L12) | Cannot verify openapi-fetch#default fetch |
| 2 | `OPENAPI-FETCH-006` | [src/index.ts:12](https://github.com/jacobhumston/roblox-openapi-ts/blob/418631e061107e6aaecc177598adb9b861a7b72b/src/index.ts#L12) | Cannot verify openapi-fetch#default bodySerializer |
| 3 | `OPENAPI-FETCH-007` | [src/index.ts:12](https://github.com/jacobhumston/roblox-openapi-ts/blob/418631e061107e6aaecc177598adb9b861a7b72b/src/index.ts#L12) | Cannot verify openapi-fetch#default querySerializer |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `openapi-fetch` | 0.17.0 | 0 | 1 | 3 | 0 |
| **Total** | | **0** | **1** | **3** | **0** |

<details>
<summary>Results by rule (4 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ianvs/prettier-plugin-sort-imports`, `@types/bun`, `@types/node`, `del-cli`, `dts-bundle-generator`, `openapi-typescript`, `prettier`, `typedoc`, `typedoc-plugin-mdn-links`, `typedoc-rhineai-theme`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/jacobhumston/roblox-openapi-ts.git
cd roblox-openapi-ts
git checkout 418631e061107e6aaecc177598adb9b861a7b72b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

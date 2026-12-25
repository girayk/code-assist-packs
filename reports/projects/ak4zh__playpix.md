# ak4zh/playpix

The scan reported no problems. 4 of the 4 checks stayed open.

| | |
|---|---|
| Project | [ak4zh/playpix](https://github.com/ak4zh/playpix) |
| Commit | [`70f4590`](https://github.com/ak4zh/playpix/tree/70f45901265f79ffb90997a9d41df536c4e2646e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 4 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **4** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ak4zh__playpix.csv](ak4zh__playpix.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **4** | |

<details>
<summary>All 4 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `YUP-002` | [utils.ts:23](https://github.com/ak4zh/playpix/blob/70f45901265f79ffb90997a9d41df536c4e2646e/utils.ts#L23) | Unresolved argument of yup#array |
| 2 | `YUP-002` | [utils.ts:59](https://github.com/ak4zh/playpix/blob/70f45901265f79ffb90997a9d41df536c4e2646e/utils.ts#L59) | Unresolved argument of yup#array |
| 3 | `YUP-002` | [utils.ts:65](https://github.com/ak4zh/playpix/blob/70f45901265f79ffb90997a9d41df536c4e2646e/utils.ts#L65) | Unresolved argument of yup#array |
| 4 | `YUP-002` | [utils.ts:69](https://github.com/ak4zh/playpix/blob/70f45901265f79ffb90997a9d41df536c4e2646e/utils.ts#L69) | Unresolved argument of yup#array |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `yup` | 1.0.2 | 0 | 0 | 4 | 0 |
| **Total** | | **0** | **0** | **4** | **0** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`YUP-002`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/array.ts#L193-L198) | 0 | 0 | 4 | 0 |

</details>

## Not covered

- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@grammyjs/auto-retry`, `@grammyjs/parse-mode`, `@grammyjs/runner`, `@grammyjs/transformer-throttler`, `@types/node`, `business-hours.js`, `deta`, `dotenv`, `grammy`, `grammy-middlewares`, `node-cache`, `source-map-support`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ak4zh/playpix.git
cd playpix
git checkout 70f45901265f79ffb90997a9d41df536c4e2646e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# MCJack123/remote.craftos-pc.cc

The scan reported no problems. 3 of the 15 checks stayed open.

| | |
|---|---|
| Project | [MCJack123/remote.craftos-pc.cc](https://github.com/MCJack123/remote.craftos-pc.cc) |
| Commit | [`7c791a3`](https://github.com/MCJack123/remote.craftos-pc.cc/tree/7c791a331d79403505e508408e7501388a7848e9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 3 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 15 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 12 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **15** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MCJack123__remote.craftos-pc.cc.csv](MCJack123__remote.craftos-pc.cc.csv).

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
| 1 | `EXPRESS-005` | [index.ts:172](https://github.com/MCJack123/remote.craftos-pc.cc/blob/7c791a331d79403505e508408e7501388a7848e9/index.ts#L172) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-013` | [index.ts:232](https://github.com/MCJack123/remote.craftos-pc.cc/blob/7c791a331d79403505e508408e7501388a7848e9/index.ts#L232) | Unresolved argument of express#default |
| 3 | `EXPRESS-022` | [index.ts:161](https://github.com/MCJack123/remote.craftos-pc.cc/blob/7c791a331d79403505e508408e7501388a7848e9/index.ts#L161) | Unresolved argument of express#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 12 | 3 | 0 |
| **Total** | | **0** | **12** | **3** | **0** |

<details>
<summary>Results by rule (5 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 1 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 3 | 0 | 0 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 8 | 1 | 0 |

</details>

## Not covered

- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@pm2/io`, `@types/base64-stream`, `@types/ejs`, `@types/express`, `@types/fluent-ffmpeg`, `@types/ws`, `base64-stream`, `ejs`, `express-rate-limit`, `fluent-ffmpeg`, `luamin`, `nodemon`, `prom-client`, `ts-node`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MCJack123/remote.craftos-pc.cc.git
cd remote.craftos-pc.cc
git checkout 7c791a331d79403505e508408e7501388a7848e9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

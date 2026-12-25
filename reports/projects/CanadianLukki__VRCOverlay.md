# CanadianLukki/VRCOverlay

The scan reported no problems. 8 of the 22 checks stayed open.

| | |
|---|---|
| Project | [CanadianLukki/VRCOverlay](https://github.com/CanadianLukki/VRCOverlay) |
| Commit | [`2d4590d`](https://github.com/CanadianLukki/VRCOverlay/tree/2d4590d85f799d08a69bf102e1785f6745740b3d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 4 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 22 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 12 | The code follows the rule |
| Open | 8 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **22** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CanadianLukki__VRCOverlay.csv](CanadianLukki__VRCOverlay.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **8** | |

<details>
<summary>All 8 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-014` | [main.js:118](https://github.com/CanadianLukki/VRCOverlay/blob/2d4590d85f799d08a69bf102e1785f6745740b3d/main.js#L118) | Unresolved argument of express#default |
| 2 | `EXPRESS-014` | [main.js:121](https://github.com/CanadianLukki/VRCOverlay/blob/2d4590d85f799d08a69bf102e1785f6745740b3d/main.js#L121) | Unresolved argument of express#default |
| 3 | `EXPRESS-014` | [main.ts:140](https://github.com/CanadianLukki/VRCOverlay/blob/2d4590d85f799d08a69bf102e1785f6745740b3d/main.ts#L140) | Unresolved argument of express#default |
| 4 | `EXPRESS-014` | [main.ts:144](https://github.com/CanadianLukki/VRCOverlay/blob/2d4590d85f799d08a69bf102e1785f6745740b3d/main.ts#L144) | Unresolved argument of express#default |
| 5 | `EXPRESS-021` | [main.js:118](https://github.com/CanadianLukki/VRCOverlay/blob/2d4590d85f799d08a69bf102e1785f6745740b3d/main.js#L118) | Unresolved argument of express#default |
| 6 | `EXPRESS-021` | [main.js:121](https://github.com/CanadianLukki/VRCOverlay/blob/2d4590d85f799d08a69bf102e1785f6745740b3d/main.js#L121) | Unresolved argument of express#default |
| 7 | `EXPRESS-021` | [main.ts:140](https://github.com/CanadianLukki/VRCOverlay/blob/2d4590d85f799d08a69bf102e1785f6745740b3d/main.ts#L140) | Unresolved argument of express#default |
| 8 | `EXPRESS-021` | [main.ts:144](https://github.com/CanadianLukki/VRCOverlay/blob/2d4590d85f799d08a69bf102e1785f6745740b3d/main.ts#L144) | Unresolved argument of express#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 12 | 8 | 2 |
| **Total** | | **0** | **12** | **8** | **2** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 2 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 2 | 0 | 0 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 4 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 2 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 4 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/express`, `@types/node`, `@types/prompt-sync`, `@yao-pkg/pkg`, `keyv`, `keyv-file`, `prompt-sync`, `typed-emitter`, `typescript`, `vrchat`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CanadianLukki/VRCOverlay.git
cd VRCOverlay
git checkout 2d4590d85f799d08a69bf102e1785f6745740b3d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

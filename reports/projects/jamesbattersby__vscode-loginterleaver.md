# jamesbattersby/vscode-loginterleaver

The scan reported no problems. 3 of the 15 checks stayed open.

| | |
|---|---|
| Project | [jamesbattersby/vscode-loginterleaver](https://github.com/jamesbattersby/vscode-loginterleaver), "Interleave logs - merge logs from different sources in to one time sorted log" |
| Commit | [`07d9a0a`](https://github.com/jamesbattersby/vscode-loginterleaver/tree/07d9a0ab4ba32f230a5154714115d44107e0a557) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 8 JavaScript and TypeScript files, not counting type declarations |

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

Every check is listed in [jamesbattersby__vscode-loginterleaver.csv](jamesbattersby__vscode-loginterleaver.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **3** | |

<details>
<summary>All 3 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-009` | [src/logline.ts:29](https://github.com/jamesbattersby/vscode-loginterleaver/blob/07d9a0ab4ba32f230a5154714115d44107e0a557/src/logline.ts#L29) | A condition decides whether date-fns#parseISO runs |
| 2 | `DATEFNS-011` | [src/logline.ts:26](https://github.com/jamesbattersby/vscode-loginterleaver/blob/07d9a0ab4ba32f230a5154714115d44107e0a557/src/logline.ts#L26) | A condition decides whether date-fns#parse runs |
| 3 | `DATEFNS-011` | [src/logline.ts:33](https://github.com/jamesbattersby/vscode-loginterleaver/blob/07d9a0ab4ba32f230a5154714115d44107e0a557/src/logline.ts#L33) | A condition decides whether date-fns#parse runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `date-fns` | 4.1.0 | 0 | 12 | 3 | 0 |
| **Total** | | **0** | **12** | **3** | **0** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 12 | 1 | 0 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/glob`, `@types/mocha`, `@types/node`, `@types/vscode`, `glob`, `mocha`, `ts-loader`, `tslint`, `typescript`, `vscode-test`, `webpack`, `webpack-cli`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/jamesbattersby/vscode-loginterleaver.git
cd vscode-loginterleaver
git checkout 07d9a0ab4ba32f230a5154714115d44107e0a557
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

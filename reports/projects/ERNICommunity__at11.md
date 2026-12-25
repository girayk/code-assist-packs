# ERNICommunity/at11

The scan reported no problems. 2 of the 12 checks stayed open.

| | |
|---|---|
| Project | [ERNICommunity/at11](https://github.com/ERNICommunity/at11), "Daily lunch menu application" |
| Commit | [`a255ed5`](https://github.com/ERNICommunity/at11/tree/a255ed567525c74dfee315dc7917e30e27f9e30e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 16 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 12 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 7 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **12** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ERNICommunity__at11.csv](ERNICommunity__at11.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-004` | [app.ts:32](https://github.com/ERNICommunity/at11/blob/a255ed567525c74dfee315dc7917e30e27f9e30e/app.ts#L32) | Unresolved argument of express#default |
| 2 | `EXPRESS-007` | [app.ts:69](https://github.com/ERNICommunity/at11/blob/a255ed567525c74dfee315dc7917e30e27f9e30e/app.ts#L69) | A condition decides whether express#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.3.0 | 0 | 4 | 2 | 3 |
| `date-fns` | 4.4.0 | 0 | 3 | 0 | 0 |
| **Total** | | **0** | **7** | **2** | **3** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 2 | 0 | 0 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-004`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L294-L297) | 0 | 0 | 1 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 1 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 1 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@types/express`, `@types/hbs`, `@types/mocha`, `@types/node`, `applicationinsights`, `cheerio`, `eslint`, `eslint-config-prettier`, `globals`, `hbs`, `mocha`, `node-cache`, `prettier`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ERNICommunity/at11.git
cd at11
git checkout a255ed567525c74dfee315dc7917e30e27f9e30e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

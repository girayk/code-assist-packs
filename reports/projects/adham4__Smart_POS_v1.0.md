# adham4/Smart_POS_v1.0

The scan reported no problems.

| | |
|---|---|
| Project | [adham4/Smart_POS_v1.0](https://github.com/adham4/Smart_POS_v1.0) |
| Commit | [`207c48d`](https://github.com/adham4/Smart_POS_v1.0/tree/207c48dd47ce5d9449d80b438d2b6aea75c8e887) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 80 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **2** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [adham4__Smart_POS_v1.0.csv](adham4__Smart_POS_v1.0.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `i18next` | 24.2.3 | 0 | 0 | 0 | 2 |
| `axios` | 1.7.9 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **2** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `i18next` 24.2.3 (rules cover 27.x).
- **No matching code.** The rules for `axios` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 9 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`bcrypt`, `escpos`, `escpos-usb`, `i18next-fs-backend`, `i18next-http-backend`, `i18next-http-middleware`, `moment`, `node-thermal-printer`, `pdfkit`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/adham4/Smart_POS_v1.0.git
cd Smart_POS_v1.0
git checkout 207c48dd47ce5d9449d80b438d2b6aea75c8e887
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# HeeroML/grammy_i18next

The scan reported no problems.

| | |
|---|---|
| Project | [HeeroML/grammy_i18next](https://github.com/HeeroML/grammy_i18next), "Dev-only harness that runs the ./smoke tests under Node and Bun. Not published; the published artifact is the JSR package @heeroml/grammy-i18next (see deno.jsonc)." |
| Commit | [`9916fbd`](https://github.com/HeeroML/grammy_i18next/tree/9916fbde2cce13178ef267507916459c6495ee3d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 50 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 12 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 12 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **12** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [HeeroML__grammy_i18next.csv](HeeroML__grammy_i18next.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `i18next` | 27.1.2 | 0 | 12 | 0 | 0 |
| **Total** | | **0** | **12** | **0** | **0** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 12 | 0 | 0 |

</details>

## Not covered

- **Version not found.** The lock file does not show a usable version of `i18next`, so their rules did not run.
- **No rule pack.** 6 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fluent/bundle`, `@grammyjs/debug`, `@grammyjs/grammy`, `@heeroml/grammy-i18next`, `esbuild`, `grammy`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/HeeroML/grammy_i18next.git
cd grammy_i18next
git checkout 9916fbde2cce13178ef267507916459c6495ee3d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# abozanona/luca

The scan reported no problems.

| | |
|---|---|
| Project | [abozanona/luca](https://github.com/abozanona/luca), "A browser extension to watch movies together" |
| Commit | [`bcd342c`](https://github.com/abozanona/luca/tree/bcd342c4f9a967ce2e4e52580a02d11d24fea1bd) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 40 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 8 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 8 | The rule does not concern this place or the installed version |
| **Total** | **8** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [abozanona__luca.csv](abozanona__luca.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 18.1.0 | 0 | 0 | 0 | 6 |
| `react-dom` | 18.1.0 | 0 | 0 | 0 | 2 |
| `rxjs` | 7.5.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **8** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 3 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 3 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react` 18.1.0 (rules cover 19.x), `react-dom` 18.1.0 (rules cover 19.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 2 bundled or binary files were left out.
- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@babel/preset-env`, `@babel/preset-react`, `@types/chrome`, `@types/react`, `@types/react-dom`, `babel-loader`, `copy-webpack-plugin`, `css-loader`, `css-minimizer-webpack-plugin`, `dotenv`, `html-loader`, `html-webpack-plugin`, `mini-css-extract-plugin`, `node-sass`, `prettier`, `react-router-dom`, `react-toastify`, `sass-loader`, `string-replace-loader`, `style-loader`, `ts-loader`, `typescript`, `watch`, `webpack`, `webpack-cli`, `webpack-merge`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/abozanona/luca.git
cd luca
git checkout bcd342c4f9a967ce2e4e52580a02d11d24fea1bd
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

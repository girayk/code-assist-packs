# madetech/chemist

The scan reported no problems.

| | |
|---|---|
| Project | [madetech/chemist](https://github.com/madetech/chemist), "An opinionated React framework" |
| Commit | [`f335858`](https://github.com/madetech/chemist/tree/f33585822a062ab53655694f6afa82b098ed921c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 60 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 15 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 15 | The rule does not concern this place or the installed version |
| **Total** | **15** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [madetech__chemist.csv](madetech__chemist.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.14.0 | 0 | 0 | 0 | 15 |
| **Total** | | **0** | **0** | **0** | **15** |

<details>
<summary>Results by rule (4 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 12 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.14.0 (rules cover 5.x).
- **No rule pack.** 35 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`babel-cli`, `babel-eslint`, `babel-plugin-add-module-exports`, `babel-plugin-transform-class-properties`, `babel-plugin-transform-decorators-legacy`, `babel-plugin-transform-react-display-name`, `babel-plugin-transform-runtime`, `babel-polyfill`, `babel-preset-es2015`, `babel-preset-react`, `babel-preset-stage-0`, `babel-register`, `chai`, `chalk`, `clean-webpack-plugin`, `commander`, `consolidate`, `ejs`, `eslint`, `eslint-config-airbnb`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react`, `extract-text-webpack-plugin`, `filegen`, `mkdirp`, `mocha`, `piping`, `promise`, `rimraf`, `strip-loader`, `webpack`, `webpack-dev-middleware`, `webpack-hot-middleware`, `webpack-isomorphic-tools`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/madetech/chemist.git
cd chemist
git checkout f33585822a062ab53655694f6afa82b098ed921c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

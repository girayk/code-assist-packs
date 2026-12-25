# the0neWhoKnocks/boilerplate.react.spa.full-server

The scan reported no problems.

| | |
|---|---|
| Project | [the0neWhoKnocks/boilerplate.react.spa.full-server](https://github.com/the0neWhoKnocks/boilerplate.react.spa.full-server), "A boilerplate for creating a SPA in React, with a full server" |
| Commit | [`1e8235e`](https://github.com/the0neWhoKnocks/boilerplate.react.spa.full-server/tree/1e8235ea49baf8a9eda2ab29e751500ace99bc4a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 97 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **3** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [the0neWhoKnocks__boilerplate.react.spa.full-server.csv](the0neWhoKnocks__boilerplate.react.spa.full-server.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.16.3 | 0 | 0 | 0 | 2 |
| `react-dom` | 16.4.1 | 0 | 0 | 0 | 1 |
| `axios` | 0.17.0 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.3 | 0 | 0 | 0 | 0 |
| `react` | 16.4.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **3** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`REACT-DOM-005`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `axios` 0.17.0 (rules cover 1.x), `express` 4.16.3 (rules cover 5.x), `react` 16.4.1 (rules cover 19.x), `react-dom` 16.4.1 (rules cover 19.x).
- **No matching code.** The rules for `cookie-parser` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 67 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@noxx/eslint-config`, `@noxx/react-image-loader`, `@noxx/webpack-tidy-plugin`, `babel-cli`, `babel-core`, `babel-eslint`, `babel-jest`, `babel-loader`, `babel-plugin-dynamic-import-node`, `babel-plugin-import-inspector`, `babel-plugin-syntax-dynamic-import`, `babel-plugin-transform-define`, `babel-plugin-webpack-alias`, `babel-preset-react-app`, `babel-runtime`, `body-parser`, `browser-sync`, `case-sensitive-paths-webpack-plugin`, `classnames`, `cli-table2`, `colors`, `compression`, `compression-webpack-plugin`, `concurrently`, `cpy-cli`, `cross-conf-env`, `cross-env`, `enzyme`, `enzyme-adapter-react-16`, `eslint`, `eslint-config-react-app`, `eslint-loader`, `eslint-plugin-flowtype`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react`, `extend`, `file-loader`, `find-up`, `fs-extra`, `glamor`, `glob`, `import-inspector`, `jest`, `jest-skipped-reporter`, `lodash.some`, `lodash.template`, `nodemon`, `object-assign`, `portscanner`, `promise`, `prop-types`, `react-dev-utils`, `react-loadable`, `react-redux`, `react-router-dom`, `react-waypoint`, `redux`, `redux-thunk`, `reload`, `serialize-javascript`, `simple-progress-webpack-plugin`, `sw-precache-webpack-plugin`, `url-loader`, `webpack`, `webpack-assets-manifest`, `webpack-dev-server`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/the0neWhoKnocks/boilerplate.react.spa.full-server.git
cd boilerplate.react.spa.full-server
git checkout 1e8235ea49baf8a9eda2ab29e751500ace99bc4a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

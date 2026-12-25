# caosrc/geovistoriasob

The scan reported no problems.

| | |
|---|---|
| Project | [caosrc/geovistoriasob](https://github.com/caosrc/geovistoriasob) |
| Commit | [`2ae8fc5`](https://github.com/caosrc/geovistoriasob/tree/2ae8fc546efcf231c5de09f3f027a6317a71ce44) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 44 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 129 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 129 | The rule does not concern this place or the installed version |
| **Total** | **129** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [caosrc__geovistoriasob.csv](caosrc__geovistoriasob.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.22.2, 5.2.1 | 0 | 0 | 0 | 127 |
| `cors` | 2.8.6 | 0 | 0 | 0 | 2 |
| `hono` | 4.12.26 | 0 | 0 | 0 | 0 |
| `pg` | 8.22.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **129** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 4 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 68 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 12 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 40 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.22.2 (rules cover 5.x), `hono` 4.12.26 (rules cover 5.x).
- **No matching code.** The rules for `pg` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@vitejs/plugin-react`, `react`, `react-dom`, `vite`, so their rules did not run.
- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@turf/turf`, `@types/react`, `@types/react-dom`, `chart.js`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `geotiff`, `globals`, `http-proxy-middleware`, `jspdf`, `jszip`, `leaflet`, `maplibre-gl`, `marchingsquares`, `react-chartjs-2`, `react-icons`, `react-leaflet`, `react-router-dom`, `terra-draw`, `three`, `xlsx`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/caosrc/geovistoriasob.git
cd geovistoriasob
git checkout 2ae8fc546efcf231c5de09f3f027a6317a71ce44
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

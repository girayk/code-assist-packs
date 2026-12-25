# netbymatt/ws3kp

The scan reported no problems. 10 of the 12 checks stayed open.

| | |
|---|---|
| Project | [netbymatt/ws3kp](https://github.com/netbymatt/ws3kp), "Welcome to the WeatherStar 4000+ project page!" |
| Commit | [`4d575dc`](https://github.com/netbymatt/ws3kp/tree/4d575dcce42ac686907e723d481f8895c8951f84) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 42 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 12 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 10 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **12** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [netbymatt__ws3kp.csv](netbymatt__ws3kp.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| **Total** | **10** | |

<details>
<summary>All 10 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-001` | [index.mjs:41](https://github.com/netbymatt/ws3kp/blob/4d575dcce42ac686907e723d481f8895c8951f84/index.mjs#L41) | A condition decides whether express#default.static runs |
| 2 | `EXPRESS-001` | [index.mjs:47](https://github.com/netbymatt/ws3kp/blob/4d575dcce42ac686907e723d481f8895c8951f84/index.mjs#L47) | A condition decides whether express#default.static runs |
| 3 | `EXPRESS-005` | [index.mjs:41](https://github.com/netbymatt/ws3kp/blob/4d575dcce42ac686907e723d481f8895c8951f84/index.mjs#L41) | A condition decides whether express#default runs |
| 4 | `EXPRESS-005` | [index.mjs:42](https://github.com/netbymatt/ws3kp/blob/4d575dcce42ac686907e723d481f8895c8951f84/index.mjs#L42) | A condition decides whether express#default runs |
| 5 | `EXPRESS-005` | [index.mjs:48](https://github.com/netbymatt/ws3kp/blob/4d575dcce42ac686907e723d481f8895c8951f84/index.mjs#L48) | A condition decides whether express#default runs |
| 6 | `EXPRESS-019` | [index.mjs:41](https://github.com/netbymatt/ws3kp/blob/4d575dcce42ac686907e723d481f8895c8951f84/index.mjs#L41) | A condition decides whether express#default.static runs |
| 7 | `EXPRESS-019` | [index.mjs:47](https://github.com/netbymatt/ws3kp/blob/4d575dcce42ac686907e723d481f8895c8951f84/index.mjs#L47) | A condition decides whether express#default.static runs |
| 8 | `EXPRESS-022` | [index.mjs:45](https://github.com/netbymatt/ws3kp/blob/4d575dcce42ac686907e723d481f8895c8951f84/index.mjs#L45) | A condition decides whether express#default runs |
| 9 | `EXPRESS-022` | [index.mjs:46](https://github.com/netbymatt/ws3kp/blob/4d575dcce42ac686907e723d481f8895c8951f84/index.mjs#L46) | A condition decides whether express#default runs |
| 10 | `EXPRESS-022` | [index.mjs:47](https://github.com/netbymatt/ws3kp/blob/4d575dcce42ac686907e723d481f8895c8951f84/index.mjs#L47) | A condition decides whether express#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 0 | 10 | 2 |
| **Total** | | **0** | **0** | **10** | **2** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 2 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 3 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 2 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 3 | 0 |

</details>

## Not covered

- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-cloudfront`, `@eslint/eslintrc`, `del`, `dotenv`, `ejs`, `eslint`, `eslint-config-airbnb-base`, `eslint-plugin-import`, `gulp`, `gulp-awspublish`, `gulp-concat`, `gulp-ejs`, `gulp-html-minifier-terser`, `gulp-rename`, `gulp-s3-uploader`, `gulp-sass`, `gulp-terser`, `luxon`, `nosleep.js`, `sass`, `suncalc`, `swiped-events`, `terser-webpack-plugin`, `webpack`, `webpack-stream`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/netbymatt/ws3kp.git
cd ws3kp
git checkout 4d575dcce42ac686907e723d481f8895c8951f84
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

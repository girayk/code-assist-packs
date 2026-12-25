# cityssm/attendance-tracking

The scan reported no problems. 18 of the 216 checks stayed open.

| | |
|---|---|
| Project | [cityssm/attendance-tracking](https://github.com/cityssm/attendance-tracking), "Track Your Employee Absences, Call Outs, and more!" |
| Commit | [`edbda7f`](https://github.com/cityssm/attendance-tracking/tree/edbda7feaacd4e28ac5c61457b91b58db2de8d34) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 388 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 216 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 164 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 34 | The rule does not concern this place or the installed version |
| **Total** | **216** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cityssm__attendance-tracking.csv](cityssm__attendance-tracking.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [app.js:59](https://github.com/cityssm/attendance-tracking/blob/edbda7feaacd4e28ac5c61457b91b58db2de8d34/app.js#L59) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [app.js:61](https://github.com/cityssm/attendance-tracking/blob/edbda7feaacd4e28ac5c61457b91b58db2de8d34/app.js#L61) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [app.js:62](https://github.com/cityssm/attendance-tracking/blob/edbda7feaacd4e28ac5c61457b91b58db2de8d34/app.js#L62) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [app.js:64](https://github.com/cityssm/attendance-tracking/blob/edbda7feaacd4e28ac5c61457b91b58db2de8d34/app.js#L64) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [app.js:65](https://github.com/cityssm/attendance-tracking/blob/edbda7feaacd4e28ac5c61457b91b58db2de8d34/app.js#L65) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [app.js:66](https://github.com/cityssm/attendance-tracking/blob/edbda7feaacd4e28ac5c61457b91b58db2de8d34/app.js#L66) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [app.js:138](https://github.com/cityssm/attendance-tracking/blob/edbda7feaacd4e28ac5c61457b91b58db2de8d34/app.js#L138) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [app.js:152](https://github.com/cityssm/attendance-tracking/blob/edbda7feaacd4e28ac5c61457b91b58db2de8d34/app.js#L152) | A condition decides whether express#default runs |
| 9 | `EXPRESS-005` | [app.ts:105](https://github.com/cityssm/attendance-tracking/blob/edbda7feaacd4e28ac5c61457b91b58db2de8d34/app.ts#L105) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-005` | [app.ts:108](https://github.com/cityssm/attendance-tracking/blob/edbda7feaacd4e28ac5c61457b91b58db2de8d34/app.ts#L108) | Unresolved condition argument of express#default |
| 11 | `EXPRESS-005` | [app.ts:113](https://github.com/cityssm/attendance-tracking/blob/edbda7feaacd4e28ac5c61457b91b58db2de8d34/app.ts#L113) | Unresolved condition argument of express#default |
| 12 | `EXPRESS-005` | [app.ts:119](https://github.com/cityssm/attendance-tracking/blob/edbda7feaacd4e28ac5c61457b91b58db2de8d34/app.ts#L119) | Unresolved condition argument of express#default |
| 13 | `EXPRESS-005` | [app.ts:126](https://github.com/cityssm/attendance-tracking/blob/edbda7feaacd4e28ac5c61457b91b58db2de8d34/app.ts#L126) | Unresolved condition argument of express#default |
| 14 | `EXPRESS-005` | [app.ts:133](https://github.com/cityssm/attendance-tracking/blob/edbda7feaacd4e28ac5c61457b91b58db2de8d34/app.ts#L133) | Unresolved condition argument of express#default |
| 15 | `EXPRESS-005` | [app.ts:266](https://github.com/cityssm/attendance-tracking/blob/edbda7feaacd4e28ac5c61457b91b58db2de8d34/app.ts#L266) | Unresolved condition argument of express#default |
| 16 | `EXPRESS-005` | [app.ts:283](https://github.com/cityssm/attendance-tracking/blob/edbda7feaacd4e28ac5c61457b91b58db2de8d34/app.ts#L283) | A condition decides whether express#default runs |
| 17 | `EXPRESS-022` | [app.js:134](https://github.com/cityssm/attendance-tracking/blob/edbda7feaacd4e28ac5c61457b91b58db2de8d34/app.js#L134) | A condition decides whether express#default runs |
| 18 | `EXPRESS-022` | [app.ts:261](https://github.com/cityssm/attendance-tracking/blob/edbda7feaacd4e28ac5c61457b91b58db2de8d34/app.ts#L261) | A condition decides whether express#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.3.0 | 0 | 163 | 18 | 34 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **164** | **18** | **34** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 12 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 22 | 16 | 10 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 2 | 0 | 4 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 6 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 2 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 12 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 122 | 2 | 0 |

</details>

## Not covered

- **No rule pack.** 61 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cityssm/ad-web-auth-connector`, `@cityssm/avanti-api`, `@cityssm/bulma-a11y`, `@cityssm/bulma-js`, `@cityssm/bulma-sticky-table`, `@cityssm/bulma-webapp-css`, `@cityssm/bulma-webapp-js`, `@cityssm/configurator`, `@cityssm/express-abuse-points`, `@cityssm/fa-glow`, `@cityssm/mssql-multi-pool`, `@cityssm/simple-fa5-checkbox`, `@cityssm/utils-datetime`, `@cypress/webpack-batteries-included-preprocessor`, `@fortawesome/fontawesome-free`, `@types/activedirectory2`, `@types/compression`, `@types/cookie-parser`, `@types/csurf`, `@types/debug`, `@types/ejs`, `@types/express`, `@types/express-session`, `@types/gulp`, `@types/gulp-sass`, `@types/http-errors`, `@types/mssql`, `@types/node-windows`, `@types/papaparse`, `@types/session-file-store`, `activedirectory2`, `bulma`, `bulma-divider`, `bulma-helpers`, `bulma-steps`, `bulma-switch`, `bulma-tooltip`, `camelcase`, `compression`, `cross-env`, `csurf`, `cypress`, `cypress-axe`, `debug`, `ejs`, `eslint-config-cityssm`, `exit-hook`, `express-rate-limit`, `express-session`, `gulp`, `gulp-sass`, `http-errors`, `mssql`, `nodemon`, `papaparse`, `prettier-config-cityssm`, `sass`, `session-file-store`, `set-interval-async`, `uuid`, `webpack`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cityssm/attendance-tracking.git
cd attendance-tracking
git checkout edbda7feaacd4e28ac5c61457b91b58db2de8d34
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

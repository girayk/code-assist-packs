# cityssm/lottery-licence-manager

The scan reported no problems. 12 of the 274 checks stayed open.

| | |
|---|---|
| Project | [cityssm/lottery-licence-manager](https://github.com/cityssm/lottery-licence-manager) |
| Commit | [`d6abef1`](https://github.com/cityssm/lottery-licence-manager/tree/d6abef1526577f1d445bb300340f7c95cc183726) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 539 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 274 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 226 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 36 | The rule does not concern this place or the installed version |
| **Total** | **274** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cityssm__lottery-licence-manager.csv](cityssm__lottery-licence-manager.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [app.js:58](https://github.com/cityssm/lottery-licence-manager/blob/d6abef1526577f1d445bb300340f7c95cc183726/app.js#L58) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [app.js:59](https://github.com/cityssm/lottery-licence-manager/blob/d6abef1526577f1d445bb300340f7c95cc183726/app.js#L59) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [app.js:60](https://github.com/cityssm/lottery-licence-manager/blob/d6abef1526577f1d445bb300340f7c95cc183726/app.js#L60) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [app.js:61](https://github.com/cityssm/lottery-licence-manager/blob/d6abef1526577f1d445bb300340f7c95cc183726/app.js#L61) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [app.js:62](https://github.com/cityssm/lottery-licence-manager/blob/d6abef1526577f1d445bb300340f7c95cc183726/app.js#L62) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [app.js:120](https://github.com/cityssm/lottery-licence-manager/blob/d6abef1526577f1d445bb300340f7c95cc183726/app.js#L120) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [app.ts:95](https://github.com/cityssm/lottery-licence-manager/blob/d6abef1526577f1d445bb300340f7c95cc183726/app.ts#L95) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [app.ts:97](https://github.com/cityssm/lottery-licence-manager/blob/d6abef1526577f1d445bb300340f7c95cc183726/app.ts#L97) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [app.ts:102](https://github.com/cityssm/lottery-licence-manager/blob/d6abef1526577f1d445bb300340f7c95cc183726/app.ts#L102) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-005` | [app.ts:107](https://github.com/cityssm/lottery-licence-manager/blob/d6abef1526577f1d445bb300340f7c95cc183726/app.ts#L107) | Unresolved condition argument of express#default |
| 11 | `EXPRESS-005` | [app.ts:112](https://github.com/cityssm/lottery-licence-manager/blob/d6abef1526577f1d445bb300340f7c95cc183726/app.ts#L112) | Unresolved condition argument of express#default |
| 12 | `EXPRESS-005` | [app.ts:214](https://github.com/cityssm/lottery-licence-manager/blob/d6abef1526577f1d445bb300340f7c95cc183726/app.ts#L214) | Unresolved condition argument of express#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 225 | 12 | 36 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **226** | **12** | **36** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 10 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 24 | 12 | 14 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 2 | 0 | 4 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 6 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 2 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 10 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 184 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 51 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cityssm/agco-break-open-ticket-types`, `@cityssm/bulma-js`, `@cityssm/bulma-webapp-css`, `@cityssm/bulma-webapp-js`, `@cityssm/date-diff`, `@cityssm/expressjs-server-js`, `@cityssm/pdf-puppeteer`, `@fortawesome/fontawesome-free`, `@types/activedirectory2`, `@types/bcrypt`, `@types/better-sqlite3`, `@types/compression`, `@types/cookie-parser`, `@types/csurf`, `@types/debug`, `@types/ejs`, `@types/express`, `@types/express-session`, `@types/gulp`, `@types/gulp-changed`, `@types/gulp-concat`, `@types/gulp-minify`, `@types/http-errors`, `@types/mocha`, `@types/node-windows`, `@types/session-file-store`, `activedirectory2`, `bcrypt`, `better-sqlite3`, `compression`, `cross-env`, `csurf`, `cypress`, `cypress-axe`, `debug`, `ejs`, `eslint-config-cityssm`, `exit-hook`, `express-rate-limit`, `express-session`, `gulp`, `gulp-changed`, `gulp-concat`, `gulp-minify`, `gulp-sass`, `http-errors`, `libphonenumber-js`, `nodemon`, `prettier-config-cityssm`, `sass`, `session-file-store`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cityssm/lottery-licence-manager.git
cd lottery-licence-manager
git checkout d6abef1526577f1d445bb300340f7c95cc183726
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# cityssm/EMILE

The scan reported no problems. 22 of the 215 checks stayed open.

| | |
|---|---|
| Project | [cityssm/EMILE](https://github.com/cityssm/EMILE), "EMILE (Energy Monitoring in Less Effort) - An application to aggregate energy consumption data across several municipal assets and report usage to monitor and manage emissions. Makes bringing together" |
| Commit | [`26c5962`](https://github.com/cityssm/EMILE/tree/26c59621662ab9d200624dd75f618949547d1631) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 350 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 215 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 151 | The code follows the rule |
| Open | 22 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 42 | The rule does not concern this place or the installed version |
| **Total** | **215** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cityssm__EMILE.csv](cityssm__EMILE.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 20 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **22** | |

<details>
<summary>All 22 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [app.js:63](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/app.js#L63) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [app.js:64](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/app.js#L64) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [app.js:65](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/app.js#L65) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [app.js:66](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/app.js#L66) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [app.js:67](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/app.js#L67) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [app.js:68](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/app.js#L68) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [app.js:69](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/app.js#L69) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [app.js:113](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/app.js#L113) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [app.js:120](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/app.js#L120) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-005` | [app.ts:112](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/app.ts#L112) | Unresolved condition argument of express#default |
| 11 | `EXPRESS-005` | [app.ts:114](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/app.ts#L114) | Unresolved condition argument of express#default |
| 12 | `EXPRESS-005` | [app.ts:119](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/app.ts#L119) | Unresolved condition argument of express#default |
| 13 | `EXPRESS-005` | [app.ts:124](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/app.ts#L124) | Unresolved condition argument of express#default |
| 14 | `EXPRESS-005` | [app.ts:131](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/app.ts#L131) | Unresolved condition argument of express#default |
| 15 | `EXPRESS-005` | [app.ts:138](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/app.ts#L138) | Unresolved condition argument of express#default |
| 16 | `EXPRESS-005` | [app.ts:143](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/app.ts#L143) | Unresolved condition argument of express#default |
| 17 | `EXPRESS-005` | [app.ts:220](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/app.ts#L220) | Unresolved condition argument of express#default |
| 18 | `EXPRESS-005` | [app.ts:235](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/app.ts#L235) | Unresolved condition argument of express#default |
| 19 | `EXPRESS-022` | [app.js:116](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/app.js#L116) | A condition decides whether express#default runs |
| 20 | `EXPRESS-022` | [app.ts:230](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/app.ts#L230) | A condition decides whether express#default runs |
| 21 | `EXPRESS-022` | [routes/data.js:12](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/routes/data.js#L12) | Unresolved argument of express#Router |
| 22 | `EXPRESS-022` | [routes/data.ts:16](https://github.com/cityssm/EMILE/blob/26c59621662ab9d200624dd75f618949547d1631/routes/data.ts#L16) | Unresolved argument of express#Router |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.1.0 | 0 | 133 | 22 | 42 |
| `multer` | 2.0.2 | 0 | 17 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **151** | **22** | **42** |

<details>
<summary>Results by rule (19 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 16 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 22 | 18 | 14 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 2 | 0 | 4 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 6 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 2 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 16 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 88 | 4 | 0 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 2 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 2 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 2 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 65 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cityssm/ad-web-auth-connector`, `@cityssm/bulma-a11y`, `@cityssm/bulma-js`, `@cityssm/bulma-sticky-table`, `@cityssm/bulma-webapp-js`, `@cityssm/express-abuse-points`, `@cityssm/fa-glow`, `@cityssm/font-awesome-v5-iconclasses`, `@cityssm/green-button-parser`, `@cityssm/green-button-subscriber`, `@cityssm/is-private-network-address`, `@cityssm/utils-datetime`, `@cypress/webpack-batteries-included-preprocessor`, `@dr.pogodin/csurf`, `@fortawesome/fontawesome-free`, `@types/activedirectory2`, `@types/better-sqlite3`, `@types/compression`, `@types/cookie-parser`, `@types/debug`, `@types/ejs`, `@types/express`, `@types/express-session`, `@types/gulp`, `@types/gulp-changed`, `@types/gulp-minify`, `@types/gulp-sass`, `@types/http-errors`, `@types/mocha`, `@types/multer`, `@types/node-windows`, `@types/papaparse`, `@types/session-file-store`, `activedirectory2`, `better-sqlite3`, `bulma`, `bulma-tooltip`, `chart.js`, `chokidar`, `compression`, `cross-env`, `cypress`, `cypress-axe`, `debug`, `ejs`, `eslint-config-cityssm`, `excel-date-to-js`, `exit-hook`, `express-rate-limit`, `express-session`, `gulp`, `gulp-changed`, `gulp-minify`, `gulp-sass`, `http-errors`, `node-cache`, `nodemon`, `papaparse`, `prettier-config-cityssm`, `sass`, `session-file-store`, `set-interval-async`, `uuid`, `webpack`, `xlsx`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cityssm/EMILE.git
cd EMILE
git checkout 26c59621662ab9d200624dd75f618949547d1631
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

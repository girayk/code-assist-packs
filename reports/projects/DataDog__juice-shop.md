# DataDog/juice-shop

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [DataDog/juice-shop](https://github.com/DataDog/juice-shop), "Probably the most modern and sophisticated insecure web application" |
| Commit | [`a45afe2`](https://github.com/DataDog/juice-shop/tree/a45afe2f89e0e0b6e288b8edaed4a886e7e2f0ed) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-24 |
| Source files | 517 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 261 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 9 | The code follows the rule |
| Open | 5 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 245 | The rule does not concern this place or the installed version |
| **Total** | **261** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DataDog__juice-shop.csv](DataDog__juice-shop.csv).

## Findings

### 1. Warning: `SEQUELIZE-002`, 2 places

| | |
|---|---|
| Rule | `SEQUELIZE-002` ([source](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L605-L619)) |
| Severity | Warning |
| Library | `sequelize` 6.37.7 |
| Review | Confirmed by reading the code |

**Problem.** sequelize.query() sends the SQL text to the database as given: only values that arrive through options.replacements or options.bind are escaped. Runtime values interpolated into the string reach the server verbatim.

**Fix.** Use bind or replacements instead of interpolation, for example sequelize.query('SELECT * FROM users WHERE id = $1', { bind: [id] }).

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **5** | |

<details>
<summary>All 5 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SEQUELIZE-002` | [routes/login.ts:69](https://github.com/DataDog/juice-shop/blob/a45afe2f89e0e0b6e288b8edaed4a886e7e2f0ed/routes/login.ts#L69) | A condition decides whether sequelize#default runs |
| 2 | `SEQUELIZE-007` | [routes/login.ts:69](https://github.com/DataDog/juice-shop/blob/a45afe2f89e0e0b6e288b8edaed4a886e7e2f0ed/routes/login.ts#L69) | A condition decides whether sequelize#default runs |
| 3 | `SEQUELIZE-008` | [routes/login.ts:38](https://github.com/DataDog/juice-shop/blob/a45afe2f89e0e0b6e288b8edaed4a886e7e2f0ed/routes/login.ts#L38) | Cannot verify sequelize#default replacements |
| 4 | `SEQUELIZE-008` | [routes/login.ts:69](https://github.com/DataDog/juice-shop/blob/a45afe2f89e0e0b6e288b8edaed4a886e7e2f0ed/routes/login.ts#L69) | A condition decides whether sequelize#default runs |
| 5 | `SEQUELIZE-008` | [routes/search.ts:23](https://github.com/DataDog/juice-shop/blob/a45afe2f89e0e0b6e288b8edaed4a886e7e2f0ed/routes/search.ts#L23) | Cannot verify sequelize#default replacements |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.21.2 | 0 | 0 | 0 | 164 |
| `jsonwebtoken` | 0.4.0 | 0 | 0 | 0 | 49 |
| `sequelize` | 6.37.7 | 2 | 6 | 5 | 7 |
| `multer` | 1.4.5-lts.2 | 0 | 0 | 0 | 17 |
| `cors` | 2.8.5 | 0 | 1 | 0 | 4 |
| `socket.io` | 3.1.2 | 0 | 0 | 0 | 3 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `helmet` | 4.6.0 | 0 | 0 | 0 | 1 |
| `mysql2` | 3.15.3 | 0 | 1 | 0 | 0 |
| **Total** | | **2** | **9** | **5** | **245** |

<details>
<summary>Results by rule (49 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 2 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 2 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 53 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 106 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 0 | 0 | 2 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 0 | 2 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 0 | 4 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 4 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 0 | 0 | 1 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 0 | 2 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 0 | 2 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 0 | 2 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 0 | 4 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 4 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 0 | 2 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 0 | 2 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 4 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 4 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 0 | 2 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 4 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 4 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 0 | 0 | 1 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 0 | 0 | 2 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 0 | 0 | 2 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 2 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 2 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 2 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 2 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 0 | 0 | 2 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 0 | 0 | 2 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-001`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/package.json#L41-L43) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-002`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L605-L619) | 2 | 1 | 1 | 0 |
| [`SEQUELIZE-003`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L535-L540) | 0 | 4 | 0 | 0 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-007`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L607-L609) | 0 | 0 | 1 | 3 |
| [`SEQUELIZE-008`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L585-L591) | 0 | 0 | 3 | 1 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 0 | 1 |
| [`SOCKETIO-002`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket.ts#L235-L245) | 0 | 0 | 0 | 2 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.21.2 (rules cover 5.x), `helmet` 4.6.0 (rules cover 9.x), `jsonwebtoken` 0.4.0 (rules cover 9.x), `multer` 1.4.5-lts.2 (rules cover 2.x), `socket.io` 3.1.2 (rules cover 4.x).
- **Version not found.** The lock file does not show a usable version of `rxjs`, so their rules did not run.
- **No rule pack.** 199 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular-devkit/build-angular`, `@angular-eslint/builder`, `@angular-material-extensions/password-strength`, `@angular/animations`, `@angular/cdk`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/flex-layout`, `@angular/forms`, `@angular/http`, `@angular/language-service`, `@angular/material`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/router`, `@fortawesome/fontawesome-svg-core`, `@fortawesome/free-brands-svg-icons`, `@fortawesome/free-regular-svg-icons`, `@fortawesome/free-solid-svg-icons`, `@istanbuljs/nyc-config-typescript`, `@nguniversal/express-engine`, `@ngx-translate/core`, `@ngx-translate/http-loader`, `@types/chai`, `@types/chai-as-promised`, `@types/compression`, `@types/config`, `@types/cookie-parser`, `@types/cors`, `@types/cross-spawn`, `@types/download`, `@types/errorhandler`, `@types/express`, `@types/express-jwt`, `@types/express-serve-static-core`, `@types/file-saver`, `@types/frisby`, `@types/fs-extra`, `@types/glob`, `@types/graceful-fs`, `@types/i18n`, `@types/jasmine`, `@types/jasminewd2`, `@types/jest`, `@types/js-yaml`, `@types/jsonwebtoken`, `@types/jws`, `@types/jwt-decode`, `@types/mocha`, `@types/morgan`, `@types/multer`, `@types/node`, `@types/on-finished`, `@types/pdfkit`, `@types/portscanner`, `@types/pug`, `@types/request`, `@types/sanitize-html`, `@types/semver`, `@types/sequelize`, `@types/serve-index`, `@types/sinon`, `@types/sinon-chai`, `@types/socket.io`, `@types/socket.io-client`, `@types/swagger-ui-express`, `@types/unzipper`, `@types/validator`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/eslint-plugin-tslint`, `@typescript-eslint/parser`, `anuglar2-qrcode`, `body-parser`, `canvas-confetti`, `chai`, `chai-as-promised`, `check-dependencies`, `clarinet`, `codelyzer`, `colors`, `compression`, `concurrently`, `config`, `core-js`, `cross-spawn`, `cypress`, `dd-trace`, `dottie`, `download`, `errorhandler`, `eslint`, `eslint-config-prettier`, `eslint-config-standard-with-typescript`, `eslint-plugin-import`, `eslint-plugin-jsdoc`, `eslint-plugin-node`, `eslint-plugin-promise`, `eslint-plugin-standard`, `exif`, `express-ipfilter`, `express-jwt`, `express-rate-limit`, `express-robots-txt`, `express-security.txt`, `feature-policy`, `file-saver`, `file-stream-rotator`, `file-type`, `filesniffer`, `finale-rest`, `flag-icons`, `font-mfizz`, `frisby`, `fs-extra`, `fuzzball`, `glob`, `graceful-fs`, `grunt`, `grunt-cli`, `grunt-contrib-compress`, `grunt-replace-json`, `hashids`, `hbs`, `html-entities`, `http-server`, `i18n`, `is-docker`, `is-gitpod`, `is-heroku`, `is-windows`, `jasmine`, `jasmine-core`, `jasmine-reporters`, `jasmine-spec-reporter`, `jest`, `js-yaml`, `jssha`, `juicy-chat-bot`, `jwt-decode`, `karma`, `karma-chrome-launcher`, `karma-coverage`, `karma-jasmine`, `karma-jasmine-html-reporter`, `libxmljs2`, `marsdb`, `material-icons`, `mocha`, `morgan`, `ng-mat-search-bar`, `ng-simple-slideshow`, `ng2-file-upload`, `ngx-clipboard`, `ngx-cookie`, `ngx-highlightjs`, `ngx-spinner`, `ngx-text-diff`, `ngx-window-token`, `node-fetch`, `node-pre-gyp`, `notevil`, `nyc`, `on-finished`, `otplib`, `pdfkit`, `portscanner`, `prom-client`, `pug`, `replace`, `request`, `sanitize-filename`, `sanitize-html`, `sass`, `semver`, `serve-index`, `shelljs`, `sinon`, `sinon-chai`, `snarkdown`, `socket.io-client`, `source-map-support`, `sqlite3`, `stylelint`, `stylelint-config-sass-guidelines`, `stylelint-scss`, `svg-captcha`, `swagger-ui-express`, `ts-jest`, `ts-node`, `ts-node-dev`, `typescript`, `unzipper`, `winston`, `yaml-schema-validator`, `z85`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DataDog/juice-shop.git
cd juice-shop
git checkout a45afe2f89e0e0b6e288b8edaed4a886e7e2f0ed
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

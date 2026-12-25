# permacommons/lib.reviews

The scan reported no problems. 38 of the 615 checks stayed open.

| | |
|---|---|
| Project | [permacommons/lib.reviews](https://github.com/permacommons/lib.reviews) |
| Commit | [`0a199b3`](https://github.com/permacommons/lib.reviews/tree/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 180 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 615 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 566 | The code follows the rule |
| Open | 38 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 11 | The rule does not concern this place or the installed version |
| **Total** | **615** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [permacommons__lib.reviews.csv](permacommons__lib.reviews.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 34 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **38** | |

<details>
<summary>All 38 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [app.ts:184](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/app.ts#L184) | A condition decides whether express#default runs |
| 2 | `EXPRESS-005` | [app.ts:186](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/app.ts#L186) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [app.ts:200](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/app.ts#L200) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [app.ts:214](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/app.ts#L214) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [app.ts:272](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/app.ts#L272) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [app.ts:294](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/app.ts#L294) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [app.ts:298](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/app.ts#L298) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [app.ts:299](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/app.ts#L299) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [app.ts:300](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/app.ts#L300) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-005` | [app.ts:301](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/app.ts#L301) | Unresolved condition argument of express#default |
| 11 | `EXPRESS-005` | [app.ts:302](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/app.ts#L302) | Unresolved condition argument of express#default |
| 12 | `EXPRESS-005` | [app.ts:303](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/app.ts#L303) | Unresolved condition argument of express#default |
| 13 | `EXPRESS-005` | [app.ts:304](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/app.ts#L304) | Unresolved condition argument of express#default |
| 14 | `EXPRESS-005` | [app.ts:305](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/app.ts#L305) | Unresolved condition argument of express#default |
| 15 | `EXPRESS-005` | [app.ts:306](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/app.ts#L306) | Unresolved condition argument of express#default |
| 16 | `EXPRESS-005` | [app.ts:308](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/app.ts#L308) | Unresolved condition argument of express#default |
| 17 | `EXPRESS-007` | [routes/api.ts:44](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/api.ts#L44) | A condition decides whether express#Router runs |
| 18 | `EXPRESS-007` | [routes/api.ts:54](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/api.ts#L54) | A condition decides whether express#Router runs |
| 19 | `EXPRESS-007` | [routes/api.ts:63](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/api.ts#L63) | A condition decides whether express#Router runs |
| 20 | `EXPRESS-014` | [routes/uploads.ts:531](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/uploads.ts#L531) | Unresolved argument of express#Router |
| 21 | `EXPRESS-021` | [routes/uploads.ts:531](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/uploads.ts#L531) | Unresolved argument of express#Router |
| 22 | `EXPRESS-022` | [app.ts:335](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/app.ts#L335) | Unresolved argument of express#default |
| 23 | `EXPRESS-022` | [routes/actions.ts:344](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/actions.ts#L344) | Unresolved argument of express#Router |
| 24 | `EXPRESS-022` | [routes/actions.ts:431](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/actions.ts#L431) | Unresolved argument of express#Router |
| 25 | `EXPRESS-022` | [routes/actions.ts:589](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/actions.ts#L589) | Unresolved argument of express#Router |
| 26 | `EXPRESS-022` | [routes/api.ts:18](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/api.ts#L18) | Unresolved argument of express#Router |
| 27 | `EXPRESS-022` | [routes/api.ts:20](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/api.ts#L20) | Unresolved argument of express#Router |
| 28 | `EXPRESS-022` | [routes/api.ts:23](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/api.ts#L23) | Unresolved argument of express#Router |
| 29 | `EXPRESS-022` | [routes/users.ts:7](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/users.ts#L7) | Unresolved argument of express#Router |
| 30 | `EXPRESS-022` | [routes/users.ts:9](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/users.ts#L9) | Unresolved argument of express#Router |
| 31 | `EXPRESS-022` | [routes/users.ts:11](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/users.ts#L11) | Unresolved argument of express#Router |
| 32 | `EXPRESS-022` | [routes/users.ts:13](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/users.ts#L13) | Unresolved argument of express#Router |
| 33 | `EXPRESS-022` | [routes/users.ts:15](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/users.ts#L15) | Unresolved argument of express#Router |
| 34 | `MULTER-004` | [routes/handlers/action-handler.ts:197](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/handlers/action-handler.ts#L197) | Cannot verify multer#default limits.fileSize |
| 35 | `MULTER-004` | [routes/uploads.ts:227](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/uploads.ts#L227) | Cannot verify multer#default limits.fileSize |
| 36 | `MULTER-009` | [routes/uploads.ts:227](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/uploads.ts#L227) | Cannot verify multer#default fileFilter |
| 37 | `PASSPORT-004` | [routes/actions.ts:391](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/actions.ts#L391) | Cannot verify passport#default.authenticate session, keepSessionInfo, failWithError, authInfo |
| 38 | `PASSPORT-005` | [routes/actions.ts:391](https://github.com/permacommons/lib.reviews/blob/0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73/routes/actions.ts#L391) | Cannot verify passport#default.authenticate successRedirect, failureRedirect |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.1.4 | 0 | 344 | 0 | 0 |
| `express` | 5.2.1 | 0 | 82 | 33 | 11 |
| `zod` | 4.6.6 | 0 | 119 | 0 | 0 |
| `multer` | 2.5.0 | 0 | 14 | 3 | 0 |
| `passport` | 0.7.0 | 0 | 4 | 2 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `pg` | 8.17.2 | 0 | 1 | 0 | 0 |
| `vite` | 8.1.6 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **566** | **38** | **11** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 2 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 23 | 16 | 4 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 3 | 3 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 2 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 2 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 2 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 1 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 0 | 1 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 52 | 12 | 0 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 2 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 2 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 2 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 2 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 1 | 1 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PASSPORT-002`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L180-L183) | 0 | 1 | 0 | 0 |
| [`PASSPORT-003`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L57-L66) | 0 | 1 | 0 | 0 |
| [`PASSPORT-004`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L32-L35) | 0 | 0 | 1 | 0 |
| [`PASSPORT-005`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L147-L149) | 0 | 0 | 1 | 0 |
| [`PASSPORT-006`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/initialize.js#L48-L63) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 8 | 0 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 38 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 31 | 0 | 0 |
| [`SUPERTEST-006`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88) | 0 | 75 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 83 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 108 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 20 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 20 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 15 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 57 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 97 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@fortawesome/fontawesome-free`, `@picocss/pico`, `@types/body-parser`, `@types/compression`, `@types/connect-pg-simple`, `@types/cookie-parser`, `@types/debug`, `@types/elasticsearch`, `@types/entities`, `@types/escape-html`, `@types/express`, `@types/express-session`, `@types/express-useragent`, `@types/hbs`, `@types/i18n`, `@types/is-uuid`, `@types/jquery`, `@types/markdown-it`, `@types/markdown-it-container`, `@types/morgan`, `@types/node`, `@types/passport`, `@types/passport-local`, `@types/pg`, `@types/serve-favicon`, `@types/serve-index`, `@types/sprintf-js`, `@types/superagent`, `@types/supertest`, `ava`, `bcrypt`, `body-parser`, `chalk`, `cldr-localenames-full`, `compression`, `config`, `connect-pg-simple`, `csrf-csrf`, `debug`, `dependency-cruiser`, `elasticsearch`, `entities`, `es6-promise`, `esbuild`, `escape-html`, `expect-type`, `express-rate-limit`, `express-session`, `express-useragent`, `fast-glob`, `file-type`, `form-data`, `hbs`, `hbs-utils`, `helmet-csp`, `i18n`, `irc-upd`, `is-svg`, `is-uuid`, `jquery`, `jquery-modal`, `jquery-powertip`, `jsdom`, `jsonfile`, `linkify-html`, `linkifyjs`, `mailgun.js`, `markdown-it`, `markdown-it-container`, `markdown-it-html5-media`, `morgan`, `nock`, `passport-local`, `postcss-mixins`, `promise-limit`, `prosemirror-commands`, `prosemirror-dropcursor`, `prosemirror-history`, `prosemirror-inputrules`, `prosemirror-keymap`, `prosemirror-markdown`, `prosemirror-menu`, `prosemirror-schema-list`, `prosemirror-state`, `prosemirror-view`, `rev-dal`, `serve-favicon`, `serve-index`, `sisyphus.js`, `sprintf-js`, `striptags`, `tsx`, `type-coverage`, `type-is`, `typedoc`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/permacommons/lib.reviews.git
cd lib.reviews
git checkout 0a199b3ff79bf5ad5915d3b4ec71ed3e0d4a8b73
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

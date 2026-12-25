# dehypnosis/moleculer-api

The scan reported no problems. 6 of the 33 checks stayed open.

| | |
|---|---|
| Project | [dehypnosis/moleculer-api](https://github.com/dehypnosis/moleculer-api), "A dynamic API Gateway for MoleculerJS which updates REST endpoints and aggregated GraphQL schema, access control policy for each action calls from metadata of remote services schema without restart or" |
| Commit | [`8ded7e6`](https://github.com/dehypnosis/moleculer-api/tree/8ded7e627a9d6934a8e5c7dafaf5f54915879583) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 280 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 33 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 23 | The rule does not concern this place or the installed version |
| **Total** | **33** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [dehypnosis__moleculer-api.csv](dehypnosis__moleculer-api.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **6** | |

<details>
<summary>All 6 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `COOKIE-PARSER-002` | [dist/server/application/context/factory/cookie.js:29](https://github.com/dehypnosis/moleculer-api/blob/8ded7e627a9d6934a8e5c7dafaf5f54915879583/dist/server/application/context/factory/cookie.js#L29) | A condition decides whether cookie-parser#default.signedCookies runs |
| 2 | `COOKIE-PARSER-002` | [src/server/application/context/factory/cookie.ts:40](https://github.com/dehypnosis/moleculer-api/blob/8ded7e627a9d6934a8e5c7dafaf5f54915879583/src/server/application/context/factory/cookie.ts#L40) | A condition decides whether cookie-parser#signedCookies runs |
| 3 | `COOKIE-PARSER-005` | [dist/server/application/context/factory/cookie.js:29](https://github.com/dehypnosis/moleculer-api/blob/8ded7e627a9d6934a8e5c7dafaf5f54915879583/dist/server/application/context/factory/cookie.js#L29) | A condition decides whether cookie-parser#default.signedCookies runs |
| 4 | `COOKIE-PARSER-005` | [src/server/application/context/factory/cookie.ts:40](https://github.com/dehypnosis/moleculer-api/blob/8ded7e627a9d6934a8e5c7dafaf5f54915879583/src/server/application/context/factory/cookie.ts#L40) | A condition decides whether cookie-parser#signedCookies runs |
| 5 | `CORS-002` | [src/server/middleware/cors.ts:31](https://github.com/dehypnosis/moleculer-api/blob/8ded7e627a9d6934a8e5c7dafaf5f54915879583/src/server/middleware/cors.ts#L31) | Cannot verify cors#default origin |
| 6 | `CORS-003` | [src/server/middleware/cors.ts:31](https://github.com/dehypnosis/moleculer-api/blob/8ded7e627a9d6934a8e5c7dafaf5f54915879583/src/server/middleware/cors.ts#L31) | Cannot verify cors#default origin, methods, allowedHeaders, exposedHeaders, credentials, maxAge, preflightContinue, optionsSuccessStatus, headers |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `helmet` | 3.23.3 | 0 | 0 | 0 | 15 |
| `cookie-parser` | 1.4.5 | 0 | 3 | 4 | 0 |
| `graphql` | 14.6.0 | 0 | 0 | 0 | 7 |
| `cors` | 2.8.5 | 0 | 1 | 2 | 0 |
| `express` | 4.17.1 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **4** | **6** | **23** |

<details>
<summary>Results by rule (27 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`COOKIE-PARSER-001`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L103-L104) | 0 | 2 | 0 | 0 |
| [`COOKIE-PARSER-002`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L163-L164) | 0 | 0 | 2 | 0 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`COOKIE-PARSER-005`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L163-L181) | 0 | 0 | 2 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 1 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 0 | 0 | 2 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.17.1 (rules cover 5.x), `graphql` 14.6.0 (rules cover 17.x), `helmet` 3.23.3 (rules cover 9.x).
- **No rule pack.** 69 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/accept-language-parser`, `@types/async-lock`, `@types/auth-header`, `@types/bluebird`, `@types/busboy`, `@types/cookie`, `@types/cookie-parser`, `@types/express`, `@types/express-useragent`, `@types/graphql-iso-date`, `@types/graphql-type-json`, `@types/helmet`, `@types/jest`, `@types/lodash`, `@types/lru-cache`, `@types/memorystream`, `@types/morgan`, `@types/node`, `@types/node-fetch`, `@types/object-hash`, `@types/qs`, `@types/table`, `@types/uuid`, `accept-language-parser`, `apollo-client`, `apollo-server`, `async-lock`, `auth-header`, `axax`, `benchmarkify`, `busboy`, `coveralls`, `cpy-cli`, `dataloader`, `express-useragent`, `fastest-validator`, `fs-capacitor`, `graphql-iso-date`, `graphql-type-json`, `install`, `jest`, `jest-cli`, `jest-mock-req-res`, `kleur`, `lodash`, `lru-cache`, `memorystream`, `moleculer`, `moment`, `morgan`, `node-fetch`, `nodemon`, `object-hash`, `openid-client`, `path-to-regexp`, `qmit-sdk`, `qs`, `smart-circular`, `stream`, `subscriptions-transport-ws`, `table`, `ts-jest`, `ts-node`, `tslib`, `tslint`, `typescript`, `uuid`, `winston`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/dehypnosis/moleculer-api.git
cd moleculer-api
git checkout 8ded7e627a9d6934a8e5c7dafaf5f54915879583
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

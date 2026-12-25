# cdimascio/express-openapi-validator

The scan reported no problems. 17 of the 297 checks stayed open.

| | |
|---|---|
| Project | [cdimascio/express-openapi-validator](https://github.com/cdimascio/express-openapi-validator), "Automatically validate API requests and responses with OpenAPI 3 and Express." |
| Commit | [`12334cc`](https://github.com/cdimascio/express-openapi-validator/tree/12334cce161b36727a3ff9a3451329ebbf4efdbc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 186 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 297 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 214 | The code follows the rule |
| Open | 17 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 66 | The rule does not concern this place or the installed version |
| **Total** | **297** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cdimascio__express-openapi-validator.csv](cdimascio__express-openapi-validator.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 17 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **17** | |

<details>
<summary>All 17 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [examples/1-standard-oas-3.1/app.js:19](https://github.com/cdimascio/express-openapi-validator/blob/12334cce161b36727a3ff9a3451329ebbf4efdbc/examples/1-standard-oas-3.1/app.js#L19) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [examples/1-standard/app.js:19](https://github.com/cdimascio/express-openapi-validator/blob/12334cce161b36727a3ff9a3451329ebbf4efdbc/examples/1-standard/app.js#L19) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [examples/3-eov-operations/app.js:17](https://github.com/cdimascio/express-openapi-validator/blob/12334cce161b36727a3ff9a3451329ebbf4efdbc/examples/3-eov-operations/app.js#L17) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [examples/3-eov-operations/test.js:18](https://github.com/cdimascio/express-openapi-validator/blob/12334cce161b36727a3ff9a3451329ebbf4efdbc/examples/3-eov-operations/test.js#L18) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [examples/4-eov-operations-babel/src/app.js:18](https://github.com/cdimascio/express-openapi-validator/blob/12334cce161b36727a3ff9a3451329ebbf4efdbc/examples/4-eov-operations-babel/src/app.js#L18) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [examples/5-custom-operation-resolver/app.js:21](https://github.com/cdimascio/express-openapi-validator/blob/12334cce161b36727a3ff9a3451329ebbf4efdbc/examples/5-custom-operation-resolver/app.js#L21) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [examples/6-multi-file-spec/app.js:19](https://github.com/cdimascio/express-openapi-validator/blob/12334cce161b36727a3ff9a3451329ebbf4efdbc/examples/6-multi-file-spec/app.js#L19) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [examples/7-response-date-serialization/app.js:16](https://github.com/cdimascio/express-openapi-validator/blob/12334cce161b36727a3ff9a3451329ebbf4efdbc/examples/7-response-date-serialization/app.js#L16) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [examples/8-top-level-discriminator/app.js:16](https://github.com/cdimascio/express-openapi-validator/blob/12334cce161b36727a3ff9a3451329ebbf4efdbc/examples/8-top-level-discriminator/app.js#L16) | Unresolved condition argument of express#default |
| 10 | `MULTER-002` | [src/middlewares/openapi.multipart.ts:21](https://github.com/cdimascio/express-openapi-validator/blob/12334cce161b36727a3ff9a3451329ebbf4efdbc/src/middlewares/openapi.multipart.ts#L21) | Unresolved argument of multer#default |
| 11 | `MULTER-003` | [src/middlewares/openapi.multipart.ts:21](https://github.com/cdimascio/express-openapi-validator/blob/12334cce161b36727a3ff9a3451329ebbf4efdbc/src/middlewares/openapi.multipart.ts#L21) | Cannot verify multer#default streamHandler |
| 12 | `MULTER-004` | [src/middlewares/openapi.multipart.ts:21](https://github.com/cdimascio/express-openapi-validator/blob/12334cce161b36727a3ff9a3451329ebbf4efdbc/src/middlewares/openapi.multipart.ts#L21) | Cannot verify multer#default limits.fileSize |
| 13 | `MULTER-005` | [src/middlewares/openapi.multipart.ts:21](https://github.com/cdimascio/express-openapi-validator/blob/12334cce161b36727a3ff9a3451329ebbf4efdbc/src/middlewares/openapi.multipart.ts#L21) | Cannot verify multer#default limits.parts |
| 14 | `MULTER-006` | [src/middlewares/openapi.multipart.ts:21](https://github.com/cdimascio/express-openapi-validator/blob/12334cce161b36727a3ff9a3451329ebbf4efdbc/src/middlewares/openapi.multipart.ts#L21) | Cannot verify multer#default limits.files |
| 15 | `MULTER-007` | [src/middlewares/openapi.multipart.ts:21](https://github.com/cdimascio/express-openapi-validator/blob/12334cce161b36727a3ff9a3451329ebbf4efdbc/src/middlewares/openapi.multipart.ts#L21) | Cannot verify multer#default limits.fields |
| 16 | `MULTER-008` | [src/middlewares/openapi.multipart.ts:21](https://github.com/cdimascio/express-openapi-validator/blob/12334cce161b36727a3ff9a3451329ebbf4efdbc/src/middlewares/openapi.multipart.ts#L21) | Cannot verify multer#default limits |
| 17 | `MULTER-009` | [src/middlewares/openapi.multipart.ts:21](https://github.com/cdimascio/express-openapi-validator/blob/12334cce161b36727a3ff9a3451329ebbf4efdbc/src/middlewares/openapi.multipart.ts#L21) | Cannot verify multer#default fileFilter |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1, 5.3.0 | 0 | 204 | 9 | 51 |
| `@nestjs/core` | 11.2.14 | 0 | 0 | 0 | 14 |
| `supertest` | 7.2.2, 7.3.2 | 0 | 10 | 0 | 0 |
| `multer` | 2.5.0 | 0 | 0 | 8 | 0 |
| `@nestjs/testing` | 11.2.14 | 0 | 0 | 0 | 1 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **214** | **17** | **66** |

<details>
<summary>Results by rule (34 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 12 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 61 | 9 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 30 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 21 | 0 | 39 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 13 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 12 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 67 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 0 | 1 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 0 | 1 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 0 | 1 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 0 | 1 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 1 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 1 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 0 | 1 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 0 | 1 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 0 | 1 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 0 | 1 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 4 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/core` 11.2.14 (rules cover 12.x), `@nestjs/testing` 11.2.14 (rules cover 12.x).
- **No matching code.** The rules for `cookie-parser`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apidevtools/json-schema-ref-parser`, `@babel/cli`, `@babel/core`, `@babel/plugin-transform-modules-commonjs`, `@babel/register`, `@nestjs/common`, `@nestjs/platform-express`, `@types/cookie-parser`, `@types/express`, `@types/mocha`, `@types/morgan`, `@types/multer`, `@types/node`, `@types/supertest`, `ajv`, `ajv-draft-04`, `ajv-formats`, `body-parser`, `chai`, `content-type`, `esbuild`, `js-yaml`, `json-schema-traverse`, `lodash.clonedeep`, `media-typer`, `mocha`, `morgan`, `nodemon`, `nyc`, `ono`, `path-to-regexp`, `prettier`, `qs`, `reflect-metadata`, `rimraf`, `source-map-support`, `ts-node`, `typescript`, `undici`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cdimascio/express-openapi-validator.git
cd express-openapi-validator
git checkout 12334cce161b36727a3ff9a3451329ebbf4efdbc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

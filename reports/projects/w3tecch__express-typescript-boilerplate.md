# w3tecch/express-typescript-boilerplate

The scan reported no problems.

| | |
|---|---|
| Project | [w3tecch/express-typescript-boilerplate](https://github.com/w3tecch/express-typescript-boilerplate), "A delightful way to building a Node.js RESTful API Services with beautiful code written in TypeScript" |
| Commit | [`1772701`](https://github.com/w3tecch/express-typescript-boilerplate/tree/17727010f7f098d8ca8b78da0a5b3c7297659381) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 79 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 58 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 57 | The rule does not concern this place or the installed version |
| **Total** | **58** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [w3tecch__express-typescript-boilerplate.csv](w3tecch__express-typescript-boilerplate.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 3.3.0 | 0 | 0 | 0 | 24 |
| `helmet` | 3.15.0 | 0 | 0 | 0 | 18 |
| `typeorm` | 0.2.9 | 0 | 0 | 0 | 10 |
| `express` | 4.16.4 | 0 | 0 | 0 | 3 |
| `cors` | 2.8.5 | 0 | 1 | 0 | 0 |
| `graphql` | 14.0.2 | 0 | 0 | 0 | 1 |
| `pg` | 7.7.1 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **1** | **0** | **57** |

<details>
<summary>Results by rule (33 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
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
| [`HELMET-018`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/strict-transport-security/index.ts#L13-L22) | 0 | 0 | 0 | 1 |
| [`HELMET-019`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/strict-transport-security/index.ts#L27-L31) | 0 | 0 | 0 | 1 |
| [`HELMET-020`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/strict-transport-security/index.ts#L32-L36) | 0 | 0 | 0 | 1 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 0 | 0 | 3 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 0 | 0 | 11 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 0 | 0 | 3 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 0 | 0 | 6 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 0 | 0 | 1 |
| [`TYPEORM-002`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/apps/website/docs/releases/1.0/02-upgrading-from-0.3.md#L385-L403) | 0 | 0 | 0 | 5 |
| [`TYPEORM-003`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/apps/website/docs/releases/1.0/02-upgrading-from-0.3.md#L1003-L1010) | 0 | 0 | 0 | 2 |
| [`TYPEORM-005`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/apps/website/docs/releases/1.0/02-upgrading-from-0.3.md#L626-L652) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.16.4 (rules cover 5.x), `graphql` 14.0.2 (rules cover 17.x), `helmet` 3.15.0 (rules cover 9.x), `pg` 7.7.1 (rules cover 8.x), `supertest` 3.3.0 (rules cover 7.x), `typeorm` 0.2.9 (rules cover 1.x).
- **No rule pack.** 64 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/bcrypt`, `@types/bluebird`, `@types/chalk`, `@types/commander`, `@types/cors`, `@types/dotenv`, `@types/express`, `@types/faker`, `@types/figlet`, `@types/helmet`, `@types/jest`, `@types/morgan`, `@types/nock`, `@types/node`, `@types/reflect-metadata`, `@types/serve-favicon`, `@types/supertest`, `@types/uuid`, `@types/winston`, `bcrypt`, `chalk`, `class-validator`, `class-validator-jsonschema`, `commander`, `compression`, `copyfiles`, `cross-env`, `dataloader`, `dotenv`, `event-dispatch`, `express-basic-auth`, `express-graphql`, `express-status-monitor`, `faker`, `figlet`, `glob`, `jest`, `jsonfile`, `microframework-w3tec`, `mock-express-request`, `mock-express-response`, `morgan`, `mysql`, `ncp`, `nock`, `nodemon`, `nps`, `nps-utils`, `reflect-metadata`, `routing-controllers`, `routing-controllers-openapi`, `serve-favicon`, `sqlite3`, `swagger-ui-express`, `ts-jest`, `ts-node`, `tslint`, `type-graphql`, `typedi`, `typeorm-seeding`, `typeorm-typedi-extensions`, `typescript`, `uuid`, `winston`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/w3tecch/express-typescript-boilerplate.git
cd express-typescript-boilerplate
git checkout 17727010f7f098d8ca8b78da0a5b3c7297659381
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

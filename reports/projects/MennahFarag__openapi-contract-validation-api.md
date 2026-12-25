# MennahFarag/openapi-contract-validation-api

The scan reported no problems. 23 of the 102 checks stayed open.

| | |
|---|---|
| Project | [MennahFarag/openapi-contract-validation-api](https://github.com/MennahFarag/openapi-contract-validation-api), "Secure E-Commerce REST API with OpenAPI documentation and contract validation" |
| Commit | [`1378428`](https://github.com/MennahFarag/openapi-contract-validation-api/tree/137842820c0b3ca70a2b57b77a5a1f5846871d67) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 24 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 102 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 72 | The code follows the rule |
| Open | 23 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **102** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MennahFarag__openapi-contract-validation-api.csv](MennahFarag__openapi-contract-validation-api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 23 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **23** | |

<details>
<summary>All 23 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [src/app.ts:33](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/app.ts#L33) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [src/app.ts:54](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/app.ts#L54) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [src/app.ts:93](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/app.ts#L93) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [src/app.ts:94](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/app.ts#L94) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [src/app.ts:95](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/app.ts#L95) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [src/app.ts:96](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/app.ts#L96) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-022` | [src/routes/auth.routes.ts:7](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/routes/auth.routes.ts#L7) | Unresolved argument of express#Router |
| 8 | `EXPRESS-022` | [src/routes/auth.routes.ts:13](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/routes/auth.routes.ts#L13) | Unresolved argument of express#Router |
| 9 | `EXPRESS-022` | [src/routes/order.routes.ts:13](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/routes/order.routes.ts#L13) | Unresolved argument of express#Router |
| 10 | `EXPRESS-022` | [src/routes/order.routes.ts:20](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/routes/order.routes.ts#L20) | Unresolved argument of express#Router |
| 11 | `EXPRESS-022` | [src/routes/order.routes.ts:27](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/routes/order.routes.ts#L27) | Unresolved argument of express#Router |
| 12 | `EXPRESS-022` | [src/routes/product.routes.ts:13](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/routes/product.routes.ts#L13) | Unresolved argument of express#Router |
| 13 | `EXPRESS-022` | [src/routes/product.routes.ts:20](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/routes/product.routes.ts#L20) | Unresolved argument of express#Router |
| 14 | `EXPRESS-022` | [src/routes/product.routes.ts:27](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/routes/product.routes.ts#L27) | Unresolved argument of express#Router |
| 15 | `EXPRESS-022` | [src/routes/product.routes.ts:34](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/routes/product.routes.ts#L34) | Unresolved argument of express#Router |
| 16 | `EXPRESS-022` | [src/routes/product.routes.ts:41](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/routes/product.routes.ts#L41) | Unresolved argument of express#Router |
| 17 | `EXPRESS-022` | [src/routes/user.routes.ts:14](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/routes/user.routes.ts#L14) | Unresolved argument of express#Router |
| 18 | `EXPRESS-022` | [src/routes/user.routes.ts:21](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/routes/user.routes.ts#L21) | Unresolved argument of express#Router |
| 19 | `EXPRESS-022` | [src/routes/user.routes.ts:29](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/routes/user.routes.ts#L29) | Unresolved argument of express#Router |
| 20 | `EXPRESS-022` | [src/routes/user.routes.ts:36](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/routes/user.routes.ts#L36) | Unresolved argument of express#Router |
| 21 | `EXPRESS-022` | [src/routes/user.routes.ts:44](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/routes/user.routes.ts#L44) | Unresolved argument of express#Router |
| 22 | `JWT-002` | [src/services/auth.service.ts:40](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/services/auth.service.ts#L40) | Unresolved argument of jsonwebtoken#default.sign |
| 23 | `JWT-003` | [src/middlewares/auth.middleware.ts:55](https://github.com/MennahFarag/openapi-contract-validation-api/blob/137842820c0b3ca70a2b57b77a5a1f5846871d67/src/middlewares/auth.middleware.ts#L55) | Unresolved argument of jsonwebtoken#default.verify |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 35 | 0 | 0 |
| `express` | 5.3.0 | 0 | 8 | 21 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 12 | 2 | 2 |
| `helmet` | 9.0.0 | 0 | 9 | 0 | 5 |
| `@prisma/client` | 7.10.1 | 0 | 8 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **72** | **23** | **7** |

<details>
<summary>Results by rule (45 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 5 | 6 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 1 | 15 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 1 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 1 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 1 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 1 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 1 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 10 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 15 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 10 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `pg`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@prisma/adapter-pg`, `@types/bcrypt`, `@types/express`, `@types/jsonwebtoken`, `@types/node`, `@types/pg`, `@types/supertest`, `@types/swagger-ui-express`, `bcrypt`, `dotenv`, `express-openapi-validator`, `express-rate-limit`, `prisma`, `swagger-ui-express`, `tsx`, `typescript`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MennahFarag/openapi-contract-validation-api.git
cd openapi-contract-validation-api
git checkout 137842820c0b3ca70a2b57b77a5a1f5846871d67
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

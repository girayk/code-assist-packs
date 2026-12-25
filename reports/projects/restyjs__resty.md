# restyjs/resty

The scan reported no problems. 42 of the 302 checks stayed open.

| | |
|---|---|
| Project | [restyjs/resty](https://github.com/restyjs/resty), "Fast, opinionated, minimalist and testable web framework built on Express.js with TypeScript decorators" |
| Commit | [`2cadc2c`](https://github.com/restyjs/resty/tree/2cadc2c43f4c0add491ff7c28fd36012636af8e5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 176 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 302 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 189 | The code follows the rule |
| Open | 42 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 71 | The rule does not concern this place or the installed version |
| **Total** | **302** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [restyjs__resty.csv](restyjs__resty.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 35 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| **Total** | **42** | |

<details>
<summary>All 42 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [packages/core/src/resty.ts:302](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/core/src/resty.ts#L302) | A condition decides whether cors#default runs |
| 2 | `CORS-003` | [packages/core/src/resty.ts:302](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/core/src/resty.ts#L302) | A condition decides whether cors#default runs |
| 3 | `FASTIFY-014` | [benchmarks/servers/fastify.ts:5](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/benchmarks/servers/fastify.ts#L5) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [benchmarks/servers/fastify.ts:6](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/benchmarks/servers/fastify.ts#L6) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-016` | [benchmarks/servers/fastify.ts:5](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/benchmarks/servers/fastify.ts#L5) | Cannot verify fastify#default bodyLimit |
| 6 | `FASTIFY-016` | [benchmarks/servers/fastify.ts:6](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/benchmarks/servers/fastify.ts#L6) | Cannot verify fastify#default bodyLimit |
| 7 | `FASTIFY-021` | [benchmarks/servers/fastify.ts:5](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/benchmarks/servers/fastify.ts#L5) | Cannot verify fastify#default schema.body |
| 8 | `HONO-002` | [packages/v3/src/jwt.ts:106](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/v3/src/jwt.ts#L106) | A condition decides whether hono/jwt#verify runs |
| 9 | `HONO-002` | [packages/v3/src/jwt.ts:111](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/v3/src/jwt.ts#L111) | A condition decides whether hono/jwt#verify runs |
| 10 | `HONO-005` | [packages/v3/src/jwt.ts:127](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/v3/src/jwt.ts#L127) | Unresolved argument of hono/jwt#sign |
| 11 | `HONO-011` | [packages/v3/src/app.spec.ts:321](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/v3/src/app.spec.ts#L321) | Cannot verify hono/bearer-auth#bearerAuth noAuthenticationHeaderMessage, invalidAuthenticationHeaderMessage, invalidTokenMessage |
| 12 | `HONO-011` | [packages/v3/src/mcp.spec.ts:28](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/v3/src/mcp.spec.ts#L28) | Cannot verify hono/bearer-auth#bearerAuth noAuthenticationHeaderMessage, invalidAuthenticationHeaderMessage, invalidTokenMessage |
| 13 | `HONO-014` | [packages/v3/src/jwt.ts:106](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/v3/src/jwt.ts#L106) | A condition decides whether hono/jwt#verify runs |
| 14 | `HONO-014` | [packages/v3/src/jwt.ts:111](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/v3/src/jwt.ts#L111) | A condition decides whether hono/jwt#verify runs |
| 15 | `HONO-017` | [packages/v3/src/app.spec.ts:321](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/v3/src/app.spec.ts#L321) | Cannot verify hono/bearer-auth#bearerAuth token, verifyToken |
| 16 | `HONO-017` | [packages/v3/src/mcp.spec.ts:28](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/v3/src/mcp.spec.ts#L28) | Cannot verify hono/bearer-auth#bearerAuth token, verifyToken |
| 17 | `HONO-019` | [packages/v3/src/jwt.ts:96](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/v3/src/jwt.ts#L96) | A condition decides whether hono/jwt#verifyWithJwks runs |
| 18 | `JWT-002` | [packages/jwt/src/index.ts:96](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/jwt/src/index.ts#L96) | Unresolved condition argument of jsonwebtoken#default.sign |
| 19 | `JWT-003` | [packages/jwt/src/index.ts:74](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/jwt/src/index.ts#L74) | Unresolved argument of jsonwebtoken#default.verify |
| 20 | `JWT-004` | [packages/jwt/src/index.ts:74](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/jwt/src/index.ts#L74) | Unresolved condition argument of jsonwebtoken#default.verify |
| 21 | `JWT-006` | [packages/jwt/src/index.ts:96](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/jwt/src/index.ts#L96) | Cannot verify jsonwebtoken#default.sign expiresInSeconds |
| 22 | `JWT-007` | [packages/jwt/src/index.ts:96](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/jwt/src/index.ts#L96) | Cannot verify jsonwebtoken#default.sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 23 | `JWT-008` | [packages/jwt/src/index.ts:96](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/jwt/src/index.ts#L96) | Cannot verify jsonwebtoken#default.sign algorithm |
| 24 | `JWT-009` | [packages/jwt/src/index.ts:74](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/jwt/src/index.ts#L74) | Cannot verify jsonwebtoken#default.verify algorithms |
| 25 | `JWT-010` | [packages/jwt/src/index.ts:74](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/jwt/src/index.ts#L74) | Cannot verify jsonwebtoken#default.verify nonce |
| 26 | `JWT-011` | [packages/jwt/src/index.ts:96](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/jwt/src/index.ts#L96) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 27 | `JWT-012` | [packages/jwt/src/index.ts:96](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/jwt/src/index.ts#L96) | Cannot verify jsonwebtoken#default.sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 28 | `JWT-013` | [packages/jwt/src/index.ts:74](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/jwt/src/index.ts#L74) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 29 | `JWT-014` | [packages/jwt/src/index.ts:74](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/jwt/src/index.ts#L74) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 30 | `JWT-015` | [packages/jwt/src/index.ts:96](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/jwt/src/index.ts#L96) | Cannot verify jsonwebtoken#default.sign header |
| 31 | `JWT-016` | [packages/jwt/src/index.ts:74](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/jwt/src/index.ts#L74) | Cannot verify jsonwebtoken#default.verify algorithms |
| 32 | `JWT-017` | [packages/jwt/src/index.ts:74](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/jwt/src/index.ts#L74) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |
| 33 | `PLAYWRIGHT-007` | [website/scripts/check-pages.mjs:10](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/website/scripts/check-pages.mjs#L10) | Cannot verify playwright#chromium.launch devtools |
| 34 | `VALIBOT-007` | [packages/v3/src/app.spec.ts:168](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/v3/src/app.spec.ts#L168) | Cannot verify valibot#pipe ~run |
| 35 | `VALIBOT-008` | [packages/v3/src/app.spec.ts:168](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/v3/src/app.spec.ts#L168) | Unresolved argument of valibot#pipe |
| 36 | `ZOD-027` | [examples/v3-bookmarks/src/accounts.ts:43](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/examples/v3-bookmarks/src/accounts.ts#L43) | Unresolved argument of zod#z.object |
| 37 | `ZOD-027` | [packages/v3/src/security.spec.ts:50](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/v3/src/security.spec.ts#L50) | Unresolved argument of zod#z.object |
| 38 | `ZOD-027` | [packages/v3/src/testing.spec.ts:39](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/v3/src/testing.spec.ts#L39) | Unresolved argument of zod#z.object |
| 39 | `ZOD-056` | [examples/v3-bookmarks/src/accounts.ts:43](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/examples/v3-bookmarks/src/accounts.ts#L43) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 40 | `ZOD-056` | [examples/v3-bookmarks/src/accounts.ts:43](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/examples/v3-bookmarks/src/accounts.ts#L43) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 41 | `ZOD-056` | [packages/v3/src/security.spec.ts:50](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/v3/src/security.spec.ts#L50) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 42 | `ZOD-056` | [packages/v3/src/testing.spec.ts:39](https://github.com/restyjs/resty/blob/2cadc2c43f4c0add491ff7c28fd36012636af8e5/packages/v3/src/testing.spec.ts#L39) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.25.76, 4.6.7 | 0 | 122 | 7 | 0 |
| `supertest` | 7.3.2 | 0 | 29 | 0 | 0 |
| `express` | 4.22.3, 5.3.0 | 0 | 5 | 0 | 19 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 23 |
| `jsonwebtoken` | 9.0.3 | 0 | 2 | 15 | 0 |
| `helmet` | 8.3.1 | 0 | 0 | 0 | 15 |
| `hono` | 5.0.3 | 0 | 5 | 10 | 0 |
| `playwright` | 1.66.1 | 0 | 10 | 1 | 0 |
| `fastify` | 5.12.10 | 0 | 1 | 5 | 4 |
| `astro` | 7.5.2 | 0 | 7 | 0 | 0 |
| `@nestjs/core` | 12.7.3 | 0 | 2 | 0 | 4 |
| `valibot` | 1.6.0 | 0 | 3 | 2 | 0 |
| `cors` | 2.8.6 | 0 | 1 | 2 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 2 | 0 | 0 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 2 |
| `typeorm` | 0.3.31 | 0 | 0 | 0 | 2 |
| `@prisma/client` | 6.19.3 | 0 | 0 | 0 | 1 |
| `vite` | 7.3.8 | 0 | 0 | 0 | 1 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **189** | **42** | **71** |

<details>
<summary>Results by rule (93 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 2 | 0 | 0 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 2 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 2 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 2 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 3 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 7 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 1 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 2 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 3 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 3 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 2 | 0 | 2 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 2 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 2 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 2 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 2 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 1 | 0 |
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
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 2 | 0 | 0 |
| [`HONO-002`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jwt.ts#L114-L116) | 0 | 0 | 2 | 0 |
| [`HONO-005`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jws.ts#L221-L222) | 0 | 1 | 1 | 0 |
| [`HONO-006`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/middleware/jwt/jwt.ts#L70-L72) | 0 | 1 | 0 | 0 |
| [`HONO-007`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/middleware/jwt/jwt.ts#L66-L68) | 0 | 1 | 0 | 0 |
| [`HONO-011`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/docs/MIGRATION.md#L153-L153) | 0 | 0 | 2 | 0 |
| [`HONO-014`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jwt.ts#L128-L130) | 0 | 0 | 2 | 0 |
| [`HONO-017`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/middleware/bearer-auth/index.ts#L85-L87) | 0 | 0 | 2 | 0 |
| [`HONO-019`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jwt.ts#L263-L265) | 0 | 0 | 1 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 2 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 1 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 1 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 1 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 1 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 1 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 1 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 0 | 1 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 0 | 1 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 0 | 1 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 0 | 1 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 3 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 0 | 1 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 6 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 9 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 10 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 8 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 0 | 0 | 1 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 0 | 0 | 1 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 1 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 1 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 1 | 0 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 2 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 6 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 15 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 53 | 3 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 5 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 59 | 4 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.3 (rules cover 7.x), `express` 4.22.3 (rules cover 5.x), `helmet` 8.3.1 (rules cover 9.x), `ioredis` 5.11.1 (rules cover 6.x), `typeorm` 0.3.31 (rules cover 1.x), `vite` 7.3.8 (rules cover 8.x), `vitest` 4.1.12 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `hono`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 64 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/markdown-satteri`, `@astrojs/sitemap`, `@axe-core/playwright`, `@changesets/cli`, `@electric-sql/pglite`, `@eslint/js`, `@fontsource/geist-mono`, `@fontsource/instrument-sans`, `@hono/bun`, `@hono/cloudflare-workers`, `@hono/deno`, `@hono/node-server`, `@nestjs/common`, `@nestjs/platform-express`, `@opentelemetry/api`, `@opentelemetry/context-async-hooks`, `@opentelemetry/core`, `@opentelemetry/sdk-trace`, `@resvg/resvg-js`, `@types/autocannon`, `@types/compression`, `@types/cors`, `@types/express`, `@types/fs-extra`, `@types/jsonwebtoken`, `@types/node`, `@types/postman-collection`, `@types/prompts`, `@types/supertest`, `@types/swagger-ui-dist`, `@types/ws`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `argon2`, `autocannon`, `chokidar`, `commander`, `compression`, `dotenv`, `drizzle-kit`, `esbuild`, `eslint`, `fs-extra`, `globals`, `husky`, `miniflare`, `pagefind`, `picocolors`, `postgres`, `postman-collection`, `prettier`, `prompts`, `reflect-metadata`, `satori`, `swagger-ui-dist`, `ts-node`, `tsup`, `tsx`, `turbo`, `typedi`, `typescript`, `typescript-eslint`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/restyjs/resty.git
cd resty
git checkout 2cadc2c43f4c0add491ff7c28fd36012636af8e5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# ChiragS16/Ninsho-Chirag

The scan reported no problems. 20 of the 137 checks stayed open.

| | |
|---|---|
| Project | [ChiragS16/Ninsho-Chirag](https://github.com/ChiragS16/Ninsho-Chirag), "Ninsho — authentication engine for Node.js. Monorepo root." |
| Commit | [`36a1363`](https://github.com/ChiragS16/Ninsho-Chirag/tree/36a13636e4c1b8218976e782dd9a178c1f5ea751) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 190 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 137 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 54 | The code follows the rule |
| Open | 20 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 63 | The rule does not concern this place or the installed version |
| **Total** | **137** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ChiragS16__Ninsho-Chirag.csv](ChiragS16__Ninsho-Chirag.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 20 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **20** | |

<details>
<summary>All 20 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [examples/playground/src/server.ts:213](https://github.com/ChiragS16/Ninsho-Chirag/blob/36a13636e4c1b8218976e782dd9a178c1f5ea751/examples/playground/src/server.ts#L213) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-022` | [examples/express-api/src/app.ts:205](https://github.com/ChiragS16/Ninsho-Chirag/blob/36a13636e4c1b8218976e782dd9a178c1f5ea751/examples/express-api/src/app.ts#L205) | Unresolved argument of express#default |
| 3 | `EXPRESS-022` | [examples/express-api/src/app.ts:256](https://github.com/ChiragS16/Ninsho-Chirag/blob/36a13636e4c1b8218976e782dd9a178c1f5ea751/examples/express-api/src/app.ts#L256) | Unresolved argument of express#default |
| 4 | `EXPRESS-022` | [examples/express-api/src/app.ts:346](https://github.com/ChiragS16/Ninsho-Chirag/blob/36a13636e4c1b8218976e782dd9a178c1f5ea751/examples/express-api/src/app.ts#L346) | Unresolved argument of express#default |
| 5 | `EXPRESS-022` | [examples/express-api/src/app.ts:352](https://github.com/ChiragS16/Ninsho-Chirag/blob/36a13636e4c1b8218976e782dd9a178c1f5ea751/examples/express-api/src/app.ts#L352) | Unresolved argument of express#default |
| 6 | `EXPRESS-022` | [examples/express-api/src/app.ts:360](https://github.com/ChiragS16/Ninsho-Chirag/blob/36a13636e4c1b8218976e782dd9a178c1f5ea751/examples/express-api/src/app.ts#L360) | Unresolved argument of express#default |
| 7 | `EXPRESS-022` | [examples/express-api/src/app.ts:369](https://github.com/ChiragS16/Ninsho-Chirag/blob/36a13636e4c1b8218976e782dd9a178c1f5ea751/examples/express-api/src/app.ts#L369) | Unresolved argument of express#default |
| 8 | `EXPRESS-022` | [examples/express-api/src/app.ts:409](https://github.com/ChiragS16/Ninsho-Chirag/blob/36a13636e4c1b8218976e782dd9a178c1f5ea751/examples/express-api/src/app.ts#L409) | Unresolved argument of express#default |
| 9 | `EXPRESS-022` | [examples/express-api/src/app.ts:457](https://github.com/ChiragS16/Ninsho-Chirag/blob/36a13636e4c1b8218976e782dd9a178c1f5ea751/examples/express-api/src/app.ts#L457) | Unresolved argument of express#default |
| 10 | `EXPRESS-022` | [examples/express-api/src/app.ts:486](https://github.com/ChiragS16/Ninsho-Chirag/blob/36a13636e4c1b8218976e782dd9a178c1f5ea751/examples/express-api/src/app.ts#L486) | Unresolved argument of express#default |
| 11 | `EXPRESS-022` | [examples/express-api/src/app.ts:532](https://github.com/ChiragS16/Ninsho-Chirag/blob/36a13636e4c1b8218976e782dd9a178c1f5ea751/examples/express-api/src/app.ts#L532) | Unresolved argument of express#default |
| 12 | `EXPRESS-022` | [examples/express-api/src/app.ts:547](https://github.com/ChiragS16/Ninsho-Chirag/blob/36a13636e4c1b8218976e782dd9a178c1f5ea751/examples/express-api/src/app.ts#L547) | Unresolved argument of express#default |
| 13 | `EXPRESS-022` | [examples/express-api/src/app.ts:659](https://github.com/ChiragS16/Ninsho-Chirag/blob/36a13636e4c1b8218976e782dd9a178c1f5ea751/examples/express-api/src/app.ts#L659) | Unresolved argument of express#default |
| 14 | `EXPRESS-022` | [examples/express-api/src/app.ts:670](https://github.com/ChiragS16/Ninsho-Chirag/blob/36a13636e4c1b8218976e782dd9a178c1f5ea751/examples/express-api/src/app.ts#L670) | Unresolved argument of express#default |
| 15 | `EXPRESS-022` | [examples/express-api/src/app.ts:688](https://github.com/ChiragS16/Ninsho-Chirag/blob/36a13636e4c1b8218976e782dd9a178c1f5ea751/examples/express-api/src/app.ts#L688) | Unresolved argument of express#default |
| 16 | `IOREDIS-009` | [packages/server/src/store/redis.ts:91](https://github.com/ChiragS16/Ninsho-Chirag/blob/36a13636e4c1b8218976e782dd9a178c1f5ea751/packages/server/src/store/redis.ts#L91) | Cannot verify ioredis#Redis protocol |
| 17 | `IOREDIS-010` | [packages/server/src/store/redis.ts:91](https://github.com/ChiragS16/Ninsho-Chirag/blob/36a13636e4c1b8218976e782dd9a178c1f5ea751/packages/server/src/store/redis.ts#L91) | Cannot verify ioredis#Redis sentinels |
| 18 | `IOREDIS-016` | [packages/server/src/store/redis.ts:91](https://github.com/ChiragS16/Ninsho-Chirag/blob/36a13636e4c1b8218976e782dd9a178c1f5ea751/packages/server/src/store/redis.ts#L91) | Cannot verify ioredis#Redis retryStrategy |
| 19 | `IOREDIS-017` | [packages/server/src/store/redis.ts:91](https://github.com/ChiragS16/Ninsho-Chirag/blob/36a13636e4c1b8218976e782dd9a178c1f5ea751/packages/server/src/store/redis.ts#L91) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 20 | `IOREDIS-019` | [packages/server/src/store/redis.ts:91](https://github.com/ChiragS16/Ninsho-Chirag/blob/36a13636e4c1b8218976e782dd9a178c1f5ea751/packages/server/src/store/redis.ts#L91) | Cannot verify ioredis#Redis himportFieldsets |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.22.3, 5.2.1 | 0 | 44 | 15 | 45 |
| `fastify` | 5.12.1 | 0 | 8 | 0 | 4 |
| `jose` | 5.10.0 | 0 | 0 | 0 | 8 |
| `ioredis` | 6.0.0 | 0 | 1 | 5 | 1 |
| `vitest` | 2.1.9, 5.0.0 | 0 | 1 | 0 | 2 |
| `cors` | 2.8.6 | 0 | 0 | 0 | 2 |
| `hono` | 4.13.5 | 0 | 0 | 0 | 1 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **54** | **20** | **63** |

<details>
<summary>Results by rule (28 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 2 | 0 | 2 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 2 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 6 | 1 | 9 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 16 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 4 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 32 | 14 | 13 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 3 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 2 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 2 | 0 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 2 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 2 | 0 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 1 | 0 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 0 | 2 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 0 | 0 | 4 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 2 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.22.3 (rules cover 5.x), `hono` 4.13.5 (rules cover 5.x), `jose` 5.10.0 (rules cover 6.x), `vitest` 2.1.9 (rules cover 5.x).
- **No matching code.** The rules for `cookie-parser` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@koa/router`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/koa`, `@types/node`, `fake-indexeddb`, `koa`, `rimraf`, `tsup`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ChiragS16/Ninsho-Chirag.git
cd Ninsho-Chirag
git checkout 36a13636e4c1b8218976e782dd9a178c1f5ea751
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

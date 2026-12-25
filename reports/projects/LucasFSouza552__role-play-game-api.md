# LucasFSouza552/role-play-game-api

The scan reported no problems. 39 of the 81 checks stayed open.

| | |
|---|---|
| Project | [LucasFSouza552/role-play-game-api](https://github.com/LucasFSouza552/role-play-game-api) |
| Commit | [`384c85f`](https://github.com/LucasFSouza552/role-play-game-api/tree/384c85f058eae58f8a9d7b2a2797be56d775217a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 120 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 81 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 32 | The code follows the rule |
| Open | 39 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 10 | The rule does not concern this place or the installed version |
| **Total** | **81** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [LucasFSouza552__role-play-game-api.csv](LucasFSouza552__role-play-game-api.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 39 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **39** | |

<details>
<summary>All 39 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [index.ts:18](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/index.ts#L18) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [index.ts:21](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/index.ts#L21) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [index.ts:28](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/index.ts#L28) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [index.ts:36](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/index.ts#L36) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-014` | [index.ts:33](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/index.ts#L33) | Unresolved argument of express#default |
| 6 | `EXPRESS-021` | [index.ts:33](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/index.ts#L33) | Unresolved argument of express#default |
| 7 | `EXPRESS-022` | [src/routes/Champion.Route.ts:118](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Champion.Route.ts#L118) | Unresolved argument of express#Router |
| 8 | `EXPRESS-022` | [src/routes/Champion.Route.ts:216](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Champion.Route.ts#L216) | Unresolved argument of express#Router |
| 9 | `EXPRESS-022` | [src/routes/Champion.Route.ts:326](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Champion.Route.ts#L326) | Unresolved argument of express#Router |
| 10 | `EXPRESS-022` | [src/routes/Champion.Route.ts:413](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Champion.Route.ts#L413) | Unresolved argument of express#Router |
| 11 | `EXPRESS-022` | [src/routes/Champion.Route.ts:530](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Champion.Route.ts#L530) | Unresolved argument of express#Router |
| 12 | `EXPRESS-022` | [src/routes/Champion.Route.ts:604](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Champion.Route.ts#L604) | Unresolved argument of express#Router |
| 13 | `EXPRESS-022` | [src/routes/Champion.Route.ts:695](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Champion.Route.ts#L695) | Unresolved argument of express#Router |
| 14 | `EXPRESS-022` | [src/routes/Champion.Route.ts:781](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Champion.Route.ts#L781) | Unresolved argument of express#Router |
| 15 | `EXPRESS-022` | [src/routes/Champion.Route.ts:879](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Champion.Route.ts#L879) | Unresolved argument of express#Router |
| 16 | `EXPRESS-022` | [src/routes/Champion.Route.ts:979](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Champion.Route.ts#L979) | Unresolved argument of express#Router |
| 17 | `EXPRESS-022` | [src/routes/Champion.Route.ts:1078](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Champion.Route.ts#L1078) | Unresolved argument of express#Router |
| 18 | `EXPRESS-022` | [src/routes/Champion.Route.ts:1176](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Champion.Route.ts#L1176) | Unresolved argument of express#Router |
| 19 | `EXPRESS-022` | [src/routes/ChampionRole.Route.ts:126](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/ChampionRole.Route.ts#L126) | Unresolved argument of express#Router |
| 20 | `EXPRESS-022` | [src/routes/ChampionRole.Route.ts:212](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/ChampionRole.Route.ts#L212) | Unresolved argument of express#Router |
| 21 | `EXPRESS-022` | [src/routes/ChampionRole.Route.ts:305](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/ChampionRole.Route.ts#L305) | Unresolved argument of express#Router |
| 22 | `EXPRESS-022` | [src/routes/ChampionRole.Route.ts:410](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/ChampionRole.Route.ts#L410) | Unresolved argument of express#Router |
| 23 | `EXPRESS-022` | [src/routes/ChampionRole.Route.ts:484](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/ChampionRole.Route.ts#L484) | Unresolved argument of express#Router |
| 24 | `EXPRESS-022` | [src/routes/Guild.Route.ts:128](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Guild.Route.ts#L128) | Unresolved argument of express#Router |
| 25 | `EXPRESS-022` | [src/routes/Guild.Route.ts:201](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Guild.Route.ts#L201) | Unresolved argument of express#Router |
| 26 | `EXPRESS-022` | [src/routes/Item.Route.ts:177](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Item.Route.ts#L177) | Unresolved argument of express#Router |
| 27 | `EXPRESS-022` | [src/routes/Item.Route.ts:252](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Item.Route.ts#L252) | Unresolved argument of express#Router |
| 28 | `EXPRESS-022` | [src/routes/Item.Route.ts:344](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Item.Route.ts#L344) | Unresolved argument of express#Router |
| 29 | `EXPRESS-022` | [src/routes/Item.Route.ts:438](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Item.Route.ts#L438) | Unresolved argument of express#Router |
| 30 | `EXPRESS-022` | [src/routes/Item.Route.ts:490](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Item.Route.ts#L490) | Unresolved argument of express#Router |
| 31 | `EXPRESS-022` | [src/routes/Missions.Route.ts:102](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Missions.Route.ts#L102) | Unresolved argument of express#Router |
| 32 | `EXPRESS-022` | [src/routes/Shop.Route.ts:103](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Shop.Route.ts#L103) | Unresolved argument of express#Router |
| 33 | `EXPRESS-022` | [src/routes/Shop.Route.ts:171](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Shop.Route.ts#L171) | Unresolved argument of express#Router |
| 34 | `EXPRESS-022` | [src/routes/Shop.Route.ts:485](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/Shop.Route.ts#L485) | Unresolved argument of express#Router |
| 35 | `EXPRESS-022` | [src/routes/user.Route.ts:288](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/user.Route.ts#L288) | Unresolved argument of express#Router |
| 36 | `EXPRESS-022` | [src/routes/user.Route.ts:368](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/routes/user.Route.ts#L368) | Unresolved argument of express#Router |
| 37 | `JWT-002` | [src/utils/jwt.ts:10](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/utils/jwt.ts#L10) | Unresolved argument of jsonwebtoken#sign |
| 38 | `JWT-003` | [src/utils/jwt.ts:48](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/utils/jwt.ts#L48) | Unresolved argument of jsonwebtoken#verify |
| 39 | `JWT-004` | [src/utils/jwt.ts:48](https://github.com/LucasFSouza552/role-play-game-api/blob/384c85f058eae58f8a9d7b2a2797be56d775217a/src/utils/jwt.ts#L48) | Unresolved argument of jsonwebtoken#verify |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.1.0 | 0 | 24 | 36 | 3 |
| `jsonwebtoken` | 9.0.2 | 0 | 8 | 3 | 5 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 2 |
| `pg` | 8.15.6 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **32** | **39** | **10** |

<details>
<summary>Results by rule (25 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 3 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 3 | 4 | 0 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 0 | 2 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 17 | 30 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `pg`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/bcrypt`, `@types/cors`, `@types/dotenv`, `@types/express`, `@types/jsonwebtoken`, `@types/knex`, `@types/node`, `@types/swagger-ui-express`, `@types/uuid`, `bcrypt`, `body-parser`, `dotenv`, `knex`, `nodemon`, `swagger-autogen`, `swagger-jsdoc`, `swagger-ui-express`, `ts-node`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/LucasFSouza552/role-play-game-api.git
cd role-play-game-api
git checkout 384c85f058eae58f8a9d7b2a2797be56d775217a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

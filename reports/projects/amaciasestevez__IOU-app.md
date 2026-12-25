# amaciasestevez/IOU-app

The scan reported no problems. 24 of the 122 checks stayed open.

| | |
|---|---|
| Project | [amaciasestevez/IOU-app](https://github.com/amaciasestevez/IOU-app) |
| Commit | [`8d1889b`](https://github.com/amaciasestevez/IOU-app/tree/8d1889b6bc7bc45565792ef13f7e7d3666acb6df) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 7 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 122 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 71 | The code follows the rule |
| Open | 24 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 27 | The rule does not concern this place or the installed version |
| **Total** | **122** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [amaciasestevez__IOU-app.csv](amaciasestevez__IOU-app.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 14 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **24** | |

<details>
<summary>All 24 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [server.ts:104](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/server.ts#L104) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [server.ts:107](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/server.ts#L107) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [server.ts:108](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/server.ts#L108) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [server.ts:110](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/server.ts#L110) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [server.ts:111](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/server.ts#L111) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [server.ts:112](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/server.ts#L112) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-007` | [routes/groups.ts:115](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/routes/groups.ts#L115) | A condition decides whether express#Router runs |
| 8 | `EXPRESS-007` | [routes/groups.ts:149](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/routes/groups.ts#L149) | A condition decides whether express#Router runs |
| 9 | `EXPRESS-007` | [routes/groups.ts:176](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/routes/groups.ts#L176) | A condition decides whether express#Router runs |
| 10 | `EXPRESS-007` | [routes/groups.ts:256](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/routes/groups.ts#L256) | A condition decides whether express#Router runs |
| 11 | `EXPRESS-007` | [routes/groups.ts:284](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/routes/groups.ts#L284) | A condition decides whether express#Router runs |
| 12 | `EXPRESS-007` | [routes/groups.ts:294](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/routes/groups.ts#L294) | A condition decides whether express#Router runs |
| 13 | `EXPRESS-007` | [routes/groups.ts:368](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/routes/groups.ts#L368) | A condition decides whether express#Router runs |
| 14 | `EXPRESS-007` | [routes/groups.ts:396](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/routes/groups.ts#L396) | A condition decides whether express#Router runs |
| 15 | `EXPRESS-007` | [routes/groups.ts:402](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/routes/groups.ts#L402) | A condition decides whether express#Router runs |
| 16 | `EXPRESS-007` | [routes/groups.ts:464](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/routes/groups.ts#L464) | A condition decides whether express#Router runs |
| 17 | `EXPRESS-007` | [routes/groups.ts:470](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/routes/groups.ts#L470) | A condition decides whether express#Router runs |
| 18 | `EXPRESS-007` | [routes/groups.ts:589](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/routes/groups.ts#L589) | A condition decides whether express#Router runs |
| 19 | `EXPRESS-007` | [routes/groups.ts:598](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/routes/groups.ts#L598) | A condition decides whether express#Router runs |
| 20 | `EXPRESS-007` | [routes/transactions.ts:162](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/routes/transactions.ts#L162) | A condition decides whether express#Router runs |
| 21 | `JWT-002` | [routes/auth.ts:87](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/routes/auth.ts#L87) | Unresolved argument of jsonwebtoken#default.sign |
| 22 | `JWT-003` | [middleware/auth.ts:20](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/middleware/auth.ts#L20) | Unresolved argument of jsonwebtoken#default.verify |
| 23 | `JWT-004` | [middleware/auth.ts:20](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/middleware/auth.ts#L20) | Unresolved argument of jsonwebtoken#default.verify |
| 24 | `PINO-007` | [server.ts:25](https://github.com/amaciasestevez/IOU-app/blob/8d1889b6bc7bc45565792ef13f7e7d3666acb6df/server.ts#L25) | Cannot verify pino#default transport.targets |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 59 | 20 | 2 |
| `jsonwebtoken` | 9.0.3 | 0 | 8 | 3 | 5 |
| `helmet` | 8.1.0 | 0 | 0 | 0 | 14 |
| `pino` | 10.3.1 | 0 | 3 | 1 | 3 |
| `@sentry/node` | 10.45.0 | 0 | 0 | 0 | 2 |
| `cors` | 2.8.5 | 0 | 1 | 0 | 1 |
| `pg` | 8.16.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **71** | **24** | **27** |

<details>
<summary>Results by rule (47 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 8 | 6 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 25 | 14 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 25 | 0 | 0 |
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
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 1 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 0 | 0 | 1 |
| [`SENTRY-NODE-009`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/server-utils/src/integrations/express/error-handler.ts#L75-L79) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sentry/node` 10.45.0 (rules cover 11.x), `helmet` 8.1.0 (rules cover 9.x).
- **No matching code.** The rules for `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/bcrypt`, `@types/cors`, `@types/express`, `@types/express-rate-limit`, `@types/jsonwebtoken`, `@types/node`, `@types/pg`, `@types/pino-http`, `bcrypt`, `dotenv`, `express-rate-limit`, `nodemon`, `pino-http`, `pino-pretty`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/amaciasestevez/IOU-app.git
cd IOU-app
git checkout 8d1889b6bc7bc45565792ef13f7e7d3666acb6df
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

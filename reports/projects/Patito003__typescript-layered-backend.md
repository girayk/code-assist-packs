# Patito003/typescript-layered-backend

The scan reported no problems. 18 of the 101 checks stayed open.

| | |
|---|---|
| Project | [Patito003/typescript-layered-backend](https://github.com/Patito003/typescript-layered-backend), "Layered REST API built with TypeScript, Express, Prisma, Zod and PostgreSQL" |
| Commit | [`edc3789`](https://github.com/Patito003/typescript-layered-backend/tree/edc3789243c380ffe9e3cd39a89cd17ca3acf7ff) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 48 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 101 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 62 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 21 | The rule does not concern this place or the installed version |
| **Total** | **101** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Patito003__typescript-layered-backend.csv](Patito003__typescript-layered-backend.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [src/app.ts:32](https://github.com/Patito003/typescript-layered-backend/blob/edc3789243c380ffe9e3cd39a89cd17ca3acf7ff/src/app.ts#L32) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-022` | [src/routes/auth.routes.ts:11](https://github.com/Patito003/typescript-layered-backend/blob/edc3789243c380ffe9e3cd39a89cd17ca3acf7ff/src/routes/auth.routes.ts#L11) | Unresolved argument of express#Router |
| 3 | `EXPRESS-022` | [src/routes/auth.routes.ts:18](https://github.com/Patito003/typescript-layered-backend/blob/edc3789243c380ffe9e3cd39a89cd17ca3acf7ff/src/routes/auth.routes.ts#L18) | Unresolved argument of express#Router |
| 4 | `EXPRESS-022` | [src/routes/client.routes.ts:18](https://github.com/Patito003/typescript-layered-backend/blob/edc3789243c380ffe9e3cd39a89cd17ca3acf7ff/src/routes/client.routes.ts#L18) | Unresolved argument of express#Router |
| 5 | `EXPRESS-022` | [src/routes/client.routes.ts:21](https://github.com/Patito003/typescript-layered-backend/blob/edc3789243c380ffe9e3cd39a89cd17ca3acf7ff/src/routes/client.routes.ts#L21) | Unresolved argument of express#Router |
| 6 | `EXPRESS-022` | [src/routes/client.routes.ts:28](https://github.com/Patito003/typescript-layered-backend/blob/edc3789243c380ffe9e3cd39a89cd17ca3acf7ff/src/routes/client.routes.ts#L28) | Unresolved argument of express#Router |
| 7 | `EXPRESS-022` | [src/routes/client.routes.ts:35](https://github.com/Patito003/typescript-layered-backend/blob/edc3789243c380ffe9e3cd39a89cd17ca3acf7ff/src/routes/client.routes.ts#L35) | Unresolved argument of express#Router |
| 8 | `EXPRESS-022` | [src/routes/client.routes.ts:43](https://github.com/Patito003/typescript-layered-backend/blob/edc3789243c380ffe9e3cd39a89cd17ca3acf7ff/src/routes/client.routes.ts#L43) | Unresolved argument of express#Router |
| 9 | `EXPRESS-022` | [src/routes/contact.routes.ts:18](https://github.com/Patito003/typescript-layered-backend/blob/edc3789243c380ffe9e3cd39a89cd17ca3acf7ff/src/routes/contact.routes.ts#L18) | Unresolved argument of express#Router |
| 10 | `EXPRESS-022` | [src/routes/contact.routes.ts:21](https://github.com/Patito003/typescript-layered-backend/blob/edc3789243c380ffe9e3cd39a89cd17ca3acf7ff/src/routes/contact.routes.ts#L21) | Unresolved argument of express#Router |
| 11 | `EXPRESS-022` | [src/routes/contact.routes.ts:28](https://github.com/Patito003/typescript-layered-backend/blob/edc3789243c380ffe9e3cd39a89cd17ca3acf7ff/src/routes/contact.routes.ts#L28) | Unresolved argument of express#Router |
| 12 | `EXPRESS-022` | [src/routes/contact.routes.ts:35](https://github.com/Patito003/typescript-layered-backend/blob/edc3789243c380ffe9e3cd39a89cd17ca3acf7ff/src/routes/contact.routes.ts#L35) | Unresolved argument of express#Router |
| 13 | `EXPRESS-022` | [src/routes/contact.routes.ts:43](https://github.com/Patito003/typescript-layered-backend/blob/edc3789243c380ffe9e3cd39a89cd17ca3acf7ff/src/routes/contact.routes.ts#L43) | Unresolved argument of express#Router |
| 14 | `EXPRESS-022` | [src/routes/health.routes.ts:8](https://github.com/Patito003/typescript-layered-backend/blob/edc3789243c380ffe9e3cd39a89cd17ca3acf7ff/src/routes/health.routes.ts#L8) | Unresolved argument of express#Router |
| 15 | `JWT-002` | [src/services/auth.service.ts:43](https://github.com/Patito003/typescript-layered-backend/blob/edc3789243c380ffe9e3cd39a89cd17ca3acf7ff/src/services/auth.service.ts#L43) | Unresolved argument of jsonwebtoken#default.sign |
| 16 | `JWT-003` | [src/middlewares/auth.middleware.ts:27](https://github.com/Patito003/typescript-layered-backend/blob/edc3789243c380ffe9e3cd39a89cd17ca3acf7ff/src/middlewares/auth.middleware.ts#L27) | Unresolved argument of jsonwebtoken#default.verify |
| 17 | `JWT-004` | [src/middlewares/auth.middleware.ts:27](https://github.com/Patito003/typescript-layered-backend/blob/edc3789243c380ffe9e3cd39a89cd17ca3acf7ff/src/middlewares/auth.middleware.ts#L27) | Unresolved argument of jsonwebtoken#default.verify |
| 18 | `PINO-007` | [src/config/logger.ts:6](https://github.com/Patito003/typescript-layered-backend/blob/edc3789243c380ffe9e3cd39a89cd17ca3acf7ff/src/config/logger.ts#L6) | Cannot verify pino#default transport.targets |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.3.0 | 0 | 10 | 14 | 0 |
| `zod` | 4.6.7 | 0 | 24 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 8 | 3 | 5 |
| `helmet` | 9.0.0 | 0 | 9 | 0 | 5 |
| `@prisma/client` | 5.22.0 | 0 | 0 | 0 | 7 |
| `pino` | 10.4.0 | 0 | 3 | 1 | 3 |
| `vitest` | 5.1.2 | 0 | 7 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 1 | 0 | 1 |
| **Total** | | **0** | **62** | **18** | **21** |

<details>
<summary>Results by rule (56 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 7 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 13 | 0 |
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
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 4 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 8 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 14 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 5.22.0 (rules cover 7.x).
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/bcrypt`, `@types/cors`, `@types/express`, `@types/jsonwebtoken`, `@types/node`, `@types/sanitize-html`, `@vitest/coverage-v8`, `bcrypt`, `dotenv`, `express-rate-limit`, `pino-http`, `pino-pretty`, `prisma`, `sanitize-html`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Patito003/typescript-layered-backend.git
cd typescript-layered-backend
git checkout edc3789243c380ffe9e3cd39a89cd17ca3acf7ff
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

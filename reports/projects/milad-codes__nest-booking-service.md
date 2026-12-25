# milad-codes/nest-booking-service

The scan reported no problems. 16 of the 53 checks stayed open.

| | |
|---|---|
| Project | [milad-codes/nest-booking-service](https://github.com/milad-codes/nest-booking-service), "Booking API for shared resources (NestJS, PostgreSQL): overlaps rejected by the database, idempotent retries, refresh-token rotation, OpenAPI and metrics." |
| Commit | [`22480f9`](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 57 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 53 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 29 | The code follows the rule |
| Open | 16 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 8 | The rule does not concern this place or the installed version |
| **Total** | **53** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [milad-codes__nest-booking-service.csv](milad-codes__nest-booking-service.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **16** | |

<details>
<summary>All 16 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MIKRO-012` | [src/auth/auth.service.ts:27](https://github.com/milad-codes/nest-booking-service/blob/22480f9e3922ae96d47f68ef1b5035fcf871dc64/src/auth/auth.service.ts#L27) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 2 | `MIKRO-012` | [src/auth/auth.service.ts:41](https://github.com/milad-codes/nest-booking-service/blob/22480f9e3922ae96d47f68ef1b5035fcf871dc64/src/auth/auth.service.ts#L41) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 3 | `MIKRO-012` | [src/auth/auth.service.ts:97](https://github.com/milad-codes/nest-booking-service/blob/22480f9e3922ae96d47f68ef1b5035fcf871dc64/src/auth/auth.service.ts#L97) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 4 | `MIKRO-012` | [src/bookings/bookings.service.ts:63](https://github.com/milad-codes/nest-booking-service/blob/22480f9e3922ae96d47f68ef1b5035fcf871dc64/src/bookings/bookings.service.ts#L63) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 5 | `MIKRO-012` | [src/bookings/bookings.service.ts:139](https://github.com/milad-codes/nest-booking-service/blob/22480f9e3922ae96d47f68ef1b5035fcf871dc64/src/bookings/bookings.service.ts#L139) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 6 | `MIKRO-012` | [src/common/idempotency/idempotency.service.ts:47](https://github.com/milad-codes/nest-booking-service/blob/22480f9e3922ae96d47f68ef1b5035fcf871dc64/src/common/idempotency/idempotency.service.ts#L47) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 7 | `MIKRO-012` | [src/resources/resources.service.ts:23](https://github.com/milad-codes/nest-booking-service/blob/22480f9e3922ae96d47f68ef1b5035fcf871dc64/src/resources/resources.service.ts#L23) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 8 | `MIKRO-012` | [src/resources/resources.service.ts:40](https://github.com/milad-codes/nest-booking-service/blob/22480f9e3922ae96d47f68ef1b5035fcf871dc64/src/resources/resources.service.ts#L40) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 9 | `MIKRO-012` | [src/resources/resources.service.ts:55](https://github.com/milad-codes/nest-booking-service/blob/22480f9e3922ae96d47f68ef1b5035fcf871dc64/src/resources/resources.service.ts#L55) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 10 | `MIKRO-012` | [src/resources/resources.service.ts:56](https://github.com/milad-codes/nest-booking-service/blob/22480f9e3922ae96d47f68ef1b5035fcf871dc64/src/resources/resources.service.ts#L56) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 11 | `MIKRO-012` | [src/users/users.controller.ts:23](https://github.com/milad-codes/nest-booking-service/blob/22480f9e3922ae96d47f68ef1b5035fcf871dc64/src/users/users.controller.ts#L23) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 12 | `MIKRO-014` | [src/bookings/bookings.service.ts:94](https://github.com/milad-codes/nest-booking-service/blob/22480f9e3922ae96d47f68ef1b5035fcf871dc64/src/bookings/bookings.service.ts#L94) | Cannot verify @mikro-orm/postgresql#EntityManager orderBy |
| 13 | `NEST-JWT-001` | [src/auth/auth.service.ts:125](https://github.com/milad-codes/nest-booking-service/blob/22480f9e3922ae96d47f68ef1b5035fcf871dc64/src/auth/auth.service.ts#L125) | Unresolved payload or options |
| 14 | `NEST-REFLECTOR-001` | [src/auth/auth.guards.ts:28](https://github.com/milad-codes/nest-booking-service/blob/22480f9e3922ae96d47f68ef1b5035fcf871dc64/src/auth/auth.guards.ts#L28) | Unresolved argument of @nestjs/core#Reflector |
| 15 | `NEST-REFLECTOR-001` | [src/auth/auth.guards.ts:57](https://github.com/milad-codes/nest-booking-service/blob/22480f9e3922ae96d47f68ef1b5035fcf871dc64/src/auth/auth.guards.ts#L57) | Unresolved argument of @nestjs/core#Reflector |
| 16 | `PINO-011` | [test/unit/logging.spec.ts:31](https://github.com/milad-codes/nest-booking-service/blob/22480f9e3922ae96d47f68ef1b5035fcf871dc64/test/unit/logging.spec.ts#L31) | Cannot verify pino#pino redact.paths |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@mikro-orm/core` | 7.2.5 | 0 | 1 | 12 | 0 |
| `pino` | 10.4.0 | 0 | 3 | 1 | 3 |
| `zod` | 4.6.7 | 0 | 7 | 0 | 0 |
| `@nestjs/core` | 12.3.2 | 0 | 3 | 2 | 0 |
| `@nestjs/jwt` | 12.0.3 | 0 | 2 | 1 | 2 |
| `@nestjs/config` | 12.0.1 | 0 | 2 | 0 | 1 |
| `@nestjs/throttler` | 6.7.1 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 12.0.5 | 0 | 1 | 0 | 1 |
| `supertest` | 7.3.1 | 0 | 2 | 0 | 0 |
| `@mikro-orm/postgresql` | 7.2.5 | 0 | 1 | 0 | 0 |
| `@nestjs/cli` | 12.0.11 | 0 | 1 | 0 | 0 |
| `@nestjs/testing` | 12.3.2 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 1 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 1 |
| `@mikro-orm/nestjs` | 7.1.0 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **29** | **16** | **8** |

<details>
<summary>Results by rule (37 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 0 | 11 | 0 |
| [`MIKRO-014`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L1152-L1154) | 0 | 0 | 1 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 1 | 0 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 1 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@mikro-orm/nestjs`, `@nestjs/terminus` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@mikro-orm/cli`, `@mikro-orm/migrations`, `@nestjs/common`, `@nestjs/platform-express`, `@node-rs/argon2`, `@types/express`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `nestjs-pino`, `oxlint`, `pino-http`, `pino-pretty`, `prettier`, `prom-client`, `reflect-metadata`, `source-map-support`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/milad-codes/nest-booking-service.git
cd nest-booking-service
git checkout 22480f9e3922ae96d47f68ef1b5035fcf871dc64
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

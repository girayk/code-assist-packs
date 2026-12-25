# Fakhripm/lptest-prime-nestjs

The scan reported no problems. 20 of the 602 checks stayed open.

| | |
|---|---|
| Project | [Fakhripm/lptest-prime-nestjs](https://github.com/Fakhripm/lptest-prime-nestjs), "A production-ready NestJS boilerplate with authentication, TypeORM, Swagger and more." |
| Commit | [`8a62d5b`](https://github.com/Fakhripm/lptest-prime-nestjs/tree/8a62d5b55036ff7cc4468704d77d0eaf64dcac33) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 88 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 602 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 563 | The code follows the rule |
| Open | 20 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 19 | The rule does not concern this place or the installed version |
| **Total** | **602** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Fakhripm__lptest-prime-nestjs.csv](Fakhripm__lptest-prime-nestjs.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **20** | |

<details>
<summary>All 20 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-JWT-001` | [src/auth/auth.service.ts:87](https://github.com/Fakhripm/lptest-prime-nestjs/blob/8a62d5b55036ff7cc4468704d77d0eaf64dcac33/src/auth/auth.service.ts#L87) | Unresolved payload or options |
| 2 | `NEST-OAS-006` | [src/main.ts:65](https://github.com/Fakhripm/lptest-prime-nestjs/blob/8a62d5b55036ff7cc4468704d77d0eaf64dcac33/src/main.ts#L65) | A condition decides whether @nestjs/swagger#SwaggerModule.setup runs |
| 3 | `NEST-PASSPORT-001` | [src/auth/strategy/jwt.strategy.ts:14](https://github.com/Fakhripm/lptest-prime-nestjs/blob/8a62d5b55036ff7cc4468704d77d0eaf64dcac33/src/auth/strategy/jwt.strategy.ts#L14) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 4 | `NEST-PIPE-002` | [src/main.ts:46](https://github.com/Fakhripm/lptest-prime-nestjs/blob/8a62d5b55036ff7cc4468704d77d0eaf64dcac33/src/main.ts#L46) | Unproven argument context |
| 5 | `NEST-REFLECTOR-001` | [src/auth/strategy/roles.guard.ts:11](https://github.com/Fakhripm/lptest-prime-nestjs/blob/8a62d5b55036ff7cc4468704d77d0eaf64dcac33/src/auth/strategy/roles.guard.ts#L11) | Unresolved argument of @nestjs/core#Reflector |
| 6 | `NEST-REFLECTOR-001` | [src/organizations/organization.guard.ts:41](https://github.com/Fakhripm/lptest-prime-nestjs/blob/8a62d5b55036ff7cc4468704d77d0eaf64dcac33/src/organizations/organization.guard.ts#L41) | Unresolved argument of @nestjs/core#Reflector |
| 7 | `PINO-003` | [src/logger/pino.ts:40](https://github.com/Fakhripm/lptest-prime-nestjs/blob/8a62d5b55036ff7cc4468704d77d0eaf64dcac33/src/logger/pino.ts#L40) | Cannot verify pino#default transport |
| 8 | `PINO-006` | [src/logger/pino.ts:22](https://github.com/Fakhripm/lptest-prime-nestjs/blob/8a62d5b55036ff7cc4468704d77d0eaf64dcac33/src/logger/pino.ts#L22) | A condition decides whether pino#default.transport runs |
| 9 | `PINO-011` | [src/logger/pino.ts:40](https://github.com/Fakhripm/lptest-prime-nestjs/blob/8a62d5b55036ff7cc4468704d77d0eaf64dcac33/src/logger/pino.ts#L40) | Cannot verify pino#default redact.paths |
| 10 | `TYPEORM-007` | [src/auth/refresh-token.service.ts:108](https://github.com/Fakhripm/lptest-prime-nestjs/blob/8a62d5b55036ff7cc4468704d77d0eaf64dcac33/src/auth/refresh-token.service.ts#L108) | Cannot verify typeorm#Repository where |
| 11 | `TYPEORM-007` | [src/organizations/organization.guard.ts:55](https://github.com/Fakhripm/lptest-prime-nestjs/blob/8a62d5b55036ff7cc4468704d77d0eaf64dcac33/src/organizations/organization.guard.ts#L55) | Cannot verify typeorm#Repository where |
| 12 | `TYPEORM-007` | [src/tasks/tasks.service.ts:53](https://github.com/Fakhripm/lptest-prime-nestjs/blob/8a62d5b55036ff7cc4468704d77d0eaf64dcac33/src/tasks/tasks.service.ts#L53) | Cannot verify typeorm#Repository where |
| 13 | `TYPEORM-007` | [src/users/users.service.ts:38](https://github.com/Fakhripm/lptest-prime-nestjs/blob/8a62d5b55036ff7cc4468704d77d0eaf64dcac33/src/users/users.service.ts#L38) | Cannot verify typeorm#Repository where |
| 14 | `TYPEORM-007` | [src/users/users.service.ts:42](https://github.com/Fakhripm/lptest-prime-nestjs/blob/8a62d5b55036ff7cc4468704d77d0eaf64dcac33/src/users/users.service.ts#L42) | Cannot verify typeorm#Repository where |
| 15 | `TYPEORM-008` | [src/organizations/organizations.service.ts:180](https://github.com/Fakhripm/lptest-prime-nestjs/blob/8a62d5b55036ff7cc4468704d77d0eaf64dcac33/src/organizations/organizations.service.ts#L180) | Cannot verify typeorm#EntityManager where |
| 16 | `TYPEORM-009` | [src/auth/refresh-token.service.ts:81](https://github.com/Fakhripm/lptest-prime-nestjs/blob/8a62d5b55036ff7cc4468704d77d0eaf64dcac33/src/auth/refresh-token.service.ts#L81) | Unresolved argument of typeorm#Repository |
| 17 | `TYPEORM-009` | [src/auth/refresh-token.service.ts:87](https://github.com/Fakhripm/lptest-prime-nestjs/blob/8a62d5b55036ff7cc4468704d77d0eaf64dcac33/src/auth/refresh-token.service.ts#L87) | Unresolved argument of typeorm#Repository |
| 18 | `TYPEORM-009` | [src/organizations/organizations.service.ts:82](https://github.com/Fakhripm/lptest-prime-nestjs/blob/8a62d5b55036ff7cc4468704d77d0eaf64dcac33/src/organizations/organizations.service.ts#L82) | Unresolved argument of typeorm#Repository |
| 19 | `TYPEORM-009` | [src/users/users.service.ts:48](https://github.com/Fakhripm/lptest-prime-nestjs/blob/8a62d5b55036ff7cc4468704d77d0eaf64dcac33/src/users/users.service.ts#L48) | Unresolved argument of typeorm#Repository |
| 20 | `TYPEORM-009` | [src/users/users.service.ts:58](https://github.com/Fakhripm/lptest-prime-nestjs/blob/8a62d5b55036ff7cc4468704d77d0eaf64dcac33/src/users/users.service.ts#L58) | Unresolved argument of typeorm#Repository |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 499 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 20 | 0 | 0 |
| `@nestjs/core` | 12.4.0 | 0 | 16 | 3 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 15 |
| `typeorm` | 1.1.2 | 0 | 2 | 11 | 0 |
| `@nestjs/testing` | 12.4.0 | 0 | 12 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 2 | 3 | 3 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 0 | 1 |
| `@nestjs/jwt` | 12.0.4 | 0 | 2 | 1 | 0 |
| `@nestjs/throttler` | 6.7.1 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 12.1.1 | 0 | 1 | 1 | 0 |
| `@nestjs/cli` | 12.0.12 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.1 | 0 | 0 | 1 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.0 | 0 | 1 | 0 | 0 |
| `@nestjs/schedule` | 12.0.3 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **563** | **20** | **19** |

<details>
<summary>Results by rule (60 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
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
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 12 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 1 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 12 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 6 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 6 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 6 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 3 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 0 |
| [`PINO-006`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 1 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 79 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 259 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 79 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 81 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 5 | 0 |
| [`TYPEORM-008`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 1 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 5 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `@nestjs/schedule`, `@nestjs/terminus`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@eslint/js`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@nestjs/schematics`, `@opentelemetry/api`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/instrumentation-http`, `@opentelemetry/instrumentation-pg`, `@opentelemetry/instrumentation-pino`, `@opentelemetry/resources`, `@opentelemetry/sdk-node`, `@opentelemetry/semantic-conventions`, `@swc/core`, `@types/express`, `@types/node`, `@types/passport-jwt`, `@types/supertest`, `@vitest/coverage-v8`, `autocannon`, `bcryptjs`, `class-transformer`, `class-validator`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `husky`, `passport-jwt`, `pino-pretty`, `prettier`, `reflect-metadata`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `typescript-eslint`, `unplugin-swc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Fakhripm/lptest-prime-nestjs.git
cd lptest-prime-nestjs
git checkout 8a62d5b55036ff7cc4468704d77d0eaf64dcac33
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

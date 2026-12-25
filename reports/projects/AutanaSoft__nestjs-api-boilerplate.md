# AutanaSoft/nestjs-api-boilerplate

The scan reported no problems. 23 of the 1,313 checks stayed open.

| | |
|---|---|
| Project | [AutanaSoft/nestjs-api-boilerplate](https://github.com/AutanaSoft/nestjs-api-boilerplate), "A secure NestJS 12 API boilerplate for TypeScript applications." |
| Commit | [`3d5fe43`](https://github.com/AutanaSoft/nestjs-api-boilerplate/tree/3d5fe431777d91c805e92a9038b0fd19853cedf6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-24 |
| Source files | 161 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,313 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,271 | The code follows the rule |
| Open | 23 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 19 | The rule does not concern this place or the installed version |
| **Total** | **1,313** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AutanaSoft__nestjs-api-boilerplate.csv](AutanaSoft__nestjs-api-boilerplate.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 21 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **23** | |

<details>
<summary>All 23 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-ASYNC-CONTEXT-001` | [src/common/observability/context/request-context.service.ts:13](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/src/common/observability/context/request-context.service.ts#L13) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 2 | `NEST-ASYNC-CONTEXT-001` | [src/common/observability/context/request-context.service.ts:23](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/src/common/observability/context/request-context.service.ts#L23) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 3 | `NEST-JWT-001` | [src/modules/auth/auth.config.spec.ts:37](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/src/modules/auth/auth.config.spec.ts#L37) | Unresolved payload or options |
| 4 | `NEST-JWT-001` | [src/modules/auth/auth.service.ts:71](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/src/modules/auth/auth.service.ts#L71) | Unresolved payload or options |
| 5 | `NEST-JWT-001` | [src/modules/auth/auth.service.ts:115](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/src/modules/auth/auth.service.ts#L115) | Unresolved payload or options |
| 6 | `NEST-JWT-001` | [src/modules/auth/guards/access-token.guard.spec.ts:17](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/src/modules/auth/guards/access-token.guard.spec.ts#L17) | Unresolved payload or options |
| 7 | `NEST-JWT-001` | [test/modules/auth/sign-out.e2e-suite.ts:59](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/test/modules/auth/sign-out.e2e-suite.ts#L59) | Unresolved payload or options |
| 8 | `NEST-JWT-001` | [test/modules/auth/sign-out.e2e-suite.ts:60](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/test/modules/auth/sign-out.e2e-suite.ts#L60) | Unresolved payload or options |
| 9 | `NEST-JWT-001` | [test/modules/auth/sign-out.e2e-suite.ts:61](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/test/modules/auth/sign-out.e2e-suite.ts#L61) | Unresolved payload or options |
| 10 | `NEST-JWT-001` | [test/modules/auth/sign-out.e2e-suite.ts:62](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/test/modules/auth/sign-out.e2e-suite.ts#L62) | Unresolved payload or options |
| 11 | `NEST-JWT-001` | [test/modules/auth/sign-out.e2e-suite.ts:63](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/test/modules/auth/sign-out.e2e-suite.ts#L63) | Unresolved payload or options |
| 12 | `NEST-REFLECTOR-001` | [src/modules/auth/guards/access-token.guard.ts:27](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/src/modules/auth/guards/access-token.guard.ts#L27) | Unresolved argument of @nestjs/core#Reflector |
| 13 | `NEST-VALIDATE-001` | [src/common/validation/validation.module.ts:9](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/src/common/validation/validation.module.ts#L9) | Unresolved argument of @nestjs/common#StandardSchemaValidationPipe |
| 14 | `PG-006` | [test/support/e2e-database.ts:44](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/test/support/e2e-database.ts#L44) | Unresolved argument of pg#Pool |
| 15 | `PG-006` | [test/support/e2e-database.ts:58](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/test/support/e2e-database.ts#L58) | Unresolved argument of pg#Pool |
| 16 | `PG-008` | [test/support/e2e-database.ts:44](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/test/support/e2e-database.ts#L44) | Cannot verify pg#Pool text |
| 17 | `PG-008` | [test/support/e2e-database.ts:58](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/test/support/e2e-database.ts#L58) | Cannot verify pg#Pool text |
| 18 | `PG-010` | [test/support/e2e-database.ts:44](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/test/support/e2e-database.ts#L44) | Unresolved condition argument of pg#Pool |
| 19 | `PG-010` | [test/support/e2e-database.ts:58](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/test/support/e2e-database.ts#L58) | Unresolved condition argument of pg#Pool |
| 20 | `SUPERTEST-009` | [test/modules/auth/change-password.e2e-suite.ts:227](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/test/modules/auth/change-password.e2e-suite.ts#L227) | A condition decides whether supertest#default runs |
| 21 | `SUPERTEST-009` | [test/modules/auth/change-password.e2e-suite.ts:231](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/test/modules/auth/change-password.e2e-suite.ts#L231) | A condition decides whether supertest#default runs |
| 22 | `ZOD-027` | [src/common/serialization/serialization.module.spec.ts:16](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/src/common/serialization/serialization.module.spec.ts#L16) | Unresolved argument of zod#z.object |
| 23 | `ZOD-056` | [src/common/serialization/serialization.module.spec.ts:16](https://github.com/AutanaSoft/nestjs-api-boilerplate/blob/3d5fe431777d91c805e92a9038b0fd19853cedf6/src/common/serialization/serialization.module.spec.ts#L16) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 1,033 | 2 | 0 |
| `zod` | 4.5.4 | 0 | 133 | 2 | 0 |
| `vitest` | 5.0.1 | 0 | 36 | 0 | 0 |
| `@nestjs/jwt` | 12.0.1 | 0 | 10 | 9 | 3 |
| `pg` | 8.23.0 | 0 | 15 | 6 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 15 |
| `rxjs` | 7.8.2 | 0 | 13 | 0 | 0 |
| `@nestjs/config` | 12.0.0 | 0 | 12 | 0 | 0 |
| `@prisma/client` | 7.10.0 | 0 | 8 | 0 | 0 |
| `@nestjs/core` | 12.0.1 | 0 | 1 | 4 | 0 |
| `@nestjs/testing` | 12.0.3 | 0 | 5 | 0 | 0 |
| `@nestjs/throttler` | 6.5.0 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 12.0.1 | 0 | 1 | 0 | 1 |
| `@nestjs/cli` | 12.0.3 | 0 | 1 | 0 | 0 |
| `@nestjs/terminus` | 12.0.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,271** | **23** | **19** |

<details>
<summary>Results by rule (73 rules)</summary>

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
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-003`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45) | 0 | 9 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 9 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 8 | 0 | 3 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 5 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/standard-schema-validation.pipe.ts) | 0 | 0 | 1 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 2 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 2 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 2 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 2 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 2 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 2 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 2 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 12 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 180 | 0 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 498 | 0 | 0 |
| [`SUPERTEST-006`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 181 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 171 | 2 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 15 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 3 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 10 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 7 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 41 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 7 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 78 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `@nestjs/terminus` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@nestjs/common`, `@nestjs/mau`, `@nestjs/observe`, `@nestjs/platform-express`, `@nestjs/schematics`, `@prisma/adapter-pg`, `@swc/cli`, `@swc/core`, `@types/express`, `@types/node`, `@types/pg`, `@types/supertest`, `@vitest/coverage-v8`, `argon2`, `dotenv`, `husky`, `lint-staged`, `markdownlint-cli2`, `oxlint`, `prettier`, `prisma`, `reflect-metadata`, `source-map-support`, `tsx`, `typescript`, `unplugin-swc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AutanaSoft/nestjs-api-boilerplate.git
cd nestjs-api-boilerplate
git checkout 3d5fe431777d91c805e92a9038b0fd19853cedf6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

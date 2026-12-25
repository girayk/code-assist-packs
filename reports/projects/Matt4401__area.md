# Matt4401/area

The scan reported no problems. 29 of the 1,050 checks stayed open.

| | |
|---|---|
| Project | [Matt4401/area](https://github.com/Matt4401/area) |
| Commit | [`22db8f9`](https://github.com/Matt4401/area/tree/22db8f985aa3477ad2b1fee9758aae04bac1b2cd) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 452 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,050 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 943 | The code follows the rule |
| Open | 29 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 78 | The rule does not concern this place or the installed version |
| **Total** | **1,050** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Matt4401__area.csv](Matt4401__area.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 23 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 5 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **29** | |

<details>
<summary>All 29 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [apps/core/src/modules/identity/auth.ts:43](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/core/src/modules/identity/auth.ts#L43) | Cannot verify better-auth#betterAuth secret |
| 2 | `JOSE-006` | [apps/core/src/modules/identity/auth.integration.test.ts:236](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/core/src/modules/identity/auth.integration.test.ts#L236) | Cannot verify jose#createLocalJWKSet keys |
| 3 | `NEST-ASYNC-CONTEXT-001` | [packages/connector-kit/src/reaction.ts:178](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/packages/connector-kit/src/reaction.ts#L178) | A condition decides whether node:async_hooks#AsyncLocalStorage runs |
| 4 | `NEST-CONFIG-001` | [packages/config/src/config-module.ts:34](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/packages/config/src/config-module.ts#L34) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 5 | `NEST-GUARD-001` | [apps/core/src/modules/catalog/param-options.controller.ts:60](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/core/src/modules/catalog/param-options.controller.ts#L60) | Unresolved callable member canActivate |
| 6 | `NEST-GUARD-001` | [apps/core/src/modules/identity/auth.controller.ts:76](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/core/src/modules/identity/auth.controller.ts#L76) | Unresolved callable member canActivate |
| 7 | `NEST-GUARD-001` | [apps/core/src/modules/identity/google-id-token.controller.ts:48](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/core/src/modules/identity/google-id-token.controller.ts#L48) | Unresolved callable member canActivate |
| 8 | `NEST-GUARD-001` | [apps/core/src/modules/identity/google-start.controller.ts:42](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/core/src/modules/identity/google-start.controller.ts#L42) | Unresolved callable member canActivate |
| 9 | `NEST-GUARD-001` | [apps/core/src/modules/identity/registration.controller.ts:37](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/core/src/modules/identity/registration.controller.ts#L37) | Unresolved callable member canActivate |
| 10 | `NEST-HEALTH-006` | [apps/core/src/modules/gateway/scheduler.health.ts:22](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/core/src/modules/gateway/scheduler.health.ts#L22) | Cannot verify @nestjs/terminus#HealthIndicatorService.check status |
| 11 | `NEST-HEALTH-006` | [packages/messaging/src/broker.health.ts:20](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/packages/messaging/src/broker.health.ts#L20) | Cannot verify @nestjs/terminus#HealthIndicatorService.check status |
| 12 | `NEST-REFLECTOR-002` | [packages/connector-kit/src/options.ts:81](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/packages/connector-kit/src/options.ts#L81) | Unresolved argument of @nestjs/core#Reflector |
| 13 | `NEST-REFLECTOR-002` | [packages/messaging/src/delivery.interceptor.ts:58](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/packages/messaging/src/delivery.interceptor.ts#L58) | Unresolved argument of @nestjs/core#Reflector |
| 14 | `NODEMAILER-009` | [apps/core/src/modules/identity/mail/confirmation-mailer.ts:42](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/core/src/modules/identity/mail/confirmation-mailer.ts#L42) | Cannot verify nodemailer#createTransport secure |
| 15 | `OPENAPI-FETCH-005` | [apps/web/src/\_\_tests\_\_/api.spec.ts:12](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/web/src/__tests__/api.spec.ts#L12) | Cannot verify openapi-fetch#default fetch |
| 16 | `VUE-005` | [apps/web/src/main.ts:12](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/web/src/main.ts#L12) | Unresolved argument of vue#createApp |
| 17 | `VUE-007` | [apps/web/src/main.ts:12](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/web/src/main.ts#L12) | Unresolved argument of vue#createApp |
| 18 | `VUE-007` | [apps/web/src/main.ts:12](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/web/src/main.ts#L12) | Unresolved argument of vue#createApp |
| 19 | `VUE-007` | [apps/web/src/main.ts:12](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/web/src/main.ts#L12) | Unresolved argument of vue#createApp |
| 20 | `VUE-007` | [apps/web/src/main.ts:12](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/web/src/main.ts#L12) | Unresolved argument of vue#createApp |
| 21 | `ZOD-027` | [apps/core/src/modules/engine/runs.controller.ts:26](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/core/src/modules/engine/runs.controller.ts#L26) | Unresolved argument of zod#z.object |
| 22 | `ZOD-027` | [apps/core/src/modules/engine/runs.controller.ts:30](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/core/src/modules/engine/runs.controller.ts#L30) | Unresolved argument of zod#z.object |
| 23 | `ZOD-027` | [apps/core/src/modules/engine/runs.controller.ts:33](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/core/src/modules/engine/runs.controller.ts#L33) | Unresolved argument of zod#z.object |
| 24 | `ZOD-027` | [apps/core/src/modules/gateway/http/problem-details.test.ts:28](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/core/src/modules/gateway/http/problem-details.test.ts#L28) | Unresolved argument of zod#z.object |
| 25 | `ZOD-027` | [apps/core/src/modules/workflow/workflow.controller.ts:23](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/core/src/modules/workflow/workflow.controller.ts#L23) | Unresolved argument of zod#z.object |
| 26 | `ZOD-027` | [packages/db/src/migrate.ts:42](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/packages/db/src/migrate.ts#L42) | Unresolved argument of zod#z.object |
| 27 | `ZOD-027` | [packages/messaging/test/messaging.integration.test.ts:87](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/packages/messaging/test/messaging.integration.test.ts#L87) | Unresolved argument of zod#z.object |
| 28 | `ZOD-031` | [apps/core/src/modules/gateway/http/problem-details.test.ts:28](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/core/src/modules/gateway/http/problem-details.test.ts#L28) | Unresolved argument of zod#z.array |
| 29 | `ZOD-056` | [apps/core/src/modules/gateway/http/problem-details.test.ts:28](https://github.com/Matt4401/area/blob/22db8f985aa3477ad2b1fee9758aae04bac1b2cd/apps/core/src/modules/gateway/http/problem-details.test.ts#L28) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/user-event` | 14.6.14 | 0 | 474 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 214 | 9 | 0 |
| `vitest` | 5.1.2 | 0 | 150 | 0 | 0 |
| `drizzle-orm` | 1.0.0-rc.6 | 0 | 0 | 0 | 69 |
| `jose` | 6.3.1 | 0 | 30 | 1 | 0 |
| `vue` | 3.5.46 | 0 | 26 | 5 | 0 |
| `openapi-fetch` | 0.17.0 | 0 | 23 | 1 | 4 |
| `@nestjs/testing` | 12.6.3 | 0 | 10 | 0 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 1 | 8 | 0 |
| `nodemailer` | 10.6.6 | 0 | 3 | 1 | 3 |
| `@nestjs/throttler` | 6.8.0 | 0 | 6 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 1 | 1 | 1 |
| `better-auth` | 1.7.30 | 0 | 1 | 1 | 1 |
| `rxjs` | 7.8.2 | 0 | 3 | 0 | 0 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 2 | 0 |
| `fastify` | 5.12.8 | 0 | 1 | 0 | 0 |
| `@nestjs/microservices` | 12.6.3 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.6.3 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **943** | **29** | **78** |

<details>
<summary>Results by rule (73 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 22 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 0 | 38 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 8 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 4 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 6 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 14 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 6 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 1 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 1 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 5 | 0 |
| [`NEST-HEALTH-006`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-indicator-session.ts#L32-L40) | 0 | 0 | 2 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 10 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 3 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 3 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 20 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 1 | 1 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 2 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 2 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 2 | 0 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 1 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 15 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 5 | 0 | 0 |
| [`TLUE-003`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 8 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 10 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 16 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 108 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 37 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 21 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 45 | 0 | 0 |
| [`TLUE-016`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L34-L55) | 0 | 1 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 21 | 0 | 0 |
| [`TLUE-025`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L37) | 0 | 1 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 39 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 39 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 21 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 82 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 4 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 21 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 128 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 1 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 4 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 4 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 20 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 7 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 6 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 6 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 23 | 7 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 24 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 27 | 1 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 119 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.6 (rules cover 0.x).
- **No matching code.** The rules for `@nestjs/microservices`, `@nestjs/platform-fastify`, `@nestjs/schedule`, `@nestjs/swagger`, `pg`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/microservices`, so their rules did not run.
- **No rule pack.** 61 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@braintree/sanitize-url`, `@commitlint/cli`, `@commitlint/config-conventional`, `@dagrejs/dagre`, `@eslint/js`, `@fontsource-variable/roboto-flex`, `@histoire/plugin-vue`, `@material-symbols/svg-400`, `@material/material-color-utilities`, `@nestjs/common`, `@nestjs/drizzle`, `@scalar/api-reference`, `@scalar/nestjs-api-reference`, `@swc/core`, `@tailwindcss/vite`, `@tanstack/vue-query`, `@testcontainers/postgresql`, `@testing-library/jest-dom`, `@testing-library/vue`, `@types/node`, `@types/pg`, `@types/sanitize-html`, `@vitejs/plugin-vue`, `@xyflow/vue`, `ajv`, `amqp-connection-manager`, `amqplib`, `cytoscape`, `cytoscape-cose-bilkent`, `dayjs`, `debug`, `drizzle-kit`, `elkjs`, `eslint`, `eslint-config-prettier`, `eslint-plugin-vue`, `eslint-plugin-vuejs-accessibility`, `globals`, `histoire`, `jsdom`, `lefthook`, `mermaid`, `nestjs-zod`, `oauth4webapi`, `openapi-typescript`, `pinia`, `prettier`, `reflect-metadata`, `reka-ui`, `sanitize-html`, `smol-toml`, `testcontainers`, `typescript`, `typescript-eslint`, `unplugin-swc`, `vitepress`, `vitepress-plugin-mermaid`, `vitest-axe`, `vue-i18n`, `vue-router`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Matt4401/area.git
cd area
git checkout 22db8f985aa3477ad2b1fee9758aae04bac1b2cd
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

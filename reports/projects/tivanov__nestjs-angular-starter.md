# tivanov/nestjs-angular-starter

The scan reported 3 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [tivanov/nestjs-angular-starter](https://github.com/tivanov/nestjs-angular-starter) |
| Commit | [`e49b75d`](https://github.com/tivanov/nestjs-angular-starter/tree/e49b75d72069a3ae4320da3fc65edae40af39bac) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 363 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 356 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 3 | Code Assist found that the code breaks the rule |
| Passed | 315 | The code follows the rule |
| Open | 34 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **356** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [tivanov__nestjs-angular-starter.csv](tivanov__nestjs-angular-starter.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 3 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 3 places</summary>

- [frontend/projects/admin-ui/src/app/layout/layout.component.ts:20](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/frontend/projects/admin-ui/src/app/layout/layout.component.ts#L20)
- [frontend/projects/common-ui/auth/http-auth.interceptor.ts:11](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/frontend/projects/common-ui/auth/http-auth.interceptor.ts#L11)
- [frontend/projects/common-ui/base/base-input.component.ts:10](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/frontend/projects/common-ui/base/base-input.component.ts#L10)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 15 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **34** | |

<details>
<summary>All 34 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-AXIOS-003` | [backend/src/users/services/iplocation.service.ts:17](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/users/services/iplocation.service.ts#L17) | Unresolved argument of @nestjs/axios#HttpService |
| 2 | `NEST-CONFIG-003` | [backend/config/index.ts:36](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/config/index.ts#L36) | A condition decides whether @nestjs/config#registerAs runs |
| 3 | `NEST-INT-001` | [backend/src/users/controllers/users.controller.ts:145](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/users/controllers/users.controller.ts#L145) | Unresolved callable member intercept |
| 4 | `NEST-JWT-001` | [backend/src/auth/services/auth.service.ts:143](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/auth/services/auth.service.ts#L143) | Unresolved payload or options |
| 5 | `NEST-JWT-001` | [backend/src/auth/services/auth.service.ts:154](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/auth/services/auth.service.ts#L154) | Unresolved payload or options |
| 6 | `NEST-MONGOOSE-002` | [backend/src/auth/services/auth.service.ts:32](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/auth/services/auth.service.ts#L32) | Unresolved token in InjectModel |
| 7 | `NEST-MONGOOSE-002` | [backend/src/auth/services/identities.service.ts:10](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/auth/services/identities.service.ts#L10) | Unresolved token in InjectModel |
| 8 | `NEST-MONGOOSE-002` | [backend/src/migrations/services/migrations.service.ts:24](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/migrations/services/migrations.service.ts#L24) | Unresolved token in InjectModel |
| 9 | `NEST-MONGOOSE-002` | [backend/src/notifications/services/alerts.service.ts:10](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/notifications/services/alerts.service.ts#L10) | Unresolved token in InjectModel |
| 10 | `NEST-MONGOOSE-002` | [backend/src/notifications/services/contact-request.service.ts:15](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/notifications/services/contact-request.service.ts#L15) | Unresolved token in InjectModel |
| 11 | `NEST-MONGOOSE-002` | [backend/src/system/services/system-config.service.ts:14](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/system/services/system-config.service.ts#L14) | Unresolved token in InjectModel |
| 12 | `NEST-MONGOOSE-002` | [backend/src/tasks/services/task-logs.service.ts:22](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/tasks/services/task-logs.service.ts#L22) | Unresolved token in InjectModel |
| 13 | `NEST-MONGOOSE-002` | [backend/src/tasks/services/tasks.service.ts:26](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/tasks/services/tasks.service.ts#L26) | Unresolved token in InjectModel |
| 14 | `NEST-MONGOOSE-002` | [backend/src/users/services/login-records.service.ts:25](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/users/services/login-records.service.ts#L25) | Unresolved token in InjectModel |
| 15 | `NEST-MONGOOSE-002` | [backend/src/users/services/users.service.ts:43](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/users/services/users.service.ts#L43) | Unresolved token in InjectModel |
| 16 | `NEST-MONGOOSE-002` | [backend/src/utils/services/circuit-breakers.service.ts:20](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/utils/services/circuit-breakers.service.ts#L20) | Unresolved token in InjectModel |
| 17 | `NEST-MONGOOSE-002` | [backend/src/utils/services/mutex.service.ts:20](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/utils/services/mutex.service.ts#L20) | Unresolved token in InjectModel |
| 18 | `NEST-MONGOOSE-005` | [backend/src/auth/services/auth.service.ts:32](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/auth/services/auth.service.ts#L32) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 19 | `NEST-MONGOOSE-005` | [backend/src/auth/services/identities.service.ts:10](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/auth/services/identities.service.ts#L10) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 20 | `NEST-MONGOOSE-005` | [backend/src/migrations/services/migrations.service.ts:24](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/migrations/services/migrations.service.ts#L24) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 21 | `NEST-MONGOOSE-005` | [backend/src/notifications/services/alerts.service.ts:10](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/notifications/services/alerts.service.ts#L10) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 22 | `NEST-MONGOOSE-005` | [backend/src/notifications/services/contact-request.service.ts:15](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/notifications/services/contact-request.service.ts#L15) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 23 | `NEST-MONGOOSE-005` | [backend/src/system/services/system-config.service.ts:14](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/system/services/system-config.service.ts#L14) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 24 | `NEST-MONGOOSE-005` | [backend/src/tasks/services/task-logs.service.ts:22](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/tasks/services/task-logs.service.ts#L22) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 25 | `NEST-MONGOOSE-005` | [backend/src/tasks/services/tasks.service.ts:26](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/tasks/services/tasks.service.ts#L26) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 26 | `NEST-MONGOOSE-005` | [backend/src/users/services/login-records.service.ts:25](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/users/services/login-records.service.ts#L25) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 27 | `NEST-MONGOOSE-005` | [backend/src/users/services/users.service.ts:43](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/users/services/users.service.ts#L43) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 28 | `NEST-MONGOOSE-005` | [backend/src/utils/services/circuit-breakers.service.ts:20](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/utils/services/circuit-breakers.service.ts#L20) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 29 | `NEST-MONGOOSE-005` | [backend/src/utils/services/mutex.service.ts:20](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/utils/services/mutex.service.ts#L20) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 30 | `NEST-PASSPORT-001` | [backend/src/auth/strategies/jwt.strategy.ts:16](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/auth/strategies/jwt.strategy.ts#L16) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 31 | `NEST-PASSPORT-001` | [backend/src/auth/strategies/local-username-password.strategy.ts:10](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/auth/strategies/local-username-password.strategy.ts#L10) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 32 | `NEST-REFLECTOR-001` | [backend/src/auth/guards/roles-guard.ts:10](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/backend/src/auth/guards/roles-guard.ts#L10) | Unresolved argument of @nestjs/core#Reflector |
| 33 | `RXJS-006` | [frontend/projects/admin-ui/src/app/features/tasks/tasks-list/tasks-list.component.ts:147](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/frontend/projects/admin-ui/src/app/features/tasks/tasks-list/tasks-list.component.ts#L147) | A condition decides whether rxjs#firstValueFrom runs |
| 34 | `RXJS-006` | [frontend/projects/admin-ui/src/app/features/tasks/tasks-list/tasks-list.component.ts:152](https://github.com/tivanov/nestjs-angular-starter/blob/e49b75d72069a3ae4320da3fc65edae40af39bac/frontend/projects/admin-ui/src/app/features/tasks/tasks-list/tasks-list.component.ts#L152) | A condition decides whether rxjs#firstValueFrom runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 246 | 0 | 0 |
| `@nestjs/mongoose` | 12.0.1 | 0 | 22 | 24 | 0 |
| `@nestjs/core` | 12.4.2 | 0 | 25 | 2 | 0 |
| `rxjs` | 7.8.2 | 3 | 4 | 2 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 6 | 1 | 0 |
| `@nestjs/jwt` | 12.0.4 | 0 | 2 | 2 | 3 |
| `@nestjs/testing` | 12.4.2 | 0 | 6 | 0 | 0 |
| `@nestjs/passport` | 12.0.1 | 0 | 0 | 2 | 0 |
| `@nestjs/throttler` | 6.7.1 | 0 | 2 | 0 | 0 |
| `@nestjs/axios` | 12.0.1 | 0 | 0 | 1 | 0 |
| `@nestjs/cli` | 12.0.12 | 0 | 1 | 0 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 1 | 0 | 0 |
| `vitest` | 4.1.12, 5.1.0 | 0 | 0 | 0 | 1 |
| `@nestjs/schedule` | 12.0.3 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 0 | 0 |
| `axios` | 1.21.1 | 0 | 0 | 0 | 0 |
| `mongoose` | 9.12.1 | 0 | 0 | 0 | 0 |
| `multer` | 2.5.0 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 0 | 0 | 0 |
| **Total** | | **3** | **315** | **34** | **4** |

<details>
<summary>Results by rule (33 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-003`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45) | 0 | 0 | 1 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 2 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 23 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 2 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 3 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-001`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L87) | 0 | 3 | 0 | 0 |
| [`NEST-MONGOOSE-002`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44) | 0 | 0 | 12 | 0 |
| [`NEST-MONGOOSE-003`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L116-L124) | 0 | 4 | 0 | 0 |
| [`NEST-MONGOOSE-004`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose-core.module.ts#L105-L111) | 0 | 2 | 0 | 0 |
| [`NEST-MONGOOSE-005`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14) | 0 | 0 | 12 | 0 |
| [`NEST-MONGOOSE-006`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/factories/definitions.factory.ts#L18-L23) | 0 | 13 | 0 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 2 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-STATIC-001`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/serve-static.module.ts#L45-L55) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 6 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 2 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 2 | 2 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 2 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 3 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 32 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 127 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 32 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 55 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/schedule`, `@nestjs/terminus`, `axios`, `mongoose`, `multer`, `passport`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 69 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular/animations`, `@angular/build`, `@angular/cdk`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/material`, `@angular/material-moment-adapter`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/router`, `@eslint/js`, `@fortawesome/angular-fontawesome`, `@fortawesome/fontawesome-svg-core`, `@fortawesome/free-solid-svg-icons`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@tailwindcss/postcss`, `@types/express`, `@types/multer`, `@types/node`, `@types/passport-local`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitest/coverage-v8`, `angular-eslint`, `angular-font-awesome`, `apexcharts`, `axe-core`, `bcrypt`, `class-transformer`, `class-validator`, `concurrently`, `cross-env`, `cypress`, `cypress-axe`, `device-detector-js`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `font-awesome`, `jsdom`, `moment`, `mongoose-paginate-v2`, `ms`, `ng-apexcharts`, `ng-packagr`, `ngx-toastr`, `passport-jwt`, `passport-local`, `passport-twitter`, `postcss`, `prettier`, `reflect-metadata`, `request-ip`, `sharp`, `source-map-support`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tslib`, `typescript`, `typescript-eslint`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/tivanov/nestjs-angular-starter.git
cd nestjs-angular-starter
git checkout e49b75d72069a3ae4320da3fc65edae40af39bac
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

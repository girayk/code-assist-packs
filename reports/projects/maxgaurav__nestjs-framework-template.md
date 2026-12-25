# maxgaurav/nestjs-framework-template

The scan reported 13 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [maxgaurav/nestjs-framework-template](https://github.com/maxgaurav/nestjs-framework-template) |
| Commit | [`8e4529d`](https://github.com/maxgaurav/nestjs-framework-template/tree/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 403 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,008 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 13 | Code Assist found that the code breaks the rule |
| Passed | 879 | The code follows the rule |
| Open | 83 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 33 | The rule does not concern this place or the installed version |
| **Total** | **1,008** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [maxgaurav__nestjs-framework-template.csv](maxgaurav__nestjs-framework-template.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 13 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script: 12, Confirmed by reading the code: 1 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 13 places</summary>

- [src/auth/guards/web/web.guard.ts:12](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/guards/web/web.guard.ts#L12)
- [src/auth/interceptors/append-form-action-header/append-form-action-header.interceptor.ts:10](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/interceptors/append-form-action-header/append-form-action-header.interceptor.ts#L10)
- [src/auth/interceptors/map-user-to-session/map-user-to-session.interceptor.ts:10](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/interceptors/map-user-to-session/map-user-to-session.interceptor.ts#L10)
- [src/auth/interceptors/redirect-if-authenticated/redirect-if-authenticated.interceptor.spec.ts:5](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/interceptors/redirect-if-authenticated/redirect-if-authenticated.interceptor.spec.ts#L5)
- [src/auth/interceptors/redirect-if-authenticated/redirect-if-authenticated.interceptor.ts:11](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/interceptors/redirect-if-authenticated/redirect-if-authenticated.interceptor.ts#L11)
- [src/cluster/services/setup-cluster/setup-cluster.service.ts:23](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/cluster/services/setup-cluster/setup-cluster.service.ts#L23)
- [src/common/interceptors/redirect-route/redirect-route.interceptor.ts:12](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/common/interceptors/redirect-route/redirect-route.interceptor.ts#L12)
- [src/common/services/process-messaging/process-messaging.service.spec.ts:9](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/common/services/process-messaging/process-messaging.service.spec.ts#L9)
- [src/helpers/not-found-pipe.spec.ts:2](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/helpers/not-found-pipe.spec.ts#L2)
- [src/helpers/not-found-pipe.ts:2](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/helpers/not-found-pipe.ts#L2)
- [src/session-manager/interceptors/old-inputs/old-inputs.interceptor.ts:10](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/session-manager/interceptors/old-inputs/old-inputs.interceptor.ts#L10)
- [src/session-manager/interceptors/session-error-validation/session-error-validation.interceptor.ts:8](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/session-manager/interceptors/session-error-validation/session-error-validation.interceptor.ts#L8)
- [src/session-manager/interceptors/setup-intend/setup-intend.interceptor.ts:10](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/session-manager/interceptors/setup-intend/setup-intend.interceptor.ts#L10)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 51 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 21 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 7 | Another function builds it. |
| The call cannot be followed | 4 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **83** | |

<details>
<summary>All 83 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [src/auth/services/jwt-token-manager/jwt-key-set.spec.ts:74](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/services/jwt-token-manager/jwt-key-set.spec.ts#L74) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-002` | [src/auth/services/jwt-token-manager/jwt-key-set.spec.ts:83](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/services/jwt-token-manager/jwt-key-set.spec.ts#L83) | Unresolved argument of jsonwebtoken#default.sign |
| 3 | `MIKRO-004` | [src/databases/middlewares/request-context/request-context.middleware.ts:18](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/databases/middlewares/request-context/request-context.middleware.ts#L18) | Unresolved argument of @mikro-orm/core#RequestContext.create |
| 4 | `MIKRO-012` | [src/repositories/access-token/access-token.repository.ts:21](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/repositories/access-token/access-token.repository.ts#L21) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 5 | `MIKRO-012` | [src/repositories/authorization-challenge/authorization-challenge.repository.ts:59](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/repositories/authorization-challenge/authorization-challenge.repository.ts#L59) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 6 | `MIKRO-012` | [src/repositories/client/client.repository.ts:99](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/repositories/client/client.repository.ts#L99) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 7 | `MIKRO-012` | [src/repositories/client/client.repository.ts:104](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/repositories/client/client.repository.ts#L104) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 8 | `MIKRO-012` | [src/repositories/client/client.repository.ts:147](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/repositories/client/client.repository.ts#L147) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 9 | `MIKRO-012` | [src/repositories/client/client.repository.ts:263](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/repositories/client/client.repository.ts#L263) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 10 | `MIKRO-012` | [src/repositories/client/client.repository.ts:278](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/repositories/client/client.repository.ts#L278) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 11 | `MIKRO-012` | [src/repositories/client/client.repository.ts:287](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/repositories/client/client.repository.ts#L287) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 12 | `MIKRO-012` | [src/repositories/client/client.repository.ts:296](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/repositories/client/client.repository.ts#L296) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 13 | `MIKRO-012` | [src/repositories/magic-link/magic-link.repository.ts:38](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/repositories/magic-link/magic-link.repository.ts#L38) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 14 | `MIKRO-012` | [src/repositories/passkey/passkey.repository.ts:78](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/repositories/passkey/passkey.repository.ts#L78) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 15 | `MIKRO-012` | [src/repositories/passkey/passkey.repository.ts:83](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/repositories/passkey/passkey.repository.ts#L83) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 16 | `MIKRO-012` | [src/repositories/refresh-token/refresh-token.repository.ts:21](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/repositories/refresh-token/refresh-token.repository.ts#L21) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 17 | `MIKRO-012` | [src/repositories/refresh-token/refresh-token.repository.ts:48](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/repositories/refresh-token/refresh-token.repository.ts#L48) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 18 | `MIKRO-012` | [src/repositories/user/user.repository.ts:12](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/repositories/user/user.repository.ts#L12) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 19 | `MIKRO-012` | [src/repositories/user/user.repository.ts:17](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/repositories/user/user.repository.ts#L17) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 20 | `MIKRO-012` | [src/repositories/user/user.repository.ts:26](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/repositories/user/user.repository.ts#L26) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 21 | `MIKRO-012` | [src/repositories/user/user.repository.ts:30](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/repositories/user/user.repository.ts#L30) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 22 | `MIKRO-012` | [test/transaction/transaction-probe.module.ts:45](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/test/transaction/transaction-probe.module.ts#L45) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 23 | `NEST-ASYNC-CONTEXT-001` | [src/transaction-manager/managed-scope.ts:19](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/transaction-manager/managed-scope.ts#L19) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 24 | `NEST-DI-002` | [src/main.ts:125](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/main.ts#L125) | Unresolved lookup lifetime |
| 25 | `NEST-DI-003` | [src/main.ts:125](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/main.ts#L125) | Unresolved lookup lifetime |
| 26 | `NEST-DI-006` | [src/cluster/services/setup-cluster/setup-cluster.service.ts:47](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/cluster/services/setup-cluster/setup-cluster.service.ts#L47) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/cluster/services/setup-cluster/setup-cluster.service.ts:48](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/cluster/services/setup-cluster/setup-cluster.service.ts#L48) | Unresolved registration path declaration:src/common/services/process-messaging/process-messaging.service.ts#ProcessMessagingService |
| 28 | `NEST-DI-006` | [src/common/interceptors/redirect-route/redirect-route.interceptor.ts:17](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/common/interceptors/redirect-route/redirect-route.interceptor.ts#L17) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/common/interceptors/redirect-route/redirect-route.interceptor.ts:18](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/common/interceptors/redirect-route/redirect-route.interceptor.ts#L18) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/common/services/process-messaging/process-messaging.service.ts:29](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/common/services/process-messaging/process-messaging.service.ts#L29) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [src/common/services/process-messaging/process-messaging.service.ts:30](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/common/services/process-messaging/process-messaging.service.ts#L30) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [src/services/logging/logging.service.ts:9](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/services/logging/logging.service.ts#L9) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [src/services/logging/logging.service.ts:12](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/services/logging/logging.service.ts#L12) | Unsupported or implicit key |
| 34 | `NEST-FILTER-001` | [src/auth/controllers/authorization-magic-link.controller.ts:36](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/controllers/authorization-magic-link.controller.ts#L36) | Unproven argument context |
| 35 | `NEST-FILTER-001` | [src/auth/controllers/authorization-mfa/authorization-mfa.controller.ts:35](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/controllers/authorization-mfa/authorization-mfa.controller.ts#L35) | Unproven argument context |
| 36 | `NEST-FILTER-001` | [src/auth/controllers/authorization-passkey/authorization-passkey.controller.ts:32](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/controllers/authorization-passkey/authorization-passkey.controller.ts#L32) | Unproven argument context |
| 37 | `NEST-FILTER-001` | [src/auth/controllers/authorization/authorization.controller.ts:59](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/controllers/authorization/authorization.controller.ts#L59) | Unproven argument context |
| 38 | `NEST-FILTER-001` | [src/auth/controllers/oauth/oauth.controller.ts:116](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/controllers/oauth/oauth.controller.ts#L116) | Unproven argument context |
| 39 | `NEST-GLOBAL-001` | [src/common/common.module.ts:23](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/common/common.module.ts#L23) | Unresolved shared token |
| 40 | `NEST-GLOBAL-001` | [src/environment/environment.module.ts:38](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/environment/environment.module.ts#L38) | Unresolved shared token |
| 41 | `NEST-GLOBAL-002` | [src/common/common.module.ts:23](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/common/common.module.ts#L23) | Unresolved shared token |
| 42 | `NEST-GLOBAL-002` | [src/environment/environment.module.ts:38](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/environment/environment.module.ts#L38) | Unresolved shared token |
| 43 | `NEST-GLOBAL-003` | [src/common/common.module.ts:23](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/common/common.module.ts#L23) | Unresolved shared token |
| 44 | `NEST-GLOBAL-003` | [src/environment/environment.module.ts:38](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/environment/environment.module.ts#L38) | Unresolved shared token |
| 45 | `NEST-GUARD-001` | [src/auth/controllers/authorization-magic-link.controller.ts:42](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/controllers/authorization-magic-link.controller.ts#L42) | Unresolved callable member canActivate |
| 46 | `NEST-GUARD-001` | [src/auth/controllers/authorization/authorization.controller.ts:96](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/controllers/authorization/authorization.controller.ts#L96) | Unresolved callable member canActivate |
| 47 | `NEST-GUARD-001` | [src/auth/controllers/authorization/authorization.controller.ts:157](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/controllers/authorization/authorization.controller.ts#L157) | Unresolved callable member canActivate |
| 48 | `NEST-GUARD-001` | [src/auth/controllers/oauth/oauth.controller.ts:119](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/controllers/oauth/oauth.controller.ts#L119) | Unresolved callable member canActivate |
| 49 | `NEST-HEALTH-002` | [src/health/controllers/health/health.controller.ts:47](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/health/controllers/health/health.controller.ts#L47) | Unresolved unit value |
| 50 | `NEST-HEALTH-002` | [src/health/controllers/health/health.controller.ts:52](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/health/controllers/health/health.controller.ts#L52) | Unresolved unit value |
| 51 | `NEST-INT-002` | [src/main.ts:100](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/main.ts#L100) | Unproven argument context |
| 52 | `NEST-JWT-001` | [src/auth/services/auth/auth.service.ts:134](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/services/auth/auth.service.ts#L134) | Unresolved payload or options |
| 53 | `NEST-JWT-001` | [src/auth/services/jwt-token-manager/jwt-key-set.spec.ts:28](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/services/jwt-token-manager/jwt-key-set.spec.ts#L28) | Unresolved payload or options |
| 54 | `NEST-JWT-001` | [src/auth/services/jwt-token-manager/jwt-key-set.spec.ts:40](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/services/jwt-token-manager/jwt-key-set.spec.ts#L40) | Unresolved payload or options |
| 55 | `NEST-JWT-001` | [src/auth/services/jwt-token-manager/jwt-key-set.spec.ts:49](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/services/jwt-token-manager/jwt-key-set.spec.ts#L49) | Unresolved payload or options |
| 56 | `NEST-JWT-001` | [src/auth/services/jwt-token-manager/jwt-token-manager.service.spec.ts:54](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/services/jwt-token-manager/jwt-token-manager.service.spec.ts#L54) | Unresolved payload or options |
| 57 | `NEST-MOD-001` | [src/common/common.module.ts:12](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/common/common.module.ts#L12) | Unresolved import marker |
| 58 | `NEST-MOD-001` | [src/environment/environment.module.ts:20](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/environment/environment.module.ts#L20) | Unresolved import marker |
| 59 | `NEST-MOD-002` | [src/common/common.module.ts:12](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/common/common.module.ts#L12) | Unresolved import marker |
| 60 | `NEST-MOD-002` | [src/environment/environment.module.ts:20](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/environment/environment.module.ts#L20) | Unresolved import marker |
| 61 | `NEST-MOD-003` | [src/common/common.module.ts:12](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/common/common.module.ts#L12) | Unresolved import marker |
| 62 | `NEST-MOD-003` | [src/environment/environment.module.ts:20](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/environment/environment.module.ts#L20) | Unresolved import marker |
| 63 | `NEST-MOD-004` | [src/common/common.module.ts:12](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/common/common.module.ts#L12) | Unresolved collection entry |
| 64 | `NEST-MOD-004` | [src/environment/environment.module.ts:20](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/environment/environment.module.ts#L20) | Unresolved collection entry |
| 65 | `NEST-MOD-005` | [src/common/common.module.ts:12](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/common/common.module.ts#L12) | Unresolved collection entry |
| 66 | `NEST-MOD-005` | [src/environment/environment.module.ts:20](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/environment/environment.module.ts#L20) | Unresolved collection entry |
| 67 | `NEST-MOD-006` | [src/environment/environment.module.ts:38](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/environment/environment.module.ts#L38) | Unresolved collection entry |
| 68 | `NEST-MOD-008` | [src/environment/environment.module.ts:39](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/environment/environment.module.ts#L39) | Unresolved collection entry |
| 69 | `NEST-MOD-009` | [src/environment/environment.module.ts:39](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/environment/environment.module.ts#L39) | Unresolved local export token |
| 70 | `NEST-PIPE-002` | [src/main.ts:78](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/main.ts#L78) | Unproven argument context |
| 71 | `NEST-PRV-001` | [src/common/common.module.ts:23](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/common/common.module.ts#L23) | Unresolved registration token |
| 72 | `NEST-PRV-001` | [src/environment/environment.module.ts:38](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/environment/environment.module.ts#L38) | Unresolved registration token |
| 73 | `NEST-REFLECTOR-001` | [src/common/interceptors/redirect-route/redirect-route.interceptor.ts:29](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/common/interceptors/redirect-route/redirect-route.interceptor.ts#L29) | Unresolved argument of @nestjs/core#Reflector |
| 74 | `NEST-REFLECTOR-001` | [src/common/interceptors/resource-conversion/resource-conversion.interceptor.ts:23](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/common/interceptors/resource-conversion/resource-conversion.interceptor.ts#L23) | Unresolved argument of @nestjs/core#Reflector |
| 75 | `NEST-REFLECTOR-002` | [src/session-manager/session-manager.module.ts:62](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/session-manager/session-manager.module.ts#L62) | Unresolved argument of @nestjs/core#Reflector |
| 76 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 77 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 78 | `RXJS-008` | [src/auth/interceptors/redirect-if-authenticated/redirect-if-authenticated.interceptor.ts:32](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/src/auth/interceptors/redirect-if-authenticated/redirect-if-authenticated.interceptor.ts#L32) | Unresolved argument of rxjs#throwError |
| 79 | `SUPERTEST-001` | [test/auth/oauth-token.e2e-spec.ts:186](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/test/auth/oauth-token.e2e-spec.ts#L186) | Unresolved argument of supertest#default |
| 80 | `SUPERTEST-007` | [test/auth/oauth-token.e2e-spec.ts:186](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/test/auth/oauth-token.e2e-spec.ts#L186) | Unresolved argument of supertest#default |
| 81 | `SUPERTEST-009` | [test/auth/oauth-token.e2e-spec.ts:181](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/test/auth/oauth-token.e2e-spec.ts#L181) | Unresolved argument of supertest#default |
| 82 | `SUPERTEST-009` | [test/auth/oauth-token.e2e-spec.ts:182](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/test/auth/oauth-token.e2e-spec.ts#L182) | Unresolved argument of supertest#default |
| 83 | `SUPERTEST-009` | [test/auth/oauth-token.e2e-spec.ts:186](https://github.com/maxgaurav/nestjs-framework-template/blob/8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc/test/auth/oauth-token.e2e-spec.ts#L186) | Unresolved argument of supertest#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 612 | 5 | 0 |
| `@nestjs/core` | 12.6.0 | 0 | 56 | 46 | 0 |
| `rxjs` | 7.8.2 | 13 | 54 | 1 | 0 |
| `vitest` | 5.1.1 | 0 | 64 | 0 | 0 |
| `@nestjs/testing` | 12.6.0 | 0 | 39 | 2 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 29 |
| `@mikro-orm/core` | 7.2.13 | 0 | 5 | 20 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 16 | 5 | 3 |
| `jsonwebtoken` | 9.0.3 | 0 | 15 | 2 | 0 |
| `@nestjs/event-emitter` | 12.0.3 | 0 | 4 | 0 | 0 |
| `@mikro-orm/postgresql` | 7.2.13 | 0 | 3 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 12.1.2 | 0 | 1 | 0 | 1 |
| `@nestjs/terminus` | 12.2.0 | 0 | 0 | 2 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `express` | 5.3.0 | 0 | 1 | 0 | 0 |
| `kysely` | 0.29.9 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 1 | 0 | 0 |
| `@mikro-orm/nestjs` | 7.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **13** | **879** | **83** | **33** |

<details>
<summary>Results by rule (87 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 2 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 2 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 2 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 2 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 2 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 2 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 2 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 2 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 2 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 2 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 2 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 2 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 2 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 2 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-004`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/RequestContext.ts#L21-L33) | 0 | 4 | 1 | 0 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 0 | 19 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 3 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 8 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 8 | 0 | 0 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 4 | 0 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 5 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 2 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 2 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 2 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 8 | 4 | 0 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 2 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 15 | 0 | 0 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 5 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 14 | 0 | 3 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 2 | 2 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 2 | 2 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 2 | 2 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 2 | 2 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 2 | 2 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 7 | 1 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 5 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 2 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 2 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 4 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 35 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 2 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 48 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 6 | 1 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 13 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 67 | 1 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 9 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 309 | 0 | 0 |
| [`SUPERTEST-006`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88) | 0 | 14 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 81 | 1 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 131 | 3 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 62 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `@mikro-orm/nestjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@faker-js/faker`, `@mikro-orm/decorators`, `@mikro-orm/migrations`, `@nestjs/authentication`, `@nestjs/common`, `@nestjs/mail`, `@nestjs/platform-express`, `@nestjs/schematics`, `@nestjs/storage`, `@types/bcrypt`, `@types/express`, `@types/express-session`, `@types/inquirer`, `@types/jsonwebtoken`, `@types/node`, `@types/session-file-store`, `@types/supertest`, `@types/twig`, `@vitest/coverage-v8`, `bcrypt`, `class-transformer`, `class-validator`, `concurrently`, `express-session`, `nest-commander`, `nestjs-cls`, `nestjs-form-data`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `rimraf`, `rolldown`, `session-file-store`, `swagger-ui-express`, `ts-enum-util`, `twig`, `typescript`, `typescript-native`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/maxgaurav/nestjs-framework-template.git
cd nestjs-framework-template
git checkout 8e4529d041d20f0282e3a40b7b9c7f00dbf8fffc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

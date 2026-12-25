# Phalcode/gamevault-backend

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [Phalcode/gamevault-backend](https://github.com/Phalcode/gamevault-backend), "the self-hosted gaming platform for drm-free games" |
| Commit | [`6a1ca76`](https://github.com/Phalcode/gamevault-backend/tree/6a1ca7644fa8276b5e0ee7709e85906437c73201) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 298 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 152 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 94 | The code follows the rule |
| Open | 40 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 16 | The rule does not concern this place or the installed version |
| **Total** | **152** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Phalcode__gamevault-backend.csv](Phalcode__gamevault-backend.csv).

## Findings

### 1. Warning: `RXJS-011`, 2 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 2 places</summary>

- [src/interceptors/http-logging.interceptor.ts:10](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/interceptors/http-logging.interceptor.ts#L10)
- [src/modules/games/files.service.ts:20](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/games/files.service.ts#L20)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 34 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 4 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **40** | |

<details>
<summary>All 40 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-FILTER-001` | [src/modules/users/activity.gateway.ts:32](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/users/activity.gateway.ts#L32) | Unproven argument context |
| 2 | `NEST-INT-001` | [src/modules/admin/admin.controller.ts:71](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/admin/admin.controller.ts#L71) | Unresolved callable member intercept |
| 3 | `NEST-INT-001` | [src/modules/games/games.controller.ts:138](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/games/games.controller.ts#L138) | Unresolved callable member intercept |
| 4 | `NEST-INT-001` | [src/modules/media/media.controller.ts:143](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/media/media.controller.ts#L143) | Unresolved callable member intercept |
| 5 | `NEST-INT-001` | [src/modules/savefiles/savefile.controller.ts:73](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/savefiles/savefile.controller.ts#L73) | Unresolved callable member intercept |
| 6 | `NEST-JWT-001` | [src/modules/auth/authentication.service.ts:76](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/authentication.service.ts#L76) | Unresolved payload or options |
| 7 | `NEST-JWT-001` | [src/modules/auth/authentication.service.ts:104](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/authentication.service.ts#L104) | Unresolved payload or options |
| 8 | `NEST-JWT-001` | [src/modules/auth/authentication.service.ts:153](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/authentication.service.ts#L153) | Unresolved payload or options |
| 9 | `NEST-JWT-001` | [src/modules/auth/authentication.service.ts:175](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/authentication.service.ts#L175) | Unresolved payload or options |
| 10 | `NEST-JWT-006` | [src/modules/auth/auth.module.ts:27](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/auth.module.ts#L27) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 11 | `NEST-OAS-006` | [src/main.ts:145](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/main.ts#L145) | A condition decides whether @nestjs/swagger#SwaggerModule.setup runs |
| 12 | `NEST-PASSPORT-001` | [src/modules/auth/strategies/authentication.strategy.ts:11](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/strategies/authentication.strategy.ts#L11) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 13 | `NEST-PASSPORT-001` | [src/modules/auth/strategies/basic-auth.strategy.ts:28](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/strategies/basic-auth.strategy.ts#L28) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 14 | `NEST-PASSPORT-001` | [src/modules/auth/strategies/oauth2.strategy.ts:21](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/strategies/oauth2.strategy.ts#L21) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 15 | `NEST-PASSPORT-001` | [src/modules/auth/strategies/refresh-token.strategy.ts:12](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/strategies/refresh-token.strategy.ts#L12) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 16 | `NEST-PIPE-002` | [src/main.ts:132](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/main.ts#L132) | Unproven argument context |
| 17 | `NEST-REFLECTOR-001` | [src/modules/auth/guards/api-key.guard.ts:30](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/guards/api-key.guard.ts#L30) | Unresolved argument of @nestjs/core#Reflector |
| 18 | `NEST-REFLECTOR-001` | [src/modules/auth/guards/authentication.guard.ts:26](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/guards/authentication.guard.ts#L26) | Unresolved argument of @nestjs/core#Reflector |
| 19 | `NEST-REFLECTOR-001` | [src/modules/auth/guards/authorization.guard.ts:36](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/guards/authorization.guard.ts#L36) | Unresolved argument of @nestjs/core#Reflector |
| 20 | `NEST-REFLECTOR-001` | [src/modules/auth/guards/basic-auth.guard.ts:15](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/guards/basic-auth.guard.ts#L15) | Unresolved argument of @nestjs/core#Reflector |
| 21 | `NEST-REFLECTOR-001` | [src/modules/auth/guards/oauth2.guard.ts:30](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/guards/oauth2.guard.ts#L30) | Unresolved argument of @nestjs/core#Reflector |
| 22 | `NEST-REFLECTOR-001` | [src/modules/auth/guards/refresh-token.guard.ts:15](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/guards/refresh-token.guard.ts#L15) | Unresolved argument of @nestjs/core#Reflector |
| 23 | `NEST-REFLECTOR-002` | [src/interceptors/disable-api-if.interceptor.ts:18](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/interceptors/disable-api-if.interceptor.ts#L18) | Unresolved argument of @nestjs/core#Reflector |
| 24 | `NEST-REFLECTOR-002` | [src/modules/auth/guards/authorization.guard.ts:58](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/guards/authorization.guard.ts#L58) | Unresolved argument of @nestjs/core#Reflector |
| 25 | `NEST-STATIC-002` | [src/modules/web-ui/web-ui.module.ts:55](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/web-ui/web-ui.module.ts#L55) | Unresolved argument of @nestjs/serve-static#ServeStaticModule.forRoot |
| 26 | `RXJS-007` | [src/modules/games/files.service.ts:153](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/games/files.service.ts#L153) | A condition decides whether rxjs#lastValueFrom runs |
| 27 | `TYPEORM-007` | [src/modules/auth/authentication.service.ts:128](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/authentication.service.ts#L128) | Cannot verify typeorm#Repository where |
| 28 | `TYPEORM-007` | [src/modules/auth/authentication.service.ts:194](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/authentication.service.ts#L194) | Cannot verify typeorm#Repository where |
| 29 | `TYPEORM-007` | [src/modules/auth/authentication.service.ts:220](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/authentication.service.ts#L220) | Cannot verify typeorm#Repository where |
| 30 | `TYPEORM-007` | [src/modules/auth/authentication.service.ts:236](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/authentication.service.ts#L236) | Cannot verify typeorm#Repository where |
| 31 | `TYPEORM-007` | [src/modules/games/files.service.ts:681](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/games/files.service.ts#L681) | Cannot verify typeorm#Repository where |
| 32 | `TYPEORM-007` | [src/modules/games/games.service.ts:420](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/games/games.service.ts#L420) | Cannot verify typeorm#Repository where |
| 33 | `TYPEORM-007` | [src/modules/games/games.service.ts:439](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/games/games.service.ts#L439) | Cannot verify typeorm#Repository where |
| 34 | `TYPEORM-007` | [src/modules/metadata/games/game.metadata.service.ts:105](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/metadata/games/game.metadata.service.ts#L105) | Cannot verify typeorm#Repository where |
| 35 | `TYPEORM-007` | [src/modules/server/server.service.ts:18](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/server/server.service.ts#L18) | Cannot verify typeorm#Repository where |
| 36 | `TYPEORM-007` | [src/modules/users/users.service.ts:622](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/users/users.service.ts#L622) | Cannot verify typeorm#Repository where |
| 37 | `TYPEORM-007` | [src/modules/users/users.service.ts:692](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/users/users.service.ts#L692) | Cannot verify typeorm#Repository where |
| 38 | `TYPEORM-009` | [src/modules/auth/authentication.service.ts:44](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/authentication.service.ts#L44) | Unresolved argument of typeorm#Repository |
| 39 | `TYPEORM-009` | [src/modules/auth/authentication.service.ts:268](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/auth/authentication.service.ts#L268) | Unresolved argument of typeorm#Repository |
| 40 | `TYPEORM-009` | [src/modules/users/users.service.ts:333](https://github.com/Phalcode/gamevault-backend/blob/6a1ca7644fa8276b5e0ee7709e85906437c73201/src/modules/users/users.service.ts#L333) | Unresolved argument of typeorm#Repository |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/typeorm` | 12.0.1 | 0 | 54 | 0 | 1 |
| `@nestjs/core` | 12.0.1 | 0 | 5 | 14 | 0 |
| `typeorm` | 1.1.1 | 0 | 2 | 14 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `vitest` | 5.0.0 | 0 | 9 | 0 | 0 |
| `jose` | 6.2.13 | 0 | 7 | 0 | 1 |
| `@nestjs/jwt` | 12.0.1 | 0 | 1 | 5 | 0 |
| `@nestjs/config` | 12.0.0 | 0 | 4 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 4 | 0 |
| `@nestjs/websockets` | 12.0.1 | 0 | 4 | 0 | 0 |
| `express` | 5.2.1 | 0 | 4 | 0 | 0 |
| `rxjs` | 7.8.2 | 2 | 1 | 1 | 0 |
| `@nestjs/testing` | 12.0.1 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.0 | 0 | 1 | 0 | 0 |
| `@nestjs/serve-static` | 12.0.0 | 0 | 0 | 1 | 0 |
| `@nestjs/swagger` | 12.0.1 | 0 | 0 | 1 | 0 |
| `@nestjs/event-emitter` | 12.0.0 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.1 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 0 | 0 | 0 |
| `socket.io` | 4.8.3 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **94** | **40** | **16** |

<details>
<summary>Results by rule (55 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 1 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 2 | 0 | 0 |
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
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 4 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-003`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 4 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 4 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 4 | 0 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 1 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 1 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 4 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 6 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 2 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 27 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 26 | 0 | 1 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 2 | 0 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 2 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 0 | 1 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 2 | 0 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 11 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 3 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 2 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 3 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 5 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `@nestjs/event-emitter`, `@nestjs/schedule`, `cookie-parser`, `passport`, `pg`, `socket.io` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 68 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@phalcode/ts-igdb-client`, `@types/bcrypt`, `@types/bytes`, `@types/compression`, `@types/cookie-parser`, `@types/express`, `@types/express-session`, `@types/fs-extra`, `@types/lodash`, `@types/mime`, `@types/morgan`, `@types/ms`, `@types/multer`, `@types/node`, `@types/node-7z`, `@types/passport-http`, `@types/passport-jwt`, `@types/passport-oauth2`, `@types/pg`, `@types/semver`, `@types/stream-throttle`, `@types/string-similarity`, `@types/unidecode`, `@vitest/coverage-v8`, `bcrypt`, `better-sqlite3`, `bytes`, `chokidar`, `class-transformer`, `class-validator`, `compression`, `dotenv`, `express-session`, `file-type-checker`, `fs-extra`, `lodash`, `mime`, `morgan`, `ms`, `nest-winston`, `nestjs-paginate`, `node-7z`, `oxlint`, `passport-http`, `passport-jwt`, `passport-oauth2`, `prettier`, `prettier-plugin-jsdoc`, `prettier-plugin-organize-imports`, `readdirp`, `reflect-metadata`, `rimraf`, `sanitize-filename`, `semver`, `simple-git-hooks`, `stream-throttle`, `string-similarity-js`, `typeorm-naming-strategies`, `typescript`, `unidecode`, `winston`, `winston-console-format`, `winston-daily-rotate-file`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Phalcode/gamevault-backend.git
cd gamevault-backend
git checkout 6a1ca7644fa8276b5e0ee7709e85906437c73201
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

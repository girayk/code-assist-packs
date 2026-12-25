# sipwise/ngcp-rest-api

The scan reported 6 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [sipwise/ngcp-rest-api](https://github.com/sipwise/ngcp-rest-api), "REST API for the NGCP platform" |
| Commit | [`217b0f3`](https://github.com/sipwise/ngcp-rest-api/tree/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,100 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 7,269 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 6 | Code Assist found that the code breaks the rule |
| Passed | 7,195 | The code follows the rule |
| Open | 68 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **7,269** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [sipwise__ngcp-rest-api.csv.gz](sipwise__ngcp-rest-api.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 6 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script: 5, Confirmed by reading the code: 1 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 6 places</summary>

- [src/interceptors/expand.interceptor.ts:17](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/interceptors/expand.interceptor.ts#L17)
- [src/interceptors/lazy-field.interceptor.ts:16](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/interceptors/lazy-field.interceptor.ts#L16)
- [src/interceptors/logging.interceptor.ts:4](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/interceptors/logging.interceptor.ts#L4)
- [src/interceptors/response-serializer.interceptor.ts:4](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/interceptors/response-serializer.interceptor.ts#L4)
- [src/interceptors/response-validation.interceptor.ts:11](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/interceptors/response-validation.interceptor.ts#L11)
- [src/interceptors/transform.interceptor.ts:8](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/interceptors/transform.interceptor.ts#L8)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 55 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 10 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **68** | |

<details>
<summary>All 68 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [src/database/redis.providers.ts:16](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/database/redis.providers.ts#L16) | Cannot verify ioredis#Redis protocol |
| 2 | `IOREDIS-009` | [src/database/redis.providers.ts:37](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/database/redis.providers.ts#L37) | Cannot verify ioredis#Redis protocol |
| 3 | `IOREDIS-010` | [src/database/redis.providers.ts:16](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/database/redis.providers.ts#L16) | Cannot verify ioredis#Redis sentinels |
| 4 | `IOREDIS-010` | [src/database/redis.providers.ts:37](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/database/redis.providers.ts#L37) | Cannot verify ioredis#Redis sentinels |
| 5 | `IOREDIS-011` | [src/database/redis.providers.ts:16](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/database/redis.providers.ts#L16) | Cannot verify ioredis#Redis name |
| 6 | `IOREDIS-011` | [src/database/redis.providers.ts:37](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/database/redis.providers.ts#L37) | Cannot verify ioredis#Redis name |
| 7 | `IOREDIS-016` | [src/database/redis.providers.ts:16](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/database/redis.providers.ts#L16) | Cannot verify ioredis#Redis retryStrategy |
| 8 | `IOREDIS-016` | [src/database/redis.providers.ts:37](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/database/redis.providers.ts#L37) | Cannot verify ioredis#Redis retryStrategy |
| 9 | `IOREDIS-017` | [src/database/redis.providers.ts:16](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/database/redis.providers.ts#L16) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 10 | `IOREDIS-017` | [src/database/redis.providers.ts:37](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/database/redis.providers.ts#L37) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 11 | `IOREDIS-019` | [src/database/redis.providers.ts:16](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/database/redis.providers.ts#L16) | Cannot verify ioredis#Redis himportFieldsets |
| 12 | `IOREDIS-019` | [src/database/redis.providers.ts:37](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/database/redis.providers.ts#L37) | Cannot verify ioredis#Redis himportFieldsets |
| 13 | `NEST-INT-001` | [src/api/customers/phonebook/phonebook.controller.ts:80](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/customers/phonebook/phonebook.controller.ts#L80) | Unresolved callable member intercept |
| 14 | `NEST-INT-001` | [src/api/fileshare/fileshare.controller.ts:54](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/fileshare/fileshare.controller.ts#L54) | Unresolved callable member intercept |
| 15 | `NEST-INT-001` | [src/api/resellers/phonebook/phonebook.controller.ts:74](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/resellers/phonebook/phonebook.controller.ts#L74) | Unresolved callable member intercept |
| 16 | `NEST-INT-001` | [src/api/subscribers/phonebook/phonebook.controller.ts:81](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/subscribers/phonebook/phonebook.controller.ts#L81) | Unresolved callable member intercept |
| 17 | `NEST-INT-001` | [src/api/templates/invoices/invoice.controller.ts:91](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/templates/invoices/invoice.controller.ts#L91) | Unresolved callable member intercept |
| 18 | `NEST-INT-001` | [src/api/templates/invoices/invoice.controller.ts:189](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/templates/invoices/invoice.controller.ts#L189) | Unresolved callable member intercept |
| 19 | `NEST-INT-001` | [src/api/templates/invoices/invoice.controller.ts:222](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/templates/invoices/invoice.controller.ts#L222) | Unresolved callable member intercept |
| 20 | `NEST-INT-001` | [src/api/time-sets/events/event.controller.ts:64](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/time-sets/events/event.controller.ts#L64) | Unresolved callable member intercept |
| 21 | `NEST-INT-001` | [src/api/time-sets/time-set.controller.ts:80](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/time-sets/time-set.controller.ts#L80) | Unresolved callable member intercept |
| 22 | `NEST-INT-001` | [src/api/time-sets/time-set.controller.ts:157](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/time-sets/time-set.controller.ts#L157) | Unresolved callable member intercept |
| 23 | `NEST-JWT-001` | [src/auth/auth.service.ts:329](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/auth/auth.service.ts#L329) | Unresolved payload or options |
| 24 | `NEST-JWT-001` | [src/auth/auth.service.ts:367](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/auth/auth.service.ts#L367) | Unresolved payload or options |
| 25 | `NEST-JWT-006` | [src/auth/auth.module.ts:20](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/auth/auth.module.ts#L20) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 26 | `NEST-PASSPORT-001` | [src/auth/basic.strategy.ts:57](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/auth/basic.strategy.ts#L57) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 27 | `NEST-PASSPORT-001` | [src/auth/basic.strategy.ts:86](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/auth/basic.strategy.ts#L86) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 28 | `NEST-PASSPORT-001` | [src/auth/cert.strategy.ts:12](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/auth/cert.strategy.ts#L12) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 29 | `NEST-PASSPORT-001` | [src/auth/jwt.strategy.ts:20](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/auth/jwt.strategy.ts#L20) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 30 | `NEST-REFLECTOR-001` | [src/guards/ban.guard.ts:31](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/guards/ban.guard.ts#L31) | Unresolved argument of @nestjs/core#Reflector |
| 31 | `NEST-REFLECTOR-001` | [src/guards/omni.guard.ts:24](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/guards/omni.guard.ts#L24) | Unresolved argument of @nestjs/core#Reflector |
| 32 | `NEST-REFLECTOR-001` | [src/interceptors/expand.interceptor.ts:274](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/interceptors/expand.interceptor.ts#L274) | Unresolved argument of @nestjs/core#Reflector |
| 33 | `NEST-REFLECTOR-001` | [src/interceptors/expand.interceptor.ts:275](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/interceptors/expand.interceptor.ts#L275) | Unresolved argument of @nestjs/core#Reflector |
| 34 | `NEST-REFLECTOR-001` | [src/interceptors/transaction.interceptor.ts:21](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/interceptors/transaction.interceptor.ts#L21) | Unresolved argument of @nestjs/core#Reflector |
| 35 | `NEST-REFLECTOR-002` | [src/guards/license.guard.ts:21](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/guards/license.guard.ts#L21) | Unresolved argument of @nestjs/core#Reflector |
| 36 | `NEST-REFLECTOR-002` | [src/guards/license.guard.ts:22](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/guards/license.guard.ts#L22) | Unresolved argument of @nestjs/core#Reflector |
| 37 | `NEST-REFLECTOR-002` | [src/guards/password-max-age.guard.ts:26](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/guards/password-max-age.guard.ts#L26) | Unresolved argument of @nestjs/core#Reflector |
| 38 | `NEST-REFLECTOR-002` | [src/guards/password-max-age.guard.ts:27](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/guards/password-max-age.guard.ts#L27) | Unresolved argument of @nestjs/core#Reflector |
| 39 | `NEST-REFLECTOR-002` | [src/guards/public.guard.ts:10](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/guards/public.guard.ts#L10) | Unresolved argument of @nestjs/core#Reflector |
| 40 | `NEST-REFLECTOR-002` | [src/guards/public.guard.ts:14](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/guards/public.guard.ts#L14) | Unresolved argument of @nestjs/core#Reflector |
| 41 | `NEST-REFLECTOR-002` | [src/guards/read-only.guard.ts:22](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/guards/read-only.guard.ts#L22) | Unresolved argument of @nestjs/core#Reflector |
| 42 | `NEST-REFLECTOR-002` | [src/guards/read-only.guard.ts:23](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/guards/read-only.guard.ts#L23) | Unresolved argument of @nestjs/core#Reflector |
| 43 | `NEST-REFLECTOR-002` | [src/interceptors/expand.interceptor.ts:389](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/interceptors/expand.interceptor.ts#L389) | Unresolved argument of @nestjs/core#Reflector |
| 44 | `NEST-REFLECTOR-002` | [src/interceptors/expand.interceptor.ts:410](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/interceptors/expand.interceptor.ts#L410) | Unresolved argument of @nestjs/core#Reflector |
| 45 | `NEST-REFLECTOR-002` | [src/interceptors/expand.interceptor.ts:651](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/interceptors/expand.interceptor.ts#L651) | Unresolved argument of @nestjs/core#Reflector |
| 46 | `NEST-REFLECTOR-002` | [src/interceptors/expand.interceptor.ts:652](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/interceptors/expand.interceptor.ts#L652) | Unresolved argument of @nestjs/core#Reflector |
| 47 | `NEST-REFLECTOR-002` | [src/interceptors/lazy-field.interceptor.ts:216](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/interceptors/lazy-field.interceptor.ts#L216) | Unresolved argument of @nestjs/core#Reflector |
| 48 | `NEST-REFLECTOR-002` | [src/interceptors/lazy-field.interceptor.ts:313](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/interceptors/lazy-field.interceptor.ts#L313) | Unresolved argument of @nestjs/core#Reflector |
| 49 | `SUPERTEST-001` | [src/api/admins/admin.controller.e2e.spec.ts:1068](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/admins/admin.controller.e2e.spec.ts#L1068) | Unresolved argument of supertest#default |
| 50 | `SUPERTEST-001` | [src/api/customercontacts/customer-contact.controller.e2e.spec.ts:846](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/customercontacts/customer-contact.controller.e2e.spec.ts#L846) | Unresolved argument of supertest#default |
| 51 | `SUPERTEST-001` | [src/api/customers/customer.controller.e2e.spec.ts:771](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/customers/customer.controller.e2e.spec.ts#L771) | Unresolved argument of supertest#default |
| 52 | `SUPERTEST-001` | [src/api/customers/customer.controller.e2e.spec.ts:1507](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/customers/customer.controller.e2e.spec.ts#L1507) | Unresolved argument of supertest#default |
| 53 | `SUPERTEST-001` | [src/api/customers/preferences/preference.controller.e2e.spec.ts:114](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/customers/preferences/preference.controller.e2e.spec.ts#L114) | Unresolved argument of supertest#default |
| 54 | `SUPERTEST-001` | [src/api/domains/preferences/preference.controller.e2e.spec.ts:115](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/domains/preferences/preference.controller.e2e.spec.ts#L115) | Unresolved argument of supertest#default |
| 55 | `SUPERTEST-001` | [src/api/peerings/groups/servers/preferences/preference.controller.e2e.spec.ts:129](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/peerings/groups/servers/preferences/preference.controller.e2e.spec.ts#L129) | Unresolved argument of supertest#default |
| 56 | `SUPERTEST-001` | [src/api/resellers/preferences/preference.controller.e2e.spec.ts:96](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/resellers/preferences/preference.controller.e2e.spec.ts#L96) | Unresolved argument of supertest#default |
| 57 | `SUPERTEST-001` | [src/api/rewrite-rules/sets/rules/rule.controller.e2e.spec.ts:548](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/rewrite-rules/sets/rules/rule.controller.e2e.spec.ts#L548) | Unresolved argument of supertest#default |
| 58 | `SUPERTEST-001` | [src/api/subscribers/effective-preferences/effective-preference.controller.e2e.spec.ts:308](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/subscribers/effective-preferences/effective-preference.controller.e2e.spec.ts#L308) | Unresolved argument of supertest#default |
| 59 | `SUPERTEST-001` | [src/api/subscribers/preferences/preference.controller.e2e.spec.ts:168](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/subscribers/preferences/preference.controller.e2e.spec.ts#L168) | Unresolved argument of supertest#default |
| 60 | `SUPERTEST-001` | [src/api/subscribers/subscriber.controller.e2e.spec.ts:248](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/subscribers/subscriber.controller.e2e.spec.ts#L248) | Unresolved argument of supertest#default |
| 61 | `SUPERTEST-001` | [src/api/time-sets/events/event.controller.e2e.spec.ts:97](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/time-sets/events/event.controller.e2e.spec.ts#L97) | Unresolved argument of supertest#default |
| 62 | `SUPERTEST-001` | [src/api/time-sets/events/event.controller.e2e.spec.ts:757](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/time-sets/events/event.controller.e2e.spec.ts#L757) | Unresolved argument of supertest#default |
| 63 | `SUPERTEST-001` | [src/api/time-sets/time-set.controller.e2e.spec.ts:99](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/time-sets/time-set.controller.e2e.spec.ts#L99) | Unresolved argument of supertest#default |
| 64 | `SUPERTEST-001` | [src/api/time-sets/time-set.controller.e2e.spec.ts:112](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/time-sets/time-set.controller.e2e.spec.ts#L112) | Unresolved argument of supertest#default |
| 65 | `SUPERTEST-001` | [src/api/time-sets/time-set.controller.e2e.spec.ts:633](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/time-sets/time-set.controller.e2e.spec.ts#L633) | Unresolved argument of supertest#default |
| 66 | `SUPERTEST-007` | [src/api/admins/admin.controller.e2e.spec.ts:1294](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/admins/admin.controller.e2e.spec.ts#L1294) | A condition decides whether supertest#default runs |
| 67 | `SUPERTEST-007` | [src/api/domains/domain.controller.e2e.spec.ts:454](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/domains/domain.controller.e2e.spec.ts#L454) | A condition decides whether supertest#default runs |
| 68 | `SUPERTEST-007` | [src/api/domains/domain.controller.e2e.spec.ts:465](https://github.com/sipwise/ngcp-rest-api/blob/217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda/src/api/domains/domain.controller.e2e.spec.ts#L465) | A condition decides whether supertest#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 7,060 | 20 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 102 | 0 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 5 | 29 | 0 |
| `rxjs` | 7.8.2 | 6 | 9 | 0 | 0 |
| `ioredis` | 6.1.0 | 0 | 1 | 12 | 0 |
| `mysql2` | 3.26.0 | 0 | 6 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 1 | 3 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 4 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 2 | 0 | 0 |
| `typeorm` | 1.1.3 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 1 | 0 | 0 |
| `express` | 5.3.0 | 0 | 1 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 0 | 0 | 0 |
| **Total** | | **6** | **7,195** | **68** | **0** |

<details>
<summary>Results by rule (41 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 2 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 2 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 2 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 2 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 1 | 0 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 1 | 0 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 1 | 0 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 2 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 10 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 2 | 0 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 1 | 0 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 4 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 5 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 14 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 102 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 4 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 3 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 6 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 6 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1,169 | 17 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 4,719 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1,166 | 3 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 5 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/schedule`, `@nestjs/serve-static` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 85 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@nestjs-modules/ioredis`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/bluebird`, `@types/express`, `@types/jest`, `@types/jsonwebtoken`, `@types/markdown-it`, `@types/multer`, `@types/node`, `@types/papaparse`, `@types/passport-jwt`, `@types/passport-local`, `@types/pdfkit`, `@types/qrcode`, `@types/supertest`, `@types/svg-to-pdfkit`, `@types/validator`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `bcryptjs`, `body-parser`, `bytenode`, `class-transformer`, `class-validator`, `copy-webpack-plugin`, `eslint`, `eslint-config-prettier`, `eslint-plugin-import-x`, `eslint-plugin-no-relative-import-paths`, `eslint-plugin-prettier`, `eslint-plugin-unused-imports`, `fast-json-patch`, `generate-password`, `globals`, `halson`, `highlight.js`, `ical.js`, `ignore-loader`, `jest`, `jest-circus`, `jest-environment-node`, `jest-junit`, `js-yaml`, `markdown-it`, `nest-winston`, `nestjs-i18n`, `node-gyp`, `null-loader`, `otplib`, `papaparse`, `passport-http`, `passport-http-header-strategy`, `passport-jwt`, `passport-local`, `pdfkit`, `prettier`, `qrcode`, `reflect-metadata`, `rimraf`, `sd-notify`, `selfsigned`, `string-replace-loader`, `superagent`, `svg-to-pdfkit`, `swagger-ui-express`, `terser-webpack-plugin`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tsconfig-paths-webpack-plugin`, `typedoc`, `typeorm-transactional`, `typescript`, `ua-parser-js`, `unix-dgram`, `uuid`, `webpack`, `webpack-cli`, `winston`, `winston-syslog`, `zxcvbn-typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sipwise/ngcp-rest-api.git
cd ngcp-rest-api
git checkout 217b0f3ee52562f2a208ec3f3864b6ccd5c7bdda
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

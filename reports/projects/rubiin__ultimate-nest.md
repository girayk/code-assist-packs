# rubiin/ultimate-nest

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest), "NestJS + MikroORM blog example with batteries included" |
| Commit | [`f6298c9`](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 371 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 861 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 587 | The code follows the rule |
| Open | 270 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **861** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [rubiin__ultimate-nest.csv](rubiin__ultimate-nest.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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

- [src/common/interceptors/clear-cache.interceptor.ts:5](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/common/interceptors/clear-cache.interceptor.ts#L5)
- [src/common/interceptors/logger.interceptor.ts:4](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/common/interceptors/logger.interceptor.ts#L4)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 122 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 93 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 55 | Another function builds it. |
| **Total** | **270** | |

<details>
<summary>All 270 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-016` | [src/common/decorators/validation/is-date-format.validator.ts:30](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/common/decorators/validation/is-date-format.validator.ts#L30) | Unresolved argument of date-fns#isMatch |
| 2 | `DATEFNS-016` | [src/common/decorators/validation/is-date-format.validator.ts:32](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/common/decorators/validation/is-date-format.validator.ts#L32) | Unresolved argument of date-fns#isMatch |
| 3 | `IOREDIS-009` | [src/socket-io.adapter.ts:24](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/socket-io.adapter.ts#L24) | Cannot verify ioredis#Redis protocol |
| 4 | `IOREDIS-010` | [src/socket-io.adapter.ts:24](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/socket-io.adapter.ts#L24) | Cannot verify ioredis#Redis sentinels |
| 5 | `IOREDIS-011` | [src/socket-io.adapter.ts:24](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/socket-io.adapter.ts#L24) | Cannot verify ioredis#Redis name |
| 6 | `IOREDIS-016` | [src/socket-io.adapter.ts:24](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/socket-io.adapter.ts#L24) | Cannot verify ioredis#Redis retryStrategy |
| 7 | `IOREDIS-017` | [src/socket-io.adapter.ts:24](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/socket-io.adapter.ts#L24) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 8 | `IOREDIS-019` | [src/socket-io.adapter.ts:24](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/socket-io.adapter.ts#L24) | Cannot verify ioredis#Redis himportFieldsets |
| 9 | `MIKRO-012` | [src/common/database/soft-delete.filter.spec.ts:54](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/common/database/soft-delete.filter.spec.ts#L54) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 10 | `MIKRO-012` | [src/common/database/soft-delete.filter.spec.ts:67](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/common/database/soft-delete.filter.spec.ts#L67) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 11 | `MIKRO-012` | [src/common/database/soft-delete.filter.spec.ts:79](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/common/database/soft-delete.filter.spec.ts#L79) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 12 | `MIKRO-012` | [src/common/decorators/validation/is-unique.validator.ts:30](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/common/decorators/validation/is-unique.validator.ts#L30) | Cannot verify @mikro-orm/core#EntityManager fields, exclude |
| 13 | `NEST-ASYNC-CONTEXT-001` | [src/common/database/audit.subscriber.spec.ts:132](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/common/database/audit.subscriber.spec.ts#L132) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 14 | `NEST-ASYNC-CONTEXT-001` | [src/common/middlewares/audit-context.middleware.ts:11](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/common/middlewares/audit-context.middleware.ts#L11) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 15 | `NEST-CONFIG-005` | [src/lib/config/config.module.ts:29](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/config/config.module.ts#L29) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 16 | `NEST-CTRL-002` | [src/modules/auth/auth.controller.ts:26](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.controller.ts#L26) | Unresolved handler metadata |
| 17 | `NEST-CTRL-002` | [src/modules/post/post.controller.ts:22](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post.controller.ts#L22) | Unresolved handler metadata |
| 18 | `NEST-CTRL-002` | [src/modules/profile/profile.controller.ts:17](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/profile/profile.controller.ts#L17) | Unresolved handler metadata |
| 19 | `NEST-CTRL-002` | [src/modules/tags/tags.controller.ts:21](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/tags/tags.controller.ts#L21) | Unresolved handler metadata |
| 20 | `NEST-CTRL-002` | [src/modules/twofa/twofa.controller.ts:11](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/twofa/twofa.controller.ts#L11) | Unresolved handler metadata |
| 21 | `NEST-CTRL-002` | [src/modules/user/user.controller.ts:28](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/user/user.controller.ts#L28) | Unresolved handler metadata |
| 22 | `NEST-DI-002` | [src/main.ts:54](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/main.ts#L54) | Unresolved lookup lifetime |
| 23 | `NEST-DI-003` | [src/main.ts:54](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/main.ts#L54) | Unresolved lookup lifetime |
| 24 | `NEST-DI-006` | [src/common/interceptors/clear-cache.interceptor.ts:17](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/common/interceptors/clear-cache.interceptor.ts#L17) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/lib/cache/cache.service.ts:6](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/cache/cache.service.ts#L6) | unavailable value CACHE_MANAGER at src/lib/cache/cache.service.ts:6 |
| 26 | `NEST-DI-006` | [src/lib/rabbit/healthcheck.ts:8](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/rabbit/healthcheck.ts#L8) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/lib/resilience/resilience.logger.ts:15](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/resilience/resilience.logger.ts#L15) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/modules/auth/auth.controller.ts:29](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.controller.ts#L29) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/modules/auth/auth.controller.ts:30](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.controller.ts#L30) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/modules/auth/auth.handlers.ts:24](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.handlers.ts#L24) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [src/modules/auth/auth.handlers.ts:26](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.handlers.ts#L26) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [src/modules/auth/auth.handlers.ts:27](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.handlers.ts#L27) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [src/modules/auth/auth.handlers.ts:61](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.handlers.ts#L61) | Unsupported or implicit key |
| 34 | `NEST-DI-006` | [src/modules/auth/auth.handlers.ts:63](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.handlers.ts#L63) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [src/modules/auth/auth.handlers.ts:64](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.handlers.ts#L64) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [src/modules/auth/auth.handlers.ts:99](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.handlers.ts#L99) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [src/modules/auth/auth.handlers.ts:101](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.handlers.ts#L101) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [src/modules/auth/auth.providers.ts:16](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.providers.ts#L16) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [src/modules/auth/auth.providers.ts:18](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.providers.ts#L18) | Unsupported or implicit key |
| 40 | `NEST-DI-006` | [src/modules/auth/auth.providers.ts:40](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.providers.ts#L40) | Unsupported or implicit key |
| 41 | `NEST-DI-006` | [src/modules/auth/auth.providers.ts:42](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.providers.ts#L42) | Unsupported or implicit key |
| 42 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:21](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.service.ts#L21) | Unsupported or implicit key |
| 43 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:23](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.service.ts#L23) | Unsupported or implicit key |
| 44 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:24](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.service.ts#L24) | Unsupported or implicit key |
| 45 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:25](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.service.ts#L25) | Unsupported or implicit key |
| 46 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:26](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.service.ts#L26) | Unsupported or implicit key |
| 47 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:27](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.service.ts#L27) | Unsupported or implicit key |
| 48 | `NEST-DI-006` | [src/modules/auth/mikro-orm-authentication.store.ts:103](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/mikro-orm-authentication.store.ts#L103) | Unsupported or implicit key |
| 49 | `NEST-DI-006` | [src/modules/auth/mikro-orm-authentication.store.ts:104](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/mikro-orm-authentication.store.ts#L104) | Unsupported or implicit key |
| 50 | `NEST-DI-006` | [src/modules/post/comment.service.ts:18](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/comment.service.ts#L18) | Unsupported or implicit key |
| 51 | `NEST-DI-006` | [src/modules/post/comment.service.ts:19](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/comment.service.ts#L19) | Unsupported or implicit key |
| 52 | `NEST-DI-006` | [src/modules/post/comment.service.ts:21](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/comment.service.ts#L21) | Unsupported or implicit key |
| 53 | `NEST-DI-006` | [src/modules/post/comment.service.ts:23](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/comment.service.ts#L23) | Unsupported or implicit key |
| 54 | `NEST-DI-006` | [src/modules/post/comment.service.ts:25](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/comment.service.ts#L25) | Unsupported or implicit key |
| 55 | `NEST-DI-006` | [src/modules/post/favorite.service.ts:13](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/favorite.service.ts#L13) | Unsupported or implicit key |
| 56 | `NEST-DI-006` | [src/modules/post/favorite.service.ts:14](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/favorite.service.ts#L14) | Unsupported or implicit key |
| 57 | `NEST-DI-006` | [src/modules/post/favorite.service.ts:16](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/favorite.service.ts#L16) | Unsupported or implicit key |
| 58 | `NEST-DI-006` | [src/modules/post/post-publisher.service.ts:15](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post-publisher.service.ts#L15) | Unsupported or implicit key |
| 59 | `NEST-DI-006` | [src/modules/post/post-publisher.service.ts:16](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post-publisher.service.ts#L16) | Unsupported or implicit key |
| 60 | `NEST-DI-006` | [src/modules/post/post.controller.ts:24](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post.controller.ts#L24) | Unsupported or implicit key |
| 61 | `NEST-DI-006` | [src/modules/post/post.service.ts:26](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post.service.ts#L26) | Unsupported or implicit key |
| 62 | `NEST-DI-006` | [src/modules/post/post.service.ts:27](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post.service.ts#L27) | Unsupported or implicit key |
| 63 | `NEST-DI-006` | [src/modules/post/post.service.ts:29](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post.service.ts#L29) | Unsupported or implicit key |
| 64 | `NEST-DI-006` | [src/modules/post/post.service.ts:31](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post.service.ts#L31) | Unsupported or implicit key |
| 65 | `NEST-DI-006` | [src/modules/post/post.service.ts:33](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post.service.ts#L33) | Unsupported or implicit key |
| 66 | `NEST-DI-006` | [src/modules/post/post.service.ts:34](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post.service.ts#L34) | Unsupported or implicit key |
| 67 | `NEST-DI-006` | [src/modules/post/post.service.ts:35](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post.service.ts#L35) | Unsupported or implicit key |
| 68 | `NEST-DI-006` | [src/modules/post/post.service.ts:36](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post.service.ts#L36) | Unsupported or implicit key |
| 69 | `NEST-DI-006` | [src/modules/profile/profile.controller.ts:19](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/profile/profile.controller.ts#L19) | Unsupported or implicit key |
| 70 | `NEST-DI-006` | [src/modules/profile/profile.service.ts:16](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/profile/profile.service.ts#L16) | Unsupported or implicit key |
| 71 | `NEST-DI-006` | [src/modules/profile/profile.service.ts:18](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/profile/profile.service.ts#L18) | Unsupported or implicit key |
| 72 | `NEST-DI-006` | [src/modules/tags/tags.controller.ts:23](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/tags/tags.controller.ts#L23) | Unsupported or implicit key |
| 73 | `NEST-DI-006` | [src/modules/tags/tags.service.ts:14](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/tags/tags.service.ts#L14) | Unsupported or implicit key |
| 74 | `NEST-DI-006` | [src/modules/twofa/twofa.controller.ts:15](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/twofa/twofa.controller.ts#L15) | Unsupported or implicit key |
| 75 | `NEST-DI-006` | [src/modules/twofa/twofa.controller.ts:16](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/twofa/twofa.controller.ts#L16) | Unsupported or implicit key |
| 76 | `NEST-DI-006` | [src/modules/user/user.controller.ts:30](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/user/user.controller.ts#L30) | Unsupported or implicit key |
| 77 | `NEST-DI-006` | [src/modules/user/user.service.ts:42](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/user/user.service.ts#L42) | Unsupported or implicit key |
| 78 | `NEST-DI-006` | [src/modules/user/user.service.ts:44](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/user/user.service.ts#L44) | Unsupported or implicit key |
| 79 | `NEST-DI-006` | [src/modules/user/user.service.ts:46](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/user/user.service.ts#L46) | Unsupported or implicit key |
| 80 | `NEST-DI-006` | [src/modules/user/user.service.ts:47](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/user/user.service.ts#L47) | Unsupported or implicit key |
| 81 | `NEST-DI-006` | [src/modules/user/user.service.ts:48](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/user/user.service.ts#L48) | Unsupported or implicit key |
| 82 | `NEST-DI-006` | [src/modules/user/user.service.ts:49](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/user/user.service.ts#L49) | Unsupported or implicit key |
| 83 | `NEST-DI-006` | [src/modules/user/user.service.ts:50](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/user/user.service.ts#L50) | Unsupported or implicit key |
| 84 | `NEST-DI-006` | [src/modules/user/user.service.ts:51](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/user/user.service.ts#L51) | Unsupported or implicit key |
| 85 | `NEST-DI-006` | [src/modules/user/user.service.ts:52](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/user/user.service.ts#L52) | Unsupported or implicit key |
| 86 | `NEST-DI-006` | [src/modules/user/user.service.ts:53](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/user/user.service.ts#L53) | Unsupported or implicit key |
| 87 | `NEST-DI-009` | [src/common/interceptors/clear-cache.interceptor.ts:17](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/common/interceptors/clear-cache.interceptor.ts#L17) | Unsupported or implicit key |
| 88 | `NEST-DI-009` | [src/lib/cache/cache.service.ts:6](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/cache/cache.service.ts#L6) | unavailable value CACHE_MANAGER at src/lib/cache/cache.service.ts:6 |
| 89 | `NEST-DI-009` | [src/modules/auth/auth.controller.ts:29](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.controller.ts#L29) | Unsupported or implicit key |
| 90 | `NEST-DI-009` | [src/modules/auth/auth.handlers.ts:24](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.handlers.ts#L24) | Unsupported or implicit key |
| 91 | `NEST-DI-009` | [src/modules/auth/auth.handlers.ts:61](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.handlers.ts#L61) | Unsupported or implicit key |
| 92 | `NEST-DI-009` | [src/modules/auth/auth.handlers.ts:99](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.handlers.ts#L99) | Unsupported or implicit key |
| 93 | `NEST-DI-009` | [src/modules/auth/auth.providers.ts:16](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.providers.ts#L16) | Unsupported or implicit key |
| 94 | `NEST-DI-009` | [src/modules/auth/auth.providers.ts:40](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.providers.ts#L40) | Unsupported or implicit key |
| 95 | `NEST-DI-009` | [src/modules/auth/auth.service.ts:21](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.service.ts#L21) | Unsupported or implicit key |
| 96 | `NEST-DI-009` | [src/modules/post/comment.service.ts:19](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/comment.service.ts#L19) | Unsupported or implicit key |
| 97 | `NEST-DI-009` | [src/modules/post/comment.service.ts:21](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/comment.service.ts#L21) | Unsupported or implicit key |
| 98 | `NEST-DI-009` | [src/modules/post/comment.service.ts:23](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/comment.service.ts#L23) | Unsupported or implicit key |
| 99 | `NEST-DI-009` | [src/modules/post/favorite.service.ts:14](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/favorite.service.ts#L14) | Unsupported or implicit key |
| 100 | `NEST-DI-009` | [src/modules/post/favorite.service.ts:16](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/favorite.service.ts#L16) | Unsupported or implicit key |
| 101 | `NEST-DI-009` | [src/modules/post/post-publisher.service.ts:16](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post-publisher.service.ts#L16) | Unsupported or implicit key |
| 102 | `NEST-DI-009` | [src/modules/post/post.controller.ts:24](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post.controller.ts#L24) | Unsupported or implicit key |
| 103 | `NEST-DI-009` | [src/modules/post/post.service.ts:27](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post.service.ts#L27) | Unsupported or implicit key |
| 104 | `NEST-DI-009` | [src/modules/post/post.service.ts:29](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post.service.ts#L29) | Unsupported or implicit key |
| 105 | `NEST-DI-009` | [src/modules/post/post.service.ts:31](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post.service.ts#L31) | Unsupported or implicit key |
| 106 | `NEST-DI-009` | [src/modules/post/post.service.ts:33](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post.service.ts#L33) | Unsupported or implicit key |
| 107 | `NEST-DI-009` | [src/modules/post/post.service.ts:34](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post.service.ts#L34) | Unsupported or implicit key |
| 108 | `NEST-DI-009` | [src/modules/post/post.service.ts:35](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post.service.ts#L35) | Unsupported or implicit key |
| 109 | `NEST-DI-009` | [src/modules/profile/profile.controller.ts:19](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/profile/profile.controller.ts#L19) | Unsupported or implicit key |
| 110 | `NEST-DI-009` | [src/modules/profile/profile.service.ts:16](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/profile/profile.service.ts#L16) | Unsupported or implicit key |
| 111 | `NEST-DI-009` | [src/modules/tags/tags.controller.ts:23](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/tags/tags.controller.ts#L23) | Unsupported or implicit key |
| 112 | `NEST-DI-009` | [src/modules/tags/tags.service.ts:14](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/tags/tags.service.ts#L14) | Unsupported or implicit key |
| 113 | `NEST-DI-009` | [src/modules/user/user.controller.ts:30](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/user/user.controller.ts#L30) | Unsupported or implicit key |
| 114 | `NEST-DI-009` | [src/modules/user/user.service.ts:42](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/user/user.service.ts#L42) | Unsupported or implicit key |
| 115 | `NEST-DI-009` | [src/modules/user/user.service.ts:44](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/user/user.service.ts#L44) | Unsupported or implicit key |
| 116 | `NEST-GLOBAL-001` | [src/lib/config/config.module.ts:55](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/config/config.module.ts#L55) | Unresolved shared token |
| 117 | `NEST-GLOBAL-001` | [src/modules/shared/shared.module.ts:123](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/shared/shared.module.ts#L123) | Unresolved shared registration |
| 118 | `NEST-GLOBAL-002` | [src/lib/config/config.module.ts:55](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/config/config.module.ts#L55) | Unresolved shared token |
| 119 | `NEST-GLOBAL-002` | [src/modules/shared/shared.module.ts:123](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/shared/shared.module.ts#L123) | Unresolved shared registration |
| 120 | `NEST-GLOBAL-003` | [src/lib/config/config.module.ts:55](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/config/config.module.ts#L55) | Unresolved shared token |
| 121 | `NEST-GLOBAL-003` | [src/modules/shared/shared.module.ts:123](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/shared/shared.module.ts#L123) | Unresolved shared registration |
| 122 | `NEST-HEALTH-002` | [src/modules/health/health.controller.ts:51](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/health/health.controller.ts#L51) | Unresolved unit value |
| 123 | `NEST-HEALTH-002` | [src/modules/health/health.controller.ts:52](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/health/health.controller.ts#L52) | Unresolved unit value |
| 124 | `NEST-HEALTH-003` | [src/modules/health/health.controller.ts:59](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/health/health.controller.ts#L59) | Unresolved unit value |
| 125 | `NEST-HEALTH-004` | [src/modules/health/health.controller.ts:54](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/health/health.controller.ts#L54) | Unresolved argument of @nestjs/terminus#DiskHealthIndicator |
| 126 | `NEST-HEALTH-004` | [src/modules/health/health.controller.ts:59](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/health/health.controller.ts#L59) | Unresolved argument of @nestjs/terminus#DiskHealthIndicator |
| 127 | `NEST-INT-002` | [src/main.ts:102](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/main.ts#L102) | Unproven argument context |
| 128 | `NEST-MIKRO-002` | [src/modules/auth/auth.handlers.ts:24](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.handlers.ts#L24) | Unproven registration of User in PasswordResetEmailHandler |
| 129 | `NEST-MIKRO-002` | [src/modules/auth/auth.handlers.ts:61](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.handlers.ts#L61) | Unproven registration of User in EmailVerificationEmailHandler |
| 130 | `NEST-MIKRO-002` | [src/modules/auth/auth.handlers.ts:99](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.handlers.ts#L99) | Unproven registration of User in OidcUserResolver |
| 131 | `NEST-MIKRO-002` | [src/modules/auth/auth.providers.ts:16](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.providers.ts#L16) | Unproven registration of User in JwtAuthProvider |
| 132 | `NEST-MIKRO-002` | [src/modules/auth/auth.providers.ts:40](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.providers.ts#L40) | Unproven registration of User in SessionAuthProvider |
| 133 | `NEST-MIKRO-002` | [src/modules/auth/auth.service.ts:21](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/auth/auth.service.ts#L21) | Unproven registration of User in AuthService |
| 134 | `NEST-MIKRO-002` | [src/modules/category/category.service.ts:15](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/category/category.service.ts#L15) | Unproven registration of Category in CategoryService |
| 135 | `NEST-MIKRO-002` | [src/modules/chat/chat.service.ts:18](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/chat/chat.service.ts#L18) | Unproven registration of Conversation in ChatService |
| 136 | `NEST-MIKRO-002` | [src/modules/chat/chat.service.ts:20](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/chat/chat.service.ts#L20) | Unproven registration of Message in ChatService |
| 137 | `NEST-MIKRO-002` | [src/modules/newsletter/newsletter.consumer.ts:28](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/newsletter/newsletter.consumer.ts#L28) | Unproven registration of NewsLetter in NewsLetterConsumer |
| 138 | `NEST-MIKRO-002` | [src/modules/newsletter/newsletter.consumer.ts:29](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/newsletter/newsletter.consumer.ts#L29) | Unproven registration of Subscriber in NewsLetterConsumer |
| 139 | `NEST-MIKRO-002` | [src/modules/newsletter/newsletter.consumer.ts:31](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/newsletter/newsletter.consumer.ts#L31) | Unproven registration of NewsLetterLog in NewsLetterConsumer |
| 140 | `NEST-MIKRO-002` | [src/modules/newsletter/newsletter.service.ts:43](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/newsletter/newsletter.service.ts#L43) | Unproven registration of NewsLetter in NewsLetterService |
| 141 | `NEST-MIKRO-002` | [src/modules/newsletter/newsletter.service.ts:44](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/newsletter/newsletter.service.ts#L44) | Unproven registration of Subscriber in NewsLetterService |
| 142 | `NEST-MIKRO-002` | [src/modules/post/comment.service.ts:19](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/comment.service.ts#L19) | Unproven registration of Post in CommentService |
| 143 | `NEST-MIKRO-002` | [src/modules/post/comment.service.ts:21](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/comment.service.ts#L21) | Unproven registration of User in CommentService |
| 144 | `NEST-MIKRO-002` | [src/modules/post/comment.service.ts:23](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/comment.service.ts#L23) | Unproven registration of Comment in CommentService |
| 145 | `NEST-MIKRO-002` | [src/modules/post/favorite.service.ts:14](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/favorite.service.ts#L14) | Unproven registration of Post in FavoriteService |
| 146 | `NEST-MIKRO-002` | [src/modules/post/favorite.service.ts:16](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/favorite.service.ts#L16) | Unproven registration of User in FavoriteService |
| 147 | `NEST-MIKRO-002` | [src/modules/post/post-publisher.service.ts:16](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post-publisher.service.ts#L16) | Unproven registration of Post in PostPublisherService |
| 148 | `NEST-MIKRO-002` | [src/modules/post/post.service.ts:27](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post.service.ts#L27) | Unproven registration of Post in PostService |
| 149 | `NEST-MIKRO-002` | [src/modules/post/post.service.ts:29](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post.service.ts#L29) | Unproven registration of Tag in PostService |
| 150 | `NEST-MIKRO-002` | [src/modules/post/post.service.ts:31](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/post/post.service.ts#L31) | Unproven registration of Category in PostService |
| 151 | `NEST-MIKRO-002` | [src/modules/profile/profile.service.ts:16](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/profile/profile.service.ts#L16) | Unproven registration of User in ProfileService |
| 152 | `NEST-MIKRO-002` | [src/modules/tags/tags.service.ts:14](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/tags/tags.service.ts#L14) | Unproven registration of Tag in TagsService |
| 153 | `NEST-MIKRO-002` | [src/modules/user/user.service.ts:42](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/user/user.service.ts#L42) | Unproven registration of User in UserService |
| 154 | `NEST-MIKRO-002` | [src/modules/user/user.service.ts:44](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/user/user.service.ts#L44) | Unproven registration of Referral in UserService |
| 155 | `NEST-MOD-001` | [src/lib/cache/cache.module.ts:12](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/cache/cache.module.ts#L12) | Unresolved import marker |
| 156 | `NEST-MOD-001` | [src/lib/cloudinary.module.ts:9](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/cloudinary.module.ts#L9) | Unresolved import marker |
| 157 | `NEST-MOD-001` | [src/lib/config/config.module.ts:29](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/config/config.module.ts#L29) | Unresolved import marker |
| 158 | `NEST-MOD-001` | [src/lib/http.module.ts:7](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/http.module.ts#L7) | Unresolved import marker |
| 159 | `NEST-MOD-001` | [src/lib/i18n/i18n.module.ts:33](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/i18n/i18n.module.ts#L33) | Unresolved import marker |
| 160 | `NEST-MOD-001` | [src/lib/mail/mail.module.ts:51](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/mail/mail.module.ts#L51) | Unresolved import marker |
| 161 | `NEST-MOD-001` | [src/lib/observe.module.ts:12](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/observe.module.ts#L12) | Unresolved import marker |
| 162 | `NEST-MOD-001` | [src/lib/orm.module.ts:13](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/orm.module.ts#L13) | Unresolved import marker |
| 163 | `NEST-MOD-001` | [src/lib/orm.module.ts:24](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/orm.module.ts#L24) | Unresolved import marker |
| 164 | `NEST-MOD-001` | [src/lib/pino/pino.module.ts:26](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/pino/pino.module.ts#L26) | Unresolved import marker |
| 165 | `NEST-MOD-001` | [src/lib/rabbit/rabbit.module.ts:17](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/rabbit/rabbit.module.ts#L17) | Unresolved import marker |
| 166 | `NEST-MOD-001` | [src/lib/resilience/resilience.module.ts:19](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/resilience/resilience.module.ts#L19) | Unresolved import marker |
| 167 | `NEST-MOD-001` | [src/lib/throttle.module.ts:14](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/throttle.module.ts#L14) | Unresolved import marker |
| 168 | `NEST-MOD-001` | [src/modules/shared/shared.module.ts:40](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/shared/shared.module.ts#L40) | Unresolved import marker |
| 169 | `NEST-MOD-001` | [src/modules/shared/shared.module.ts:108](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/shared/shared.module.ts#L108) | Unresolved import marker |
| 170 | `NEST-MOD-001` | [src/modules/shared/shared.module.ts:116](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/shared/shared.module.ts#L116) | Unresolved import marker |
| 171 | `NEST-MOD-002` | [src/lib/cache/cache.module.ts:12](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/cache/cache.module.ts#L12) | Unresolved import marker |
| 172 | `NEST-MOD-002` | [src/lib/cloudinary.module.ts:9](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/cloudinary.module.ts#L9) | Unresolved import marker |
| 173 | `NEST-MOD-002` | [src/lib/config/config.module.ts:29](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/config/config.module.ts#L29) | Unresolved import marker |
| 174 | `NEST-MOD-002` | [src/lib/http.module.ts:7](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/http.module.ts#L7) | Unresolved import marker |
| 175 | `NEST-MOD-002` | [src/lib/i18n/i18n.module.ts:33](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/i18n/i18n.module.ts#L33) | Unresolved import marker |
| 176 | `NEST-MOD-002` | [src/lib/mail/mail.module.ts:51](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/mail/mail.module.ts#L51) | Unresolved import marker |
| 177 | `NEST-MOD-002` | [src/lib/observe.module.ts:12](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/observe.module.ts#L12) | Unresolved import marker |
| 178 | `NEST-MOD-002` | [src/lib/orm.module.ts:13](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/orm.module.ts#L13) | Unresolved import marker |
| 179 | `NEST-MOD-002` | [src/lib/orm.module.ts:24](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/orm.module.ts#L24) | Unresolved import marker |
| 180 | `NEST-MOD-002` | [src/lib/pino/pino.module.ts:26](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/pino/pino.module.ts#L26) | Unresolved import marker |
| 181 | `NEST-MOD-002` | [src/lib/rabbit/rabbit.module.ts:17](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/rabbit/rabbit.module.ts#L17) | Unresolved import marker |
| 182 | `NEST-MOD-002` | [src/lib/resilience/resilience.module.ts:19](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/resilience/resilience.module.ts#L19) | Unresolved import marker |
| 183 | `NEST-MOD-002` | [src/lib/throttle.module.ts:14](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/throttle.module.ts#L14) | Unresolved import marker |
| 184 | `NEST-MOD-002` | [src/modules/shared/shared.module.ts:40](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/shared/shared.module.ts#L40) | Unresolved import marker |
| 185 | `NEST-MOD-002` | [src/modules/shared/shared.module.ts:108](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/shared/shared.module.ts#L108) | Unresolved import marker |
| 186 | `NEST-MOD-002` | [src/modules/shared/shared.module.ts:116](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/shared/shared.module.ts#L116) | Unresolved import marker |
| 187 | `NEST-MOD-003` | [src/lib/cache/cache.module.ts:12](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/cache/cache.module.ts#L12) | Unresolved import marker |
| 188 | `NEST-MOD-003` | [src/lib/cloudinary.module.ts:9](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/cloudinary.module.ts#L9) | Unresolved import marker |
| 189 | `NEST-MOD-003` | [src/lib/config/config.module.ts:29](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/config/config.module.ts#L29) | Unresolved import marker |
| 190 | `NEST-MOD-003` | [src/lib/http.module.ts:7](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/http.module.ts#L7) | Unresolved import marker |
| 191 | `NEST-MOD-003` | [src/lib/i18n/i18n.module.ts:33](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/i18n/i18n.module.ts#L33) | Unresolved import marker |
| 192 | `NEST-MOD-003` | [src/lib/mail/mail.module.ts:51](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/mail/mail.module.ts#L51) | Unresolved import marker |
| 193 | `NEST-MOD-003` | [src/lib/observe.module.ts:12](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/observe.module.ts#L12) | Unresolved import marker |
| 194 | `NEST-MOD-003` | [src/lib/orm.module.ts:13](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/orm.module.ts#L13) | Unresolved import marker |
| 195 | `NEST-MOD-003` | [src/lib/orm.module.ts:24](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/orm.module.ts#L24) | Unresolved import marker |
| 196 | `NEST-MOD-003` | [src/lib/pino/pino.module.ts:26](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/pino/pino.module.ts#L26) | Unresolved import marker |
| 197 | `NEST-MOD-003` | [src/lib/rabbit/rabbit.module.ts:17](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/rabbit/rabbit.module.ts#L17) | Unresolved import marker |
| 198 | `NEST-MOD-003` | [src/lib/resilience/resilience.module.ts:19](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/resilience/resilience.module.ts#L19) | Unresolved import marker |
| 199 | `NEST-MOD-003` | [src/lib/throttle.module.ts:14](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/throttle.module.ts#L14) | Unresolved import marker |
| 200 | `NEST-MOD-003` | [src/modules/shared/shared.module.ts:40](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/shared/shared.module.ts#L40) | Unresolved import marker |
| 201 | `NEST-MOD-003` | [src/modules/shared/shared.module.ts:108](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/shared/shared.module.ts#L108) | Unresolved import marker |
| 202 | `NEST-MOD-003` | [src/modules/shared/shared.module.ts:116](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/shared/shared.module.ts#L116) | Unresolved import marker |
| 203 | `NEST-MOD-004` | [src/lib/cache/cache.module.ts:12](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/cache/cache.module.ts#L12) | Unresolved collection entry |
| 204 | `NEST-MOD-004` | [src/lib/cloudinary.module.ts:9](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/cloudinary.module.ts#L9) | Unresolved collection entry |
| 205 | `NEST-MOD-004` | [src/lib/config/config.module.ts:29](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/config/config.module.ts#L29) | Unresolved collection entry |
| 206 | `NEST-MOD-004` | [src/lib/http.module.ts:7](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/http.module.ts#L7) | Unresolved collection entry |
| 207 | `NEST-MOD-004` | [src/lib/i18n/i18n.module.ts:33](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/i18n/i18n.module.ts#L33) | Unresolved collection entry |
| 208 | `NEST-MOD-004` | [src/lib/mail/mail.module.ts:51](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/mail/mail.module.ts#L51) | Unresolved collection entry |
| 209 | `NEST-MOD-004` | [src/lib/observe.module.ts:12](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/observe.module.ts#L12) | Unresolved collection entry |
| 210 | `NEST-MOD-004` | [src/lib/orm.module.ts:13](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/orm.module.ts#L13) | Unresolved collection entry |
| 211 | `NEST-MOD-004` | [src/lib/orm.module.ts:24](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/orm.module.ts#L24) | Unresolved collection entry |
| 212 | `NEST-MOD-004` | [src/lib/pino/pino.module.ts:26](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/pino/pino.module.ts#L26) | Unresolved collection entry |
| 213 | `NEST-MOD-004` | [src/lib/rabbit/rabbit.module.ts:17](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/rabbit/rabbit.module.ts#L17) | Unresolved collection entry |
| 214 | `NEST-MOD-004` | [src/lib/resilience/resilience.module.ts:19](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/resilience/resilience.module.ts#L19) | Unresolved collection entry |
| 215 | `NEST-MOD-004` | [src/lib/throttle.module.ts:14](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/throttle.module.ts#L14) | Unresolved collection entry |
| 216 | `NEST-MOD-004` | [src/modules/shared/shared.module.ts:40](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/shared/shared.module.ts#L40) | Unresolved collection entry |
| 217 | `NEST-MOD-004` | [src/modules/shared/shared.module.ts:108](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/shared/shared.module.ts#L108) | Unresolved collection entry |
| 218 | `NEST-MOD-004` | [src/modules/shared/shared.module.ts:116](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/shared/shared.module.ts#L116) | Unresolved collection entry |
| 219 | `NEST-MOD-005` | [src/lib/cache/cache.module.ts:12](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/cache/cache.module.ts#L12) | Unresolved collection entry |
| 220 | `NEST-MOD-005` | [src/lib/cloudinary.module.ts:9](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/cloudinary.module.ts#L9) | Unresolved collection entry |
| 221 | `NEST-MOD-005` | [src/lib/config/config.module.ts:29](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/config/config.module.ts#L29) | Unresolved collection entry |
| 222 | `NEST-MOD-005` | [src/lib/http.module.ts:7](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/http.module.ts#L7) | Unresolved collection entry |
| 223 | `NEST-MOD-005` | [src/lib/i18n/i18n.module.ts:33](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/i18n/i18n.module.ts#L33) | Unresolved collection entry |
| 224 | `NEST-MOD-005` | [src/lib/mail/mail.module.ts:51](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/mail/mail.module.ts#L51) | Unresolved collection entry |
| 225 | `NEST-MOD-005` | [src/lib/observe.module.ts:12](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/observe.module.ts#L12) | Unresolved collection entry |
| 226 | `NEST-MOD-005` | [src/lib/orm.module.ts:13](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/orm.module.ts#L13) | Unresolved collection entry |
| 227 | `NEST-MOD-005` | [src/lib/orm.module.ts:24](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/orm.module.ts#L24) | Unresolved collection entry |
| 228 | `NEST-MOD-005` | [src/lib/pino/pino.module.ts:26](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/pino/pino.module.ts#L26) | Unresolved collection entry |
| 229 | `NEST-MOD-005` | [src/lib/rabbit/rabbit.module.ts:17](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/rabbit/rabbit.module.ts#L17) | Unresolved collection entry |
| 230 | `NEST-MOD-005` | [src/lib/resilience/resilience.module.ts:19](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/resilience/resilience.module.ts#L19) | Unresolved collection entry |
| 231 | `NEST-MOD-005` | [src/lib/throttle.module.ts:14](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/throttle.module.ts#L14) | Unresolved collection entry |
| 232 | `NEST-MOD-005` | [src/modules/shared/shared.module.ts:40](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/shared/shared.module.ts#L40) | Unresolved collection entry |
| 233 | `NEST-MOD-005` | [src/modules/shared/shared.module.ts:108](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/shared/shared.module.ts#L108) | Unresolved collection entry |
| 234 | `NEST-MOD-005` | [src/modules/shared/shared.module.ts:116](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/shared/shared.module.ts#L116) | Unresolved collection entry |
| 235 | `NEST-MOD-006` | [src/lib/config/config.module.ts:55](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/config/config.module.ts#L55) | Unresolved collection entry |
| 236 | `NEST-MOD-008` | [src/lib/cache/cache.module.ts:10](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/cache/cache.module.ts#L10) | Unresolved collection entry |
| 237 | `NEST-MOD-008` | [src/lib/cloudinary.module.ts:7](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/cloudinary.module.ts#L7) | Unresolved collection entry |
| 238 | `NEST-MOD-008` | [src/lib/config/config.module.ts:27](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/config/config.module.ts#L27) | Unresolved collection entry |
| 239 | `NEST-MOD-008` | [src/lib/http.module.ts:5](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/http.module.ts#L5) | Unresolved collection entry |
| 240 | `NEST-MOD-008` | [src/lib/i18n/i18n.module.ts:32](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/i18n/i18n.module.ts#L32) | Unresolved collection entry |
| 241 | `NEST-MOD-008` | [src/lib/mail/mail.module.ts:49](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/mail/mail.module.ts#L49) | Unresolved collection entry |
| 242 | `NEST-MOD-008` | [src/lib/observe.module.ts:10](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/observe.module.ts#L10) | Unresolved collection entry |
| 243 | `NEST-MOD-008` | [src/lib/orm.module.ts:11](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/orm.module.ts#L11) | Unresolved collection entry |
| 244 | `NEST-MOD-008` | [src/lib/pino/pino.module.ts:24](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/pino/pino.module.ts#L24) | Unresolved collection entry |
| 245 | `NEST-MOD-008` | [src/lib/rabbit/rabbit.module.ts:15](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/rabbit/rabbit.module.ts#L15) | Unresolved collection entry |
| 246 | `NEST-MOD-008` | [src/lib/throttle.module.ts:12](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/throttle.module.ts#L12) | Unresolved collection entry |
| 247 | `NEST-MOD-009` | [src/lib/cache/cache.module.ts:10](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/cache/cache.module.ts#L10) | Unresolved local export token |
| 248 | `NEST-MOD-009` | [src/lib/cloudinary.module.ts:7](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/cloudinary.module.ts#L7) | Unresolved local export token |
| 249 | `NEST-MOD-009` | [src/lib/config/config.module.ts:27](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/config/config.module.ts#L27) | Unresolved local export token |
| 250 | `NEST-MOD-009` | [src/lib/http.module.ts:5](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/http.module.ts#L5) | Unresolved local export token |
| 251 | `NEST-MOD-009` | [src/lib/i18n/i18n.module.ts:32](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/i18n/i18n.module.ts#L32) | Unresolved local export token |
| 252 | `NEST-MOD-009` | [src/lib/mail/mail.module.ts:49](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/mail/mail.module.ts#L49) | Unresolved local export token |
| 253 | `NEST-MOD-009` | [src/lib/observe.module.ts:10](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/observe.module.ts#L10) | Unresolved local export token |
| 254 | `NEST-MOD-009` | [src/lib/orm.module.ts:11](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/orm.module.ts#L11) | Unresolved local export token |
| 255 | `NEST-MOD-009` | [src/lib/pino/pino.module.ts:24](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/pino/pino.module.ts#L24) | Unresolved local export token |
| 256 | `NEST-MOD-009` | [src/lib/rabbit/rabbit.module.ts:15](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/rabbit/rabbit.module.ts#L15) | Unresolved local export token |
| 257 | `NEST-MOD-009` | [src/lib/throttle.module.ts:12](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/throttle.module.ts#L12) | Unresolved local export token |
| 258 | `NEST-PIPE-001` | [src/lib/crud/crud.controller.ts:96](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/crud/crud.controller.ts#L96) | Unproven argument context |
| 259 | `NEST-PIPE-001` | [src/lib/crud/crud.controller.ts:109](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/crud/crud.controller.ts#L109) | Unproven argument context |
| 260 | `NEST-PIPE-001` | [src/lib/crud/crud.controller.ts:123](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/crud/crud.controller.ts#L123) | Unproven argument context |
| 261 | `NEST-PIPE-001` | [src/modules/chat/chat.gateway.ts:20](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/chat/chat.gateway.ts#L20) | Unproven argument context |
| 262 | `NEST-PIPE-001` | [src/modules/tags/tags.controller.ts:37](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/tags/tags.controller.ts#L37) | Unproven argument context |
| 263 | `NEST-PIPE-001` | [src/modules/tags/tags.controller.ts:45](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/tags/tags.controller.ts#L45) | Unproven argument context |
| 264 | `NEST-PIPE-001` | [src/modules/tags/tags.controller.ts:53](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/modules/tags/tags.controller.ts#L53) | Unproven argument context |
| 265 | `NEST-PRV-001` | [src/lib/config/config.module.ts:55](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/config/config.module.ts#L55) | Unresolved registration token |
| 266 | `NEST-STATIC-002` | [src/lib/serve-static.module.ts:9](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/serve-static.module.ts#L9) | Unresolved argument of @nestjs/serve-static#ServeStaticModule.forRoot |
| 267 | `NEST-VALIDATE-002` | [src/common/helpers/app.utils.spec.ts:126](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/common/helpers/app.utils.spec.ts#L126) | Unresolved argument of @nestjs/common#ValidationPipe |
| 268 | `SUPERTEST-007` | [test/e2e/post.e2e-spec.ts:110](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/test/e2e/post.e2e-spec.ts#L110) | Unresolved argument of supertest#default |
| 269 | `SUPERTEST-007` | [test/e2e/user.e2e-spec.ts:155](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/test/e2e/user.e2e-spec.ts#L155) | Unresolved argument of supertest#default |
| 270 | `ZOD-056` | [src/lib/config/configs/schema.helpers.ts:7](https://github.com/rubiin/ultimate-nest/blob/f6298c98cadfe31b602d8a8f580f768a3c2530e3/src/lib/config/configs/schema.helpers.ts#L7) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.7.3 | 0 | 180 | 221 | 0 |
| `supertest` | 7.3.2 | 0 | 170 | 2 | 0 |
| `rxjs` | 7.8.2 | 2 | 127 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 39 | 1 | 0 |
| `@mikro-orm/nestjs` | 7.1.0 | 0 | 0 | 27 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 18 | 1 | 0 |
| `@nestjs/testing` | 12.7.3 | 0 | 17 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 13 | 0 | 0 |
| `@mikro-orm/core` | 7.2.16 | 0 | 4 | 4 | 0 |
| `@mikro-orm/postgresql` | 7.2.16 | 0 | 7 | 0 | 0 |
| `ioredis` | 6.2.0 | 0 | 1 | 6 | 0 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 5 | 1 |
| `@nestjs/websockets` | 12.7.3 | 0 | 6 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 1 | 0 | 1 |
| `date-fns` | 4.4.0 | 0 | 0 | 2 | 0 |
| `@nestjs/axios` | 12.0.2 | 0 | 1 | 0 | 0 |
| `@nestjs/cache-manager` | 12.0.5 | 0 | 1 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 0 | 1 | 0 |
| `vitest` | 5.1.2 | 0 | 1 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **587** | **270** | **2** |

<details>
<summary>Results by rule (72 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-016`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/isMatch/index.ts#L304-L310) | 0 | 0 | 2 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-004`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/RequestContext.ts#L21-L33) | 0 | 3 | 0 | 0 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 0 | 4 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 7 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 2 | 0 |
| [`NEST-AXIOS-001`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.module.ts#L33-L41) | 0 | 1 | 0 | 0 |
| [`NEST-CACHE-002`](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/cache.module.ts#L61-L73) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-003`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45) | 0 | 16 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 1 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 6 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 63 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 34 | 29 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 2 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 2 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 2 | 0 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 2 | 0 |
| [`NEST-HEALTH-003`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 1 | 1 |
| [`NEST-HEALTH-004`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/disk/disk.health.ts#L64-L69) | 0 | 0 | 2 | 0 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 1 | 0 |
| [`NEST-MIKRO-002`](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L83-L119) | 0 | 0 | 27 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 20 | 16 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 20 | 16 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 20 | 16 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 20 | 16 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 20 | 16 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 25 | 1 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 7 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 8 | 11 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 11 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-001`](https://docs.nestjs.com/pipes) | 0 | 0 | 7 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 4 | 1 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 17 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 5 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 5 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 1 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 2 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 2 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 7 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 96 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 24 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 2 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 23 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 93 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 21 | 2 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 32 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 16 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 21 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/schedule` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 72 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@date-fns/utc`, `@golevelup/nestjs-rabbitmq`, `@golevelup/nestjs-stripe`, `@golevelup/nestjs-webhooks`, `@golevelup/ts-vitest`, `@keyv/redis`, `@mikro-orm/cli`, `@mikro-orm/decorators`, `@mikro-orm/migrations`, `@mikro-orm/reflection`, `@mikro-orm/seeder`, `@mikro-orm/sql-highlighter`, `@nestjs/authentication`, `@nestjs/authorization`, `@nestjs/common`, `@nestjs/i18n`, `@nestjs/mail`, `@nestjs/observe`, `@nestjs/platform-node`, `@nestjs/platform-socket.io`, `@nestjs/resilience`, `@nestjs/schematics`, `@nestjs/storage`, `@ngneat/falso`, `@paralleldrive/cuid2`, `@rspack/core`, `@rubiin/tsconfig`, `@socket.io/redis-adapter`, `@supercharge/request-ip`, `@swc-node/register`, `@swc/cli`, `@swc/core`, `@total-typescript/ts-reset`, `@types/compression`, `@types/multer`, `@types/node`, `@types/qs`, `@types/supertest`, `@types/swagger-stats`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `compression`, `cross-env`, `firebase-admin`, `helper-fns`, `husky`, `isomorphic-dompurify`, `keyv`, `lint-staged`, `mime`, `nestjs-cloudinary`, `nestjs-minio`, `nestjs-pino`, `oxfmt`, `oxlint`, `pino-http`, `pino-pretty`, `poolifier`, `qs`, `reflect-metadata`, `run-script-webpack-plugin`, `sharp`, `swagger-stats`, `testcontainers`, `tslib`, `tsx`, `twilio`, `typescript`, `unplugin-swc`, `unprofane`, `webpack-node-externals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/rubiin/ultimate-nest.git
cd ultimate-nest
git checkout f6298c98cadfe31b602d8a8f580f768a3c2530e3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# Regarddeb/nest-prisma-api-setup

The scan reported 1 error. The review confirmed it.

| | |
|---|---|
| Project | [Regarddeb/nest-prisma-api-setup](https://github.com/Regarddeb/nest-prisma-api-setup) |
| Commit | [`23971be`](https://github.com/Regarddeb/nest-prisma-api-setup/tree/23971be70d24bd305e52ca144fa0018915d36a11) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 62 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 239 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 164 | The code follows the rule |
| Open | 58 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 16 | The rule does not concern this place or the installed version |
| **Total** | **239** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Regarddeb__nest-prisma-api-setup.csv](Regarddeb__nest-prisma-api-setup.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Error: `PRISMA-011`

| | |
|---|---|
| Rule | `PRISMA-011` ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266)) |
| Severity | Error |
| Library | `@prisma/client` 7.10.1 |
| Location | [prisma/seed.ts:8](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/prisma/seed.ts#L8) |
| Review | Confirmed by reading the code |

```ts
const prisma = new PrismaClient();
```

**Problem.** new PrismaClient() requires exactly one of adapter or accelerateUrl; providing neither or both throws.

**Fix.** Pass a driver adapter, for example new PrismaClient({ adapter }), or an Accelerate URL, new PrismaClient({ accelerateUrl }).

**Evidence.** The lock file installs Prisma 7. Its client needs either `adapter` or `accelerateUrl`, and this call passes neither. The schema also still uses the Prisma 6 form of `datasource`, so `prisma generate` stops with error P1012. Until that is fixed, the script stops earlier, at the import of the client.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 28 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 23 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 6 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **58** | |

<details>
<summary>All 58 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-003` | [src/common/guards/jwt-auth.guard.ts:46](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/guards/jwt-auth.guard.ts#L46) | Unresolved argument of jsonwebtoken#verify |
| 2 | `JWT-004` | [src/common/guards/jwt-auth.guard.ts:46](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/guards/jwt-auth.guard.ts#L46) | Unresolved argument of jsonwebtoken#verify |
| 3 | `NEST-DI-002` | [src/main.ts:15](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/main.ts#L15) | Unresolved lookup lifetime |
| 4 | `NEST-DI-003` | [src/main.ts:15](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/main.ts#L15) | Unresolved lookup lifetime |
| 5 | `NEST-DI-006` | [src/common/filters/all-exceptions.filter.ts:17](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/filters/all-exceptions.filter.ts#L17) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/common/guards/jwt-auth.guard.ts:23](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/guards/jwt-auth.guard.ts#L23) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/common/guards/jwt-auth.guard.ts:24](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/guards/jwt-auth.guard.ts#L24) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/common/guards/permissions.guard.ts:15](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/guards/permissions.guard.ts#L15) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/common/interceptors/activity-log.interceptor.ts:23](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/interceptors/activity-log.interceptor.ts#L23) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/common/interceptors/activity-log.interceptor.ts:25](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/interceptors/activity-log.interceptor.ts#L25) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/common/interceptors/response.interceptor.ts:34](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/interceptors/response.interceptor.ts#L34) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/modules/auth/supabase.service.ts:19](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/modules/auth/supabase.service.ts#L19) | Unsupported or implicit key |
| 13 | `NEST-DI-009` | [src/common/filters/all-exceptions.filter.ts:17](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/filters/all-exceptions.filter.ts#L17) | Unsupported or implicit key |
| 14 | `NEST-DI-009` | [src/common/guards/jwt-auth.guard.ts:23](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/guards/jwt-auth.guard.ts#L23) | Unsupported or implicit key |
| 15 | `NEST-DI-009` | [src/common/guards/jwt-auth.guard.ts:24](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/guards/jwt-auth.guard.ts#L24) | Unsupported or implicit key |
| 16 | `NEST-DI-009` | [src/common/guards/permissions.guard.ts:15](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/guards/permissions.guard.ts#L15) | Unsupported or implicit key |
| 17 | `NEST-DI-009` | [src/common/interceptors/activity-log.interceptor.ts:23](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/interceptors/activity-log.interceptor.ts#L23) | Unsupported or implicit key |
| 18 | `NEST-DI-009` | [src/common/interceptors/activity-log.interceptor.ts:25](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/interceptors/activity-log.interceptor.ts#L25) | Unsupported or implicit key |
| 19 | `NEST-DI-009` | [src/common/interceptors/response.interceptor.ts:34](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/interceptors/response.interceptor.ts#L34) | Unsupported or implicit key |
| 20 | `NEST-GLOBAL-001` | [src/app.module.ts:71](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.module.ts#L71) | Unresolved shared registration |
| 21 | `NEST-GLOBAL-002` | [src/app.module.ts:71](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.module.ts#L71) | Unresolved shared registration |
| 22 | `NEST-GLOBAL-003` | [src/app.module.ts:71](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.module.ts#L71) | Unresolved shared registration |
| 23 | `NEST-MOD-001` | [src/app.module.ts:28](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.module.ts#L28) | Unresolved import marker |
| 24 | `NEST-MOD-001` | [src/app.module.ts:34](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.module.ts#L34) | Unresolved import marker |
| 25 | `NEST-MOD-001` | [src/app.module.ts:48](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.module.ts#L48) | Unresolved import marker |
| 26 | `NEST-MOD-002` | [src/app.module.ts:28](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.module.ts#L28) | Unresolved import marker |
| 27 | `NEST-MOD-002` | [src/app.module.ts:34](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.module.ts#L34) | Unresolved import marker |
| 28 | `NEST-MOD-002` | [src/app.module.ts:48](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.module.ts#L48) | Unresolved import marker |
| 29 | `NEST-MOD-003` | [src/app.module.ts:28](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.module.ts#L28) | Unresolved import marker |
| 30 | `NEST-MOD-003` | [src/app.module.ts:34](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.module.ts#L34) | Unresolved import marker |
| 31 | `NEST-MOD-003` | [src/app.module.ts:48](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.module.ts#L48) | Unresolved import marker |
| 32 | `NEST-MOD-004` | [src/app.module.ts:28](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.module.ts#L28) | Unresolved collection entry |
| 33 | `NEST-MOD-004` | [src/app.module.ts:34](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.module.ts#L34) | Unresolved collection entry |
| 34 | `NEST-MOD-004` | [src/app.module.ts:48](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.module.ts#L48) | Unresolved collection entry |
| 35 | `NEST-MOD-005` | [src/app.module.ts:28](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.module.ts#L28) | Unresolved collection entry |
| 36 | `NEST-MOD-005` | [src/app.module.ts:34](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.module.ts#L34) | Unresolved collection entry |
| 37 | `NEST-MOD-005` | [src/app.module.ts:48](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.module.ts#L48) | Unresolved collection entry |
| 38 | `NEST-PIPE-002` | [src/main.ts:23](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/main.ts#L23) | Unresolved callable member transform |
| 39 | `NEST-PRV-001` | [src/app.module.ts:71](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.module.ts#L71) | Unresolved registration strategy |
| 40 | `NEST-REFLECTOR-001` | [src/common/guards/jwt-auth.guard.ts:29](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/guards/jwt-auth.guard.ts#L29) | Unresolved argument of @nestjs/core#Reflector |
| 41 | `NEST-REFLECTOR-001` | [src/common/guards/permissions.guard.ts:18](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/guards/permissions.guard.ts#L18) | Unresolved argument of @nestjs/core#Reflector |
| 42 | `NEST-REFLECTOR-001` | [src/common/interceptors/activity-log.interceptor.ts:34](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/interceptors/activity-log.interceptor.ts#L34) | Unresolved argument of @nestjs/core#Reflector |
| 43 | `NEST-REFLECTOR-001` | [src/common/interceptors/activity-log.interceptor.ts:44](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/interceptors/activity-log.interceptor.ts#L44) | Unresolved argument of @nestjs/core#Reflector |
| 44 | `NEST-REFLECTOR-001` | [src/common/interceptors/response.interceptor.ts:42](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/common/interceptors/response.interceptor.ts#L42) | Unresolved argument of @nestjs/core#Reflector |
| 45 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 46 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 47 | `NEST-TEST-001` | [src/modules/database/database.service.spec.ts:12](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/modules/database/database.service.spec.ts#L12) | Unresolved lookup lifetime |
| 48 | `NEST-TEST-001` | [src/modules/database/database.service.spec.ts:12](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/modules/database/database.service.spec.ts#L12) | Unresolved lookup lifetime |
| 49 | `NEST-TEST-001` | [src/modules/posts/posts.controller.spec.ts:14](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/modules/posts/posts.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 50 | `NEST-TEST-001` | [src/modules/posts/posts.controller.spec.ts:14](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/modules/posts/posts.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 51 | `NEST-TEST-001` | [src/modules/users/users.controller.spec.ts:14](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/modules/users/users.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 52 | `NEST-TEST-001` | [src/modules/users/users.controller.spec.ts:14](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/modules/users/users.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 53 | `SUPABASE-002` | [src/modules/auth/supabase.service.ts:26](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/modules/auth/supabase.service.ts#L26) | Unresolved argument of @supabase/supabase-js#createClient |
| 54 | `SUPABASE-002` | [src/modules/auth/supabase.service.ts:27](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/modules/auth/supabase.service.ts#L27) | Unresolved argument of @supabase/supabase-js#createClient |
| 55 | `SUPABASE-003` | [src/modules/auth/supabase.service.ts:26](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/modules/auth/supabase.service.ts#L26) | Unresolved argument of @supabase/supabase-js#createClient |
| 56 | `SUPABASE-003` | [src/modules/auth/supabase.service.ts:27](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/modules/auth/supabase.service.ts#L27) | Unresolved argument of @supabase/supabase-js#createClient |
| 57 | `SUPABASE-006` | [src/modules/auth/supabase.service.ts:26](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/modules/auth/supabase.service.ts#L26) | Cannot verify @supabase/supabase-js#createClient schema |
| 58 | `SUPABASE-006` | [src/modules/auth/supabase.service.ts:27](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/src/modules/auth/supabase.service.ts#L27) | Cannot verify @supabase/supabase-js#createClient schema |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.7.3 | 0 | 110 | 42 | 4 |
| `@nestjs/testing` | 12.6.3 | 0 | 11 | 8 | 0 |
| `zod` | 4.6.7 | 0 | 18 | 0 | 0 |
| `helmet` | 9.0.0 | 0 | 9 | 0 | 5 |
| `jsonwebtoken` | 9.0.3 | 0 | 1 | 2 | 5 |
| `@prisma/client` | 7.10.1 | 1 | 6 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 6 | 0 | 0 |
| `@supabase/supabase-js` | 2.120.1 | 0 | 0 | 6 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 0 | 1 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 1 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **164** | **58** | **16** |

<details>
<summary>Results by rule (66 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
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
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 1 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 8 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 17 | 8 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 18 | 7 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 2 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 2 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 2 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 6 | 3 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 6 | 3 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 6 | 3 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 6 | 3 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 6 | 3 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 15 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 6 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 5 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 5 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 4 | 8 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 7 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 2 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 2 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 1 | 0 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 2 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 2 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 0 | 2 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 15 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `rxjs`, `supertest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@eslint/js`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@nestjs/schematics`, `@supabase/auth-js`, `@swc/cli`, `@swc/core`, `@types/express`, `@types/jest`, `@types/jsonwebtoken`, `@types/node`, `@types/supertest`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `jest`, `nestjs-pino`, `pino-http`, `pino-pretty`, `prettier`, `prisma`, `reflect-metadata`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Regarddeb/nest-prisma-api-setup.git
cd nest-prisma-api-setup
git checkout 23971be70d24bd305e52ca144fa0018915d36a11
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

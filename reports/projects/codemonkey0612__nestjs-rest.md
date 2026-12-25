# codemonkey0612/nestjs-rest

The scan reported 6 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [codemonkey0612/nestjs-rest](https://github.com/codemonkey0612/nestjs-rest) |
| Commit | [`2f6adb1`](https://github.com/codemonkey0612/nestjs-rest/tree/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 83 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 306 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 6 | Code Assist found that the code breaks the rule |
| Passed | 204 | The code follows the rule |
| Open | 95 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **306** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [codemonkey0612__nestjs-rest.csv](codemonkey0612__nestjs-rest.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 6 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by reading the code |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 6 places</summary>

- [src/auth/auth.controller.ts:4](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.controller.ts#L4)
- [src/auth/auth.service.ts:4](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.service.ts#L4)
- [src/post/post.controller.ts:18](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/post/post.controller.ts#L18)
- [src/post/post.service.ts:5](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/post/post.service.ts#L5)
- [src/user/register.controller.ts:4](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/user/register.controller.ts#L4)
- [src/user/user.service.ts:3](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/user/user.service.ts#L3)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 40 | It is added in a way that the source does not show completely. |
| A configuration value cannot be read | 24 | For example, a function builds the configuration. |
| An export or result cannot be read | 16 | Another function builds it. |
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **95** | |

<details>
<summary>All 95 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CIRC-002` | [src/database/database-connection.providers.ts:7](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/database/database-connection.providers.ts#L7) | Unresolved factory cycle |
| 2 | `NEST-CIRC-002` | [src/database/database-models.providers.ts:18](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/database/database-models.providers.ts#L18) | Unresolved factory cycle |
| 3 | `NEST-CIRC-002` | [src/sendgrid/sendgrid.providers.ts:7](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/sendgrid/sendgrid.providers.ts#L7) | Unresolved factory cycle |
| 4 | `NEST-CIRC-003` | [src/database/database-connection.providers.ts:7](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/database/database-connection.providers.ts#L7) | Unresolved factory cycle |
| 5 | `NEST-CIRC-003` | [src/database/database-models.providers.ts:18](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/database/database-models.providers.ts#L18) | Unresolved factory cycle |
| 6 | `NEST-CIRC-003` | [src/sendgrid/sendgrid.providers.ts:7](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/sendgrid/sendgrid.providers.ts#L7) | Unresolved factory cycle |
| 7 | `NEST-CONFIG-002` | [src/auth/auth.module.ts:18](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L18) | Unresolved argument of @nestjs/config#ConfigModule.forFeature |
| 8 | `NEST-DI-001` | [src/database/database-connection.providers.ts:23](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/database/database-connection.providers.ts#L23) | unresolved property at src/database/database-connection.providers.ts:23 |
| 9 | `NEST-DI-001` | [src/sendgrid/sendgrid.providers.ts:17](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/sendgrid/sendgrid.providers.ts#L17) | unresolved property at src/sendgrid/sendgrid.providers.ts:17 |
| 10 | `NEST-DI-006` | [src/app.service.ts:7](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/app.service.ts#L7) | Unresolved registration path declaration:src/logger/logger.service.ts#LoggerService |
| 11 | `NEST-DI-006` | [src/auth/auth.controller.ts:11](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.controller.ts#L11) | Unresolved registration path declaration:src/auth/auth.service.ts#AuthService |
| 12 | `NEST-DI-006` | [src/auth/auth.service.ts:13](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.service.ts#L13) | Unresolved registration path declaration:src/user/user.service.ts#UserService |
| 13 | `NEST-DI-006` | [src/auth/auth.service.ts:14](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.service.ts#L14) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/database/database-connection.providers.ts:23](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/database/database-connection.providers.ts#L23) | unresolved property at src/database/database-connection.providers.ts:23 |
| 15 | `NEST-DI-006` | [src/post/post.service.ts:19](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/post/post.service.ts#L19) | unavailable value REQUEST at src/post/post.service.ts:19 |
| 16 | `NEST-DI-006` | [src/sendgrid/sendgrid.providers.ts:17](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/sendgrid/sendgrid.providers.ts#L17) | unresolved property at src/sendgrid/sendgrid.providers.ts:17 |
| 17 | `NEST-DI-009` | [src/database/database-connection.providers.ts:23](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/database/database-connection.providers.ts#L23) | unresolved property at src/database/database-connection.providers.ts:23 |
| 18 | `NEST-DI-009` | [src/post/post.service.ts:19](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/post/post.service.ts#L19) | unavailable value REQUEST at src/post/post.service.ts:19 |
| 19 | `NEST-DI-009` | [src/sendgrid/sendgrid.providers.ts:17](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/sendgrid/sendgrid.providers.ts#L17) | unresolved property at src/sendgrid/sendgrid.providers.ts:17 |
| 20 | `NEST-GLOBAL-001` | [src/auth/auth.module.ts:28](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L28) | Unresolved shared token |
| 21 | `NEST-GLOBAL-001` | [src/auth/auth.module.ts:28](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L28) | Unresolved shared token |
| 22 | `NEST-GLOBAL-002` | [src/auth/auth.module.ts:28](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L28) | Unresolved shared token |
| 23 | `NEST-GLOBAL-002` | [src/auth/auth.module.ts:28](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L28) | Unresolved shared token |
| 24 | `NEST-GLOBAL-003` | [src/auth/auth.module.ts:28](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L28) | Unresolved shared token |
| 25 | `NEST-GLOBAL-003` | [src/auth/auth.module.ts:28](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L28) | Unresolved shared token |
| 26 | `NEST-JWT-001` | [src/auth/auth.service.ts:57](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.service.ts#L57) | Unresolved payload or options |
| 27 | `NEST-MOD-001` | [src/app.module.ts:14](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/app.module.ts#L14) | Unresolved import marker |
| 28 | `NEST-MOD-001` | [src/app.module.ts:20](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/app.module.ts#L20) | Unresolved import marker |
| 29 | `NEST-MOD-001` | [src/auth/auth.module.ts:14](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L14) | Unresolved import marker |
| 30 | `NEST-MOD-001` | [src/auth/auth.module.ts:16](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L16) | Unresolved import marker |
| 31 | `NEST-MOD-001` | [src/auth/auth.module.ts:17](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L17) | Unresolved import marker |
| 32 | `NEST-MOD-001` | [src/database/database.module.ts:8](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/database/database.module.ts#L8) | Unresolved import marker |
| 33 | `NEST-MOD-001` | [src/sendgrid/sendgrid.module.ts:8](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/sendgrid/sendgrid.module.ts#L8) | Unresolved import marker |
| 34 | `NEST-MOD-002` | [src/app.module.ts:14](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/app.module.ts#L14) | Unresolved import marker |
| 35 | `NEST-MOD-002` | [src/app.module.ts:20](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/app.module.ts#L20) | Unresolved import marker |
| 36 | `NEST-MOD-002` | [src/auth/auth.module.ts:14](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L14) | Unresolved import marker |
| 37 | `NEST-MOD-002` | [src/auth/auth.module.ts:16](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L16) | Unresolved import marker |
| 38 | `NEST-MOD-002` | [src/auth/auth.module.ts:17](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L17) | Unresolved import marker |
| 39 | `NEST-MOD-002` | [src/database/database.module.ts:8](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/database/database.module.ts#L8) | Unresolved import marker |
| 40 | `NEST-MOD-002` | [src/sendgrid/sendgrid.module.ts:8](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/sendgrid/sendgrid.module.ts#L8) | Unresolved import marker |
| 41 | `NEST-MOD-003` | [src/app.module.ts:14](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/app.module.ts#L14) | Unresolved import marker |
| 42 | `NEST-MOD-003` | [src/app.module.ts:20](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/app.module.ts#L20) | Unresolved import marker |
| 43 | `NEST-MOD-003` | [src/auth/auth.module.ts:14](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L14) | Unresolved import marker |
| 44 | `NEST-MOD-003` | [src/auth/auth.module.ts:16](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L16) | Unresolved import marker |
| 45 | `NEST-MOD-003` | [src/auth/auth.module.ts:17](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L17) | Unresolved import marker |
| 46 | `NEST-MOD-003` | [src/database/database.module.ts:8](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/database/database.module.ts#L8) | Unresolved import marker |
| 47 | `NEST-MOD-003` | [src/sendgrid/sendgrid.module.ts:8](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/sendgrid/sendgrid.module.ts#L8) | Unresolved import marker |
| 48 | `NEST-MOD-004` | [src/app.module.ts:14](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/app.module.ts#L14) | Unresolved collection entry |
| 49 | `NEST-MOD-004` | [src/app.module.ts:20](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/app.module.ts#L20) | Unresolved collection entry |
| 50 | `NEST-MOD-004` | [src/auth/auth.module.ts:14](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L14) | Unresolved collection entry |
| 51 | `NEST-MOD-004` | [src/auth/auth.module.ts:16](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L16) | Unresolved collection entry |
| 52 | `NEST-MOD-004` | [src/auth/auth.module.ts:17](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L17) | Unresolved collection entry |
| 53 | `NEST-MOD-004` | [src/database/database.module.ts:8](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/database/database.module.ts#L8) | Unresolved collection entry |
| 54 | `NEST-MOD-004` | [src/sendgrid/sendgrid.module.ts:8](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/sendgrid/sendgrid.module.ts#L8) | Unresolved collection entry |
| 55 | `NEST-MOD-005` | [src/app.module.ts:14](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/app.module.ts#L14) | Unresolved collection entry |
| 56 | `NEST-MOD-005` | [src/app.module.ts:20](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/app.module.ts#L20) | Unresolved collection entry |
| 57 | `NEST-MOD-005` | [src/auth/auth.module.ts:14](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L14) | Unresolved collection entry |
| 58 | `NEST-MOD-005` | [src/auth/auth.module.ts:16](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L16) | Unresolved collection entry |
| 59 | `NEST-MOD-005` | [src/auth/auth.module.ts:17](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L17) | Unresolved collection entry |
| 60 | `NEST-MOD-005` | [src/database/database.module.ts:8](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/database/database.module.ts#L8) | Unresolved collection entry |
| 61 | `NEST-MOD-005` | [src/sendgrid/sendgrid.module.ts:8](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/sendgrid/sendgrid.module.ts#L8) | Unresolved collection entry |
| 62 | `NEST-MOD-006` | [src/auth/auth.module.ts:28](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L28) | Unresolved collection entry |
| 63 | `NEST-MOD-006` | [src/auth/auth.module.ts:28](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L28) | Unresolved collection entry |
| 64 | `NEST-PASSPORT-001` | [src/auth/strategy/jwt.strategy.ts:10](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/strategy/jwt.strategy.ts#L10) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 65 | `NEST-PASSPORT-001` | [src/auth/strategy/local.strategy.ts:9](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/strategy/local.strategy.ts#L9) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 66 | `NEST-PIPE-002` | [src/main.ts:11](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/main.ts#L11) | Unresolved callable member transform |
| 67 | `NEST-PRV-001` | [src/auth/auth.module.ts:28](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L28) | Unresolved registration token |
| 68 | `NEST-PRV-001` | [src/auth/auth.module.ts:28](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/auth.module.ts#L28) | Unresolved registration token |
| 69 | `NEST-REFLECTOR-002` | [src/auth/guard/roles.guard.ts:14](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/auth/guard/roles.guard.ts#L14) | Unresolved argument of @nestjs/core#Reflector |
| 70 | `NEST-RESP-001` | [src/app.controller.ts:8](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/app.controller.ts#L8) | Unresolved application route settings |
| 71 | `NEST-RESP-001` | [src/post/post.controller.ts:35](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/post/post.controller.ts#L35) | Unresolved application route settings |
| 72 | `NEST-RESP-001` | [src/post/post.controller.ts:44](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/post/post.controller.ts#L44) | Unresolved application route settings |
| 73 | `NEST-RESP-001` | [src/post/post.controller.ts:113](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/post/post.controller.ts#L113) | Unresolved application route settings |
| 74 | `NEST-RESP-001` | [src/user/register.controller.ts:12](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/user/register.controller.ts#L12) | Unresolved application route settings |
| 75 | `NEST-RESP-001` | [src/user/user.controller.ts:12](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/user/user.controller.ts#L12) | Unresolved application route settings |
| 76 | `NEST-RESP-002` | [src/app.controller.ts:8](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/app.controller.ts#L8) | Unresolved application route settings |
| 77 | `NEST-RESP-002` | [src/post/post.controller.ts:35](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/post/post.controller.ts#L35) | Unresolved application route settings |
| 78 | `NEST-RESP-002` | [src/post/post.controller.ts:44](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/post/post.controller.ts#L44) | Unresolved application route settings |
| 79 | `NEST-RESP-002` | [src/post/post.controller.ts:113](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/post/post.controller.ts#L113) | Unresolved application route settings |
| 80 | `NEST-RESP-002` | [src/user/register.controller.ts:12](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/user/register.controller.ts#L12) | Unresolved application route settings |
| 81 | `NEST-RESP-002` | [src/user/user.controller.ts:12](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/user/user.controller.ts#L12) | Unresolved application route settings |
| 82 | `NEST-ROUTE-001` | [src/app.controller.ts:8](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/app.controller.ts#L8) | Unresolved application route settings |
| 83 | `NEST-ROUTE-001` | [src/post/post.controller.ts:35](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/post/post.controller.ts#L35) | Unresolved application route settings |
| 84 | `NEST-ROUTE-001` | [src/post/post.controller.ts:44](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/post/post.controller.ts#L44) | Unresolved application route settings |
| 85 | `NEST-ROUTE-001` | [src/post/post.controller.ts:113](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/post/post.controller.ts#L113) | Unresolved application route settings |
| 86 | `NEST-ROUTE-001` | [src/user/register.controller.ts:12](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/user/register.controller.ts#L12) | Unresolved application route settings |
| 87 | `NEST-ROUTE-001` | [src/user/user.controller.ts:12](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/user/user.controller.ts#L12) | Unresolved application route settings |
| 88 | `NEST-ROUTE-002` | [src/app.controller.ts:8](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/app.controller.ts#L8) | Unresolved application route settings |
| 89 | `NEST-ROUTE-002` | [src/post/post.controller.ts:35](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/post/post.controller.ts#L35) | Unresolved application route settings |
| 90 | `NEST-ROUTE-002` | [src/post/post.controller.ts:44](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/post/post.controller.ts#L44) | Unresolved application route settings |
| 91 | `NEST-ROUTE-002` | [src/post/post.controller.ts:113](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/post/post.controller.ts#L113) | Unresolved application route settings |
| 92 | `NEST-ROUTE-002` | [src/user/register.controller.ts:12](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/user/register.controller.ts#L12) | Unresolved application route settings |
| 93 | `NEST-ROUTE-002` | [src/user/user.controller.ts:12](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/user/user.controller.ts#L12) | Unresolved application route settings |
| 94 | `NEST-TEST-001` | [src/user/profile.controller.spec.ts:12](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/user/profile.controller.spec.ts#L12) | Unresolved lookup lifetime |
| 95 | `NEST-TEST-001` | [src/user/profile.controller.spec.ts:12](https://github.com/codemonkey0612/nestjs-rest/blob/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7/src/user/profile.controller.spec.ts#L12) | Unresolved lookup lifetime |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.0.1 | 0 | 133 | 89 | 0 |
| `rxjs` | 7.8.2 | 6 | 30 | 0 | 0 |
| `@nestjs/testing` | 12.0.1 | 0 | 24 | 2 | 0 |
| `@nestjs/config` | 12.0.0 | 0 | 14 | 1 | 0 |
| `@nestjs/jwt` | 12.0.1 | 0 | 2 | 1 | 1 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 2 | 0 |
| `@nestjs/cli` | 12.0.0 | 0 | 1 | 0 | 0 |
| `mongoose` | 9.10.0 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `supertest` | 7.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **6** | **204** | **95** | **1** |

<details>
<summary>Results by rule (42 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 2 | 3 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 2 | 3 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-002`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/create-config-factory.util.ts#L10-L18) | 0 | 8 | 1 | 0 |
| [`NEST-CONFIG-003`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45) | 0 | 3 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 6 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 3 | 2 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 15 | 7 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 19 | 3 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 2 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 2 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 2 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 6 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 9 | 7 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 9 | 7 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 9 | 7 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 9 | 7 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 9 | 7 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 12 | 2 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 6 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 9 | 0 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 2 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 5 | 2 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 1 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 6 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 6 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 6 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 6 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 24 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 2 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 30 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 6 | 0 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `mongoose`, `passport`, `supertest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@eslint/eslintrc`, `@eslint/js`, `@golevelup/ts-jest`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@sendgrid/mail`, `@types/bcrypt`, `@types/express`, `@types/jest`, `@types/node`, `@types/passport-jwt`, `@types/passport-local`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `bcrypt`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `eslint-plugin-import`, `globals`, `husky`, `jest`, `jest-mock-extended`, `passport-jwt`, `passport-local`, `prettier`, `reflect-metadata`, `rimraf`, `ts-jest`, `ts-loader`, `ts-mockito`, `ts-node`, `tsconfig-paths`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/codemonkey0612/nestjs-rest.git
cd nestjs-rest
git checkout 2f6adb18f1acd50c4aa05215b3ccfb328ff553b7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# busheezy/sharex-api

The scan reported no problems. 70 of the 290 checks stayed open.

| | |
|---|---|
| Project | [busheezy/sharex-api](https://github.com/busheezy/sharex-api) |
| Commit | [`30d2b43`](https://github.com/busheezy/sharex-api/tree/30d2b438278696b2b5e1b635e4156bb09b10a114) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 56 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 290 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 219 | The code follows the rule |
| Open | 70 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **290** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [busheezy__sharex-api.csv](busheezy__sharex-api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 29 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 19 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 18 | Another function builds it. |
| The call cannot be followed | 4 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **70** | |

<details>
<summary>All 70 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CONFIG-004` | [src/app.module.ts:17](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/app.module.ts#L17) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 2 | `NEST-CONFIG-005` | [src/app.module.ts:17](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/app.module.ts#L17) | Unresolved condition argument of @nestjs/config#ConfigModule.forRoot |
| 3 | `NEST-DI-002` | [src/main.ts:24](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/main.ts#L24) | Unresolved lookup lifetime |
| 4 | `NEST-DI-003` | [src/main.ts:24](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/main.ts#L24) | Unresolved lookup lifetime |
| 5 | `NEST-DI-006` | [src/common/common.config.ts:7](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/common/common.config.ts#L7) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/files/files.service.ts:15](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/files/files.service.ts#L15) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/images/images.service.ts:15](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/images/images.service.ts#L15) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/links/links.service.ts:10](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/links/links.service.ts#L10) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/pastes/pastes.service.ts:11](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/pastes/pastes.service.ts#L11) | Unsupported or implicit key |
| 10 | `NEST-INT-001` | [src/files/files.controller.ts:119](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/files/files.controller.ts#L119) | Unresolved callable member intercept |
| 11 | `NEST-INT-001` | [src/images/images.controller.ts:54](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/images/images.controller.ts#L54) | Unresolved callable member intercept |
| 12 | `NEST-INT-001` | [src/pastes/pastes.controller.ts:37](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/pastes/pastes.controller.ts#L37) | Unresolved callable member intercept |
| 13 | `NEST-MOD-001` | [src/app.module.ts:17](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/app.module.ts#L17) | Unresolved import marker |
| 14 | `NEST-MOD-001` | [src/app.module.ts:20](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/app.module.ts#L20) | Unresolved import marker |
| 15 | `NEST-MOD-001` | [src/common/common.module.ts:7](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/common/common.module.ts#L7) | Unresolved import marker |
| 16 | `NEST-MOD-001` | [src/files/files.module.ts:11](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/files/files.module.ts#L11) | Unresolved import marker |
| 17 | `NEST-MOD-001` | [src/files/files.module.ts:13](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/files/files.module.ts#L13) | Unresolved import marker |
| 18 | `NEST-MOD-001` | [src/images/images.module.ts:12](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/images/images.module.ts#L12) | Unresolved import marker |
| 19 | `NEST-MOD-001` | [src/images/images.module.ts:13](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/images/images.module.ts#L13) | Unresolved import marker |
| 20 | `NEST-MOD-001` | [src/links/links.module.ts:9](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/links/links.module.ts#L9) | Unresolved import marker |
| 21 | `NEST-MOD-001` | [src/pastes/pastes.module.ts:9](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/pastes/pastes.module.ts#L9) | Unresolved import marker |
| 22 | `NEST-MOD-002` | [src/app.module.ts:17](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/app.module.ts#L17) | Unresolved import marker |
| 23 | `NEST-MOD-002` | [src/app.module.ts:20](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/app.module.ts#L20) | Unresolved import marker |
| 24 | `NEST-MOD-002` | [src/common/common.module.ts:7](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/common/common.module.ts#L7) | Unresolved import marker |
| 25 | `NEST-MOD-002` | [src/files/files.module.ts:11](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/files/files.module.ts#L11) | Unresolved import marker |
| 26 | `NEST-MOD-002` | [src/files/files.module.ts:13](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/files/files.module.ts#L13) | Unresolved import marker |
| 27 | `NEST-MOD-002` | [src/images/images.module.ts:12](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/images/images.module.ts#L12) | Unresolved import marker |
| 28 | `NEST-MOD-002` | [src/images/images.module.ts:13](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/images/images.module.ts#L13) | Unresolved import marker |
| 29 | `NEST-MOD-002` | [src/links/links.module.ts:9](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/links/links.module.ts#L9) | Unresolved import marker |
| 30 | `NEST-MOD-002` | [src/pastes/pastes.module.ts:9](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/pastes/pastes.module.ts#L9) | Unresolved import marker |
| 31 | `NEST-MOD-003` | [src/app.module.ts:17](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/app.module.ts#L17) | Unresolved import marker |
| 32 | `NEST-MOD-003` | [src/app.module.ts:20](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/app.module.ts#L20) | Unresolved import marker |
| 33 | `NEST-MOD-003` | [src/common/common.module.ts:7](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/common/common.module.ts#L7) | Unresolved import marker |
| 34 | `NEST-MOD-003` | [src/files/files.module.ts:11](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/files/files.module.ts#L11) | Unresolved import marker |
| 35 | `NEST-MOD-003` | [src/files/files.module.ts:13](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/files/files.module.ts#L13) | Unresolved import marker |
| 36 | `NEST-MOD-003` | [src/images/images.module.ts:12](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/images/images.module.ts#L12) | Unresolved import marker |
| 37 | `NEST-MOD-003` | [src/images/images.module.ts:13](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/images/images.module.ts#L13) | Unresolved import marker |
| 38 | `NEST-MOD-003` | [src/links/links.module.ts:9](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/links/links.module.ts#L9) | Unresolved import marker |
| 39 | `NEST-MOD-003` | [src/pastes/pastes.module.ts:9](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/pastes/pastes.module.ts#L9) | Unresolved import marker |
| 40 | `NEST-MOD-004` | [src/app.module.ts:17](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/app.module.ts#L17) | Unresolved collection entry |
| 41 | `NEST-MOD-004` | [src/app.module.ts:20](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/app.module.ts#L20) | Unresolved collection entry |
| 42 | `NEST-MOD-004` | [src/common/common.module.ts:7](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/common/common.module.ts#L7) | Unresolved collection entry |
| 43 | `NEST-MOD-004` | [src/files/files.module.ts:11](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/files/files.module.ts#L11) | Unresolved collection entry |
| 44 | `NEST-MOD-004` | [src/files/files.module.ts:13](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/files/files.module.ts#L13) | Unresolved collection entry |
| 45 | `NEST-MOD-004` | [src/images/images.module.ts:12](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/images/images.module.ts#L12) | Unresolved collection entry |
| 46 | `NEST-MOD-004` | [src/images/images.module.ts:13](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/images/images.module.ts#L13) | Unresolved collection entry |
| 47 | `NEST-MOD-004` | [src/links/links.module.ts:9](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/links/links.module.ts#L9) | Unresolved collection entry |
| 48 | `NEST-MOD-004` | [src/pastes/pastes.module.ts:9](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/pastes/pastes.module.ts#L9) | Unresolved collection entry |
| 49 | `NEST-MOD-005` | [src/app.module.ts:17](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/app.module.ts#L17) | Unresolved collection entry |
| 50 | `NEST-MOD-005` | [src/app.module.ts:20](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/app.module.ts#L20) | Unresolved collection entry |
| 51 | `NEST-MOD-005` | [src/common/common.module.ts:7](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/common/common.module.ts#L7) | Unresolved collection entry |
| 52 | `NEST-MOD-005` | [src/files/files.module.ts:11](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/files/files.module.ts#L11) | Unresolved collection entry |
| 53 | `NEST-MOD-005` | [src/files/files.module.ts:13](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/files/files.module.ts#L13) | Unresolved collection entry |
| 54 | `NEST-MOD-005` | [src/images/images.module.ts:12](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/images/images.module.ts#L12) | Unresolved collection entry |
| 55 | `NEST-MOD-005` | [src/images/images.module.ts:13](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/images/images.module.ts#L13) | Unresolved collection entry |
| 56 | `NEST-MOD-005` | [src/links/links.module.ts:9](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/links/links.module.ts#L9) | Unresolved collection entry |
| 57 | `NEST-MOD-005` | [src/pastes/pastes.module.ts:9](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/pastes/pastes.module.ts#L9) | Unresolved collection entry |
| 58 | `NEST-PIPE-002` | [src/main.ts:15](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/main.ts#L15) | Unresolved callable member transform |
| 59 | `TYPEORM-007` | [src/files/files.service.ts:21](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/files/files.service.ts#L21) | Cannot verify typeorm#Repository where |
| 60 | `TYPEORM-007` | [src/files/files.service.ts:51](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/files/files.service.ts#L51) | Cannot verify typeorm#Repository where |
| 61 | `TYPEORM-007` | [src/images/images.service.ts:32](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/images/images.service.ts#L32) | Cannot verify typeorm#Repository where |
| 62 | `TYPEORM-007` | [src/images/images.service.ts:68](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/images/images.service.ts#L68) | Cannot verify typeorm#Repository where |
| 63 | `TYPEORM-007` | [src/links/links.service.ts:16](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/links/links.service.ts#L16) | Cannot verify typeorm#Repository where |
| 64 | `TYPEORM-007` | [src/links/links.service.ts:44](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/links/links.service.ts#L44) | Cannot verify typeorm#Repository where |
| 65 | `TYPEORM-007` | [src/pastes/pastes.service.ts:17](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/pastes/pastes.service.ts#L17) | Cannot verify typeorm#Repository where |
| 66 | `TYPEORM-007` | [src/pastes/pastes.service.ts:49](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/pastes/pastes.service.ts#L49) | Cannot verify typeorm#Repository where |
| 67 | `TYPEORM-009` | [src/files/files.service.ts:65](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/files/files.service.ts#L65) | Unresolved argument of typeorm#Repository |
| 68 | `TYPEORM-009` | [src/images/images.service.ts:82](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/images/images.service.ts#L82) | Unresolved argument of typeorm#Repository |
| 69 | `TYPEORM-009` | [src/links/links.service.ts:58](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/links/links.service.ts#L58) | Unresolved argument of typeorm#Repository |
| 70 | `TYPEORM-009` | [src/pastes/pastes.service.ts:63](https://github.com/busheezy/sharex-api/blob/30d2b438278696b2b5e1b635e4156bb09b10a114/src/pastes/pastes.service.ts#L63) | Unresolved argument of typeorm#Repository |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.0.1 | 0 | 83 | 56 | 0 |
| `supertest` | 7.2.2 | 0 | 91 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.1 | 0 | 22 | 0 | 0 |
| `@nestjs/testing` | 12.0.1 | 0 | 18 | 0 | 0 |
| `typeorm` | 1.1.1 | 0 | 1 | 12 | 0 |
| `@nestjs/config` | 12.0.0 | 0 | 1 | 2 | 0 |
| `@nestjs/swagger` | 12.0.1 | 0 | 1 | 0 | 1 |
| `@nestjs/cli` | 12.0.0 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **219** | **70** | **1** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 1 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 1 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 4 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 8 | 5 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 13 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 3 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 8 | 9 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 8 | 9 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 8 | 9 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 8 | 9 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 8 | 9 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 6 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 4 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 2 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 2 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 16 | 0 | 0 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 12 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 4 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 4 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 5 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 17 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 39 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 17 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 17 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 8 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 4 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@golevelup/ts-jest`, `@jest/types`, `@nestjs/common`, `@nestjs/platform-express`, `@types/express`, `@types/fs-extra`, `@types/jest`, `@types/multer`, `@types/node`, `@types/supertest`, `class-transformer`, `class-validator`, `fs-extra`, `jest`, `nanoid`, `nanoid-dictionary`, `oxfmt`, `oxlint`, `reflect-metadata`, `sharp`, `source-map-support`, `ts-jest`, `ts-node`, `tsconfig-paths`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/busheezy/sharex-api.git
cd sharex-api
git checkout 30d2b438278696b2b5e1b635e4156bb09b10a114
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

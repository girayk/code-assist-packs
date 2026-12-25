# Sherifsalam/E-commerce-App

The scan reported no problems. 69 of the 157 checks stayed open.

| | |
|---|---|
| Project | [Sherifsalam/E-commerce-App](https://github.com/Sherifsalam/E-commerce-App) |
| Commit | [`2bdfa94`](https://github.com/Sherifsalam/E-commerce-App/tree/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 36 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 157 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 88 | The code follows the rule |
| Open | 69 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **157** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Sherifsalam__E-commerce-App.csv](Sherifsalam__E-commerce-App.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 25 | It is added in a way that the source does not show completely. |
| A configuration value cannot be read | 24 | For example, a function builds the configuration. |
| An export or result cannot be read | 11 | Another function builds it. |
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **69** | |

<details>
<summary>All 69 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-002` | [src/main.ts:14](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/main.ts#L14) | Unresolved lookup lifetime |
| 2 | `NEST-DI-003` | [src/main.ts:14](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/main.ts#L14) | Unresolved lookup lifetime |
| 3 | `NEST-DI-006` | [src/common/security/encryption.service.ts:10](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/common/security/encryption.service.ts#L10) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/message/message.controller.ts:9](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/message/message.controller.ts#L9) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/user/user.controller.ts:27](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.controller.ts#L27) | Unresolved registration path declaration:src/user/user.service.ts#UserService |
| 6 | `NEST-DI-006` | [src/user/user.controller.ts:28](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.controller.ts#L28) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/user/user.service.ts:24](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.service.ts#L24) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/user/user.service.ts:25](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.service.ts#L25) | unavailable value CACHE_MANAGER at src/user/user.service.ts:25 |
| 9 | `NEST-DI-006` | [src/user/user.service.ts:26](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.service.ts#L26) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/user/user.service.ts:27](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.service.ts#L27) | Unresolved registration path declaration:src/common/security/hash.service.ts#HashService |
| 11 | `NEST-DI-006` | [src/user/user.service.ts:28](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.service.ts#L28) | Unsupported or implicit key |
| 12 | `NEST-DI-009` | [src/user/user.service.ts:25](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.service.ts#L25) | unavailable value CACHE_MANAGER at src/user/user.service.ts:25 |
| 13 | `NEST-GLOBAL-001` | [src/user/user.module.ts:11](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.module.ts#L11) | Unresolved shared token |
| 14 | `NEST-GLOBAL-002` | [src/user/user.module.ts:11](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.module.ts#L11) | Unresolved shared token |
| 15 | `NEST-GLOBAL-003` | [src/user/user.module.ts:11](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.module.ts#L11) | Unresolved shared token |
| 16 | `NEST-MOD-001` | [src/app.module.ts:24](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.module.ts#L24) | Unresolved import marker |
| 17 | `NEST-MOD-001` | [src/app.module.ts:31](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.module.ts#L31) | Unresolved import marker |
| 18 | `NEST-MOD-001` | [src/app.module.ts:41](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.module.ts#L41) | Unresolved import marker |
| 19 | `NEST-MOD-001` | [src/app.module.ts:62](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.module.ts#L62) | Unresolved import marker |
| 20 | `NEST-MOD-001` | [src/user/user.module.ts:9](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.module.ts#L9) | Unresolved import marker |
| 21 | `NEST-MOD-002` | [src/app.module.ts:24](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.module.ts#L24) | Unresolved import marker |
| 22 | `NEST-MOD-002` | [src/app.module.ts:31](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.module.ts#L31) | Unresolved import marker |
| 23 | `NEST-MOD-002` | [src/app.module.ts:41](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.module.ts#L41) | Unresolved import marker |
| 24 | `NEST-MOD-002` | [src/app.module.ts:62](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.module.ts#L62) | Unresolved import marker |
| 25 | `NEST-MOD-002` | [src/user/user.module.ts:9](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.module.ts#L9) | Unresolved import marker |
| 26 | `NEST-MOD-003` | [src/app.module.ts:24](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.module.ts#L24) | Unresolved import marker |
| 27 | `NEST-MOD-003` | [src/app.module.ts:31](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.module.ts#L31) | Unresolved import marker |
| 28 | `NEST-MOD-003` | [src/app.module.ts:41](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.module.ts#L41) | Unresolved import marker |
| 29 | `NEST-MOD-003` | [src/app.module.ts:62](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.module.ts#L62) | Unresolved import marker |
| 30 | `NEST-MOD-003` | [src/user/user.module.ts:9](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.module.ts#L9) | Unresolved import marker |
| 31 | `NEST-MOD-004` | [src/app.module.ts:24](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.module.ts#L24) | Unresolved collection entry |
| 32 | `NEST-MOD-004` | [src/app.module.ts:31](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.module.ts#L31) | Unresolved collection entry |
| 33 | `NEST-MOD-004` | [src/app.module.ts:41](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.module.ts#L41) | Unresolved collection entry |
| 34 | `NEST-MOD-004` | [src/app.module.ts:62](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.module.ts#L62) | Unresolved collection entry |
| 35 | `NEST-MOD-004` | [src/user/user.module.ts:9](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.module.ts#L9) | Unresolved collection entry |
| 36 | `NEST-MOD-005` | [src/app.module.ts:24](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.module.ts#L24) | Unresolved collection entry |
| 37 | `NEST-MOD-005` | [src/app.module.ts:31](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.module.ts#L31) | Unresolved collection entry |
| 38 | `NEST-MOD-005` | [src/app.module.ts:41](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.module.ts#L41) | Unresolved collection entry |
| 39 | `NEST-MOD-005` | [src/app.module.ts:62](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.module.ts#L62) | Unresolved collection entry |
| 40 | `NEST-MOD-005` | [src/user/user.module.ts:9](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.module.ts#L9) | Unresolved collection entry |
| 41 | `NEST-MOD-006` | [src/user/user.module.ts:11](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.module.ts#L11) | Unresolved collection entry |
| 42 | `NEST-PIPE-002` | [src/main.ts:13](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/main.ts#L13) | Unproven argument context |
| 43 | `NEST-PRV-001` | [src/user/user.module.ts:11](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.module.ts#L11) | Unresolved registration token |
| 44 | `NEST-RESP-001` | [src/app.controller.ts:9](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.controller.ts#L9) | Unresolved application route settings |
| 45 | `NEST-RESP-001` | [src/chat/app.controller.ts:7](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/chat/app.controller.ts#L7) | Unresolved application route settings |
| 46 | `NEST-RESP-001` | [src/message/message.controller.ts:11](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/message/message.controller.ts#L11) | Unresolved application route settings |
| 47 | `NEST-RESP-001` | [src/user/user.controller.ts:42](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.controller.ts#L42) | Unresolved application route settings |
| 48 | `NEST-RESP-001` | [src/user/user.controller.ts:52](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.controller.ts#L52) | Unresolved application route settings |
| 49 | `NEST-RESP-001` | [src/user/user.controller.ts:62](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.controller.ts#L62) | Unresolved application route settings |
| 50 | `NEST-RESP-002` | [src/app.controller.ts:9](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.controller.ts#L9) | Unresolved application route settings |
| 51 | `NEST-RESP-002` | [src/chat/app.controller.ts:7](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/chat/app.controller.ts#L7) | Unresolved application route settings |
| 52 | `NEST-RESP-002` | [src/message/message.controller.ts:11](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/message/message.controller.ts#L11) | Unresolved application route settings |
| 53 | `NEST-RESP-002` | [src/user/user.controller.ts:42](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.controller.ts#L42) | Unresolved application route settings |
| 54 | `NEST-RESP-002` | [src/user/user.controller.ts:52](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.controller.ts#L52) | Unresolved application route settings |
| 55 | `NEST-RESP-002` | [src/user/user.controller.ts:62](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.controller.ts#L62) | Unresolved application route settings |
| 56 | `NEST-ROUTE-001` | [src/app.controller.ts:9](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.controller.ts#L9) | Unresolved application route settings |
| 57 | `NEST-ROUTE-001` | [src/chat/app.controller.ts:7](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/chat/app.controller.ts#L7) | Unresolved application route settings |
| 58 | `NEST-ROUTE-001` | [src/message/message.controller.ts:11](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/message/message.controller.ts#L11) | Unresolved application route settings |
| 59 | `NEST-ROUTE-001` | [src/user/user.controller.ts:42](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.controller.ts#L42) | Unresolved application route settings |
| 60 | `NEST-ROUTE-001` | [src/user/user.controller.ts:52](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.controller.ts#L52) | Unresolved application route settings |
| 61 | `NEST-ROUTE-001` | [src/user/user.controller.ts:62](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.controller.ts#L62) | Unresolved application route settings |
| 62 | `NEST-ROUTE-002` | [src/app.controller.ts:9](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.controller.ts#L9) | Unresolved application route settings |
| 63 | `NEST-ROUTE-002` | [src/chat/app.controller.ts:7](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/chat/app.controller.ts#L7) | Unresolved application route settings |
| 64 | `NEST-ROUTE-002` | [src/message/message.controller.ts:11](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/message/message.controller.ts#L11) | Unresolved application route settings |
| 65 | `NEST-ROUTE-002` | [src/user/user.controller.ts:42](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.controller.ts#L42) | Unresolved application route settings |
| 66 | `NEST-ROUTE-002` | [src/user/user.controller.ts:52](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.controller.ts#L52) | Unresolved application route settings |
| 67 | `NEST-ROUTE-002` | [src/user/user.controller.ts:62](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/user/user.controller.ts#L62) | Unresolved application route settings |
| 68 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 69 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/Sherifsalam/E-commerce-App/blob/2bdfa94b4d83dfd6a5730b829d9a800e07d210b1/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.4.2 | 0 | 67 | 67 | 0 |
| `zod` | 4.6.7 | 0 | 8 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 7 | 0 | 0 |
| `@nestjs/testing` | 12.4.2 | 0 | 2 | 2 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/cli` | 12.0.12 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.7 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **88** | **69** | **0** |

<details>
<summary>Results by rule (36 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 5 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 4 | 9 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 12 | 1 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 6 | 5 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 6 | 5 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 6 | 5 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 6 | 5 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 6 | 5 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 7 | 1 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 2 | 0 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 1 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 6 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 6 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 6 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 6 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEST-VALIDATE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/standard-schema-validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 7 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/cache-manager`, `@nestjs/jwt`, `@nestjs/mongoose`, `mongoose`, `nodemailer`, so their rules did not run.
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@keyv/redis`, `@nestjs/common`, `@nestjs/mau`, `@nestjs/observe`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/bcrypt`, `@types/express`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `bcrypt`, `cache-manager`, `cacheable`, `class-transformer`, `class-validator`, `crypto-js`, `joi`, `nanoid`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `source-map-support`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Sherifsalam/E-commerce-App.git
cd E-commerce-App
git checkout 2bdfa94b4d83dfd6a5730b829d9a800e07d210b1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

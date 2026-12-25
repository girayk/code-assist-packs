# GuilhermeMth/admin-so

The scan reported no problems. 52 of the 118 checks stayed open.

| | |
|---|---|
| Project | [GuilhermeMth/admin-so](https://github.com/GuilhermeMth/admin-so) |
| Commit | [`863d801`](https://github.com/GuilhermeMth/admin-so/tree/863d80147350fb6c85e90c92e7d5e00917efe68d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 35 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 118 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 60 | The code follows the rule |
| Open | 52 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **118** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [GuilhermeMth__admin-so.csv](GuilhermeMth__admin-so.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A configuration value cannot be read | 24 | For example, a function builds the configuration. |
| A module or registration cannot be read | 16 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 8 | Another function builds it. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **52** | |

<details>
<summary>All 52 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [back/src/health/health.controller.ts:7](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/health/health.controller.ts#L7) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [back/src/health/health.controller.ts:8](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/health/health.controller.ts#L8) | Unsupported or implicit key |
| 3 | `NEST-DI-006` | [back/src/todo/todo.service.ts:10](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.service.ts#L10) | Unsupported or implicit key |
| 4 | `NEST-MOD-001` | [back/src/app.module.ts:13](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/app.module.ts#L13) | Unresolved import marker |
| 5 | `NEST-MOD-001` | [back/src/app.module.ts:16](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/app.module.ts#L16) | Unresolved import marker |
| 6 | `NEST-MOD-001` | [back/src/health/health.module.ts:6](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/health/health.module.ts#L6) | Unresolved import marker |
| 7 | `NEST-MOD-001` | [back/src/todo/todo.module.ts:8](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.module.ts#L8) | Unresolved import marker |
| 8 | `NEST-MOD-002` | [back/src/app.module.ts:13](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/app.module.ts#L13) | Unresolved import marker |
| 9 | `NEST-MOD-002` | [back/src/app.module.ts:16](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/app.module.ts#L16) | Unresolved import marker |
| 10 | `NEST-MOD-002` | [back/src/health/health.module.ts:6](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/health/health.module.ts#L6) | Unresolved import marker |
| 11 | `NEST-MOD-002` | [back/src/todo/todo.module.ts:8](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.module.ts#L8) | Unresolved import marker |
| 12 | `NEST-MOD-003` | [back/src/app.module.ts:13](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/app.module.ts#L13) | Unresolved import marker |
| 13 | `NEST-MOD-003` | [back/src/app.module.ts:16](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/app.module.ts#L16) | Unresolved import marker |
| 14 | `NEST-MOD-003` | [back/src/health/health.module.ts:6](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/health/health.module.ts#L6) | Unresolved import marker |
| 15 | `NEST-MOD-003` | [back/src/todo/todo.module.ts:8](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.module.ts#L8) | Unresolved import marker |
| 16 | `NEST-MOD-004` | [back/src/app.module.ts:13](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/app.module.ts#L13) | Unresolved collection entry |
| 17 | `NEST-MOD-004` | [back/src/app.module.ts:16](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/app.module.ts#L16) | Unresolved collection entry |
| 18 | `NEST-MOD-004` | [back/src/health/health.module.ts:6](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/health/health.module.ts#L6) | Unresolved collection entry |
| 19 | `NEST-MOD-004` | [back/src/todo/todo.module.ts:8](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.module.ts#L8) | Unresolved collection entry |
| 20 | `NEST-MOD-005` | [back/src/app.module.ts:13](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/app.module.ts#L13) | Unresolved collection entry |
| 21 | `NEST-MOD-005` | [back/src/app.module.ts:16](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/app.module.ts#L16) | Unresolved collection entry |
| 22 | `NEST-MOD-005` | [back/src/health/health.module.ts:6](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/health/health.module.ts#L6) | Unresolved collection entry |
| 23 | `NEST-MOD-005` | [back/src/todo/todo.module.ts:8](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.module.ts#L8) | Unresolved collection entry |
| 24 | `NEST-PIPE-002` | [back/src/main.ts:8](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/main.ts#L8) | Unresolved callable member transform |
| 25 | `NEST-RESP-001` | [back/src/app.controller.ts:8](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/app.controller.ts#L8) | Unresolved application route settings |
| 26 | `NEST-RESP-001` | [back/src/todo/todo.controller.ts:19](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.controller.ts#L19) | Unresolved application route settings |
| 27 | `NEST-RESP-001` | [back/src/todo/todo.controller.ts:24](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.controller.ts#L24) | Unresolved application route settings |
| 28 | `NEST-RESP-001` | [back/src/todo/todo.controller.ts:29](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.controller.ts#L29) | Unresolved application route settings |
| 29 | `NEST-RESP-001` | [back/src/todo/todo.controller.ts:34](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.controller.ts#L34) | Unresolved application route settings |
| 30 | `NEST-RESP-001` | [back/src/todo/todo.controller.ts:42](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.controller.ts#L42) | Unresolved application route settings |
| 31 | `NEST-RESP-002` | [back/src/app.controller.ts:8](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/app.controller.ts#L8) | Unresolved application route settings |
| 32 | `NEST-RESP-002` | [back/src/todo/todo.controller.ts:19](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.controller.ts#L19) | Unresolved application route settings |
| 33 | `NEST-RESP-002` | [back/src/todo/todo.controller.ts:24](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.controller.ts#L24) | Unresolved application route settings |
| 34 | `NEST-RESP-002` | [back/src/todo/todo.controller.ts:29](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.controller.ts#L29) | Unresolved application route settings |
| 35 | `NEST-RESP-002` | [back/src/todo/todo.controller.ts:34](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.controller.ts#L34) | Unresolved application route settings |
| 36 | `NEST-RESP-002` | [back/src/todo/todo.controller.ts:42](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.controller.ts#L42) | Unresolved application route settings |
| 37 | `NEST-ROUTE-001` | [back/src/app.controller.ts:8](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/app.controller.ts#L8) | Unresolved application route settings |
| 38 | `NEST-ROUTE-001` | [back/src/todo/todo.controller.ts:19](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.controller.ts#L19) | Unresolved application route settings |
| 39 | `NEST-ROUTE-001` | [back/src/todo/todo.controller.ts:24](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.controller.ts#L24) | Unresolved application route settings |
| 40 | `NEST-ROUTE-001` | [back/src/todo/todo.controller.ts:29](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.controller.ts#L29) | Unresolved application route settings |
| 41 | `NEST-ROUTE-001` | [back/src/todo/todo.controller.ts:34](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.controller.ts#L34) | Unresolved application route settings |
| 42 | `NEST-ROUTE-001` | [back/src/todo/todo.controller.ts:42](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.controller.ts#L42) | Unresolved application route settings |
| 43 | `NEST-ROUTE-002` | [back/src/app.controller.ts:8](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/app.controller.ts#L8) | Unresolved application route settings |
| 44 | `NEST-ROUTE-002` | [back/src/todo/todo.controller.ts:19](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.controller.ts#L19) | Unresolved application route settings |
| 45 | `NEST-ROUTE-002` | [back/src/todo/todo.controller.ts:24](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.controller.ts#L24) | Unresolved application route settings |
| 46 | `NEST-ROUTE-002` | [back/src/todo/todo.controller.ts:29](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.controller.ts#L29) | Unresolved application route settings |
| 47 | `NEST-ROUTE-002` | [back/src/todo/todo.controller.ts:34](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.controller.ts#L34) | Unresolved application route settings |
| 48 | `NEST-ROUTE-002` | [back/src/todo/todo.controller.ts:42](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/todo/todo.controller.ts#L42) | Unresolved application route settings |
| 49 | `NEST-TEST-001` | [back/src/app.controller.spec.ts:14](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 50 | `NEST-TEST-001` | [back/src/app.controller.spec.ts:14](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 51 | `SUPERTEST-001` | [back/test/app.e2e-spec.ts:19](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/test/app.e2e-spec.ts#L19) | A condition decides whether supertest#default runs |
| 52 | `SUPERTEST-001` | [back/test/app.e2e-spec.ts:19](https://github.com/GuilhermeMth/admin-so/blob/863d80147350fb6c85e90c92e7d5e00917efe68d/back/test/app.e2e-spec.ts#L19) | A condition decides whether supertest#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 38 | 48 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 6 | 2 | 0 |
| `react` | 19.3.1 | 0 | 7 | 0 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 4 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 0 | 2 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `@nestjs/terminus` | 12.2.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `typeorm` | 1.1.3 | 0 | 0 | 0 | 0 |
| `vite` | 6.4.6, 8.4.0 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **60** | **52** | **6** |

<details>
<summary>Results by rule (38 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 4 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 3 | 3 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 6 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 3 | 4 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 3 | 4 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 3 | 4 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 3 | 4 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 3 | 4 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 3 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 4 | 0 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 6 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 6 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 6 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 6 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 6 | 0 | 0 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 0 | 2 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `vite` 6.4.6 (rules cover 8.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/terminus`, `pg`, `rxjs`, `typeorm`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `oxlint`, `oxlint-tsgolint`, `pg-mem`, `prettier`, `prom-client`, `reflect-metadata`, `source-map-support`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/GuilhermeMth/admin-so.git
cd admin-so
git checkout 863d80147350fb6c85e90c92e7d5e00917efe68d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

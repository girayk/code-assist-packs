# VicenteM325/Practica_10_BD1

The scan reported no problems. 62 of the 104 checks stayed open.

| | |
|---|---|
| Project | [VicenteM325/Practica_10_BD1](https://github.com/VicenteM325/Practica_10_BD1) |
| Commit | [`9c70a4f`](https://github.com/VicenteM325/Practica_10_BD1/tree/9c70a4faad57629e65d7d6843df18db0d7f55278) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 24 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 104 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 42 | The code follows the rule |
| Open | 62 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **104** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [VicenteM325__Practica_10_BD1.csv](VicenteM325__Practica_10_BD1.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A configuration value cannot be read | 40 | For example, a function builds the configuration. |
| A module or registration cannot be read | 11 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 6 | Another function builds it. |
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **62** | |

<details>
<summary>All 62 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [src/ordenes/ordenes.service.ts:12](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/ordenes/ordenes.service.ts#L12) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [src/ordenes/ordenes.service.ts:14](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/ordenes/ordenes.service.ts#L14) | Unsupported or implicit key |
| 3 | `NEST-DI-006` | [src/vehiculos/vehiculos.service.ts:12](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.service.ts#L12) | Unsupported or implicit key |
| 4 | `NEST-MOD-001` | [src/app.module.ts:16](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/app.module.ts#L16) | Unresolved import marker |
| 5 | `NEST-MOD-001` | [src/ordenes/ordenes.module.ts:8](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/ordenes/ordenes.module.ts#L8) | Unresolved import marker |
| 6 | `NEST-MOD-001` | [src/vehiculos/vehiculos.module.ts:8](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.module.ts#L8) | Unresolved import marker |
| 7 | `NEST-MOD-002` | [src/app.module.ts:16](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/app.module.ts#L16) | Unresolved import marker |
| 8 | `NEST-MOD-002` | [src/ordenes/ordenes.module.ts:8](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/ordenes/ordenes.module.ts#L8) | Unresolved import marker |
| 9 | `NEST-MOD-002` | [src/vehiculos/vehiculos.module.ts:8](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.module.ts#L8) | Unresolved import marker |
| 10 | `NEST-MOD-003` | [src/app.module.ts:16](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/app.module.ts#L16) | Unresolved import marker |
| 11 | `NEST-MOD-003` | [src/ordenes/ordenes.module.ts:8](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/ordenes/ordenes.module.ts#L8) | Unresolved import marker |
| 12 | `NEST-MOD-003` | [src/vehiculos/vehiculos.module.ts:8](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.module.ts#L8) | Unresolved import marker |
| 13 | `NEST-MOD-004` | [src/app.module.ts:16](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/app.module.ts#L16) | Unresolved collection entry |
| 14 | `NEST-MOD-004` | [src/ordenes/ordenes.module.ts:8](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/ordenes/ordenes.module.ts#L8) | Unresolved collection entry |
| 15 | `NEST-MOD-004` | [src/vehiculos/vehiculos.module.ts:8](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.module.ts#L8) | Unresolved collection entry |
| 16 | `NEST-MOD-005` | [src/app.module.ts:16](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/app.module.ts#L16) | Unresolved collection entry |
| 17 | `NEST-MOD-005` | [src/ordenes/ordenes.module.ts:8](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/ordenes/ordenes.module.ts#L8) | Unresolved collection entry |
| 18 | `NEST-MOD-005` | [src/vehiculos/vehiculos.module.ts:8](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.module.ts#L8) | Unresolved collection entry |
| 19 | `NEST-RESP-001` | [src/app.controller.ts:8](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/app.controller.ts#L8) | Unresolved application route settings |
| 20 | `NEST-RESP-001` | [src/ordenes/ordenes.controller.ts:18](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/ordenes/ordenes.controller.ts#L18) | Unresolved application route settings |
| 21 | `NEST-RESP-001` | [src/ordenes/ordenes.controller.ts:23](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/ordenes/ordenes.controller.ts#L23) | Unresolved application route settings |
| 22 | `NEST-RESP-001` | [src/ordenes/ordenes.controller.ts:28](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/ordenes/ordenes.controller.ts#L28) | Unresolved application route settings |
| 23 | `NEST-RESP-001` | [src/vehiculos/vehiculos.controller.ts:19](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L19) | Unresolved application route settings |
| 24 | `NEST-RESP-001` | [src/vehiculos/vehiculos.controller.ts:24](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L24) | Unresolved application route settings |
| 25 | `NEST-RESP-001` | [src/vehiculos/vehiculos.controller.ts:30](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L30) | Unresolved application route settings |
| 26 | `NEST-RESP-001` | [src/vehiculos/vehiculos.controller.ts:35](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L35) | Unresolved application route settings |
| 27 | `NEST-RESP-001` | [src/vehiculos/vehiculos.controller.ts:40](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L40) | Unresolved application route settings |
| 28 | `NEST-RESP-001` | [src/vehiculos/vehiculos.controller.ts:48](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L48) | Unresolved application route settings |
| 29 | `NEST-RESP-002` | [src/app.controller.ts:8](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/app.controller.ts#L8) | Unresolved application route settings |
| 30 | `NEST-RESP-002` | [src/ordenes/ordenes.controller.ts:18](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/ordenes/ordenes.controller.ts#L18) | Unresolved application route settings |
| 31 | `NEST-RESP-002` | [src/ordenes/ordenes.controller.ts:23](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/ordenes/ordenes.controller.ts#L23) | Unresolved application route settings |
| 32 | `NEST-RESP-002` | [src/ordenes/ordenes.controller.ts:28](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/ordenes/ordenes.controller.ts#L28) | Unresolved application route settings |
| 33 | `NEST-RESP-002` | [src/vehiculos/vehiculos.controller.ts:19](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L19) | Unresolved application route settings |
| 34 | `NEST-RESP-002` | [src/vehiculos/vehiculos.controller.ts:24](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L24) | Unresolved application route settings |
| 35 | `NEST-RESP-002` | [src/vehiculos/vehiculos.controller.ts:30](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L30) | Unresolved application route settings |
| 36 | `NEST-RESP-002` | [src/vehiculos/vehiculos.controller.ts:35](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L35) | Unresolved application route settings |
| 37 | `NEST-RESP-002` | [src/vehiculos/vehiculos.controller.ts:40](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L40) | Unresolved application route settings |
| 38 | `NEST-RESP-002` | [src/vehiculos/vehiculos.controller.ts:48](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L48) | Unresolved application route settings |
| 39 | `NEST-ROUTE-001` | [src/app.controller.ts:8](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/app.controller.ts#L8) | Unresolved application route settings |
| 40 | `NEST-ROUTE-001` | [src/ordenes/ordenes.controller.ts:18](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/ordenes/ordenes.controller.ts#L18) | Unresolved application route settings |
| 41 | `NEST-ROUTE-001` | [src/ordenes/ordenes.controller.ts:23](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/ordenes/ordenes.controller.ts#L23) | Unresolved application route settings |
| 42 | `NEST-ROUTE-001` | [src/ordenes/ordenes.controller.ts:28](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/ordenes/ordenes.controller.ts#L28) | Unresolved application route settings |
| 43 | `NEST-ROUTE-001` | [src/vehiculos/vehiculos.controller.ts:19](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L19) | Unresolved application route settings |
| 44 | `NEST-ROUTE-001` | [src/vehiculos/vehiculos.controller.ts:24](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L24) | Unresolved application route settings |
| 45 | `NEST-ROUTE-001` | [src/vehiculos/vehiculos.controller.ts:30](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L30) | Unresolved application route settings |
| 46 | `NEST-ROUTE-001` | [src/vehiculos/vehiculos.controller.ts:35](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L35) | Unresolved application route settings |
| 47 | `NEST-ROUTE-001` | [src/vehiculos/vehiculos.controller.ts:40](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L40) | Unresolved application route settings |
| 48 | `NEST-ROUTE-001` | [src/vehiculos/vehiculos.controller.ts:48](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L48) | Unresolved application route settings |
| 49 | `NEST-ROUTE-002` | [src/app.controller.ts:8](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/app.controller.ts#L8) | Unresolved application route settings |
| 50 | `NEST-ROUTE-002` | [src/ordenes/ordenes.controller.ts:18](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/ordenes/ordenes.controller.ts#L18) | Unresolved application route settings |
| 51 | `NEST-ROUTE-002` | [src/ordenes/ordenes.controller.ts:23](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/ordenes/ordenes.controller.ts#L23) | Unresolved application route settings |
| 52 | `NEST-ROUTE-002` | [src/ordenes/ordenes.controller.ts:28](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/ordenes/ordenes.controller.ts#L28) | Unresolved application route settings |
| 53 | `NEST-ROUTE-002` | [src/vehiculos/vehiculos.controller.ts:19](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L19) | Unresolved application route settings |
| 54 | `NEST-ROUTE-002` | [src/vehiculos/vehiculos.controller.ts:24](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L24) | Unresolved application route settings |
| 55 | `NEST-ROUTE-002` | [src/vehiculos/vehiculos.controller.ts:30](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L30) | Unresolved application route settings |
| 56 | `NEST-ROUTE-002` | [src/vehiculos/vehiculos.controller.ts:35](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L35) | Unresolved application route settings |
| 57 | `NEST-ROUTE-002` | [src/vehiculos/vehiculos.controller.ts:40](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L40) | Unresolved application route settings |
| 58 | `NEST-ROUTE-002` | [src/vehiculos/vehiculos.controller.ts:48](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.controller.ts#L48) | Unresolved application route settings |
| 59 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 60 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 61 | `TYPEORM-007` | [src/ordenes/ordenes.service.ts:29](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/ordenes/ordenes.service.ts#L29) | Cannot verify typeorm#Repository where |
| 62 | `TYPEORM-009` | [src/vehiculos/vehiculos.service.ts:58](https://github.com/VicenteM325/Practica_10_BD1/blob/9c70a4faad57629e65d7d6843df18db0d7f55278/src/vehiculos/vehiculos.service.ts#L58) | Unresolved argument of typeorm#Repository |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.1.3 | 0 | 28 | 58 | 0 |
| `supertest` | 7.3.1 | 0 | 7 | 0 | 0 |
| `@nestjs/testing` | 12.1.3 | 0 | 2 | 2 | 0 |
| `@nestjs/typeorm` | 12.0.2 | 0 | 4 | 0 | 0 |
| `typeorm` | 1.1.2 | 0 | 0 | 2 | 0 |
| `@nestjs/cli` | 12.0.8 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.4 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **42** | **62** | **0** |

<details>
<summary>Results by rule (25 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 3 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 3 | 3 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 6 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 2 | 3 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 2 | 3 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 2 | 3 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 2 | 3 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 2 | 3 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 3 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 3 | 0 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 10 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 10 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 10 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 10 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 2 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 1 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `pg`, `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `source-map-support`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/VicenteM325/Practica_10_BD1.git
cd Practica_10_BD1
git checkout 9c70a4faad57629e65d7d6843df18db0d7f55278
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# udistrital/clausulas_paragrafos_crud

The scan reported no problems. 63 of the 518 checks stayed open.

| | |
|---|---|
| Project | [udistrital/clausulas_paragrafos_crud](https://github.com/udistrital/clausulas_paragrafos_crud) |
| Commit | [`e6c1a9d`](https://github.com/udistrital/clausulas_paragrafos_crud/tree/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 71 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 518 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 454 | The code follows the rule |
| Open | 63 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **518** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [udistrital__clausulas_paragrafos_crud.csv](udistrital__clausulas_paragrafos_crud.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 33 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 16 | Another function builds it. |
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **63** | |

<details>
<summary>All 63 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [src/clausula/clausula.service.ts:12](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/clausula/clausula.service.ts#L12) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [src/contrato/contrato.service.ts:15](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/contrato/contrato.service.ts#L15) | Unsupported or implicit key |
| 3 | `NEST-DI-006` | [src/contrato/contrato.service.ts:17](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/contrato/contrato.service.ts#L17) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/orden\_clausula/orden\_clausula.service.ts:12](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/orden_clausula/orden_clausula.service.ts#L12) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/orden\_paragrafo/orden\_paragrafo.service.ts:12](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/orden_paragrafo/orden_paragrafo.service.ts#L12) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/paragrafo/paragrafo.service.ts:12](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/paragrafo/paragrafo.service.ts#L12) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/plantilla\_tipo\_contrato/plantilla\_tipo\_contrato.service.ts:12](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/plantilla_tipo_contrato/plantilla_tipo_contrato.service.ts#L12) | Unsupported or implicit key |
| 8 | `NEST-MOD-001` | [src/app.module.ts:16](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/app.module.ts#L16) | Unresolved import marker |
| 9 | `NEST-MOD-001` | [src/app.module.ts:19](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/app.module.ts#L19) | Unresolved import marker |
| 10 | `NEST-MOD-001` | [src/clausula/clausula.module.ts:10](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/clausula/clausula.module.ts#L10) | Unresolved import marker |
| 11 | `NEST-MOD-001` | [src/contrato/contrato.module.ts:21](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/contrato/contrato.module.ts#L21) | Unresolved import marker |
| 12 | `NEST-MOD-001` | [src/orden\_clausula/orden\_clausula.module.ts:13](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/orden_clausula/orden_clausula.module.ts#L13) | Unresolved import marker |
| 13 | `NEST-MOD-001` | [src/orden\_paragrafo/orden\_paragrafo.module.ts:13](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/orden_paragrafo/orden_paragrafo.module.ts#L13) | Unresolved import marker |
| 14 | `NEST-MOD-001` | [src/paragrafo/paragrafo.module.ts:10](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/paragrafo/paragrafo.module.ts#L10) | Unresolved import marker |
| 15 | `NEST-MOD-001` | [src/plantilla\_tipo\_contrato/plantilla\_tipo\_contrato.module.ts:26](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/plantilla_tipo_contrato/plantilla_tipo_contrato.module.ts#L26) | Unresolved import marker |
| 16 | `NEST-MOD-002` | [src/app.module.ts:16](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/app.module.ts#L16) | Unresolved import marker |
| 17 | `NEST-MOD-002` | [src/app.module.ts:19](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/app.module.ts#L19) | Unresolved import marker |
| 18 | `NEST-MOD-002` | [src/clausula/clausula.module.ts:10](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/clausula/clausula.module.ts#L10) | Unresolved import marker |
| 19 | `NEST-MOD-002` | [src/contrato/contrato.module.ts:21](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/contrato/contrato.module.ts#L21) | Unresolved import marker |
| 20 | `NEST-MOD-002` | [src/orden\_clausula/orden\_clausula.module.ts:13](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/orden_clausula/orden_clausula.module.ts#L13) | Unresolved import marker |
| 21 | `NEST-MOD-002` | [src/orden\_paragrafo/orden\_paragrafo.module.ts:13](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/orden_paragrafo/orden_paragrafo.module.ts#L13) | Unresolved import marker |
| 22 | `NEST-MOD-002` | [src/paragrafo/paragrafo.module.ts:10](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/paragrafo/paragrafo.module.ts#L10) | Unresolved import marker |
| 23 | `NEST-MOD-002` | [src/plantilla\_tipo\_contrato/plantilla\_tipo\_contrato.module.ts:26](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/plantilla_tipo_contrato/plantilla_tipo_contrato.module.ts#L26) | Unresolved import marker |
| 24 | `NEST-MOD-003` | [src/app.module.ts:16](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/app.module.ts#L16) | Unresolved import marker |
| 25 | `NEST-MOD-003` | [src/app.module.ts:19](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/app.module.ts#L19) | Unresolved import marker |
| 26 | `NEST-MOD-003` | [src/clausula/clausula.module.ts:10](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/clausula/clausula.module.ts#L10) | Unresolved import marker |
| 27 | `NEST-MOD-003` | [src/contrato/contrato.module.ts:21](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/contrato/contrato.module.ts#L21) | Unresolved import marker |
| 28 | `NEST-MOD-003` | [src/orden\_clausula/orden\_clausula.module.ts:13](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/orden_clausula/orden_clausula.module.ts#L13) | Unresolved import marker |
| 29 | `NEST-MOD-003` | [src/orden\_paragrafo/orden\_paragrafo.module.ts:13](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/orden_paragrafo/orden_paragrafo.module.ts#L13) | Unresolved import marker |
| 30 | `NEST-MOD-003` | [src/paragrafo/paragrafo.module.ts:10](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/paragrafo/paragrafo.module.ts#L10) | Unresolved import marker |
| 31 | `NEST-MOD-003` | [src/plantilla\_tipo\_contrato/plantilla\_tipo\_contrato.module.ts:26](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/plantilla_tipo_contrato/plantilla_tipo_contrato.module.ts#L26) | Unresolved import marker |
| 32 | `NEST-MOD-004` | [src/app.module.ts:16](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/app.module.ts#L16) | Unresolved collection entry |
| 33 | `NEST-MOD-004` | [src/app.module.ts:19](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/app.module.ts#L19) | Unresolved collection entry |
| 34 | `NEST-MOD-004` | [src/clausula/clausula.module.ts:10](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/clausula/clausula.module.ts#L10) | Unresolved collection entry |
| 35 | `NEST-MOD-004` | [src/contrato/contrato.module.ts:21](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/contrato/contrato.module.ts#L21) | Unresolved collection entry |
| 36 | `NEST-MOD-004` | [src/orden\_clausula/orden\_clausula.module.ts:13](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/orden_clausula/orden_clausula.module.ts#L13) | Unresolved collection entry |
| 37 | `NEST-MOD-004` | [src/orden\_paragrafo/orden\_paragrafo.module.ts:13](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/orden_paragrafo/orden_paragrafo.module.ts#L13) | Unresolved collection entry |
| 38 | `NEST-MOD-004` | [src/paragrafo/paragrafo.module.ts:10](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/paragrafo/paragrafo.module.ts#L10) | Unresolved collection entry |
| 39 | `NEST-MOD-004` | [src/plantilla\_tipo\_contrato/plantilla\_tipo\_contrato.module.ts:26](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/plantilla_tipo_contrato/plantilla_tipo_contrato.module.ts#L26) | Unresolved collection entry |
| 40 | `NEST-MOD-005` | [src/app.module.ts:16](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/app.module.ts#L16) | Unresolved collection entry |
| 41 | `NEST-MOD-005` | [src/app.module.ts:19](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/app.module.ts#L19) | Unresolved collection entry |
| 42 | `NEST-MOD-005` | [src/clausula/clausula.module.ts:10](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/clausula/clausula.module.ts#L10) | Unresolved collection entry |
| 43 | `NEST-MOD-005` | [src/contrato/contrato.module.ts:21](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/contrato/contrato.module.ts#L21) | Unresolved collection entry |
| 44 | `NEST-MOD-005` | [src/orden\_clausula/orden\_clausula.module.ts:13](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/orden_clausula/orden_clausula.module.ts#L13) | Unresolved collection entry |
| 45 | `NEST-MOD-005` | [src/orden\_paragrafo/orden\_paragrafo.module.ts:13](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/orden_paragrafo/orden_paragrafo.module.ts#L13) | Unresolved collection entry |
| 46 | `NEST-MOD-005` | [src/paragrafo/paragrafo.module.ts:10](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/paragrafo/paragrafo.module.ts#L10) | Unresolved collection entry |
| 47 | `NEST-MOD-005` | [src/plantilla\_tipo\_contrato/plantilla\_tipo\_contrato.module.ts:26](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/plantilla_tipo_contrato/plantilla_tipo_contrato.module.ts#L26) | Unresolved collection entry |
| 48 | `NEST-MONGOOSE-002` | [src/clausula/clausula.service.ts:12](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/clausula/clausula.service.ts#L12) | Unresolved token in InjectModel |
| 49 | `NEST-MONGOOSE-002` | [src/contrato/contrato.service.ts:15](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/contrato/contrato.service.ts#L15) | Unresolved token in InjectModel |
| 50 | `NEST-MONGOOSE-002` | [src/contrato/contrato.service.ts:17](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/contrato/contrato.service.ts#L17) | Unresolved token in InjectModel |
| 51 | `NEST-MONGOOSE-002` | [src/orden\_clausula/orden\_clausula.service.ts:12](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/orden_clausula/orden_clausula.service.ts#L12) | Unresolved token in InjectModel |
| 52 | `NEST-MONGOOSE-002` | [src/orden\_paragrafo/orden\_paragrafo.service.ts:12](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/orden_paragrafo/orden_paragrafo.service.ts#L12) | Unresolved token in InjectModel |
| 53 | `NEST-MONGOOSE-002` | [src/paragrafo/paragrafo.service.ts:12](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/paragrafo/paragrafo.service.ts#L12) | Unresolved token in InjectModel |
| 54 | `NEST-MONGOOSE-002` | [src/plantilla\_tipo\_contrato/plantilla\_tipo\_contrato.service.ts:12](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/plantilla_tipo_contrato/plantilla_tipo_contrato.service.ts#L12) | Unresolved token in InjectModel |
| 55 | `NEST-MONGOOSE-005` | [src/clausula/clausula.service.ts:12](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/clausula/clausula.service.ts#L12) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 56 | `NEST-MONGOOSE-005` | [src/contrato/contrato.service.ts:15](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/contrato/contrato.service.ts#L15) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 57 | `NEST-MONGOOSE-005` | [src/contrato/contrato.service.ts:17](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/contrato/contrato.service.ts#L17) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 58 | `NEST-MONGOOSE-005` | [src/orden\_clausula/orden\_clausula.service.ts:12](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/orden_clausula/orden_clausula.service.ts#L12) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 59 | `NEST-MONGOOSE-005` | [src/orden\_paragrafo/orden\_paragrafo.service.ts:12](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/orden_paragrafo/orden_paragrafo.service.ts#L12) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 60 | `NEST-MONGOOSE-005` | [src/paragrafo/paragrafo.service.ts:12](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/paragrafo/paragrafo.service.ts#L12) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 61 | `NEST-MONGOOSE-005` | [src/plantilla\_tipo\_contrato/plantilla\_tipo\_contrato.service.ts:12](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/plantilla_tipo_contrato/plantilla_tipo_contrato.service.ts#L12) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 62 | `NEST-TEST-001` | [src/app.controller.spec.ts:15](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/app.controller.spec.ts#L15) | Unresolved lookup lifetime |
| 63 | `NEST-TEST-001` | [src/app.controller.spec.ts:15](https://github.com/udistrital/clausulas_paragrafos_crud/blob/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb/src/app.controller.spec.ts#L15) | Unresolved lookup lifetime |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.1 | 0 | 296 | 0 | 0 |
| `@nestjs/core` | 12.3.2 | 0 | 120 | 47 | 0 |
| `@nestjs/mongoose` | 12.0.0 | 0 | 12 | 14 | 0 |
| `@nestjs/testing` | 12.3.2 | 0 | 20 | 2 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 12.1.0 | 0 | 1 | 0 | 1 |
| `@nestjs/cli` | 12.0.11 | 0 | 1 | 0 | 0 |
| `mongoose` | 9.11.4 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **454** | **63** | **1** |

<details>
<summary>Results by rule (31 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 7 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 12 | 7 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 19 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 12 | 8 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 12 | 8 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 12 | 8 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 12 | 8 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 12 | 8 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 7 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 6 | 0 | 0 |
| [`NEST-MONGOOSE-001`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L87) | 0 | 6 | 0 | 0 |
| [`NEST-MONGOOSE-002`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44) | 0 | 0 | 7 | 0 |
| [`NEST-MONGOOSE-004`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose-core.module.ts#L105-L111) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-005`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14) | 0 | 0 | 7 | 0 |
| [`NEST-MONGOOSE-006`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/factories/definitions.factory.ts#L18-L23) | 0 | 5 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 4 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 16 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 7 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 155 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 66 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 67 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/jest`, `@types/node`, `@types/supertest`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `jest`, `js-yaml`, `prettier`, `reflect-metadata`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/udistrital/clausulas_paragrafos_crud.git
cd clausulas_paragrafos_crud
git checkout e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

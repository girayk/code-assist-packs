# Santyxd353/SI2_Examen1

The scan reported no problems. 59 of the 1,125 checks stayed open.

| | |
|---|---|
| Project | [Santyxd353/SI2_Examen1](https://github.com/Santyxd353/SI2_Examen1) |
| Commit | [`9bac167`](https://github.com/Santyxd353/SI2_Examen1/tree/9bac1671c4dde630a5696fcf0f75c2e7788e96f1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 57 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,125 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 919 | The code follows the rule |
| Open | 59 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 147 | The rule does not concern this place or the installed version |
| **Total** | **1,125** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Santyxd353__SI2_Examen1.csv](Santyxd353__SI2_Examen1.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 41 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **59** | |

<details>
<summary>All 59 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [apps/api/src/auth.ts:82](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/apps/api/src/auth.ts#L82) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-002` | [apps/api/src/auth.ts:114](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/apps/api/src/auth.ts#L114) | Unresolved argument of jsonwebtoken#default.sign |
| 3 | `JWT-003` | [apps/api/src/auth.ts:96](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/apps/api/src/auth.ts#L96) | Unresolved argument of jsonwebtoken#default.verify |
| 4 | `JWT-003` | [apps/api/src/auth.ts:283](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/apps/api/src/auth.ts#L283) | Unresolved argument of jsonwebtoken#default.verify |
| 5 | `PG-001` | [scripts/ensure-databases.cjs:13](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/ensure-databases.cjs#L13) | A condition decides whether pg#Client runs |
| 6 | `PG-001` | [scripts/prepare-test.ts:13](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L13) | A condition decides whether pg#Client runs |
| 7 | `PG-001` | [scripts/prepare-test.ts:15](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L15) | A condition decides whether pg#Client runs |
| 8 | `PG-001` | [scripts/prepare-test.ts:19](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L19) | A condition decides whether pg#Client runs |
| 9 | `PG-001` | [scripts/prepare-test.ts:22](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L22) | A condition decides whether pg#Client runs |
| 10 | `PG-001` | [scripts/prepare-test.ts:26](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L26) | A condition decides whether pg#Client runs |
| 11 | `PG-001` | [scripts/prepare-test.ts:29](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L29) | A condition decides whether pg#Client runs |
| 12 | `PG-001` | [scripts/prepare-test.ts:33](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L33) | A condition decides whether pg#Client runs |
| 13 | `PG-004` | [scripts/ensure-databases.cjs:13](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/ensure-databases.cjs#L13) | A condition decides whether pg#Client runs |
| 14 | `PG-004` | [scripts/prepare-test.ts:13](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L13) | A condition decides whether pg#Client runs |
| 15 | `PG-004` | [scripts/prepare-test.ts:15](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L15) | A condition decides whether pg#Client runs |
| 16 | `PG-004` | [scripts/prepare-test.ts:19](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L19) | A condition decides whether pg#Client runs |
| 17 | `PG-004` | [scripts/prepare-test.ts:22](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L22) | A condition decides whether pg#Client runs |
| 18 | `PG-004` | [scripts/prepare-test.ts:26](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L26) | A condition decides whether pg#Client runs |
| 19 | `PG-004` | [scripts/prepare-test.ts:29](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L29) | A condition decides whether pg#Client runs |
| 20 | `PG-004` | [scripts/prepare-test.ts:33](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L33) | A condition decides whether pg#Client runs |
| 21 | `PG-004` | [scripts/prepare-test.ts:43](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L43) | Unresolved condition argument of pg#Client |
| 22 | `PG-006` | [scripts/ensure-databases.cjs:13](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/ensure-databases.cjs#L13) | A condition decides whether pg#Client runs |
| 23 | `PG-006` | [scripts/prepare-test.ts:13](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L13) | A condition decides whether pg#Client runs |
| 24 | `PG-006` | [scripts/prepare-test.ts:15](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L15) | A condition decides whether pg#Client runs |
| 25 | `PG-006` | [scripts/prepare-test.ts:19](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L19) | A condition decides whether pg#Client runs |
| 26 | `PG-006` | [scripts/prepare-test.ts:22](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L22) | A condition decides whether pg#Client runs |
| 27 | `PG-006` | [scripts/prepare-test.ts:26](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L26) | A condition decides whether pg#Client runs |
| 28 | `PG-006` | [scripts/prepare-test.ts:29](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L29) | A condition decides whether pg#Client runs |
| 29 | `PG-006` | [scripts/prepare-test.ts:33](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L33) | A condition decides whether pg#Client runs |
| 30 | `PG-006` | [scripts/prepare-test.ts:43](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L43) | Unresolved argument of pg#Client |
| 31 | `PG-008` | [scripts/ensure-databases.cjs:13](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/ensure-databases.cjs#L13) | A condition decides whether pg#Client runs |
| 32 | `PG-008` | [scripts/prepare-test.ts:13](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L13) | A condition decides whether pg#Client runs |
| 33 | `PG-008` | [scripts/prepare-test.ts:15](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L15) | A condition decides whether pg#Client runs |
| 34 | `PG-008` | [scripts/prepare-test.ts:19](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L19) | A condition decides whether pg#Client runs |
| 35 | `PG-008` | [scripts/prepare-test.ts:22](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L22) | A condition decides whether pg#Client runs |
| 36 | `PG-008` | [scripts/prepare-test.ts:26](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L26) | A condition decides whether pg#Client runs |
| 37 | `PG-008` | [scripts/prepare-test.ts:29](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L29) | A condition decides whether pg#Client runs |
| 38 | `PG-008` | [scripts/prepare-test.ts:33](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L33) | A condition decides whether pg#Client runs |
| 39 | `PG-008` | [scripts/prepare-test.ts:43](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L43) | Cannot verify pg#Client text |
| 40 | `PG-010` | [scripts/ensure-databases.cjs:13](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/ensure-databases.cjs#L13) | A condition decides whether pg#Client runs |
| 41 | `PG-010` | [scripts/prepare-test.ts:13](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L13) | A condition decides whether pg#Client runs |
| 42 | `PG-010` | [scripts/prepare-test.ts:15](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L15) | A condition decides whether pg#Client runs |
| 43 | `PG-010` | [scripts/prepare-test.ts:19](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L19) | A condition decides whether pg#Client runs |
| 44 | `PG-010` | [scripts/prepare-test.ts:22](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L22) | A condition decides whether pg#Client runs |
| 45 | `PG-010` | [scripts/prepare-test.ts:26](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L26) | A condition decides whether pg#Client runs |
| 46 | `PG-010` | [scripts/prepare-test.ts:29](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L29) | A condition decides whether pg#Client runs |
| 47 | `PG-010` | [scripts/prepare-test.ts:33](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L33) | A condition decides whether pg#Client runs |
| 48 | `PG-010` | [scripts/prepare-test.ts:43](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L43) | Unresolved condition argument of pg#Client |
| 49 | `PG-011` | [scripts/ensure-databases.cjs:8](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/ensure-databases.cjs#L8) | Cannot verify pg#Client sslnegotiation |
| 50 | `PG-011` | [scripts/prepare-test.ts:9](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/scripts/prepare-test.ts#L9) | Cannot verify pg#Client sslnegotiation |
| 51 | `SUPERTEST-001` | [apps/api/test/avatar.test.ts:98](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/apps/api/test/avatar.test.ts#L98) | Unresolved argument of supertest#default |
| 52 | `SUPERTEST-001` | [apps/api/test/catalog-garments.test.ts:175](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/apps/api/test/catalog-garments.test.ts#L175) | Unresolved argument of supertest#default |
| 53 | `SUPERTEST-001` | [apps/api/test/catalog-garments.test.ts:179](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/apps/api/test/catalog-garments.test.ts#L179) | Unresolved argument of supertest#default |
| 54 | `SUPERTEST-007` | [apps/api/test/catalog-garments.test.ts:175](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/apps/api/test/catalog-garments.test.ts#L175) | Unresolved argument of supertest#default |
| 55 | `SUPERTEST-007` | [apps/api/test/catalog-garments.test.ts:179](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/apps/api/test/catalog-garments.test.ts#L179) | Unresolved argument of supertest#default |
| 56 | `ZOD-056` | [apps/api/src/auth.ts:102](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/apps/api/src/auth.ts#L102) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 57 | `ZOD-056` | [apps/api/src/auth.ts:103](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/apps/api/src/auth.ts#L103) | A condition decides whether zod#z.string runs |
| 58 | `ZOD-056` | [apps/api/src/catalog.ts:91](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/apps/api/src/catalog.ts#L91) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 59 | `ZOD-056` | [apps/api/src/catalog.ts:130](https://github.com/Santyxd353/SI2_Examen1/blob/9bac1671c4dde630a5696fcf0f75c2e7788e96f1/apps/api/src/catalog.ts#L130) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 661 | 5 | 0 |
| `zod` | 4.6.5 | 0 | 137 | 4 | 0 |
| `@prisma/client` | 6.19.3 | 0 | 0 | 0 | 92 |
| `pg` | 8.23.0 | 0 | 36 | 46 | 4 |
| `react` | 19.2.3, 19.3.0 | 0 | 56 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 25 | 4 | 4 |
| `@nestjs/core` | 11.2.5 | 0 | 0 | 0 | 20 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 15 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 7 |
| `@nestjs/websockets` | 11.2.5 | 0 | 0 | 0 | 4 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `multer` | 2.4.0 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 1 | 0 | 0 |
| `socket.io` | 4.8.3 | 0 | 1 | 0 | 0 |
| `vite` | 6.4.3 | 0 | 0 | 0 | 1 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **919** | **59** | **147** |

<details>
<summary>Results by rule (82 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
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
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 2 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 2 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 2 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 2 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 2 | 0 | 0 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 16 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 0 | 3 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 0 | 1 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 0 | 0 | 1 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 0 | 0 | 1 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 0 | 1 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 3 | 8 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 9 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 9 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 9 | 2 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 11 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 2 | 9 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 2 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 2 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 2 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 11 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 13 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 13 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 13 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 13 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 13 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 13 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 13 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 23 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 29 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 146 | 3 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 368 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 146 | 2 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 32 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 11 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 89 | 4 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/core` 11.2.5 (rules cover 12.x), `@nestjs/websockets` 11.2.5 (rules cover 12.x), `@prisma/client` 6.19.3 (rules cover 7.x), `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `helmet` 8.3.0 (rules cover 9.x), `vite` 6.4.3 (rules cover 8.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 37 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@playwright/test`, `@types/bcryptjs`, `@types/cookie-parser`, `@types/express`, `@types/jest`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/three`, `bcryptjs`, `dotenv`, `expo`, `expo-camera`, `expo-dev-client`, `expo-modules-core`, `expo-secure-store`, `expo-status-bar`, `express-rate-limit`, `jest`, `lucide-react`, `prettier`, `prisma`, `react-native`, `react-native-svg`, `reflect-metadata`, `socket.io-client`, `three`, `ts-jest`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Santyxd353/SI2_Examen1.git
cd SI2_Examen1
git checkout 9bac1671c4dde630a5696fcf0f75c2e7788e96f1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

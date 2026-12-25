# Dipsii1/absensi_sekolah

The scan reported no problems. 52 of the 221 checks stayed open.

| | |
|---|---|
| Project | [Dipsii1/absensi_sekolah](https://github.com/Dipsii1/absensi_sekolah) |
| Commit | [`3b7012a`](https://github.com/Dipsii1/absensi_sekolah/tree/3b7012a7971ca1a212cbb22d320bca92c2b5d69a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 64 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 221 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 127 | The code follows the rule |
| Open | 52 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 42 | The rule does not concern this place or the installed version |
| **Total** | **221** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Dipsii1__absensi_sekolah.csv](Dipsii1__absensi_sekolah.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 49 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **52** | |

<details>
<summary>All 52 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [src/controllers/guruControllers.ts:30](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/controllers/guruControllers.ts#L30) | A condition decides whether axios#default.create runs |
| 2 | `AXIOS-008` | [src/controllers/guruControllers.ts:30](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/controllers/guruControllers.ts#L30) | A condition decides whether axios#default.create runs |
| 3 | `AXIOS-011` | [src/controllers/guruControllers.ts:30](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/controllers/guruControllers.ts#L30) | A condition decides whether axios#default.create runs |
| 4 | `CORS-002` | [app.ts:60](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L60) | Cannot verify cors#default origin |
| 5 | `EXPRESS-005` | [app.ts:68](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L68) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [app.ts:69](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L69) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [app.ts:70](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L70) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [app.ts:71](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L71) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [app.ts:72](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L72) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-005` | [app.ts:73](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L73) | Unresolved condition argument of express#default |
| 11 | `EXPRESS-005` | [app.ts:74](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L74) | Unresolved condition argument of express#default |
| 12 | `EXPRESS-005` | [app.ts:75](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L75) | Unresolved condition argument of express#default |
| 13 | `EXPRESS-005` | [app.ts:76](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L76) | Unresolved condition argument of express#default |
| 14 | `EXPRESS-005` | [app.ts:77](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L77) | Unresolved condition argument of express#default |
| 15 | `EXPRESS-005` | [app.ts:78](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L78) | Unresolved condition argument of express#default |
| 16 | `EXPRESS-005` | [app.ts:79](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L79) | Unresolved condition argument of express#default |
| 17 | `EXPRESS-005` | [app.ts:80](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L80) | Unresolved condition argument of express#default |
| 18 | `EXPRESS-005` | [app.ts:81](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L81) | Unresolved condition argument of express#default |
| 19 | `EXPRESS-005` | [app.ts:82](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L82) | Unresolved condition argument of express#default |
| 20 | `EXPRESS-005` | [app.ts:83](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L83) | Unresolved condition argument of express#default |
| 21 | `EXPRESS-005` | [app.ts:84](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L84) | Unresolved condition argument of express#default |
| 22 | `EXPRESS-005` | [app.ts:85](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L85) | Unresolved condition argument of express#default |
| 23 | `EXPRESS-005` | [app.ts:86](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L86) | Unresolved condition argument of express#default |
| 24 | `EXPRESS-005` | [app.ts:87](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/app.ts#L87) | Unresolved condition argument of express#default |
| 25 | `EXPRESS-022` | [src/routes/detailAbsensiRoutes.ts:14](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/detailAbsensiRoutes.ts#L14) | Unresolved argument of express#Router |
| 26 | `EXPRESS-022` | [src/routes/detailAbsensiRoutes.ts:15](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/detailAbsensiRoutes.ts#L15) | Unresolved argument of express#Router |
| 27 | `EXPRESS-022` | [src/routes/detailAbsensiRoutes.ts:16](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/detailAbsensiRoutes.ts#L16) | Unresolved argument of express#Router |
| 28 | `EXPRESS-022` | [src/routes/finalAbsensiRoutes.ts:20](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/finalAbsensiRoutes.ts#L20) | Unresolved argument of express#Router |
| 29 | `EXPRESS-022` | [src/routes/guruRoutes.ts:19](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/guruRoutes.ts#L19) | Unresolved argument of express#Router |
| 30 | `EXPRESS-022` | [src/routes/guruRoutes.ts:20](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/guruRoutes.ts#L20) | Unresolved argument of express#Router |
| 31 | `EXPRESS-022` | [src/routes/guruRoutes.ts:21](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/guruRoutes.ts#L21) | Unresolved argument of express#Router |
| 32 | `EXPRESS-022` | [src/routes/jadwalRoutes.ts:16](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/jadwalRoutes.ts#L16) | Unresolved argument of express#Router |
| 33 | `EXPRESS-022` | [src/routes/jadwalRoutes.ts:17](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/jadwalRoutes.ts#L17) | Unresolved argument of express#Router |
| 34 | `EXPRESS-022` | [src/routes/jadwalRoutes.ts:18](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/jadwalRoutes.ts#L18) | Unresolved argument of express#Router |
| 35 | `EXPRESS-022` | [src/routes/jadwalRoutes.ts:19](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/jadwalRoutes.ts#L19) | Unresolved argument of express#Router |
| 36 | `EXPRESS-022` | [src/routes/kelasRoutes.ts:17](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/kelasRoutes.ts#L17) | Unresolved argument of express#Router |
| 37 | `EXPRESS-022` | [src/routes/kelasRoutes.ts:18](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/kelasRoutes.ts#L18) | Unresolved argument of express#Router |
| 38 | `EXPRESS-022` | [src/routes/kelasRoutes.ts:20](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/kelasRoutes.ts#L20) | Unresolved argument of express#Router |
| 39 | `EXPRESS-022` | [src/routes/kelasRoutes.ts:21](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/kelasRoutes.ts#L21) | Unresolved argument of express#Router |
| 40 | `EXPRESS-022` | [src/routes/mapelRoutes.ts:19](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/mapelRoutes.ts#L19) | Unresolved argument of express#Router |
| 41 | `EXPRESS-022` | [src/routes/mapelRoutes.ts:20](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/mapelRoutes.ts#L20) | Unresolved argument of express#Router |
| 42 | `EXPRESS-022` | [src/routes/mapelRoutes.ts:21](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/mapelRoutes.ts#L21) | Unresolved argument of express#Router |
| 43 | `EXPRESS-022` | [src/routes/orangTuaRoutes.ts:16](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/orangTuaRoutes.ts#L16) | Unresolved argument of express#Router |
| 44 | `EXPRESS-022` | [src/routes/orangTuaRoutes.ts:17](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/orangTuaRoutes.ts#L17) | Unresolved argument of express#Router |
| 45 | `EXPRESS-022` | [src/routes/orangTuaRoutes.ts:18](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/orangTuaRoutes.ts#L18) | Unresolved argument of express#Router |
| 46 | `EXPRESS-022` | [src/routes/rfidRoutes.ts:20](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/routes/rfidRoutes.ts#L20) | Unresolved argument of express#Router |
| 47 | `JWT-002` | [src/controllers/authControllers.ts:490](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/controllers/authControllers.ts#L490) | Unresolved argument of jsonwebtoken#default.sign |
| 48 | `JWT-002` | [src/controllers/authControllers.ts:751](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/controllers/authControllers.ts#L751) | Unresolved argument of jsonwebtoken#default.sign |
| 49 | `JWT-003` | [src/middleware/auth.ts:14](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/middleware/auth.ts#L14) | Unresolved argument of jsonwebtoken#default.verify |
| 50 | `JWT-004` | [src/middleware/auth.ts:14](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/middleware/auth.ts#L14) | Unresolved argument of jsonwebtoken#default.verify |
| 51 | `MULTER-004` | [src/middleware/upload.ts:22](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/middleware/upload.ts#L22) | Cannot verify multer#default limits.fileSize |
| 52 | `MULTER-009` | [src/middleware/upload.ts:22](https://github.com/Dipsii1/absensi_sekolah/blob/3b7012a7971ca1a212cbb22d320bca92c2b5d69a/src/middleware/upload.ts#L22) | Cannot verify multer#default fileFilter |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 90 | 42 | 8 |
| `jsonwebtoken` | 9.0.3 | 0 | 15 | 4 | 5 |
| `@prisma/client` | 5.22.0 | 0 | 0 | 0 | 18 |
| `bullmq` | 6.3.1 | 0 | 10 | 0 | 8 |
| `multer` | 2.5.0 | 0 | 6 | 2 | 0 |
| `ioredis` | 6.0.0 | 0 | 4 | 0 | 3 |
| `axios` | 1.21.0 | 0 | 1 | 3 | 0 |
| `cors` | 2.8.6 | 0 | 1 | 1 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **127** | **52** | **42** |

<details>
<summary>Results by rule (62 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 1 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 1 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 2 | 0 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 2 | 0 | 0 |
| [`BULLMQ-004`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 2 | 0 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 2 | 0 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 2 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 0 | 2 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 2 | 0 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 2 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 2 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 8 | 20 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 3 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 3 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 1 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 79 | 22 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 1 | 0 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 1 | 0 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 1 | 0 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 1 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 1 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 0 | 1 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 0 | 11 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 5.22.0 (rules cover 7.x).
- **No matching code.** The rules for `cookie-parser` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/bcrypt`, `@types/cookie-parser`, `@types/cors`, `@types/debug`, `@types/express`, `@types/http-errors`, `@types/jsonwebtoken`, `@types/morgan`, `@types/multer`, `@types/node`, `@types/node-telegram-bot-api`, `@types/pug`, `bcrypt`, `debug`, `dotenv`, `exceljs`, `http-errors`, `morgan`, `node-cron`, `node-telegram-bot-api`, `nodemon`, `pdfkit`, `prisma`, `pug`, `tsx`, `typescript`, `xlsx`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Dipsii1/absensi_sekolah.git
cd absensi_sekolah
git checkout 3b7012a7971ca1a212cbb22d320bca92c2b5d69a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

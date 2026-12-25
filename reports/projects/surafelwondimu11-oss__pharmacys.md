# surafelwondimu11-oss/pharmacys

The scan reported no problems. 41 of the 237 checks stayed open.

| | |
|---|---|
| Project | [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys) |
| Commit | [`da6bbe1`](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 66 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 237 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 188 | The code follows the rule |
| Open | 41 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 8 | The rule does not concern this place or the installed version |
| **Total** | **237** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [surafelwondimu11-oss__pharmacys.csv](surafelwondimu11-oss__pharmacys.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 31 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| **Total** | **41** | |

<details>
<summary>All 41 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [server/utils/index.js:32](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/utils/index.js#L32) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [server/utils/index.js:33](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/utils/index.js#L33) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [server/utils/index.js:34](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/utils/index.js#L34) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [server/utils/index.js:35](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/utils/index.js#L35) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [server/utils/index.js:36](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/utils/index.js#L36) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [server/utils/index.js:37](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/utils/index.js#L37) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [server/utils/index.js:39](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/utils/index.js#L39) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-022` | [server/routes/medicineRoutes.js:19](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/medicineRoutes.js#L19) | Unresolved argument of express#default.Router |
| 9 | `EXPRESS-022` | [server/routes/medicineRoutes.js:20](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/medicineRoutes.js#L20) | Unresolved argument of express#default.Router |
| 10 | `EXPRESS-022` | [server/routes/medicineRoutes.js:23](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/medicineRoutes.js#L23) | Unresolved argument of express#default.Router |
| 11 | `EXPRESS-022` | [server/routes/medicineRoutes.js:28](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/medicineRoutes.js#L28) | Unresolved argument of express#default.Router |
| 12 | `EXPRESS-022` | [server/routes/medicineRoutes.js:29](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/medicineRoutes.js#L29) | Unresolved argument of express#default.Router |
| 13 | `EXPRESS-022` | [server/routes/medicineRoutes.js:30](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/medicineRoutes.js#L30) | Unresolved argument of express#default.Router |
| 14 | `EXPRESS-022` | [server/routes/paymentRoutes.js:18](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/paymentRoutes.js#L18) | Unresolved argument of express#default.Router |
| 15 | `EXPRESS-022` | [server/routes/paymentRoutes.js:19](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/paymentRoutes.js#L19) | Unresolved argument of express#default.Router |
| 16 | `EXPRESS-022` | [server/routes/paymentRoutes.js:20](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/paymentRoutes.js#L20) | Unresolved argument of express#default.Router |
| 17 | `EXPRESS-022` | [server/routes/paymentRoutes.js:21](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/paymentRoutes.js#L21) | Unresolved argument of express#default.Router |
| 18 | `EXPRESS-022` | [server/routes/paymentRoutes.js:22](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/paymentRoutes.js#L22) | Unresolved argument of express#default.Router |
| 19 | `EXPRESS-022` | [server/routes/paymentRoutes.js:23](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/paymentRoutes.js#L23) | Unresolved argument of express#default.Router |
| 20 | `EXPRESS-022` | [server/routes/paymentRoutes.js:24](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/paymentRoutes.js#L24) | Unresolved argument of express#default.Router |
| 21 | `EXPRESS-022` | [server/routes/paymentRoutes.js:25](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/paymentRoutes.js#L25) | Unresolved argument of express#default.Router |
| 22 | `EXPRESS-022` | [server/routes/paymentRoutes.js:26](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/paymentRoutes.js#L26) | Unresolved argument of express#default.Router |
| 23 | `EXPRESS-022` | [server/routes/paymentRoutes.js:27](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/paymentRoutes.js#L27) | Unresolved argument of express#default.Router |
| 24 | `EXPRESS-022` | [server/routes/userRoutes.js:9](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/userRoutes.js#L9) | Unresolved argument of express#default.Router |
| 25 | `EXPRESS-022` | [server/routes/userRoutes.js:11](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/userRoutes.js#L11) | Unresolved argument of express#default.Router |
| 26 | `EXPRESS-022` | [server/routes/userRoutes.js:13](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/userRoutes.js#L13) | Unresolved argument of express#default.Router |
| 27 | `JWT-002` | [server/utils/createToken.js:12](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/utils/createToken.js#L12) | Unresolved argument of jsonwebtoken#default.sign |
| 28 | `JWT-003` | [server/middlewares/authMiddleware.js:13](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/middlewares/authMiddleware.js#L13) | A condition decides whether jsonwebtoken#default.verify runs |
| 29 | `JWT-004` | [server/middlewares/authMiddleware.js:13](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/middlewares/authMiddleware.js#L13) | A condition decides whether jsonwebtoken#default.verify runs |
| 30 | `JWT-009` | [server/middlewares/authMiddleware.js:13](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/middlewares/authMiddleware.js#L13) | A condition decides whether jsonwebtoken#default.verify runs |
| 31 | `JWT-010` | [server/middlewares/authMiddleware.js:13](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/middlewares/authMiddleware.js#L13) | A condition decides whether jsonwebtoken#default.verify runs |
| 32 | `JWT-013` | [server/middlewares/authMiddleware.js:13](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/middlewares/authMiddleware.js#L13) | A condition decides whether jsonwebtoken#default.verify runs |
| 33 | `JWT-014` | [server/middlewares/authMiddleware.js:13](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/middlewares/authMiddleware.js#L13) | A condition decides whether jsonwebtoken#default.verify runs |
| 34 | `JWT-016` | [server/middlewares/authMiddleware.js:13](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/middlewares/authMiddleware.js#L13) | A condition decides whether jsonwebtoken#default.verify runs |
| 35 | `JWT-017` | [server/middlewares/authMiddleware.js:13](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/middlewares/authMiddleware.js#L13) | A condition decides whether jsonwebtoken#default.verify runs |
| 36 | `MULTER-009` | [server/routes/uploadRoutes.js:31](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/uploadRoutes.js#L31) | Cannot verify multer#default fileFilter |
| 37 | `MYSQL2-005` | [server/config/mysql.js:75](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/config/mysql.js#L75) | Unresolved argument of mysql2#default.createConnection |
| 38 | `MYSQL2-005` | [server/controllers/paymentController.js:175](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/controllers/paymentController.js#L175) | Unresolved argument of mysql2#default.createConnection |
| 39 | `MYSQL2-005` | [server/controllers/userController.js:194](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/controllers/userController.js#L194) | Unresolved argument of mysql2#default.createConnection |
| 40 | `MYSQL2-005` | [server/middlewares/authMiddleware.js:18](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/middlewares/authMiddleware.js#L18) | A condition decides whether mysql2#default.createConnection runs |
| 41 | `MYSQL2-005` | [server/routes/uploadRoutes.js:51](https://github.com/surafelwondimu11-oss/pharmacys/blob/da6bbe175988a4da6d4e6f04acfdd04c3f15c571/server/routes/uploadRoutes.js#L51) | A condition decides whether mysql2#default.createConnection runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.4 | 0 | 102 | 0 | 0 |
| `mysql2` | 3.17.1 | 0 | 58 | 5 | 0 |
| `express` | 5.2.1 | 0 | 11 | 26 | 2 |
| `jsonwebtoken` | 9.0.3 | 0 | 7 | 9 | 0 |
| `multer` | 2.0.2 | 0 | 7 | 1 | 0 |
| `@vitejs/plugin-react` | 5.1.3 | 0 | 0 | 0 | 6 |
| `mongoose` | 9.1.6 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 1 | 0 | 0 |
| `@reduxjs/toolkit` | 2.11.2 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `react-router` | 7.13.0 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **188** | **41** | **8** |

<details>
<summary>Results by rule (47 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 4 | 7 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 3 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 1 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 1 | 19 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 0 | 1 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 1 | 0 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 1 | 0 | 0 |
| [`MYSQL2-005`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/base/connection.js#L940) | 0 | 56 | 5 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 20 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 28 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 53 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.1.3 (rules cover 6.x), `react-router` 7.13.0 (rules cover 8.x), `vite` 7.3.1 (rules cover 8.x).
- **No matching code.** The rules for `@reduxjs/toolkit`, `cookie-parser` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@types/react`, `@types/react-dom`, `bcryptjs`, `body-parser`, `concurrently`, `dotenv`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `nodemon`, `react-icons`, `react-redux`, `react-router-dom`, `react-slick`, `react-toastify`, `slick-carousel`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/surafelwondimu11-oss/pharmacys.git
cd pharmacys
git checkout da6bbe175988a4da6d4e6f04acfdd04c3f15c571
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

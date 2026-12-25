# waspernest/pe-bms-node

The scan reported no problems. 68 of the 136 checks stayed open.

| | |
|---|---|
| Project | [waspernest/pe-bms-node](https://github.com/waspernest/pe-bms-node), "PE-BMS Backend Server" |
| Commit | [`fc2c294`](https://github.com/waspernest/pe-bms-node/tree/fc2c2948d5da645f6bfa22b556f65c7507014056) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 52 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 136 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 59 | The code follows the rule |
| Open | 68 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **136** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [waspernest__pe-bms-node.csv](waspernest__pe-bms-node.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 65 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **68** | |

<details>
<summary>All 68 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [server.js:21](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/server.js#L21) | Cannot verify cors#default origin |
| 2 | `CORS-002` | [src/server.js:55](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/server.js#L55) | Cannot verify cors#default origin |
| 3 | `EXPRESS-005` | [server.js:38](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/server.js#L38) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [server.js:39](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/server.js#L39) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [src/app.js:12](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/app.js#L12) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [src/server.js:72](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/server.js#L72) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [src/server.js:76](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/server.js#L76) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-022` | [src/routes/admin.js:6](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/admin.js#L6) | Unresolved argument of express#default.Router |
| 9 | `EXPRESS-022` | [src/routes/admin.js:7](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/admin.js#L7) | Unresolved argument of express#default.Router |
| 10 | `EXPRESS-022` | [src/routes/admin.js:8](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/admin.js#L8) | Unresolved argument of express#default.Router |
| 11 | `EXPRESS-022` | [src/routes/attendance.js:14](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/attendance.js#L14) | Unresolved argument of express#default.Router |
| 12 | `EXPRESS-022` | [src/routes/attendance.js:15](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/attendance.js#L15) | Unresolved argument of express#default.Router |
| 13 | `EXPRESS-022` | [src/routes/attendance.js:16](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/attendance.js#L16) | Unresolved argument of express#default.Router |
| 14 | `EXPRESS-022` | [src/routes/attendance.js:17](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/attendance.js#L17) | Unresolved argument of express#default.Router |
| 15 | `EXPRESS-022` | [src/routes/attendance.js:18](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/attendance.js#L18) | Unresolved argument of express#default.Router |
| 16 | `EXPRESS-022` | [src/routes/attendance.js:19](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/attendance.js#L19) | Unresolved argument of express#default.Router |
| 17 | `EXPRESS-022` | [src/routes/attendance.js:20](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/attendance.js#L20) | Unresolved argument of express#default.Router |
| 18 | `EXPRESS-022` | [src/routes/attendance.js:21](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/attendance.js#L21) | Unresolved argument of express#default.Router |
| 19 | `EXPRESS-022` | [src/routes/attendance.js:22](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/attendance.js#L22) | Unresolved argument of express#default.Router |
| 20 | `EXPRESS-022` | [src/routes/attendance.js:23](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/attendance.js#L23) | Unresolved argument of express#default.Router |
| 21 | `EXPRESS-022` | [src/routes/attendance.js:24](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/attendance.js#L24) | Unresolved argument of express#default.Router |
| 22 | `EXPRESS-022` | [src/routes/attendance.js:25](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/attendance.js#L25) | Unresolved argument of express#default.Router |
| 23 | `EXPRESS-022` | [src/routes/auth.js:7](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/auth.js#L7) | Unresolved argument of express#default.Router |
| 24 | `EXPRESS-022` | [src/routes/auth.js:10](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/auth.js#L10) | Unresolved argument of express#default.Router |
| 25 | `EXPRESS-022` | [src/routes/auth.js:11](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/auth.js#L11) | Unresolved argument of express#default.Router |
| 26 | `EXPRESS-022` | [src/routes/auth.js:12](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/auth.js#L12) | Unresolved argument of express#default.Router |
| 27 | `EXPRESS-022` | [src/routes/auth.js:13](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/auth.js#L13) | Unresolved argument of express#default.Router |
| 28 | `EXPRESS-022` | [src/routes/auth.js:14](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/auth.js#L14) | Unresolved argument of express#default.Router |
| 29 | `EXPRESS-022` | [src/routes/auth.js:15](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/auth.js#L15) | Unresolved argument of express#default.Router |
| 30 | `EXPRESS-022` | [src/routes/auth.js:16](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/auth.js#L16) | Unresolved argument of express#default.Router |
| 31 | `EXPRESS-022` | [src/routes/schedule.js:13](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/schedule.js#L13) | Unresolved argument of express#default.Router |
| 32 | `EXPRESS-022` | [src/routes/schedule.js:14](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/schedule.js#L14) | Unresolved argument of express#default.Router |
| 33 | `EXPRESS-022` | [src/routes/schedule.js:17](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/schedule.js#L17) | Unresolved argument of express#default.Router |
| 34 | `EXPRESS-022` | [src/routes/schedule.js:18](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/schedule.js#L18) | Unresolved argument of express#default.Router |
| 35 | `EXPRESS-022` | [src/routes/schedule.js:21](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/schedule.js#L21) | Unresolved argument of express#default.Router |
| 36 | `EXPRESS-022` | [src/routes/schedule.js:24](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/schedule.js#L24) | Unresolved argument of express#default.Router |
| 37 | `EXPRESS-022` | [src/routes/user.js:5](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/user.js#L5) | Unresolved argument of express#default.Router |
| 38 | `EXPRESS-022` | [src/routes/user.js:6](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/user.js#L6) | Unresolved argument of express#default.Router |
| 39 | `EXPRESS-022` | [src/routes/user.js:7](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/user.js#L7) | Unresolved argument of express#default.Router |
| 40 | `EXPRESS-022` | [src/routes/user.js:8](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/user.js#L8) | Unresolved argument of express#default.Router |
| 41 | `EXPRESS-022` | [src/routes/user.js:9](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/user.js#L9) | Unresolved argument of express#default.Router |
| 42 | `EXPRESS-022` | [src/routes/user.js:10](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/user.js#L10) | Unresolved argument of express#default.Router |
| 43 | `EXPRESS-022` | [src/routes/user.js:11](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/user.js#L11) | Unresolved argument of express#default.Router |
| 44 | `EXPRESS-022` | [src/routes/user.js:12](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/user.js#L12) | Unresolved argument of express#default.Router |
| 45 | `EXPRESS-022` | [src/routes/user.js:13](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/user.js#L13) | Unresolved argument of express#default.Router |
| 46 | `EXPRESS-022` | [src/routes/user.js:14](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/user.js#L14) | Unresolved argument of express#default.Router |
| 47 | `EXPRESS-022` | [src/routes/user.js:15](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/user.js#L15) | Unresolved argument of express#default.Router |
| 48 | `EXPRESS-022` | [src/routes/user.js:16](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/user.js#L16) | Unresolved argument of express#default.Router |
| 49 | `EXPRESS-022` | [src/routes/user.js:17](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/user.js#L17) | Unresolved argument of express#default.Router |
| 50 | `EXPRESS-022` | [src/routes/user.js:18](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/user.js#L18) | Unresolved argument of express#default.Router |
| 51 | `EXPRESS-022` | [src/routes/zk.js:5](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/zk.js#L5) | Unresolved argument of express#default.Router |
| 52 | `EXPRESS-022` | [src/routes/zk.js:6](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/zk.js#L6) | Unresolved argument of express#default.Router |
| 53 | `EXPRESS-022` | [src/routes/zk.js:7](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/zk.js#L7) | Unresolved argument of express#default.Router |
| 54 | `EXPRESS-022` | [src/routes/zk.js:8](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/zk.js#L8) | Unresolved argument of express#default.Router |
| 55 | `EXPRESS-022` | [src/routes/zk.js:9](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/zk.js#L9) | Unresolved argument of express#default.Router |
| 56 | `EXPRESS-022` | [src/routes/zk.js:10](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/zk.js#L10) | Unresolved argument of express#default.Router |
| 57 | `EXPRESS-022` | [src/routes/zk.js:11](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/zk.js#L11) | Unresolved argument of express#default.Router |
| 58 | `JWT-002` | [src/utils/jwt.js:8](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/utils/jwt.js#L8) | Unresolved argument of jsonwebtoken#default.sign |
| 59 | `JWT-003` | [src/utils/jwt.js:13](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/utils/jwt.js#L13) | Unresolved argument of jsonwebtoken#default.verify |
| 60 | `JWT-004` | [src/utils/jwt.js:13](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/utils/jwt.js#L13) | Unresolved argument of jsonwebtoken#default.verify |
| 61 | `MULTER-004` | [src/routes/attendance.js:7](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/routes/attendance.js#L7) | Cannot verify multer#default limits.fileSize |
| 62 | `MYSQL2-002` | [src/controllers/authController/index.js:172](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/controllers/authController/index.js#L172) | Cannot verify mysql2/promise#default.createPool ssl |
| 63 | `MYSQL2-003` | [src/controllers/authController/index.js:172](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/controllers/authController/index.js#L172) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 64 | `MYSQL2-007` | [src/migrations/20250720145115\_remove\_attendance\_foreign\_key.js:26](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/migrations/20250720145115_remove_attendance_foreign_key.js#L26) | Unresolved chain completion for mysql2/promise#createPool.getConnection |
| 65 | `MYSQL2-007` | [src/migrations/20250720145115\_remove\_attendance\_foreign\_key.js:74](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/migrations/20250720145115_remove_attendance_foreign_key.js#L74) | Unresolved chain completion for mysql2/promise#createPool.getConnection |
| 66 | `SOCKETIO-001` | [server.old.js:41](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/server.old.js#L41) | A condition decides whether socket.io#Server runs |
| 67 | `SOCKETIO-004` | [server.old.js:9](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/server.old.js#L9) | Unresolved argument of socket.io#Server |
| 68 | `SOCKETIO-004` | [src/sockets/index.js:9](https://github.com/waspernest/pe-bms-node/blob/fc2c2948d5da645f6bfa22b556f65c7507014056/src/sockets/index.js#L9) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.1.0 | 0 | 27 | 55 | 1 |
| `jsonwebtoken` | 9.0.2 | 0 | 9 | 3 | 5 |
| `mysql2` | 3.14.2 | 0 | 7 | 4 | 0 |
| `cors` | 2.8.5 | 0 | 4 | 2 | 3 |
| `multer` | 2.0.2 | 0 | 8 | 1 | 0 |
| `socket.io` | 4.8.1 | 0 | 4 | 3 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **59** | **68** | **9** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 2 | 2 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 3 | 0 | 1 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 12 | 5 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 3 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 4 | 0 | 1 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 2 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 5 | 50 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 1 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 1 | 0 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 2 | 1 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 2 | 1 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 2 | 0 | 0 |
| [`MYSQL2-007`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/pool.js#L21) | 0 | 0 | 2 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 1 | 1 | 0 |
| [`SOCKETIO-002`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket.ts#L235-L245) | 0 | 2 | 0 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 2 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `date-fns` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 8 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`bcryptjs`, `cross-env`, `csv-parser`, `date-fns-tz`, `date-holidays`, `dotenv`, `express-fileupload`, `xlsx`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/waspernest/pe-bms-node.git
cd pe-bms-node
git checkout fc2c2948d5da645f6bfa22b556f65c7507014056
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

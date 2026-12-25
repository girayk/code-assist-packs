# Daniyal00001/Skill-Bridge-backend

The scan reported 6 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [Daniyal00001/Skill-Bridge-backend](https://github.com/Daniyal00001/Skill-Bridge-backend) |
| Commit | [`c609cdf`](https://github.com/Daniyal00001/Skill-Bridge-backend/tree/c609cdfe931c7cf9fa37c95884fa4e8a707aa599) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 115 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 677 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 6 | Code Assist found that the code breaks the rule |
| Passed | 336 | The code follows the rule |
| Open | 64 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 271 | The rule does not concern this place or the installed version |
| **Total** | **677** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Daniyal00001__Skill-Bridge-backend.csv](Daniyal00001__Skill-Bridge-backend.csv).

## Findings

### 1. Warning: `ZOD-056`, 6 places

| | |
|---|---|
| Rule | `ZOD-056` ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92)) |
| Severity | Warning |
| Library | `zod` 4.3.6 |
| Review | Confirmed by reading the code |

**Problem.** Zod 4 dropped the errorMap, invalid_type_error and required_error params; the unified error param replaces all three.

**Fix.** Pass error: "message" or error: (issue) => issue.input === undefined ? "This field is required" : "Not a string".

<details>
<summary>All 6 places</summary>

- [src/utils/validators.ts:84](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/utils/validators.ts#L84)
- [src/utils/validators.ts:99](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/utils/validators.ts#L99)
- [src/utils/validators.ts:100](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/utils/validators.ts#L100)
- [src/utils/validators.ts:107](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/utils/validators.ts#L107)
- [src/utils/validators.ts:115](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/utils/validators.ts#L115)
- [src/utils/validators.ts:143](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/utils/validators.ts#L143)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 47 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 17 | It is added in a way that the source does not show completely. |
| **Total** | **64** | |

<details>
<summary>All 64 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-006` | [src/modules/chat/chat.socket.ts:248](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/modules/chat/chat.socket.ts#L248) | A condition decides whether axios#default.get runs |
| 2 | `AXIOS-007` | [src/modules/chat/chat.socket.ts:259](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/modules/chat/chat.socket.ts#L259) | A condition decides whether axios#default.post runs |
| 3 | `AXIOS-007` | [src/utils/moderation.ts:63](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/utils/moderation.ts#L63) | A condition decides whether axios#default.post runs |
| 4 | `AXIOS-009` | [src/modules/chat/chat.socket.ts:248](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/modules/chat/chat.socket.ts#L248) | A condition decides whether axios#default.get runs |
| 5 | `AXIOS-010` | [src/modules/chat/chat.socket.ts:259](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/modules/chat/chat.socket.ts#L259) | A condition decides whether axios#default.post runs |
| 6 | `AXIOS-010` | [src/utils/moderation.ts:63](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/utils/moderation.ts#L63) | A condition decides whether axios#default.post runs |
| 7 | `AXIOS-012` | [src/modules/chat/chat.socket.ts:248](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/modules/chat/chat.socket.ts#L248) | A condition decides whether axios#default.get runs |
| 8 | `AXIOS-013` | [src/modules/chat/chat.socket.ts:259](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/modules/chat/chat.socket.ts#L259) | A condition decides whether axios#default.post runs |
| 9 | `AXIOS-013` | [src/utils/moderation.ts:63](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/utils/moderation.ts#L63) | A condition decides whether axios#default.post runs |
| 10 | `EXPRESS-005` | [src/app.ts:67](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L67) | Unresolved condition argument of express#default |
| 11 | `EXPRESS-005` | [src/app.ts:68](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L68) | Unresolved condition argument of express#default |
| 12 | `EXPRESS-005` | [src/app.ts:69](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L69) | Unresolved condition argument of express#default |
| 13 | `EXPRESS-005` | [src/app.ts:70](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L70) | Unresolved condition argument of express#default |
| 14 | `EXPRESS-005` | [src/app.ts:71](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L71) | Unresolved condition argument of express#default |
| 15 | `EXPRESS-005` | [src/app.ts:72](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L72) | Unresolved condition argument of express#default |
| 16 | `EXPRESS-005` | [src/app.ts:73](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L73) | Unresolved condition argument of express#default |
| 17 | `EXPRESS-005` | [src/app.ts:75](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L75) | Unresolved condition argument of express#default |
| 18 | `EXPRESS-005` | [src/app.ts:78](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L78) | Unresolved condition argument of express#default |
| 19 | `EXPRESS-005` | [src/app.ts:81](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L81) | Unresolved condition argument of express#default |
| 20 | `EXPRESS-005` | [src/app.ts:84](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L84) | Unresolved condition argument of express#default |
| 21 | `EXPRESS-005` | [src/app.ts:88](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L88) | Unresolved condition argument of express#default |
| 22 | `EXPRESS-005` | [src/app.ts:92](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L92) | Unresolved condition argument of express#default |
| 23 | `EXPRESS-005` | [src/app.ts:96](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L96) | Unresolved condition argument of express#default |
| 24 | `EXPRESS-005` | [src/app.ts:100](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L100) | Unresolved condition argument of express#default |
| 25 | `EXPRESS-005` | [src/app.ts:104](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L104) | Unresolved condition argument of express#default |
| 26 | `EXPRESS-005` | [src/app.ts:108](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L108) | Unresolved condition argument of express#default |
| 27 | `EXPRESS-005` | [src/app.ts:111](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L111) | Unresolved condition argument of express#default |
| 28 | `EXPRESS-005` | [src/app.ts:114](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L114) | Unresolved condition argument of express#default |
| 29 | `EXPRESS-005` | [src/app.ts:118](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L118) | Unresolved condition argument of express#default |
| 30 | `EXPRESS-005` | [src/app.ts:120](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/app.ts#L120) | Unresolved condition argument of express#default |
| 31 | `EXPRESS-022` | [src/modules/chat/chat.routes.ts:33](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/modules/chat/chat.routes.ts#L33) | Unresolved argument of express#Router |
| 32 | `EXPRESS-022` | [src/modules/chat/chat.routes.ts:36](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/modules/chat/chat.routes.ts#L36) | Unresolved argument of express#Router |
| 33 | `EXPRESS-022` | [src/routes/auth.routes.ts:34](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/routes/auth.routes.ts#L34) | Unresolved argument of express#Router |
| 34 | `EXPRESS-022` | [src/routes/auth.routes.ts:39](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/routes/auth.routes.ts#L39) | Unresolved argument of express#Router |
| 35 | `EXPRESS-022` | [src/routes/client.routes.ts:31](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/routes/client.routes.ts#L31) | Unresolved argument of express#Router |
| 36 | `EXPRESS-022` | [src/routes/dashboard.routes.ts:19](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/routes/dashboard.routes.ts#L19) | Unresolved argument of express#Router |
| 37 | `EXPRESS-022` | [src/routes/dashboard.routes.ts:26](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/routes/dashboard.routes.ts#L26) | Unresolved argument of express#Router |
| 38 | `EXPRESS-022` | [src/routes/dashboard.routes.ts:33](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/routes/dashboard.routes.ts#L33) | Unresolved argument of express#Router |
| 39 | `EXPRESS-022` | [src/routes/dispute.routes.ts:28](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/routes/dispute.routes.ts#L28) | Unresolved argument of express#Router |
| 40 | `EXPRESS-022` | [src/routes/dispute.routes.ts:31](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/routes/dispute.routes.ts#L31) | Unresolved argument of express#Router |
| 41 | `EXPRESS-022` | [src/routes/dispute.routes.ts:34](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/routes/dispute.routes.ts#L34) | Unresolved argument of express#Router |
| 42 | `EXPRESS-022` | [src/routes/dispute.routes.ts:37](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/routes/dispute.routes.ts#L37) | Unresolved argument of express#Router |
| 43 | `EXPRESS-022` | [src/routes/dispute.routes.ts:38](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/routes/dispute.routes.ts#L38) | Unresolved argument of express#Router |
| 44 | `EXPRESS-022` | [src/routes/dispute.routes.ts:41](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/routes/dispute.routes.ts#L41) | Unresolved argument of express#Router |
| 45 | `JWT-002` | [src/utils/jwt.ts:15](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/utils/jwt.ts#L15) | Unresolved argument of jsonwebtoken#default.sign |
| 46 | `JWT-002` | [src/utils/jwt.ts:22](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/utils/jwt.ts#L22) | Unresolved argument of jsonwebtoken#default.sign |
| 47 | `JWT-003` | [src/modules/chat/chat.socket.ts:36](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/modules/chat/chat.socket.ts#L36) | Unresolved argument of jsonwebtoken#default.verify |
| 48 | `JWT-003` | [src/utils/jwt.ts:29](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/utils/jwt.ts#L29) | Unresolved argument of jsonwebtoken#default.verify |
| 49 | `JWT-003` | [src/utils/jwt.ts:34](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/utils/jwt.ts#L34) | Unresolved argument of jsonwebtoken#default.verify |
| 50 | `JWT-004` | [src/modules/chat/chat.socket.ts:36](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/modules/chat/chat.socket.ts#L36) | Unresolved argument of jsonwebtoken#default.verify |
| 51 | `JWT-004` | [src/utils/jwt.ts:29](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/utils/jwt.ts#L29) | Unresolved argument of jsonwebtoken#default.verify |
| 52 | `JWT-004` | [src/utils/jwt.ts:34](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/utils/jwt.ts#L34) | Unresolved argument of jsonwebtoken#default.verify |
| 53 | `MULTER-004` | [src/middlewares/upload.middleware.ts:22](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/middlewares/upload.middleware.ts#L22) | Cannot verify multer#default limits.fileSize |
| 54 | `MULTER-009` | [src/middlewares/upload.middleware.ts:22](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/middlewares/upload.middleware.ts#L22) | Cannot verify multer#default fileFilter |
| 55 | `PASSPORT-005` | [src/routes/auth.routes.ts:40](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/routes/auth.routes.ts#L40) | Cannot verify passport#default.authenticate successRedirect, failureRedirect |
| 56 | `SOCKETIO-001` | [src/modules/chat/chat.socket.ts:233](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/modules/chat/chat.socket.ts#L233) | A condition decides whether socket.io#Server runs |
| 57 | `SOCKETIO-001` | [src/modules/chat/chat.socket.ts:277](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/modules/chat/chat.socket.ts#L277) | A condition decides whether socket.io#Server runs |
| 58 | `SOCKETIO-001` | [src/modules/chat/chat.socket.ts:354](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/modules/chat/chat.socket.ts#L354) | A condition decides whether socket.io#Server runs |
| 59 | `SOCKETIO-001` | [src/modules/chat/chat.socket.ts:389](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/modules/chat/chat.socket.ts#L389) | A condition decides whether socket.io#Server runs |
| 60 | `SOCKETIO-002` | [src/modules/chat/chat.socket.ts:160](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/modules/chat/chat.socket.ts#L160) | A condition decides whether socket.io#Server runs |
| 61 | `SOCKETIO-002` | [src/modules/chat/chat.socket.ts:177](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/modules/chat/chat.socket.ts#L177) | A condition decides whether socket.io#Server runs |
| 62 | `SOCKETIO-002` | [src/modules/chat/chat.socket.ts:197](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/modules/chat/chat.socket.ts#L197) | A condition decides whether socket.io#Server runs |
| 63 | `SOCKETIO-002` | [src/modules/chat/chat.socket.ts:201](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/modules/chat/chat.socket.ts#L201) | A condition decides whether socket.io#Server runs |
| 64 | `SOCKETIO-004` | [src/modules/chat/chat.socket.ts:57](https://github.com/Daniyal00001/Skill-Bridge-backend/blob/c609cdfe931c7cf9fa37c95884fa4e8a707aa599/src/modules/chat/chat.socket.ts#L57) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 151 | 35 | 1 |
| `@prisma/client` | 6.19.2 | 0 | 0 | 0 | 162 |
| `zod` | 4.3.6 | 6 | 122 | 0 | 0 |
| `axios` | 1.13.6 | 0 | 19 | 9 | 12 |
| `jsonwebtoken` | 9.0.3 | 0 | 17 | 8 | 15 |
| `stripe` | 22.0.2 | 0 | 0 | 0 | 30 |
| `redis` | 5.11.0 | 0 | 0 | 0 | 26 |
| `socket.io` | 4.8.3 | 0 | 10 | 9 | 0 |
| `helmet` | 8.1.0 | 0 | 0 | 0 | 14 |
| `nodemailer` | 8.0.1 | 0 | 0 | 0 | 11 |
| `multer` | 2.1.1 | 0 | 6 | 2 | 0 |
| `passport` | 0.7.0 | 0 | 7 | 1 | 0 |
| `cors` | 2.8.6 | 0 | 2 | 0 | 0 |
| `mongoose` | 9.2.1 | 0 | 2 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `ioredis` | 5.10.0 | 0 | 0 | 0 | 0 |
| `openai` | 6.29.0 | 0 | 0 | 0 | 0 |
| **Total** | | **6** | **336** | **64** | **271** |

<details>
<summary>Results by rule (97 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 10 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 1 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 5 | 2 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 2 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 2 | 3 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 2 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 2 | 5 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 6 | 21 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 4 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 141 | 14 | 0 |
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
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 3 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 3 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 3 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 3 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 3 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 3 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 3 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 3 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 2 |
| [`PASSPORT-002`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L180-L183) | 0 | 2 | 0 | 0 |
| [`PASSPORT-003`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L57-L66) | 0 | 1 | 0 | 0 |
| [`PASSPORT-004`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L32-L35) | 0 | 2 | 0 | 0 |
| [`PASSPORT-005`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L147-L149) | 0 | 1 | 1 | 0 |
| [`PASSPORT-006`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/initialize.js#L48-L63) | 0 | 1 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 0 | 29 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 19 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 19 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 19 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 19 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 19 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 19 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 19 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 0 | 1 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-009`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/multi-command.ts#L232-L242) | 0 | 0 | 0 | 1 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 0 | 0 | 20 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 4 | 4 | 0 |
| [`SOCKETIO-002`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket.ts#L235-L245) | 0 | 5 | 4 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 3 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 3 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 3 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 3 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 3 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 0 | 11 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 4 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 30 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 6 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 9 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 6 | 77 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.2 (rules cover 7.x), `helmet` 8.1.0 (rules cover 9.x), `ioredis` 5.10.0 (rules cover 6.x), `nodemailer` 8.0.1 (rules cover 10.x), `openai` 6.29.0 (rules cover 7.x), `redis` 5.11.0 (rules cover 6.x), `stripe` 22.0.2 (rules cover 23.x).
- **No matching code.** The rules for `cookie-parser` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/axios`, `@types/bcryptjs`, `@types/bull`, `@types/cookie-parser`, `@types/cors`, `@types/dompurify`, `@types/dotenv`, `@types/express`, `@types/express-rate-limit`, `@types/ioredis`, `@types/jsdom`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/node-cron`, `@types/nodemailer`, `@types/passport`, `@types/passport-google-oauth20`, `@types/sanitize-html`, `@types/socket.io`, `@types/streamifier`, `@types/uuid`, `bcryptjs`, `bull`, `cloudinary`, `dompurify`, `dotenv`, `express-rate-limit`, `jsdom`, `node-cron`, `nodemon`, `passport-google-oauth20`, `prisma`, `sanitize-html`, `streamifier`, `tsx`, `twilio`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Daniyal00001/Skill-Bridge-backend.git
cd Skill-Bridge-backend
git checkout c609cdfe931c7cf9fa37c95884fa4e8a707aa599
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

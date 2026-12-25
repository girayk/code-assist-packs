# renatobh83/server-fast

The scan reported 7 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [renatobh83/server-fast](https://github.com/renatobh83/server-fast) |
| Commit | [`569a573`](https://github.com/renatobh83/server-fast/tree/569a5737353f12ae96d2335433dfb474beb15513) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 384 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 259 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 7 | Code Assist found that the code breaks the rule |
| Passed | 117 | The code follows the rule |
| Open | 57 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 78 | The rule does not concern this place or the installed version |
| **Total** | **259** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [renatobh83__server-fast.csv](renatobh83__server-fast.csv).

## Findings

### 1. Warning: `SEQUELIZE-006`, 6 places

| | |
|---|---|
| Rule | `SEQUELIZE-006` ([source](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1050-L1061)) |
| Severity | Warning |
| Library | `sequelize` 6.37.7 |
| Review | Confirmed by reading the code |

**Problem.** Sequelize.literal() wraps its argument in a value that is not escaped, so the string is emitted into the SQL text verbatim; interpolating runtime input into it is a SQL injection sink.

**Fix.** Pass a constant fragment to literal() and bind runtime values, for example where: { id } or Sequelize.where(Sequelize.col('id'), Op.eq, id).

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

### 2. Warning: `SEQUELIZE-002`, 1 place

| | |
|---|---|
| Rule | `SEQUELIZE-002` ([source](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L605-L619)) |
| Severity | Warning |
| Library | `sequelize` 6.37.7 |
| Review | Confirmed by reading the code |

**Problem.** sequelize.query() sends the SQL text to the database as given: only values that arrive through options.replacements or options.bind are escaped. Runtime values interpolated into the string reach the server verbatim.

**Fix.** Use bind or replacements instead of interpolation, for example sequelize.query('SELECT * FROM users WHERE id = $1', { bind: [id] }).

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 31 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 26 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **57** | |

<details>
<summary>All 57 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-007` | [src/jobs/WebHooksAPI.ts:59](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/jobs/WebHooksAPI.ts#L59) | A condition decides whether axios#default.post runs |
| 2 | `AXIOS-007` | [src/jobs/WebHooksAPI.ts:63](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/jobs/WebHooksAPI.ts#L63) | A condition decides whether axios#default.post runs |
| 3 | `AXIOS-010` | [src/jobs/WebHooksAPI.ts:59](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/jobs/WebHooksAPI.ts#L59) | A condition decides whether axios#default.post runs |
| 4 | `AXIOS-010` | [src/jobs/WebHooksAPI.ts:63](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/jobs/WebHooksAPI.ts#L63) | A condition decides whether axios#default.post runs |
| 5 | `AXIOS-013` | [src/jobs/WebHooksAPI.ts:59](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/jobs/WebHooksAPI.ts#L59) | A condition decides whether axios#default.post runs |
| 6 | `AXIOS-013` | [src/jobs/WebHooksAPI.ts:63](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/jobs/WebHooksAPI.ts#L63) | A condition decides whether axios#default.post runs |
| 7 | `DATEFNS-008` | [src/services/IntegracoesServices/NFE/PDF/gerarPdf.ts:39](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/IntegracoesServices/NFE/PDF/gerarPdf.ts#L39) | A condition decides whether date-fns#format runs |
| 8 | `DATEFNS-008` | [src/services/IntegracoesServices/NFE/PDF/gerarPdf.ts:57](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/IntegracoesServices/NFE/PDF/gerarPdf.ts#L57) | A condition decides whether date-fns#format runs |
| 9 | `DATEFNS-008` | [src/services/IntegracoesServices/NFE/PDF/gerarPdf.ts:58](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/IntegracoesServices/NFE/PDF/gerarPdf.ts#L58) | A condition decides whether date-fns#format runs |
| 10 | `DATEFNS-009` | [src/services/IntegracoesServices/NFE/PDF/gerarPdf.ts:37](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/IntegracoesServices/NFE/PDF/gerarPdf.ts#L37) | A condition decides whether date-fns#parseISO runs |
| 11 | `DATEFNS-009` | [src/services/IntegracoesServices/NFE/PDF/gerarPdf.ts:55](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/IntegracoesServices/NFE/PDF/gerarPdf.ts#L55) | A condition decides whether date-fns#parseISO runs |
| 12 | `DATEFNS-009` | [src/services/Statistics/ContactsReportService.ts:94](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/Statistics/ContactsReportService.ts#L94) | A condition decides whether date-fns#parseISO runs |
| 13 | `DATEFNS-009` | [src/services/Statistics/ContactsReportService.ts:95](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/Statistics/ContactsReportService.ts#L95) | A condition decides whether date-fns#parseISO runs |
| 14 | `DATEFNS-009` | [src/services/Statistics/TicketsQueuesService.ts:82](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/Statistics/TicketsQueuesService.ts#L82) | A condition decides whether date-fns#parseISO runs |
| 15 | `DATEFNS-009` | [src/services/Statistics/TicketsQueuesService.ts:83](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/Statistics/TicketsQueuesService.ts#L83) | A condition decides whether date-fns#parseISO runs |
| 16 | `DATEFNS-011` | [src/services/WbotServices/Helpers/VerifyBusinessHours.ts:53](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/WbotServices/Helpers/VerifyBusinessHours.ts#L53) | A condition decides whether date-fns#parse runs |
| 17 | `DATEFNS-011` | [src/services/WbotServices/Helpers/VerifyBusinessHours.ts:54](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/WbotServices/Helpers/VerifyBusinessHours.ts#L54) | A condition decides whether date-fns#parse runs |
| 18 | `DATEFNS-011` | [src/services/WbotServices/Helpers/VerifyBusinessHours.ts:59](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/WbotServices/Helpers/VerifyBusinessHours.ts#L59) | A condition decides whether date-fns#parse runs |
| 19 | `DATEFNS-011` | [src/services/WbotServices/Helpers/VerifyBusinessHours.ts:60](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/WbotServices/Helpers/VerifyBusinessHours.ts#L60) | A condition decides whether date-fns#parse runs |
| 20 | `DATEFNS-011` | [src/services/WbotServices/Helpers/VerifyBusinessHoursFlow.ts:54](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/WbotServices/Helpers/VerifyBusinessHoursFlow.ts#L54) | A condition decides whether date-fns#parse runs |
| 21 | `DATEFNS-011` | [src/services/WbotServices/Helpers/VerifyBusinessHoursFlow.ts:55](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/WbotServices/Helpers/VerifyBusinessHoursFlow.ts#L55) | A condition decides whether date-fns#parse runs |
| 22 | `DATEFNS-011` | [src/services/WbotServices/Helpers/VerifyBusinessHoursFlow.ts:60](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/WbotServices/Helpers/VerifyBusinessHoursFlow.ts#L60) | A condition decides whether date-fns#parse runs |
| 23 | `DATEFNS-011` | [src/services/WbotServices/Helpers/VerifyBusinessHoursFlow.ts:61](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/WbotServices/Helpers/VerifyBusinessHoursFlow.ts#L61) | A condition decides whether date-fns#parse runs |
| 24 | `JWT-001` | [src/models/Whatsapp.ts:193](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/models/Whatsapp.ts#L193) | A condition decides whether jsonwebtoken#sign runs |
| 25 | `JWT-002` | [src/controller/ChatClientController.ts:32](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/controller/ChatClientController.ts#L32) | Unresolved argument of jsonwebtoken#sign |
| 26 | `JWT-002` | [src/models/Whatsapp.ts:193](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/models/Whatsapp.ts#L193) | A condition decides whether jsonwebtoken#sign runs |
| 27 | `JWT-002` | [src/services/ApiConfigServices/RenewApiConfigTokenService.ts:26](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/ApiConfigServices/RenewApiConfigTokenService.ts#L26) | Unresolved argument of jsonwebtoken#sign |
| 28 | `JWT-002` | [src/services/UserServices/SendPasswordResetService.ts:11](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/UserServices/SendPasswordResetService.ts#L11) | Unresolved argument of jsonwebtoken#default.sign |
| 29 | `JWT-003` | [src/routes/auxiliarRoutes.ts:35](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/routes/auxiliarRoutes.ts#L35) | Unresolved argument of jsonwebtoken#verify |
| 30 | `JWT-003` | [src/routes/chatClientRoutes.ts:35](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/routes/chatClientRoutes.ts#L35) | Unresolved argument of jsonwebtoken#verify |
| 31 | `JWT-003` | [src/routes/chatClientRoutes.ts:65](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/routes/chatClientRoutes.ts#L65) | Unresolved argument of jsonwebtoken#verify |
| 32 | `JWT-003` | [src/services/AuthServices/ValidTokenResetSenha.ts:9](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/AuthServices/ValidTokenResetSenha.ts#L9) | Unresolved argument of jsonwebtoken#verify |
| 33 | `JWT-003` | [src/utils/decodeTokenSocket.ts:48](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/utils/decodeTokenSocket.ts#L48) | Unresolved argument of jsonwebtoken#verify |
| 34 | `JWT-004` | [src/services/AuthServices/ValidTokenResetSenha.ts:9](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/AuthServices/ValidTokenResetSenha.ts#L9) | Unresolved argument of jsonwebtoken#verify |
| 35 | `JWT-004` | [src/utils/decodeTokenSocket.ts:48](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/utils/decodeTokenSocket.ts#L48) | Unresolved argument of jsonwebtoken#verify |
| 36 | `JWT-006` | [src/models/Whatsapp.ts:193](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/models/Whatsapp.ts#L193) | A condition decides whether jsonwebtoken#sign runs |
| 37 | `JWT-007` | [src/models/Whatsapp.ts:193](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/models/Whatsapp.ts#L193) | A condition decides whether jsonwebtoken#sign runs |
| 38 | `JWT-008` | [src/models/Whatsapp.ts:193](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/models/Whatsapp.ts#L193) | A condition decides whether jsonwebtoken#sign runs |
| 39 | `JWT-011` | [src/models/Whatsapp.ts:193](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/models/Whatsapp.ts#L193) | A condition decides whether jsonwebtoken#sign runs |
| 40 | `JWT-012` | [src/models/Whatsapp.ts:193](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/models/Whatsapp.ts#L193) | A condition decides whether jsonwebtoken#sign runs |
| 41 | `JWT-015` | [src/models/Whatsapp.ts:193](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/models/Whatsapp.ts#L193) | A condition decides whether jsonwebtoken#sign runs |
| 42 | `SEQUELIZE-002` | [src/services/Statistics/DashTicketsAndTimes.ts:145](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/Statistics/DashTicketsAndTimes.ts#L145) | Unresolved argument of sequelize#Sequelize |
| 43 | `SEQUELIZE-002` | [src/services/Statistics/DashTicketsChannels.ts:45](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/Statistics/DashTicketsChannels.ts#L45) | Unresolved argument of sequelize#Sequelize |
| 44 | `SEQUELIZE-002` | [src/services/Statistics/DashTicketsEvolutionByPeriod.ts:68](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/Statistics/DashTicketsEvolutionByPeriod.ts#L68) | Unresolved argument of sequelize#Sequelize |
| 45 | `SEQUELIZE-002` | [src/services/Statistics/DashTicketsEvolutionChannels.ts:74](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/Statistics/DashTicketsEvolutionChannels.ts#L74) | Unresolved argument of sequelize#Sequelize |
| 46 | `SEQUELIZE-002` | [src/services/Statistics/DashTicketsPerUsersDetail.ts:65](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/Statistics/DashTicketsPerUsersDetail.ts#L65) | Unresolved argument of sequelize#Sequelize |
| 47 | `SEQUELIZE-002` | [src/services/Statistics/DashTicketsQueue.ts:47](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/Statistics/DashTicketsQueue.ts#L47) | Unresolved argument of sequelize#Sequelize |
| 48 | `SEQUELIZE-008` | [src/services/ContactServices/ListContactsService.ts:69](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/ContactServices/ListContactsService.ts#L69) | Cannot verify sequelize#Sequelize replacements |
| 49 | `SEQUELIZE-008` | [src/services/Statistics/DashTicketsAndTimes.ts:145](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/Statistics/DashTicketsAndTimes.ts#L145) | Cannot verify sequelize#Sequelize replacements |
| 50 | `SEQUELIZE-008` | [src/services/Statistics/DashTicketsChannels.ts:45](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/Statistics/DashTicketsChannels.ts#L45) | Cannot verify sequelize#Sequelize replacements |
| 51 | `SEQUELIZE-008` | [src/services/Statistics/DashTicketsEvolutionByPeriod.ts:68](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/Statistics/DashTicketsEvolutionByPeriod.ts#L68) | Cannot verify sequelize#Sequelize replacements |
| 52 | `SEQUELIZE-008` | [src/services/Statistics/DashTicketsEvolutionChannels.ts:74](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/Statistics/DashTicketsEvolutionChannels.ts#L74) | Cannot verify sequelize#Sequelize replacements |
| 53 | `SEQUELIZE-008` | [src/services/Statistics/DashTicketsPerUsersDetail.ts:65](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/Statistics/DashTicketsPerUsersDetail.ts#L65) | Cannot verify sequelize#Sequelize replacements |
| 54 | `SEQUELIZE-008` | [src/services/Statistics/DashTicketsQueue.ts:47](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/services/Statistics/DashTicketsQueue.ts#L47) | Cannot verify sequelize#Sequelize replacements |
| 55 | `SEQUELIZE-009` | [src/database/db.ts:5](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/database/db.ts#L5) | Cannot verify sequelize#Sequelize dialect |
| 56 | `SEQUELIZE-010` | [src/database/db.ts:5](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/database/db.ts#L5) | Cannot verify sequelize#Sequelize timezone |
| 57 | `YUP-002` | [src/controller/TenantController.ts:27](https://github.com/renatobh83/server-fast/blob/569a5737353f12ae96d2335433dfb474beb15513/src/controller/TenantController.ts#L27) | Unresolved argument of yup#array |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `jsonwebtoken` | 9.0.2 | 0 | 45 | 18 | 25 |
| `sequelize` | 6.37.7 | 7 | 22 | 15 | 2 |
| `axios` | 1.13.2 | 0 | 34 | 6 | 5 |
| `date-fns` | 4.1.0 | 0 | 11 | 17 | 0 |
| `ioredis` | 5.8.2 | 0 | 0 | 0 | 27 |
| `yup` | 1.7.1 | 0 | 0 | 1 | 10 |
| `nodemailer` | 7.0.10 | 0 | 0 | 0 | 7 |
| `fastify` | 5.6.2 | 0 | 5 | 0 | 0 |
| `bullmq` | 5.63.1 | 0 | 0 | 0 | 2 |
| `pg` | 8.16.3 | 0 | 0 | 0 | 0 |
| `socket.io` | 4.8.1 | 0 | 0 | 0 | 0 |
| **Total** | | **7** | **117** | **57** | **78** |

<details>
<summary>Results by rule (65 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 5 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 19 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 2 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 2 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 2 | 1 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 1 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 5 | 3 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 6 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 1 | 0 | 0 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 1 | 8 | 0 |
| [`DATEFNS-016`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/isMatch/index.ts#L304-L310) | 0 | 4 | 0 | 0 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 0 | 0 |
| [`FASTIFY-010`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/decorate.js#L115-L129) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 21 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 5 | 1 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 2 | 4 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 5 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 3 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 5 | 1 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 5 | 1 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 5 | 1 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 5 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 5 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 5 | 1 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 5 | 1 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 5 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 5 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 5 | 1 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 5 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 5 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-002`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L605-L619) | 1 | 1 | 6 | 0 |
| [`SEQUELIZE-003`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L535-L540) | 0 | 8 | 0 | 0 |
| [`SEQUELIZE-004`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1178-L1189) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-006`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1050-L1061) | 6 | 4 | 0 | 0 |
| [`SEQUELIZE-007`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L607-L609) | 0 | 7 | 0 | 1 |
| [`SEQUELIZE-008`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L585-L591) | 0 | 0 | 7 | 1 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 1 | 0 |
| [`YUP-002`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/array.ts#L193-L198) | 0 | 0 | 1 | 0 |
| [`YUP-003`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L790-L796) | 0 | 0 | 0 | 5 |
| [`YUP-005`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L782-L784) | 0 | 0 | 0 | 5 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `bullmq` 5.63.1 (rules cover 6.x), `ioredis` 5.8.2 (rules cover 6.x), `nodemailer` 7.0.10 (rules cover 10.x).
- **No matching code.** The rules for `pg`, `socket.io` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 49 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@bull-board/api`, `@bull-board/fastify`, `@fastify/compress`, `@fastify/cookie`, `@fastify/cors`, `@fastify/csrf-protection`, `@fastify/env`, `@fastify/express`, `@fastify/formbody`, `@fastify/helmet`, `@fastify/jwt`, `@fastify/multipart`, `@fastify/rate-limit`, `@fastify/static`, `@lokalise/fastify-bullboard-plugin`, `@types/crypto-js`, `@types/jsonwebtoken`, `@types/mime-types`, `@types/node-forge`, `@types/nodemailer`, `@types/pdfkit`, `@types/xml2js`, `bcryptjs`, `cross-env`, `crypto-js`, `dotenv`, `fastify-multipart`, `fastify-redis`, `fastify-socket.io`, `form-data`, `fuse.js`, `https-proxy-agent`, `i`, `mime-types`, `nanoid`, `node-forge`, `npm`, `pdfkit`, `sequelize-typescript`, `soap`, `telegraf`, `ts-node`, `tsc-watch`, `typescript`, `wbotconnect`, `winston`, `xml-crypto`, `xml2js`, `xss`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/renatobh83/server-fast.git
cd server-fast
git checkout 569a5737353f12ae96d2335433dfb474beb15513
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# Apu-Emdad/npm-sentinel-api

The scan reported no problems. 70 of the 542 checks stayed open.

| | |
|---|---|
| Project | [Apu-Emdad/npm-sentinel-api](https://github.com/Apu-Emdad/npm-sentinel-api), "npm package risk scanner: static analysis of npm packages with explained risk scores" |
| Commit | [`6fd5a16`](https://github.com/Apu-Emdad/npm-sentinel-api/tree/6fd5a16777c1591842fea05e5ecb286cf648266d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 97 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 542 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 453 | The code follows the rule |
| Open | 70 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 19 | The rule does not concern this place or the installed version |
| **Total** | **542** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Apu-Emdad__npm-sentinel-api.csv](Apu-Emdad__npm-sentinel-api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 29 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 27 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 14 | Another function builds it. |
| **Total** | **70** | |

<details>
<summary>All 70 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-006` | [libs/analyzer/registry/registry.service.ts:133](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/analyzer/registry/registry.service.ts#L133) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 2 | `AXIOS-009` | [libs/analyzer/registry/registry.service.ts:133](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/analyzer/registry/registry.service.ts#L133) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 3 | `AXIOS-012` | [libs/analyzer/registry/registry.service.ts:133](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/analyzer/registry/registry.service.ts#L133) | Cannot verify axios#default.get validateStatus |
| 4 | `NEST-DI-002` | [apps/api/src/app.setup.ts:10](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/app.setup.ts#L10) | Unresolved lookup lifetime |
| 5 | `NEST-DI-003` | [apps/api/src/app.setup.ts:10](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/app.setup.ts#L10) | Unresolved lookup lifetime |
| 6 | `NEST-DI-006` | [apps/api/src/common/guards/auth.guard.ts:25](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/common/guards/auth.guard.ts#L25) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [apps/api/src/common/guards/auth.guard.ts:26](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/common/guards/auth.guard.ts#L26) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [apps/api/src/common/guards/roles.guard.ts:15](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/common/guards/roles.guard.ts#L15) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [apps/api/src/modules/auth/auth.controller.ts:26](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/modules/auth/auth.controller.ts#L26) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [apps/api/src/modules/auth/email-token.service.ts:40](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/modules/auth/email-token.service.ts#L40) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [apps/api/src/modules/scans/scan-rate-limit.guard.ts:25](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/modules/scans/scan-rate-limit.guard.ts#L25) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [apps/api/src/modules/scans/scans.service.ts:79](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/modules/scans/scans.service.ts#L79) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [libs/common/error-logger/error-logger.service.ts:17](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/common/error-logger/error-logger.service.ts#L17) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [libs/common/interceptors/error-message.interceptor.ts:26](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/common/interceptors/error-message.interceptor.ts#L26) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [libs/infra/mail/mail.service.ts:22](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/mail/mail.service.ts#L22) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [libs/infra/prisma/prisma.service.ts:13](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/prisma/prisma.service.ts#L13) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [libs/infra/prisma/prisma.service.ts:13](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/prisma/prisma.service.ts#L13) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [libs/infra/redis/redis.service.ts:9](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/redis/redis.service.ts#L9) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [libs/infra/token/token.service.ts:28](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/token/token.service.ts#L28) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [libs/infra/token/token.service.ts:30](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/token/token.service.ts#L30) | Unsupported or implicit key |
| 21 | `NEST-DI-009` | [apps/api/src/common/guards/auth.guard.ts:25](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/common/guards/auth.guard.ts#L25) | Unsupported or implicit key |
| 22 | `NEST-DI-009` | [apps/api/src/common/guards/auth.guard.ts:26](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/common/guards/auth.guard.ts#L26) | Unsupported or implicit key |
| 23 | `NEST-DI-009` | [apps/api/src/common/guards/roles.guard.ts:15](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/common/guards/roles.guard.ts#L15) | Unsupported or implicit key |
| 24 | `NEST-DI-009` | [apps/api/src/modules/scans/scans.service.ts:79](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/modules/scans/scans.service.ts#L79) | Unsupported or implicit key |
| 25 | `NEST-DI-009` | [libs/common/interceptors/error-message.interceptor.ts:26](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/common/interceptors/error-message.interceptor.ts#L26) | Unsupported or implicit key |
| 26 | `NEST-JWT-001` | [libs/infra/token/token.service.ts:44](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/token/token.service.ts#L44) | Unresolved payload or options |
| 27 | `NEST-JWT-001` | [libs/infra/token/token.service.ts:48](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/token/token.service.ts#L48) | Unresolved payload or options |
| 28 | `NEST-MOD-001` | [apps/api/src/app.module.ts:22](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/app.module.ts#L22) | Unresolved import marker |
| 29 | `NEST-MOD-001` | [apps/api/src/modules/scans/scans.module.ts:12](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/modules/scans/scans.module.ts#L12) | Unresolved import marker |
| 30 | `NEST-MOD-001` | [apps/worker/src/worker-app.module.ts:15](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/worker/src/worker-app.module.ts#L15) | Unresolved import marker |
| 31 | `NEST-MOD-001` | [apps/worker/src/worker.module.ts:17](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/worker/src/worker.module.ts#L17) | Unresolved import marker |
| 32 | `NEST-MOD-001` | [libs/infra/queue/queue.module.ts:14](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/queue/queue.module.ts#L14) | Unresolved import marker |
| 33 | `NEST-MOD-001` | [libs/infra/queue/queue.module.ts:14](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/queue/queue.module.ts#L14) | Unresolved import marker |
| 34 | `NEST-MOD-001` | [libs/infra/token/token.module.ts:16](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/token/token.module.ts#L16) | Unresolved import marker |
| 35 | `NEST-MOD-002` | [apps/api/src/app.module.ts:22](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/app.module.ts#L22) | Unresolved import marker |
| 36 | `NEST-MOD-002` | [apps/api/src/modules/scans/scans.module.ts:12](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/modules/scans/scans.module.ts#L12) | Unresolved import marker |
| 37 | `NEST-MOD-002` | [apps/worker/src/worker-app.module.ts:15](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/worker/src/worker-app.module.ts#L15) | Unresolved import marker |
| 38 | `NEST-MOD-002` | [apps/worker/src/worker.module.ts:17](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/worker/src/worker.module.ts#L17) | Unresolved import marker |
| 39 | `NEST-MOD-002` | [libs/infra/queue/queue.module.ts:14](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/queue/queue.module.ts#L14) | Unresolved import marker |
| 40 | `NEST-MOD-002` | [libs/infra/queue/queue.module.ts:14](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/queue/queue.module.ts#L14) | Unresolved import marker |
| 41 | `NEST-MOD-002` | [libs/infra/token/token.module.ts:16](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/token/token.module.ts#L16) | Unresolved import marker |
| 42 | `NEST-MOD-003` | [apps/api/src/app.module.ts:22](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/app.module.ts#L22) | Unresolved import marker |
| 43 | `NEST-MOD-003` | [apps/api/src/modules/scans/scans.module.ts:12](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/modules/scans/scans.module.ts#L12) | Unresolved import marker |
| 44 | `NEST-MOD-003` | [apps/worker/src/worker-app.module.ts:15](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/worker/src/worker-app.module.ts#L15) | Unresolved import marker |
| 45 | `NEST-MOD-003` | [apps/worker/src/worker.module.ts:17](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/worker/src/worker.module.ts#L17) | Unresolved import marker |
| 46 | `NEST-MOD-003` | [libs/infra/queue/queue.module.ts:14](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/queue/queue.module.ts#L14) | Unresolved import marker |
| 47 | `NEST-MOD-003` | [libs/infra/queue/queue.module.ts:14](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/queue/queue.module.ts#L14) | Unresolved import marker |
| 48 | `NEST-MOD-003` | [libs/infra/token/token.module.ts:16](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/token/token.module.ts#L16) | Unresolved import marker |
| 49 | `NEST-MOD-004` | [apps/api/src/app.module.ts:22](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/app.module.ts#L22) | Unresolved collection entry |
| 50 | `NEST-MOD-004` | [apps/api/src/modules/scans/scans.module.ts:12](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/modules/scans/scans.module.ts#L12) | Unresolved collection entry |
| 51 | `NEST-MOD-004` | [apps/worker/src/worker-app.module.ts:15](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/worker/src/worker-app.module.ts#L15) | Unresolved collection entry |
| 52 | `NEST-MOD-004` | [apps/worker/src/worker.module.ts:17](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/worker/src/worker.module.ts#L17) | Unresolved collection entry |
| 53 | `NEST-MOD-004` | [libs/infra/queue/queue.module.ts:14](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/queue/queue.module.ts#L14) | Unresolved collection entry |
| 54 | `NEST-MOD-004` | [libs/infra/queue/queue.module.ts:14](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/queue/queue.module.ts#L14) | Unresolved collection entry |
| 55 | `NEST-MOD-004` | [libs/infra/token/token.module.ts:16](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/token/token.module.ts#L16) | Unresolved collection entry |
| 56 | `NEST-MOD-005` | [apps/api/src/app.module.ts:22](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/app.module.ts#L22) | Unresolved collection entry |
| 57 | `NEST-MOD-005` | [apps/api/src/modules/scans/scans.module.ts:12](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/modules/scans/scans.module.ts#L12) | Unresolved collection entry |
| 58 | `NEST-MOD-005` | [apps/worker/src/worker-app.module.ts:15](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/worker/src/worker-app.module.ts#L15) | Unresolved collection entry |
| 59 | `NEST-MOD-005` | [apps/worker/src/worker.module.ts:17](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/worker/src/worker.module.ts#L17) | Unresolved collection entry |
| 60 | `NEST-MOD-005` | [libs/infra/queue/queue.module.ts:14](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/queue/queue.module.ts#L14) | Unresolved collection entry |
| 61 | `NEST-MOD-005` | [libs/infra/queue/queue.module.ts:14](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/queue/queue.module.ts#L14) | Unresolved collection entry |
| 62 | `NEST-MOD-005` | [libs/infra/token/token.module.ts:16](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/token/token.module.ts#L16) | Unresolved collection entry |
| 63 | `NEST-QUEUE-001` | [apps/worker/src/scan.processor.ts:48](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/worker/src/scan.processor.ts#L48) | Unresolved participant shape |
| 64 | `NEST-QUEUE-004` | [apps/api/src/modules/scans/scans.service.ts:79](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/modules/scans/scans.service.ts#L79) | Unresolved token in InjectQueue |
| 65 | `NEST-REFLECTOR-001` | [apps/api/src/common/guards/auth.guard.ts:31](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/common/guards/auth.guard.ts#L31) | Unresolved argument of @nestjs/core#Reflector |
| 66 | `NEST-REFLECTOR-001` | [apps/api/src/common/guards/roles.guard.ts:18](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/common/guards/roles.guard.ts#L18) | Unresolved argument of @nestjs/core#Reflector |
| 67 | `NEST-REFLECTOR-001` | [libs/common/interceptors/error-message.interceptor.ts:30](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/common/interceptors/error-message.interceptor.ts#L30) | Unresolved argument of @nestjs/core#Reflector |
| 68 | `NEST-TEST-001` | [apps/api/src/health/health.controller.spec.ts:13](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/health/health.controller.spec.ts#L13) | Unresolved lookup lifetime |
| 69 | `NEST-TEST-001` | [apps/api/src/health/health.controller.spec.ts:13](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/apps/api/src/health/health.controller.spec.ts#L13) | Unresolved lookup lifetime |
| 70 | `NODEMAILER-009` | [libs/infra/mail/mail.service.ts:25](https://github.com/Apu-Emdad/npm-sentinel-api/blob/6fd5a16777c1591842fea05e5ecb286cf648266d/libs/infra/mail/mail.service.ts#L25) | Cannot verify nodemailer#createTransport secure |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.1 | 0 | 247 | 0 | 0 |
| `@nestjs/core` | 12.1.3 | 0 | 175 | 60 | 4 |
| `@nestjs/jwt` | 12.0.3 | 0 | 2 | 2 | 8 |
| `@prisma/client` | 7.10.1 | 0 | 8 | 0 | 0 |
| `nodemailer` | 10.3.1 | 0 | 4 | 1 | 3 |
| `@nestjs/config` | 12.0.1 | 0 | 4 | 0 | 2 |
| `@nestjs/bullmq` | 12.0.0 | 0 | 3 | 2 | 0 |
| `@nestjs/testing` | 12.1.3 | 0 | 3 | 2 | 0 |
| `axios` | 1.21.0 | 0 | 1 | 3 | 0 |
| `@nestjs/swagger` | 12.0.2 | 0 | 1 | 0 | 1 |
| `@nestjs/cli` | 12.0.8 | 0 | 1 | 0 | 0 |
| `bullmq` | 6.5.1 | 0 | 1 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `ioredis` | 6.0.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.4 | 0 | 1 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 1 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **453** | **70** | **19** |

<details>
<summary>Results by rule (68 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 1 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 0 |
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 2 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 4 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 21 | 15 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 31 | 5 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 2 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 2 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 2 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 2 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 8 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 15 | 7 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 15 | 7 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 15 | 7 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 15 | 7 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 15 | 7 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 20 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 4 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 10 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 4 | 0 | 0 |
| [`NEST-QUEUE-001`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.explorer.ts#L112-L113) | 0 | 0 | 1 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 0 | 1 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 2 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 3 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 3 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 35 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 121 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 35 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 55 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 29 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@prisma/adapter-pg`, `@types/cookie-parser`, `@types/express`, `@types/node`, `@types/nodemailer`, `@types/semver`, `@types/supertest`, `@types/tar-stream`, `@vitest/coverage-v8`, `argon2`, `class-transformer`, `class-validator`, `concurrently`, `dayjs`, `dotenv`, `npm-high-impact`, `oxlint`, `oxlint-tsgolint`, `prettier`, `prisma`, `reflect-metadata`, `semver`, `source-map-support`, `tar-stream`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Apu-Emdad/npm-sentinel-api.git
cd npm-sentinel-api
git checkout 6fd5a16777c1591842fea05e5ecb286cf648266d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

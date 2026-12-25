# geniro-io/geniro

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [geniro-io/geniro](https://github.com/geniro-io/geniro) |
| Commit | [`23cc82d`](https://github.com/geniro-io/geniro/tree/23cc82d713fcf6f097963a1039bd5e8efac2ce5f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,146 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4,660 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 2,813 | The code follows the rule |
| Open | 53 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,793 | The rule does not concern this place or the installed version |
| **Total** | **4,660** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [geniro-io__geniro.csv.gz](geniro-io__geniro.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 1 place

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by reading the code |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The place</summary>

- [packages/http-server/src/interceptors/zod-response.interceptor.ts:12](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/http-server/src/interceptors/zod-response.interceptor.ts#L12)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 43 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| **Total** | **53** | |

<details>
<summary>All 53 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [apps/web/src/components/ui/date-range-filter.tsx:142](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/web/src/components/ui/date-range-filter.tsx#L142) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [apps/web/src/components/ui/date-range-filter.tsx:145](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/web/src/components/ui/date-range-filter.tsx#L145) | A condition decides whether date-fns#format runs |
| 3 | `DATEFNS-015` | [apps/web/src/components/ui/graph-card.tsx:109](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/web/src/components/ui/graph-card.tsx#L109) | A condition decides whether date-fns#formatDistanceToNow runs |
| 4 | `DATEFNS-015` | [apps/web/src/components/ui/project-card.tsx:115](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/web/src/components/ui/project-card.tsx#L115) | Unresolved argument of date-fns#formatDistanceToNow |
| 5 | `DATEFNS-015` | [apps/web/src/pages/chats/components/ThreadRuntimeSidebar.tsx:152](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/web/src/pages/chats/components/ThreadRuntimeSidebar.tsx#L152) | Unresolved argument of date-fns#formatDistanceToNow |
| 6 | `DATEFNS-015` | [apps/web/src/pages/chats/components/ThreadRuntimeSidebar.tsx:171](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/web/src/pages/chats/components/ThreadRuntimeSidebar.tsx#L171) | A condition decides whether date-fns#formatDistanceToNow runs |
| 7 | `DATEFNS-015` | [apps/web/src/pages/knowledge/list.tsx:691](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/web/src/pages/knowledge/list.tsx#L691) | A condition decides whether date-fns#formatDistanceToNow runs |
| 8 | `DATEFNS-015` | [apps/web/src/pages/knowledge/list.tsx:754](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/web/src/pages/knowledge/list.tsx#L754) | A condition decides whether date-fns#formatDistanceToNow runs |
| 9 | `DATEFNS-015` | [apps/web/src/pages/memory/MemoryEntriesTable.tsx:111](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/web/src/pages/memory/MemoryEntriesTable.tsx#L111) | Unresolved argument of date-fns#formatDistanceToNow |
| 10 | `DATEFNS-015` | [apps/web/src/pages/storybook/page.tsx:4085](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/web/src/pages/storybook/page.tsx#L4085) | Unresolved argument of date-fns#formatDistanceToNow |
| 11 | `JWT-002` | [apps/api/src/v1/git-auth/services/github-app.service.ts:51](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/api/src/v1/git-auth/services/github-app.service.ts#L51) | Unresolved argument of jsonwebtoken#default.sign |
| 12 | `NEST-MIKRO-001` | [packages/mikroorm/src/mikroorm.module.ts:8](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/mikroorm/src/mikroorm.module.ts#L8) | Unresolved argument of @mikro-orm/nestjs#MikroOrmModule.forRoot |
| 13 | `PG-004` | [apps/api/src/\_\_tests\_\_/integration/global-setup.ts:290](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/api/src/__tests__/integration/global-setup.ts#L290) | Unresolved condition argument of pg#Client |
| 14 | `PG-004` | [apps/api/src/\_\_tests\_\_/integration/global-setup.ts:291](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/api/src/__tests__/integration/global-setup.ts#L291) | Unresolved condition argument of pg#Client |
| 15 | `PG-004` | [apps/api/src/\_\_tests\_\_/integration/global-setup.ts:323](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/api/src/__tests__/integration/global-setup.ts#L323) | Unresolved condition argument of pg#Client |
| 16 | `PG-006` | [apps/api/src/\_\_tests\_\_/integration/global-setup.ts:290](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/api/src/__tests__/integration/global-setup.ts#L290) | Unresolved argument of pg#Client |
| 17 | `PG-006` | [apps/api/src/\_\_tests\_\_/integration/global-setup.ts:291](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/api/src/__tests__/integration/global-setup.ts#L291) | Unresolved argument of pg#Client |
| 18 | `PG-006` | [apps/api/src/\_\_tests\_\_/integration/global-setup.ts:323](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/api/src/__tests__/integration/global-setup.ts#L323) | Unresolved argument of pg#Client |
| 19 | `PG-008` | [apps/api/src/\_\_tests\_\_/integration/global-setup.ts:290](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/api/src/__tests__/integration/global-setup.ts#L290) | Cannot verify pg#Client text |
| 20 | `PG-008` | [apps/api/src/\_\_tests\_\_/integration/global-setup.ts:291](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/api/src/__tests__/integration/global-setup.ts#L291) | Cannot verify pg#Client text |
| 21 | `PG-008` | [apps/api/src/\_\_tests\_\_/integration/global-setup.ts:323](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/api/src/__tests__/integration/global-setup.ts#L323) | Cannot verify pg#Client text |
| 22 | `PG-010` | [apps/api/src/\_\_tests\_\_/integration/global-setup.ts:290](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/api/src/__tests__/integration/global-setup.ts#L290) | Unresolved condition argument of pg#Client |
| 23 | `PG-010` | [apps/api/src/\_\_tests\_\_/integration/global-setup.ts:291](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/api/src/__tests__/integration/global-setup.ts#L291) | Unresolved condition argument of pg#Client |
| 24 | `PG-010` | [apps/api/src/\_\_tests\_\_/integration/global-setup.ts:323](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/api/src/__tests__/integration/global-setup.ts#L323) | Unresolved condition argument of pg#Client |
| 25 | `PG-011` | [apps/api/src/\_\_tests\_\_/integration/global-setup.ts:280](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/api/src/__tests__/integration/global-setup.ts#L280) | Cannot verify pg#Client sslnegotiation |
| 26 | `PG-011` | [apps/api/src/\_\_tests\_\_/integration/global-setup.ts:310](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/api/src/__tests__/integration/global-setup.ts#L310) | Cannot verify pg#Client sslnegotiation |
| 27 | `PINO-001` | [packages/common/src/logger/base-logger.ts:41](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/common/src/logger/base-logger.ts#L41) | Cannot verify pino#default prettyPrint |
| 28 | `PINO-001` | [packages/common/src/logger/base-logger.ts:42](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/common/src/logger/base-logger.ts#L42) | Cannot verify pino#default prettyPrint |
| 29 | `PINO-002` | [packages/common/src/logger/base-logger.ts:41](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/common/src/logger/base-logger.ts#L41) | Cannot verify pino#default customLevels |
| 30 | `PINO-002` | [packages/common/src/logger/base-logger.ts:42](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/common/src/logger/base-logger.ts#L42) | Cannot verify pino#default customLevels |
| 31 | `PINO-003` | [packages/common/src/logger/base-logger.ts:41](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/common/src/logger/base-logger.ts#L41) | Cannot verify pino#default transport |
| 32 | `PINO-007` | [packages/common/src/logger/base-logger.ts:41](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/common/src/logger/base-logger.ts#L41) | Cannot verify pino#default transport.targets |
| 33 | `PINO-007` | [packages/common/src/logger/base-logger.ts:42](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/common/src/logger/base-logger.ts#L42) | Cannot verify pino#default transport.targets |
| 34 | `PINO-009` | [packages/common/src/logger/base-logger.ts:41](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/common/src/logger/base-logger.ts#L41) | Cannot verify pino#default mixin |
| 35 | `PINO-009` | [packages/common/src/logger/base-logger.ts:42](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/common/src/logger/base-logger.ts#L42) | Cannot verify pino#default mixin |
| 36 | `PINO-010` | [packages/common/src/logger/base-logger.ts:41](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/common/src/logger/base-logger.ts#L41) | Cannot verify pino#default levelComparison |
| 37 | `PINO-010` | [packages/common/src/logger/base-logger.ts:42](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/common/src/logger/base-logger.ts#L42) | Cannot verify pino#default levelComparison |
| 38 | `PINO-011` | [packages/common/src/logger/base-logger.ts:41](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/common/src/logger/base-logger.ts#L41) | Cannot verify pino#default redact.paths |
| 39 | `PINO-011` | [packages/common/src/logger/base-logger.ts:42](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/common/src/logger/base-logger.ts#L42) | Cannot verify pino#default redact.paths |
| 40 | `RHF-001` | [apps/web/src/components/ui/form.tsx:38](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/web/src/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller render |
| 41 | `RHF-010` | [apps/web/src/components/ui/form.tsx:38](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/web/src/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller name |
| 42 | `SOCKETIO-001` | [apps/api/src/v1/notification-handlers/gateways/socket.gateway.ts:183](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/api/src/v1/notification-handlers/gateways/socket.gateway.ts#L183) | Unresolved argument of socket.io#Server |
| 43 | `SOCKETIO-001` | [apps/api/src/v1/notification-handlers/gateways/socket.gateway.ts:187](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/api/src/v1/notification-handlers/gateways/socket.gateway.ts#L187) | Unresolved argument of socket.io#Server |
| 44 | `SOCKETIO-001` | [apps/api/src/v1/notification-handlers/gateways/socket.gateway.ts:191](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/apps/api/src/v1/notification-handlers/gateways/socket.gateway.ts#L191) | Unresolved argument of socket.io#Server |
| 45 | `ZOD-015` | [packages/claude-bridge/src/json-schema-to-zod.ts:51](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/claude-bridge/src/json-schema-to-zod.ts#L51) | Unresolved argument of zod#z.union |
| 46 | `ZOD-015` | [packages/claude-bridge/src/json-schema-to-zod.ts:95](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/claude-bridge/src/json-schema-to-zod.ts#L95) | A condition decides whether zod#z.union runs |
| 47 | `ZOD-015` | [packages/claude-bridge/src/json-schema-to-zod.ts:106](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/claude-bridge/src/json-schema-to-zod.ts#L106) | A condition decides whether zod#z.union runs |
| 48 | `ZOD-027` | [packages/claude-bridge/src/json-schema-to-zod.spec.ts:20](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/claude-bridge/src/json-schema-to-zod.spec.ts#L20) | Unresolved argument of zod#z.object |
| 49 | `ZOD-027` | [packages/claude-bridge/src/json-schema-to-zod.spec.ts:23](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/claude-bridge/src/json-schema-to-zod.spec.ts#L23) | Unresolved argument of zod#z.object |
| 50 | `ZOD-027` | [packages/claude-bridge/src/json-schema-to-zod.spec.ts:26](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/claude-bridge/src/json-schema-to-zod.spec.ts#L26) | Unresolved argument of zod#z.object |
| 51 | `ZOD-027` | [packages/claude-bridge/src/json-schema-to-zod.spec.ts:29](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/claude-bridge/src/json-schema-to-zod.spec.ts#L29) | Unresolved argument of zod#z.object |
| 52 | `ZOD-029` | [packages/claude-bridge/src/json-schema-to-zod.ts:29](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/claude-bridge/src/json-schema-to-zod.ts#L29) | A condition decides whether zod#z.enum runs |
| 53 | `ZOD-031` | [packages/http-server/src/interceptors/zod-response.interceptor.ts:42](https://github.com/geniro-io/geniro/blob/23cc82d713fcf6f097963a1039bd5e8efac2ce5f/packages/http-server/src/interceptors/zod-response.interceptor.ts#L42) | A condition decides whether zod#default.array runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 4.1.8 | 0 | 0 | 0 | 1,331 |
| `zod` | 4.4.3 | 0 | 1,269 | 9 | 0 |
| `react` | 19.2.7 | 0 | 740 | 0 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 442 | 0 | 111 |
| `@testing-library/user-event` | 14.6.1 | 0 | 261 | 0 | 0 |
| `@nestjs/testing` | 11.1.24 | 0 | 0 | 0 | 129 |
| `ioredis` | 5.9.3 | 0 | 0 | 0 | 77 |
| `bullmq` | 5.78.0 | 0 | 0 | 0 | 60 |
| `axios` | 1.17.0 | 0 | 24 | 0 | 20 |
| `pg` | 8.21.0 | 0 | 25 | 14 | 4 |
| `@nestjs/throttler` | 6.5.0 | 0 | 34 | 0 | 0 |
| `helmet` | 8.2.0 | 0 | 0 | 0 | 14 |
| `pino` | 10.3.1 | 0 | 0 | 13 | 1 |
| `date-fns` | 4.4.0 | 0 | 3 | 10 | 0 |
| `jose` | 5.10.0 | 0 | 0 | 0 | 13 |
| `@nestjs/websockets` | 11.1.24 | 0 | 0 | 0 | 10 |
| `jsonwebtoken` | 9.0.3 | 0 | 7 | 1 | 0 |
| `@nestjs/event-emitter` | 3.1.0 | 0 | 0 | 0 | 7 |
| `@vitejs/plugin-react` | 6.0.2 | 0 | 5 | 0 | 2 |
| `openai` | 6.42.0 | 0 | 0 | 0 | 5 |
| `@nestjs/config` | 4.0.4 | 0 | 0 | 0 | 3 |
| `@nestjs/core` | 11.1.24 | 0 | 0 | 0 | 3 |
| `react-hook-form` | 7.77.0 | 0 | 1 | 2 | 0 |
| `socket.io` | 4.8.3 | 0 | 0 | 3 | 0 |
| `@mikro-orm/nestjs` | 7.0.2 | 0 | 0 | 1 | 0 |
| `@nestjs/swagger` | 11.4.4 | 0 | 0 | 0 | 1 |
| `@sentry/node` | 10.56.0 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.2.7 | 0 | 1 | 0 | 0 |
| `react-router` | 7.17.0 | 0 | 0 | 0 | 1 |
| `rxjs` | 7.8.2 | 1 | 0 | 0 | 0 |
| `vite` | 8.0.16 | 0 | 1 | 0 | 0 |
| `@mikro-orm/core` | 7.1.4 | 0 | 0 | 0 | 0 |
| `@mikro-orm/postgresql` | 7.1.4 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 11.1.24 | 0 | 0 | 0 | 0 |
| `fastify` | 5.8.5 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **2,813** | **53** | **1,793** |

<details>
<summary>Results by rule (150 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 11 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 7 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 4 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 5 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 4 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 7 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 4 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 6 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 6 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 0 | 8 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 8 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 0 | 8 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 0 | 8 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 8 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 8 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 2 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 3 | 8 | 0 |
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
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 12 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 12 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 12 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 4 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 12 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 12 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 12 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 0 | 1 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 4 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 0 | 0 | 4 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 0 | 0 | 4 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 0 | 0 | 7 |
| [`NEST-MIKRO-001`](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L57-L60) | 0 | 0 | 1 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 0 | 2 |
| [`NEST-SERIALIZE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/serializer/class-serializer.interceptor.ts) | 0 | 0 | 0 | 1 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 0 | 42 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 87 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 17 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 17 | 0 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 0 | 4 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 0 | 0 | 1 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 0 | 0 | 1 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 0 | 4 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 1 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 1 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 3 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 5 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 3 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 3 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 3 | 2 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 5 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 2 | 3 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 2 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 2 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 2 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 5 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 2 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 2 | 0 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 2 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 2 | 0 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 2 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 2 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 9 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 10 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 148 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 112 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 460 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 0 | 0 | 1 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 0 | 0 | 1 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 3 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 87 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 26 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 87 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 26 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 87 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 2 | 0 | 24 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 57 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 43 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 87 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 26 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 3 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 3 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 58 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 42 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 15 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 1 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 15 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 33 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 33 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 15 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 42 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 727 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 469 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 14 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 89 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 2 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 30 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 36 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 7 | 3 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 6 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 6 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 292 | 4 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 22 | 1 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 86 | 1 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 811 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/config` 4.0.4 (rules cover 12.x), `@nestjs/core` 11.1.24 (rules cover 12.x), `@nestjs/event-emitter` 3.1.0 (rules cover 12.x), `@nestjs/platform-fastify` 11.1.24 (rules cover 12.x), `@nestjs/swagger` 11.4.4 (rules cover 12.x), `@nestjs/testing` 11.1.24 (rules cover 12.x), `@nestjs/websockets` 11.1.24 (rules cover 12.x), `@sentry/node` 10.56.0 (rules cover 11.x), `bullmq` 5.78.0 (rules cover 6.x), `helmet` 8.2.0 (rules cover 9.x), `ioredis` 5.9.3 (rules cover 6.x), `jose` 5.10.0 (rules cover 6.x), `openai` 6.42.0 (rules cover 7.x), `react-router` 7.17.0 (rules cover 8.x), `vitest` 4.1.8 (rules cover 5.x).
- **No matching code.** The rules for `@mikro-orm/core`, `@mikro-orm/postgresql`, `fastify`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 168 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@anthropic-ai/claude-agent-sdk`, `@apidevtools/json-schema-ref-parser`, `@commitlint/cli`, `@commitlint/config-conventional`, `@daytonaio/sdk`, `@eslint/js`, `@fastify/compress`, `@fastify/multipart`, `@fastify/static`, `@hey-api/openapi-ts`, `@hookform/resolvers`, `@kubernetes/client-node`, `@langchain/core`, `@langchain/langgraph`, `@langchain/langgraph-checkpoint`, `@langchain/openai`, `@langchain/textsplitters`, `@mikro-orm/cli`, `@mikro-orm/decorators`, `@mikro-orm/migrations`, `@mikro-orm/seeder`, `@modelcontextprotocol/sdk`, `@n8n/json-schema-to-zod`, `@nestjs/common`, `@nestjs/platform-socket.io`, `@octokit/graphql`, `@octokit/request-error`, `@octokit/rest`, `@openapitools/openapi-generator-cli`, `@qdrant/js-client-rest`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@react-keycloak/web`, `@rjsf/core`, `@rjsf/utils`, `@rjsf/validator-ajv8`, `@scalar/nestjs-api-reference`, `@semantic-release/commit-analyzer`, `@sentry/core`, `@sentry/integrations`, `@sentry/types`, `@socket.io/redis-adapter`, `@swc-node/register`, `@swc/cli`, `@swc/core`, `@tailwindcss/vite`, `@tavily/core`, `@testing-library/jest-dom`, `@types/dockerode`, `@types/json-schema`, `@types/jsonwebtoken`, `@types/lodash`, `@types/ms`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/react-syntax-highlighter`, `@types/semver`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@uiw/react-json-view`, `@uiw/react-md-editor`, `@xyflow/react`, `@zitadel/react`, `ajv`, `ajv-formats`, `ansi_up`, `baseline-browser-mapping`, `buffer`, `class-transformer`, `class-validator`, `class-variance-authority`, `cls-rtracer`, `clsx`, `cmdk`, `commitizen`, `conventional-changelog-angular`, `cypress`, `cz-conventional-changelog`, `decimal.js`, `dedent`, `diff`, `diff2html`, `dockerode`, `dompurify`, `dotenv`, `embla-carousel-react`, `enum-values`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eslint-plugin-simple-import-sort`, `fast-json-patch`, `fastify-qs`, `globals`, `gray-matter`, `husky`, `ignore`, `input-otp`, `jira-prepare-commit-msg`, `js-tiktoken`, `jsdom`, `json-stream-stringify`, `keycloak-js`, `langchain`, `lodash`, `lucide-react`, `ms`, `nestjs-zod`, `npm-check-updates`, `oidc-client-ts`, `outdent`, `pino-pretty`, `prettier`, `prom-client`, `react-day-picker`, `react-markdown`, `react-resizable-panels`, `react-syntax-highlighter`, `recharts`, `reflect-metadata`, `remark-gfm`, `safe-regex2`, `semantic-release`, `semver`, `socket.io-client`, `sonner`, `tailwind-merge`, `testcontainers`, `tsconfig-paths`, `tsup`, `turbo`, `type-fest`, `typescript`, `typescript-eslint`, `unique-username-generator`, `unplugin-swc`, `uuid`, `vitest-mock-extended`, `yaml`, `zod-to-json-schema`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/geniro-io/geniro.git
cd geniro
git checkout 23cc82d713fcf6f097963a1039bd5e8efac2ce5f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# VANCIMJOAO/skillshare-hub

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [VANCIMJOAO/skillshare-hub](https://github.com/VANCIMJOAO/skillshare-hub), "SkillHub - Plataforma de Compartilhamento de Conhecimento" |
| Commit | [`c9c209c`](https://github.com/VANCIMJOAO/skillshare-hub/tree/c9c209c9a596499a12f55f6f0dc7f2965b0723b1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 227 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,318 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 105 | The code follows the rule |
| Open | 17 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,195 | The rule does not concern this place or the installed version |
| **Total** | **1,318** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [VANCIMJOAO__skillshare-hub.csv](VANCIMJOAO__skillshare-hub.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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

- [apps/api/src/cache/cache.interceptor.ts:8](https://github.com/VANCIMJOAO/skillshare-hub/blob/c9c209c9a596499a12f55f6f0dc7f2965b0723b1/apps/api/src/cache/cache.interceptor.ts#L8)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 17 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **17** | |

<details>
<summary>All 17 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [apps/web/backup-pages/admin/page.tsx:292](https://github.com/VANCIMJOAO/skillshare-hub/blob/c9c209c9a596499a12f55f6f0dc7f2965b0723b1/apps/web/backup-pages/admin/page.tsx#L292) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [apps/web/backup-pages/admin/page.tsx:359](https://github.com/VANCIMJOAO/skillshare-hub/blob/c9c209c9a596499a12f55f6f0dc7f2965b0723b1/apps/web/backup-pages/admin/page.tsx#L359) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [apps/web/backup-pages/admin/page.tsx:426](https://github.com/VANCIMJOAO/skillshare-hub/blob/c9c209c9a596499a12f55f6f0dc7f2965b0723b1/apps/web/backup-pages/admin/page.tsx#L426) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [apps/web/backup-pages/instructor/dashboard/page.tsx:167](https://github.com/VANCIMJOAO/skillshare-hub/blob/c9c209c9a596499a12f55f6f0dc7f2965b0723b1/apps/web/backup-pages/instructor/dashboard/page.tsx#L167) | Unresolved argument of date-fns#format |
| 5 | `DATEFNS-015` | [apps/web/components/ReviewSystem.tsx:296](https://github.com/VANCIMJOAO/skillshare-hub/blob/c9c209c9a596499a12f55f6f0dc7f2965b0723b1/apps/web/components/ReviewSystem.tsx#L296) | Unresolved argument of date-fns#formatDistanceToNow |
| 6 | `DATEFNS-015` | [apps/web/components/WorkshopChat.tsx:281](https://github.com/VANCIMJOAO/skillshare-hub/blob/c9c209c9a596499a12f55f6f0dc7f2965b0723b1/apps/web/components/WorkshopChat.tsx#L281) | Unresolved argument of date-fns#formatDistanceToNow |
| 7 | `SOCKETIO-001` | [apps/api/src/chat/chat.gateway.ts:185](https://github.com/VANCIMJOAO/skillshare-hub/blob/c9c209c9a596499a12f55f6f0dc7f2965b0723b1/apps/api/src/chat/chat.gateway.ts#L185) | Unresolved argument of socket.io#Server |
| 8 | `SOCKETIO-001` | [apps/api/src/chat/chat.gateway.ts:208](https://github.com/VANCIMJOAO/skillshare-hub/blob/c9c209c9a596499a12f55f6f0dc7f2965b0723b1/apps/api/src/chat/chat.gateway.ts#L208) | Unresolved argument of socket.io#Server |
| 9 | `SOCKETIO-001` | [apps/api/src/chat/chat.gateway.ts:232](https://github.com/VANCIMJOAO/skillshare-hub/blob/c9c209c9a596499a12f55f6f0dc7f2965b0723b1/apps/api/src/chat/chat.gateway.ts#L232) | Unresolved argument of socket.io#Server |
| 10 | `SOCKETIO-001` | [apps/api/src/chat/chat.gateway.ts:284](https://github.com/VANCIMJOAO/skillshare-hub/blob/c9c209c9a596499a12f55f6f0dc7f2965b0723b1/apps/api/src/chat/chat.gateway.ts#L284) | Unresolved argument of socket.io#Server |
| 11 | `SOCKETIO-001` | [apps/api/src/chat/chat.gateway.ts:291](https://github.com/VANCIMJOAO/skillshare-hub/blob/c9c209c9a596499a12f55f6f0dc7f2965b0723b1/apps/api/src/chat/chat.gateway.ts#L291) | Unresolved argument of socket.io#Server |
| 12 | `SOCKETIO-001` | [apps/api/src/notifications/notifications.gateway.ts:96](https://github.com/VANCIMJOAO/skillshare-hub/blob/c9c209c9a596499a12f55f6f0dc7f2965b0723b1/apps/api/src/notifications/notifications.gateway.ts#L96) | Unresolved argument of socket.io#Server |
| 13 | `SOCKETIO-001` | [apps/api/src/notifications/notifications.gateway.ts:108](https://github.com/VANCIMJOAO/skillshare-hub/blob/c9c209c9a596499a12f55f6f0dc7f2965b0723b1/apps/api/src/notifications/notifications.gateway.ts#L108) | Unresolved argument of socket.io#Server |
| 14 | `SOCKETIO-001` | [apps/api/src/notifications/notifications.gateway.ts:121](https://github.com/VANCIMJOAO/skillshare-hub/blob/c9c209c9a596499a12f55f6f0dc7f2965b0723b1/apps/api/src/notifications/notifications.gateway.ts#L121) | Unresolved argument of socket.io#Server |
| 15 | `SOCKETIO-001` | [apps/api/src/notifications/notifications.gateway.ts:131](https://github.com/VANCIMJOAO/skillshare-hub/blob/c9c209c9a596499a12f55f6f0dc7f2965b0723b1/apps/api/src/notifications/notifications.gateway.ts#L131) | Unresolved argument of socket.io#Server |
| 16 | `TQ-QUERY-002` | [apps/web/app/providers.tsx:45](https://github.com/VANCIMJOAO/skillshare-hub/blob/c9c209c9a596499a12f55f6f0dc7f2965b0723b1/apps/web/app/providers.tsx#L45) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 17 | `TQ-QUERY-002` | [apps/web/backup-pages/providers.tsx:24](https://github.com/VANCIMJOAO/skillshare-hub/blob/c9c209c9a596499a12f55f6f0dc7f2965b0723b1/apps/web/backup-pages/providers.tsx#L24) | Cannot verify @tanstack/react-query#QueryClientProvider client |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 14.0.3 | 0 | 0 | 0 | 449 |
| `@nestjs/core` | 10.4.19 | 0 | 0 | 0 | 358 |
| `react` | 18.3.1 | 0 | 0 | 0 | 108 |
| `@nestjs/typeorm` | 10.0.2 | 0 | 0 | 0 | 93 |
| `zod` | 3.25.67 | 0 | 0 | 0 | 59 |
| `typeorm` | 0.3.25 | 0 | 0 | 0 | 53 |
| `react-hook-form` | 7.58.1 | 0 | 45 | 0 | 0 |
| `@tanstack/react-query` | 5.81.2 | 0 | 36 | 2 | 0 |
| `@nestjs/testing` | 10.4.19 | 0 | 0 | 0 | 33 |
| `@nestjs/websockets` | 10.4.19 | 0 | 0 | 0 | 24 |
| `@testing-library/react` | 16.3.0 | 0 | 21 | 0 | 0 |
| `socket.io` | 4.8.1 | 0 | 0 | 9 | 0 |
| `@nestjs/jwt` | 10.2.0 | 0 | 0 | 0 | 8 |
| `date-fns` | 4.1.0 | 0 | 2 | 6 | 0 |
| `@nestjs/config` | 3.3.0 | 0 | 0 | 0 | 3 |
| `@nestjs/event-emitter` | 2.1.1 | 0 | 0 | 0 | 3 |
| `@nestjs/cache-manager` | 2.3.0 | 0 | 0 | 0 | 1 |
| `@nestjs/cli` | 10.4.9 | 0 | 0 | 0 | 1 |
| `@nestjs/passport` | 10.0.3 | 0 | 0 | 0 | 1 |
| `@nestjs/swagger` | 7.4.2 | 0 | 0 | 0 | 1 |
| `next-auth` | 4.24.11 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 1 | 0 | 0 | 0 |
| `@nestjs/schedule` | 6.0.0 | 0 | 0 | 0 | 0 |
| `@nestjs/throttler` | 6.4.0 | 0 | 0 | 0 | 0 |
| `@testing-library/user-event` | 14.6.1 | 0 | 0 | 0 | 0 |
| `multer` | 2.0.1 | 0 | 0 | 0 | 0 |
| `nodemailer` | 7.0.3 | 0 | 0 | 0 | 0 |
| `passport` | 0.6.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.16.3 | 0 | 0 | 0 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 0 |
| `redis` | 4.7.1 | 0 | 0 | 0 | 0 |
| `supertest` | 6.3.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.17 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **105** | **17** | **1,195** |

<details>
<summary>Results by rule (101 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 2 | 4 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 2 | 0 |
| [`NEST-CACHE-002`](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/cache.module.ts#L61-L73) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 12 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 48 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 48 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 0 | 0 | 3 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 14 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 36 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 36 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 36 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 36 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 36 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 18 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 12 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 15 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 0 | 1 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 0 | 1 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 0 | 5 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 0 | 2 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 31 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 0 | 0 | 46 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 0 | 0 | 23 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 0 | 0 | 23 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 0 | 0 | 1 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 2 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 0 | 10 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 0 | 0 | 2 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 0 | 0 | 2 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 0 | 10 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 125 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 0 | 12 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 125 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 22 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 0 | 11 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 0 | 8 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 0 | 3 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 0 | 1 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 0 | 0 | 76 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 0 | 11 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 0 | 16 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 13 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 10 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 38 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 29 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 41 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 9 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 9 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 9 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 9 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 9 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 9 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 7 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 7 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 7 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 0 | 33 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 0 | 5 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 0 | 11 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 0 | 0 | 4 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 9 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 5 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 45 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/cache-manager` 2.3.0 (rules cover 12.x), `@nestjs/cli` 10.4.9 (rules cover 12.x), `@nestjs/config` 3.3.0 (rules cover 12.x), `@nestjs/core` 10.4.19 (rules cover 12.x), `@nestjs/event-emitter` 2.1.1 (rules cover 12.x), `@nestjs/jwt` 10.2.0 (rules cover 12.x), `@nestjs/passport` 10.0.3 (rules cover 12.x), `@nestjs/schedule` 6.0.0 (rules cover 12.x), `@nestjs/swagger` 7.4.2 (rules cover 12.x), `@nestjs/testing` 10.4.19 (rules cover 12.x), `@nestjs/typeorm` 10.0.2 (rules cover 12.x), `@nestjs/websockets` 10.4.19 (rules cover 12.x), `next` 14.0.3 (rules cover 16.x), `nodemailer` 7.0.3 (rules cover 10.x), `passport` 0.6.0 (rules cover 0.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `redis` 4.7.1 (rules cover 6.x), `supertest` 6.3.4 (rules cover 7.x), `tailwindcss` 3.4.17 (rules cover 4.x), `typeorm` 0.3.25 (rules cover 1.x), `zod` 3.25.67 (rules cover 4.x).
- **No matching code.** The rules for `@nestjs/throttler`, `@testing-library/user-event`, `multer`, `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 70 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@playwright/test`, `@radix-ui/react-avatar`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-icons`, `@radix-ui/react-label`, `@radix-ui/react-radio-group`, `@radix-ui/react-select`, `@radix-ui/react-slot`, `@radix-ui/react-tabs`, `@testing-library/jest-dom`, `@types/bcryptjs`, `@types/express`, `@types/jest`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/passport-jwt`, `@types/passport-local`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/uuid`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `autoprefixer`, `bcryptjs`, `better-sqlite3`, `cache-manager`, `class-transformer`, `class-validator`, `class-variance-authority`, `clsx`, `dotenv`, `eslint`, `eslint-config-airbnb-base`, `eslint-config-airbnb-typescript`, `eslint-config-next`, `eslint-plugin-import`, `eslint-plugin-tailwindcss`, `jest`, `jest-environment-jsdom`, `lucide-react`, `passport-jwt`, `passport-local`, `postcss`, `prettier`, `recharts`, `reflect-metadata`, `socket.io-client`, `sonner`, `source-map-support`, `sqlite3`, `styled-jsx`, `swagger-ui-express`, `tailwind-merge`, `tailwindcss-animate`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `turbo`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/VANCIMJOAO/skillshare-hub.git
cd skillshare-hub
git checkout c9c209c9a596499a12f55f6f0dc7f2965b0723b1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# sejator/wabot-api

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [sejator/wabot-api](https://github.com/sejator/wabot-api) |
| Commit | [`9687563`](https://github.com/sejator/wabot-api/tree/9687563c2a0aa29b119c4e2fe9ba679c594d281f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 107 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 451 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 350 | The code follows the rule |
| Open | 89 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 11 | The rule does not concern this place or the installed version |
| **Total** | **451** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [sejator__wabot-api.csv](sejator__wabot-api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 1 place

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The place</summary>

- [src/common/interceptors/response/response.interceptor.ts:7](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interceptors/response/response.interceptor.ts#L7)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 67 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 9 | Another function builds it. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **89** | |

<details>
<summary>All 89 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [src/modules/redis/redis.module.ts:41](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/redis/redis.module.ts#L41) | A condition decides whether ioredis#default runs |
| 2 | `IOREDIS-009` | [src/modules/redis/redis.module.ts:45](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/redis/redis.module.ts#L45) | Cannot verify ioredis#default protocol |
| 3 | `IOREDIS-010` | [src/modules/redis/redis.module.ts:41](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/redis/redis.module.ts#L41) | A condition decides whether ioredis#default runs |
| 4 | `IOREDIS-010` | [src/modules/redis/redis.module.ts:45](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/redis/redis.module.ts#L45) | Cannot verify ioredis#default sentinels |
| 5 | `IOREDIS-011` | [src/modules/redis/redis.module.ts:41](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/redis/redis.module.ts#L41) | A condition decides whether ioredis#default runs |
| 6 | `IOREDIS-011` | [src/modules/redis/redis.module.ts:45](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/redis/redis.module.ts#L45) | Cannot verify ioredis#default name |
| 7 | `IOREDIS-016` | [src/modules/redis/redis.module.ts:41](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/redis/redis.module.ts#L41) | A condition decides whether ioredis#default runs |
| 8 | `IOREDIS-016` | [src/modules/redis/redis.module.ts:45](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/redis/redis.module.ts#L45) | Cannot verify ioredis#default retryStrategy |
| 9 | `IOREDIS-017` | [src/modules/redis/redis.module.ts:41](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/redis/redis.module.ts#L41) | A condition decides whether ioredis#default runs |
| 10 | `IOREDIS-017` | [src/modules/redis/redis.module.ts:45](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/redis/redis.module.ts#L45) | Cannot verify ioredis#default maxRetriesPerRequest |
| 11 | `IOREDIS-019` | [src/modules/redis/redis.module.ts:41](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/redis/redis.module.ts#L41) | A condition decides whether ioredis#default runs |
| 12 | `IOREDIS-019` | [src/modules/redis/redis.module.ts:45](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/redis/redis.module.ts#L45) | Cannot verify ioredis#default himportFieldsets |
| 13 | `NEST-DI-002` | [src/main.ts:17](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/main.ts#L17) | Unresolved lookup lifetime |
| 14 | `NEST-DI-002` | [src/main.ts:31](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/main.ts#L31) | Unresolved lookup lifetime |
| 15 | `NEST-DI-003` | [src/main.ts:17](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/main.ts#L17) | Unresolved lookup lifetime |
| 16 | `NEST-DI-003` | [src/main.ts:31](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/main.ts#L31) | Unresolved lookup lifetime |
| 17 | `NEST-DI-006` | [src/app.controller.ts:6](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.controller.ts#L6) | Unresolved registration path declaration:src/app.service.ts#AppService |
| 18 | `NEST-DI-006` | [src/app.service.ts:9](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.service.ts#L9) | Unresolved registration path declaration:src/prisma/prisma.service.ts#PrismaService |
| 19 | `NEST-DI-006` | [src/app.service.ts:10](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.service.ts#L10) | Unresolved registration path string:REDIS_CLIENT |
| 20 | `NEST-DI-006` | [src/common/interfaces/engines/baileys.engine.ts:67](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/engines/baileys.engine.ts#L67) | Unresolved registration path declaration:src/prisma/prisma.service.ts#PrismaService |
| 21 | `NEST-DI-006` | [src/common/interfaces/engines/baileys.engine.ts:68](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/engines/baileys.engine.ts#L68) | Unresolved registration path declaration:src/common/interfaces/engines/connector-registry.service.ts#ConnectorRegistry |
| 22 | `NEST-DI-006` | [src/common/interfaces/engines/baileys.engine.ts:69](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/engines/baileys.engine.ts#L69) | Unresolved registration path declaration:src/modules/webhook/webhook.service.ts#WebhookService |
| 23 | `NEST-DI-006` | [src/common/interfaces/engines/baileys.engine.ts:70](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/engines/baileys.engine.ts#L70) | Unresolved registration path string:REDIS_CLIENT |
| 24 | `NEST-DI-006` | [src/common/interfaces/engines/engine.module.ts:25](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/engines/engine.module.ts#L25) | Unresolved registration path declaration:src/common/interfaces/engines/engine-manager.ts#EngineManager |
| 25 | `NEST-DI-006` | [src/common/interfaces/engines/engine.module.ts:26](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/engines/engine.module.ts#L26) | Unresolved registration path declaration:src/common/interfaces/engines/baileys.engine.ts#BaileysEngine |
| 26 | `NEST-DI-006` | [src/common/interfaces/engines/engine.module.ts:27](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/engines/engine.module.ts#L27) | Unresolved registration path declaration:src/common/interfaces/engines/wwebjs.engine.ts#WWebJSEngine |
| 27 | `NEST-DI-006` | [src/common/interfaces/engines/engine.module.ts:28](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/engines/engine.module.ts#L28) | Unresolved registration path declaration:src/common/interfaces/engines/wppconnect.engine.ts#WppConnectEngine |
| 28 | `NEST-DI-006` | [src/common/interfaces/engines/wppconnect.engine.ts:52](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/engines/wppconnect.engine.ts#L52) | Unresolved registration path declaration:src/prisma/prisma.service.ts#PrismaService |
| 29 | `NEST-DI-006` | [src/common/interfaces/engines/wppconnect.engine.ts:53](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/engines/wppconnect.engine.ts#L53) | Unresolved registration path declaration:src/common/interfaces/engines/connector-registry.service.ts#ConnectorRegistry |
| 30 | `NEST-DI-006` | [src/common/interfaces/engines/wppconnect.engine.ts:54](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/engines/wppconnect.engine.ts#L54) | Unresolved registration path declaration:src/modules/webhook/webhook.service.ts#WebhookService |
| 31 | `NEST-DI-006` | [src/common/interfaces/message/baileys-message.engine.ts:51](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/message/baileys-message.engine.ts#L51) | Unresolved registration path declaration:src/common/interfaces/engines/connector-registry.service.ts#ConnectorRegistry |
| 32 | `NEST-DI-006` | [src/common/interfaces/message/baileys-message.engine.ts:51](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/message/baileys-message.engine.ts#L51) | Unresolved registration path declaration:src/common/interfaces/engines/connector-registry.service.ts#ConnectorRegistry |
| 33 | `NEST-DI-006` | [src/common/interfaces/message/baileys-message.engine.ts:51](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/message/baileys-message.engine.ts#L51) | Unresolved registration path declaration:src/common/interfaces/engines/connector-registry.service.ts#ConnectorRegistry |
| 34 | `NEST-DI-006` | [src/common/interfaces/message/baileys-message.engine.ts:51](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/message/baileys-message.engine.ts#L51) | Unresolved registration path declaration:src/common/interfaces/engines/connector-registry.service.ts#ConnectorRegistry |
| 35 | `NEST-DI-006` | [src/common/interfaces/message/wppconnect-message.engine.ts:43](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/message/wppconnect-message.engine.ts#L43) | Unresolved registration path declaration:src/common/interfaces/engines/connector-registry.service.ts#ConnectorRegistry |
| 36 | `NEST-DI-006` | [src/common/interfaces/message/wppconnect-message.engine.ts:43](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/message/wppconnect-message.engine.ts#L43) | Unresolved registration path declaration:src/common/interfaces/engines/connector-registry.service.ts#ConnectorRegistry |
| 37 | `NEST-DI-006` | [src/common/interfaces/message/wppconnect-message.engine.ts:43](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/message/wppconnect-message.engine.ts#L43) | Unresolved registration path declaration:src/common/interfaces/engines/connector-registry.service.ts#ConnectorRegistry |
| 38 | `NEST-DI-006` | [src/common/interfaces/message/wppconnect-message.engine.ts:43](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/message/wppconnect-message.engine.ts#L43) | Unresolved registration path declaration:src/common/interfaces/engines/connector-registry.service.ts#ConnectorRegistry |
| 39 | `NEST-DI-006` | [src/common/interfaces/message/wwebjs-message.engine.ts:48](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/message/wwebjs-message.engine.ts#L48) | Unresolved registration path declaration:src/common/interfaces/engines/connector-registry.service.ts#ConnectorRegistry |
| 40 | `NEST-DI-006` | [src/common/interfaces/message/wwebjs-message.engine.ts:48](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/message/wwebjs-message.engine.ts#L48) | Unresolved registration path declaration:src/common/interfaces/engines/connector-registry.service.ts#ConnectorRegistry |
| 41 | `NEST-DI-006` | [src/common/interfaces/message/wwebjs-message.engine.ts:48](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/message/wwebjs-message.engine.ts#L48) | Unresolved registration path declaration:src/common/interfaces/engines/connector-registry.service.ts#ConnectorRegistry |
| 42 | `NEST-DI-006` | [src/common/interfaces/message/wwebjs-message.engine.ts:48](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/message/wwebjs-message.engine.ts#L48) | Unresolved registration path declaration:src/common/interfaces/engines/connector-registry.service.ts#ConnectorRegistry |
| 43 | `NEST-DI-006` | [src/common/logger/file-logger/file-logger.service.ts:14](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/logger/file-logger/file-logger.service.ts#L14) | Unsupported or implicit key |
| 44 | `NEST-DI-006` | [src/modules/chats/chats.service.ts:13](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/chats/chats.service.ts#L13) | Unresolved registration path declaration:src/common/interfaces/engines/connector-registry.service.ts#ConnectorRegistry |
| 45 | `NEST-DI-006` | [src/modules/contacts/contacts.service.ts:13](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/contacts/contacts.service.ts#L13) | Unresolved registration path declaration:src/common/interfaces/engines/connector-registry.service.ts#ConnectorRegistry |
| 46 | `NEST-DI-006` | [src/modules/groups/groups.service.ts:13](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/groups/groups.service.ts#L13) | Unresolved registration path declaration:src/common/interfaces/engines/connector-registry.service.ts#ConnectorRegistry |
| 47 | `NEST-DI-006` | [src/modules/messages/messages.service.ts:34](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/messages/messages.service.ts#L34) | Unresolved registration path declaration:src/common/interfaces/engines/connector-registry.service.ts#ConnectorRegistry |
| 48 | `NEST-DI-006` | [src/modules/sessions/sessions.service.ts:51](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/sessions/sessions.service.ts#L51) | Unresolved registration path declaration:src/common/interfaces/engines/connector-registry.service.ts#ConnectorRegistry |
| 49 | `NEST-DI-006` | [src/modules/sessions/sessions.service.ts:52](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/sessions/sessions.service.ts#L52) | Unresolved registration path declaration:src/common/interfaces/engines/engine-manager.ts#EngineManager |
| 50 | `NEST-DI-006` | [src/modules/webhook/webhook-worker.service.ts:19](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/webhook/webhook-worker.service.ts#L19) | Unsupported or implicit key |
| 51 | `NEST-DI-006` | [src/modules/ws/ws.gateway.ts:44](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/ws/ws.gateway.ts#L44) | Unresolved registration path declaration:src/modules/sessions/sessions.service.ts#SessionsService |
| 52 | `NEST-DI-009` | [src/common/logger/file-logger/file-logger.service.ts:14](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/logger/file-logger/file-logger.service.ts#L14) | Unsupported or implicit key |
| 53 | `NEST-GLOBAL-001` | [src/app.module.ts:45](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.module.ts#L45) | Unresolved shared registration |
| 54 | `NEST-GLOBAL-001` | [src/common/interfaces/engines/engine.module.ts:16](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/engines/engine.module.ts#L16) | Unresolved shared token |
| 55 | `NEST-GLOBAL-002` | [src/app.module.ts:45](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.module.ts#L45) | Unresolved shared registration |
| 56 | `NEST-GLOBAL-002` | [src/common/interfaces/engines/engine.module.ts:16](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/engines/engine.module.ts#L16) | Unresolved shared token |
| 57 | `NEST-GLOBAL-003` | [src/app.module.ts:45](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.module.ts#L45) | Unresolved shared registration |
| 58 | `NEST-GLOBAL-003` | [src/common/interfaces/engines/engine.module.ts:16](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/engines/engine.module.ts#L16) | Unresolved shared token |
| 59 | `NEST-INT-002` | [src/main.ts:22](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/main.ts#L22) | Unresolved callable member intercept |
| 60 | `NEST-MOD-001` | [src/app.module.ts:22](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.module.ts#L22) | Unresolved import marker |
| 61 | `NEST-MOD-001` | [src/app.module.ts:23](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.module.ts#L23) | Unresolved import marker |
| 62 | `NEST-MOD-001` | [src/app.module.ts:29](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.module.ts#L29) | Unresolved import marker |
| 63 | `NEST-MOD-001` | [src/modules/webhook/webhook.module.ts:10](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/webhook/webhook.module.ts#L10) | Unresolved import marker |
| 64 | `NEST-MOD-002` | [src/app.module.ts:22](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.module.ts#L22) | Unresolved import marker |
| 65 | `NEST-MOD-002` | [src/app.module.ts:23](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.module.ts#L23) | Unresolved import marker |
| 66 | `NEST-MOD-002` | [src/app.module.ts:29](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.module.ts#L29) | Unresolved import marker |
| 67 | `NEST-MOD-002` | [src/modules/webhook/webhook.module.ts:10](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/webhook/webhook.module.ts#L10) | Unresolved import marker |
| 68 | `NEST-MOD-003` | [src/app.module.ts:22](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.module.ts#L22) | Unresolved import marker |
| 69 | `NEST-MOD-003` | [src/app.module.ts:23](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.module.ts#L23) | Unresolved import marker |
| 70 | `NEST-MOD-003` | [src/app.module.ts:29](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.module.ts#L29) | Unresolved import marker |
| 71 | `NEST-MOD-003` | [src/modules/webhook/webhook.module.ts:10](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/webhook/webhook.module.ts#L10) | Unresolved import marker |
| 72 | `NEST-MOD-004` | [src/app.module.ts:22](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.module.ts#L22) | Unresolved collection entry |
| 73 | `NEST-MOD-004` | [src/app.module.ts:23](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.module.ts#L23) | Unresolved collection entry |
| 74 | `NEST-MOD-004` | [src/app.module.ts:29](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.module.ts#L29) | Unresolved collection entry |
| 75 | `NEST-MOD-004` | [src/modules/webhook/webhook.module.ts:10](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/webhook/webhook.module.ts#L10) | Unresolved collection entry |
| 76 | `NEST-MOD-005` | [src/app.module.ts:22](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.module.ts#L22) | Unresolved collection entry |
| 77 | `NEST-MOD-005` | [src/app.module.ts:23](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.module.ts#L23) | Unresolved collection entry |
| 78 | `NEST-MOD-005` | [src/app.module.ts:29](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.module.ts#L29) | Unresolved collection entry |
| 79 | `NEST-MOD-005` | [src/modules/webhook/webhook.module.ts:10](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/modules/webhook/webhook.module.ts#L10) | Unresolved collection entry |
| 80 | `NEST-MOD-006` | [src/common/interfaces/engines/engine.module.ts:16](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/engines/engine.module.ts#L16) | Unresolved collection entry |
| 81 | `NEST-PIPE-002` | [src/main.ts:20](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/main.ts#L20) | Unresolved callable member transform |
| 82 | `NEST-PRV-001` | [src/app.module.ts:45](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/app.module.ts#L45) | Unresolved registration strategy |
| 83 | `NEST-PRV-001` | [src/common/interfaces/engines/engine.module.ts:16](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/engines/engine.module.ts#L16) | Unresolved registration token |
| 84 | `NEST-TEST-001` | [src/common/logger/file-logger/file-logger.service.spec.ts:12](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/logger/file-logger/file-logger.service.spec.ts#L12) | Unresolved lookup lifetime |
| 85 | `NEST-TEST-001` | [src/common/logger/file-logger/file-logger.service.spec.ts:12](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/logger/file-logger/file-logger.service.spec.ts#L12) | Unresolved lookup lifetime |
| 86 | `NEST-TEST-001` | [src/prisma/prisma.service.spec.ts:12](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/prisma/prisma.service.spec.ts#L12) | Unresolved lookup lifetime |
| 87 | `NEST-TEST-001` | [src/prisma/prisma.service.spec.ts:12](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/prisma/prisma.service.spec.ts#L12) | Unresolved lookup lifetime |
| 88 | `PINO-003` | [src/common/logger/file-logger/file-logger.service.ts:36](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/logger/file-logger/file-logger.service.ts#L36) | Cannot verify pino#default transport |
| 89 | `PINO-007` | [src/common/interfaces/engines/baileys.engine.ts:50](https://github.com/sejator/wabot-api/blob/9687563c2a0aa29b119c4e2fe9ba679c594d281f/src/common/interfaces/engines/baileys.engine.ts#L50) | Cannot verify pino#pino transport.targets |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.2 | 0 | 322 | 71 | 0 |
| `ioredis` | 6.1.0 | 0 | 0 | 12 | 3 |
| `@nestjs/testing` | 12.6.2 | 0 | 10 | 4 | 0 |
| `pino` | 10.4.0 | 0 | 6 | 2 | 6 |
| `supertest` | 7.3.2 | 0 | 7 | 0 | 0 |
| `axios` | 1.21.1 | 0 | 3 | 0 | 1 |
| `rxjs` | 7.8.2 | 1 | 1 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.2 | 0 | 0 | 0 | 1 |
| `@nestjs/axios` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 0 | 0 | 0 |
| `@prisma/client` | 6.19.3 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **350** | **89** | **11** |

<details>
<summary>Results by rule (52 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 2 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 3 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 2 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 2 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 2 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 0 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 7 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 1 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 2 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 2 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 59 | 35 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 93 | 1 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 2 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 2 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 2 | 0 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 20 | 4 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 20 | 4 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 20 | 4 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 20 | 4 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 20 | 4 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 39 | 1 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 7 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 9 | 0 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 2 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 2 | 2 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 4 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 10 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 2 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 2 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 1 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 2 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 2 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 2 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 1 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.3 (rules cover 7.x).
- **No matching code.** The rules for `@nestjs/axios`, `@nestjs/schedule`, `@nestjs/throttler` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@eslint/js`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@nestjs/platform-ws`, `@nestjs/schematics`, `@types/express`, `@types/jest`, `@types/node`, `@types/qrcode`, `@types/qrcode-terminal`, `@types/redlock`, `@types/supertest`, `@types/ws`, `@wppconnect-team/wppconnect`, `baileys`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `jest`, `mime`, `pino-pretty`, `prettier`, `prisma`, `qrcode`, `qrcode-terminal`, `redlock`, `reflect-metadata`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `typescript-eslint`, `whatsapp-web.js`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sejator/wabot-api.git
cd wabot-api
git checkout 9687563c2a0aa29b119c4e2fe9ba679c594d281f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

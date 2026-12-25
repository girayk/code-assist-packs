# oktomusic/oktomusic

The scan reported no problems. 88 of the 839 checks stayed open.

| | |
|---|---|
| Project | [oktomusic/oktomusic](https://github.com/oktomusic/oktomusic) |
| Commit | [`3478d8e`](https://github.com/oktomusic/oktomusic/tree/3478d8e1785629991e7593885c495c19ac43e8ac) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 381 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 839 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 748 | The code follows the rule |
| Open | 88 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **839** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [oktomusic__oktomusic.csv](oktomusic__oktomusic.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 53 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 21 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 14 | Another function builds it. |
| **Total** | **88** | |

<details>
<summary>All 88 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-005` | [apps/backend/src/bullmq/bullmq.service.ts:22](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/bullmq.service.ts#L22) | Cannot verify bullmq#Queue debounce |
| 2 | `BULLMQ-006` | [apps/backend/src/bullmq/bullmq.service.ts:22](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/bullmq.service.ts#L22) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 3 | `BULLMQ-007` | [apps/backend/src/bullmq/bullmq.service.ts:22](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/bullmq.service.ts#L22) | Cannot verify bullmq#Queue priority |
| 4 | `BULLMQ-008` | [apps/backend/src/bullmq/bullmq.service.ts:22](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/bullmq.service.ts#L22) | Cannot verify bullmq#Queue repeat |
| 5 | `BULLMQ-016` | [apps/backend/src/bullmq/bullmq.service.ts:22](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/bullmq.service.ts#L22) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 6 | `BULLMQ-017` | [apps/backend/src/bullmq/bullmq.service.ts:22](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/bullmq.service.ts#L22) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 7 | `HELMET-002` | [apps/backend/src/main.ts:41](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/main.ts#L41) | Unresolved argument of helmet#default |
| 8 | `HELMET-005` | [apps/backend/src/main.ts:41](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/main.ts#L41) | Cannot verify helmet#default strictTransportSecurity, hsts |
| 9 | `HELMET-006` | [apps/backend/src/main.ts:41](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/main.ts#L41) | Cannot verify helmet#default xContentTypeOptions, noSniff |
| 10 | `HELMET-007` | [apps/backend/src/main.ts:41](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/main.ts#L41) | Cannot verify helmet#default xDnsPrefetchControl, dnsPrefetchControl |
| 11 | `HELMET-008` | [apps/backend/src/main.ts:41](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/main.ts#L41) | Cannot verify helmet#default xDownloadOptions, ieNoOpen |
| 12 | `HELMET-009` | [apps/backend/src/main.ts:41](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/main.ts#L41) | Cannot verify helmet#default xFrameOptions, frameguard |
| 13 | `HELMET-010` | [apps/backend/src/main.ts:41](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/main.ts#L41) | Cannot verify helmet#default xPermittedCrossDomainPolicies, permittedCrossDomainPolicies |
| 14 | `HELMET-011` | [apps/backend/src/main.ts:41](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/main.ts#L41) | Cannot verify helmet#default xPoweredBy, hidePoweredBy |
| 15 | `HELMET-012` | [apps/backend/src/main.ts:41](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/main.ts#L41) | Cannot verify helmet#default xXssProtection, xssFilter |
| 16 | `HELMET-013` | [apps/backend/src/main.ts:41](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/main.ts#L41) | Cannot verify helmet#default xPoweredBy, hidePoweredBy |
| 17 | `HELMET-014` | [apps/backend/src/main.ts:41](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/main.ts#L41) | Cannot verify helmet#default xDownloadOptions, ieNoOpen |
| 18 | `HELMET-015` | [apps/backend/src/main.ts:41](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/main.ts#L41) | Cannot verify helmet#default originAgentCluster |
| 19 | `HELMET-016` | [apps/backend/src/main.ts:41](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/main.ts#L41) | Cannot verify helmet#default xContentTypeOptions, noSniff |
| 20 | `HELMET-017` | [apps/backend/src/main.ts:41](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/main.ts#L41) | Cannot verify helmet#default xXssProtection, xssFilter |
| 21 | `NEST-CIRC-002` | [apps/backend/src/db/valkey.module.ts:12](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/db/valkey.module.ts#L12) | Unresolved factory cycle |
| 22 | `NEST-CIRC-003` | [apps/backend/src/db/valkey.module.ts:12](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/db/valkey.module.ts#L12) | Unresolved factory cycle |
| 23 | `NEST-DI-001` | [apps/backend/src/db/valkey.module.ts:14](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/db/valkey.module.ts#L14) | unresolved property at apps/backend/src/db/valkey.module.ts:14 |
| 24 | `NEST-DI-002` | [apps/backend/src/main.ts:29](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/main.ts#L29) | Unresolved lookup lifetime |
| 25 | `NEST-DI-003` | [apps/backend/src/main.ts:29](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/main.ts#L29) | Unresolved lookup lifetime |
| 26 | `NEST-DI-006` | [apps/backend/src/api/album/album.service.ts:39](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/api/album/album.service.ts#L39) | unresolved property at apps/backend/src/api/album/album.service.ts:39 |
| 27 | `NEST-DI-006` | [apps/backend/src/api/api.controller.ts:14](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/api/api.controller.ts#L14) | unresolved property at apps/backend/src/api/api.controller.ts:14 |
| 28 | `NEST-DI-006` | [apps/backend/src/api/health/health.controller.ts:15](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/api/health/health.controller.ts#L15) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [apps/backend/src/api/health/health.controller.ts:16](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/api/health/health.controller.ts#L16) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [apps/backend/src/api/media/media.service.ts:13](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/api/media/media.service.ts#L13) | unresolved property at apps/backend/src/api/media/media.service.ts:13 |
| 31 | `NEST-DI-006` | [apps/backend/src/bullmq/bullmq.service.ts:10](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/bullmq.service.ts#L10) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [apps/backend/src/bullmq/bullmq.service.ts:10](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/bullmq.service.ts#L10) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [apps/backend/src/bullmq/processors/indexing.processor.ts:109](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/processors/indexing.processor.ts#L109) | unresolved property at apps/backend/src/bullmq/processors/indexing.processor.ts:109 |
| 34 | `NEST-DI-006` | [apps/backend/src/db/prisma.service.ts:11](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/db/prisma.service.ts#L11) | unresolved property at apps/backend/src/db/prisma.service.ts:11 |
| 35 | `NEST-DI-006` | [apps/backend/src/db/valkey.module.ts:14](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/db/valkey.module.ts#L14) | unresolved property at apps/backend/src/db/valkey.module.ts:14 |
| 36 | `NEST-DI-006` | [apps/backend/src/native/ffmpeg.service.ts:56](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/native/ffmpeg.service.ts#L56) | unresolved property at apps/backend/src/native/ffmpeg.service.ts:56 |
| 37 | `NEST-DI-006` | [apps/backend/src/native/metaflac.service.ts:19](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/native/metaflac.service.ts#L19) | unresolved property at apps/backend/src/native/metaflac.service.ts:19 |
| 38 | `NEST-DI-006` | [apps/backend/src/oidc/oidc.service.ts:30](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/oidc/oidc.service.ts#L30) | unresolved property at apps/backend/src/oidc/oidc.service.ts:30 |
| 39 | `NEST-DI-006` | [apps/backend/src/session/session.module.ts:24](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/session/session.module.ts#L24) | unresolved property at apps/backend/src/session/session.module.ts:24 |
| 40 | `NEST-DI-006` | [apps/backend/src/session/session.module.ts:26](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/session/session.module.ts#L26) | unresolved property at apps/backend/src/session/session.module.ts:26 |
| 41 | `NEST-DI-006` | [apps/backend/src/views/views.controller.ts:35](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/views/views.controller.ts#L35) | unresolved property at apps/backend/src/views/views.controller.ts:35 |
| 42 | `NEST-DI-006` | [apps/backend/src/views/views.controller.ts:37](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/views/views.controller.ts#L37) | unresolved property at apps/backend/src/views/views.controller.ts:37 |
| 43 | `NEST-DI-009` | [apps/backend/src/api/album/album.service.ts:39](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/api/album/album.service.ts#L39) | unresolved property at apps/backend/src/api/album/album.service.ts:39 |
| 44 | `NEST-DI-009` | [apps/backend/src/api/api.controller.ts:14](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/api/api.controller.ts#L14) | unresolved property at apps/backend/src/api/api.controller.ts:14 |
| 45 | `NEST-DI-009` | [apps/backend/src/api/media/media.service.ts:13](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/api/media/media.service.ts#L13) | unresolved property at apps/backend/src/api/media/media.service.ts:13 |
| 46 | `NEST-DI-009` | [apps/backend/src/bullmq/processors/indexing.processor.ts:109](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/processors/indexing.processor.ts#L109) | unresolved property at apps/backend/src/bullmq/processors/indexing.processor.ts:109 |
| 47 | `NEST-DI-009` | [apps/backend/src/db/prisma.service.ts:11](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/db/prisma.service.ts#L11) | unresolved property at apps/backend/src/db/prisma.service.ts:11 |
| 48 | `NEST-DI-009` | [apps/backend/src/db/valkey.module.ts:14](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/db/valkey.module.ts#L14) | unresolved property at apps/backend/src/db/valkey.module.ts:14 |
| 49 | `NEST-DI-009` | [apps/backend/src/native/ffmpeg.service.ts:56](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/native/ffmpeg.service.ts#L56) | unresolved property at apps/backend/src/native/ffmpeg.service.ts:56 |
| 50 | `NEST-DI-009` | [apps/backend/src/native/metaflac.service.ts:19](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/native/metaflac.service.ts#L19) | unresolved property at apps/backend/src/native/metaflac.service.ts:19 |
| 51 | `NEST-DI-009` | [apps/backend/src/oidc/oidc.service.ts:30](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/oidc/oidc.service.ts#L30) | unresolved property at apps/backend/src/oidc/oidc.service.ts:30 |
| 52 | `NEST-DI-009` | [apps/backend/src/session/session.module.ts:24](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/session/session.module.ts#L24) | unresolved property at apps/backend/src/session/session.module.ts:24 |
| 53 | `NEST-DI-009` | [apps/backend/src/session/session.module.ts:26](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/session/session.module.ts#L26) | unresolved property at apps/backend/src/session/session.module.ts:26 |
| 54 | `NEST-DI-009` | [apps/backend/src/views/views.controller.ts:35](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/views/views.controller.ts#L35) | unresolved property at apps/backend/src/views/views.controller.ts:35 |
| 55 | `NEST-DI-009` | [apps/backend/src/views/views.controller.ts:37](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/views/views.controller.ts#L37) | unresolved property at apps/backend/src/views/views.controller.ts:37 |
| 56 | `NEST-GQL-006` | [apps/backend/src/api/api.module.ts:101](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/api/api.module.ts#L101) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRootAsync |
| 57 | `NEST-MOD-001` | [apps/backend/src/api/api.module.ts:101](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/api/api.module.ts#L101) | Unresolved import marker |
| 58 | `NEST-MOD-001` | [apps/backend/src/api/health/health.module.ts:8](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/api/health/health.module.ts#L8) | Unresolved import marker |
| 59 | `NEST-MOD-001` | [apps/backend/src/bullmq/bullmq.module.ts:16](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/bullmq.module.ts#L16) | Unresolved import marker |
| 60 | `NEST-MOD-001` | [apps/backend/src/bullmq/bullmq.module.ts:32](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/bullmq.module.ts#L32) | Unresolved import marker |
| 61 | `NEST-MOD-001` | [apps/backend/src/config/app-config.module.ts:12](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/config/app-config.module.ts#L12) | Unresolved import marker |
| 62 | `NEST-MOD-002` | [apps/backend/src/api/api.module.ts:101](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/api/api.module.ts#L101) | Unresolved import marker |
| 63 | `NEST-MOD-002` | [apps/backend/src/api/health/health.module.ts:8](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/api/health/health.module.ts#L8) | Unresolved import marker |
| 64 | `NEST-MOD-002` | [apps/backend/src/bullmq/bullmq.module.ts:16](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/bullmq.module.ts#L16) | Unresolved import marker |
| 65 | `NEST-MOD-002` | [apps/backend/src/bullmq/bullmq.module.ts:32](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/bullmq.module.ts#L32) | Unresolved import marker |
| 66 | `NEST-MOD-002` | [apps/backend/src/config/app-config.module.ts:12](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/config/app-config.module.ts#L12) | Unresolved import marker |
| 67 | `NEST-MOD-003` | [apps/backend/src/api/api.module.ts:101](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/api/api.module.ts#L101) | Unresolved import marker |
| 68 | `NEST-MOD-003` | [apps/backend/src/api/health/health.module.ts:8](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/api/health/health.module.ts#L8) | Unresolved import marker |
| 69 | `NEST-MOD-003` | [apps/backend/src/bullmq/bullmq.module.ts:16](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/bullmq.module.ts#L16) | Unresolved import marker |
| 70 | `NEST-MOD-003` | [apps/backend/src/bullmq/bullmq.module.ts:32](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/bullmq.module.ts#L32) | Unresolved import marker |
| 71 | `NEST-MOD-003` | [apps/backend/src/config/app-config.module.ts:12](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/config/app-config.module.ts#L12) | Unresolved import marker |
| 72 | `NEST-MOD-004` | [apps/backend/src/api/api.module.ts:101](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/api/api.module.ts#L101) | Unresolved collection entry |
| 73 | `NEST-MOD-004` | [apps/backend/src/api/health/health.module.ts:8](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/api/health/health.module.ts#L8) | Unresolved collection entry |
| 74 | `NEST-MOD-004` | [apps/backend/src/bullmq/bullmq.module.ts:16](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/bullmq.module.ts#L16) | Unresolved collection entry |
| 75 | `NEST-MOD-004` | [apps/backend/src/bullmq/bullmq.module.ts:32](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/bullmq.module.ts#L32) | Unresolved collection entry |
| 76 | `NEST-MOD-004` | [apps/backend/src/config/app-config.module.ts:12](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/config/app-config.module.ts#L12) | Unresolved collection entry |
| 77 | `NEST-MOD-005` | [apps/backend/src/api/api.module.ts:101](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/api/api.module.ts#L101) | Unresolved collection entry |
| 78 | `NEST-MOD-005` | [apps/backend/src/api/health/health.module.ts:8](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/api/health/health.module.ts#L8) | Unresolved collection entry |
| 79 | `NEST-MOD-005` | [apps/backend/src/bullmq/bullmq.module.ts:16](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/bullmq.module.ts#L16) | Unresolved collection entry |
| 80 | `NEST-MOD-005` | [apps/backend/src/bullmq/bullmq.module.ts:32](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/bullmq.module.ts#L32) | Unresolved collection entry |
| 81 | `NEST-MOD-005` | [apps/backend/src/config/app-config.module.ts:12](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/config/app-config.module.ts#L12) | Unresolved collection entry |
| 82 | `NEST-MOD-008` | [apps/backend/src/bullmq/bullmq.module.ts:38](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/bullmq.module.ts#L38) | Unresolved collection entry |
| 83 | `NEST-MOD-008` | [apps/backend/src/config/app-config.module.ts:25](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/config/app-config.module.ts#L25) | Unresolved collection entry |
| 84 | `NEST-MOD-009` | [apps/backend/src/bullmq/bullmq.module.ts:38](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/bullmq.module.ts#L38) | Unresolved local export token |
| 85 | `NEST-MOD-009` | [apps/backend/src/config/app-config.module.ts:25](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/config/app-config.module.ts#L25) | Unresolved local export token |
| 86 | `NEST-QUEUE-001` | [apps/backend/src/bullmq/processors/indexing.processor.ts:103](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/src/bullmq/processors/indexing.processor.ts#L103) | Unresolved participant shape |
| 87 | `REACT-DOM-003` | [apps/frontend/src/components/Dialogs/DialogPrint.tsx:49](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/frontend/src/components/Dialogs/DialogPrint.tsx#L49) | A condition decides whether react-dom#createPortal runs |
| 88 | `SUPERTEST-007` | [apps/backend/test/reporting.e2e-spec.ts:71](https://github.com/oktomusic/oktomusic/blob/3478d8e1785629991e7593885c495c19ac43e8ac/apps/backend/test/reporting.e2e-spec.ts#L71) | Unresolved argument of supertest#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.7.4 | 0 | 280 | 64 | 0 |
| `zod` | 4.6.7 | 0 | 172 | 0 | 0 |
| `react` | 19.3.1 | 0 | 126 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 72 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 32 | 1 | 0 |
| `helmet` | 9.0.0 | 0 | 14 | 14 | 0 |
| `@nestjs/graphql` | 14.2.2 | 0 | 19 | 1 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 8 | 0 | 2 |
| `react-dom` | 19.3.1 | 0 | 8 | 1 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 8 | 0 | 0 |
| `bullmq` | 6.9.0 | 0 | 0 | 6 | 0 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 3 | 1 | 0 |
| `@nestjs/testing` | 12.7.4 | 0 | 2 | 0 | 0 |
| `graphql` | 17.1.0 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 1 |
| `express` | 5.3.0 | 0 | 1 | 0 | 0 |
| `@apollo/server` | 5.5.5 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `react-router` | 8.5.5 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.48 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **748** | **88** | **3** |

<details>
<summary>Results by rule (88 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 1 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 1 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 1 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 1 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 1 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 1 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 1 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 1 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 1 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 1 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 1 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 1 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 1 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 1 | 1 | 0 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 1 | 1 | 0 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 1 | 1 | 0 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 1 | 1 | 0 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 1 | 1 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 1 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-003`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45) | 0 | 5 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 8 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 1 | 1 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 45 | 17 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 49 | 13 | 0 |
| [`NEST-GQL-001`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/register-enum-type.factory.ts#L50-L66) | 0 | 10 | 0 | 0 |
| [`NEST-GQL-002`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/create-union-type.factory.ts#L58-L80) | 0 | 2 | 0 | 0 |
| [`NEST-GQL-003`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/create-union-type.factory.ts#L58-L80) | 0 | 2 | 0 | 0 |
| [`NEST-GQL-004`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115) | 0 | 5 | 0 | 0 |
| [`NEST-GQL-006`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L129-L148) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 37 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 16 | 5 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 16 | 5 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 16 | 5 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 16 | 5 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 16 | 5 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 34 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 11 | 2 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 1 | 2 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/parse-enum.pipe.ts#L43-L51) | 0 | 1 | 0 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 3 | 0 | 0 |
| [`NEST-QUEUE-001`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.explorer.ts#L112-L113) | 0 | 0 | 1 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 47 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 10 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 68 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 7 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 5 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 18 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 4 | 1 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 16 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 38 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 3 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 13 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 2 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 3 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 14 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 21 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 12 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 18 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 101 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.5 (rules cover 6.x).
- **No matching code.** The rules for `@nestjs/terminus`, `@prisma/client`, `cookie-parser`, `react-router`, `rxjs`, `tailwindcss`, `vite`, `vue` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 94 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/client`, `@as-integrations/express5`, `@base-ui/react`, `@commitlint/cli`, `@commitlint/config-conventional`, `@commitlint/types`, `@dnd-kit/react`, `@e18e/eslint-plugin`, `@graphql-codegen/cli`, `@graphql-codegen/client-preset`, `@graphql-typed-document-node/core`, `@lingui/cli`, `@lingui/core`, `@lingui/react`, `@lingui/vite-plugin`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@oxc-node/core`, `@prisma/adapter-pg`, `@rolldown/plugin-babel`, `@tailwindcss/vite`, `@types/cookie-parser`, `@types/express`, `@types/express-session`, `@types/hbs`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@valkey/valkey-glide`, `@vibrant/color`, `@vibrant/core`, `@vibrant/generator-default`, `@vibrant/image`, `@vibrant/quantizer-mmcq`, `@vite-pwa/assets-generator`, `@vite-pwa/vitepress`, `@vitejs/devtools`, `@vitejs/devtools-oxc`, `@vitejs/devtools-rolldown`, `@vitejs/devtools-vite`, `@vitejs/devtools-vitest`, `@vitest/coverage-v8`, `@vitest/ui`, `bumpp`, `discord-api-types`, `eslint-plugin-lingui`, `express-session`, `fast-xml-parser`, `graphql-config`, `graphql-subscriptions`, `graphql-ws`, `handlebars`, `hbs`, `http-proxy`, `http-proxy-middleware`, `husky`, `install`, `iovalkey`, `jotai`, `jotai-devtools`, `jotai-rolldown`, `jsdom`, `lightningcss`, `openid-client`, `oxc-transform-react`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `prisma`, `prisma-json-types-generator`, `react-icons`, `reflect-metadata`, `sharp`, `source-map-support`, `tsdown`, `typescript`, `valkey-glide-ioredis-adapter`, `vite-plugin-pwa`, `vite-plugin-sri-gen`, `vitepress`, `vitepress-plugin-group-icons`, `vitepress-plugin-llms`, `workbox-cacheable-response`, `workbox-core`, `workbox-expiration`, `workbox-precaching`, `workbox-range-requests`, `workbox-routing`, `workbox-strategies`, `workbox-window`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/oktomusic/oktomusic.git
cd oktomusic
git checkout 3478d8e1785629991e7593885c495c19ac43e8ac
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

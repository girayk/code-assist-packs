# sylv/micro

The scan reported no problems. 110 of the 528 checks stayed open.

| | |
|---|---|
| Project | [sylv/micro](https://github.com/sylv/micro) |
| Commit | [`a30a339`](https://github.com/sylv/micro/tree/a30a339abd0776759aeab20959e173ad95ed9b4c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 202 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 528 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 406 | The code follows the rule |
| Open | 110 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 12 | The rule does not concern this place or the installed version |
| **Total** | **528** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [sylv__micro.csv](sylv__micro.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 52 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 32 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 26 | Another function builds it. |
| **Total** | **110** | |

<details>
<summary>All 110 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [packages/api/src/modules/storage/storage.service.ts:103](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/storage/storage.service.ts#L103) | A condition decides whether @aws-sdk/client-s3#DeleteObjectCommand runs |
| 2 | `AWS-S3-004` | [packages/api/src/modules/storage/storage.service.ts:131](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/storage/storage.service.ts#L131) | A condition decides whether @aws-sdk/client-s3#GetObjectCommand runs |
| 3 | `AWS-S3-004` | [packages/api/src/modules/storage/storage.service.ts:212](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/storage/storage.service.ts#L212) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-005` | [packages/api/src/modules/storage/storage.service.ts:103](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/storage/storage.service.ts#L103) | A condition decides whether @aws-sdk/client-s3#DeleteObjectCommand runs |
| 5 | `AWS-S3-005` | [packages/api/src/modules/storage/storage.service.ts:131](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/storage/storage.service.ts#L131) | A condition decides whether @aws-sdk/client-s3#GetObjectCommand runs |
| 6 | `AWS-S3-005` | [packages/api/src/modules/storage/storage.service.ts:212](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/storage/storage.service.ts#L212) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 7 | `AWS-S3-007` | [packages/api/src/modules/storage/storage.service.ts:38](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/storage/storage.service.ts#L38) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 8 | `AWS-S3-008` | [packages/api/src/modules/storage/storage.service.ts:38](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/storage/storage.service.ts#L38) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 9 | `FASTIFY-014` | [packages/web/src/server/index.ts:94](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/web/src/server/index.ts#L94) | Cannot verify fastify#default handlerTimeout |
| 10 | `FASTIFY-016` | [packages/web/src/server/index.ts:94](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/web/src/server/index.ts#L94) | Cannot verify fastify#default bodyLimit |
| 11 | `FASTIFY-021` | [packages/web/src/server/index.ts:94](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/web/src/server/index.ts#L94) | Cannot verify fastify#default schema.body |
| 12 | `NEST-DI-006` | [packages/api/src/modules/auth/auth.service.ts:59](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/auth/auth.service.ts#L59) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [packages/api/src/modules/auth/auth.service.ts:60](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/auth/auth.service.ts#L60) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [packages/api/src/modules/file/file.controller.ts:36](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/file/file.controller.ts#L36) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [packages/api/src/modules/file/file.resolver.ts:25](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/file/file.resolver.ts#L25) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [packages/api/src/modules/file/file.service.ts:35](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/file/file.service.ts#L35) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [packages/api/src/modules/file/file.service.ts:36](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/file/file.service.ts#L36) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [packages/api/src/modules/invite/invite.resolver.ts:14](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/invite/invite.resolver.ts#L14) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [packages/api/src/modules/invite/invite.service.ts:17](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/invite/invite.service.ts#L17) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [packages/api/src/modules/invite/invite.service.ts:18](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/invite/invite.service.ts#L18) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [packages/api/src/modules/link/link.controller.ts:10](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/link/link.controller.ts#L10) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [packages/api/src/modules/link/link.resolver.ts:20](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/link/link.resolver.ts#L20) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [packages/api/src/modules/link/link.service.ts:12](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/link/link.service.ts#L12) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [packages/api/src/modules/paste/paste.resolver.ts:23](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/paste/paste.resolver.ts#L23) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [packages/api/src/modules/paste/paste.service.ts:12](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/paste/paste.service.ts#L12) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [packages/api/src/modules/storage/storage.service.ts:36](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/storage/storage.service.ts#L36) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [packages/api/src/modules/thumbnail/thumbnail.service.ts:39](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/thumbnail/thumbnail.service.ts#L39) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [packages/api/src/modules/user/user.controller.ts:26](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/user/user.controller.ts#L26) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [packages/api/src/modules/user/user.resolver.ts:36](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/user/user.resolver.ts#L36) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [packages/api/src/modules/user/user.service.ts:45](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/user/user.service.ts#L45) | Unsupported or implicit key |
| 31 | `NEST-GQL-005` | [packages/api/src/modules/app.module.ts:23](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L23) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 32 | `NEST-GUARD-002` | [packages/api/src/main.ts:27](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/main.ts#L27) | Unproven argument context |
| 33 | `NEST-JWT-001` | [packages/api/src/modules/auth/auth.service.ts:69](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/auth/auth.service.ts#L69) | Unresolved payload or options |
| 34 | `NEST-JWT-006` | [packages/api/src/modules/auth/auth.module.ts:16](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/auth/auth.module.ts#L16) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 35 | `NEST-MIKRO-001` | [packages/api/src/modules/app.module.ts:22](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L22) | Unresolved argument of @mikro-orm/nestjs#MikroOrmModule.forRoot |
| 36 | `NEST-MOD-001` | [packages/api/src/modules/app.module.ts:22](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L22) | Unresolved import marker |
| 37 | `NEST-MOD-001` | [packages/api/src/modules/app.module.ts:23](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L23) | Unresolved import marker |
| 38 | `NEST-MOD-001` | [packages/api/src/modules/app.module.ts:30](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L30) | Unresolved import marker |
| 39 | `NEST-MOD-001` | [packages/api/src/modules/app.module.ts:31](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L31) | Unresolved import marker |
| 40 | `NEST-MOD-001` | [packages/api/src/modules/auth/auth.module.ts:15](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/auth/auth.module.ts#L15) | Unresolved import marker |
| 41 | `NEST-MOD-001` | [packages/api/src/modules/auth/auth.module.ts:16](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/auth/auth.module.ts#L16) | Unresolved import marker |
| 42 | `NEST-MOD-001` | [packages/api/src/modules/file/file.module.ts:19](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/file/file.module.ts#L19) | Unresolved import marker |
| 43 | `NEST-MOD-001` | [packages/api/src/modules/invite/invite.module.ts:13](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/invite/invite.module.ts#L13) | Unresolved import marker |
| 44 | `NEST-MOD-001` | [packages/api/src/modules/link/link.module.ts:11](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/link/link.module.ts#L11) | Unresolved import marker |
| 45 | `NEST-MOD-001` | [packages/api/src/modules/paste/paste.module.ts:11](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/paste/paste.module.ts#L11) | Unresolved import marker |
| 46 | `NEST-MOD-001` | [packages/api/src/modules/storage/storage.module.ts:9](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/storage/storage.module.ts#L9) | Unresolved import marker |
| 47 | `NEST-MOD-001` | [packages/api/src/modules/thumbnail/thumbnail.module.ts:11](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/thumbnail/thumbnail.module.ts#L11) | Unresolved import marker |
| 48 | `NEST-MOD-001` | [packages/api/src/modules/user/user.module.ts:22](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/user/user.module.ts#L22) | Unresolved import marker |
| 49 | `NEST-MOD-002` | [packages/api/src/modules/app.module.ts:22](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L22) | Unresolved import marker |
| 50 | `NEST-MOD-002` | [packages/api/src/modules/app.module.ts:23](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L23) | Unresolved import marker |
| 51 | `NEST-MOD-002` | [packages/api/src/modules/app.module.ts:30](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L30) | Unresolved import marker |
| 52 | `NEST-MOD-002` | [packages/api/src/modules/app.module.ts:31](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L31) | Unresolved import marker |
| 53 | `NEST-MOD-002` | [packages/api/src/modules/auth/auth.module.ts:15](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/auth/auth.module.ts#L15) | Unresolved import marker |
| 54 | `NEST-MOD-002` | [packages/api/src/modules/auth/auth.module.ts:16](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/auth/auth.module.ts#L16) | Unresolved import marker |
| 55 | `NEST-MOD-002` | [packages/api/src/modules/file/file.module.ts:19](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/file/file.module.ts#L19) | Unresolved import marker |
| 56 | `NEST-MOD-002` | [packages/api/src/modules/invite/invite.module.ts:13](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/invite/invite.module.ts#L13) | Unresolved import marker |
| 57 | `NEST-MOD-002` | [packages/api/src/modules/link/link.module.ts:11](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/link/link.module.ts#L11) | Unresolved import marker |
| 58 | `NEST-MOD-002` | [packages/api/src/modules/paste/paste.module.ts:11](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/paste/paste.module.ts#L11) | Unresolved import marker |
| 59 | `NEST-MOD-002` | [packages/api/src/modules/storage/storage.module.ts:9](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/storage/storage.module.ts#L9) | Unresolved import marker |
| 60 | `NEST-MOD-002` | [packages/api/src/modules/thumbnail/thumbnail.module.ts:11](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/thumbnail/thumbnail.module.ts#L11) | Unresolved import marker |
| 61 | `NEST-MOD-002` | [packages/api/src/modules/user/user.module.ts:22](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/user/user.module.ts#L22) | Unresolved import marker |
| 62 | `NEST-MOD-003` | [packages/api/src/modules/app.module.ts:22](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L22) | Unresolved import marker |
| 63 | `NEST-MOD-003` | [packages/api/src/modules/app.module.ts:23](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L23) | Unresolved import marker |
| 64 | `NEST-MOD-003` | [packages/api/src/modules/app.module.ts:30](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L30) | Unresolved import marker |
| 65 | `NEST-MOD-003` | [packages/api/src/modules/app.module.ts:31](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L31) | Unresolved import marker |
| 66 | `NEST-MOD-003` | [packages/api/src/modules/auth/auth.module.ts:15](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/auth/auth.module.ts#L15) | Unresolved import marker |
| 67 | `NEST-MOD-003` | [packages/api/src/modules/auth/auth.module.ts:16](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/auth/auth.module.ts#L16) | Unresolved import marker |
| 68 | `NEST-MOD-003` | [packages/api/src/modules/file/file.module.ts:19](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/file/file.module.ts#L19) | Unresolved import marker |
| 69 | `NEST-MOD-003` | [packages/api/src/modules/invite/invite.module.ts:13](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/invite/invite.module.ts#L13) | Unresolved import marker |
| 70 | `NEST-MOD-003` | [packages/api/src/modules/link/link.module.ts:11](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/link/link.module.ts#L11) | Unresolved import marker |
| 71 | `NEST-MOD-003` | [packages/api/src/modules/paste/paste.module.ts:11](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/paste/paste.module.ts#L11) | Unresolved import marker |
| 72 | `NEST-MOD-003` | [packages/api/src/modules/storage/storage.module.ts:9](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/storage/storage.module.ts#L9) | Unresolved import marker |
| 73 | `NEST-MOD-003` | [packages/api/src/modules/thumbnail/thumbnail.module.ts:11](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/thumbnail/thumbnail.module.ts#L11) | Unresolved import marker |
| 74 | `NEST-MOD-003` | [packages/api/src/modules/user/user.module.ts:22](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/user/user.module.ts#L22) | Unresolved import marker |
| 75 | `NEST-MOD-004` | [packages/api/src/modules/app.module.ts:22](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L22) | Unresolved collection entry |
| 76 | `NEST-MOD-004` | [packages/api/src/modules/app.module.ts:23](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L23) | Unresolved collection entry |
| 77 | `NEST-MOD-004` | [packages/api/src/modules/app.module.ts:30](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L30) | Unresolved collection entry |
| 78 | `NEST-MOD-004` | [packages/api/src/modules/app.module.ts:31](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L31) | Unresolved collection entry |
| 79 | `NEST-MOD-004` | [packages/api/src/modules/auth/auth.module.ts:15](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/auth/auth.module.ts#L15) | Unresolved collection entry |
| 80 | `NEST-MOD-004` | [packages/api/src/modules/auth/auth.module.ts:16](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/auth/auth.module.ts#L16) | Unresolved collection entry |
| 81 | `NEST-MOD-004` | [packages/api/src/modules/file/file.module.ts:19](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/file/file.module.ts#L19) | Unresolved collection entry |
| 82 | `NEST-MOD-004` | [packages/api/src/modules/invite/invite.module.ts:13](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/invite/invite.module.ts#L13) | Unresolved collection entry |
| 83 | `NEST-MOD-004` | [packages/api/src/modules/link/link.module.ts:11](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/link/link.module.ts#L11) | Unresolved collection entry |
| 84 | `NEST-MOD-004` | [packages/api/src/modules/paste/paste.module.ts:11](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/paste/paste.module.ts#L11) | Unresolved collection entry |
| 85 | `NEST-MOD-004` | [packages/api/src/modules/storage/storage.module.ts:9](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/storage/storage.module.ts#L9) | Unresolved collection entry |
| 86 | `NEST-MOD-004` | [packages/api/src/modules/thumbnail/thumbnail.module.ts:11](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/thumbnail/thumbnail.module.ts#L11) | Unresolved collection entry |
| 87 | `NEST-MOD-004` | [packages/api/src/modules/user/user.module.ts:22](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/user/user.module.ts#L22) | Unresolved collection entry |
| 88 | `NEST-MOD-005` | [packages/api/src/modules/app.module.ts:22](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L22) | Unresolved collection entry |
| 89 | `NEST-MOD-005` | [packages/api/src/modules/app.module.ts:23](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L23) | Unresolved collection entry |
| 90 | `NEST-MOD-005` | [packages/api/src/modules/app.module.ts:30](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L30) | Unresolved collection entry |
| 91 | `NEST-MOD-005` | [packages/api/src/modules/app.module.ts:31](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/app.module.ts#L31) | Unresolved collection entry |
| 92 | `NEST-MOD-005` | [packages/api/src/modules/auth/auth.module.ts:15](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/auth/auth.module.ts#L15) | Unresolved collection entry |
| 93 | `NEST-MOD-005` | [packages/api/src/modules/auth/auth.module.ts:16](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/auth/auth.module.ts#L16) | Unresolved collection entry |
| 94 | `NEST-MOD-005` | [packages/api/src/modules/file/file.module.ts:19](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/file/file.module.ts#L19) | Unresolved collection entry |
| 95 | `NEST-MOD-005` | [packages/api/src/modules/invite/invite.module.ts:13](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/invite/invite.module.ts#L13) | Unresolved collection entry |
| 96 | `NEST-MOD-005` | [packages/api/src/modules/link/link.module.ts:11](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/link/link.module.ts#L11) | Unresolved collection entry |
| 97 | `NEST-MOD-005` | [packages/api/src/modules/paste/paste.module.ts:11](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/paste/paste.module.ts#L11) | Unresolved collection entry |
| 98 | `NEST-MOD-005` | [packages/api/src/modules/storage/storage.module.ts:9](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/storage/storage.module.ts#L9) | Unresolved collection entry |
| 99 | `NEST-MOD-005` | [packages/api/src/modules/thumbnail/thumbnail.module.ts:11](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/thumbnail/thumbnail.module.ts#L11) | Unresolved collection entry |
| 100 | `NEST-MOD-005` | [packages/api/src/modules/user/user.module.ts:22](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/user/user.module.ts#L22) | Unresolved collection entry |
| 101 | `NEST-PASSPORT-001` | [packages/api/src/modules/auth/strategies/jwt.strategy.ts:19](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/auth/strategies/jwt.strategy.ts#L19) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 102 | `NEST-PIPE-002` | [packages/api/src/main.ts:28](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/main.ts#L28) | Unproven argument context |
| 103 | `NEST-REFLECTOR-002` | [packages/api/src/modules/auth/guards/permission.guard.ts:17](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/modules/auth/guards/permission.guard.ts#L17) | Unresolved argument of @nestjs/core#Reflector |
| 104 | `NODEMAILER-002` | [packages/api/src/helpers/send-mail.helper.ts:4](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/helpers/send-mail.helper.ts#L4) | A condition decides whether nodemailer#default.createTransport runs |
| 105 | `NODEMAILER-003` | [packages/api/src/helpers/send-mail.helper.ts:4](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/helpers/send-mail.helper.ts#L4) | A condition decides whether nodemailer#default.createTransport runs |
| 106 | `NODEMAILER-004` | [packages/api/src/helpers/send-mail.helper.ts:4](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/helpers/send-mail.helper.ts#L4) | A condition decides whether nodemailer#default.createTransport runs |
| 107 | `NODEMAILER-007` | [packages/api/src/helpers/send-mail.helper.ts:4](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/helpers/send-mail.helper.ts#L4) | A condition decides whether nodemailer#default.createTransport runs |
| 108 | `NODEMAILER-008` | [packages/api/src/helpers/send-mail.helper.ts:4](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/helpers/send-mail.helper.ts#L4) | A condition decides whether nodemailer#default.createTransport runs |
| 109 | `NODEMAILER-009` | [packages/api/src/helpers/send-mail.helper.ts:4](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/helpers/send-mail.helper.ts#L4) | A condition decides whether nodemailer#default.createTransport runs |
| 110 | `NODEMAILER-010` | [packages/api/src/helpers/send-mail.helper.ts:4](https://github.com/sylv/micro/blob/a30a339abd0776759aeab20959e173ad95ed9b4c/packages/api/src/helpers/send-mail.helper.ts#L4) | A condition decides whether nodemailer#default.createTransport runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.1.3 | 0 | 252 | 87 | 0 |
| `react` | 19.3.0 | 0 | 47 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 44 | 0 | 0 |
| `@mikro-orm/nestjs` | 7.1.0 | 0 | 28 | 1 | 0 |
| `@nestjs/graphql` | 14.0.3 | 0 | 16 | 1 | 0 |
| `@aws-sdk/client-s3` | 3.1150.0 | 0 | 1 | 8 | 3 |
| `nodemailer` | 10.1.0 | 0 | 1 | 7 | 0 |
| `@vitejs/plugin-react` | 6.1.2 | 0 | 6 | 0 | 1 |
| `fastify` | 5.12.7 | 0 | 2 | 3 | 2 |
| `@nestjs/jwt` | 12.0.3 | 0 | 1 | 2 | 2 |
| `graphql` | 16.14.2 | 0 | 0 | 0 | 4 |
| `zustand` | 5.0.15 | 0 | 3 | 0 | 0 |
| `@mikro-orm/core` | 7.2.5 | 0 | 1 | 0 | 0 |
| `@mikro-orm/postgresql` | 7.2.5 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 1 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.4 | 0 | 1 | 0 | 0 |
| `vitest` | 5.0.4 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.1.3 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.2 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `yup` | 1.7.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **406** | **110** | **12** |

<details>
<summary>Results by rule (72 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 3 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 3 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 3 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 0 | 1 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 1 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 2 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 1 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 1 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 1 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 0 | 0 | 1 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 6 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 26 | 19 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 45 | 0 | 0 |
| [`NEST-GQL-004`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115) | 0 | 16 | 0 | 0 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 16 | 0 | 0 |
| [`NEST-GUARD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L114-L123) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 1 | 0 |
| [`NEST-MIKRO-001`](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L57-L60) | 0 | 0 | 1 | 0 |
| [`NEST-MIKRO-002`](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L83-L119) | 0 | 28 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 25 | 13 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 25 | 13 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 25 | 13 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 25 | 13 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 25 | 13 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 18 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 6 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 8 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 1 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 1 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 14 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 25 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 3 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 6 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 34 | 0 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `graphql` 16.14.2 (rules cover 17.x).
- **No matching code.** The rules for `@nestjs/platform-fastify`, `@nestjs/schedule`, `react-dom`, `rxjs`, `tailwindcss`, `yup` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 82 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@0no-co/graphqlsp`, `@atlasbot/configs`, `@biomejs/biome`, `@fastify/cookie`, `@fastify/helmet`, `@fastify/http-proxy`, `@fastify/multipart`, `@fastify/static`, `@jenyus-org/graphql-utils`, `@mercuriusjs/gateway`, `@mikro-orm/cli`, `@mikro-orm/decorators`, `@mikro-orm/migrations`, `@nestjs/common`, `@nestjs/mercurius`, `@parcel/watcher`, `@radix-ui/react-dropdown-menu`, `@ryanke/venera`, `@swc/core`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@types/bytes`, `@types/fluent-ffmpeg`, `@types/luxon`, `@types/mime-types`, `@types/node`, `@types/nodemailer`, `@types/passport-jwt`, `@types/react`, `@types/react-dom`, `@types/utf-8-validate`, `@urql/devtools`, `@urql/exchange-graphcache`, `babel-plugin-react-compiler`, `bcryptjs`, `bytes`, `chalk`, `class-transformer`, `class-validator`, `clsx`, `content-range`, `copy-to-clipboard`, `dayjs`, `dedent`, `devalue`, `escape-string-regexp`, `file-type`, `fluent-ffmpeg`, `formik`, `framer-motion`, `generate-avatar`, `gql.tada`, `handlebars`, `http-status-codes`, `immer`, `istextorbinary`, `luxon`, `mercurius`, `mime-types`, `ms`, `nanoid`, `normalize-url`, `otplib`, `passport-jwt`, `path-to-regexp`, `pretty-bytes`, `prism-react-renderer`, `qrcode.react`, `react-icons`, `react-markdown`, `react-streaming`, `reflect-metadata`, `remark-gfm`, `sharp`, `tsup`, `typescript`, `urql`, `utf-8-validate`, `vavite`, `vike`, `vike-react`, `zod-validation-error`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sylv/micro.git
cd micro
git checkout a30a339abd0776759aeab20959e173ad95ed9b4c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

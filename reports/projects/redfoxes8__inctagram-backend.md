# redfoxes8/inctagram-backend

The scan reported no problems. 67 of the 1,830 checks stayed open.

| | |
|---|---|
| Project | [redfoxes8/inctagram-backend](https://github.com/redfoxes8/inctagram-backend) |
| Commit | [`4bcaf8e`](https://github.com/redfoxes8/inctagram-backend/tree/4bcaf8e66ef61402e549a3a1086ecd33d776cff8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 846 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,830 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,231 | The code follows the rule |
| Open | 67 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 532 | The rule does not concern this place or the installed version |
| **Total** | **1,830** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [redfoxes8__inctagram-backend.csv](redfoxes8__inctagram-backend.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 52 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 15 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **67** | |

<details>
<summary>All 67 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [apps/micro-files-service/src/modules/files/infrastructure/aws/aws-storage.adapter.ts:150](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-files-service/src/modules/files/infrastructure/aws/aws-storage.adapter.ts#L150) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 2 | `AWS-S3-004` | [apps/micro-files-service/src/modules/files/infrastructure/aws/aws-storage.adapter.ts:168](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-files-service/src/modules/files/infrastructure/aws/aws-storage.adapter.ts#L168) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 3 | `AWS-S3-005` | [apps/micro-files-service/src/modules/files/infrastructure/aws/aws-storage.adapter.ts:150](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-files-service/src/modules/files/infrastructure/aws/aws-storage.adapter.ts#L150) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 4 | `DATEFNS-008` | [apps/main-gateway-service/src/modules/users/infrastructure/mappers/profile.prisma.mapper.ts:51](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/src/modules/users/infrastructure/mappers/profile.prisma.mapper.ts#L51) | A condition decides whether date-fns#format runs |
| 5 | `DATEFNS-011` | [apps/main-gateway-service/src/modules/users/application/use-cases/update-profile.use-case.ts:50](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/src/modules/users/application/use-cases/update-profile.use-case.ts#L50) | A condition decides whether date-fns#parse runs |
| 6 | `PG-001` | [apps/micro-post-service/test/reset-db.ts:78](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-post-service/test/reset-db.ts#L78) | A condition decides whether pg#Client runs |
| 7 | `PG-001` | [apps/micro-post-service/test/reset-db.ts:103](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-post-service/test/reset-db.ts#L103) | A condition decides whether pg#Client runs |
| 8 | `PG-004` | [apps/main-gateway-service/test/messenger/messenger-budget.fixture.ts:115](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/messenger/messenger-budget.fixture.ts#L115) | Unresolved condition argument of pg#Client |
| 9 | `PG-004` | [apps/micro-post-service/test/reset-db.ts:78](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-post-service/test/reset-db.ts#L78) | A condition decides whether pg#Client runs |
| 10 | `PG-004` | [apps/micro-post-service/test/reset-db.ts:103](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-post-service/test/reset-db.ts#L103) | A condition decides whether pg#Client runs |
| 11 | `PG-006` | [apps/main-gateway-service/test/messenger/messenger-budget.fixture.ts:115](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/messenger/messenger-budget.fixture.ts#L115) | Unresolved argument of pg#Client |
| 12 | `PG-006` | [apps/micro-post-service/test/reset-db.ts:78](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-post-service/test/reset-db.ts#L78) | A condition decides whether pg#Client runs |
| 13 | `PG-006` | [apps/micro-post-service/test/reset-db.ts:103](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-post-service/test/reset-db.ts#L103) | A condition decides whether pg#Client runs |
| 14 | `PG-008` | [apps/main-gateway-service/test/messenger/messenger-budget.fixture.ts:115](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/messenger/messenger-budget.fixture.ts#L115) | Cannot verify pg#Client text |
| 15 | `PG-008` | [apps/micro-post-service/test/reset-db.ts:78](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-post-service/test/reset-db.ts#L78) | A condition decides whether pg#Client runs |
| 16 | `PG-008` | [apps/micro-post-service/test/reset-db.ts:103](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-post-service/test/reset-db.ts#L103) | A condition decides whether pg#Client runs |
| 17 | `PG-010` | [apps/main-gateway-service/test/messenger/messenger-budget.fixture.ts:115](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/messenger/messenger-budget.fixture.ts#L115) | Unresolved condition argument of pg#Client |
| 18 | `PG-010` | [apps/micro-post-service/test/reset-db.ts:78](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-post-service/test/reset-db.ts#L78) | A condition decides whether pg#Client runs |
| 19 | `PG-010` | [apps/micro-post-service/test/reset-db.ts:103](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-post-service/test/reset-db.ts#L103) | A condition decides whether pg#Client runs |
| 20 | `PG-011` | [apps/main-gateway-service/test/messenger/messenger-budget.fixture.ts:79](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/messenger/messenger-budget.fixture.ts#L79) | Cannot verify pg#Client sslnegotiation |
| 21 | `PG-011` | [apps/micro-post-service/test/integration/smoke.integration-spec.ts:52](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-post-service/test/integration/smoke.integration-spec.ts#L52) | Cannot verify pg#Client sslnegotiation |
| 22 | `PG-011` | [apps/micro-post-service/test/reset-db.ts:43](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-post-service/test/reset-db.ts#L43) | Cannot verify pg#Client sslnegotiation |
| 23 | `PG-011` | [apps/micro-post-service/test/reset-db.ts:92](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-post-service/test/reset-db.ts#L92) | Cannot verify pg#Client sslnegotiation |
| 24 | `PRISMA-001` | [apps/micro-payment-service/test/integration/payment-gateway-entitlement.integration-spec.ts:219](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-payment-service/test/integration/payment-gateway-entitlement.integration-spec.ts#L219) | Unresolved argument of @prisma/client#PrismaClient |
| 25 | `PRISMA-001` | [apps/micro-payment-service/test/integration/process-due-subscription-reminders.integration-spec.ts:149](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-payment-service/test/integration/process-due-subscription-reminders.integration-spec.ts#L149) | Unresolved argument of @prisma/client#PrismaClient |
| 26 | `PRISMA-011` | [apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts:85](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts#L85) | A condition decides whether @prisma/client#PrismaClient runs |
| 27 | `PRISMA-011` | [apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts:88](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts#L88) | A condition decides whether @prisma/client#PrismaClient runs |
| 28 | `PRISMA-012` | [apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts:85](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts#L85) | A condition decides whether @prisma/client#PrismaClient runs |
| 29 | `PRISMA-012` | [apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts:88](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts#L88) | A condition decides whether @prisma/client#PrismaClient runs |
| 30 | `PRISMA-015` | [apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts:85](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts#L85) | A condition decides whether @prisma/client#PrismaClient runs |
| 31 | `PRISMA-015` | [apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts:88](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts#L88) | A condition decides whether @prisma/client#PrismaClient runs |
| 32 | `PRISMA-016` | [apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts:85](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts#L85) | A condition decides whether @prisma/client#PrismaClient runs |
| 33 | `PRISMA-016` | [apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts:88](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts#L88) | A condition decides whether @prisma/client#PrismaClient runs |
| 34 | `PRISMA-017` | [apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts:85](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts#L85) | A condition decides whether @prisma/client#PrismaClient runs |
| 35 | `PRISMA-017` | [apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts:88](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts#L88) | A condition decides whether @prisma/client#PrismaClient runs |
| 36 | `PRISMA-018` | [apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts:85](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts#L85) | A condition decides whether @prisma/client#PrismaClient runs |
| 37 | `PRISMA-018` | [apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts:88](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts#L88) | A condition decides whether @prisma/client#PrismaClient runs |
| 38 | `PRISMA-019` | [apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts:85](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts#L85) | A condition decides whether @prisma/client#PrismaClient runs |
| 39 | `PRISMA-019` | [apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts:88](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-payment-service/test/e2e/stripe-layer-c.e2e.ts#L88) | A condition decides whether @prisma/client#PrismaClient runs |
| 40 | `RXJS-002` | [apps/micro-post-service/src/modules/posts/application/queries/get-user-posts.handler.ts:59](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-post-service/src/modules/posts/application/queries/get-user-posts.handler.ts#L59) | A condition decides whether rxjs#timeout runs |
| 41 | `RXJS-006` | [apps/micro-post-service/src/modules/posts/application/queries/get-post-by-id.handler.ts:51](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-post-service/src/modules/posts/application/queries/get-post-by-id.handler.ts#L51) | A condition decides whether rxjs#firstValueFrom runs |
| 42 | `RXJS-006` | [apps/micro-post-service/src/modules/posts/application/queries/get-user-posts.handler.ts:57](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/micro-post-service/src/modules/posts/application/queries/get-user-posts.handler.ts#L57) | A condition decides whether rxjs#firstValueFrom runs |
| 43 | `SOCKETIO-004` | [apps/main-gateway-service/test/unit/notifications-websocket.gateway.spec.ts:82](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/unit/notifications-websocket.gateway.spec.ts#L82) | Unresolved argument of socket.io#Server |
| 44 | `SUPERTEST-001` | [apps/main-gateway-service/test/sessions/sessions.e2e-spec.ts:213](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/sessions/sessions.e2e-spec.ts#L213) | A condition decides whether supertest#default runs |
| 45 | `SUPERTEST-004` | [apps/main-gateway-service/test/superadmin/superadmin-payments.integration-spec.ts:1046](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/superadmin/superadmin-payments.integration-spec.ts#L1046) | Unresolved callback argument of supertest#default.set |
| 46 | `SUPERTEST-007` | [apps/main-gateway-service/test/sessions/sessions.e2e-spec.ts:213](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/sessions/sessions.e2e-spec.ts#L213) | A condition decides whether supertest#default runs |
| 47 | `SUPERTEST-007` | [apps/main-gateway-service/test/users/post-comments.integration-spec.ts:532](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/users/post-comments.integration-spec.ts#L532) | A condition decides whether supertest#default runs |
| 48 | `SUPERTEST-007` | [apps/main-gateway-service/test/users/post-comments.integration-spec.ts:542](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/users/post-comments.integration-spec.ts#L542) | A condition decides whether supertest#default runs |
| 49 | `SUPERTEST-007` | [apps/main-gateway-service/test/users/post-comments.integration-spec.ts:547](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/users/post-comments.integration-spec.ts#L547) | A condition decides whether supertest#default runs |
| 50 | `SUPERTEST-007` | [apps/main-gateway-service/test/users/post-comments.integration-spec.ts:560](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/users/post-comments.integration-spec.ts#L560) | A condition decides whether supertest#default runs |
| 51 | `SUPERTEST-007` | [apps/main-gateway-service/test/users/post-comments.integration-spec.ts:569](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/users/post-comments.integration-spec.ts#L569) | A condition decides whether supertest#default runs |
| 52 | `SUPERTEST-007` | [apps/main-gateway-service/test/users/post-comments.integration-spec.ts:571](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/users/post-comments.integration-spec.ts#L571) | A condition decides whether supertest#default runs |
| 53 | `SUPERTEST-007` | [apps/main-gateway-service/test/users/post-comments.integration-spec.ts:661](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/users/post-comments.integration-spec.ts#L661) | A condition decides whether supertest#default runs |
| 54 | `SUPERTEST-007` | [apps/main-gateway-service/test/users/post-comments.integration-spec.ts:667](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/users/post-comments.integration-spec.ts#L667) | A condition decides whether supertest#default runs |
| 55 | `SUPERTEST-007` | [apps/main-gateway-service/test/users/post-comments.integration-spec.ts:672](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/users/post-comments.integration-spec.ts#L672) | A condition decides whether supertest#default runs |
| 56 | `SUPERTEST-007` | [apps/main-gateway-service/test/users/post-comments.integration-spec.ts:677](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/users/post-comments.integration-spec.ts#L677) | A condition decides whether supertest#default runs |
| 57 | `SUPERTEST-009` | [apps/main-gateway-service/test/sessions/sessions.e2e-spec.ts:213](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/sessions/sessions.e2e-spec.ts#L213) | A condition decides whether supertest#default runs |
| 58 | `SUPERTEST-009` | [apps/main-gateway-service/test/users/post-comments.integration-spec.ts:532](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/users/post-comments.integration-spec.ts#L532) | A condition decides whether supertest#default runs |
| 59 | `SUPERTEST-009` | [apps/main-gateway-service/test/users/post-comments.integration-spec.ts:542](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/users/post-comments.integration-spec.ts#L542) | A condition decides whether supertest#default runs |
| 60 | `SUPERTEST-009` | [apps/main-gateway-service/test/users/post-comments.integration-spec.ts:547](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/users/post-comments.integration-spec.ts#L547) | A condition decides whether supertest#default runs |
| 61 | `SUPERTEST-009` | [apps/main-gateway-service/test/users/post-comments.integration-spec.ts:560](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/users/post-comments.integration-spec.ts#L560) | A condition decides whether supertest#default runs |
| 62 | `SUPERTEST-009` | [apps/main-gateway-service/test/users/post-comments.integration-spec.ts:569](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/users/post-comments.integration-spec.ts#L569) | A condition decides whether supertest#default runs |
| 63 | `SUPERTEST-009` | [apps/main-gateway-service/test/users/post-comments.integration-spec.ts:571](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/users/post-comments.integration-spec.ts#L571) | A condition decides whether supertest#default runs |
| 64 | `SUPERTEST-009` | [apps/main-gateway-service/test/users/post-comments.integration-spec.ts:661](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/users/post-comments.integration-spec.ts#L661) | A condition decides whether supertest#default runs |
| 65 | `SUPERTEST-009` | [apps/main-gateway-service/test/users/post-comments.integration-spec.ts:667](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/users/post-comments.integration-spec.ts#L667) | A condition decides whether supertest#default runs |
| 66 | `SUPERTEST-009` | [apps/main-gateway-service/test/users/post-comments.integration-spec.ts:672](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/users/post-comments.integration-spec.ts#L672) | A condition decides whether supertest#default runs |
| 67 | `SUPERTEST-009` | [apps/main-gateway-service/test/users/post-comments.integration-spec.ts:677](https://github.com/redfoxes8/inctagram-backend/blob/4bcaf8e66ef61402e549a3a1086ecd33d776cff8/apps/main-gateway-service/test/users/post-comments.integration-spec.ts#L677) | A condition decides whether supertest#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 1,017 | 24 | 0 |
| `@nestjs/cqrs` | 11.0.3 | 0 | 0 | 0 | 153 |
| `@nestjs/core` | 11.1.19 | 0 | 0 | 0 | 134 |
| `pg` | 8.20.0 | 0 | 75 | 18 | 14 |
| `@prisma/client` | 7.9.0 | 0 | 77 | 16 | 0 |
| `graphql` | 16.14.2 | 0 | 0 | 0 | 82 |
| `rxjs` | 7.8.2 | 0 | 59 | 3 | 0 |
| `@nestjs/testing` | 11.1.19 | 0 | 0 | 0 | 52 |
| `stripe` | 22.3.1 | 0 | 0 | 0 | 23 |
| `@nestjs/jwt` | 11.0.2 | 0 | 0 | 0 | 22 |
| `@nestjs/websockets` | 11.1.19 | 0 | 0 | 0 | 16 |
| `@nestjs/config` | 4.0.4 | 0 | 0 | 0 | 12 |
| `@nestjs/graphql` | 13.4.5 | 0 | 0 | 0 | 10 |
| `@aws-sdk/client-s3` | 3.1045.0 | 0 | 1 | 3 | 3 |
| `nodemailer` | 8.0.6 | 0 | 0 | 0 | 7 |
| `@nestjs/passport` | 11.0.5 | 0 | 0 | 0 | 2 |
| `date-fns` | 4.1.0 | 0 | 0 | 2 | 0 |
| `@nestjs/cli` | 11.0.19 | 0 | 0 | 0 | 1 |
| `@nestjs/swagger` | 11.4.1 | 0 | 0 | 0 | 1 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `express` | 5.2.1 | 0 | 1 | 0 | 0 |
| `socket.io` | 4.8.1 | 0 | 0 | 1 | 0 |
| `@apollo/server` | 5.5.1 | 0 | 0 | 0 | 0 |
| `@nestjs/microservices` | 11.1.19 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 6.1.3 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,231** | **67** | **532** |

<details>
<summary>Results by rule (104 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 2 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 1 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 2 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`COOKIE-PARSER-001`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L103-L104) | 0 | 1 | 0 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 1 | 0 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 0 | 0 | 13 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 0 | 0 | 13 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 0 | 0 | 14 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 0 | 0 | 14 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 0 | 0 | 14 |
| [`GRAPHQL-019`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L36-L45) | 0 | 0 | 0 | 6 |
| [`GRAPHQL-020`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L171-L173) | 0 | 0 | 0 | 6 |
| [`GRAPHQL-021`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/execute.ts#L725-L752) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-022`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/ExecutionArgs.ts#L23-L27) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 4 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 4 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 4 |
| [`NEST-CONTEXT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/execution-context-host.ts#L38-L55) | 0 | 0 | 0 | 1 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 0 | 0 | 72 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 0 | 42 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 0 | 39 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 2 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 1 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 1 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 14 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 14 |
| [`NEST-GQL-004`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115) | 0 | 0 | 0 | 9 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 0 | 1 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 33 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 0 | 10 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 12 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 0 | 0 | 4 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 0 | 4 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 7 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 7 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 7 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 7 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 7 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 11 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 2 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 3 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 0 | 2 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 3 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 0 | 1 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 0 | 2 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 50 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 3 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 0 | 5 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 0 | 0 | 3 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 0 | 0 | 3 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 0 | 5 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 11 | 2 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 10 | 3 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 10 | 3 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 3 | 10 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 13 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 10 | 3 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 4 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 4 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 4 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 4 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 13 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 2 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 11 | 2 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 11 | 2 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 11 | 2 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 11 | 2 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 11 | 2 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 11 | 2 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 11 | 2 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 13 | 1 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 38 | 2 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 2 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 6 | 0 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 2 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 2 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 2 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 2 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 2 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 0 | 1 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 0 | 1 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 0 | 1 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 0 | 8 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 2 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 144 | 1 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 573 | 1 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 188 | 11 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 112 | 11 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.1 (rules cover 6.x), `@nestjs/cli` 11.0.19 (rules cover 12.x), `@nestjs/config` 4.0.4 (rules cover 12.x), `@nestjs/core` 11.1.19 (rules cover 12.x), `@nestjs/cqrs` 11.0.3 (rules cover 12.x), `@nestjs/graphql` 13.4.5 (rules cover 14.x), `@nestjs/jwt` 11.0.2 (rules cover 12.x), `@nestjs/microservices` 11.1.19 (rules cover 12.x), `@nestjs/passport` 11.0.5 (rules cover 12.x), `@nestjs/schedule` 6.1.3 (rules cover 12.x), `@nestjs/swagger` 11.4.1 (rules cover 12.x), `@nestjs/testing` 11.1.19 (rules cover 12.x), `@nestjs/websockets` 11.1.19 (rules cover 12.x), `graphql` 16.14.2 (rules cover 17.x), `nodemailer` 8.0.6 (rules cover 10.x), `stripe` 22.3.1 (rules cover 23.x).
- **No matching code.** The rules for `passport` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 63 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@aws-sdk/client-sqs`, `@aws-sdk/s3-presigned-post`, `@aws-sdk/s3-request-presigner`, `@bufbuild/buf`, `@eslint/eslintrc`, `@eslint/js`, `@golevelup/nestjs-rabbitmq`, `@grpc/grpc-js`, `@grpc/proto-loader`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@nestlab/google-recaptcha`, `@paypal/paypal-server-sdk`, `@prisma/adapter-pg`, `@prisma/client-runtime-utils`, `@types/bcrypt`, `@types/cookie-parser`, `@types/express`, `@types/jest`, `@types/node`, `@types/passport-jwt`, `@types/passport-local`, `@types/supertest`, `@types/ws`, `amqp-connection-manager`, `amqplib`, `bcrypt`, `class-transformer`, `class-validator`, `concurrently`, `cross-env`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `google-auth-library`, `graphql-ws`, `handlebars`, `jest`, `nestjs-prisma`, `passport-jwt`, `passport-local`, `prettier`, `prisma`, `reflect-metadata`, `socket.io-client`, `source-map-support`, `sqs-consumer`, `swagger-ui-express`, `ts-jest`, `ts-loader`, `ts-node`, `ts-proto`, `tsconfig-paths`, `tsx`, `typescript`, `typescript-eslint`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/redfoxes8/inctagram-backend.git
cd inctagram-backend
git checkout 4bcaf8e66ef61402e549a3a1086ecd33d776cff8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

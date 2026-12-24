# safe-global/safe-client-gateway

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [safe-global/safe-client-gateway](https://github.com/safe-global/safe-client-gateway) |
| Commit | [`6fc44f0`](https://github.com/safe-global/safe-client-gateway/tree/6fc44f0f88ad0e496acb04c8c043502e0239b0a7) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 2,418 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 13,718 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 13,633 | The code follows the rule |
| Open | 67 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 17 | The rule does not concern this place or the installed version |
| **Total** | **13,718** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [safe-global__safe-client-gateway.csv.gz](safe-global__safe-client-gateway.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TYPEORM-011`, 1 place

| | |
|---|---|
| Rule | `TYPEORM-011` ([source](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535)) |
| Severity | Warning |
| Library | `typeorm` 1.1.3 |
| Review | Not reviewed |

**Problem.** DataSource.query() forwards the SQL text to the driver verbatim, so interpolated runtime values bypass parameter binding.

**Fix.** Use parameters: dataSource.query('SELECT * FROM users WHERE id = $1', [id]), or express the query with the query builder.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 65 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **67** | |

<details>
<summary>All 67 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/datasources/storage/aws-cloud-storage-api.service.ts:95](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/datasources/storage/aws-cloud-storage-api.service.ts#L95) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 2 | `AWS-S3-005` | [src/datasources/storage/aws-cloud-storage-api.service.ts:95](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/datasources/storage/aws-cloud-storage-api.service.ts#L95) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 3 | `JWT-002` | [src/datasources/jwt/jwt.module.ts:25](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/datasources/jwt/jwt.module.ts#L25) | Unresolved condition argument of jsonwebtoken#default.sign |
| 4 | `JWT-002` | [src/modules/auth/domain/auth.repository.spec.ts:98](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/auth/domain/auth.repository.spec.ts#L98) | Unresolved argument of jsonwebtoken#sign |
| 5 | `JWT-002` | [src/modules/auth/oidc/auth0/\_\_tests\_\_/auth0-jwks.helper.ts:78](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/auth/oidc/auth0/__tests__/auth0-jwks.helper.ts#L78) | Unresolved argument of jsonwebtoken#default.sign |
| 6 | `JWT-002` | [src/modules/auth/oidc/routes/oidc-auth.controller.integration.spec.ts:440](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/auth/oidc/routes/oidc-auth.controller.integration.spec.ts#L440) | Unresolved argument of jsonwebtoken#sign |
| 7 | `JWT-003` | [src/datasources/jwt/jwt.module.ts:45](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/datasources/jwt/jwt.module.ts#L45) | Unresolved argument of jsonwebtoken#default.verify |
| 8 | `JWT-003` | [src/datasources/jwt/jwt.module.ts:63](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/datasources/jwt/jwt.module.ts#L63) | Unresolved argument of jsonwebtoken#default.verify |
| 9 | `JWT-004` | [src/datasources/jwt/jwt.module.ts:45](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/datasources/jwt/jwt.module.ts#L45) | Unresolved condition argument of jsonwebtoken#default.verify |
| 10 | `JWT-004` | [src/datasources/jwt/jwt.module.ts:63](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/datasources/jwt/jwt.module.ts#L63) | Unresolved condition argument of jsonwebtoken#default.verify |
| 11 | `JWT-008` | [src/datasources/jwt/jwt.module.ts:25](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/datasources/jwt/jwt.module.ts#L25) | Cannot verify jsonwebtoken#default.sign algorithm |
| 12 | `JWT-009` | [src/datasources/jwt/jwt.module.ts:45](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/datasources/jwt/jwt.module.ts#L45) | Cannot verify jsonwebtoken#default.verify algorithms |
| 13 | `JWT-009` | [src/datasources/jwt/jwt.module.ts:63](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/datasources/jwt/jwt.module.ts#L63) | Cannot verify jsonwebtoken#default.verify algorithms |
| 14 | `JWT-011` | [src/modules/auth/oidc/auth0/\_\_tests\_\_/auth0-jwks.helper.ts:78](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/auth/oidc/auth0/__tests__/auth0-jwks.helper.ts#L78) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 15 | `JWT-016` | [src/datasources/jwt/jwt.module.ts:45](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/datasources/jwt/jwt.module.ts#L45) | Cannot verify jsonwebtoken#default.verify algorithms |
| 16 | `JWT-016` | [src/datasources/jwt/jwt.module.ts:63](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/datasources/jwt/jwt.module.ts#L63) | Cannot verify jsonwebtoken#default.verify algorithms |
| 17 | `NEST-FILTER-001` | [src/modules/relay/routes/relay.controller.ts:207](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/relay/routes/relay.controller.ts#L207) | Unproven argument context |
| 18 | `NEST-FILTER-001` | [src/modules/reports/routes/reports.controller.ts:42](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/reports/routes/reports.controller.ts#L42) | Unproven argument context |
| 19 | `NEST-FILTER-001` | [src/modules/safe-shield/routes/space-safe-shield.controller.ts:46](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/safe-shield/routes/space-safe-shield.controller.ts#L46) | Unproven argument context |
| 20 | `NEST-FILTER-001` | [src/modules/spaces/routes/members/members.controller.ts:249](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/spaces/routes/members/members.controller.ts#L249) | Unproven argument context |
| 21 | `NEST-FILTER-001` | [src/modules/spaces/routes/spaces.controller.ts:146](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/spaces/routes/spaces.controller.ts#L146) | Unproven argument context |
| 22 | `NEST-FILTER-001` | [src/modules/spaces/routes/spaces.controller.ts:217](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/spaces/routes/spaces.controller.ts#L217) | Unproven argument context |
| 23 | `NEST-FILTER-001` | [src/modules/surveys/routes/surveys.controller.ts:124](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/surveys/routes/surveys.controller.ts#L124) | Unproven argument context |
| 24 | `NEST-FILTER-001` | [src/modules/transactions/routes/space-transactions.controller.ts:246](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/transactions/routes/space-transactions.controller.ts#L246) | Unproven argument context |
| 25 | `NEST-FILTER-001` | [src/modules/transactions/routes/space-transactions.controller.ts:338](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/transactions/routes/space-transactions.controller.ts#L338) | Unproven argument context |
| 26 | `NEST-GUARD-001` | [src/routes/common/auth/auth.decorator.integration.spec.ts:46](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/routes/common/auth/auth.decorator.integration.spec.ts#L46) | Unproven argument context |
| 27 | `NEST-QUEUE-004` | [src/modules/month-end-balances/consumers/month-end-capture.consumer.ts:33](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/month-end-balances/consumers/month-end-capture.consumer.ts#L33) | Unproven registration of "month-end-capture" in MonthEndCaptureConsumer |
| 28 | `NEST-QUEUE-004` | [src/modules/safenet/domain/safenet-checks-queue.service.ts:12](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/safenet/domain/safenet-checks-queue.service.ts#L12) | Unproven registration of "safenet-checks" in SafenetChecksQueue |
| 29 | `PINO-003` | [src/logging/pino-logger.factory.ts:20](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/logging/pino-logger.factory.ts#L20) | Cannot verify pino#pino transport |
| 30 | `SUPERTEST-001` | [src/modules/relay/routes/relay.controller.integration.spec.ts:893](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/relay/routes/relay.controller.integration.spec.ts#L893) | Unresolved argument of supertest#default |
| 31 | `SUPERTEST-001` | [src/modules/relay/routes/relay.controller.integration.spec.ts:958](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/relay/routes/relay.controller.integration.spec.ts#L958) | Unresolved argument of supertest#default |
| 32 | `SUPERTEST-001` | [src/modules/relay/routes/relay.controller.integration.spec.ts:1030](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/relay/routes/relay.controller.integration.spec.ts#L1030) | Unresolved argument of supertest#default |
| 33 | `SUPERTEST-001` | [src/modules/relay/routes/relay.controller.integration.spec.ts:1095](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/relay/routes/relay.controller.integration.spec.ts#L1095) | Unresolved argument of supertest#default |
| 34 | `SUPERTEST-001` | [src/modules/spaces/routes/elevation.integration.spec.ts:460](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/spaces/routes/elevation.integration.spec.ts#L460) | Unresolved argument of supertest#default |
| 35 | `SUPERTEST-001` | [src/modules/spaces/routes/elevation.integration.spec.ts:502](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/spaces/routes/elevation.integration.spec.ts#L502) | Unresolved argument of supertest#default |
| 36 | `SUPERTEST-007` | [src/modules/relay/routes/relay.controller.integration.spec.ts:893](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/relay/routes/relay.controller.integration.spec.ts#L893) | Unresolved argument of supertest#default |
| 37 | `SUPERTEST-007` | [src/modules/relay/routes/relay.controller.integration.spec.ts:958](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/relay/routes/relay.controller.integration.spec.ts#L958) | Unresolved argument of supertest#default |
| 38 | `SUPERTEST-007` | [src/modules/relay/routes/relay.controller.integration.spec.ts:1030](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/relay/routes/relay.controller.integration.spec.ts#L1030) | Unresolved argument of supertest#default |
| 39 | `SUPERTEST-007` | [src/modules/relay/routes/relay.controller.integration.spec.ts:1095](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/relay/routes/relay.controller.integration.spec.ts#L1095) | Unresolved argument of supertest#default |
| 40 | `SUPERTEST-009` | [src/modules/relay/routes/relay.controller.integration.spec.ts:893](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/relay/routes/relay.controller.integration.spec.ts#L893) | Unresolved argument of supertest#default |
| 41 | `SUPERTEST-009` | [src/modules/relay/routes/relay.controller.integration.spec.ts:893](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/relay/routes/relay.controller.integration.spec.ts#L893) | Unresolved argument of supertest#default |
| 42 | `SUPERTEST-009` | [src/modules/relay/routes/relay.controller.integration.spec.ts:958](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/relay/routes/relay.controller.integration.spec.ts#L958) | Unresolved argument of supertest#default |
| 43 | `SUPERTEST-009` | [src/modules/relay/routes/relay.controller.integration.spec.ts:958](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/relay/routes/relay.controller.integration.spec.ts#L958) | Unresolved argument of supertest#default |
| 44 | `SUPERTEST-009` | [src/modules/relay/routes/relay.controller.integration.spec.ts:1030](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/relay/routes/relay.controller.integration.spec.ts#L1030) | Unresolved argument of supertest#default |
| 45 | `SUPERTEST-009` | [src/modules/relay/routes/relay.controller.integration.spec.ts:1030](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/relay/routes/relay.controller.integration.spec.ts#L1030) | Unresolved argument of supertest#default |
| 46 | `SUPERTEST-009` | [src/modules/relay/routes/relay.controller.integration.spec.ts:1095](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/relay/routes/relay.controller.integration.spec.ts#L1095) | Unresolved argument of supertest#default |
| 47 | `SUPERTEST-009` | [src/modules/relay/routes/relay.controller.integration.spec.ts:1095](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/relay/routes/relay.controller.integration.spec.ts#L1095) | Unresolved argument of supertest#default |
| 48 | `TYPEORM-007` | [src/modules/entitlements/routes/entitlements.service.integration.spec.ts:200](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/entitlements/routes/entitlements.service.integration.spec.ts#L200) | Cannot verify typeorm#DataSource.getRepository where |
| 49 | `TYPEORM-007` | [src/modules/entitlements/routes/entitlements.service.integration.spec.ts:223](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/entitlements/routes/entitlements.service.integration.spec.ts#L223) | Cannot verify typeorm#DataSource.getRepository where |
| 50 | `TYPEORM-008` | [src/modules/spaces/domain/address-books/address-book-items.repository.ts:216](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/spaces/domain/address-books/address-book-items.repository.ts#L216) | Cannot verify typeorm#EntityManager where |
| 51 | `TYPEORM-008` | [src/modules/users/domain/users.repository.ts:347](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/users/domain/users.repository.ts#L347) | Cannot verify typeorm#EntityManager where |
| 52 | `TYPEORM-008` | [src/modules/users/domain/users.repository.ts:384](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/users/domain/users.repository.ts#L384) | Cannot verify typeorm#EntityManager where |
| 53 | `TYPEORM-009` | [src/modules/notifications/domain/v2/notifications.repository.integration.spec.ts:1268](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/notifications/domain/v2/notifications.repository.integration.spec.ts#L1268) | Unresolved argument of typeorm#DataSource.getRepository |
| 54 | `TYPEORM-009` | [src/modules/spaces/domain/spaces.repository.integration.spec.ts:192](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/spaces/domain/spaces.repository.integration.spec.ts#L192) | Unresolved argument of typeorm#DataSource.getRepository |
| 55 | `TYPEORM-009` | [src/modules/users/domain/members/members.repository.integration.spec.ts:265](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/users/domain/members/members.repository.integration.spec.ts#L265) | Unresolved argument of typeorm#DataSource.getRepository |
| 56 | `TYPEORM-009` | [src/modules/users/domain/users.repository.integration.spec.ts:189](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/users/domain/users.repository.integration.spec.ts#L189) | Unresolved argument of typeorm#DataSource.getRepository |
| 57 | `TYPEORM-009` | [src/modules/wallets/domain/wallets.repository.integration.spec.ts:167](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/wallets/domain/wallets.repository.integration.spec.ts#L167) | Unresolved argument of typeorm#DataSource.getRepository |
| 58 | `TYPEORM-010` | [src/modules/users/domain/users.repository.ts:139](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/users/domain/users.repository.ts#L139) | Unresolved argument of typeorm#EntityManager |
| 59 | `TYPEORM-010` | [src/modules/users/domain/users.repository.ts:383](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/users/domain/users.repository.ts#L383) | Unresolved argument of typeorm#EntityManager |
| 60 | `TYPEORM-010` | [src/modules/users/domain/users.repository.ts:439](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/users/domain/users.repository.ts#L439) | Unresolved argument of typeorm#EntityManager |
| 61 | `TYPEORM-011` | [scripts/backfill-field-encryption.ts:342](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/scripts/backfill-field-encryption.ts#L342) | Unresolved argument of typeorm#DataSource |
| 62 | `TYPEORM-011` | [scripts/backfill-field-encryption.ts:454](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/scripts/backfill-field-encryption.ts#L454) | Unresolved argument of typeorm#DataSource |
| 63 | `TYPEORM-011` | [scripts/backfill-field-encryption.ts:466](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/scripts/backfill-field-encryption.ts#L466) | Unresolved argument of typeorm#DataSource |
| 64 | `TYPEORM-011` | [scripts/mark-deployed-counterfactual-safes.ts:101](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/scripts/mark-deployed-counterfactual-safes.ts#L101) | Unresolved argument of typeorm#DataSource |
| 65 | `TYPEORM-011` | [scripts/mark-deployed-counterfactual-safes.ts:116](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/scripts/mark-deployed-counterfactual-safes.ts#L116) | Unresolved argument of typeorm#DataSource |
| 66 | `ZOD-027` | [src/modules/data-decoder/domain/v2/entities/data-decoded.entity.ts:41](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/data-decoder/domain/v2/entities/data-decoded.entity.ts#L41) | Unresolved argument of zod#z.object |
| 67 | `ZOD-027` | [src/modules/data-decoder/domain/v2/entities/data-decoded.entity.ts:51](https://github.com/safe-global/safe-client-gateway/blob/6fc44f0f88ad0e496acb04c8c043502e0239b0a7/src/modules/data-decoder/domain/v2/entities/data-decoded.entity.ts#L51) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 11,799 | 18 | 0 |
| `zod` | 4.6.7 | 0 | 1,559 | 2 | 1 |
| `@nestjs/core` | 12.6.0 | 0 | 90 | 10 | 0 |
| `typeorm` | 1.1.3 | 1 | 77 | 18 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 49 | 14 | 2 |
| `@nestjs/testing` | 12.6.0 | 0 | 23 | 0 | 0 |
| `redis` | 6.4.0 | 0 | 5 | 0 | 8 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 10 | 2 | 0 |
| `pino` | 10.4.0 | 0 | 3 | 1 | 3 |
| `@aws-sdk/client-s3` | 3.1176.0 | 0 | 2 | 2 | 1 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 4 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 0 | 1 |
| `jose` | 6.2.19 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 12.1.2 | 0 | 1 | 0 | 1 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 1 | 0 | 0 |
| `bullmq` | 6.7.5 | 0 | 1 | 0 | 0 |
| `ioredis` | 6.0.0 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.0 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 1 | 0 | 0 |
| `@nestjs/cache-manager` | 12.0.5 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.6.0 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **13,633** | **67** | **17** |

<details>
<summary>Results by rule (84 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 1 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 1 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 1 | 0 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 6 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 2 | 4 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 6 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 6 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 5 | 1 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 2 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 5 | 1 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 6 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 2 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 2 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 6 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 2 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 6 | 9 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 82 | 1 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 0 | 2 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 7 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 3 | 0 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 23 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 3 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 2 | 0 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1,747 | 6 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 5,852 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1,747 | 4 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2,452 | 8 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 13 | 2 | 0 |
| [`TYPEORM-008`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 3 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 1 | 5 | 0 |
| [`TYPEORM-010`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 3 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 1 | 20 | 5 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 42 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 21 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 20 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 28 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 3 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 14 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 14 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 3 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 379 | 2 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 110 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 162 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 802 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/cache-manager`, `@nestjs/platform-fastify`, `@nestjs/schedule`, `rxjs` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 45 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-kms`, `@aws-sdk/client-sesv2`, `@aws-sdk/credential-provider-web-identity`, `@aws-sdk/lib-storage`, `@aws-sdk/s3-request-presigner`, `@biomejs/biome`, `@blockaid/client`, `@faker-js/faker`, `@fastify/cookie`, `@fastify/static`, `@fingerprintjs/fingerprintjs-pro-server-api`, `@nestjs/common`, `@safe-global/safe-deployments`, `@safe-global/safe-modules-deployments`, `@smithy/util-stream`, `@swc/core`, `@types/amqplib`, `@types/jsonwebtoken`, `@types/lodash`, `@types/node`, `@types/sanitize-html`, `@types/semver`, `@types/supertest`, `@vitest/coverage-v8`, `amqp-connection-manager`, `amqplib`, `aws-sdk-client-mock`, `cache-manager`, `concurrently`, `corepack`, `csv-stringify`, `dd-trace`, `ecdsa-sig-formatter`, `husky`, `lodash`, `nestjs-cls`, `pino-pretty`, `postgres`, `reflect-metadata`, `sanitize-html`, `semver`, `typescript`, `undici`, `unplugin-swc`, `viem`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/safe-global/safe-client-gateway.git
cd safe-client-gateway
git checkout 6fc44f0f88ad0e496acb04c8c043502e0239b0a7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

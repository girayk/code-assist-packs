# BrahimAbdelli/nestier

The scan reported no problems. 156 of the 1,136 checks stayed open.

| | |
|---|---|
| Project | [BrahimAbdelli/nestier](https://github.com/BrahimAbdelli/nestier), "A production-ready NestJS boilerplate with Hexagonal Architecture, Generic Repository Pattern, and comprehensive testing" |
| Commit | [`51caf92`](https://github.com/BrahimAbdelli/nestier/tree/51caf9232f868de62997144e408e7bf8fa2cbf30) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 214 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,136 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 944 | The code follows the rule |
| Open | 156 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 36 | The rule does not concern this place or the installed version |
| **Total** | **1,136** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [BrahimAbdelli__nestier.csv](BrahimAbdelli__nestier.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 72 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 53 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 31 | Another function builds it. |
| **Total** | **156** | |

<details>
<summary>All 156 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [src/modules/user/application/services/user.service.ts:203](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/application/services/user.service.ts#L203) | Unresolved argument of jsonwebtoken#sign |
| 2 | `JWT-002` | [src/modules/user/application/services/user.service.ts:208](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/application/services/user.service.ts#L208) | Unresolved argument of jsonwebtoken#sign |
| 3 | `JWT-002` | [src/shared/common/test/test-token.factory.ts:7](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/test/test-token.factory.ts#L7) | Unresolved argument of jsonwebtoken#sign |
| 4 | `JWT-003` | [src/modules/user/application/services/user.service.ts:109](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/application/services/user.service.ts#L109) | Unresolved argument of jsonwebtoken#verify |
| 5 | `JWT-003` | [src/modules/user/infrastructure/middleware/authentication.middleware.ts:31](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/infrastructure/middleware/authentication.middleware.ts#L31) | Unresolved argument of jsonwebtoken#verify |
| 6 | `JWT-004` | [src/modules/user/application/services/user.service.ts:109](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/application/services/user.service.ts#L109) | Unresolved argument of jsonwebtoken#verify |
| 7 | `JWT-004` | [src/modules/user/infrastructure/middleware/authentication.middleware.ts:31](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/infrastructure/middleware/authentication.middleware.ts#L31) | Unresolved argument of jsonwebtoken#verify |
| 8 | `NEST-DI-001` | [src/modules/category/category.module.ts:31](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/category/category.module.ts#L31) | unresolved or non-value call at src/modules/category/category.module.ts:31 |
| 9 | `NEST-DI-001` | [src/modules/product/product.module.ts:37](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/product.module.ts#L37) | unresolved or non-value call at src/modules/product/product.module.ts:37 |
| 10 | `NEST-DI-001` | [src/modules/product/product.module.ts:48](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/product.module.ts#L48) | unresolved or non-value call at src/modules/product/product.module.ts:48 |
| 11 | `NEST-DI-001` | [src/modules/user/user.module.ts:54](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L54) | unresolved or non-value call at src/modules/user/user.module.ts:54 |
| 12 | `NEST-DI-001` | [src/modules/user/user.module.ts:65](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L65) | unresolved or non-value call at src/modules/user/user.module.ts:65 |
| 13 | `NEST-DI-006` | [src/modules/base/application/services/base.service.ts:22](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/application/services/base.service.ts#L22) | Unresolved registration path declaration:src/modules/base/domain/repositories/base.repository.ts#BaseRepository |
| 14 | `NEST-DI-006` | [src/modules/base/application/services/base.service.ts:22](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/application/services/base.service.ts#L22) | Unresolved registration path declaration:src/modules/base/domain/repositories/base.repository.ts#BaseRepository |
| 15 | `NEST-DI-006` | [src/modules/base/application/services/base.service.ts:23](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/application/services/base.service.ts#L23) | unavailable value REQUEST at src/modules/base/application/services/base.service.ts:23 |
| 16 | `NEST-DI-006` | [src/modules/base/application/services/base.service.ts:23](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/application/services/base.service.ts#L23) | unavailable value REQUEST at src/modules/base/application/services/base.service.ts:23 |
| 17 | `NEST-DI-006` | [src/modules/base/application/services/base.service.ts:23](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/application/services/base.service.ts#L23) | Overlapping constructor metadata |
| 18 | `NEST-DI-006` | [src/modules/base/application/services/base.service.ts:24](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/application/services/base.service.ts#L24) | Unresolved registration path declaration:src/shared/common/logger/logger.service.ts#Logger |
| 19 | `NEST-DI-006` | [src/modules/base/application/services/base.service.ts:24](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/application/services/base.service.ts#L24) | Unresolved registration path declaration:src/shared/common/logger/logger.service.ts#Logger |
| 20 | `NEST-DI-006` | [src/modules/base/infrastructure/adapters/mappers/base-entity-mapper.interface.ts:15](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/infrastructure/adapters/mappers/base-entity-mapper.interface.ts#L15) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/modules/base/infrastructure/adapters/repositories/orm-base.repository.ts:19](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/infrastructure/adapters/repositories/orm-base.repository.ts#L19) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/modules/base/infrastructure/adapters/repositories/orm-base.repository.ts:20](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/infrastructure/adapters/repositories/orm-base.repository.ts#L20) | Unresolved registration path declaration:src/modules/base/infrastructure/adapters/mappers/base-entity-mapper.interface.ts#BaseEntityMapperInterface |
| 23 | `NEST-DI-006` | [src/modules/base/infrastructure/adapters/repositories/orm-base.repository.ts:21](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/infrastructure/adapters/repositories/orm-base.repository.ts#L21) | Unresolved registration path declaration:src/shared/common/logger/logger.service.ts#Logger |
| 24 | `NEST-DI-006` | [src/modules/base/presentation/dtos/base-dto-mapper.interface.ts:29](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/presentation/dtos/base-dto-mapper.interface.ts#L29) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/modules/category/application/services/category.service.ts:13](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/category/application/services/category.service.ts#L13) | unavailable value REQUEST at src/modules/category/application/services/category.service.ts:13 |
| 26 | `NEST-DI-006` | [src/modules/category/category.module.ts:31](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/category/category.module.ts#L31) | unresolved or non-value call at src/modules/category/category.module.ts:31 |
| 27 | `NEST-DI-006` | [src/modules/category/infrastructure/adapters/mappers/category-entity.mapper.profile.ts:9](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/category/infrastructure/adapters/mappers/category-entity.mapper.profile.ts#L9) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/modules/category/infrastructure/adapters/mappers/category-entity.mapper.ts:10](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/category/infrastructure/adapters/mappers/category-entity.mapper.ts#L10) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/modules/category/presentation/mappers/category-dto.mapper.profile.ts:13](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/category/presentation/mappers/category-dto.mapper.profile.ts#L13) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/modules/category/presentation/mappers/category-dto.mapper.ts:21](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/category/presentation/mappers/category-dto.mapper.ts#L21) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [src/modules/category/presentation/mappers/category-dto.mapper.ts:21](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/category/presentation/mappers/category-dto.mapper.ts#L21) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [src/modules/product/application/services/product.service.ts:19](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/application/services/product.service.ts#L19) | unavailable value REQUEST at src/modules/product/application/services/product.service.ts:19 |
| 33 | `NEST-DI-006` | [src/modules/product/application/services/product.service.ts:22](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/application/services/product.service.ts#L22) | Unsupported or implicit key |
| 34 | `NEST-DI-006` | [src/modules/product/infrastructure/adapters/mappers/product-entity.mapper.profile.ts:9](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/infrastructure/adapters/mappers/product-entity.mapper.profile.ts#L9) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [src/modules/product/infrastructure/adapters/mappers/product-entity.mapper.ts:10](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/infrastructure/adapters/mappers/product-entity.mapper.ts#L10) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [src/modules/product/presentation/mappers/product-dto.mapper.profile.ts:13](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/presentation/mappers/product-dto.mapper.profile.ts#L13) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [src/modules/product/presentation/mappers/product-dto.mapper.ts:21](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/presentation/mappers/product-dto.mapper.ts#L21) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [src/modules/product/presentation/mappers/product-dto.mapper.ts:21](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/presentation/mappers/product-dto.mapper.ts#L21) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [src/modules/product/product.module.ts:37](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/product.module.ts#L37) | unresolved or non-value call at src/modules/product/product.module.ts:37 |
| 40 | `NEST-DI-006` | [src/modules/product/product.module.ts:48](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/product.module.ts#L48) | unresolved or non-value call at src/modules/product/product.module.ts:48 |
| 41 | `NEST-DI-006` | [src/modules/user/application/services/user-reset-password-request-context.service.ts:13](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/application/services/user-reset-password-request-context.service.ts#L13) | unavailable value REQUEST at src/modules/user/application/services/user-reset-password-request-context.service.ts:13 |
| 42 | `NEST-DI-006` | [src/modules/user/application/services/user-reset-password-request-context.service.ts:14](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/application/services/user-reset-password-request-context.service.ts#L14) | Unsupported or implicit key |
| 43 | `NEST-DI-006` | [src/modules/user/application/services/user.service.ts:41](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/application/services/user.service.ts#L41) | unavailable value REQUEST at src/modules/user/application/services/user.service.ts:41 |
| 44 | `NEST-DI-006` | [src/modules/user/application/services/user.service.ts:42](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/application/services/user.service.ts#L42) | Unsupported or implicit key |
| 45 | `NEST-DI-006` | [src/modules/user/infrastructure/mappers/user-entity.mapper.profile.ts:9](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/infrastructure/mappers/user-entity.mapper.profile.ts#L9) | Unsupported or implicit key |
| 46 | `NEST-DI-006` | [src/modules/user/infrastructure/mappers/user-entity.mapper.ts:10](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/infrastructure/mappers/user-entity.mapper.ts#L10) | Unsupported or implicit key |
| 47 | `NEST-DI-006` | [src/modules/user/presentation/mappers/user-dto.mapper.profile.ts:24](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/presentation/mappers/user-dto.mapper.profile.ts#L24) | Unsupported or implicit key |
| 48 | `NEST-DI-006` | [src/modules/user/presentation/mappers/user-dto.mapper.ts:32](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/presentation/mappers/user-dto.mapper.ts#L32) | Unsupported or implicit key |
| 49 | `NEST-DI-006` | [src/modules/user/presentation/mappers/user-dto.mapper.ts:32](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/presentation/mappers/user-dto.mapper.ts#L32) | Unsupported or implicit key |
| 50 | `NEST-DI-006` | [src/modules/user/user.module.ts:54](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L54) | unresolved or non-value call at src/modules/user/user.module.ts:54 |
| 51 | `NEST-DI-006` | [src/modules/user/user.module.ts:65](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L65) | unresolved or non-value call at src/modules/user/user.module.ts:65 |
| 52 | `NEST-DI-006` | [src/shared/common/email/infrastructure/services/email.service.ts:18](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/email/infrastructure/services/email.service.ts#L18) | Unsupported or implicit key |
| 53 | `NEST-DI-006` | [src/shared/common/email/infrastructure/services/email.service.ts:18](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/email/infrastructure/services/email.service.ts#L18) | Unsupported or implicit key |
| 54 | `NEST-DI-006` | [src/shared/common/logger/logger.service.ts:17](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/logger/logger.service.ts#L17) | Unsupported or implicit key |
| 55 | `NEST-DI-006` | [src/shared/common/logger/logger.service.ts:17](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/logger/logger.service.ts#L17) | Unsupported or implicit key |
| 56 | `NEST-DI-009` | [src/modules/base/application/services/base.service.ts:23](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/application/services/base.service.ts#L23) | unavailable value REQUEST at src/modules/base/application/services/base.service.ts:23 |
| 57 | `NEST-DI-009` | [src/modules/base/application/services/base.service.ts:23](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/application/services/base.service.ts#L23) | unavailable value REQUEST at src/modules/base/application/services/base.service.ts:23 |
| 58 | `NEST-DI-009` | [src/modules/base/application/services/base.service.ts:23](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/application/services/base.service.ts#L23) | Overlapping constructor metadata |
| 59 | `NEST-DI-009` | [src/modules/category/application/services/category.service.ts:13](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/category/application/services/category.service.ts#L13) | unavailable value REQUEST at src/modules/category/application/services/category.service.ts:13 |
| 60 | `NEST-DI-009` | [src/modules/category/category.module.ts:31](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/category/category.module.ts#L31) | unresolved or non-value call at src/modules/category/category.module.ts:31 |
| 61 | `NEST-DI-009` | [src/modules/product/application/services/product.service.ts:19](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/application/services/product.service.ts#L19) | unavailable value REQUEST at src/modules/product/application/services/product.service.ts:19 |
| 62 | `NEST-DI-009` | [src/modules/product/product.module.ts:37](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/product.module.ts#L37) | unresolved or non-value call at src/modules/product/product.module.ts:37 |
| 63 | `NEST-DI-009` | [src/modules/product/product.module.ts:48](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/product.module.ts#L48) | unresolved or non-value call at src/modules/product/product.module.ts:48 |
| 64 | `NEST-DI-009` | [src/modules/user/application/services/user-reset-password-request-context.service.ts:13](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/application/services/user-reset-password-request-context.service.ts#L13) | unavailable value REQUEST at src/modules/user/application/services/user-reset-password-request-context.service.ts:13 |
| 65 | `NEST-DI-009` | [src/modules/user/application/services/user.service.ts:41](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/application/services/user.service.ts#L41) | unavailable value REQUEST at src/modules/user/application/services/user.service.ts:41 |
| 66 | `NEST-DI-009` | [src/modules/user/user.module.ts:54](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L54) | unresolved or non-value call at src/modules/user/user.module.ts:54 |
| 67 | `NEST-DI-009` | [src/modules/user/user.module.ts:65](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L65) | unresolved or non-value call at src/modules/user/user.module.ts:65 |
| 68 | `NEST-DI-009` | [src/shared/common/email/infrastructure/services/email.service.ts:18](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/email/infrastructure/services/email.service.ts#L18) | Unsupported or implicit key |
| 69 | `NEST-DI-009` | [src/shared/common/logger/logger.service.ts:17](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/logger/logger.service.ts#L17) | Unsupported or implicit key |
| 70 | `NEST-GLOBAL-001` | [src/modules/base/base.module.ts:28](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/base.module.ts#L28) | Unresolved shared token |
| 71 | `NEST-GLOBAL-002` | [src/modules/base/base.module.ts:28](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/base.module.ts#L28) | Unresolved shared token |
| 72 | `NEST-GLOBAL-003` | [src/modules/base/base.module.ts:28](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/base.module.ts#L28) | Unresolved shared token |
| 73 | `NEST-MOD-001` | [src/app.module.ts:21](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L21) | Unresolved import marker |
| 74 | `NEST-MOD-001` | [src/app.module.ts:26](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L26) | Unresolved import marker |
| 75 | `NEST-MOD-001` | [src/app.module.ts:31](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L31) | Unresolved import marker |
| 76 | `NEST-MOD-001` | [src/app.module.ts:46](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L46) | Unresolved import marker |
| 77 | `NEST-MOD-001` | [src/app.module.ts:52](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L52) | Unresolved import marker |
| 78 | `NEST-MOD-001` | [src/modules/base/base.module.ts:18](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/base.module.ts#L18) | Unresolved import marker |
| 79 | `NEST-MOD-001` | [src/modules/base/base.module.ts:18](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/base.module.ts#L18) | Unresolved import marker |
| 80 | `NEST-MOD-001` | [src/modules/category/category.module.ts:25](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/category/category.module.ts#L25) | Unresolved import marker |
| 81 | `NEST-MOD-001` | [src/modules/product/product.module.ts:28](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/product.module.ts#L28) | Unresolved import marker |
| 82 | `NEST-MOD-001` | [src/modules/user/user.module.ts:34](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L34) | Unresolved import marker |
| 83 | `NEST-MOD-001` | [src/modules/user/user.module.ts:35](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L35) | Unresolved import marker |
| 84 | `NEST-MOD-001` | [src/modules/user/user.module.ts:38](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L38) | Unresolved import marker |
| 85 | `NEST-MOD-001` | [src/shared/common/email/infrastructure/modules/email.module.ts:7](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/email/infrastructure/modules/email.module.ts#L7) | Unresolved import marker |
| 86 | `NEST-MOD-001` | [src/shared/common/logger/logger.module.ts:7](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/logger/logger.module.ts#L7) | Unresolved import marker |
| 87 | `NEST-MOD-001` | [src/shared/common/logger/logger.module.ts:7](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/logger/logger.module.ts#L7) | Unresolved import marker |
| 88 | `NEST-MOD-002` | [src/app.module.ts:21](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L21) | Unresolved import marker |
| 89 | `NEST-MOD-002` | [src/app.module.ts:26](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L26) | Unresolved import marker |
| 90 | `NEST-MOD-002` | [src/app.module.ts:31](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L31) | Unresolved import marker |
| 91 | `NEST-MOD-002` | [src/app.module.ts:46](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L46) | Unresolved import marker |
| 92 | `NEST-MOD-002` | [src/app.module.ts:52](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L52) | Unresolved import marker |
| 93 | `NEST-MOD-002` | [src/modules/base/base.module.ts:18](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/base.module.ts#L18) | Unresolved import marker |
| 94 | `NEST-MOD-002` | [src/modules/base/base.module.ts:18](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/base.module.ts#L18) | Unresolved import marker |
| 95 | `NEST-MOD-002` | [src/modules/category/category.module.ts:25](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/category/category.module.ts#L25) | Unresolved import marker |
| 96 | `NEST-MOD-002` | [src/modules/product/product.module.ts:28](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/product.module.ts#L28) | Unresolved import marker |
| 97 | `NEST-MOD-002` | [src/modules/user/user.module.ts:34](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L34) | Unresolved import marker |
| 98 | `NEST-MOD-002` | [src/modules/user/user.module.ts:35](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L35) | Unresolved import marker |
| 99 | `NEST-MOD-002` | [src/modules/user/user.module.ts:38](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L38) | Unresolved import marker |
| 100 | `NEST-MOD-002` | [src/shared/common/email/infrastructure/modules/email.module.ts:7](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/email/infrastructure/modules/email.module.ts#L7) | Unresolved import marker |
| 101 | `NEST-MOD-002` | [src/shared/common/logger/logger.module.ts:7](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/logger/logger.module.ts#L7) | Unresolved import marker |
| 102 | `NEST-MOD-002` | [src/shared/common/logger/logger.module.ts:7](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/logger/logger.module.ts#L7) | Unresolved import marker |
| 103 | `NEST-MOD-003` | [src/app.module.ts:21](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L21) | Unresolved import marker |
| 104 | `NEST-MOD-003` | [src/app.module.ts:26](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L26) | Unresolved import marker |
| 105 | `NEST-MOD-003` | [src/app.module.ts:31](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L31) | Unresolved import marker |
| 106 | `NEST-MOD-003` | [src/app.module.ts:46](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L46) | Unresolved import marker |
| 107 | `NEST-MOD-003` | [src/app.module.ts:52](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L52) | Unresolved import marker |
| 108 | `NEST-MOD-003` | [src/modules/base/base.module.ts:18](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/base.module.ts#L18) | Unresolved import marker |
| 109 | `NEST-MOD-003` | [src/modules/base/base.module.ts:18](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/base.module.ts#L18) | Unresolved import marker |
| 110 | `NEST-MOD-003` | [src/modules/category/category.module.ts:25](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/category/category.module.ts#L25) | Unresolved import marker |
| 111 | `NEST-MOD-003` | [src/modules/product/product.module.ts:28](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/product.module.ts#L28) | Unresolved import marker |
| 112 | `NEST-MOD-003` | [src/modules/user/user.module.ts:34](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L34) | Unresolved import marker |
| 113 | `NEST-MOD-003` | [src/modules/user/user.module.ts:35](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L35) | Unresolved import marker |
| 114 | `NEST-MOD-003` | [src/modules/user/user.module.ts:38](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L38) | Unresolved import marker |
| 115 | `NEST-MOD-003` | [src/shared/common/email/infrastructure/modules/email.module.ts:7](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/email/infrastructure/modules/email.module.ts#L7) | Unresolved import marker |
| 116 | `NEST-MOD-003` | [src/shared/common/logger/logger.module.ts:7](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/logger/logger.module.ts#L7) | Unresolved import marker |
| 117 | `NEST-MOD-003` | [src/shared/common/logger/logger.module.ts:7](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/logger/logger.module.ts#L7) | Unresolved import marker |
| 118 | `NEST-MOD-004` | [src/app.module.ts:21](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L21) | Unresolved collection entry |
| 119 | `NEST-MOD-004` | [src/app.module.ts:26](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L26) | Unresolved collection entry |
| 120 | `NEST-MOD-004` | [src/app.module.ts:31](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L31) | Unresolved collection entry |
| 121 | `NEST-MOD-004` | [src/app.module.ts:46](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L46) | Unresolved collection entry |
| 122 | `NEST-MOD-004` | [src/app.module.ts:52](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L52) | Unresolved collection entry |
| 123 | `NEST-MOD-004` | [src/modules/base/base.module.ts:18](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/base.module.ts#L18) | Unresolved collection entry |
| 124 | `NEST-MOD-004` | [src/modules/base/base.module.ts:18](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/base.module.ts#L18) | Unresolved collection entry |
| 125 | `NEST-MOD-004` | [src/modules/category/category.module.ts:25](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/category/category.module.ts#L25) | Unresolved collection entry |
| 126 | `NEST-MOD-004` | [src/modules/product/product.module.ts:28](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/product.module.ts#L28) | Unresolved collection entry |
| 127 | `NEST-MOD-004` | [src/modules/user/user.module.ts:34](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L34) | Unresolved collection entry |
| 128 | `NEST-MOD-004` | [src/modules/user/user.module.ts:35](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L35) | Unresolved collection entry |
| 129 | `NEST-MOD-004` | [src/modules/user/user.module.ts:38](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L38) | Unresolved collection entry |
| 130 | `NEST-MOD-004` | [src/shared/common/email/infrastructure/modules/email.module.ts:7](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/email/infrastructure/modules/email.module.ts#L7) | Unresolved collection entry |
| 131 | `NEST-MOD-004` | [src/shared/common/logger/logger.module.ts:7](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/logger/logger.module.ts#L7) | Unresolved collection entry |
| 132 | `NEST-MOD-004` | [src/shared/common/logger/logger.module.ts:7](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/logger/logger.module.ts#L7) | Unresolved collection entry |
| 133 | `NEST-MOD-005` | [src/app.module.ts:21](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L21) | Unresolved collection entry |
| 134 | `NEST-MOD-005` | [src/app.module.ts:26](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L26) | Unresolved collection entry |
| 135 | `NEST-MOD-005` | [src/app.module.ts:31](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L31) | Unresolved collection entry |
| 136 | `NEST-MOD-005` | [src/app.module.ts:46](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L46) | Unresolved collection entry |
| 137 | `NEST-MOD-005` | [src/app.module.ts:52](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/app.module.ts#L52) | Unresolved collection entry |
| 138 | `NEST-MOD-005` | [src/modules/base/base.module.ts:18](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/base.module.ts#L18) | Unresolved collection entry |
| 139 | `NEST-MOD-005` | [src/modules/base/base.module.ts:18](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/base.module.ts#L18) | Unresolved collection entry |
| 140 | `NEST-MOD-005` | [src/modules/category/category.module.ts:25](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/category/category.module.ts#L25) | Unresolved collection entry |
| 141 | `NEST-MOD-005` | [src/modules/product/product.module.ts:28](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/product.module.ts#L28) | Unresolved collection entry |
| 142 | `NEST-MOD-005` | [src/modules/user/user.module.ts:34](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L34) | Unresolved collection entry |
| 143 | `NEST-MOD-005` | [src/modules/user/user.module.ts:35](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L35) | Unresolved collection entry |
| 144 | `NEST-MOD-005` | [src/modules/user/user.module.ts:38](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L38) | Unresolved collection entry |
| 145 | `NEST-MOD-005` | [src/shared/common/email/infrastructure/modules/email.module.ts:7](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/email/infrastructure/modules/email.module.ts#L7) | Unresolved collection entry |
| 146 | `NEST-MOD-005` | [src/shared/common/logger/logger.module.ts:7](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/logger/logger.module.ts#L7) | Unresolved collection entry |
| 147 | `NEST-MOD-005` | [src/shared/common/logger/logger.module.ts:7](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/shared/common/logger/logger.module.ts#L7) | Unresolved collection entry |
| 148 | `NEST-MOD-006` | [src/modules/base/base.module.ts:28](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/base.module.ts#L28) | Unresolved collection entry |
| 149 | `NEST-PIPE-001` | [src/modules/base/presentation/controllers/base.controller.ts:81](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/presentation/controllers/base.controller.ts#L81) | Unproven argument context |
| 150 | `NEST-PIPE-001` | [src/modules/base/presentation/controllers/base.controller.ts:90](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/presentation/controllers/base.controller.ts#L90) | Unproven argument context |
| 151 | `NEST-PRV-001` | [src/modules/base/base.module.ts:28](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/base/base.module.ts#L28) | Unresolved registration token |
| 152 | `NEST-TYPEORM-001` | [src/modules/category/category.module.ts:31](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/category/category.module.ts#L31) | Unresolved argument of @nestjs/typeorm#getRepositoryToken |
| 153 | `NEST-TYPEORM-001` | [src/modules/product/product.module.ts:37](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/product.module.ts#L37) | Unresolved argument of @nestjs/typeorm#getRepositoryToken |
| 154 | `NEST-TYPEORM-001` | [src/modules/product/product.module.ts:48](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/product/product.module.ts#L48) | Unresolved argument of @nestjs/typeorm#getRepositoryToken |
| 155 | `NEST-TYPEORM-001` | [src/modules/user/user.module.ts:54](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L54) | Unresolved argument of @nestjs/typeorm#getRepositoryToken |
| 156 | `NEST-TYPEORM-001` | [src/modules/user/user.module.ts:65](https://github.com/BrahimAbdelli/nestier/blob/51caf9232f868de62997144e408e7bf8fa2cbf30/src/modules/user/user.module.ts#L65) | Unresolved argument of @nestjs/typeorm#getRepositoryToken |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 589 | 0 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 287 | 144 | 2 |
| `jsonwebtoken` | 9.0.3 | 0 | 24 | 7 | 10 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 13 | 5 | 3 |
| `axios` | 1.21.1 | 0 | 11 | 0 | 5 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 15 |
| `@nestjs/testing` | 12.6.3 | 0 | 10 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 6 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 1 | 0 | 1 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `nodemailer` | 10.6.1 | 0 | 1 | 0 | 0 |
| `typeorm` | 1.1.3 | 0 | 1 | 0 | 0 |
| `@nestjs/axios` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/cache-manager` | 12.0.5 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **944** | **156** | **36** |

<details>
<summary>Results by rule (82 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 4 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 1 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 3 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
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
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 3 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 3 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 3 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 3 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 3 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 3 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 3 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 3 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 2 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 5 | 0 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 5 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 2 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 3 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 10 | 5 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 40 | 43 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 69 | 14 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 15 | 15 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 15 | 15 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 15 | 15 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 15 | 15 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 15 | 15 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 43 | 1 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 3 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 9 | 0 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 2 | 0 | 0 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 0 | 0 | 2 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-001`](https://docs.nestjs.com/pipes) | 0 | 0 | 2 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 21 | 1 | 0 |
| [`NEST-SERIALIZE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/serializer/class-serializer.interceptor.ts) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 2 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 8 | 0 | 0 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 5 | 5 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 4 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 1 | 0 | 3 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 87 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 302 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 87 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 112 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `@nestjs/axios`, `@nestjs/cache-manager`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 56 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@automapper/classes`, `@automapper/core`, `@automapper/nestjs`, `@eslint/js`, `@faker-js/faker`, `@nestjs-modules/mailer`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/async-retry`, `@types/bcrypt`, `@types/compression`, `@types/estree`, `@types/express`, `@types/jest`, `@types/jsonwebtoken`, `@types/node`, `@types/nodemailer`, `@types/serve-favicon`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `async-retry`, `bcrypt`, `cache-manager`, `class-transformer`, `class-validator`, `compression`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-no-async-foreach`, `eslint-plugin-prettier`, `express-rate-limit`, `handlebars`, `jest`, `jest-util`, `logform`, `mongodb`, `node-mailjet`, `prettier`, `puppeteer`, `reflect-metadata`, `rimraf`, `serve-favicon`, `sonarqube-scanner`, `swagger-ui-express`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `uuid`, `winston`, `winston-transport`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/BrahimAbdelli/nestier.git
cd nestier
git checkout 51caf9232f868de62997144e408e7bf8fa2cbf30
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

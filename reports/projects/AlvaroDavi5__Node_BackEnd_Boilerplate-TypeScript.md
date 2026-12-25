# AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript

The scan reported no problems. 193 of the 669 checks stayed open.

| | |
|---|---|
| Project | [AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript), "Node.js Boilerplate for Back-End using TypeScript" |
| Commit | [`462df41`](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/tree/462df4143ac938b3cbd87a37cbc33357f37f1f72) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 224 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 669 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 435 | The code follows the rule |
| Open | 193 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 41 | The rule does not concern this place or the installed version |
| **Total** | **669** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AlvaroDavi5__Node_BackEnd_Boilerplate-TypeScript.csv](AlvaroDavi5__Node_BackEnd_Boilerplate-TypeScript.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 107 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 67 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 19 | Another function builds it. |
| **Total** | **193** | |

<details>
<summary>All 193 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/dev/localstack/storage/S3Client.ts:99](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/dev/localstack/storage/S3Client.ts#L99) | Cannot verify @aws-sdk/client-s3#CreateBucketCommand Bucket |
| 2 | `AWS-S3-004` | [src/dev/localstack/storage/S3Client.ts:114](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/dev/localstack/storage/S3Client.ts#L114) | Cannot verify @aws-sdk/client-s3#DeleteBucketCommand Bucket |
| 3 | `AWS-S3-004` | [src/dev/localstack/storage/S3Client.ts:141](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/dev/localstack/storage/S3Client.ts#L141) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-004` | [src/dev/localstack/storage/S3Client.ts:156](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/dev/localstack/storage/S3Client.ts#L156) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 5 | `AWS-S3-004` | [src/dev/localstack/storage/S3Client.ts:174](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/dev/localstack/storage/S3Client.ts#L174) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 6 | `AWS-S3-004` | [src/dev/localstack/storage/S3Client.ts:186](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/dev/localstack/storage/S3Client.ts#L186) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 7 | `AWS-S3-004` | [src/modules/core/infra/integration/aws/S3.client.ts:104](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/S3.client.ts#L104) | Cannot verify @aws-sdk/client-s3#CreateBucketCommand Bucket |
| 8 | `AWS-S3-004` | [src/modules/core/infra/integration/aws/S3.client.ts:119](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/S3.client.ts#L119) | Cannot verify @aws-sdk/client-s3#DeleteBucketCommand Bucket |
| 9 | `AWS-S3-004` | [src/modules/core/infra/integration/aws/S3.client.ts:146](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/S3.client.ts#L146) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 10 | `AWS-S3-004` | [src/modules/core/infra/integration/aws/S3.client.ts:161](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/S3.client.ts#L161) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 11 | `AWS-S3-004` | [src/modules/core/infra/integration/aws/S3.client.ts:179](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/S3.client.ts#L179) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 12 | `AWS-S3-004` | [src/modules/core/infra/integration/aws/S3.client.ts:191](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/S3.client.ts#L191) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 13 | `AWS-S3-005` | [src/dev/localstack/storage/S3Client.ts:141](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/dev/localstack/storage/S3Client.ts#L141) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 14 | `AWS-S3-005` | [src/dev/localstack/storage/S3Client.ts:156](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/dev/localstack/storage/S3Client.ts#L156) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 15 | `AWS-S3-005` | [src/dev/localstack/storage/S3Client.ts:174](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/dev/localstack/storage/S3Client.ts#L174) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 16 | `AWS-S3-005` | [src/dev/localstack/storage/S3Client.ts:186](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/dev/localstack/storage/S3Client.ts#L186) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 17 | `AWS-S3-005` | [src/modules/core/infra/integration/aws/S3.client.ts:146](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/S3.client.ts#L146) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 18 | `AWS-S3-005` | [src/modules/core/infra/integration/aws/S3.client.ts:161](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/S3.client.ts#L161) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 19 | `AWS-S3-005` | [src/modules/core/infra/integration/aws/S3.client.ts:179](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/S3.client.ts#L179) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 20 | `AWS-S3-005` | [src/modules/core/infra/integration/aws/S3.client.ts:191](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/S3.client.ts#L191) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 21 | `JWT-002` | [src/modules/core/security/Cryptography.service.ts:68](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/security/Cryptography.service.ts#L68) | Unresolved argument of jsonwebtoken#sign |
| 22 | `JWT-003` | [src/modules/core/security/Cryptography.service.ts:83](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/security/Cryptography.service.ts#L83) | Unresolved argument of jsonwebtoken#verify |
| 23 | `NEST-CIRC-002` | [src/modules/core/core.module.ts:64](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L64) | Unresolved factory cycle in open module |
| 24 | `NEST-CIRC-003` | [src/modules/core/core.module.ts:64](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L64) | Unresolved factory cycle in open module |
| 25 | `NEST-DI-006` | [src/modules/app/file/services/File.service.ts:19](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/file/services/File.service.ts#L19) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/modules/app/file/services/File.service.ts:20](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/file/services/File.service.ts#L20) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/modules/app/file/services/File.service.ts:21](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/file/services/File.service.ts#L21) | Unresolved registration path declaration:src/modules/core/security/Cryptography.service.ts#CryptographyService |
| 28 | `NEST-DI-006` | [src/modules/app/file/services/File.service.ts:22](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/file/services/File.service.ts#L22) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 29 | `NEST-DI-006` | [src/modules/app/hook/services/Webhook.service.ts:19](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/hook/services/Webhook.service.ts#L19) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/modules/app/hook/services/Webhook.service.ts:20](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/hook/services/Webhook.service.ts#L20) | Unresolved registration path declaration:src/modules/core/security/Cryptography.service.ts#CryptographyService |
| 31 | `NEST-DI-006` | [src/modules/app/hook/services/Webhook.service.ts:21](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/hook/services/Webhook.service.ts#L21) | Unresolved registration path declaration:src/modules/core/infra/providers/RestMockedService.provider.ts#RestMockedServiceProvider |
| 32 | `NEST-DI-006` | [src/modules/app/hook/services/Webhook.service.ts:22](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/hook/services/Webhook.service.ts#L22) | Unresolved registration path declaration:src/modules/core/infra/cache/Redis.client.ts#RedisClient |
| 33 | `NEST-DI-006` | [src/modules/app/subscription/services/Subscription.service.ts:24](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/subscription/services/Subscription.service.ts#L24) | Unsupported or implicit key |
| 34 | `NEST-DI-006` | [src/modules/app/subscription/services/Subscription.service.ts:24](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/subscription/services/Subscription.service.ts#L24) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [src/modules/app/subscription/services/Subscription.service.ts:25](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/subscription/services/Subscription.service.ts#L25) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [src/modules/app/subscription/services/Subscription.service.ts:25](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/subscription/services/Subscription.service.ts#L25) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [src/modules/app/subscription/services/Subscription.service.ts:26](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/subscription/services/Subscription.service.ts#L26) | Unresolved registration path declaration:src/modules/core/infra/data/Mongo.client.ts#MongoClient |
| 38 | `NEST-DI-006` | [src/modules/app/subscription/services/Subscription.service.ts:26](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/subscription/services/Subscription.service.ts#L26) | Unresolved registration path declaration:src/modules/core/infra/data/Mongo.client.ts#MongoClient |
| 39 | `NEST-DI-006` | [src/modules/app/subscription/services/Subscription.service.ts:27](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/subscription/services/Subscription.service.ts#L27) | Unresolved registration path declaration:src/modules/core/infra/cache/Redis.client.ts#RedisClient |
| 40 | `NEST-DI-006` | [src/modules/app/subscription/services/Subscription.service.ts:27](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/subscription/services/Subscription.service.ts#L27) | Unresolved registration path declaration:src/modules/core/infra/cache/Redis.client.ts#RedisClient |
| 41 | `NEST-DI-006` | [src/modules/app/subscription/services/Subscription.service.ts:28](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/subscription/services/Subscription.service.ts#L28) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 42 | `NEST-DI-006` | [src/modules/app/subscription/services/Subscription.service.ts:28](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/subscription/services/Subscription.service.ts#L28) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 43 | `NEST-DI-006` | [src/modules/app/subscription/services/Subscription.service.ts:29](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/subscription/services/Subscription.service.ts#L29) | Unresolved registration path declaration:src/modules/core/logging/Logger.service.ts#LoggerService |
| 44 | `NEST-DI-006` | [src/modules/app/subscription/services/Subscription.service.ts:29](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/subscription/services/Subscription.service.ts#L29) | Unresolved registration path declaration:src/modules/core/logging/Logger.service.ts#LoggerService |
| 45 | `NEST-DI-006` | [src/modules/app/user/api/controllers/User.controller.ts:62](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/user/api/controllers/User.controller.ts#L62) | Unsupported or implicit key |
| 46 | `NEST-DI-006` | [src/modules/app/user/api/controllers/User.controller.ts:69](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/user/api/controllers/User.controller.ts#L69) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 47 | `NEST-DI-006` | [src/modules/app/user/repositories/user/User.repository.ts:16](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/user/repositories/user/User.repository.ts#L16) | Unresolved registration path symbol:src/modules/core/infra/database/connection.ts#DATABASE_CONNECTION_PROVIDER |
| 48 | `NEST-DI-006` | [src/modules/app/user/repositories/user/User.repository.ts:17](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/user/repositories/user/User.repository.ts#L17) | Unresolved registration path symbol:src/modules/core/logging/Logger.service.ts#REQUEST_LOGGER_PROVIDER |
| 49 | `NEST-DI-006` | [src/modules/app/user/repositories/user/User.repository.ts:18](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/user/repositories/user/User.repository.ts#L18) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 50 | `NEST-DI-006` | [src/modules/app/user/repositories/userPreference/UserPreference.repository.ts:15](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/user/repositories/userPreference/UserPreference.repository.ts#L15) | Unresolved registration path symbol:src/modules/core/infra/database/connection.ts#DATABASE_CONNECTION_PROVIDER |
| 51 | `NEST-DI-006` | [src/modules/app/user/repositories/userPreference/UserPreference.repository.ts:16](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/user/repositories/userPreference/UserPreference.repository.ts#L16) | Unresolved registration path symbol:src/modules/core/logging/Logger.service.ts#REQUEST_LOGGER_PROVIDER |
| 52 | `NEST-DI-006` | [src/modules/app/user/repositories/userPreference/UserPreference.repository.ts:17](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/user/repositories/userPreference/UserPreference.repository.ts#L17) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 53 | `NEST-DI-006` | [src/modules/app/user/services/User.service.ts:12](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/user/services/User.service.ts#L12) | Unresolved registration path declaration:src/modules/core/security/Cryptography.service.ts#CryptographyService |
| 54 | `NEST-DI-006` | [src/modules/app/user/services/User.service.ts:14](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/user/services/User.service.ts#L14) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 55 | `NEST-DI-006` | [src/modules/app/user/services/UserPreference.service.ts:10](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/user/services/UserPreference.service.ts#L10) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 56 | `NEST-DI-006` | [src/modules/app/user/usecases/CreateUser.usecase.ts:17](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/user/usecases/CreateUser.usecase.ts#L17) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 57 | `NEST-DI-006` | [src/modules/app/user/usecases/DeleteUser.usecase.ts:15](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/user/usecases/DeleteUser.usecase.ts#L15) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 58 | `NEST-DI-006` | [src/modules/app/user/usecases/GetUser.usecase.ts:13](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/user/usecases/GetUser.usecase.ts#L13) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 59 | `NEST-DI-006` | [src/modules/app/user/usecases/LoginUser.usecase.ts:19](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/user/usecases/LoginUser.usecase.ts#L19) | Unresolved registration path declaration:src/modules/core/security/Cryptography.service.ts#CryptographyService |
| 60 | `NEST-DI-006` | [src/modules/app/user/usecases/LoginUser.usecase.ts:20](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/user/usecases/LoginUser.usecase.ts#L20) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 61 | `NEST-DI-006` | [src/modules/app/user/usecases/LoginUser.usecase.ts:21](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/user/usecases/LoginUser.usecase.ts#L21) | Unresolved registration path declaration:src/modules/core/logging/Logger.service.ts#LoggerService |
| 62 | `NEST-DI-006` | [src/modules/app/user/usecases/UpdateUser.usecase.ts:17](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/user/usecases/UpdateUser.usecase.ts#L17) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 63 | `NEST-DI-006` | [src/modules/common/utils/helpers/FileReader.helper.ts:13](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/common/utils/helpers/FileReader.helper.ts#L13) | Unsupported or implicit key |
| 64 | `NEST-DI-006` | [src/modules/core/cron/jobs/SyncCron.job.ts:15](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/cron/jobs/SyncCron.job.ts#L15) | Unsupported or implicit key |
| 65 | `NEST-DI-006` | [src/modules/core/cron/jobs/SyncCron.job.ts:16](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/cron/jobs/SyncCron.job.ts#L16) | Unresolved registration path declaration:src/modules/core/cron/tasks/SyncCron.task.ts#SyncCronTask |
| 66 | `NEST-DI-006` | [src/modules/core/cron/jobs/SyncCron.job.ts:17](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/cron/jobs/SyncCron.job.ts#L17) | Unresolved registration path declaration:src/modules/core/logging/Logger.service.ts#LoggerService |
| 67 | `NEST-DI-006` | [src/modules/core/cron/tasks/SyncCron.task.ts:14](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/cron/tasks/SyncCron.task.ts#L14) | Unresolved registration path symbol:src/modules/core/infra/database/connection.ts#DATABASE_CONNECTION_PROVIDER |
| 68 | `NEST-DI-006` | [src/modules/core/cron/tasks/SyncCron.task.ts:15](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/cron/tasks/SyncCron.task.ts#L15) | Unresolved registration path declaration:src/modules/core/infra/data/Mongo.client.ts#MongoClient |
| 69 | `NEST-DI-006` | [src/modules/core/cron/tasks/SyncCron.task.ts:16](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/cron/tasks/SyncCron.task.ts#L16) | Unresolved registration path declaration:src/modules/core/infra/cache/Redis.client.ts#RedisClient |
| 70 | `NEST-DI-006` | [src/modules/core/cron/tasks/SyncCron.task.ts:17](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/cron/tasks/SyncCron.task.ts#L17) | Unresolved registration path declaration:src/modules/events/websocket/server/WebSocket.server.ts#WebSocketServer |
| 71 | `NEST-DI-006` | [src/modules/core/cron/tasks/SyncCron.task.ts:18](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/cron/tasks/SyncCron.task.ts#L18) | Unresolved registration path declaration:src/modules/core/logging/Logger.service.ts#LoggerService |
| 72 | `NEST-DI-006` | [src/modules/core/infra/cache/Redis.client.ts:13](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/cache/Redis.client.ts#L13) | Unsupported or implicit key |
| 73 | `NEST-DI-006` | [src/modules/core/infra/cache/Redis.client.ts:14](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/cache/Redis.client.ts#L14) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 74 | `NEST-DI-006` | [src/modules/core/infra/cache/Redis.client.ts:15](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/cache/Redis.client.ts#L15) | Unresolved registration path declaration:src/modules/common/utils/helpers/DataParser.helper.ts#DataParserHelper |
| 75 | `NEST-DI-006` | [src/modules/core/infra/data/Mongo.client.ts:38](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/data/Mongo.client.ts#L38) | Unsupported or implicit key |
| 76 | `NEST-DI-006` | [src/modules/core/infra/data/Mongo.client.ts:39](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/data/Mongo.client.ts#L39) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 77 | `NEST-DI-006` | [src/modules/core/infra/database/connection.ts:49](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/database/connection.ts#L49) | Unresolved registration path declaration:src/modules/core/logging/Logger.service.ts#LoggerService |
| 78 | `NEST-DI-006` | [src/modules/core/infra/integration/aws/Cognito.client.ts:31](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/Cognito.client.ts#L31) | Unsupported or implicit key |
| 79 | `NEST-DI-006` | [src/modules/core/infra/integration/aws/Cognito.client.ts:32](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/Cognito.client.ts#L32) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 80 | `NEST-DI-006` | [src/modules/core/infra/integration/aws/Cognito.client.ts:33](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/Cognito.client.ts#L33) | Unresolved registration path declaration:src/modules/core/logging/Logger.service.ts#LoggerService |
| 81 | `NEST-DI-006` | [src/modules/core/infra/integration/aws/S3.client.ts:31](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/S3.client.ts#L31) | Unsupported or implicit key |
| 82 | `NEST-DI-006` | [src/modules/core/infra/integration/aws/S3.client.ts:32](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/S3.client.ts#L32) | Unresolved registration path declaration:src/modules/common/utils/helpers/DataParser.helper.ts#DataParserHelper |
| 83 | `NEST-DI-006` | [src/modules/core/infra/integration/aws/S3.client.ts:33](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/S3.client.ts#L33) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 84 | `NEST-DI-006` | [src/modules/core/infra/integration/aws/S3.client.ts:34](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/S3.client.ts#L34) | Unresolved registration path declaration:src/modules/core/logging/Logger.service.ts#LoggerService |
| 85 | `NEST-DI-006` | [src/modules/core/infra/integration/aws/Sns.client.ts:53](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/Sns.client.ts#L53) | Unsupported or implicit key |
| 86 | `NEST-DI-006` | [src/modules/core/infra/integration/aws/Sns.client.ts:54](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/Sns.client.ts#L54) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 87 | `NEST-DI-006` | [src/modules/core/infra/integration/aws/Sns.client.ts:55](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/Sns.client.ts#L55) | Unresolved registration path declaration:src/modules/core/logging/Logger.service.ts#LoggerService |
| 88 | `NEST-DI-006` | [src/modules/core/infra/integration/aws/Sns.client.ts:56](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/Sns.client.ts#L56) | Unresolved registration path declaration:src/modules/common/utils/helpers/DataParser.helper.ts#DataParserHelper |
| 89 | `NEST-DI-006` | [src/modules/core/infra/integration/aws/Sqs.client.ts:35](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/Sqs.client.ts#L35) | Unsupported or implicit key |
| 90 | `NEST-DI-006` | [src/modules/core/infra/integration/aws/Sqs.client.ts:36](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/Sqs.client.ts#L36) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 91 | `NEST-DI-006` | [src/modules/core/infra/integration/aws/Sqs.client.ts:37](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/Sqs.client.ts#L37) | Unresolved registration path declaration:src/modules/core/logging/Logger.service.ts#LoggerService |
| 92 | `NEST-DI-006` | [src/modules/core/infra/integration/aws/Sqs.client.ts:38](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/integration/aws/Sqs.client.ts#L38) | Unresolved registration path declaration:src/modules/common/utils/helpers/DataParser.helper.ts#DataParserHelper |
| 93 | `NEST-DI-006` | [src/modules/core/infra/providers/RestMockedService.provider.ts:20](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/providers/RestMockedService.provider.ts#L20) | Unsupported or implicit key |
| 94 | `NEST-DI-006` | [src/modules/core/infra/providers/RestMockedService.provider.ts:20](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/infra/providers/RestMockedService.provider.ts#L20) | Unresolved registration path declaration:src/modules/core/logging/Logger.service.ts#LoggerService |
| 95 | `NEST-DI-006` | [src/modules/core/logging/Logger.service.ts:22](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/logging/Logger.service.ts#L22) | unavailable value INQUIRER at src/modules/core/logging/Logger.service.ts:22 |
| 96 | `NEST-DI-006` | [src/modules/core/logging/Logger.service.ts:23](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/logging/Logger.service.ts#L23) | Unsupported or implicit key |
| 97 | `NEST-DI-006` | [src/modules/core/logging/Logger.service.ts:26](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/logging/Logger.service.ts#L26) | Unresolved registration path declaration:src/modules/common/utils/helpers/DataParser.helper.ts#DataParserHelper |
| 98 | `NEST-DI-006` | [src/modules/core/security/Cryptography.service.ts:17](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/security/Cryptography.service.ts#L17) | Unsupported or implicit key |
| 99 | `NEST-DI-006` | [src/modules/core/start/Lifecycle.service.ts:30](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/start/Lifecycle.service.ts#L30) | Unsupported or implicit key |
| 100 | `NEST-DI-006` | [src/modules/core/start/Lifecycle.service.ts:31](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/start/Lifecycle.service.ts#L31) | Unsupported or implicit key |
| 101 | `NEST-DI-006` | [src/modules/core/start/Lifecycle.service.ts:32](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/start/Lifecycle.service.ts#L32) | Unsupported or implicit key |
| 102 | `NEST-DI-006` | [src/modules/core/start/Lifecycle.service.ts:33](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/start/Lifecycle.service.ts#L33) | Unresolved registration path symbol:src/modules/core/infra/database/connection.ts#DATABASE_CONNECTION_PROVIDER |
| 103 | `NEST-DI-006` | [src/modules/core/start/Lifecycle.service.ts:34](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/start/Lifecycle.service.ts#L34) | Unresolved registration path declaration:src/modules/core/infra/data/Mongo.client.ts#MongoClient |
| 104 | `NEST-DI-006` | [src/modules/core/start/Lifecycle.service.ts:35](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/start/Lifecycle.service.ts#L35) | Unresolved registration path declaration:src/modules/core/infra/cache/Redis.client.ts#RedisClient |
| 105 | `NEST-DI-006` | [src/modules/core/start/Lifecycle.service.ts:36](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/start/Lifecycle.service.ts#L36) | Unresolved registration path declaration:src/modules/core/infra/integration/aws/Cognito.client.ts#CognitoClient |
| 106 | `NEST-DI-006` | [src/modules/core/start/Lifecycle.service.ts:37](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/start/Lifecycle.service.ts#L37) | Unresolved registration path declaration:src/modules/core/infra/integration/aws/Sns.client.ts#SnsClient |
| 107 | `NEST-DI-006` | [src/modules/core/start/Lifecycle.service.ts:38](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/start/Lifecycle.service.ts#L38) | Unresolved registration path declaration:src/modules/core/infra/integration/aws/Sqs.client.ts#SqsClient |
| 108 | `NEST-DI-006` | [src/modules/core/start/Lifecycle.service.ts:39](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/start/Lifecycle.service.ts#L39) | Unresolved registration path declaration:src/modules/core/infra/integration/aws/S3.client.ts#S3Client |
| 109 | `NEST-DI-006` | [src/modules/core/start/Lifecycle.service.ts:40](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/start/Lifecycle.service.ts#L40) | Unresolved registration path declaration:src/modules/events/websocket/server/WebSocket.server.ts#WebSocketServer |
| 110 | `NEST-DI-006` | [src/modules/core/start/Lifecycle.service.ts:41](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/start/Lifecycle.service.ts#L41) | Unresolved registration path declaration:src/modules/core/cron/jobs/SyncCron.job.ts#SyncCronJob |
| 111 | `NEST-DI-006` | [src/modules/core/start/Lifecycle.service.ts:42](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/start/Lifecycle.service.ts#L42) | Unresolved registration path declaration:src/modules/core/logging/Logger.service.ts#LoggerService |
| 112 | `NEST-DI-006` | [src/modules/events/emitter/EventEmitter.client.ts:9](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/emitter/EventEmitter.client.ts#L9) | Unresolved registration path declaration:src/modules/core/logging/Logger.service.ts#LoggerService |
| 113 | `NEST-DI-006` | [src/modules/events/queue/consumers/EventsQueue.consumer.ts:20](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/consumers/EventsQueue.consumer.ts#L20) | Unsupported or implicit key |
| 114 | `NEST-DI-006` | [src/modules/events/queue/consumers/EventsQueue.consumer.ts:21](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/consumers/EventsQueue.consumer.ts#L21) | Unresolved registration path declaration:src/modules/core/infra/integration/aws/Sqs.client.ts#SqsClient |
| 115 | `NEST-DI-006` | [src/modules/events/queue/consumers/EventsQueue.consumer.ts:22](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/consumers/EventsQueue.consumer.ts#L22) | Unresolved registration path declaration:src/modules/core/infra/data/Mongo.client.ts#MongoClient |
| 116 | `NEST-DI-006` | [src/modules/events/queue/consumers/EventsQueue.consumer.ts:23](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/consumers/EventsQueue.consumer.ts#L23) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 117 | `NEST-DI-006` | [src/modules/events/queue/consumers/EventsQueue.consumer.ts:24](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/consumers/EventsQueue.consumer.ts#L24) | Unresolved registration path declaration:src/modules/core/logging/Logger.service.ts#LoggerService |
| 118 | `NEST-DI-006` | [src/modules/events/queue/handlers/EventsQueue.handler.ts:26](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/handlers/EventsQueue.handler.ts#L26) | Unsupported or implicit key |
| 119 | `NEST-DI-006` | [src/modules/events/queue/handlers/EventsQueue.handler.ts:27](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/handlers/EventsQueue.handler.ts#L27) | Unsupported or implicit key |
| 120 | `NEST-DI-006` | [src/modules/events/queue/handlers/EventsQueue.handler.ts:28](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/handlers/EventsQueue.handler.ts#L28) | Unresolved registration path declaration:src/modules/core/security/Cryptography.service.ts#CryptographyService |
| 121 | `NEST-DI-006` | [src/modules/events/queue/handlers/EventsQueue.handler.ts:29](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/handlers/EventsQueue.handler.ts#L29) | Unresolved registration path declaration:src/modules/core/infra/data/Mongo.client.ts#MongoClient |
| 122 | `NEST-DI-006` | [src/modules/events/queue/handlers/EventsQueue.handler.ts:32](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/handlers/EventsQueue.handler.ts#L32) | Unresolved registration path declaration:src/modules/core/errors/Exceptions.ts#Exceptions |
| 123 | `NEST-DI-006` | [src/modules/events/queue/handlers/EventsQueue.handler.ts:33](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/handlers/EventsQueue.handler.ts#L33) | Unresolved registration path declaration:src/modules/core/logging/Logger.service.ts#LoggerService |
| 124 | `NEST-DI-006` | [src/modules/events/queue/producers/EventsQueue.producer.ts:12](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/producers/EventsQueue.producer.ts#L12) | Unsupported or implicit key |
| 125 | `NEST-DI-006` | [src/modules/events/queue/producers/EventsQueue.producer.ts:14](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/producers/EventsQueue.producer.ts#L14) | Unresolved registration path declaration:src/modules/core/security/Cryptography.service.ts#CryptographyService |
| 126 | `NEST-DI-006` | [src/modules/events/queue/producers/EventsQueue.producer.ts:15](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/producers/EventsQueue.producer.ts#L15) | Unresolved registration path declaration:src/modules/core/infra/integration/aws/Sqs.client.ts#SqsClient |
| 127 | `NEST-DI-006` | [src/modules/events/queue/producers/EventsQueue.producer.ts:16](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/producers/EventsQueue.producer.ts#L16) | Unresolved registration path declaration:src/modules/core/logging/Logger.service.ts#LoggerService |
| 128 | `NEST-DI-006` | [src/modules/events/queue/sqs/Sqs.service.ts:21](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/sqs/Sqs.service.ts#L21) | Unsupported or implicit key |
| 129 | `NEST-DI-006` | [src/modules/events/queue/sqs/Sqs.service.ts:22](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/sqs/Sqs.service.ts#L22) | Unsupported or implicit key |
| 130 | `NEST-DI-006` | [src/modules/events/queue/sqs/Sqs.service.ts:23](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/sqs/Sqs.service.ts#L23) | Unsupported or implicit key |
| 131 | `NEST-DI-006` | [src/modules/events/websocket/server/WebSocket.server.ts:42](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/websocket/server/WebSocket.server.ts#L42) | Unsupported or implicit key |
| 132 | `NEST-DI-006` | [src/modules/events/websocket/server/WebSocket.server.ts:45](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/websocket/server/WebSocket.server.ts#L45) | Unresolved registration path declaration:src/modules/core/logging/Logger.service.ts#LoggerService |
| 133 | `NEST-DI-006` | [src/modules/graphql/connections/services/Connection.service.ts:12](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/graphql/connections/services/Connection.service.ts#L12) | Unsupported or implicit key |
| 134 | `NEST-DI-009` | [src/modules/core/logging/Logger.service.ts:22](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/logging/Logger.service.ts#L22) | unavailable value INQUIRER at src/modules/core/logging/Logger.service.ts:22 |
| 135 | `NEST-FILTER-001` | [src/modules/api/controllers/Health.controller.ts:14](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/api/controllers/Health.controller.ts#L14) | Unproven argument context |
| 136 | `NEST-FILTER-001` | [src/modules/app/file/api/controllers/File.controller.ts:15](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/file/api/controllers/File.controller.ts#L15) | Unproven argument context |
| 137 | `NEST-FILTER-001` | [src/modules/app/hook/api/controllers/Hook.controller.ts:19](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/hook/api/controllers/Hook.controller.ts#L19) | Unproven argument context |
| 138 | `NEST-FILTER-001` | [src/modules/app/subscription/api/controllers/Subscription.controller.ts:15](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/subscription/api/controllers/Subscription.controller.ts#L15) | Unproven argument context |
| 139 | `NEST-FILTER-001` | [src/modules/app/user/api/controllers/User.controller.ts:55](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/app/user/api/controllers/User.controller.ts#L55) | Unproven argument context |
| 140 | `NEST-FILTER-001` | [src/modules/events/websocket/server/WebSocket.server.ts:33](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/websocket/server/WebSocket.server.ts#L33) | Unproven argument context |
| 141 | `NEST-GLOBAL-001` | [src/modules/core/core.module.ts:61](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L61) | Unresolved shared token |
| 142 | `NEST-GLOBAL-002` | [src/modules/core/core.module.ts:61](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L61) | Unresolved shared token |
| 143 | `NEST-GLOBAL-003` | [src/modules/core/core.module.ts:61](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L61) | Unresolved shared token |
| 144 | `NEST-GQL-005` | [src/modules/graphql/graphql.module.ts:14](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/graphql/graphql.module.ts#L14) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 145 | `NEST-MOD-001` | [src/modules/core/core.module.ts:36](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L36) | Unresolved import marker |
| 146 | `NEST-MOD-001` | [src/modules/core/core.module.ts:40](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L40) | Unresolved import marker |
| 147 | `NEST-MOD-001` | [src/modules/core/core.module.ts:45](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L45) | Unresolved import marker |
| 148 | `NEST-MOD-001` | [src/modules/core/core.module.ts:46](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L46) | Unresolved import marker |
| 149 | `NEST-MOD-001` | [src/modules/core/core.module.ts:50](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L50) | Unresolved import marker |
| 150 | `NEST-MOD-001` | [src/modules/core/core.module.ts:51](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L51) | Unresolved import marker |
| 151 | `NEST-MOD-001` | [src/modules/events/queue/sqs/Sqs.module.ts:12](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/sqs/Sqs.module.ts#L12) | Unresolved import marker |
| 152 | `NEST-MOD-001` | [src/modules/graphql/graphql.module.ts:14](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/graphql/graphql.module.ts#L14) | Unresolved import marker |
| 153 | `NEST-MOD-002` | [src/modules/core/core.module.ts:36](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L36) | Unresolved import marker |
| 154 | `NEST-MOD-002` | [src/modules/core/core.module.ts:40](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L40) | Unresolved import marker |
| 155 | `NEST-MOD-002` | [src/modules/core/core.module.ts:45](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L45) | Unresolved import marker |
| 156 | `NEST-MOD-002` | [src/modules/core/core.module.ts:46](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L46) | Unresolved import marker |
| 157 | `NEST-MOD-002` | [src/modules/core/core.module.ts:50](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L50) | Unresolved import marker |
| 158 | `NEST-MOD-002` | [src/modules/core/core.module.ts:51](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L51) | Unresolved import marker |
| 159 | `NEST-MOD-002` | [src/modules/events/queue/sqs/Sqs.module.ts:12](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/sqs/Sqs.module.ts#L12) | Unresolved import marker |
| 160 | `NEST-MOD-002` | [src/modules/graphql/graphql.module.ts:14](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/graphql/graphql.module.ts#L14) | Unresolved import marker |
| 161 | `NEST-MOD-003` | [src/modules/core/core.module.ts:36](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L36) | Unresolved import marker |
| 162 | `NEST-MOD-003` | [src/modules/core/core.module.ts:40](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L40) | Unresolved import marker |
| 163 | `NEST-MOD-003` | [src/modules/core/core.module.ts:45](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L45) | Unresolved import marker |
| 164 | `NEST-MOD-003` | [src/modules/core/core.module.ts:46](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L46) | Unresolved import marker |
| 165 | `NEST-MOD-003` | [src/modules/core/core.module.ts:50](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L50) | Unresolved import marker |
| 166 | `NEST-MOD-003` | [src/modules/core/core.module.ts:51](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L51) | Unresolved import marker |
| 167 | `NEST-MOD-003` | [src/modules/events/queue/sqs/Sqs.module.ts:12](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/sqs/Sqs.module.ts#L12) | Unresolved import marker |
| 168 | `NEST-MOD-003` | [src/modules/graphql/graphql.module.ts:14](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/graphql/graphql.module.ts#L14) | Unresolved import marker |
| 169 | `NEST-MOD-004` | [src/modules/core/core.module.ts:36](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L36) | Unresolved collection entry |
| 170 | `NEST-MOD-004` | [src/modules/core/core.module.ts:40](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L40) | Unresolved collection entry |
| 171 | `NEST-MOD-004` | [src/modules/core/core.module.ts:45](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L45) | Unresolved collection entry |
| 172 | `NEST-MOD-004` | [src/modules/core/core.module.ts:46](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L46) | Unresolved collection entry |
| 173 | `NEST-MOD-004` | [src/modules/core/core.module.ts:50](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L50) | Unresolved collection entry |
| 174 | `NEST-MOD-004` | [src/modules/core/core.module.ts:51](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L51) | Unresolved collection entry |
| 175 | `NEST-MOD-004` | [src/modules/events/queue/sqs/Sqs.module.ts:12](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/sqs/Sqs.module.ts#L12) | Unresolved collection entry |
| 176 | `NEST-MOD-004` | [src/modules/graphql/graphql.module.ts:14](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/graphql/graphql.module.ts#L14) | Unresolved collection entry |
| 177 | `NEST-MOD-005` | [src/modules/core/core.module.ts:36](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L36) | Unresolved collection entry |
| 178 | `NEST-MOD-005` | [src/modules/core/core.module.ts:40](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L40) | Unresolved collection entry |
| 179 | `NEST-MOD-005` | [src/modules/core/core.module.ts:45](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L45) | Unresolved collection entry |
| 180 | `NEST-MOD-005` | [src/modules/core/core.module.ts:46](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L46) | Unresolved collection entry |
| 181 | `NEST-MOD-005` | [src/modules/core/core.module.ts:50](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L50) | Unresolved collection entry |
| 182 | `NEST-MOD-005` | [src/modules/core/core.module.ts:51](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L51) | Unresolved collection entry |
| 183 | `NEST-MOD-005` | [src/modules/events/queue/sqs/Sqs.module.ts:12](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/sqs/Sqs.module.ts#L12) | Unresolved collection entry |
| 184 | `NEST-MOD-005` | [src/modules/graphql/graphql.module.ts:14](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/graphql/graphql.module.ts#L14) | Unresolved collection entry |
| 185 | `NEST-MOD-006` | [src/modules/core/core.module.ts:61](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L61) | Unresolved collection entry |
| 186 | `NEST-MOD-008` | [src/modules/core/core.module.ts:78](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L78) | Unresolved collection entry |
| 187 | `NEST-MOD-009` | [src/modules/core/core.module.ts:78](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L78) | Unresolved local export token |
| 188 | `NEST-PRV-001` | [src/modules/core/core.module.ts:61](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/core/core.module.ts#L61) | Unresolved registration token |
| 189 | `NEST-REFLECTOR-002` | [src/modules/common/guards/CustomThrottler.guard.ts:110](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/common/guards/CustomThrottler.guard.ts#L110) | Unresolved argument of @nestjs/core#Reflector |
| 190 | `NEST-REFLECTOR-002` | [src/modules/common/guards/CustomThrottler.guard.ts:111](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/common/guards/CustomThrottler.guard.ts#L111) | Unresolved argument of @nestjs/core#Reflector |
| 191 | `NEST-REFLECTOR-002` | [src/modules/events/queue/sqs/Sqs.service.ts:73](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/queue/sqs/Sqs.service.ts#L73) | Unresolved argument of @nestjs/core#Reflector |
| 192 | `NEST-WS-006` | [src/modules/events/websocket/server/WebSocket.server.ts:91](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/websocket/server/WebSocket.server.ts#L91) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 193 | `SOCKETIO-001` | [src/modules/events/websocket/server/WebSocket.server.ts:124](https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript/blob/462df4143ac938b3cbd87a37cbc33357f37f1f72/src/modules/events/websocket/server/WebSocket.server.ts#L124) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.4.0 | 0 | 350 | 168 | 3 |
| `supertest` | 7.3.2 | 0 | 40 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1164.0 | 0 | 3 | 20 | 16 |
| `jsonwebtoken` | 9.0.3 | 0 | 13 | 2 | 2 |
| `@nestjs/testing` | 12.4.0 | 0 | 13 | 0 | 0 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 11 |
| `typeorm` | 0.3.31 | 0 | 0 | 0 | 5 |
| `@nestjs/websockets` | 12.4.0 | 0 | 3 | 1 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `axios` | 1.21.0 | 0 | 2 | 0 | 1 |
| `@nestjs/swagger` | 12.1.1 | 0 | 1 | 0 | 1 |
| `socket.io` | 4.8.4 | 0 | 1 | 1 | 0 |
| `@apollo/server` | 5.5.1 | 0 | 0 | 0 | 1 |
| `@nestjs/cli` | 12.0.12 | 0 | 1 | 0 | 0 |
| `@nestjs/graphql` | 14.2.0 | 0 | 0 | 1 | 0 |
| `@nestjs/throttler` | 6.7.1 | 0 | 1 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 1 | 0 | 0 |
| `fastify` | 5.12.8 | 0 | 1 | 0 | 0 |
| `graphql` | 16.15.0 | 0 | 0 | 0 | 1 |
| `multer` | 2.5.0 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `@nestjs/event-emitter` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/passport` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.4.0 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.3 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **435** | **193** | **41** |

<details>
<summary>Results by rule (89 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 12 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 8 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 14 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 2 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 2 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 1 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 3 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 1 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 1 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 1 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 1 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 1 | 0 | 0 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 1 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 6 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 1 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 44 | 109 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 152 | 1 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 6 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 12 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 5 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 9 | 8 | 1 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 9 | 8 | 1 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 9 | 8 | 1 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 10 | 8 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 10 | 8 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 48 | 1 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 6 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 24 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 2 | 1 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 3 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 13 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 1 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 10 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 19 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 10 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 0 | 0 | 1 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 0 | 1 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 0 | 0 | 3 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.1 (rules cover 6.x), `graphql` 16.15.0 (rules cover 17.x), `ioredis` 5.11.1 (rules cover 6.x), `typeorm` 0.3.31 (rules cover 1.x).
- **No matching code.** The rules for `@nestjs/event-emitter`, `@nestjs/passport`, `@nestjs/platform-fastify`, `@nestjs/schedule`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 84 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/gateway`, `@as-integrations/fastify`, `@aws-sdk/client-cognito-identity-provider`, `@aws-sdk/client-sns`, `@aws-sdk/client-sqs`, `@aws-sdk/s3-request-presigner`, `@commitlint/cli`, `@commitlint/config-conventional`, `@fastify/formbody`, `@fastify/multipart`, `@fastify/static`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/devtools-integration`, `@nestjs/platform-socket.io`, `@nestjs/platform-ws`, `@nestjs/schematics`, `@semantic-release/commit-analyzer`, `@semantic-release/git`, `@semantic-release/github`, `@semantic-release/npm`, `@semantic-release/release-notes-generator`, `@sentry/cli`, `@sentry/nestjs`, `@sentry/profiling-node`, `@swc/cli`, `@swc/core`, `@swc/helpers`, `@swc/jest`, `@types/bcrypt`, `@types/compression`, `@types/ejs`, `@types/jest`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/supertest`, `@types/uuid`, `@types/webpack-node-externals`, `@types/ws`, `axios-retry`, `bcrypt`, `child_process`, `class-transformer`, `class-validator`, `commitizen`, `compression`, `cross-env`, `cz-conventional-changelog`, `dotenv`, `ejs`, `jest`, `jest-cli`, `jest-sonar-reporter`, `joi`, `lefthook`, `luxon`, `mongo-mock`, `mongodb`, `nodemon`, `nyc`, `oxfmt`, `oxlint`, `path`, `pg-hstore`, `reflect-metadata`, `semantic-release`, `socket.io-client`, `sonarqube-scanner`, `source-map-support`, `sqs-consumer`, `ts-jest`, `ts-loader`, `ts-morph`, `ts-node`, `ts-node-dev`, `tsconfig-paths`, `typeorm-extension`, `typescript`, `uuid`, `webpack`, `webpack-cli`, `webpack-node-externals`, `winston`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript.git
cd Node_BackEnd_Boilerplate-TypeScript
git checkout 462df4143ac938b3cbd87a37cbc33357f37f1f72
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

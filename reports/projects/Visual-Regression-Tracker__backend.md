# Visual-Regression-Tracker/backend

The scan reported no problems. 35 of the 400 checks stayed open.

| | |
|---|---|
| Project | [Visual-Regression-Tracker/backend](https://github.com/Visual-Regression-Tracker/backend) |
| Commit | [`d8864f5`](https://github.com/Visual-Regression-Tracker/backend/tree/d8864f51caa2a2f823b32ddba435c7ccd95f7a96) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 315 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 400 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 334 | The code follows the rule |
| Open | 35 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 31 | The rule does not concern this place or the installed version |
| **Total** | **400** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Visual-Regression-Tracker__backend.csv](Visual-Regression-Tracker__backend.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 31 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **35** | |

<details>
<summary>All 35 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/static/aws/s3.service.ts:37](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/static/aws/s3.service.ts#L37) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/static/aws/s3.service.ts:53](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/static/aws/s3.service.ts#L53) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/static/aws/s3.service.ts:69](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/static/aws/s3.service.ts#L69) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 4 | `AWS-S3-004` | [src/static/aws/s3.service.ts:87](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/static/aws/s3.service.ts#L87) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Bucket |
| 5 | `AWS-S3-004` | [src/static/aws/s3.service.ts:100](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/static/aws/s3.service.ts#L100) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 6 | `AWS-S3-004` | [src/static/aws/s3.service.ts:115](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/static/aws/s3.service.ts#L115) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 7 | `AWS-S3-005` | [src/static/aws/s3.service.ts:53](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/static/aws/s3.service.ts#L53) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 8 | `AWS-S3-005` | [src/static/aws/s3.service.ts:69](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/static/aws/s3.service.ts#L69) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 9 | `AWS-S3-005` | [src/static/aws/s3.service.ts:100](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/static/aws/s3.service.ts#L100) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 10 | `AWS-S3-005` | [src/static/aws/s3.service.ts:115](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/static/aws/s3.service.ts#L115) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 11 | `NEST-INT-001` | [src/test-runs/test-runs.controller.ts:259](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/test-runs/test-runs.controller.ts#L259) | Unresolved callable member intercept |
| 12 | `NEST-JWT-001` | [src/auth/jwt.strategy.spec.ts:9](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/auth/jwt.strategy.spec.ts#L9) | Unresolved payload or options |
| 13 | `NEST-JWT-001` | [src/auth/socket-auth.service.spec.ts:58](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/auth/socket-auth.service.spec.ts#L58) | Unresolved payload or options |
| 14 | `NEST-JWT-001` | [src/auth/socket-auth.service.spec.ts:59](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/auth/socket-auth.service.spec.ts#L59) | Unresolved payload or options |
| 15 | `NEST-JWT-001` | [src/auth/socket-auth.service.spec.ts:103](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/auth/socket-auth.service.spec.ts#L103) | Unresolved payload or options |
| 16 | `NEST-JWT-001` | [src/auth/socket-auth.service.spec.ts:115](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/auth/socket-auth.service.spec.ts#L115) | Unresolved payload or options |
| 17 | `NEST-JWT-001` | [src/auth/socket-auth.service.spec.ts:126](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/auth/socket-auth.service.spec.ts#L126) | Unresolved payload or options |
| 18 | `NEST-JWT-001` | [src/auth/socket-auth.service.spec.ts:135](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/auth/socket-auth.service.spec.ts#L135) | Unresolved payload or options |
| 19 | `NEST-JWT-001` | [src/auth/socket-auth.service.spec.ts:145](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/auth/socket-auth.service.spec.ts#L145) | Unresolved payload or options |
| 20 | `NEST-LOG-001` | [src/jest.setup.ts:3](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/jest.setup.ts#L3) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 21 | `NEST-PASSPORT-001` | [src/auth/jwt.strategy.ts:10](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/auth/jwt.strategy.ts#L10) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 22 | `NEST-PIPE-002` | [src/main.ts:25](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/main.ts#L25) | Unproven argument context |
| 23 | `NEST-PIPE-003` | [src/test-runs/test-runs.controller.ts:183](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/test-runs/test-runs.controller.ts#L183) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 24 | `NEST-TEST-001` | [src/prisma/prisma.service.spec.ts:17](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/prisma/prisma.service.spec.ts#L17) | Unresolved lookup lifetime |
| 25 | `NEST-TEST-001` | [src/prisma/prisma.service.spec.ts:17](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/prisma/prisma.service.spec.ts#L17) | Unresolved lookup lifetime |
| 26 | `NEST-VALIDATE-002` | [src/shared/validation.ts:26](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/shared/validation.ts#L26) | A condition decides whether @nestjs/common#ValidationPipe runs |
| 27 | `PG-011` | [src/prisma/prisma.service.ts:116](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/prisma/prisma.service.ts#L116) | Cannot verify pg#Client sslnegotiation |
| 28 | `PG-014` | [src/prisma/prisma.service.ts:116](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/prisma/prisma.service.ts#L116) | Cannot verify pg#Client ssl |
| 29 | `SOCKETIO-001` | [src/shared/events/events.gateway.ts:139](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/shared/events/events.gateway.ts#L139) | Unresolved argument of socket.io#Server |
| 30 | `SOCKETIO-009` | [src/shared/events/events.gateway.ts:52](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/shared/events/events.gateway.ts#L52) | Unresolved argument of socket.io#Server |
| 31 | `SUPERTEST-001` | [src/projects/projects.controller.spec.ts:168](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/src/projects/projects.controller.spec.ts#L168) | Unresolved argument of supertest#default |
| 32 | `SUPERTEST-001` | [test/preconditions.ts:28](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/test/preconditions.ts#L28) | Unresolved argument of supertest#default |
| 33 | `SUPERTEST-001` | [test/preconditions.ts:37](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/test/preconditions.ts#L37) | Unresolved argument of supertest#default |
| 34 | `SUPERTEST-001` | [test/project-favorites.e2e-spec.ts:55](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/test/project-favorites.e2e-spec.ts#L55) | Unresolved argument of supertest#default |
| 35 | `SUPERTEST-001` | [test/users-admin.e2e-spec.ts:535](https://github.com/Visual-Regression-Tracker/backend/blob/d8864f51caa2a2f823b32ddba435c7ccd95f7a96/test/users-admin.e2e-spec.ts#L535) | Unresolved argument of supertest#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 165 | 5 | 0 |
| `axios` | 1.22.0 | 0 | 47 | 0 | 17 |
| `@nestjs/core` | 12.7.2 | 0 | 45 | 5 | 0 |
| `@nestjs/testing` | 12.7.2 | 0 | 41 | 2 | 0 |
| `@aws-sdk/client-s3` | 3.1192.0 | 0 | 4 | 10 | 6 |
| `@nestjs/jwt` | 12.0.5 | 0 | 3 | 8 | 2 |
| `@prisma/client` | 7.10.1 | 0 | 9 | 0 | 0 |
| `redis` | 6.4.0 | 0 | 3 | 0 | 4 |
| `@nestjs/websockets` | 12.7.2 | 0 | 6 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 2 | 2 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 0 | 1 |
| `socket.io` | 4.8.4 | 0 | 1 | 2 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 1 | 0 | 1 |
| `rxjs` | 7.8.2 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 1 | 0 |
| `express` | 5.3.0 | 0 | 1 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **334** | **35** | **31** |

<details>
<summary>Results by rule (67 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 6 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 2 | 4 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 5 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 16 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 7 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 9 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 6 | 0 | 1 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 7 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 5 | 0 | 2 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 2 | 0 | 7 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 39 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 1 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 8 | 2 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-LOG-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts#L304-L309) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/parse-enum.pipe.ts#L43-L51) | 0 | 0 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 3 | 0 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 41 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 1 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 2 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 2 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 2 | 0 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 2 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 1 | 0 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 2 | 0 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 25 | 5 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 75 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 25 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 39 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/schedule`, `@nestjs/terminus`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 49 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@google/genai`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@playwright/test`, `@prisma/adapter-pg`, `@socket.io/redis-adapter`, `@swc/cli`, `@swc/core`, `@swc/jest`, `@types/compression`, `@types/express`, `@types/jest`, `@types/multer`, `@types/node`, `@types/passport-jwt`, `@types/pixelmatch`, `@types/pngjs`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@visual-regression-tracker/sdk-js`, `bcryptjs`, `class-transformer`, `class-validator`, `compression`, `dotenv`, `eslint`, `jest`, `jest-mock-extended`, `ldapts`, `looks-same`, `odiff-bin`, `ollama`, `openid-client`, `passport-jwt`, `pixelmatch`, `pngjs`, `prettier`, `prisma`, `reflect-metadata`, `socket.io-client`, `ts-jest`, `ts-node`, `typescript`, `undici`, `zod-to-json-schema`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Visual-Regression-Tracker/backend.git
cd backend
git checkout d8864f51caa2a2f823b32ddba435c7ccd95f7a96
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

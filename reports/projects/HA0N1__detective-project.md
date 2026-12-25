# HA0N1/detective-project

The scan reported no problems. 9 of the 585 checks stayed open.

| | |
|---|---|
| Project | [HA0N1/detective-project](https://github.com/HA0N1/detective-project), "&lt;p align="center"> &lt;a href="http://nestjs.com/" target="blank">&lt;img src="https://nestjs.com/img/logo-small.svg" width="200" alt="Nest Logo" />&lt;/a> &lt;/p>" |
| Commit | [`bc13e16`](https://github.com/HA0N1/detective-project/tree/bc13e16af08cb7970519c487df2a3e9d517c84ea) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 113 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 585 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 573 | The rule does not concern this place or the installed version |
| **Total** | **585** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [HA0N1__detective-project.csv](HA0N1__detective-project.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/s3/s3.service.ts:45](https://github.com/HA0N1/detective-project/blob/bc13e16af08cb7970519c487df2a3e9d517c84ea/src/s3/s3.service.ts#L45) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/s3/s3.service.ts:70](https://github.com/HA0N1/detective-project/blob/bc13e16af08cb7970519c487df2a3e9d517c84ea/src/s3/s3.service.ts#L70) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/s3/s3.service.ts:107](https://github.com/HA0N1/detective-project/blob/bc13e16af08cb7970519c487df2a3e9d517c84ea/src/s3/s3.service.ts#L107) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 4 | `AWS-S3-005` | [src/s3/s3.service.ts:107](https://github.com/HA0N1/detective-project/blob/bc13e16af08cb7970519c487df2a3e9d517c84ea/src/s3/s3.service.ts#L107) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 5 | `SOCKETIO-001` | [src/chat/chat.gateway.ts:160](https://github.com/HA0N1/detective-project/blob/bc13e16af08cb7970519c487df2a3e9d517c84ea/src/chat/chat.gateway.ts#L160) | Unresolved argument of socket.io#Server |
| 6 | `SOCKETIO-001` | [src/chat/chat.gateway.ts:163](https://github.com/HA0N1/detective-project/blob/bc13e16af08cb7970519c487df2a3e9d517c84ea/src/chat/chat.gateway.ts#L163) | Unresolved argument of socket.io#Namespace |
| 7 | `SOCKETIO-001` | [src/chat/chat.gateway.ts:184](https://github.com/HA0N1/detective-project/blob/bc13e16af08cb7970519c487df2a3e9d517c84ea/src/chat/chat.gateway.ts#L184) | Unresolved argument of socket.io#Server |
| 8 | `SOCKETIO-001` | [src/chat/chat.gateway.ts:211](https://github.com/HA0N1/detective-project/blob/bc13e16af08cb7970519c487df2a3e9d517c84ea/src/chat/chat.gateway.ts#L211) | Unresolved argument of socket.io#Server |
| 9 | `SOCKETIO-001` | [src/notification/notification.gateway.ts:47](https://github.com/HA0N1/detective-project/blob/bc13e16af08cb7970519c487df2a3e9d517c84ea/src/notification/notification.gateway.ts#L47) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 10.3.9 | 0 | 0 | 0 | 460 |
| `@nestjs/typeorm` | 10.0.2 | 0 | 0 | 0 | 35 |
| `@nestjs/websockets` | 10.3.8 | 0 | 0 | 0 | 20 |
| `@nestjs/mongoose` | 10.0.6 | 0 | 0 | 0 | 15 |
| `@aws-sdk/client-s3` | 3.600.0 | 0 | 3 | 4 | 4 |
| `@nestjs/testing` | 10.3.9 | 0 | 0 | 0 | 9 |
| `nodemailer` | 6.9.14 | 0 | 0 | 0 | 7 |
| `typeorm` | 0.3.20 | 0 | 0 | 0 | 7 |
| `redis` | 4.7.0 | 0 | 0 | 0 | 6 |
| `socket.io` | 4.7.5 | 0 | 0 | 5 | 0 |
| `@nestjs/config` | 3.2.2 | 0 | 0 | 0 | 3 |
| `@nestjs/jwt` | 10.2.0 | 0 | 0 | 0 | 3 |
| `@nestjs/cache-manager` | 2.2.2 | 0 | 0 | 0 | 1 |
| `@nestjs/cli` | 10.3.2 | 0 | 0 | 0 | 1 |
| `@nestjs/passport` | 10.0.3 | 0 | 0 | 0 | 1 |
| `@nestjs/swagger` | 7.3.1 | 0 | 0 | 0 | 1 |
| `@nestjs/axios` | 3.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/microservices` | 10.3.8 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.6 | 0 | 0 | 0 | 0 |
| `ioredis` | 5.4.1 | 0 | 0 | 0 | 0 |
| `mongoose` | 8.4.0 | 0 | 0 | 0 | 0 |
| `multer` | 1.4.5-lts.1 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.12.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.1 | 0 | 0 | 0 | 0 |
| `supertest` | 6.3.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **3** | **9** | **573** |

<details>
<summary>Results by rule (66 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 3 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 2 | 1 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 3 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`NEST-CACHE-002`](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/cache.module.ts#L61-L73) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 11 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 2 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 2 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 59 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 59 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 2 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 2 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 0 | 2 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 8 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 0 | 3 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 51 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 51 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 51 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 51 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 51 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 22 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 11 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 9 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 0 | 4 |
| [`NEST-MONGOOSE-001`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L87) | 0 | 0 | 0 | 3 |
| [`NEST-MONGOOSE-002`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44) | 0 | 0 | 0 | 3 |
| [`NEST-MONGOOSE-005`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14) | 0 | 0 | 0 | 3 |
| [`NEST-MONGOOSE-006`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/factories/definitions.factory.ts#L18-L23) | 0 | 0 | 0 | 6 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-001`](https://docs.nestjs.com/pipes) | 0 | 0 | 0 | 2 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 2 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 0 | 4 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 5 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 0 | 0 | 17 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 0 | 0 | 17 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 0 | 0 | 1 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 4 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 0 | 8 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 0 | 0 | 2 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 0 | 0 | 2 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 0 | 8 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 0 | 1 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 0 | 0 | 1 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 5 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 0 | 7 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/axios` 3.0.2 (rules cover 12.x), `@nestjs/cache-manager` 2.2.2 (rules cover 12.x), `@nestjs/cli` 10.3.2 (rules cover 12.x), `@nestjs/config` 3.2.2 (rules cover 12.x), `@nestjs/core` 10.3.9 (rules cover 12.x), `@nestjs/jwt` 10.2.0 (rules cover 12.x), `@nestjs/microservices` 10.3.8 (rules cover 12.x), `@nestjs/mongoose` 10.0.6 (rules cover 12.x), `@nestjs/passport` 10.0.3 (rules cover 12.x), `@nestjs/swagger` 7.3.1 (rules cover 12.x), `@nestjs/testing` 10.3.9 (rules cover 12.x), `@nestjs/typeorm` 10.0.2 (rules cover 12.x), `@nestjs/websockets` 10.3.8 (rules cover 12.x), `ioredis` 5.4.1 (rules cover 6.x), `mongoose` 8.4.0 (rules cover 9.x), `multer` 1.4.5-lts.1 (rules cover 2.x), `nodemailer` 6.9.14 (rules cover 10.x), `redis` 4.7.0 (rules cover 6.x), `supertest` 6.3.4 (rules cover 7.x), `typeorm` 0.3.20 (rules cover 1.x).
- **No matching code.** The rules for `cookie-parser`, `passport`, `pg`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 58 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@faker-js/faker`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@socket.io/redis-adapter`, `@socket.io/sticky`, `@types/bcrypt`, `@types/body-parser`, `@types/cookie-parser`, `@types/express`, `@types/jest`, `@types/multer`, `@types/node`, `@types/passport-jwt`, `@types/supertest`, `@types/uuid`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `artillery`, `aws-sdk`, `bcrypt`, `body-parser`, `cache-manager`, `cache-manager-redis-yet`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `g`, `jest`, `joi`, `moment`, `nest`, `nest-winston`, `passport-jwt`, `passport-local`, `prettier`, `puppeteer`, `reflect-metadata`, `requirejs`, `sharp`, `socket.io-client`, `socket.io-redis`, `socketio-file-upload`, `source-map-support`, `swagger-ui-express`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typeorm-naming-strategies`, `typescript`, `uuid`, `winston`, `winston-daily-rotate-file`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/HA0N1/detective-project.git
cd detective-project
git checkout bc13e16af08cb7970519c487df2a3e9d517c84ea
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

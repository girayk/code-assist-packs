# vasilistotskas/grooveshop-media-stream

The scan reported no problems. 32 of the 750 checks stayed open.

| | |
|---|---|
| Project | [vasilistotskas/grooveshop-media-stream](https://github.com/vasilistotskas/grooveshop-media-stream), "Grooveshop Media Stream" |
| Commit | [`50cf9c2`](https://github.com/vasilistotskas/grooveshop-media-stream/tree/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 236 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 750 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 705 | The code follows the rule |
| Open | 32 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 13 | The rule does not concern this place or the installed version |
| **Total** | **750** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [vasilistotskas__grooveshop-media-stream.csv](vasilistotskas__grooveshop-media-stream.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 28 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **32** | |

<details>
<summary>All 32 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/MediaStream/Cache/services/rendition-store.service.ts:104](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/MediaStream/Cache/services/rendition-store.service.ts#L104) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/MediaStream/Cache/services/rendition-store.service.ts:133](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/MediaStream/Cache/services/rendition-store.service.ts#L133) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/MediaStream/Cache/services/rendition-store.service.ts:144](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/MediaStream/Cache/services/rendition-store.service.ts#L144) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 4 | `AWS-S3-004` | [src/MediaStream/Cache/services/rendition-store.service.ts:161](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/MediaStream/Cache/services/rendition-store.service.ts#L161) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 5 | `AWS-S3-004` | [src/MediaStream/Cache/services/rendition-store.service.ts:181](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/MediaStream/Cache/services/rendition-store.service.ts#L181) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 6 | `AWS-S3-004` | [src/MediaStream/Cache/services/rendition-store.service.ts:193](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/MediaStream/Cache/services/rendition-store.service.ts#L193) | A condition decides whether @aws-sdk/client-s3#DeleteObjectsCommand runs |
| 7 | `AWS-S3-005` | [src/MediaStream/Cache/services/rendition-store.service.ts:104](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/MediaStream/Cache/services/rendition-store.service.ts#L104) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 8 | `AWS-S3-005` | [src/MediaStream/Cache/services/rendition-store.service.ts:133](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/MediaStream/Cache/services/rendition-store.service.ts#L133) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 9 | `AWS-S3-005` | [src/MediaStream/Cache/services/rendition-store.service.ts:144](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/MediaStream/Cache/services/rendition-store.service.ts#L144) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 10 | `AWS-S3-005` | [src/MediaStream/Cache/services/rendition-store.service.ts:161](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/MediaStream/Cache/services/rendition-store.service.ts#L161) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 11 | `IOREDIS-009` | [scripts/clear-cache.cjs:109](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/scripts/clear-cache.cjs#L109) | Cannot verify ioredis#default protocol |
| 12 | `IOREDIS-010` | [scripts/clear-cache.cjs:109](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/scripts/clear-cache.cjs#L109) | Cannot verify ioredis#default sentinels |
| 13 | `IOREDIS-011` | [scripts/clear-cache.cjs:109](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/scripts/clear-cache.cjs#L109) | Cannot verify ioredis#default name |
| 14 | `IOREDIS-016` | [scripts/clear-cache.cjs:109](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/scripts/clear-cache.cjs#L109) | Cannot verify ioredis#default retryStrategy |
| 15 | `IOREDIS-017` | [scripts/clear-cache.cjs:109](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/scripts/clear-cache.cjs#L109) | Cannot verify ioredis#default maxRetriesPerRequest |
| 16 | `IOREDIS-017` | [src/MediaStream/Cache/services/redis-cache.service.ts:52](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/MediaStream/Cache/services/redis-cache.service.ts#L52) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 17 | `IOREDIS-019` | [scripts/clear-cache.cjs:109](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/scripts/clear-cache.cjs#L109) | Cannot verify ioredis#default himportFieldsets |
| 18 | `NEST-ASYNC-CONTEXT-001` | [src/MediaStream/Correlation/services/correlation.service.ts:27](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/MediaStream/Correlation/services/correlation.service.ts#L27) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 19 | `NEST-ASYNC-CONTEXT-001` | [src/MediaStream/Processing/services/processing-admission.service.ts:28](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/MediaStream/Processing/services/processing-admission.service.ts#L28) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 20 | `NEST-ASYNC-CONTEXT-001` | [src/test/API/controllers/media-stream-image.controller.spec.ts:562](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/test/API/controllers/media-stream-image.controller.spec.ts#L562) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 21 | `NEST-ASYNC-CONTEXT-001` | [src/test/API/services/image-stream.service.spec.ts:90](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/test/API/services/image-stream.service.spec.ts#L90) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 22 | `NEST-ASYNC-CONTEXT-001` | [src/test/Cache/operations/resource-fetcher.service.spec.ts:98](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/test/Cache/operations/resource-fetcher.service.spec.ts#L98) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 23 | `NEST-ASYNC-CONTEXT-001` | [src/test/Correlation/utils/logger.util.spec.ts:27](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/test/Correlation/utils/logger.util.spec.ts#L27) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 24 | `NEST-ASYNC-CONTEXT-001` | [src/test/Correlation/utils/performance-tracker.util.spec.ts:28](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/test/Correlation/utils/performance-tracker.util.spec.ts#L28) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 25 | `NEST-ASYNC-CONTEXT-001` | [src/test/Processing/services/processing-admission.service.spec.ts:150](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/test/Processing/services/processing-admission.service.spec.ts#L150) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 26 | `NEST-AXIOS-003` | [src/MediaStream/HTTP/services/http-client.service.ts:109](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/MediaStream/HTTP/services/http-client.service.ts#L109) | Unresolved argument of @nestjs/axios#HttpService |
| 27 | `NEST-TEST-001` | [src/test/Health/indicators/memory-health.indicator.spec.ts:16](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/test/Health/indicators/memory-health.indicator.spec.ts#L16) | Unresolved lookup lifetime |
| 28 | `NEST-TEST-001` | [src/test/Health/indicators/memory-health.indicator.spec.ts:16](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/test/Health/indicators/memory-health.indicator.spec.ts#L16) | Unresolved lookup lifetime |
| 29 | `RXJS-008` | [src/MediaStream/HTTP/services/http-client.service.ts:186](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/MediaStream/HTTP/services/http-client.service.ts#L186) | A condition decides whether rxjs#throwError runs |
| 30 | `SUPERTEST-007` | [src/test/Module/integration/middleware-configuration.spec.ts:205](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/test/Module/integration/middleware-configuration.spec.ts#L205) | Unresolved argument of supertest#default |
| 31 | `SUPERTEST-007` | [src/test/e2e/profile-photos.e2e-spec.ts:194](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/test/e2e/profile-photos.e2e-spec.ts#L194) | Unresolved argument of supertest#default |
| 32 | `SUPERTEST-007` | [src/test/e2e/profile-photos.e2e-spec.ts:234](https://github.com/vasilistotskas/grooveshop-media-stream/blob/50cf9c2edb4e271b3d59b936477ccbfe5ce345c7/src/test/e2e/profile-photos.e2e-spec.ts#L234) | Unresolved argument of supertest#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 318 | 3 | 0 |
| `vitest` | 5.1.2 | 0 | 289 | 0 | 0 |
| `@nestjs/testing` | 12.7.2 | 0 | 49 | 2 | 0 |
| `ioredis` | 6.2.0 | 0 | 7 | 7 | 10 |
| `@nestjs/core` | 12.7.2 | 0 | 11 | 8 | 0 |
| `helmet` | 9.0.0 | 0 | 15 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1192.0 | 0 | 2 | 10 | 1 |
| `rxjs` | 7.8.2 | 0 | 7 | 1 | 0 |
| `express` | 5.3.0 | 0 | 2 | 0 | 2 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/axios` | 12.0.2 | 0 | 1 | 1 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 0 | 0 |
| `axios` | 1.22.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **705** | **32** | **13** |

<details>
<summary>Results by rule (56 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 6 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 4 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 1 | 0 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 1 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 1 | 0 | 0 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 1 | 0 | 0 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 1 | 0 | 0 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 1 | 0 | 0 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 2 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 2 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 2 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 1 | 0 | 4 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 2 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 1 | 2 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 2 | 1 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 2 | 8 | 0 |
| [`NEST-AXIOS-001`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.module.ts#L33-L41) | 0 | 1 | 0 | 0 |
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 8 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 6 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 43 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 1 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 6 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 55 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 143 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 52 | 3 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 67 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 105 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 139 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 2 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 19 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 23 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/schedule`, `@nestjs/terminus`, `axios` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 31 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@antfu/eslint-config`, `@nestjs/common`, `@nestjs/platform-express`, `@prometheus-io/client`, `@semantic-release/changelog`, `@semantic-release/commit-analyzer`, `@semantic-release/git`, `@semantic-release/github`, `@semantic-release/npm`, `@semantic-release/release-notes-generator`, `@swc/cli`, `@swc/core`, `@types/compression`, `@types/express`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `@vitest/eslint-plugin`, `class-transformer`, `class-validator`, `compression`, `cron`, `eslint`, `isomorphic-dompurify`, `node-cache`, `reflect-metadata`, `rimraf`, `semantic-release`, `sharp`, `typescript`, `unplugin-swc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/vasilistotskas/grooveshop-media-stream.git
cd grooveshop-media-stream
git checkout 50cf9c2edb4e271b3d59b936477ccbfe5ce345c7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# nestjs/nest

The scan reported 47 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [nestjs/nest](https://github.com/nestjs/nest), "Modern, fast, powerful node.js web framework" |
| Commit | [`4f555bf`](https://github.com/nestjs/nest/tree/4f555bf9f80a5ca229f84780bdea7d0196f8d514) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2,404 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 11,503 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 47 | Code Assist found that the code breaks the rule |
| Passed | 9,672 | The code follows the rule |
| Open | 1,754 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 30 | The rule does not concern this place or the installed version |
| **Total** | **11,503** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nestjs__nest.csv.gz](nestjs__nest.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 47 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 47 places</summary>

- [integration/graphql-code-first/src/common/interceptors/data.interceptor.ts:8](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/graphql-code-first/src/common/interceptors/data.interceptor.ts#L8)
- [integration/hello-world/e2e/interceptors.spec.ts:11](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/hello-world/e2e/interceptors.spec.ts#L11)
- [integration/inspector/src/common/interceptors/timeout.interceptor.ts:8](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/inspector/src/common/interceptors/timeout.interceptor.ts#L8)
- [integration/inspector/src/core/interceptors/logging.interceptor.ts:8](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/inspector/src/core/interceptors/logging.interceptor.ts#L8)
- [integration/inspector/src/core/interceptors/transform.interceptor.ts:8](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/inspector/src/core/interceptors/transform.interceptor.ts#L8)
- [integration/microservices/e2e/graceful-shutdown-grpc.spec.ts:12](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/microservices/e2e/graceful-shutdown-grpc.spec.ts#L12)
- [integration/microservices/src/app.controller.ts:18](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/microservices/src/app.controller.ts#L18)
- [integration/microservices/src/disconnected.controller.ts:10](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/microservices/src/disconnected.controller.ts#L10)
- [integration/microservices/src/grpc-async-map/async-map.controller.ts:10](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/microservices/src/grpc-async-map/async-map.controller.ts#L10)
- [integration/microservices/src/grpc-edge/edge.controller.ts:10](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/microservices/src/grpc-edge/edge.controller.ts#L10)
- [integration/microservices/src/kafka-concurrent/kafka-concurrent.messages.controller.ts:4](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/microservices/src/kafka-concurrent/kafka-concurrent.messages.controller.ts#L4)
- [integration/microservices/src/mqtt/mqtt-broadcast.controller.ts:9](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/microservices/src/mqtt/mqtt-broadcast.controller.ts#L9)
- [integration/microservices/src/mqtt/mqtt.controller.ts:14](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/microservices/src/mqtt/mqtt.controller.ts#L14)
- [integration/microservices/src/nats/nats-broadcast.controller.ts:9](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/microservices/src/nats/nats-broadcast.controller.ts#L9)
- [integration/microservices/src/nats/nats.controller.ts:16](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/microservices/src/nats/nats.controller.ts#L16)
- [integration/microservices/src/redis/redis-broadcast.controller.ts:9](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/microservices/src/redis/redis-broadcast.controller.ts#L9)
- [integration/microservices/src/redis/redis.controller.ts:10](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/microservices/src/redis/redis.controller.ts#L10)
- [integration/microservices/src/rmq/rmq-broadcast.controller.ts:9](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/microservices/src/rmq/rmq-broadcast.controller.ts#L9)
- [integration/microservices/src/rmq/rmq.controller.ts:14](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/microservices/src/rmq/rmq.controller.ts#L14)
- [integration/microservices/src/tcp-tls/app.controller.ts:18](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/microservices/src/tcp-tls/app.controller.ts#L18)
- [integration/nest-application/observable-response/src/app.controller.ts:15](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/nest-application/observable-response/src/app.controller.ts#L15)
- [integration/query-method/src/query-method.controller.ts:22](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/query-method/src/query-method.controller.ts#L22)
- [integration/scopes/e2e/existing-global-enhancers.spec.ts:38](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/scopes/e2e/existing-global-enhancers.spec.ts#L38)
- [integration/scopes/e2e/transient-global-enhancers.spec.ts:44](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/scopes/e2e/transient-global-enhancers.spec.ts#L44)
- [integration/websockets/e2e/global-scoped-enhancers.spec.ts:32](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/integration/websockets/e2e/global-scoped-enhancers.spec.ts#L32)
- [packages/common/serializer/class-serializer.interceptor.ts:2](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/common/serializer/class-serializer.interceptor.ts#L2)
- [packages/core/interceptors/interceptors-consumer.ts:11](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/core/interceptors/interceptors-consumer.ts#L11)
- [packages/core/router/router-execution-context.ts:42](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/core/router/router-execution-context.ts#L42)
- [packages/core/router/router-response-controller.ts:21](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/core/router/router-response-controller.ts#L21)
- [packages/microservices/client/client-kafka.ts:8](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/microservices/client/client-kafka.ts#L8)
- [packages/microservices/client/client-mqtt.ts:2](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/microservices/client/client-mqtt.ts#L2)
- [packages/microservices/client/client-proxy.ts:13](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/microservices/client/client-proxy.ts#L13)
- [packages/microservices/client/client-rmq.ts:13](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/microservices/client/client-rmq.ts#L13)
- [packages/microservices/client/client-tcp.ts:4](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/microservices/client/client-tcp.ts#L4)
- [packages/microservices/context/rpc-proxy.ts:8](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/microservices/context/rpc-proxy.ts#L8)
- [packages/microservices/server/server-grpc.ts:13](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/microservices/server/server-grpc.ts#L13)
- [packages/microservices/server/server-rmq.ts:3](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/microservices/server/server-rmq.ts#L3)
- [packages/microservices/server/server-tcp.ts:6](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/microservices/server/server-tcp.ts#L6)
- [packages/microservices/server/server.ts:14](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/microservices/server/server.ts#L14)
- [packages/microservices/test/exceptions/grpc-exception-filter.spec.ts:3](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/microservices/test/exceptions/grpc-exception-filter.spec.ts#L3)
- [packages/microservices/test/exceptions/rpc-exceptions-handler.spec.ts:2](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/microservices/test/exceptions/rpc-exceptions-handler.spec.ts#L2)
- [packages/microservices/test/server/server-grpc.spec.ts:21](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/microservices/test/server/server-grpc.spec.ts#L21)
- [packages/microservices/test/server/server-rmq.spec.ts:3](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/microservices/test/server/server-rmq.spec.ts#L3)
- [packages/platform-socket.io/adapters/io-adapter.ts:6](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/platform-socket.io/adapters/io-adapter.ts#L6)
- [packages/platform-ws/adapters/ws-adapter.ts:8](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/platform-ws/adapters/ws-adapter.ts#L8)
- [packages/websockets/context/ws-proxy.ts:2](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/websockets/context/ws-proxy.ts#L2)
- [packages/websockets/web-sockets-controller.ts:8](https://github.com/nestjs/nest/blob/4f555bf9f80a5ca229f84780bdea7d0196f8d514/packages/websockets/web-sockets-controller.ts#L8)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1,736 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 18 | It is added in a way that the source does not show completely. |
| **Total** | **1,754** | |

To see all 1,754 open checks, filter [nestjs__nest.csv.gz](nestjs__nest.csv.gz) by the outcome `Open`.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 9,264 | 1,515 | 0 |
| `rxjs` | 7.8.2 | 47 | 354 | 10 | 0 |
| `multer` | 2.5.0 | 0 | 27 | 156 | 10 |
| `fastify` | 5.12.10 | 0 | 8 | 29 | 2 |
| `express` | 5.3.0 | 0 | 6 | 21 | 3 |
| `ioredis` | 6.2.0 | 0 | 1 | 0 | 12 |
| `cors` | 2.8.6 | 0 | 1 | 8 | 0 |
| `@nestjs/graphql` | 14.2.2 | 0 | 0 | 6 | 0 |
| `@nestjs/mongoose` | 12.0.2 | 0 | 1 | 4 | 1 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 2 | 3 | 1 |
| `socket.io` | 4.8.4 | 0 | 1 | 2 | 0 |
| `@apollo/server` | 5.5.5 | 0 | 0 | 0 | 1 |
| `graphql` | 17.1.0 | 0 | 1 | 0 | 0 |
| `mongoose` | 9.13.4 | 0 | 1 | 0 | 0 |
| `mysql2` | 3.26.6 | 0 | 1 | 0 | 0 |
| `redis` | 6.4.0 | 0 | 1 | 0 | 0 |
| `typeorm` | 1.1.4 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 1 | 0 | 0 |
| `@nestjs/core` | 12.6.2 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.7.0 | 0 | 0 | 0 | 0 |
| **Total** | | **47** | **9,672** | **1,754** | **30** |

<details>
<summary>Results by rule (65 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 4 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 4 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 3 | 0 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 8 | 0 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 8 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 2 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 1 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 1 | 1 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 8 | 1 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 5 | 1 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 6 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 5 | 1 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 6 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 6 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 2 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 2 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 2 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 2 |
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 1 | 0 | 0 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 12 | 12 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 10 | 12 | 2 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 22 | 2 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 22 | 2 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 22 | 2 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 22 | 2 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 2 | 22 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 2 | 22 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 3 | 0 |
| [`NEST-GQL-006`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L129-L148) | 0 | 0 | 3 | 0 |
| [`NEST-MONGOOSE-001`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L87) | 0 | 0 | 1 | 0 |
| [`NEST-MONGOOSE-002`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44) | 0 | 0 | 0 | 1 |
| [`NEST-MONGOOSE-004`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose-core.module.ts#L105-L111) | 0 | 0 | 3 | 0 |
| [`NEST-MONGOOSE-005`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 0 | 0 | 1 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 0 | 3 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 10 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 17 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 70 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 157 | 7 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 100 | 3 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 47 | 0 | 0 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 2 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1,722 | 3 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 4,974 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 225 | 1,511 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2,342 | 1 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.5 (rules cover 6.x).
- **No matching code.** The rules for `@nestjs/core`, `@nestjs/platform-fastify` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@apollo/server`, `@nestjs/cache-manager`, `@nestjs/cli`, `@nestjs/config`, `@nestjs/core`, `@nestjs/event-emitter`, `@nestjs/graphql`, `@nestjs/jwt`, `@nestjs/microservices`, `@nestjs/mongoose`, `@nestjs/passport`, `@nestjs/platform-fastify`, `@nestjs/schedule`, `@nestjs/sequelize`, `@nestjs/serve-static`, `@nestjs/swagger`, `@nestjs/testing`, `@nestjs/typeorm`, `@nestjs/websockets`, `@prisma/client`, `drizzle-orm`, `graphql`, `mongoose`, `mysql2`, `pg`, `redis`, `rxjs`, `sequelize`, `socket.io`, `supertest`, `typeorm`, `valibot`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 132 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/gateway`, `@apollo/subgraph`, `@as-integrations/express5`, `@babel/cli`, `@babel/core`, `@babel/plugin-proposal-decorators`, `@babel/preset-env`, `@commitlint/cli`, `@commitlint/config-angular`, `@electric-sql/pglite`, `@fastify/cors`, `@fastify/formbody`, `@fastify/middie`, `@fastify/multipart`, `@fastify/proxy-addr`, `@fastify/static`, `@fastify/view`, `@graphql-tools/utils`, `@grpc/grpc-js`, `@grpc/proto-loader`, `@grpc/reflection`, `@nats-io/transport-node`, `@nestjs/apollo`, `@nestjs/bull`, `@nestjs/drizzle`, `@nestjs/mercurius`, `@nestjs/outbox`, `@nestjs/schematics`, `@nestjs/storage`, `@nestjs/webhooks`, `@nuxt/opencollective`, `@prisma/adapter-better-sqlite3`, `@socket.io/redis-adapter`, `@standard-schema/spec`, `@types/autocannon`, `@types/cors`, `@types/express`, `@types/gulp`, `@types/http-errors`, `@types/multer`, `@types/node`, `@types/pg`, `@types/supertest`, `@types/webpack-env`, `@types/ws`, `@vitest/coverage-istanbul`, `@vitest/coverage-v8`, `amqp-connection-manager`, `amqplib`, `ansis`, `autocannon`, `body-parser`, `bull`, `cache-manager`, `class-transformer`, `class-validator`, `content-type`, `conventional-changelog`, `cookie`, `cookie-signature`, `coveralls`, `delete-empty`, `drizzle-kit`, `encodeurl`, `eslint-plugin-import`, `eventsource`, `fancy-log`, `fast-json-stringify`, `fast-querystring`, `fast-safe-stringify`, `fastify-plugin`, `file-type`, `find-my-way`, `graphql-query-complexity`, `graphql-subscriptions`, `graphql-tools`, `gulp`, `gulp-clang-format`, `gulp-clean`, `gulp-sourcemaps`, `gulp-typescript`, `gulp-watch`, `handlebars`, `hbs`, `http-errors`, `husky`, `iterare`, `kafkajs`, `lerna`, `lerna-changelog`, `light-my-request`, `lint-staged`, `load-esm`, `markdown-table`, `mercurius`, `mime-types`, `mongodb`, `mongodb-memory-server`, `mqtt`, `nodemon`, `object-hash`, `on-finished`, `oxlint`, `path-to-regexp`, `prettier`, `prisma`, `qs`, `reflect-metadata`, `rimraf`, `run-script-webpack-plugin`, `rxjs-compat`, `secure-json-parse`, `send`, `sequelize-typescript`, `socket.io-client`, `sql.js`, `sqlite3`, `start-server-webpack-plugin`, `ts-loader`, `ts-morph`, `ts-node`, `tsconfig-paths`, `tslib`, `tsx`, `type-is`, `typescript`, `typescript-eslint`, `uid`, `uuid`, `webpack-cli`, `webpack-node-externals`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nestjs/nest.git
cd nest
git checkout 4f555bf9f80a5ca229f84780bdea7d0196f8d514
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

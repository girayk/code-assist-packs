# 03axdov/review-bench-11-nest-greptile

The scan reported 42 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [03axdov/review-bench-11-nest-greptile](https://github.com/03axdov/review-bench-11-nest-greptile), "Modern, fast, powerful node.js web framework" |
| Commit | [`5be7d04`](https://github.com/03axdov/review-bench-11-nest-greptile/tree/5be7d04750dc48eec7ef3a738f307de0a4d3879b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2,093 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6,573 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 42 | Code Assist found that the code breaks the rule |
| Passed | 6,436 | The code follows the rule |
| Open | 75 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 20 | The rule does not concern this place or the installed version |
| **Total** | **6,573** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [03axdov__review-bench-11-nest-greptile.csv.gz](03axdov__review-bench-11-nest-greptile.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 42 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script: 41, Confirmed by reading the code: 1 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 42 places</summary>

- [integration/graphql-code-first/src/common/interceptors/data.interceptor.ts:8](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/graphql-code-first/src/common/interceptors/data.interceptor.ts#L8)
- [integration/hello-world/e2e/interceptors.spec.ts:11](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/hello-world/e2e/interceptors.spec.ts#L11)
- [integration/inspector/src/common/interceptors/timeout.interceptor.ts:8](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/inspector/src/common/interceptors/timeout.interceptor.ts#L8)
- [integration/inspector/src/core/interceptors/logging.interceptor.ts:8](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/inspector/src/core/interceptors/logging.interceptor.ts#L8)
- [integration/inspector/src/core/interceptors/transform.interceptor.ts:8](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/inspector/src/core/interceptors/transform.interceptor.ts#L8)
- [integration/microservices/src/app.controller.ts:18](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/microservices/src/app.controller.ts#L18)
- [integration/microservices/src/disconnected.controller.ts:10](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/microservices/src/disconnected.controller.ts#L10)
- [integration/microservices/src/grpc-edge/edge.controller.ts:10](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/microservices/src/grpc-edge/edge.controller.ts#L10)
- [integration/microservices/src/kafka-concurrent/kafka-concurrent.messages.controller.ts:4](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/microservices/src/kafka-concurrent/kafka-concurrent.messages.controller.ts#L4)
- [integration/microservices/src/mqtt/mqtt-broadcast.controller.ts:9](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/microservices/src/mqtt/mqtt-broadcast.controller.ts#L9)
- [integration/microservices/src/mqtt/mqtt.controller.ts:14](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/microservices/src/mqtt/mqtt.controller.ts#L14)
- [integration/microservices/src/nats/nats-broadcast.controller.ts:9](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/microservices/src/nats/nats-broadcast.controller.ts#L9)
- [integration/microservices/src/nats/nats.controller.ts:16](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/microservices/src/nats/nats.controller.ts#L16)
- [integration/microservices/src/redis/redis-broadcast.controller.ts:9](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/microservices/src/redis/redis-broadcast.controller.ts#L9)
- [integration/microservices/src/redis/redis.controller.ts:10](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/microservices/src/redis/redis.controller.ts#L10)
- [integration/microservices/src/rmq/rmq-broadcast.controller.ts:9](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/microservices/src/rmq/rmq-broadcast.controller.ts#L9)
- [integration/microservices/src/rmq/rmq.controller.ts:14](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/microservices/src/rmq/rmq.controller.ts#L14)
- [integration/microservices/src/tcp-tls/app.controller.ts:18](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/microservices/src/tcp-tls/app.controller.ts#L18)
- [integration/nest-application/observable-response/src/app.controller.ts:15](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/nest-application/observable-response/src/app.controller.ts#L15)
- [integration/query-method/src/query-method.controller.ts:22](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/query-method/src/query-method.controller.ts#L22)
- [integration/scopes/e2e/transient-global-enhancers.spec.ts:33](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/scopes/e2e/transient-global-enhancers.spec.ts#L33)
- [integration/websockets/e2e/global-scoped-enhancers.spec.ts:32](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/websockets/e2e/global-scoped-enhancers.spec.ts#L32)
- [packages/common/serializer/class-serializer.interceptor.ts:2](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/common/serializer/class-serializer.interceptor.ts#L2)
- [packages/common/serializer/standard-schema-serializer.interceptor.ts:3](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/common/serializer/standard-schema-serializer.interceptor.ts#L3)
- [packages/core/interceptors/interceptors-consumer.ts:4](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/core/interceptors/interceptors-consumer.ts#L4)
- [packages/core/router/router-execution-context.ts:38](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/core/router/router-execution-context.ts#L38)
- [packages/core/router/router-response-controller.ts:11](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/core/router/router-response-controller.ts#L11)
- [packages/microservices/client/client-kafka.ts:8](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/microservices/client/client-kafka.ts#L8)
- [packages/microservices/client/client-mqtt.ts:3](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/microservices/client/client-mqtt.ts#L3)
- [packages/microservices/client/client-proxy.ts:12](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/microservices/client/client-proxy.ts#L12)
- [packages/microservices/client/client-rmq.ts:12](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/microservices/client/client-rmq.ts#L12)
- [packages/microservices/client/client-tcp.ts:4](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/microservices/client/client-tcp.ts#L4)
- [packages/microservices/context/rpc-proxy.ts:2](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/microservices/context/rpc-proxy.ts#L2)
- [packages/microservices/server/server-grpc.ts:12](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/microservices/server/server-grpc.ts#L12)
- [packages/microservices/server/server.ts:13](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/microservices/server/server.ts#L13)
- [packages/microservices/test/exceptions/grpc-exception-filter.spec.ts:2](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/microservices/test/exceptions/grpc-exception-filter.spec.ts#L2)
- [packages/microservices/test/exceptions/rpc-exceptions-handler.spec.ts:2](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/microservices/test/exceptions/rpc-exceptions-handler.spec.ts#L2)
- [packages/microservices/test/server/server-grpc.spec.ts:15](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/microservices/test/server/server-grpc.spec.ts#L15)
- [packages/platform-socket.io/adapters/io-adapter.ts:6](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-socket.io/adapters/io-adapter.ts#L6)
- [packages/platform-ws/adapters/ws-adapter.ts:7](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-ws/adapters/ws-adapter.ts#L7)
- [packages/websockets/context/ws-proxy.ts:2](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/websockets/context/ws-proxy.ts#L2)
- [packages/websockets/web-sockets-controller.ts:8](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/websockets/web-sockets-controller.ts#L8)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 65 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| **Total** | **75** | |

<details>
<summary>All 75 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [packages/platform-express/adapters/express-adapter.ts:334](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/adapters/express-adapter.ts#L334) | Cannot verify cors#default origin |
| 2 | `CORS-003` | [packages/platform-express/adapters/express-adapter.ts:334](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/adapters/express-adapter.ts#L334) | Cannot verify cors#default origin, methods, allowedHeaders, exposedHeaders, credentials, maxAge, preflightContinue, optionsSuccessStatus, headers |
| 3 | `EXPRESS-001` | [packages/platform-express/adapters/express-adapter.ts:308](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/adapters/express-adapter.ts#L308) | A condition decides whether express#default.static runs |
| 4 | `EXPRESS-017` | [packages/platform-express/adapters/express-adapter.ts:406](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/adapters/express-adapter.ts#L406) | Cannot verify express#default.json verify |
| 5 | `EXPRESS-017` | [packages/platform-express/adapters/express-adapter.ts:407](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/adapters/express-adapter.ts#L407) | Cannot verify express#default.urlencoded verify |
| 6 | `EXPRESS-018` | [packages/platform-express/adapters/express-adapter.ts:407](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/adapters/express-adapter.ts#L407) | Cannot verify express#default.urlencoded parameterLimit |
| 7 | `EXPRESS-019` | [packages/platform-express/adapters/express-adapter.ts:308](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/adapters/express-adapter.ts#L308) | A condition decides whether express#default.static runs |
| 8 | `EXPRESS-019` | [packages/platform-express/adapters/express-adapter.ts:310](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/adapters/express-adapter.ts#L310) | Cannot verify express#default.static setHeaders |
| 9 | `EXPRESS-022` | [packages/platform-express/adapters/express-adapter.ts:197](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/adapters/express-adapter.ts#L197) | Unresolved argument of express#default.Router |
| 10 | `FASTIFY-011` | [packages/platform-fastify/adapters/fastify-adapter.ts:311](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-fastify/adapters/fastify-adapter.ts#L311) | A condition decides whether fastify#fastify runs |
| 11 | `FASTIFY-014` | [tools/benchmarks/src/frameworks/fastify.ts:6](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/tools/benchmarks/src/frameworks/fastify.ts#L6) | Cannot verify fastify#default handlerTimeout |
| 12 | `FASTIFY-016` | [tools/benchmarks/src/frameworks/fastify.ts:6](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/tools/benchmarks/src/frameworks/fastify.ts#L6) | Cannot verify fastify#default bodyLimit |
| 13 | `FASTIFY-021` | [tools/benchmarks/src/frameworks/fastify.ts:6](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/tools/benchmarks/src/frameworks/fastify.ts#L6) | Cannot verify fastify#default schema.body |
| 14 | `MULTER-002` | [packages/platform-express/multer/interceptors/any-files.interceptor.ts:38](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/any-files.interceptor.ts#L38) | Unresolved argument of multer#default |
| 15 | `MULTER-002` | [packages/platform-express/multer/interceptors/file-fields.interceptor.ts:42](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/file-fields.interceptor.ts#L42) | Unresolved argument of multer#default |
| 16 | `MULTER-002` | [packages/platform-express/multer/interceptors/file.interceptor.ts:40](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/file.interceptor.ts#L40) | Unresolved argument of multer#default |
| 17 | `MULTER-002` | [packages/platform-express/multer/interceptors/files.interceptor.ts:43](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/files.interceptor.ts#L43) | Unresolved argument of multer#default |
| 18 | `MULTER-002` | [packages/platform-express/multer/interceptors/no-files.interceptor.ts:38](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/no-files.interceptor.ts#L38) | Unresolved argument of multer#default |
| 19 | `MULTER-003` | [packages/platform-express/multer/interceptors/any-files.interceptor.ts:38](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/any-files.interceptor.ts#L38) | Cannot verify multer#default streamHandler |
| 20 | `MULTER-003` | [packages/platform-express/multer/interceptors/file-fields.interceptor.ts:42](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/file-fields.interceptor.ts#L42) | Cannot verify multer#default streamHandler |
| 21 | `MULTER-003` | [packages/platform-express/multer/interceptors/file.interceptor.ts:40](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/file.interceptor.ts#L40) | Cannot verify multer#default streamHandler |
| 22 | `MULTER-003` | [packages/platform-express/multer/interceptors/files.interceptor.ts:43](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/files.interceptor.ts#L43) | Cannot verify multer#default streamHandler |
| 23 | `MULTER-003` | [packages/platform-express/multer/interceptors/no-files.interceptor.ts:38](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/no-files.interceptor.ts#L38) | Cannot verify multer#default streamHandler |
| 24 | `MULTER-004` | [packages/platform-express/multer/interceptors/any-files.interceptor.ts:38](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/any-files.interceptor.ts#L38) | Cannot verify multer#default limits.fileSize |
| 25 | `MULTER-004` | [packages/platform-express/multer/interceptors/file-fields.interceptor.ts:42](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/file-fields.interceptor.ts#L42) | Cannot verify multer#default limits.fileSize |
| 26 | `MULTER-004` | [packages/platform-express/multer/interceptors/file.interceptor.ts:40](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/file.interceptor.ts#L40) | Cannot verify multer#default limits.fileSize |
| 27 | `MULTER-004` | [packages/platform-express/multer/interceptors/files.interceptor.ts:43](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/files.interceptor.ts#L43) | Cannot verify multer#default limits.fileSize |
| 28 | `MULTER-004` | [packages/platform-express/multer/interceptors/no-files.interceptor.ts:38](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/no-files.interceptor.ts#L38) | Cannot verify multer#default limits.fileSize |
| 29 | `MULTER-005` | [packages/platform-express/multer/interceptors/any-files.interceptor.ts:38](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/any-files.interceptor.ts#L38) | Cannot verify multer#default limits.parts |
| 30 | `MULTER-005` | [packages/platform-express/multer/interceptors/file-fields.interceptor.ts:42](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/file-fields.interceptor.ts#L42) | Cannot verify multer#default limits.parts |
| 31 | `MULTER-005` | [packages/platform-express/multer/interceptors/file.interceptor.ts:40](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/file.interceptor.ts#L40) | Cannot verify multer#default limits.parts |
| 32 | `MULTER-005` | [packages/platform-express/multer/interceptors/files.interceptor.ts:43](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/files.interceptor.ts#L43) | Cannot verify multer#default limits.parts |
| 33 | `MULTER-005` | [packages/platform-express/multer/interceptors/no-files.interceptor.ts:38](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/no-files.interceptor.ts#L38) | Cannot verify multer#default limits.parts |
| 34 | `MULTER-006` | [packages/platform-express/multer/interceptors/any-files.interceptor.ts:38](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/any-files.interceptor.ts#L38) | Cannot verify multer#default limits.files |
| 35 | `MULTER-006` | [packages/platform-express/multer/interceptors/file-fields.interceptor.ts:42](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/file-fields.interceptor.ts#L42) | Cannot verify multer#default limits.files |
| 36 | `MULTER-006` | [packages/platform-express/multer/interceptors/file.interceptor.ts:40](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/file.interceptor.ts#L40) | Cannot verify multer#default limits.files |
| 37 | `MULTER-006` | [packages/platform-express/multer/interceptors/files.interceptor.ts:43](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/files.interceptor.ts#L43) | Cannot verify multer#default limits.files |
| 38 | `MULTER-006` | [packages/platform-express/multer/interceptors/no-files.interceptor.ts:38](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/no-files.interceptor.ts#L38) | Cannot verify multer#default limits.files |
| 39 | `MULTER-007` | [packages/platform-express/multer/interceptors/any-files.interceptor.ts:38](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/any-files.interceptor.ts#L38) | Cannot verify multer#default limits.fields |
| 40 | `MULTER-007` | [packages/platform-express/multer/interceptors/file-fields.interceptor.ts:42](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/file-fields.interceptor.ts#L42) | Cannot verify multer#default limits.fields |
| 41 | `MULTER-007` | [packages/platform-express/multer/interceptors/file.interceptor.ts:40](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/file.interceptor.ts#L40) | Cannot verify multer#default limits.fields |
| 42 | `MULTER-007` | [packages/platform-express/multer/interceptors/files.interceptor.ts:43](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/files.interceptor.ts#L43) | Cannot verify multer#default limits.fields |
| 43 | `MULTER-007` | [packages/platform-express/multer/interceptors/no-files.interceptor.ts:38](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/no-files.interceptor.ts#L38) | Cannot verify multer#default limits.fields |
| 44 | `MULTER-008` | [packages/platform-express/multer/interceptors/any-files.interceptor.ts:38](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/any-files.interceptor.ts#L38) | Cannot verify multer#default limits |
| 45 | `MULTER-008` | [packages/platform-express/multer/interceptors/file-fields.interceptor.ts:42](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/file-fields.interceptor.ts#L42) | Cannot verify multer#default limits |
| 46 | `MULTER-008` | [packages/platform-express/multer/interceptors/file.interceptor.ts:40](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/file.interceptor.ts#L40) | Cannot verify multer#default limits |
| 47 | `MULTER-008` | [packages/platform-express/multer/interceptors/files.interceptor.ts:43](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/files.interceptor.ts#L43) | Cannot verify multer#default limits |
| 48 | `MULTER-008` | [packages/platform-express/multer/interceptors/no-files.interceptor.ts:38](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/no-files.interceptor.ts#L38) | Cannot verify multer#default limits |
| 49 | `MULTER-009` | [packages/platform-express/multer/interceptors/any-files.interceptor.ts:38](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/any-files.interceptor.ts#L38) | Cannot verify multer#default fileFilter |
| 50 | `MULTER-009` | [packages/platform-express/multer/interceptors/file-fields.interceptor.ts:42](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/file-fields.interceptor.ts#L42) | Cannot verify multer#default fileFilter |
| 51 | `MULTER-009` | [packages/platform-express/multer/interceptors/file.interceptor.ts:40](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/file.interceptor.ts#L40) | Cannot verify multer#default fileFilter |
| 52 | `MULTER-009` | [packages/platform-express/multer/interceptors/files.interceptor.ts:43](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/files.interceptor.ts#L43) | Cannot verify multer#default fileFilter |
| 53 | `MULTER-009` | [packages/platform-express/multer/interceptors/no-files.interceptor.ts:38](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-express/multer/interceptors/no-files.interceptor.ts#L38) | Cannot verify multer#default fileFilter |
| 54 | `NEST-GQL-005` | [integration/graphql-code-first/src/app.module.ts:10](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/graphql-code-first/src/app.module.ts#L10) | Unresolved argument of @nestjs/graphql#GraphQLModule.forRoot |
| 55 | `NEST-GQL-005` | [integration/graphql-schema-first/e2e/graphql-request-scoped.spec.ts:18](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/graphql-schema-first/e2e/graphql-request-scoped.spec.ts#L18) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 56 | `NEST-GQL-005` | [integration/graphql-schema-first/src/app.module.ts:10](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/graphql-schema-first/src/app.module.ts#L10) | Unresolved argument of @nestjs/graphql#GraphQLModule.forRoot |
| 57 | `NEST-GQL-006` | [integration/graphql-schema-first/src/async-options-class.module.ts:18](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/graphql-schema-first/src/async-options-class.module.ts#L18) | Unresolved argument of @nestjs/graphql#GraphQLModule.forRootAsync |
| 58 | `NEST-GQL-006` | [integration/graphql-schema-first/src/async-options-existing.module.ts:11](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/graphql-schema-first/src/async-options-existing.module.ts#L11) | Unresolved argument of @nestjs/graphql#GraphQLModule.forRootAsync |
| 59 | `NEST-GQL-006` | [integration/graphql-schema-first/src/async-options.module.ts:10](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/graphql-schema-first/src/async-options.module.ts#L10) | Unresolved argument of @nestjs/graphql#GraphQLModule.forRootAsync |
| 60 | `NEST-MONGOOSE-001` | [integration/mongoose/src/cats/cats.module.ts:8](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/mongoose/src/cats/cats.module.ts#L8) | Unresolved argument of @nestjs/mongoose#MongooseModule.forFeature |
| 61 | `NEST-MONGOOSE-004` | [integration/mongoose/src/async-class-options.module.ts:19](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/mongoose/src/async-class-options.module.ts#L19) | Unresolved argument of @nestjs/mongoose#MongooseModule.forRootAsync |
| 62 | `NEST-MONGOOSE-004` | [integration/mongoose/src/async-existing-options.module.ts:25](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/mongoose/src/async-existing-options.module.ts#L25) | Unresolved argument of @nestjs/mongoose#MongooseModule.forRootAsync |
| 63 | `NEST-MONGOOSE-004` | [integration/mongoose/src/async-options.module.ts:7](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/mongoose/src/async-options.module.ts#L7) | Unresolved argument of @nestjs/mongoose#MongooseModule.forRootAsync |
| 64 | `NEST-TYPEORM-005` | [integration/typeorm/src/async-class-options.module.ts:29](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/typeorm/src/async-class-options.module.ts#L29) | Unresolved argument of @nestjs/typeorm#TypeOrmModule.forRootAsync |
| 65 | `NEST-TYPEORM-005` | [integration/typeorm/src/async-existing-options.module.ts:35](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/typeorm/src/async-existing-options.module.ts#L35) | Unresolved argument of @nestjs/typeorm#TypeOrmModule.forRootAsync |
| 66 | `NEST-TYPEORM-005` | [integration/typeorm/src/async-options.module.ts:8](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/integration/typeorm/src/async-options.module.ts#L8) | Unresolved argument of @nestjs/typeorm#TypeOrmModule.forRootAsync |
| 67 | `RXJS-007` | [packages/core/guards/guards-consumer.ts:53](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/core/guards/guards-consumer.ts#L53) | A condition decides whether rxjs#lastValueFrom runs |
| 68 | `RXJS-007` | [packages/core/helpers/external-context-creator.ts:344](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/core/helpers/external-context-creator.ts#L344) | A condition decides whether rxjs#lastValueFrom runs |
| 69 | `RXJS-007` | [packages/core/router/router-response-controller.ts:70](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/core/router/router-response-controller.ts#L70) | A condition decides whether rxjs#lastValueFrom runs |
| 70 | `RXJS-007` | [packages/core/test/interceptors/interceptors-consumer.spec.ts:262](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/core/test/interceptors/interceptors-consumer.spec.ts#L262) | A condition decides whether rxjs#lastValueFrom runs |
| 71 | `RXJS-007` | [packages/microservices/server/server-kafka.ts:457](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/microservices/server/server-kafka.ts#L457) | A condition decides whether rxjs#lastValueFrom runs |
| 72 | `RXJS-008` | [packages/microservices/exceptions/grpc-exception-filter.ts:23](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/microservices/exceptions/grpc-exception-filter.ts#L23) | A condition decides whether rxjs#throwError runs |
| 73 | `RXJS-008` | [packages/microservices/exceptions/grpc-exception-filter.ts:27](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/microservices/exceptions/grpc-exception-filter.ts#L27) | A condition decides whether rxjs#throwError runs |
| 74 | `SOCKETIO-004` | [packages/platform-socket.io/adapters/io-adapter.ts:44](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-socket.io/adapters/io-adapter.ts#L44) | Unresolved argument of socket.io#Server |
| 75 | `SOCKETIO-004` | [packages/platform-socket.io/adapters/io-adapter.ts:46](https://github.com/03axdov/review-bench-11-nest-greptile/blob/5be7d04750dc48eec7ef3a738f307de0a4d3879b/packages/platform-socket.io/adapters/io-adapter.ts#L46) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.1 | 0 | 6,285 | 0 | 0 |
| `rxjs` | 7.8.2 | 42 | 131 | 7 | 0 |
| `multer` | 2.4.0 | 0 | 1 | 40 | 0 |
| `express` | 5.2.1 | 0 | 5 | 7 | 3 |
| `ioredis` | 6.0.0 | 0 | 1 | 0 | 12 |
| `fastify` | 5.12.5 | 0 | 1 | 4 | 2 |
| `@nestjs/graphql` | 14.0.3 | 0 | 0 | 6 | 0 |
| `@nestjs/mongoose` | 12.0.0 | 0 | 1 | 4 | 1 |
| `@nestjs/typeorm` | 12.0.2 | 0 | 2 | 3 | 1 |
| `cors` | 2.8.6 | 0 | 1 | 2 | 0 |
| `socket.io` | 4.8.4 | 0 | 1 | 2 | 0 |
| `@apollo/server` | 5.5.1 | 0 | 0 | 0 | 1 |
| `graphql` | 17.0.2 | 0 | 1 | 0 | 0 |
| `mongoose` | 9.11.1 | 0 | 1 | 0 | 0 |
| `mysql2` | 3.24.5 | 0 | 1 | 0 | 0 |
| `redis` | 6.3.0 | 0 | 1 | 0 | 0 |
| `typeorm` | 1.1.2 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.4 | 0 | 1 | 0 | 0 |
| `vitest` | 5.0.3 | 0 | 1 | 0 | 0 |
| `@nestjs/core` | 12.1.2 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **42** | **6,436** | **75** | **20** |

<details>
<summary>Results by rule (63 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 1 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 1 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 2 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 2 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 1 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 2 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 1 | 1 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 1 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 1 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 1 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 1 | 0 |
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
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 0 | 5 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 0 | 5 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 5 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 5 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 5 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 5 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 0 | 5 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 0 | 5 | 0 |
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
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 2 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 9 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 23 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 61 | 5 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 36 | 2 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 42 | 0 | 0 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 2 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 980 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 2,937 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 985 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 1,382 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.1 (rules cover 6.x).
- **No matching code.** The rules for `@nestjs/core`, `@nestjs/platform-fastify` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@apollo/server`, `@nestjs/cache-manager`, `@nestjs/cli`, `@nestjs/core`, `@nestjs/event-emitter`, `@nestjs/graphql`, `@nestjs/jwt`, `@nestjs/microservices`, `@nestjs/mongoose`, `@nestjs/passport`, `@nestjs/platform-fastify`, `@nestjs/schedule`, `@nestjs/sequelize`, `@nestjs/serve-static`, `@nestjs/swagger`, `@nestjs/testing`, `@nestjs/typeorm`, `@nestjs/websockets`, `@prisma/client`, `drizzle-orm`, `graphql`, `mongoose`, `mysql2`, `pg`, `redis`, `rxjs`, `sequelize`, `socket.io`, `supertest`, `typeorm`, `valibot`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 125 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/federation`, `@apollo/gateway`, `@apollo/subgraph`, `@as-integrations/express5`, `@babel/cli`, `@babel/core`, `@babel/plugin-proposal-decorators`, `@babel/preset-env`, `@commitlint/cli`, `@commitlint/config-angular`, `@electric-sql/pglite`, `@fastify/cors`, `@fastify/formbody`, `@fastify/middie`, `@fastify/multipart`, `@fastify/static`, `@fastify/view`, `@graphql-tools/utils`, `@grpc/grpc-js`, `@grpc/proto-loader`, `@grpc/reflection`, `@nats-io/transport-node`, `@nestjs/apollo`, `@nestjs/bull`, `@nestjs/drizzle`, `@nestjs/mercurius`, `@nestjs/outbox`, `@nestjs/schematics`, `@nestjs/webhooks`, `@nuxt/opencollective`, `@prisma/adapter-better-sqlite3`, `@socket.io/redis-adapter`, `@standard-schema/spec`, `@types/amqplib`, `@types/autocannon`, `@types/bull`, `@types/cors`, `@types/express`, `@types/gulp`, `@types/http-errors`, `@types/multer`, `@types/node`, `@types/pg`, `@types/sqlite3`, `@types/supertest`, `@types/webpack-env`, `@types/ws`, `@vitest/coverage-istanbul`, `@vitest/coverage-v8`, `amqp-connection-manager`, `amqplib`, `ansis`, `autocannon`, `body-parser`, `bull`, `cache-manager`, `class-transformer`, `class-validator`, `conventional-changelog`, `coveralls`, `delete-empty`, `dotenv`, `drizzle-kit`, `eslint-plugin-import`, `eventsource`, `fancy-log`, `fast-json-stringify`, `fast-querystring`, `fast-safe-stringify`, `fastify-plugin`, `file-type`, `find-my-way`, `graphql-query-complexity`, `graphql-subscriptions`, `graphql-tools`, `gulp`, `gulp-clang-format`, `gulp-clean`, `gulp-sourcemaps`, `gulp-typescript`, `gulp-watch`, `handlebars`, `hbs`, `http-errors`, `husky`, `iterare`, `kafkajs`, `lerna`, `lerna-changelog`, `light-my-request`, `lint-staged`, `load-esm`, `markdown-table`, `mercurius`, `mongodb`, `mongodb-memory-server`, `mqtt`, `nats`, `nodemon`, `object-hash`, `oxlint`, `path-to-regexp`, `prettier`, `prisma`, `reflect-metadata`, `rimraf`, `run-script-webpack-plugin`, `rxjs-compat`, `sequelize-typescript`, `socket.io-client`, `sqlite3`, `start-server-webpack-plugin`, `ts-loader`, `ts-morph`, `ts-node`, `tsconfig-paths`, `tslib`, `tsx`, `typescript`, `typescript-eslint`, `uid`, `uuid`, `webpack-cli`, `webpack-node-externals`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/03axdov/review-bench-11-nest-greptile.git
cd review-bench-11-nest-greptile
git checkout 5be7d04750dc48eec7ef3a738f307de0a4d3879b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

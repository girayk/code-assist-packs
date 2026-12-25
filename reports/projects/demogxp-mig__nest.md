# demogxp-mig/nest

The scan reported 35 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [demogxp-mig/nest](https://github.com/demogxp-mig/nest), "Modern, fast, powerful node.js web framework" |
| Commit | [`39fbdda`](https://github.com/demogxp-mig/nest/tree/39fbddae51281ca56bf2fed9123d98e61509066c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,914 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5,721 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 35 | Code Assist found that the code breaks the rule |
| Passed | 5,645 | The code follows the rule |
| Open | 22 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 19 | The rule does not concern this place or the installed version |
| **Total** | **5,721** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [demogxp-mig__nest.csv.gz](demogxp-mig__nest.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 35 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 35 places</summary>

- [integration/graphql-code-first/src/common/interceptors/data.interceptor.ts:8](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/integration/graphql-code-first/src/common/interceptors/data.interceptor.ts#L8)
- [integration/hello-world/e2e/interceptors.spec.ts:11](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/integration/hello-world/e2e/interceptors.spec.ts#L11)
- [integration/inspector/src/common/interceptors/timeout.interceptor.ts:8](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/integration/inspector/src/common/interceptors/timeout.interceptor.ts#L8)
- [integration/inspector/src/core/interceptors/logging.interceptor.ts:8](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/integration/inspector/src/core/interceptors/logging.interceptor.ts#L8)
- [integration/inspector/src/core/interceptors/transform.interceptor.ts:8](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/integration/inspector/src/core/interceptors/transform.interceptor.ts#L8)
- [integration/microservices/src/app.controller.ts:18](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/integration/microservices/src/app.controller.ts#L18)
- [integration/microservices/src/disconnected.controller.ts:10](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/integration/microservices/src/disconnected.controller.ts#L10)
- [integration/microservices/src/kafka-concurrent/kafka-concurrent.messages.controller.ts:4](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/integration/microservices/src/kafka-concurrent/kafka-concurrent.messages.controller.ts#L4)
- [integration/microservices/src/mqtt/mqtt-broadcast.controller.ts:9](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/integration/microservices/src/mqtt/mqtt-broadcast.controller.ts#L9)
- [integration/microservices/src/mqtt/mqtt.controller.ts:14](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/integration/microservices/src/mqtt/mqtt.controller.ts#L14)
- [integration/microservices/src/nats/nats-broadcast.controller.ts:9](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/integration/microservices/src/nats/nats-broadcast.controller.ts#L9)
- [integration/microservices/src/nats/nats.controller.ts:16](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/integration/microservices/src/nats/nats.controller.ts#L16)
- [integration/microservices/src/redis/redis-broadcast.controller.ts:9](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/integration/microservices/src/redis/redis-broadcast.controller.ts#L9)
- [integration/microservices/src/redis/redis.controller.ts:10](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/integration/microservices/src/redis/redis.controller.ts#L10)
- [integration/microservices/src/rmq/rmq-broadcast.controller.ts:9](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/integration/microservices/src/rmq/rmq-broadcast.controller.ts#L9)
- [integration/microservices/src/rmq/rmq.controller.ts:14](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/integration/microservices/src/rmq/rmq.controller.ts#L14)
- [integration/microservices/src/tcp-tls/app.controller.ts:18](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/integration/microservices/src/tcp-tls/app.controller.ts#L18)
- [packages/common/serializer/class-serializer.interceptor.ts:2](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/common/serializer/class-serializer.interceptor.ts#L2)
- [packages/common/serializer/standard-schema-serializer.interceptor.ts:3](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/common/serializer/standard-schema-serializer.interceptor.ts#L3)
- [packages/core/interceptors/interceptors-consumer.ts:4](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/core/interceptors/interceptors-consumer.ts#L4)
- [packages/core/router/router-response-controller.ts:11](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/core/router/router-response-controller.ts#L11)
- [packages/microservices/client/client-kafka.ts:8](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/microservices/client/client-kafka.ts#L8)
- [packages/microservices/client/client-mqtt.ts:3](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/microservices/client/client-mqtt.ts#L3)
- [packages/microservices/client/client-proxy.ts:12](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/microservices/client/client-proxy.ts#L12)
- [packages/microservices/client/client-rmq.ts:12](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/microservices/client/client-rmq.ts#L12)
- [packages/microservices/client/client-tcp.ts:4](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/microservices/client/client-tcp.ts#L4)
- [packages/microservices/context/rpc-proxy.ts:2](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/microservices/context/rpc-proxy.ts#L2)
- [packages/microservices/server/server-grpc.ts:12](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/microservices/server/server-grpc.ts#L12)
- [packages/microservices/server/server.ts:13](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/microservices/server/server.ts#L13)
- [packages/microservices/test/exceptions/grpc-exception-filter.spec.ts:2](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/microservices/test/exceptions/grpc-exception-filter.spec.ts#L2)
- [packages/microservices/test/exceptions/rpc-exceptions-handler.spec.ts:2](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/microservices/test/exceptions/rpc-exceptions-handler.spec.ts#L2)
- [packages/platform-socket.io/adapters/io-adapter.ts:6](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/platform-socket.io/adapters/io-adapter.ts#L6)
- [packages/platform-ws/adapters/ws-adapter.ts:7](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/platform-ws/adapters/ws-adapter.ts#L7)
- [packages/websockets/context/ws-proxy.ts:2](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/websockets/context/ws-proxy.ts#L2)
- [packages/websockets/web-sockets-controller.ts:8](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/websockets/web-sockets-controller.ts#L8)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| **Total** | **22** | |

<details>
<summary>All 22 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [packages/platform-express/adapters/express-adapter.ts:298](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/platform-express/adapters/express-adapter.ts#L298) | Cannot verify cors#default origin |
| 2 | `CORS-003` | [packages/platform-express/adapters/express-adapter.ts:298](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/platform-express/adapters/express-adapter.ts#L298) | Cannot verify cors#default origin, methods, allowedHeaders, exposedHeaders, credentials, maxAge, preflightContinue, optionsSuccessStatus, headers |
| 3 | `EXPRESS-001` | [packages/platform-express/adapters/express-adapter.ts:272](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/platform-express/adapters/express-adapter.ts#L272) | A condition decides whether express#default.static runs |
| 4 | `EXPRESS-017` | [packages/platform-express/adapters/express-adapter.ts:355](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/platform-express/adapters/express-adapter.ts#L355) | Cannot verify express#default.json verify |
| 5 | `EXPRESS-017` | [packages/platform-express/adapters/express-adapter.ts:356](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/platform-express/adapters/express-adapter.ts#L356) | Cannot verify express#default.urlencoded verify |
| 6 | `EXPRESS-018` | [packages/platform-express/adapters/express-adapter.ts:356](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/platform-express/adapters/express-adapter.ts#L356) | Cannot verify express#default.urlencoded parameterLimit |
| 7 | `EXPRESS-019` | [packages/platform-express/adapters/express-adapter.ts:272](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/platform-express/adapters/express-adapter.ts#L272) | A condition decides whether express#default.static runs |
| 8 | `EXPRESS-019` | [packages/platform-express/adapters/express-adapter.ts:274](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/platform-express/adapters/express-adapter.ts#L274) | Cannot verify express#default.static setHeaders |
| 9 | `EXPRESS-022` | [packages/platform-express/adapters/express-adapter.ts:171](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/platform-express/adapters/express-adapter.ts#L171) | Unresolved argument of express#default.Router |
| 10 | `FASTIFY-011` | [packages/platform-fastify/adapters/fastify-adapter.ts:260](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/platform-fastify/adapters/fastify-adapter.ts#L260) | A condition decides whether fastify#fastify runs |
| 11 | `FASTIFY-014` | [tools/benchmarks/src/frameworks/fastify.ts:6](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/tools/benchmarks/src/frameworks/fastify.ts#L6) | Cannot verify fastify#default handlerTimeout |
| 12 | `FASTIFY-016` | [tools/benchmarks/src/frameworks/fastify.ts:6](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/tools/benchmarks/src/frameworks/fastify.ts#L6) | Cannot verify fastify#default bodyLimit |
| 13 | `FASTIFY-021` | [tools/benchmarks/src/frameworks/fastify.ts:6](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/tools/benchmarks/src/frameworks/fastify.ts#L6) | Cannot verify fastify#default schema.body |
| 14 | `RXJS-007` | [packages/core/guards/guards-consumer.ts:53](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/core/guards/guards-consumer.ts#L53) | A condition decides whether rxjs#lastValueFrom runs |
| 15 | `RXJS-007` | [packages/core/helpers/external-context-creator.ts:344](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/core/helpers/external-context-creator.ts#L344) | A condition decides whether rxjs#lastValueFrom runs |
| 16 | `RXJS-007` | [packages/core/router/router-response-controller.ts:69](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/core/router/router-response-controller.ts#L69) | A condition decides whether rxjs#lastValueFrom runs |
| 17 | `RXJS-007` | [packages/core/test/interceptors/interceptors-consumer.spec.ts:262](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/core/test/interceptors/interceptors-consumer.spec.ts#L262) | A condition decides whether rxjs#lastValueFrom runs |
| 18 | `RXJS-007` | [packages/microservices/server/server-kafka.ts:443](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/microservices/server/server-kafka.ts#L443) | A condition decides whether rxjs#lastValueFrom runs |
| 19 | `RXJS-008` | [packages/microservices/exceptions/grpc-exception-filter.ts:23](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/microservices/exceptions/grpc-exception-filter.ts#L23) | A condition decides whether rxjs#throwError runs |
| 20 | `RXJS-008` | [packages/microservices/exceptions/grpc-exception-filter.ts:27](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/microservices/exceptions/grpc-exception-filter.ts#L27) | A condition decides whether rxjs#throwError runs |
| 21 | `SOCKETIO-004` | [packages/platform-socket.io/adapters/io-adapter.ts:34](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/platform-socket.io/adapters/io-adapter.ts#L34) | Unresolved argument of socket.io#Server |
| 22 | `SOCKETIO-004` | [packages/platform-socket.io/adapters/io-adapter.ts:36](https://github.com/demogxp-mig/nest/blob/39fbddae51281ca56bf2fed9123d98e61509066c/packages/platform-socket.io/adapters/io-adapter.ts#L36) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 5,546 | 0 | 0 |
| `rxjs` | 7.8.2 | 35 | 84 | 7 | 0 |
| `express` | 5.2.1 | 0 | 5 | 7 | 3 |
| `ioredis` | 6.0.0 | 0 | 1 | 0 | 12 |
| `fastify` | 5.12.1 | 0 | 1 | 4 | 2 |
| `cors` | 2.8.6 | 0 | 1 | 2 | 0 |
| `socket.io` | 4.8.3 | 0 | 1 | 2 | 0 |
| `@apollo/server` | 5.5.1 | 0 | 0 | 0 | 1 |
| `graphql` | 17.0.2 | 0 | 1 | 0 | 0 |
| `mongoose` | 9.9.4 | 0 | 1 | 0 | 0 |
| `mysql2` | 3.24.2 | 0 | 1 | 0 | 0 |
| `redis` | 6.2.1 | 0 | 1 | 0 | 0 |
| `typeorm` | 1.1.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.2.2 | 0 | 1 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 1 |
| `@nestjs/core` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.0.1 | 0 | 0 | 0 | 0 |
| **Total** | | **35** | **5,645** | **22** | **19** |

<details>
<summary>Results by rule (44 rules)</summary>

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
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 1 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 8 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 6 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 50 | 5 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 19 | 2 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 35 | 0 | 0 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 2 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 869 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 2,576 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 869 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 1,231 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.1 (rules cover 6.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/core`, `@nestjs/platform-fastify` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@apollo/server`, `@nestjs/cache-manager`, `@nestjs/cli`, `@nestjs/core`, `@nestjs/event-emitter`, `@nestjs/graphql`, `@nestjs/jwt`, `@nestjs/microservices`, `@nestjs/mongoose`, `@nestjs/passport`, `@nestjs/platform-fastify`, `@nestjs/schedule`, `@nestjs/sequelize`, `@nestjs/serve-static`, `@nestjs/swagger`, `@nestjs/testing`, `@nestjs/typeorm`, `@nestjs/websockets`, `@prisma/client`, `graphql`, `mongoose`, `multer`, `mysql2`, `redis`, `rxjs`, `sequelize`, `socket.io`, `supertest`, `typeorm`, `valibot`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 121 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/federation`, `@apollo/gateway`, `@apollo/subgraph`, `@as-integrations/express5`, `@babel/cli`, `@babel/core`, `@babel/plugin-proposal-decorators`, `@babel/preset-env`, `@commitlint/cli`, `@commitlint/config-angular`, `@fastify/cors`, `@fastify/formbody`, `@fastify/middie`, `@fastify/multipart`, `@fastify/static`, `@fastify/view`, `@graphql-tools/utils`, `@grpc/grpc-js`, `@grpc/proto-loader`, `@grpc/reflection`, `@nats-io/transport-node`, `@nestjs/apollo`, `@nestjs/bull`, `@nestjs/mercurius`, `@nestjs/schematics`, `@nuxt/opencollective`, `@prisma/adapter-better-sqlite3`, `@socket.io/redis-adapter`, `@standard-schema/spec`, `@types/amqplib`, `@types/autocannon`, `@types/bull`, `@types/cors`, `@types/express`, `@types/gulp`, `@types/http-errors`, `@types/multer`, `@types/node`, `@types/sqlite3`, `@types/supertest`, `@types/webpack-env`, `@types/ws`, `@vitest/coverage-istanbul`, `@vitest/coverage-v8`, `amqp-connection-manager`, `amqplib`, `ansis`, `autocannon`, `body-parser`, `bull`, `cache-manager`, `class-transformer`, `class-validator`, `conventional-changelog`, `coveralls`, `delete-empty`, `dotenv`, `eslint-plugin-import`, `eventsource`, `fancy-log`, `fast-json-stringify`, `fast-querystring`, `fast-safe-stringify`, `fastify-plugin`, `file-type`, `find-my-way`, `graphql-query-complexity`, `graphql-subscriptions`, `graphql-tools`, `gulp`, `gulp-clang-format`, `gulp-clean`, `gulp-sourcemaps`, `gulp-typescript`, `gulp-watch`, `handlebars`, `hbs`, `http-errors`, `husky`, `iterare`, `kafkajs`, `lerna`, `lerna-changelog`, `light-my-request`, `lint-staged`, `load-esm`, `markdown-table`, `mercurius`, `mongodb`, `mongodb-memory-server`, `mqtt`, `nats`, `nodemon`, `object-hash`, `oxlint`, `path-to-regexp`, `prettier`, `prisma`, `reflect-metadata`, `reusify`, `rimraf`, `run-script-webpack-plugin`, `rxjs-compat`, `sequelize-typescript`, `socket.io-client`, `sqlite3`, `start-server-webpack-plugin`, `ts-loader`, `ts-morph`, `ts-node`, `tsconfig-paths`, `tslib`, `tsx`, `typescript`, `typescript-eslint`, `uid`, `uuid`, `webpack`, `webpack-cli`, `webpack-node-externals`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/demogxp-mig/nest.git
cd nest
git checkout 39fbddae51281ca56bf2fed9123d98e61509066c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

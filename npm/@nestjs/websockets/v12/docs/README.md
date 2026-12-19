# nestjs-websockets (`@nestjs/websockets` v12)

NestJS WebSocket pack: gateways (`@WebSocketGateway`, `@SubscribeMessage`, `@MessageBody`,
`@ConnectedSocket`, `@Ack`, `@WebSocketServer`), the socket servers gateways are connected to
(port/path/namespace sharing, option inheritance), the adapter layer (`AbstractWsAdapter`,
`IoAdapter`, `WsAdapter`) and the WebSocket flavour of the Nest enhancer pipeline (guards, pipes,
interceptors, exception filters).

`@nestjs/platform-socket.io` and `@nestjs/platform-ws` are separate packages: they are only
referenced here where `packages/websockets` loads or types against them (`IoAdapter` is imported
lazily, `WsAdapter` is not part of this pack). Companion packages such as `@nestjs/microservices`
are not asserted by any rule or best practice in this pack.

## Versions and pins

| Fact | Value |
| --- | --- |
| Pack line / dependency | `nest-websockets` / `@nestjs/websockets` |
| Pinned pack version | `12.7.2` |
| Offline archive release | `12.7.3` |
| Full pinned commit (new citations and all documents here) | `5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf` |
| Upstream repository / directory | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets |
| Node.js requirement (manifest) | none declared (`engines: null`, `packages/websockets/package.json` has no `engines` field) |
| Package format | ESM-only (`type: module`) |
| Peer dependencies | `@nestjs/common ^12.0.0`, `@nestjs/core ^12.0.0`, `@nestjs/platform-socket.io ^12.0.0` (optional), `reflect-metadata`, `rxjs ^7.1.0` |

The pack stays at `12.7.2` and every preserved rule keeps the `v12.7.2` tag URLs it shipped with.
The offline archive is the next patch release (`12.7.3`): every rule source, test permalink, new
selector and every line range in this directory was verified against that checkout, so the new
citations use the full 40-character commit. `docs/evidence.md` records the delta.

## What this pack verifies

The pack carries 4 selectors and 5 rule IDs (one of them blocking):

| Rule | Layer | Status | What it catches | Representative source |
| --- | --- | --- | --- | --- |
| `NEST-WS-002` | participant contract (`NestFactory.create` + `@Module`) | blocking, paired test | the effective socket port of a gateway is not an integer → `InvalidSocketPortException` | https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/web-sockets-controller.ts#L116-L126 |
| `NEST-WS-003` | `@SubscribeMessage(name)` | advisory | a handler decorated without an event name argument | https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17 |
| `NEST-WS-004` | `@WebSocketGateway({ port })` | advisory | a `port` property inside the first-argument options object (never read) | https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32 |
| `NEST-WS-005` | `@WebSocketGateway(port, { port })` | advisory (new) | a `port` property inside the **second**-argument options object (never read) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38 |
| `NEST-WS-006` | `@SubscribeMessage('')` | advisory (new) | an empty or non-string literal event name (never validated by the decorator) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17 |

`NEST-WS-002` .. `NEST-WS-004` and both original selectors are preserved from the baseline pack;
`NEST-WS-005` / `NEST-WS-006` are appended as new selectors after them. No existing selector was
edited, and the participants/features blocks are byte-identical to `HEAD`.

## Best-practice topics

`bestPractices` holds 24 entries, `NEST-WS-BP-001` … `NEST-WS-BP-024`, split over four topics.
The `core` entries render inline in the release guide; every other topic renders as its own topic
guide file, `nest-websockets/<topic>.md`.

| Topic | Entries | Focus |
| --- | --- | --- |
| `core` | 6 | gateways as providers, port resolution, shared-server option conflicts, `handleConnection`/`afterInit` are not gates, `@WebSocketServer()`, gateway scope |
| `gateways-and-adapters` | 6 | explicit adapter registration, `AbstractWsAdapter` contract, ws vs socket.io namespaces, path normalization, CORS/transport options, `allowRequest` vs `verifyClient` |
| `guards-pipes-filters` | 6 | guards as the message gate, `WsException` vs any other exception, filters must be bound with `@UseFilters`, error payload `includeCause`, parameter-level validation, `@Ack()` vs returned `WsResponse` |
| `auth-and-scaling` | 6 | handshake authentication, untrusted socket input, sticky sessions + shared adapter, concurrency and payload limits, shutdown ordering, prototype-based metadata discovery |

Every entry carries `severity` (`must` / `should` / `avoid` / `info`), a concrete trigger, guidance
with the runtime invariant behind it, `avoid` / `prefer`, a checklist, a short example and a source.
Sources are archived `docs.nestjs.com/websockets/*.md` pages or pinned GitHub blobs of the commit
above with in-range line numbers.

Documentation pages referenced by these rules:
[gateways](https://docs.nestjs.com/websockets/gateways.md) ·
[adapters](https://docs.nestjs.com/websockets/adapter.md) ·
[guards](https://docs.nestjs.com/websockets/guards.md) ·
[pipes](https://docs.nestjs.com/websockets/pipes.md) ·
[interceptors](https://docs.nestjs.com/websockets/interceptors.md) ·
[exception filters](https://docs.nestjs.com/websockets/exception-filters.md)

## Documents in this directory

| File | Contents |
| --- | --- |
| [`evidence.md`](./evidence.md) | per-rule evidence for all 6 rule IDs (status `Test` / `Document (advisory)` / `Manifest`), the archive delta note, the deliberate zero-false-positive omission list, and the scope-and-examples table |
| [`sdk-contracts.md`](./sdk-contracts.md) | engine-independent contract inventory scoped to `packages/websockets`: throw sites and messages, decorator metadata keys, argument and option contracts, server sharing and path/namespace rules, enhancer-pipeline order, error payload shape, adapter and lifecycle ordering — every row pinned to the commit above |

This directory is ignored by the runtime loader and is not part of the distributed pack.

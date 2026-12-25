# hasdfa/nestjs-bun

The scan reported no problems. 41 of the 200 checks stayed open.

| | |
|---|---|
| Project | [hasdfa/nestjs-bun](https://github.com/hasdfa/nestjs-bun), "Native Bun platform for NestJS" |
| Commit | [`e565f7f`](https://github.com/hasdfa/nestjs-bun/tree/e565f7fd062cb59fe03ffa2090ed0e2dd38da704) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 90 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 200 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 148 | The code follows the rule |
| Open | 41 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 11 | The rule does not concern this place or the installed version |
| **Total** | **200** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [hasdfa__nestjs-bun.csv](hasdfa__nestjs-bun.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 41 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **41** | |

<details>
<summary>All 41 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-GUARD-001` | [test/http/drain.test.ts:47](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/http/drain.test.ts#L47) | Unproven argument context |
| 2 | `NEST-GUARD-001` | [test/http/sse.test.ts:76](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/http/sse.test.ts#L76) | Unproven argument context |
| 3 | `NEST-INT-001` | [test/multipart/upload.test.ts:56](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/multipart/upload.test.ts#L56) | Unproven argument context |
| 4 | `NEST-WS-003` | [test/socket.io/socket-io.test.ts:451](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/socket.io/socket-io.test.ts#L451) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 5 | `NEST-WS-003` | [test/ws/ws.test.ts:320](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/ws/ws.test.ts#L320) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 6 | `NEST-WS-003` | [test/ws/ws.test.ts:519](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/ws/ws.test.ts#L519) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 7 | `NEST-WS-003` | [test/ws/ws.test.ts:524](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/ws/ws.test.ts#L524) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 8 | `NEST-WS-004` | [test/http/core/http.test.ts:95](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/http/core/http.test.ts#L95) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 9 | `NEST-WS-004` | [test/socket.io/socket-io.test.ts:238](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/socket.io/socket-io.test.ts#L238) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 10 | `NEST-WS-004` | [test/socket.io/socket-io.test.ts:246](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/socket.io/socket-io.test.ts#L246) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 11 | `NEST-WS-004` | [test/socket.io/socket-io.test.ts:253](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/socket.io/socket-io.test.ts#L253) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 12 | `NEST-WS-004` | [test/socket.io/socket-io.test.ts:307](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/socket.io/socket-io.test.ts#L307) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 13 | `NEST-WS-004` | [test/socket.io/socket-io.test.ts:375](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/socket.io/socket-io.test.ts#L375) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 14 | `NEST-WS-004` | [test/socket.io/socket-io.test.ts:427](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/socket.io/socket-io.test.ts#L427) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 15 | `NEST-WS-004` | [test/socket.io/socket-io.test.ts:429](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/socket.io/socket-io.test.ts#L429) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 16 | `NEST-WS-004` | [test/socket.io/socket-io.test.ts:436](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/socket.io/socket-io.test.ts#L436) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 17 | `NEST-WS-004` | [test/socket.io/socket-io.test.ts:444](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/socket.io/socket-io.test.ts#L444) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 18 | `NEST-WS-004` | [test/ws/ws.test.ts:142](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/ws/ws.test.ts#L142) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 19 | `NEST-WS-004` | [test/ws/ws.test.ts:147](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/ws/ws.test.ts#L147) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 20 | `NEST-WS-004` | [test/ws/ws.test.ts:318](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/ws/ws.test.ts#L318) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 21 | `NEST-WS-004` | [test/ws/ws.test.ts:517](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/ws/ws.test.ts#L517) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 22 | `NEST-WS-004` | [test/ws/ws.test.ts:522](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/ws/ws.test.ts#L522) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 23 | `NEST-WS-005` | [test/http/core/http.test.ts:95](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/http/core/http.test.ts#L95) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 24 | `NEST-WS-005` | [test/socket.io/socket-io.test.ts:238](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/socket.io/socket-io.test.ts#L238) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 25 | `NEST-WS-005` | [test/socket.io/socket-io.test.ts:246](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/socket.io/socket-io.test.ts#L246) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 26 | `NEST-WS-005` | [test/socket.io/socket-io.test.ts:253](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/socket.io/socket-io.test.ts#L253) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 27 | `NEST-WS-005` | [test/socket.io/socket-io.test.ts:307](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/socket.io/socket-io.test.ts#L307) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 28 | `NEST-WS-005` | [test/socket.io/socket-io.test.ts:375](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/socket.io/socket-io.test.ts#L375) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 29 | `NEST-WS-005` | [test/socket.io/socket-io.test.ts:427](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/socket.io/socket-io.test.ts#L427) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 30 | `NEST-WS-005` | [test/socket.io/socket-io.test.ts:429](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/socket.io/socket-io.test.ts#L429) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 31 | `NEST-WS-005` | [test/socket.io/socket-io.test.ts:436](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/socket.io/socket-io.test.ts#L436) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 32 | `NEST-WS-005` | [test/socket.io/socket-io.test.ts:444](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/socket.io/socket-io.test.ts#L444) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 33 | `NEST-WS-005` | [test/ws/ws.test.ts:142](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/ws/ws.test.ts#L142) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 34 | `NEST-WS-005` | [test/ws/ws.test.ts:147](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/ws/ws.test.ts#L147) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 35 | `NEST-WS-005` | [test/ws/ws.test.ts:318](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/ws/ws.test.ts#L318) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 36 | `NEST-WS-005` | [test/ws/ws.test.ts:517](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/ws/ws.test.ts#L517) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 37 | `NEST-WS-005` | [test/ws/ws.test.ts:522](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/ws/ws.test.ts#L522) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 38 | `NEST-WS-006` | [test/socket.io/socket-io.test.ts:451](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/socket.io/socket-io.test.ts#L451) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 39 | `NEST-WS-006` | [test/ws/ws.test.ts:320](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/ws/ws.test.ts#L320) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 40 | `NEST-WS-006` | [test/ws/ws.test.ts:519](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/ws/ws.test.ts#L519) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 41 | `NEST-WS-006` | [test/ws/ws.test.ts:524](https://github.com/hasdfa/nestjs-bun/blob/e565f7fd062cb59fe03ffa2090ed0e2dd38da704/test/ws/ws.test.ts#L524) | Unresolved argument of @nestjs/websockets#SubscribeMessage |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/websockets` | 12.6.3 | 0 | 68 | 38 | 0 |
| `rxjs` | 7.8.2 | 0 | 66 | 0 | 0 |
| `helmet` | 9.0.0 | 0 | 9 | 0 | 6 |
| `@nestjs/core` | 12.6.3 | 0 | 4 | 3 | 1 |
| `socket.io` | 4.8.4 | 0 | 1 | 0 | 1 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 1 |
| `ioredis` | 6.1.1 | 0 | 0 | 0 | 1 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 1 |
| `@nestjs/microservices` | 12.6.3 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.6.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **148** | **41** | **11** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 0 | 0 | 1 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 1 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 2 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 2 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 23 | 4 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 11 | 15 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 11 | 15 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 23 | 4 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 0 | 0 | 1 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 24 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 3 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 38 | 0 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/microservices`, `@nestjs/platform-fastify` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/core`, `@nestjs/microservices`, `@nestjs/websockets`, `cookie-parser`, `helmet`, `ioredis`, `pg`, `rxjs`, `socket.io`, so their rules did not run.
- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nathapp/nestjs-platform-bun`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-node`, `@nestjs/platform-socket.io`, `@nestjs/platform-ws`, `@socket.io/bun-engine`, `@tsgonest/platform-bun`, `@types/bun`, `@types/cookie-parser`, `@types/pg`, `class-transformer`, `class-validator`, `ejs`, `hbs`, `nestjs-platform-bun`, `oxlint`, `path-to-regexp`, `postgres`, `pug`, `reflect-metadata`, `socket.io-client`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/hasdfa/nestjs-bun.git
cd nestjs-bun
git checkout e565f7fd062cb59fe03ffa2090ed0e2dd38da704
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# x51xxx/bun-nestjs-adapter

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [x51xxx/bun-nestjs-adapter](https://github.com/x51xxx/bun-nestjs-adapter), "Native Bun.serve adapter for NestJS — HTTP, WebSocket, SSE, streaming, file uploads." |
| Commit | [`029c1d9`](https://github.com/x51xxx/bun-nestjs-adapter/tree/029c1d9f40913cf758d10bd0692b2bb1e40f0bff) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 133 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 261 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 122 | The code follows the rule |
| Open | 125 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 13 | The rule does not concern this place or the installed version |
| **Total** | **261** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [x51xxx__bun-nestjs-adapter.csv](x51xxx__bun-nestjs-adapter.csv).

## Findings

### 1. Warning: `RXJS-011`, 1 place

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The place</summary>

- [src/adapters/bun-ws-adapter.ts:5](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/src/adapters/bun-ws-adapter.ts#L5)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 97 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 28 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **125** | |

<details>
<summary>All 125 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-022` | [tests/bench/frameworks/express.ts:5](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/bench/frameworks/express.ts#L5) | Unresolved argument of express#default |
| 2 | `FASTIFY-013` | [tests/bench/frameworks/fastify.ts:6](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/bench/frameworks/fastify.ts#L6) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-014` | [tests/bench/frameworks/fastify.ts:6](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/bench/frameworks/fastify.ts#L6) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-015` | [tests/bench/frameworks/fastify.ts:6](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/bench/frameworks/fastify.ts#L6) | Cannot verify fastify#default bodyLimit |
| 5 | `FASTIFY-016` | [tests/bench/frameworks/fastify.ts:6](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/bench/frameworks/fastify.ts#L6) | Cannot verify fastify#default bodyLimit |
| 6 | `FASTIFY-021` | [tests/bench/frameworks/fastify.ts:6](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/bench/frameworks/fastify.ts#L6) | Cannot verify fastify#default schema.body |
| 7 | `NEST-FILTER-001` | [tests/integration/audit-m18.spec.ts:86](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-m18.spec.ts#L86) | Unresolved callable member catch |
| 8 | `NEST-GUARD-001` | [tests/bench/frameworks/graphql/resolvers/todo-item.resolver.ts:24](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/bench/frameworks/graphql/resolvers/todo-item.resolver.ts#L24) | Unresolved callable member canActivate |
| 9 | `NEST-GUARD-001` | [tests/bench/frameworks/rest/todo-item.controller.ts:39](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/bench/frameworks/rest/todo-item.controller.ts#L39) | Unresolved callable member canActivate |
| 10 | `NEST-INT-001` | [tests/integration/audit-fixes.spec.ts:46](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-fixes.spec.ts#L46) | Unresolved callable member intercept |
| 11 | `NEST-INT-001` | [tests/integration/audit-fixes.spec.ts:312](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-fixes.spec.ts#L312) | Unresolved callable member intercept |
| 12 | `NEST-INT-001` | [tests/integration/audit-fixes.spec.ts:318](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-fixes.spec.ts#L318) | Unresolved callable member intercept |
| 13 | `NEST-INT-001` | [tests/integration/audit-l15.spec.ts:50](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-l15.spec.ts#L50) | Unresolved callable member intercept |
| 14 | `NEST-INT-001` | [tests/integration/audit-l15.spec.ts:56](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-l15.spec.ts#L56) | Unresolved callable member intercept |
| 15 | `NEST-INT-001` | [tests/integration/audit-m21.spec.ts:47](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-m21.spec.ts#L47) | Unresolved callable member intercept |
| 16 | `NEST-INT-001` | [tests/integration/audit-m21.spec.ts:53](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-m21.spec.ts#L53) | Unresolved callable member intercept |
| 17 | `NEST-INT-001` | [tests/integration/audit-m21.spec.ts:59](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-m21.spec.ts#L59) | Unresolved callable member intercept |
| 18 | `NEST-INT-001` | [tests/integration/audit-m21.spec.ts:65](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-m21.spec.ts#L65) | Unresolved callable member intercept |
| 19 | `NEST-INT-001` | [tests/integration/audit-m6.spec.ts:60](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-m6.spec.ts#L60) | Unresolved callable member intercept |
| 20 | `NEST-INT-001` | [tests/integration/audit-m6.spec.ts:67](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-m6.spec.ts#L67) | Unresolved callable member intercept |
| 21 | `NEST-INT-001` | [tests/integration/audit-m6.spec.ts:74](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-m6.spec.ts#L74) | Unresolved callable member intercept |
| 22 | `NEST-INT-001` | [tests/integration/audit-m6.spec.ts:84](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-m6.spec.ts#L84) | Unresolved callable member intercept |
| 23 | `NEST-INT-001` | [tests/integration/audit-m6.spec.ts:94](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-m6.spec.ts#L94) | Unresolved callable member intercept |
| 24 | `NEST-INT-001` | [tests/integration/audit-n3.spec.ts:55](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-n3.spec.ts#L55) | Unresolved callable member intercept |
| 25 | `NEST-INT-001` | [tests/integration/audit-n3.spec.ts:61](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-n3.spec.ts#L61) | Unresolved callable member intercept |
| 26 | `NEST-INT-001` | [tests/integration/audit-n3.spec.ts:67](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-n3.spec.ts#L67) | Unresolved callable member intercept |
| 27 | `NEST-INT-001` | [tests/integration/fixtures/own/uploads/uploads.controller.ts:19](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/fixtures/own/uploads/uploads.controller.ts#L19) | Unresolved callable member intercept |
| 28 | `NEST-INT-001` | [tests/integration/fixtures/own/uploads/uploads.controller.ts:39](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/fixtures/own/uploads/uploads.controller.ts#L39) | Unresolved callable member intercept |
| 29 | `NEST-INT-001` | [tests/integration/fixtures/own/uploads/uploads.controller.ts:52](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/fixtures/own/uploads/uploads.controller.ts#L52) | Unresolved callable member intercept |
| 30 | `NEST-INT-001` | [tests/integration/multer-compat.spec.ts:45](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/multer-compat.spec.ts#L45) | Unresolved callable member intercept |
| 31 | `NEST-INT-001` | [tests/integration/multer-compat.spec.ts:51](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/multer-compat.spec.ts#L51) | Unresolved callable member intercept |
| 32 | `NEST-INT-001` | [tests/integration/multer-compat.spec.ts:57](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/multer-compat.spec.ts#L57) | Unresolved callable member intercept |
| 33 | `NEST-INT-001` | [tests/integration/multer-compat.spec.ts:63](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/multer-compat.spec.ts#L63) | Unresolved callable member intercept |
| 34 | `NEST-INT-001` | [tests/integration/multer-compat.spec.ts:71](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/multer-compat.spec.ts#L71) | Unresolved callable member intercept |
| 35 | `NEST-WS-003` | [tests/integration/audit-m26.spec.ts:139](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-m26.spec.ts#L139) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 36 | `NEST-WS-003` | [tests/integration/audit-ws-handshake.spec.ts:239](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L239) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 37 | `NEST-WS-003` | [tests/integration/audit-ws-handshake.spec.ts:257](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L257) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 38 | `NEST-WS-003` | [tests/integration/audit-ws-handshake.spec.ts:292](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L292) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 39 | `NEST-WS-003` | [tests/integration/audit-ws-handshake.spec.ts:300](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L300) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 40 | `NEST-WS-003` | [tests/integration/audit-ws-handshake.spec.ts:315](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L315) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 41 | `NEST-WS-003` | [tests/integration/audit-ws-same-port.spec.ts:42](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-same-port.spec.ts#L42) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 42 | `NEST-WS-003` | [tests/integration/audit-ws-same-port.spec.ts:90](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-same-port.spec.ts#L90) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 43 | `NEST-WS-003` | [tests/integration/codex-review-2-fixes.spec.ts:73](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-2-fixes.spec.ts#L73) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 44 | `NEST-WS-003` | [tests/integration/codex-review-2-fixes.spec.ts:84](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-2-fixes.spec.ts#L84) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 45 | `NEST-WS-003` | [tests/integration/codex-review-2-fixes.spec.ts:153](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-2-fixes.spec.ts#L153) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 46 | `NEST-WS-003` | [tests/integration/codex-review-3-fixes.spec.ts:164](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-3-fixes.spec.ts#L164) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 47 | `NEST-WS-003` | [tests/integration/codex-review-fixes.spec.ts:278](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-fixes.spec.ts#L278) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 48 | `NEST-WS-003` | [tests/integration/review-fixes.spec.ts:192](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/review-fixes.spec.ts#L192) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 49 | `NEST-WS-004` | [tests/integration/audit-m25.spec.ts:105](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-m25.spec.ts#L105) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 50 | `NEST-WS-004` | [tests/integration/audit-m25.spec.ts:284](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-m25.spec.ts#L284) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 51 | `NEST-WS-004` | [tests/integration/audit-m26.spec.ts:134](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-m26.spec.ts#L134) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 52 | `NEST-WS-004` | [tests/integration/audit-ws-handshake.spec.ts:184](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L184) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 53 | `NEST-WS-004` | [tests/integration/audit-ws-handshake.spec.ts:201](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L201) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 54 | `NEST-WS-004` | [tests/integration/audit-ws-handshake.spec.ts:208](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L208) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 55 | `NEST-WS-004` | [tests/integration/audit-ws-handshake.spec.ts:216](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L216) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 56 | `NEST-WS-004` | [tests/integration/audit-ws-handshake.spec.ts:226](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L226) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 57 | `NEST-WS-004` | [tests/integration/audit-ws-handshake.spec.ts:245](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L245) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 58 | `NEST-WS-004` | [tests/integration/audit-ws-handshake.spec.ts:263](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L263) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 59 | `NEST-WS-004` | [tests/integration/audit-ws-handshake.spec.ts:271](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L271) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 60 | `NEST-WS-004` | [tests/integration/audit-ws-handshake.spec.ts:277](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L277) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 61 | `NEST-WS-004` | [tests/integration/audit-ws-handshake.spec.ts:290](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L290) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 62 | `NEST-WS-004` | [tests/integration/audit-ws-handshake.spec.ts:298](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L298) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 63 | `NEST-WS-004` | [tests/integration/audit-ws-handshake.spec.ts:307](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L307) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 64 | `NEST-WS-004` | [tests/integration/audit-ws-handshake.spec.ts:322](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L322) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 65 | `NEST-WS-004` | [tests/integration/audit-ws-handshake.spec.ts:580](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L580) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 66 | `NEST-WS-004` | [tests/integration/audit-ws-handshake.spec.ts:601](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L601) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 67 | `NEST-WS-004` | [tests/integration/audit-ws-handshake.spec.ts:603](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L603) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 68 | `NEST-WS-004` | [tests/integration/audit-ws-handshake.spec.ts:622](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L622) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 69 | `NEST-WS-004` | [tests/integration/audit-ws-handshake.spec.ts:652](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L652) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 70 | `NEST-WS-004` | [tests/integration/audit-ws-handshake.spec.ts:654](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L654) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 71 | `NEST-WS-004` | [tests/integration/audit-ws-same-port.spec.ts:40](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-same-port.spec.ts#L40) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 72 | `NEST-WS-004` | [tests/integration/audit-ws-same-port.spec.ts:88](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-same-port.spec.ts#L88) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 73 | `NEST-WS-004` | [tests/integration/codex-review-2-fixes.spec.ts:68](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-2-fixes.spec.ts#L68) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 74 | `NEST-WS-004` | [tests/integration/codex-review-2-fixes.spec.ts:79](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-2-fixes.spec.ts#L79) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 75 | `NEST-WS-004` | [tests/integration/codex-review-2-fixes.spec.ts:151](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-2-fixes.spec.ts#L151) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 76 | `NEST-WS-004` | [tests/integration/codex-review-3-fixes.spec.ts:162](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-3-fixes.spec.ts#L162) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 77 | `NEST-WS-004` | [tests/integration/codex-review-3-fixes.spec.ts:169](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-3-fixes.spec.ts#L169) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 78 | `NEST-WS-004` | [tests/integration/codex-review-fixes.spec.ts:276](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-fixes.spec.ts#L276) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 79 | `NEST-WS-004` | [tests/integration/review-fixes.spec.ts:190](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/review-fixes.spec.ts#L190) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 80 | `NEST-WS-004` | [tests/integration/websocket-options.spec.ts:32](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/websocket-options.spec.ts#L32) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 81 | `NEST-WS-005` | [tests/integration/audit-m25.spec.ts:105](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-m25.spec.ts#L105) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 82 | `NEST-WS-005` | [tests/integration/audit-m25.spec.ts:284](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-m25.spec.ts#L284) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 83 | `NEST-WS-005` | [tests/integration/audit-m26.spec.ts:134](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-m26.spec.ts#L134) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 84 | `NEST-WS-005` | [tests/integration/audit-ws-handshake.spec.ts:184](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L184) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 85 | `NEST-WS-005` | [tests/integration/audit-ws-handshake.spec.ts:201](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L201) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 86 | `NEST-WS-005` | [tests/integration/audit-ws-handshake.spec.ts:208](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L208) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 87 | `NEST-WS-005` | [tests/integration/audit-ws-handshake.spec.ts:216](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L216) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 88 | `NEST-WS-005` | [tests/integration/audit-ws-handshake.spec.ts:226](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L226) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 89 | `NEST-WS-005` | [tests/integration/audit-ws-handshake.spec.ts:245](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L245) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 90 | `NEST-WS-005` | [tests/integration/audit-ws-handshake.spec.ts:263](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L263) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 91 | `NEST-WS-005` | [tests/integration/audit-ws-handshake.spec.ts:271](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L271) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 92 | `NEST-WS-005` | [tests/integration/audit-ws-handshake.spec.ts:277](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L277) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 93 | `NEST-WS-005` | [tests/integration/audit-ws-handshake.spec.ts:290](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L290) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 94 | `NEST-WS-005` | [tests/integration/audit-ws-handshake.spec.ts:298](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L298) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 95 | `NEST-WS-005` | [tests/integration/audit-ws-handshake.spec.ts:307](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L307) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 96 | `NEST-WS-005` | [tests/integration/audit-ws-handshake.spec.ts:322](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L322) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 97 | `NEST-WS-005` | [tests/integration/audit-ws-handshake.spec.ts:580](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L580) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 98 | `NEST-WS-005` | [tests/integration/audit-ws-handshake.spec.ts:601](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L601) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 99 | `NEST-WS-005` | [tests/integration/audit-ws-handshake.spec.ts:603](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L603) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 100 | `NEST-WS-005` | [tests/integration/audit-ws-handshake.spec.ts:622](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L622) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 101 | `NEST-WS-005` | [tests/integration/audit-ws-handshake.spec.ts:652](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L652) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 102 | `NEST-WS-005` | [tests/integration/audit-ws-handshake.spec.ts:654](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L654) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 103 | `NEST-WS-005` | [tests/integration/audit-ws-same-port.spec.ts:40](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-same-port.spec.ts#L40) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 104 | `NEST-WS-005` | [tests/integration/audit-ws-same-port.spec.ts:88](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-same-port.spec.ts#L88) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 105 | `NEST-WS-005` | [tests/integration/codex-review-2-fixes.spec.ts:68](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-2-fixes.spec.ts#L68) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 106 | `NEST-WS-005` | [tests/integration/codex-review-2-fixes.spec.ts:79](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-2-fixes.spec.ts#L79) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 107 | `NEST-WS-005` | [tests/integration/codex-review-2-fixes.spec.ts:151](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-2-fixes.spec.ts#L151) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 108 | `NEST-WS-005` | [tests/integration/codex-review-3-fixes.spec.ts:162](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-3-fixes.spec.ts#L162) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 109 | `NEST-WS-005` | [tests/integration/codex-review-3-fixes.spec.ts:169](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-3-fixes.spec.ts#L169) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 110 | `NEST-WS-005` | [tests/integration/codex-review-fixes.spec.ts:276](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-fixes.spec.ts#L276) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 111 | `NEST-WS-005` | [tests/integration/review-fixes.spec.ts:190](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/review-fixes.spec.ts#L190) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 112 | `NEST-WS-006` | [tests/integration/audit-m26.spec.ts:139](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-m26.spec.ts#L139) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 113 | `NEST-WS-006` | [tests/integration/audit-ws-handshake.spec.ts:239](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L239) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 114 | `NEST-WS-006` | [tests/integration/audit-ws-handshake.spec.ts:257](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L257) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 115 | `NEST-WS-006` | [tests/integration/audit-ws-handshake.spec.ts:292](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L292) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 116 | `NEST-WS-006` | [tests/integration/audit-ws-handshake.spec.ts:300](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L300) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 117 | `NEST-WS-006` | [tests/integration/audit-ws-handshake.spec.ts:315](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-handshake.spec.ts#L315) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 118 | `NEST-WS-006` | [tests/integration/audit-ws-same-port.spec.ts:42](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-same-port.spec.ts#L42) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 119 | `NEST-WS-006` | [tests/integration/audit-ws-same-port.spec.ts:90](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/audit-ws-same-port.spec.ts#L90) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 120 | `NEST-WS-006` | [tests/integration/codex-review-2-fixes.spec.ts:73](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-2-fixes.spec.ts#L73) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 121 | `NEST-WS-006` | [tests/integration/codex-review-2-fixes.spec.ts:84](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-2-fixes.spec.ts#L84) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 122 | `NEST-WS-006` | [tests/integration/codex-review-2-fixes.spec.ts:153](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-2-fixes.spec.ts#L153) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 123 | `NEST-WS-006` | [tests/integration/codex-review-3-fixes.spec.ts:164](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-3-fixes.spec.ts#L164) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 124 | `NEST-WS-006` | [tests/integration/codex-review-fixes.spec.ts:278](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/codex-review-fixes.spec.ts#L278) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 125 | `NEST-WS-006` | [tests/integration/review-fixes.spec.ts:192](https://github.com/x51xxx/bun-nestjs-adapter/blob/029c1d9f40913cf758d10bd0692b2bb1e40f0bff/tests/integration/review-fixes.spec.ts#L192) | Unresolved argument of @nestjs/websockets#SubscribeMessage |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/websockets` | 12.5.1 | 0 | 51 | 91 | 4 |
| `@nestjs/testing` | 12.5.1 | 0 | 62 | 0 | 0 |
| `@nestjs/core` | 12.5.1 | 0 | 4 | 28 | 1 |
| `fastify` | 5.8.5 | 0 | 1 | 5 | 0 |
| `@nestjs/graphql` | 14.2.1 | 0 | 3 | 0 | 2 |
| `express` | 5.2.1 | 0 | 0 | 1 | 4 |
| `rxjs` | 7.8.2 | 1 | 1 | 0 | 0 |
| `@apollo/server` | 5.5.0 | 0 | 0 | 0 | 1 |
| `graphql` | 16.13.2 | 0 | 0 | 0 | 1 |
| `@nestjs/platform-fastify` | 12.5.1 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **122** | **125** | **13** |

<details>
<summary>Results by rule (28 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 3 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 1 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 0 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 0 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 1 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 0 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 1 | 1 | 0 |
| [`NEST-GQL-001`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/register-enum-type.factory.ts#L50-L66) | 0 | 1 | 0 | 0 |
| [`NEST-GQL-004`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115) | 0 | 2 | 0 | 0 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 0 | 2 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 2 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 25 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 62 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 16 | 14 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 7 | 32 | 4 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 12 | 31 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 16 | 14 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.0 (rules cover 6.x), `graphql` 16.13.2 (rules cover 17.x).
- **No matching code.** The rules for `@nestjs/platform-fastify` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@as-integrations/fastify`, `@biomejs/biome`, `@casl/ability`, `@changesets/cli`, `@commitlint/cli`, `@commitlint/config-conventional`, `@graphql-yoga/nestjs`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@swc/core`, `@trishchuk/nest-casl`, `@types/bun`, `@types/node`, `casl`, `class-transformer`, `class-validator`, `ejs`, `graphql-yoga`, `handlebars`, `husky`, `lint-staged`, `pug`, `reflect-metadata`, `tslib`, `tsup`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/x51xxx/bun-nestjs-adapter.git
cd bun-nestjs-adapter
git checkout 029c1d9f40913cf758d10bd0692b2bb1e40f0bff
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

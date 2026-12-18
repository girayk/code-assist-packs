# nest-websockets (`@nestjs/websockets` v12)

Primary verified release: `12.7.2`.

## Evidence

Store summaries, proof tables, counterexample notes, and pinned upstream permalinks for this pack line here. Do not copy full upstream documentation or source files verbatim. This directory is ignored by the runtime loader and excluded from the distribution archive.

- [nestjs-websockets.md](https://github.com/girayk/code-assist/blob/main/docs/research/nestjs-websockets.md)
- [nestjs-integrations-coverage.md](https://github.com/girayk/code-assist/blob/main/docs/research/framework-inventory/nestjs-integrations-coverage.md)

## Rules

| Rule | API | Check | Severity |
| --- | --- | --- | --- |
| `NEST-WS-002` | `@WebSocketGateway(port)` | Effective port is an integer | blocking |
| `NEST-WS-003` | `@SubscribeMessage(message)` | Event name is supplied | advisory |
| `NEST-WS-004` | `@WebSocketGateway({ port })` | Port is passed positionally, not as an option field | advisory |

Upstream proof and deferred engine gaps: [evidence.md](evidence.md).

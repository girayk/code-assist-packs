# nest-cqrs (`@nestjs/cqrs` v12)

Primary verified release: `12.1.3`.

## Evidence

Store summaries, proof tables, counterexample notes, and pinned upstream permalinks for this pack line here. Do not copy full upstream documentation or source files verbatim. This directory is ignored by the runtime loader and excluded from the distribution archive.

- [nestjs-ext-cqrs.md](https://github.com/girayk/code-assist/blob/main/docs/research/nestjs-ext-cqrs.md)
- [nestjs-integrations-coverage.md](https://github.com/girayk/code-assist/blob/main/docs/research/framework-inventory/nestjs-integrations-coverage.md)

## Rules

| Rule | API | Check | Severity |
| --- | --- | --- | --- |
| `NEST-CQRS-001` | `@CommandHandler` providers | Handler provides `execute` | advisory |
| `NEST-CQRS-002` | `@QueryHandler` providers | Handler provides `execute` | advisory |
| `NEST-CQRS-003` | `@CommandHandler(Command)` / `@QueryHandler(Query)` | Command type argument is a class | advisory |
| `NEST-CQRS-004` | `CommandBus.execute(command)` | Command argument is supplied | blocking |
| `NEST-CQRS-005` | `QueryBus.execute(query)` | Query argument is supplied | blocking |

Upstream proof and deferred engine gaps: [evidence.md](evidence.md).

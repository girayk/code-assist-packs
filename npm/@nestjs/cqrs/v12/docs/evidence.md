# nest-cqrs evidence

Pinned release: `@nestjs/cqrs` `12.1.3` (commit `8e64404`).

## Rules

| Rule | Decision | Upstream source | Counterexample |
| --- | --- | --- | --- |
| `NEST-CQRS-001` | Reproduced (advisory) | [command-bus.ts](https://github.com/nestjs/cqrs/blob/8e6440476991bd5bf3911b29e8e00f11e5dda812/src/command-bus.ts#L107-L142) | A `@CommandHandler` provider without `execute` fails at `bind`. The application runs without `CqrsModule`, in preview mode and before `init()`, so the rule is advisory. |
| `NEST-CQRS-002` | Reproduced (advisory) | [query-bus.ts](https://github.com/nestjs/cqrs/blob/8e6440476991bd5bf3911b29e8e00f11e5dda812/src/query-bus.ts#L106-L145) | A `@QueryHandler` provider without `execute` fails at `bind`. Advisory for the same reason. |
| `NEST-CQRS-003` | Reproduced (advisory) | [command-handler.decorator.ts](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | `@CommandHandler()` calls `Reflect.hasOwnMetadata` with `undefined`. |
| `NEST-CQRS-004` | Reproduced (blocking) | [command-bus.ts](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | `commandBus.execute()` calls `Object.getPrototypeOf(undefined)`. |
| `NEST-CQRS-005` | Reproduced (blocking) | [query-bus.ts](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | `queryBus.execute()` calls `Object.getPrototypeOf(undefined)`. |

## Deferred

- **Cross-decorator type relation.** A command instance passed to `CommandBus.execute` is only routable when its class carries the metadata that `@CommandHandler(Command)` defines ([command-bus.ts](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190)). The engine cannot relate the runtime type of an argument to a decorator on another class. Impact: medium. Smallest primitive: an argument-type to decorated-class link.

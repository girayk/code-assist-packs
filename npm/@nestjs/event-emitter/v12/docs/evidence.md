# nest-event-emitter evidence (`@nestjs/event-emitter` 12.0.3)

Upstream pinned at `nestjs/event-emitter@0da6eeabe239abfdf2724034b543857ad4027ff2`.

## Rules

| ID | API | kind | blocking/advisory | why |
|----|-----|------|-------------------|-----|
| NEST-EVENT-001 | `@OnEvent` | decoratorTarget | advisory | The decorator reads `descriptor.value` as its metadata target, so it only works on methods ([on-event.decorator.ts#L38-L51](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51)). |

## Deferred

- `EventEmitterModule.forRoot(options?)`: options are optional. Missing values fall back through `options?.global ?? true` and `options ?? {}` ([event-emitter.module.ts#L15-L35](https://github.com/nestjs/event-emitter/blob/0da6eeabe239abfdf2724034b543857ad4027ff2/lib/event-emitter.module.ts#L15-L35)). No guard or rejection exists, so present/plainObject would not reflect real behavior.
- `@OnEvent(event, options?)`: the event (string, symbol or array) and options are stored without validation ([on-event.decorator.ts#L34-L52](https://github.com/nestjs/event-emitter/blob/0da6eeabe239abfdf2724034b543857ad4027ff2/lib/decorators/on-event.decorator.ts#L34-L52)). The package has no runtime guard or upstream rejection test for a missing or empty event, so the TypeScript signature is the only constraint.
- `@OnAnyEvent`: not present in this release.
- `EventEmitter2.emit` / `emitAsync`: re-exported from the separate `eventemitter2` dependency ([eventemitter2.ts](https://github.com/nestjs/event-emitter/blob/0da6eeabe239abfdf2724034b543857ad4027ff2/lib/eventemitter2.ts)). Rules for that runtime belong to that package's release, not to this pack.
- `suppressErrors: false` rethrow paths in `event-subscribers.loader.ts` are listener runtime behavior, not argument contracts.

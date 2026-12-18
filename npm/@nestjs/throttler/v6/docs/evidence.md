# nest-throttler evidence (`@nestjs/throttler` 6.8.0)

Pinned upstream: nestjs/throttler at `df6ae5a3c4cf495480354d677cc5a50f4bb32abd`.

| ID | API | kind | blocking/advisory | why |
| --- | --- | --- | --- | --- |
| NEST-THROTTLE-001 | `@Throttle` / `ThrottlerModule.forRoot` effective guard values | numericOptions contract | blocking | Guard rejects non-numeric limit/ttl/blockDuration ([guard](https://github.com/nestjs/throttler/blob/df6ae5a3c4cf495480354d677cc5a50f4bb32abd/src/throttler.guard.ts#L328-L349), [test](https://github.com/nestjs/throttler/blob/df6ae5a3c4cf495480354d677cc5a50f4bb32abd/src/throttler.guard.spec.ts#L231-L247)). |
| NEST-THROTTLE-002 | `ThrottlerModule.forRootAsync()` | argumentContract `present` | advisory | Parameter has no default and `options.imports` is dereferenced immediately ([module](https://github.com/nestjs/throttler/blob/df6ae5a3c4cf495480354d677cc5a50f4bb32abd/src/throttler.module.ts#L31-L39)); a TypeError, not a dedicated guard, and no upstream test, so advisory. |

## Deferred

- `ThrottlerModule.forRoot(null)`: `null` crashes the storage provider (`options.storage`), but only `nonNullish` could express it and supplied-argument checks must use `present`; `forRoot()` with no argument is valid (default `[]`).
- `ThrottlerModule.forRoot({ ...no throttlers })`: guard `onModuleInit` calls `.sort` on `options.throttlers`, throwing when it is missing on the object form. Requires "array member unless the argument itself is an array", not expressible with the available test kinds.
- Empty throttler list (`forRoot([])`): only a logger warning in `onModuleInit`; no test kind expresses "non-empty array".
- `@Throttle(...)` argument: iterated with `for...in`, so missing/null values do not throw; no rule.
- `@SkipThrottle(...)`: default `{ default: true }` and `for...in` iteration; any value is accepted; no rule.
- `forRootAsync` with none of `useFactory`/`useClass`/`useExisting`: yields a provider with an undefined token, but the failure surfaces in Nest core, not throttler, and no upstream test pins it; `exclusiveTruthy`/`exactlyOneTruthy` would overclaim.

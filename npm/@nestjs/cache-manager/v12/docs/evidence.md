# nest-cache-manager evidence (`@nestjs/cache-manager` 12.0.5)

Pinned upstream: `nestjs/cache-manager` at `d9e6b8649444d89362a142cbe6f87eb6eb6e7600`.

| ID | API | kind | severity | why |
| --- | --- | --- | --- | --- |
| NEST-CACHE-001 | `CacheInterceptor` with `@Res()`/`@Response()` | nativeConflict contract | advisory | Official caching docs: response caching cannot work with a manually managed native response. A handler that sends the response and returns nothing still works, it is only not cached. |
| NEST-CACHE-002 | `CacheModule.registerAsync` | present (argument 0) | blocking | [cache.module.ts#L61-L73](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/cache.module.ts#L61-L73) has no default parameter and dereferences `options.isGlobal` / `options.extraProviders` immediately; a missing argument throws a TypeError, reproduced with the pinned release. |

## Deferred

- `CacheModule.register(null)`: the parameter defaults to `{}` (L44-L46), so a missing or `undefined` argument is valid; only an explicit `null` fails. `present`/`nonNullish` would flag valid omitted calls or need a null-only test that does not exist.
- `@CacheKey` / `@CacheTTL`: both are plain `SetMetadata` wrappers with no runtime validation of the key or TTL value.
- `max` option: an invalid value only logs a warning and falls back to the default (`lib/cache.providers.ts` `resolveMaxSize`); a non-negative-integer test kind is not available.
- `stores` option shape: any value is wrapped in Keyv without validation; no rejection to anchor a rule.
- `@Cacheable`: not exported by this package (only a type import from `cacheable`), so out of scope.

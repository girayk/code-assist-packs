# Release evidence for 0.17.0

The [npm release metadata](https://registry.npmjs.org/openapi-fetch/0.17.0) does not publish a `gitHead`, so the commit is resolved from the upstream tag `openapi-fetch@0.17.0`. The tag points to [`5709d33a5977c4908b9e331f01cd0f9e181b1c37`](https://github.com/openapi-ts/openapi-typescript/commit/5709d33a5977c4908b9e331f01cd0f9e181b1c37), and `packages/openapi-fetch/package.json` at that commit declares version `0.17.0`.

| Rule | Status | Evidence |
| --- | --- | --- |
| OPENAPI-FETCH-001 | Implementation | `wrapAsPathBasedClient()` passes its argument to `new Proxy()`, which rejects a missing target. [Source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L386-L388). |
| OPENAPI-FETCH-002 | Implementation | `createFinalURL()` reads `options.baseUrl` and the serializers from its second argument before building the URL. [Source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L639-L641). |
| OPENAPI-FETCH-003 | Implementation | `removeTrailingSlash()` calls `url.endsWith()`, so a missing value fails immediately. [Source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L684-L688). |

### Scope and examples

The selectors match the named exports of the package entry point. The checks only fire when an argument is provably absent; a value that cannot be resolved stays unresolved.

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| Path client | `wrapAsPathBasedClient()` | `wrapAsPathBasedClient(createClient())` | `wrapAsPathBasedClient(input() ? client : undefined)` |
| Final URL | `createFinalURL('/pets')` | `createFinalURL('/pets', options)` | `createFinalURL('/pets', input() ? options : undefined)` |
| Trailing slash | `removeTrailingSlash()` | `removeTrailingSlash('/api/')` | `removeTrailingSlash(input() ? baseUrl : undefined)` |

## Deferred

| Candidate | Why it is not a rule |
| --- | --- |
| `createClient()` options | The implementation spreads the argument into a fresh object, so omitted, `null` and even primitive values do not throw. A `plainObject` check would reject calls that work. |
| HTTP methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) | The methods are properties of the object returned by `createClient()`, which is not a class instance, so the instance selector cannot express them. A missing path is also stringified rather than rejected. |
| `use()` / `eject()` | Same returned-object limitation. `use()` does reject middleware without handlers, but the selector cannot reach the member. |
| `mergeHeaders()` | Every argument is optional and non-object values are skipped. |
| `serializePrimitiveParam()` | A nested object throws, but `null` is accepted, and the available `plainObject` check would report `null` as a violation. |
| Removed APIs | The changelog's breaking entries describe changed middleware and serializer behavior, not a removed exported symbol that a `prohibit` selector could match. |

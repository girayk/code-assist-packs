# SDK contracts for Elysia 1.4.33

Engine-independent inventory for the pinned release
(`e3e1697659c4cd8a0559bdea91acb8da0987834b`). Every row cites the upstream source at that commit;
line ranges were checked against the file length before citing. Nothing here depends on the
selector engine — it is the raw contract surface an agent or a rule author needs.

## Construction and registration throw sites

| API | Condition | Error / behaviour | Source |
| --- | --- | --- | --- |
| `Elysia(...)` | called as a function, without `new` | native `TypeError` (class constructor) before any framework code runs | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L196-L196 |
| `new Elysia(config)` | any config object, including unknown keys | no validation; config is merged over defaults (`aot`, `nativeStaticResponse`, `encodeSchema`, `normalize`, `experimental`, `seed`) | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L384-L410 |
| `new Elysia({ prefix })` | prefix without a leading `/` | `'/'` is prepended automatically | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L399-L403 |
| `app.env(model)` | live `process.env` fails the model | `Error` joining `ValidationError.summary` lines (`error.all`), thrown at call time | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L433-L439 |
| `app.macro('name')` | first argument is a string, second argument missing | `Error('Macro function is required')` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L5518-L5521 |
| `app.mount(handle)` (no path) | value is neither a function nor an Elysia instance | `Error('Invalid handler')` from the fallthrough IIFE; `null` throws a native `TypeError` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L5671-L5673 |
| `app.mount(path, handle)` | path is a string and handle is neither function nor Elysia | `Error('Invalid handler')` from the fallthrough IIFE | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L5698-L5700 |
| `app.as(type)` | any value | never throws; `'scoped'` (also the default without an argument) is handled specially, every other value promotes to `'global'` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L3792-L3801 |
| `app.as('scoped')` | scope promotion | promotes local hooks/schemas and moves `validator.local`/standalone local into scoped | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L3802-L3812 |
| `app.onResponse(...)` | any call | removed member: `onResponse` is absent from `src/`, so this is a `TypeError` at registration time | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L2865-L2868 |
| `replaceSchemaType(s, { rootOnly, excludeRoot })` | both truthy | `Error("Can't set both rootOnly and excludeRoot")` (throw at line 57) | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/replace-schema.ts#L52-L58 |
| `replaceSchemaType(s, { rootOnly, onlyFirst })` | both truthy | `Error("Can't set both rootOnly and onlyFirst")` (throw at line 60) | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/replace-schema.ts#L59-L61 |
| `replaceSchemaType(s, { rootOnly, untilObjectFound })` | both truthy | `Error("Can't set both rootOnly and untilObjectFound")` (throw at line 63) | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/replace-schema.ts#L62-L64 |
| `replaceSchemaType(s, [optA, optB])` | array of options | each entry is validated independently by the same exclusivity rules | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/replace-schema.ts#L37-L50 |

## Cookie and SSE throw sites

| API | Condition | Error / behaviour | Source |
| --- | --- | --- | --- |
| `signCookie(value, secret)` | `secret` is `null` or `undefined` | `TypeError('Secret key must be provided')` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L704-L710 |
| `signCookie(value, secret)` | value is an object or non-string | coerced (`JSON.stringify` / string concatenation) before signing, no throw | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L705-L706 |
| `unsignCookie(input, secret)` | `input` is not a string | `TypeError('Signed cookie string must be provided.')` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L738-L740 |
| `unsignCookie(input, secret)` | no `.` in input, `secret === null` | returns the input unchanged; with a non-null secret returns `false` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L742-L747 |
| `unsignCookie(input, secret)` | signature segment is not 43 base64 chars or not canonical | returns `false` (does not throw) | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L751-L755 |
| `unsignCookie(input, null)` | input carries a well-formed signature and secret is `null` | `TypeError('Secret key must be provided')` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L756-L756 |
| route compilation with `cookie.sign` | `cookie.secrets === ''` | `Error("cookie secret can't be an empty string at (METHOD) path")` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L656 |
| route compilation with `cookie.sign` | `cookie.secrets` missing/undefined | `Error('cookie secret must be defined (METHOD) path')` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L658-L664 |
| cookie jar parse of a signed cookie | signing enabled but no secrets reached the jar | `Error('No secret is provided to cookie plugin')` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/cookies.ts#L403-L405 |
| cookie jar parse of a signed cookie | value is not a string or signature mismatches (all rotating secrets tried) | `InvalidCookieSignature(name)` for every branch | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/cookies.ts#L407-L431 |
| `sse({ id })` | stringified `id` matches `[\r\n]` | `TypeError('SSE id must not contain newlines')` at serialisation | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L1258-L1261 |
| `sse({ event })` | `event` matches `[\r\n]` | `TypeError('SSE event must not contain newlines')` at serialisation | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L1265-L1267 |
| `sse({ retry })` | not a safe integer, or negative | `TypeError('SSE retry must be a non-negative safe integer')` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L1271-L1278 |
| `sse({ data })` | any value | `data` is stringified (JSON for non-strings) and split on newlines into repeated `data:` lines | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L1280-L1288 |

## Error classes, codes and response mapping

| Class / helper | `code` | `status` | Source |
| --- | --- | --- | --- |
| `InternalServerError` | `INTERNAL_SERVER_ERROR` | 500 | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/error.ts#L120-L127 |
| `NotFoundError` | `NOT_FOUND` | 404 | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/error.ts#L129-L136 |
| `ParseError` | `PARSE` | 400 | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/error.ts#L138-L147 |
| `InvalidCookieSignature` | `INVALID_COOKIE_SIGNATURE` | 400 | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/error.ts#L149-L162 |
| `InvalidFileType` | `INVALID_FILE_TYPE` | 422 | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/error.ts#L644-L656 |
| `ValidationError` | `VALIDATION` | 422 | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/error.ts#L694-L696 |
| `status(code, value)` / `ElysiaCustomStatusResponse` | numeric status | carried by the marker; `undefined` body for empty status codes | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/error.ts#L79-L118 |
| onError `code` fallback | `error.code ?? error[ERROR_CODE] ?? 'UNKNOWN'` | — | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L2068-L2069 |
| unmatched route | `NotFoundError` thrown when no handler matches | 404 | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/dynamic-handle.ts#L145-L145 |
| generated body parse failure | `ParseError` wrapped around the parser exception | 400 | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L1239-L1239 |
| generated validation failure | `ValidationError(type, validator, value, allowUnsafeValidationDetails)` with `c.set.status = 422` | 422 | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L265-L265 |
| `ValidationError.detail(message, allowUnsafe)` | renders field detail from the stored error | — | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/error.ts#L993-L996 |
| `ValidationError.all` | array of `ValueErrorWithSummary` | — | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/error.ts#L897-L897 |
| production redaction switch | `isProduction && !allowUnsafeValidationDetails` collapses the message to `{ type: 'validation', on, found }` | — | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/error.ts#L767-L772 |
| production detection | `(env?.NODE_ENV ?? env?.ENV) === 'production'` | — | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/error.ts#L24-L24 |
| validation error bounds | `MAX_ERRORS` 64, depth 16, nodes 8192, entries 4096, container entries 512, string 4096, output 65536 | — | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/error.ts#L244-L251 |
| Standard Schema async validator | `Error('Async validation is not supported in non-dynamic schema')` when `validate()` returns a Promise | — | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/schema.ts#L927-L930 |
| Standard Schema async validator (dynamic schema factory) | same message at the second construction site | — | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/schema.ts#L1032-L1035 |

## Lifecycle hook order invariants

Order per request in 1.4.33: `onRequest` → `onParse` → `onTransform`/`derive` → schema validation
→ `onBeforeHandle`/`resolve` → handler → `onAfterHandle` → response validation → `mapResponse` →
response sent → `onAfterResponse`. The rows below point at the registration methods and at the code
generator sites that emit each phase in that order.

| Phase | Invariant | Source |
| --- | --- | --- |
| `onRequest` | first intercept; registered without a route, so it is global and not order-bound to routes | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L1230-L1230 |
| `onRequest` dispatch | general handler wraps the whole request in the onRequest chain | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L2301-L2301 |
| `onParse` | body parser hook; first generated stage inside `composeHandler` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L1355-L1355 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L956-L956 |
| `onTransform` | transform queue runs before validation | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L1529-L1529 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L1245-L1245 |
| `derive` | stored in the same queue as `onTransform` (runs before validation, so no value is validated and `body` is typed `unknown`) | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L7643-L7643 |
| validation | schema checks for headers/params/query/cookie/body are emitted between transform and beforeHandle | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L1664-L1669 |
| `onBeforeHandle` | runs after validation, before the handler; a returned value skips the handler | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L2273-L2273 |
| `resolve` | stored in the same queue as `onBeforeHandle`; identified by `subType === 'resolve'` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L1727-L1727 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L1682-L1685 |
| handler → `onAfterHandle` | afterHandle is emitted immediately after the handler call and before response validation | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L2638-L2638 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L1859-L1861 |
| response validation | emitted after afterHandle and before mapResponse | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L1903-L1903 |
| `mapResponse` | after afterHandle; a returned value skips the later mapResponse hooks | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L2667-L2667 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L1907-L1909 |
| `onError` | composed last inside the handler wrapper; receives `c.error` and the computed `c.code` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L3504-L3504 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L2055-L2060 |
| `onAfterResponse` | scheduled with `setImmediate` after the response, iterating `afterResponse[i](c)`; an error in it does not reach `onError` and is an uncaught exception | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L2865-L2870 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L2404-L2419 |
| generic `on(type, handler)` | switch-based registration used by the `on*` sugar methods | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L3581-L3585 |
| hook ordering vs registration | interceptor hooks only attach to routes registered after them on the instance (documented exception: `onRequest`) | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L818-L820 |

## Scoping and encapsulation rules

| Rule | Behaviour | Source |
| --- | --- | --- |
| default scope | `hook.as ?? 'local'`: omitted scope is local | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L4538-L4538 |
| plugin merge filter | only hooks whose `scope` is `'global'` or `'scoped'` are copied out of a plugin; `local` hooks stay inside | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L575-L601 |
| filtered event keys | `filterGlobalHook` applies the filter to parse, transform, beforeHandle, afterHandle, mapResponse, afterResponse, error and trace | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L603-L618 |
| scope promotion | `promoteEvent(events, as = 'scoped')`: `'scoped'` lifts `local` → `scoped`; any other value sets every event scope to `global` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L1099-L1114 |
| instance `as()` | promotes parse, transform, beforeHandle, afterHandle, mapResponse, afterResponse, trace and error queues | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L3792-L3801 |
| `guard(hook, run?)` | accepts schema + hooks and `as`; when called without a callback the hook applies to the instance itself | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L4509-L4538 |
| `guard({ schema: 'standalone' })` | switches the guard to the standalone validator list instead of the override validator | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L4540-L4545 |
| `group(prefix, schemaOrRun, run?)` | creates a child instance carrying the parent singleton/definitions with `prefix: ''`, then applies prefix and optional guard | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L3988-L4000 |
| lifecycle merge | `mergeLifeCycle` merges hook stores by checksum when a plugin contributes global/scoped events | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L490-L490 |

## Plugin deduplication (checksum / name / seed)

| Rule | Behaviour | Source |
| --- | --- | --- |
| `name` / `seed` config | `name?: string` and `seed?: unknown` on `ElysiaConfig`; `seed` is documented for deduplication checksums | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L101-L107 |
| checksum function | 32-bit string hash (`h = Math.imul(h ^ charCode, 9 ** 9)` then `h ^ (h >>> 9)`) | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L454-L460 |
| seed hashing in `.use()` | `seed !== undefined ? checksum(name + JSON.stringify(seed)) : 0` — `config.seed` is `''` when not set, so an unseeded plugin hashes to `checksum(name + '""')`, never to `0` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L5292-L5293 |
| duplicate skip | if `dependencies[name]` already has the same checksum, `.use()` returns `this` before the hooks are merged; routes, decorators and state of the plugin were already added | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L5295-L5300 |
| dependency record | the applied plugin is recorded with `{ name, seed, checksum, dependencies }` (plus telemetry fields when `analytic` is on) | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L5302-L5333 |
| hook array dedup | `mergeObjectArray` appends only items whose `checksum` is not already present | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L179-L205 |
| hook merge | `mergeHook(a, b)` merges an instance lifecycle store with a route's local hook into the route's hook store (called at route registration with `this.event`) | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L285-L289 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L818-L820 |
| checksum injection | `injectChecksum` stamps `checksum` onto each hook container (cloning the array form) and demotes `scope: 'scoped'` back to `'local'` when a hook crosses a plugin boundary | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L462-L488 |
| higher-order function checksum | `wrap(fn)` hashes `{ name, seed, content: fn.toString() }` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L450-L462 |
| higher-order dedup | duplicate HOF checksums are spliced out of `higherOrderFunctions` on merge | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L5236-L5247 |
| macro dedup seed | `checksum(key + JSON.stringify(macroHook.seed ?? value))`; identical seeds skip re-application within one hook object; the same macro on a guard and on its route runs twice | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L5558-L5559 |
| macro recursion cap | `if (iteration >= 16) return` bounds macro-extension loops | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L5541-L5541 |
| macro object-form disable | object-form macro entries are skipped when the value is `false` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L5552-L5556 |

## Removed and deprecated 1.x APIs

| API | Status in 1.4.33 | Evidence |
| --- | --- | --- |
| `app.onResponse(...)` | removed in 1.1, renamed to `onAfterResponse`; calling it is a `TypeError` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L1121-L1121 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L2865-L2868 |
| `as('plugin')` | removed in 1.2 in favour of `as('scoped')`; any other value than `'scoped'` or a missing argument silently promotes to global | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L678-L678 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L1099-L1114 |
| macro v1 | removed in 1.4.0 ("non type soundness"); only the `macro(object)` / `macro('name', object)` API remains, and a string name without a macro throws | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L402-L402 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L5518-L5521 |
| `error()` context helper | removed in 1.4.0 in favour of `status`; `Context` exposes `status` and no `error` property | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L403-L403 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/context.ts#L223-L225 |
| `status(code, value)` | the replacement for the removed helper; returns `ElysiaCustomStatusResponse` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/error.ts#L110-L118 |
| `response` in `mapResponse` / `afterResponse` | deprecated in 1.4.0; use `responseValue` (the old name still destructures) | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L404-L404 |
| reference array model (`'user[]'`) | removed in 1.4.0; use `t.Array(t.Ref('user'))` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L405-L405 |
| Eden Treaty root `index` | removed in 1.2 | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L679-L679 |
| `websocket` on `ElysiaAdapter` | removed in 1.2 | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L680-L680 |
| `inference.request` | removed in 1.2 | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L681-L681 |
| `handler.standardHostname` | deprecated in 1.4.33 and has no effect; the path is always read after the URL scheme | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L24-L25 |

## Instance option constraints (`ElysiaConfig`)

| Option | Type / range | Default / behaviour | Source |
| --- | --- | --- | --- |
| `adapter` | `ElysiaAdapter` | `BunAdapter` when `Bun` is defined, otherwise the Web Standard adapter | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L91-L91 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L413-L415 |
| `prefix` | `Prefix extends string` | `undefined`; a missing leading `/` is added | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L97-L97 |
| `name` | `string` | deduplication/debug identifier | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L101-L101 |
| `seed` | `unknown` | `''` when undefined; hashed only when `seed !== undefined` for dedup | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L107-L107 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L409-L409 |
| `serve` | `Partial<Serve>` (Bun serve options) | passed through to the Bun server (`hostname`, `port`, `idleTimeout`, `maxRequestBodySize`, `tls`, `reusePort`, ...) | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L113-L113 |
| `detail` | `DocumentDecoration` | OpenAPI metadata for the instance's routes | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L119-L119 |
| `tags` | `DocumentDecoration['tags']` | copied into `detail.tags` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L127-L127 |
| `precompile` | `boolean \| { compose?: boolean; schema?: boolean }` | documented `@default false`; only affects the root instance that calls `listen` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L141-L161 |
| `aot` | `boolean` | runtime default is `env.ELYSIA_AOT !== 'false'` (on unless the env var is exactly `'false'`) | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L162-L162 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L394-L394 |
| `strictPath` | `boolean` | `@default false`; `false` tolerates trailing `/` variants, `true` follows RFC 3986 | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L168-L168 |
| `websocket` | `Omit<WebSocketHandler, 'open' \| 'close' \| 'message' \| 'drain'>` | overrides Bun websocket options | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L174-L174 |
| `cookie` | `CookieOptions & { sign?: true \| string \| string[] }` | `path` defaults to `'/'`; `sign` without secrets throws when a route that uses cookies is compiled; with `aot: false` the cookie is sent unsigned | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L178-L183 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L404-L407 |
| `analytic` | `boolean` | records richer dependency telemetry (including stacks) when enabled | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L187-L187 |
| `encodeSchema` | `boolean` | default `true`: run `t.Transform` `Encode` before sending responses | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L195-L195 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L396-L396 |
| `experimental` | `{}` | default `{}` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L199-L199 |
| `normalize` | `boolean \| 'exactMirror' \| 'typebox'` | default `true` (exact-mirror); `false` makes unknown fields an error; has no effect with Standard Schema | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L217-L217 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L397-L397 |
| `handler` | `ComposerGeneralHandlerOptions` | composer tuning | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L218-L218 |
| `nativeStaticResponse` | `boolean` | default `true`: use runtime-native static responses | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L225-L225 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L395-L395 |
| `systemRouter` | `boolean` | documented `@default true`; use the runtime/framework router when available | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L232-L232 |
| `sanitize` | `ExactMirrorInstruction['sanitize']` | string transform applied to every `t.String()` during validation; main instance only | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L243-L243 |
| `sucrose` | `Sucrose.Settings` | static code analysis tuning for generated handlers | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L247-L247 |
| `allowUnsafeValidationDetails` | `boolean` | documented `@default false`; re-enables validation detail in production errors | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L257-L257 |
| route `parse` | `MaybeArray<BodyHandler \| ContentType \| Parser>` | explicit body-parser selection per route | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L1756-L1756 |
| `ContentType` union | `'none'`, `'text'`, `'json'`, `'formdata'`, `'urlencoded'`, `'arrayBuffer'`, `'text/plain'`, `'application/json'`, `'multipart/form-data'`, `'application/x-www-form-urlencoded'`, `'application/octet-stream'` | values accepted by `parse` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/types.ts#L657-L669 |

## Runtime and packaging notes

| Item | Value | Source |
| --- | --- | --- |
| published `engines` | none — `package.json` has no `engines` field, only `dependencies` and `peerDependencies` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/package.json#L191-L225 |
| runtime dependencies | `cookie ^1.1.1`, `exact-mirror ^0.2.9`, `fast-decode-uri-component ^1.0.1`, `memoirist ^0.4.0` | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/package.json#L191-L196 |
| peer dependencies | `@types/bun >= 1.2.0` (optional), `@sinclair/typebox >= 0.34.0 < 1`, `exact-mirror >= 0.2.9 < 1`, `file-type >= 20.0.0`, `openapi-types >= 12.0.0`, `typescript >= 5.0.0` (optional) | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/package.json#L218-L225 |
| `replaceSchemaType` export | exported from the package root (`export { replaceSchemaTypeFromManyOptions as replaceSchemaType }`) | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L8284-L8284 |
| 1.4.33 release content | security-hardening patch: GHSA advisories for generated code, signed-cookie configuration, path handling and streamed responses; `mapResponse` now also runs in dynamic mode | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L1-L25 |

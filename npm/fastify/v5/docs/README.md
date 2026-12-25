# fastify

Static-analysis pack for [fastify](https://registry.npmjs.org/fastify/5.12.10).

- **Pinned version:** `5.12.10` (npm `fastify@5.12.10`)
- **Pinned commit:** `b6effe0d948fc048c6e24fb98e9c3be5655e73e8` ([upstream commit](https://github.com/fastify/fastify/commit/b6effe0d948fc048c6e24fb98e9c3be5655e73e8), the `gitHead` of the npm release)
- **Runtime requirement:** Node.js 20+ per the v5 migration guide (Fastify 5 dropped Node 18); the published `package.json` declares no `engines` field, so this pack intentionally ships **no** Node engines rule
- **Machine-readable rules:** [pack.json](../pack.json)
- **Release evidence:** [evidence.md](evidence.md) · **API contracts inventory:** [sdk-contracts.md](sdk-contracts.md)

## What this pack verifies

The pack contains 21 selectors carrying 23 rules (`FASTIFY-001` … `FASTIFY-023`) that flag call shapes Fastify 5.12.x
rejects or no longer supports, plus the best-practice guidance below. Every selector is derived
from the pinned source or the versioned documentation; nothing is inferred from older majors.

### Rule summary

| Rule | Contract | Kind |
| --- | --- | --- |
| FASTIFY-001 | `LogController` is a class and must be constructed with `new` | blocking |
| FASTIFY-002 | `getDefaultRoute()` / `setDefaultRoute()` were removed in v5 | advisory |
| FASTIFY-003 | `setErrorHandler(fn)` requires a function | blocking |
| FASTIFY-004 | `route({ …, handler })` requires a handler function | blocking |
| FASTIFY-005 | `addHook()` accepts only the 16 supported hook names | blocking |
| FASTIFY-006 | `addHook(name, fn)` rejects a `null`/`undefined` handler | blocking |
| FASTIFY-007 | `setSchemaErrorFormatter(fn)` requires a synchronous function | blocking |
| FASTIFY-008 | `addContentTypeParser(…, { parseAs })` accepts only `'string'` or `'buffer'` | blocking |
| FASTIFY-009 | A route-level `errorHandler`, when present, must be a function | blocking |
| FASTIFY-010 | `decorate(name, value, deps)` accepts only an array of dependencies | blocking |
| FASTIFY-011 | `fastify(options)` rejects a truthy non-object options argument | blocking |
| FASTIFY-012 | `reply.getResponseTime()` was removed; read `reply.elapsedTime` | advisory |
| FASTIFY-013 | Route options `handlerTimeout` must be an integer in `1..2147483647` | blocking |
| FASTIFY-014 | Shorthand route options `handlerTimeout` must be an integer in `1..2147483647` | blocking |
| FASTIFY-015 | Route options `bodyLimit` must be a positive integer | blocking |
| FASTIFY-016 | Shorthand route options `bodyLimit` must be a positive integer | blocking |
| FASTIFY-017 | `addContentTypeParser(contentType)` — an empty or whitespace-only string throws `FST_ERR_CTP_EMPTY_TYPE` after trimming; a string without a slash, except `'*'`, and any other value except a RegExp or an array throw `FST_ERR_CTP_INVALID_TYPE` | blocking |
| FASTIFY-018 | Two-argument `addContentTypeParser(contentType, handler)` requires a function handler, else `FST_ERR_CTP_INVALID_HANDLER` (a `TypeError` for a string, a number or `true`) | blocking |
| FASTIFY-019 | Three-argument `addContentTypeParser(contentType, options, handler)` expects a function third argument, else `FST_ERR_CTP_INVALID_HANDLER`; when the handler is the second argument, the options in third place are ignored | advisory |
| FASTIFY-020 | `fastify.route({ method })` requires a string or an array of strings; a missing or other value throws `FST_ERR_ROUTE_METHOD_INVALID`, an empty string `FST_ERR_ROUTE_METHOD_NOT_SUPPORTED` | blocking |
| FASTIFY-021 | `fastify.get(path, { schema: { body } }, handler)` throws `FST_ERR_ROUTE_BODY_VALIDATION_SCHEMA_NOT_SUPPORTED`, unless `addHttpMethod()` allows a body for `GET` and the automatic `HEAD` route is switched off or changed in the same way | advisory |
| FASTIFY-022 | `fastify.head(path, { schema: { body } }, handler)` throws `FST_ERR_ROUTE_BODY_VALIDATION_SCHEMA_NOT_SUPPORTED`, unless `addHttpMethod()` allows a body for `HEAD` | advisory |
| FASTIFY-023 | The top-level route option `version` was removed in v5 and is no longer read; use `constraints.version` | advisory |

### New rules in this revision (FASTIFY-017 … FASTIFY-023)

- **FASTIFY-017 / FASTIFY-018 / FASTIFY-019** complete the `addContentTypeParser()` argument
  surface. `addContentTypeParser` normalises a string content type with
  `trim().toLowerCase()` and throws `FST_ERR_CTP_EMPTY_TYPE` for an empty result, then requires
  the parser function (argument 1 in the two-argument form, argument 2 in the three-argument
  form) and throws `FST_ERR_CTP_INVALID_HANDLER` otherwise. A string without a slash throws
  `FST_ERR_CTP_INVALID_TYPE`. FASTIFY-008 covers `parseAs`. FASTIFY-019 is advisory because
  `addContentTypeParser('text/csv', handler, { parseAs: 'string' })` registers the handler and
  ignores the options without an error.
- **FASTIFY-020** covers `route()`: `method` must be a non-empty string or an
  array (an unsupported-but-string verb is a different error, `FST_ERR_ROUTE_METHOD_NOT_SUPPORTED`,
  and the verb set is extensible via `addHttpMethod`, so only the type is gated). A missing
  `method` throws too and is reported.
- **FASTIFY-021 / FASTIFY-022** (advisory) cover the body-schema contract for bodyless methods. Declaring
  `schema.body` on a `GET` or `HEAD` route throws
  `FST_ERR_ROUTE_BODY_VALIDATION_SCHEMA_NOT_SUPPORTED` at registration. The exception is
  `addHttpMethod('GET', { hasBody: true, overrideExisting: true })`. Alone it still
  throws for the automatic `HEAD` route: switch that route off (`exposeHeadRoutes: false` on the
  server or `exposeHeadRoute: false` on the route) or change `HEAD` in the same way.
- **FASTIFY-023** flags the removed top-level route option `version` (v4 `FSTDEP008`). Fastify 5
  reads versioning exclusively from `constraints.version`; the option is not validated, so it
  is ignored and the route answers every request — hence advisory.

See [evidence.md](evidence.md) for the per-rule evidence table, the deferred engine gaps and the
deliberate zero-false-positive omissions.

## Best practices

Every rule above is a hard contract; the `bestPractices` array in `pack.json` carries 40 curated
guidance entries across 8 topics. Topic guides render per topic as `fastify/<topic>.md`, and the
`core` entries render inline in the release guide.

- `core` — instance construction, response schemas, boot ordering, handler style, route option
  contracts, `inject()` testing.
- `plugins-and-encapsulation` — `fastify-plugin`, plugin completion, metadata, `register()`
  options and prefixes, decorator hygiene.
- `lifecycle-and-hooks` — lifecycle phases, hook scope and ordering, async/callback arity,
  shutdown hooks, request-scoped state.
- `validation-and-serialization` — full JSON Schema, shared `$id` schemas, error formatting,
  validator/serializer compilers, content-type parsers.
- `error-handling` — `setErrorHandler`, error contracts, 404 and `frameworkErrors`,
  `handlerTimeout`, single-reply discipline.
- `logging-and-observability` — logger construction (`logger` vs `loggerInstance`), redaction,
  request ids, `diagnostics_channel` instrumentation.
- `security-and-cors` — prototype poisoning, anchored content-type patterns, `trustProxy`,
  body/timeouts, sanitised error surface.
- `v5-migration` — removed APIs, single-control-flow plugins, type providers, deprecation
  codes, silent behaviour changes (HEAD ordering, query separators, parameters prototype).

## Primary documentation used

- [Server reference](https://fastify.dev/docs/v5.12.x/Reference/Server) ·
  [Routes](https://fastify.dev/docs/v5.12.x/Reference/Routes) ·
  [Hooks](https://fastify.dev/docs/v5.12.x/Reference/Hooks) ·
  [Lifecycle](https://fastify.dev/docs/v5.12.x/Reference/Lifecycle) ·
  [Encapsulation](https://fastify.dev/docs/v5.12.x/Reference/Encapsulation) ·
  [Validation and Serialization](https://fastify.dev/docs/v5.12.x/Reference/Validation-and-Serialization)
- [ContentTypeParser](https://fastify.dev/docs/v5.12.x/Reference/ContentTypeParser) ·
  [Logging](https://fastify.dev/docs/v5.12.x/Reference/Logging) ·
  [Warnings](https://fastify.dev/docs/v5.12.x/Reference/Warnings) ·
  [Decorators](https://fastify.dev/docs/v5.12.x/Reference/Decorators) ·
  [Reply](https://fastify.dev/docs/v5.12.x/Reference/Reply)
- [V5 Migration Guide](https://fastify.dev/docs/v5.12.x/Guides/Migration-Guide-V5) ·
  [Plugins Guide](https://fastify.dev/docs/v5.12.x/Guides/Plugins-Guide) ·
  [Prototype Poisoning](https://fastify.dev/docs/v5.12.x/Guides/Prototype-Poisoning) ·
  [Testing](https://fastify.dev/docs/v5.12.x/Guides/Testing)

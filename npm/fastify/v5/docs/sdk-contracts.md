# Fastify 5.12.10 — SDK contract inventory

Engine-independent inventory of the runtime contracts in `fastify@5.12.10` at commit
`b6effe0d948fc048c6e24fb98e9c3be5655e73e8`. Every row cites the pinned source (or the pinned
migration guide) with a line range; the ranges were read from the checked-out tree at that commit.
Three shapes are covered: **throw sites** (argument contracts and error codes), **ordering
invariants** (lifecycle, hooks, shutdown) and **removed / deprecated surface** plus **option
constraints and overloads**.

Error codes are created in [lib/errors.js](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/errors.js#L1-L549)
and warnings in [lib/warnings.js](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/warnings.js#L1-L102).

## 1. Factory and instance throw sites (`fastify.js`)

| API | Condition | Error / behaviour | Source |
| --- | --- | --- | --- |
| `fastify(options)` | argument is truthy and not an object | `FST_ERR_OPTIONS_NOT_OBJ` | [fastify.js#L907-L914](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L907-L914) |
| `fastify(options)` | options fail the compiled config schema (wrong type after coercion, `handlerTimeout > 2147483647`) | `FST_ERR_INIT_OPTS_INVALID` carrying `error.errors` | [initial-config-validation.js#L7-L17](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/initial-config-validation.js#L7-L17) |
| `fastify(options)` | any top-level key that is not in the schema (`additionalProperties: false`) | dropped without an error, because the validator removes additional properties | [config-validator.js#L6](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/config-validator.js#L6) |
| `fastify({ querystringParser })` | truthy, non-function | `FST_ERR_QSP_NOT_FN` | [fastify.js#L916-L924](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L916-L924) |
| `fastify({ routerOptions: { querystringParser } })` | truthy, non-function | `FST_ERR_QSP_NOT_FN` | [fastify.js#L916-L924](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L916-L924) |
| `fastify({ schemaController: { bucket } })` | truthy, non-function | `FST_ERR_SCHEMA_CONTROLLER_BUCKET_OPT_NOT_FN` | [fastify.js#L926-L928](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L926-L928) |
| `fastify({ bodyLimit })` | not a positive integer; there is no coercion, so `'1000'` fails too | `FST_ERR_ROUTE_BODY_LIMIT_OPTION_NOT_INT` (shared validator) | [fastify.js#L930](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L930) |
| `fastify({ ajv: { customOptions } })` | value is not a plain object | `FST_ERR_AJV_CUSTOM_OPTIONS_OPT_NOT_OBJ` | [fastify.js#L942-L949](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L942-L949) |
| `fastify({ ajv: { plugins } })` | value is not an array | `FST_ERR_AJV_CUSTOM_OPTIONS_OPT_NOT_ARR` | [fastify.js#L950-L952](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L950-L952) |
| `fastify({ logger, loggerInstance })` | both provided | `FST_ERR_LOG_LOGGER_AND_LOGGER_INSTANCE_PROVIDED` | [logger-factory.js#L82-L85](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/logger-factory.js#L82-L85) |
| `fastify({ logger })` | a logger instance (all pino methods present) is passed as `logger` (v4 style) | `FST_ERR_LOG_INVALID_LOGGER_CONFIG` | [logger-factory.js#L105-L108](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/logger-factory.js#L105-L108) |
| `fastify({ loggerInstance })` | partially shaped logger (some pino methods missing) | `FST_ERR_LOG_INVALID_LOGGER` | [logger-factory.js#L67-L79](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/logger-factory.js#L67-L79) |
| `fastify({ loggerInstance })` | no logger method at all, `strict` path | `FST_ERR_LOG_INVALID_LOGGER_INSTANCE` | [logger-factory.js#L110-L112](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/logger-factory.js#L110-L112) |
| `fastify({ logController })` | value is not a `LogController` instance | `FST_ERR_LOG_INVALID_LOG_CONTROLLER` | [logger-factory.js#L132-L143](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/logger-factory.js#L132-L143) |
| `fastify({ logger: { stream, file } })` | both destinations set | `FST_ERR_LOG_INVALID_DESTINATION` | [logger-pino.js#L15-L18](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/logger-pino.js#L15-L18) |
| `fastify({ forceCloseConnections: 'idle' })` | HTTP server has no `closeIdleConnections` | `FST_ERR_FORCE_CLOSE_CONNECTIONS_IDLE_NOT_AVAILABLE` | [server.js#L127-L137](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/server.js#L127-L137) |
| `fastify({ requestIdLogLabel })` | option present | `FSTDEP024` deprecation warning | [fastify.js#L932-L936](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L932-L936) |
| `fastify({ disableRequestLogging })` | option present | `FSTDEP023` deprecation warning | [fastify.js#L937-L940](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L937-L940) |
| `app.addHook(name, fn)` | `fn` is `null` or `undefined` | `FST_ERR_HOOK_INVALID_HANDLER` | [fastify.js#L616-L621](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L616-L621) |
| `app.addHook(name, fn)` | async function with the wrong declared arity for the hook (`onSend`/`preSerialization`/`onError`/`preParsing` 4 args; `onReady`/`onListen` non-zero; `onRequestAbort` ≠ 1; others 3) | `FST_ERR_HOOK_INVALID_ASYNC_HANDLER` | [fastify.js#L623-L639](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L623-L639) |
| `app.addHook('onClose', obj)` | non-function without `Symbol.asyncDispose` or `Symbol.dispose` | `FST_ERR_HOOK_INVALID_HANDLER`; otherwise wrapped as a hook | [fastify.js#L641-L649](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L641-L649) |
| `app.addHook(name, fn)` | called after the instance started | `FST_ERR_INSTANCE_ALREADY_LISTENING` via `throwIfAlreadyStarted` | [fastify.js#L507-L509](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L507-L509) |
| `app.setErrorHandler(fn)` | `fn` is not a function | `FST_ERR_ERROR_HANDLER_NOT_FN` | [fastify.js#L816-L822](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L816-L822) |
| `app.setErrorHandler(fn)` | second call in the same scope with `allowErrorHandlerOverride` false / true | `FST_ERR_ERROR_HANDLER_ALREADY_SET` / `FSTWRN004` warning | [fastify.js#L824-L828](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L824-L828) |
| `app.addHttpMethod(method)` | not a string, or not in Node's `http.METHODS` | `FST_ERR_ROUTE_METHOD_INVALID` | [fastify.js#L876-L879](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L876-L879) |
| `app.addHttpMethod(method)` | method already supported and `{ overrideExisting: true }` omitted | `FSTDEP025` deprecation warning (the call still succeeds) | [fastify.js#L881-L886](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L881-L886) |
| `app.setSchemaErrorFormatter(fn)` | non-function, or an `AsyncFunction` | `FST_ERR_SCHEMA_ERROR_FORMATTER_NOT_FN` | [fastify.js#L1053-L1059](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L1053-L1059) |
| `app.inject()` | instance started and closing | rejection / callback error `FST_ERR_REOPENED_CLOSE_SERVER` | [fastify.js#L521-L530](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L521-L530) |
| module exports | `LogController`, `errorCodes`, `fastify`, `default` | `LogController` is an ES class: calling it without `new` throws a native `TypeError` | [fastify.js#L1072-L1076](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L1072-L1076) |

## 2. Route registration throw sites (`lib/route.js`)

| API | Condition | Error / behaviour | Source |
| --- | --- | --- | --- |
| `route()` / shorthand | `url` is not a string | `FST_ERR_INVALID_URL` | [route.js#L152-L155](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L152-L155) |
| `fastify.get(path, options, handler)` | `options` is not a plain object while a handler argument is present | `FST_ERR_ROUTE_OPTIONS_NOT_OBJ` | [route.js#L160-L162](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L160-L162) |
| `fastify.get(path, options, handler)` | `options.handler` is already a function | `FST_ERR_ROUTE_DUPLICATED_HANDLER` | [route.js#L163-L165](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L163-L165) |
| `fastify.get(path, options, handler)` | `options.handler` is present but not a function | `FST_ERR_ROUTE_HANDLER_NOT_FN` | [route.js#L166-L168](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L166-L168) |
| `route(options)` | no `handler` in the options object | `FST_ERR_ROUTE_MISSING_HANDLER` | [route.js#L224-L226](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L224-L226) |
| `route(options)` | `errorHandler` defined and not a function | `FST_ERR_ROUTE_HANDLER_NOT_FN` | [route.js#L228-L230](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L228-L230) |
| `route(options)` | `bodyLimit` defined, not a positive integer | `FST_ERR_ROUTE_BODY_LIMIT_OPTION_NOT_INT` | [route.js#L686-L691](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) |
| `route(options)` | `handlerTimeout` defined, not an integer in `1..2147483647` | `FST_ERR_ROUTE_HANDLER_TIMEOUT_OPTION_NOT_INT` | [route.js#L693-L698](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) |
| `route(options)` | route-level hook (single or array element) is not a function | `FST_ERR_HOOK_INVALID_HANDLER` | [route.js#L314-L338](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L314-L338) |
| `route(options)` | route-level async hook with the wrong arity | `FST_ERR_HOOK_INVALID_ASYNC_HANDLER` | [route.js#L322-L334](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L322-L334) |
| `route(options)` | method + url already registered | `FST_ERR_DUPLICATED_ROUTE` | [route.js#L378-L383](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L378-L383) |
| `route(options)` | validator compiler throws while compiling the schemas | `FST_ERR_SCH_VALIDATION_BUILD` | [route.js#L440-L447](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L440-L447) |
| `route(options)` | serializer compiler throws while compiling response schemas | `FST_ERR_SCH_SERIALIZATION_BUILD` | [route.js#L452-L456](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L452-L456) |
| route `method` | not a string (array elements are normalised individually) | `FST_ERR_ROUTE_METHOD_INVALID` | [route.js#L667-L670](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L667-L670) |
| route `method` | string verb not in the supported set | `FST_ERR_ROUTE_METHOD_NOT_SUPPORTED` | [route.js#L671-L675](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L671-L675) |
| route `schema.body` | method is bodyless (GET, HEAD, …) and `addHttpMethod()` did not allow a body; the automatic `HEAD` route of a `GET` is checked too | `FST_ERR_ROUTE_BODY_VALIDATION_SCHEMA_NOT_SUPPORTED` | [route.js#L680-L684](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) |
| route `logLevel` | not a known level of the active logger; checked only when a logger is configured | `FST_ERR_ROUTE_LOG_LEVEL_INVALID` | [route.js#L700-L707](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L700-L707) |

## 3. Content-type parser and body parsing

| API | Condition | Error / behaviour | Source |
| --- | --- | --- | --- |
| `addContentTypeParser(contentType, …)` | content type is an empty/whitespace-only string after `trim().toLowerCase()` | `FST_ERR_CTP_EMPTY_TYPE` | [content-type-parser.js#L44-L52](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L44-L52) |
| `addContentTypeParser(contentType, …)` | content type is neither a string nor a RegExp | `FST_ERR_CTP_INVALID_TYPE` | [content-type-parser.js#L44-L52](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L44-L52) |
| `addContentTypeParser(contentType, …)` | parser argument is not a function (arg 1 in the 2-arg form, arg 2 in the 3-arg form) | `FST_ERR_CTP_INVALID_HANDLER`; a string, a number or `true` in the 2-arg form fails earlier with a `TypeError` | [content-type-parser.js#L54-L56](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) |
| `addContentTypeParser(contentType, …)` | a parser for that content type already exists | `FST_ERR_CTP_ALREADY_PRESENT` | [content-type-parser.js#L58-L60](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L58-L60) |
| `addContentTypeParser(ct, { parseAs })` | `parseAs` is neither `'string'` nor `'buffer'` | `FST_ERR_CTP_INVALID_PARSE_TYPE` | [content-type-parser.js#L62-L66](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L62-L66) |
| `addContentTypeParser(ct, …)` | string content type that does not parse as a media type | `FST_ERR_CTP_INVALID_TYPE` | [content-type-parser.js#L78-L82](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L78-L82) |
| `addContentTypeParser(ct, …)` | RegExp content type that neither starts with `^` nor contains `;?` | `FSTSEC001` security warning (registration still succeeds) | [content-type-parser.js#L470-L477](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L470-L477) |
| `addContentTypeParser` / `removeContentTypeParser` / `removeAllContentTypeParsers` | called after the instance started | `FST_ERR_CTP_INSTANCE_ALREADY_STARTED` | [content-type-parser.js#L422-L425](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L422-L425) |
| request with `Content-Type` header | header does not parse as a media type | 415 + `FST_ERR_CTP_INVALID_MEDIA_TYPE` | [handle-request.js#L71-L80](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/handle-request.js#L71-L80) |
| request body with no matching parser | no parser registered for the media type | `FST_ERR_CTP_INVALID_MEDIA_TYPE` sent as a reply (404 contexts are skipped) | [content-type-parser.js#L192-L204](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L192-L204) |
| `QUERY` request without `Content-Type` | RFC 10008 requirement | 400 + `FST_ERR_ROUTE_MISSING_CONTENT_TYPE` | [handle-request.js#L43-L53](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/handle-request.js#L43-L53) |
| body parsing | declared `Content-Length` exceeds the limit | `FST_ERR_CTP_BODY_TOO_LARGE` (413) | [content-type-parser.js#L271-L279](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L271-L279) |
| body parsing | received bytes or `receivedEncodedLength` exceed the limit (zip-bomb guard) | `FST_ERR_CTP_BODY_TOO_LARGE` (413) | [content-type-parser.js#L305-L316](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L305-L316) |
| body parsing | bytes received differ from the declared `Content-Length` | `FST_ERR_CTP_INVALID_CONTENT_LENGTH` | [content-type-parser.js#L349-L352](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L349-L352) |
| default JSON parser | empty body (`""`) | `FST_ERR_CTP_EMPTY_JSON_BODY` (400) | [content-type-parser.js#L389-L393](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L389-L393) |
| default JSON parser | invalid JSON, or `__proto__`/`constructor` rejected by secure-json-parse | `FST_ERR_CTP_INVALID_JSON_BODY` (400) | [content-type-parser.js#L394-L398](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L394-L398) |

## 4. Decorators, schemas and validation

| API | Condition | Error / behaviour | Source |
| --- | --- | --- | --- |
| `decorate(name, value)` | name already defined on the instance | `FST_ERR_DEC_ALREADY_PRESENT` | [decorate.js#L19-L22](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/decorate.js#L19-L22) |
| instance decorator read | decorating was not declared | `FST_ERR_DEC_UNDECLARED` | [decorate.js#L36-L39](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/decorate.js#L36-L39) |
| `decorateRequest` / `decorateReply` | array or plain object without a `getter`/`setter` function | `FST_ERR_DEC_REFERENCE_TYPE` | [decorate.js#L70-L74](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/decorate.js#L70-L74) |
| `decorate(name, value, deps)` | `deps` is not `null`/`undefined` and not an array | `FST_ERR_DEC_DEPENDENCY_INVALID_TYPE` | [decorate.js#L115-L122](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/decorate.js#L115-L122) |
| `decorate(name, value, deps)` | a listed dependency is not defined yet | `FST_ERR_DEC_MISSING_DEPENDENCY` | [decorate.js#L124-L128](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/decorate.js#L124-L128) |
| `decorate*` | called after the instance started | `FST_ERR_DEC_AFTER_START` | [decorate.js#L145-L149](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/decorate.js#L145-L149) |
| `addSchema(schema)` | no top-level `$id` (fluent-schema objects are converted first) | `FST_ERR_SCH_MISSING_ID` | [schemas.js#L21-L31](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/schemas.js#L21-L31) |
| `addSchema(schema)` | `$id` already registered | `FST_ERR_SCH_ALREADY_PRESENT` | [schemas.js#L33-L35](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/schemas.js#L33-L35) |
| route `schema.query` | both `query` and `querystring` are defined | `FST_ERR_SCH_DUPLICATE` | [schemas.js#L67-L73](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/schemas.js#L67-L73) |
| `schema.body.content[type]` | content entry without `schema` (`false` is accepted) | `FST_ERR_SCH_CONTENT_MISSING_SCHEMA` | [schemas.js#L80-L92](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/schemas.js#L80-L92) |
| `schema.response[code].content[type]` | content entry without `schema` | `FST_ERR_SCH_CONTENT_MISSING_SCHEMA` | [schemas.js#L104-L114](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/schemas.js#L104-L114) |
| `schema.response` keys | key is not a status code, `2xx`-style range or `default` | `FST_ERR_SCH_SERIALIZATION_BUILD` with the text of `FST_ERR_SCH_RESPONSE_SCHEMA_NOT_NESTED_2XX` inside | [validation.js#L23-L29](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/validation.js#L23-L29) |
| `request.validateInput`-style validation | no compiled validator for the part and `schema` is missing/non-object/array | `FST_ERR_REQ_INVALID_VALIDATION_INVOCATION` | [request.js#L358-L364](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/request.js#L358-L364) |

## 5. Reply, serialization and error handling

| API | Condition | Error / behaviour | Source |
| --- | --- | --- | --- |
| `reply.send()` inside an `onError` hook | hook tries to reply | `FST_ERR_SEND_INSIDE_ONERR` | [reply.js#L173](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/reply.js#L173) |
| `reply.send()` twice | reply already sent | ignored, logged as `FST_ERR_REP_ALREADY_SENT` | [reply.js#L176-L180](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/reply.js#L176-L180) |
| `reply.trailer(key, fn)` | key is not a valid trailer name | `FST_ERR_BAD_TRAILER_NAME` | [reply.js#L354-L358](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/reply.js#L354-L358) |
| `reply.trailer(key, fn)` | `fn` is not a function | `FST_ERR_BAD_TRAILER_VALUE` | [reply.js#L359-L361](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/reply.js#L359-L361) |
| `reply.code(code)` / `reply.status(code)` | `+code` outside `100..599` (numeric strings are coerced and accepted) | `FST_ERR_BAD_STATUS_CODE` | [reply.js#L377-L381](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/reply.js#L377-L381) |
| `reply.serializeInput()` | no schema for the status code | `FST_ERR_MISSING_SERIALIZATION_FN`; a normal reply does not throw, its payload is sent unfiltered ([reply.js#L1160-L1166](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/reply.js#L1160-L1166)) | [reply.js#L474-L484](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/reply.js#L474-L484) |
| `reply.serializeInput()` | schema exists for the status but not for the content type | `FST_ERR_MISSING_CONTENTTYPE_SERIALIZATION_FN`; a normal reply is sent unfiltered | [reply.js#L474-L484](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/reply.js#L474-L484) |
| `reply.getDecorator(name)` | decorator not declared on reply | `FST_ERR_DEC_UNDECLARED` | [reply.js#L552-L555](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/reply.js#L552-L555) |
| `reply.send(Response)` | `Response.bodyUsed` is true | `FST_ERR_REP_RESPONSE_BODY_CONSUMED` | [reply.js#L690-L695](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/reply.js#L690-L695) |
| `reply.send(payload)` | payload is not string/Buffer/stream/Response/null | `FST_ERR_REP_INVALID_PAYLOAD_TYPE` | [reply.js#L744-L746](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/reply.js#L744-L746) |
| `reply.send(webStream)` | stream is already locked | `FST_ERR_REP_READABLE_STREAM_LOCKED` | [reply.js#L837-L840](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/reply.js#L837-L840) |
| error handler serialization | serializer for the error payload throws | 500 + `FST_ERR_FAILED_ERROR_SERIALIZATION` | [error-handler.js#L123-L130](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/error-handler.js#L123-L130) |
| error handler serialization | serialized payload is neither string nor Buffer | `FST_ERR_REP_INVALID_PAYLOAD_TYPE` | [error-handler.js#L132-L134](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/error-handler.js#L132-L134) |
| default 404 handler | no matching route and no custom handler | 404 with `{ message, error: 'Not Found', statusCode: 404 }`, without a `code` | [four-oh-four.js#L52-L60](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/four-oh-four.js#L52-L60) |

## 6. Plugin registration and listen

| API | Condition | Error / behaviour | Source |
| --- | --- | --- | --- |
| `register(plugin)` | a declared plugin dependency is not registered | `FST_ERR_PLUGIN_DEPENDENCY_NOT_REGISTERED` | [plugin-utils.js#L65-L78](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/plugin-utils.js#L65-L78) |
| `register(plugin)` | a declared required decorator is missing (fastify/request/reply) | `FST_ERR_PLUGIN_NOT_PRESENT_IN_INSTANCE` | [plugin-utils.js#L98-L107](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/plugin-utils.js#L98-L107) |
| `register(plugin)` | plugin `fastify` semver range excludes the running version | `FST_ERR_PLUGIN_VERSION_MISMATCH` | [plugin-utils.js#L109-L129](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/plugin-utils.js#L109-L129) |
| `register(asyncPlugin)` | async plugin declares a `done` parameter (3 args) | `FST_ERR_PLUGIN_INVALID_ASYNC_HANDLER` | [plugin-utils.js#L141-L145](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/plugin-utils.js#L141-L145) |
| `listen({ signal })` | `signal` has neither `on` nor `addEventListener` | `FST_ERR_LISTEN_OPTIONS_INVALID` | [server.js#L42-L45](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/server.js#L42-L45) |
| `listen(options, cb)` | callback is an `AsyncFunction` | `FSTWRN003` warning (mixed async/callback), callback still attached | [server.js#L35-L41](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/server.js#L35-L41) |

## 7. Lifecycle, hook and shutdown ordering invariants

| Invariant | Detail | Source |
| --- | --- | --- |
| Application hooks (6) | `onRoute`, `onRegister`, `onReady`, `onListen`, `preClose`, `onClose` — boot/shutdown, not per request | [hooks.js#L3-L10](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L3-L10) |
| Lifecycle hooks (10) | `onTimeout`, `onRequest`, `preParsing`, `preValidation`, `preSerialization`, `preHandler`, `onSend`, `onResponse`, `onError`, `onRequestAbort` | [hooks.js#L11-L23](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L11-L23) |
| Hook name gate | the supported set is closed: `Array.isArray(this[hook]) === false` → `FST_ERR_HOOK_NOT_SUPPORTED`; non-string → `FST_ERR_HOOK_INVALID_TYPE` | [hooks.js#L64-L70](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) |
| Request order | routing → onRequest → preParsing → parsing → preValidation → validation → preHandler → handler → preSerialization → onSend → onResponse | [Reference/Lifecycle](https://fastify.dev/docs/v5.12.x/Reference/Lifecycle) |
| Body availability | `request.body` is `undefined` in `onRequest` and `preParsing` (parsing happens later) | [Reference/Hooks](https://fastify.dev/docs/v5.12.x/Reference/Hooks) |
| Reply order | validation error → `schemaErrorFormatter` → reply; throw/send(Error) → `onError` → `setErrorHandler` → reply | [Reference/Lifecycle](https://fastify.dev/docs/v5.12.x/Reference/Lifecycle) |
| `preSerialization` skip | not called when the payload is a string, Buffer, stream or `undefined`; it runs for `null`, although the upstream page says otherwise | [Reference/Hooks](https://fastify.dev/docs/v5.12.x/Reference/Hooks), [reply.js#L196-L252](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/reply.js#L196-L252) |
| Encapsulation of hooks | every hook except `onClose` is encapsulated; route-level hooks run last in their category | [Reference/Hooks](https://fastify.dev/docs/v5.12.x/Reference/Hooks) |
| `onClose` order | child-plugin hooks run before parent-plugin hooks | [Reference/Hooks](https://fastify.dev/docs/v5.12.x/Reference/Hooks) |
| Shutdown sequence | closing flag → route tree closed → `preClose` hooks → stop accepting / destroy connections → `onClose` hooks | [fastify.js#L409-L449](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L409-L449) |
| `preReady` compile | with `routerOptions.compile: true`, route trees compile once before listen | [fastify.js#L401-L407](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L401-L407) |
| Timeout semantics | `handlerTimeout` aborts `request.signal`, discards in-flight payloads and replies 503 `FST_ERR_HANDLER_TIMEOUT` through the route error handler; `reply.hijack()` clears the timer | [Reference/Server](https://fastify.dev/docs/v5.12.x/Reference/Server) |
| `listen` → `onListen` | `onListen` never runs for `inject()`/`ready()`; `onReady` runs before listening | [Reference/Hooks](https://fastify.dev/docs/v5.12.x/Reference/Hooks) |

## 8. Removed, deprecated and behaviour-changed surface (verified against the pinned tree)

| Item | v5 behaviour | Source |
| --- | --- | --- |
| Route `version` option / server `versioning` option | removed; versioning only through `constraints.version` (FSTDEP008/FSTDEP009 in v4) | [Migration-Guide-V5#L285-L294](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L285-L294) |
| `reply.getResponseTime()` | removed — absent from `lib/reply.js`; use `reply.elapsedTime` | [Migration-Guide-V5#L372-L394](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L372-L394) |
| `request.connection` | removed — absent from `lib/request.js`; use `request.socket` | [Migration-Guide-V5#L348-L370](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L348-L370) |
| `getDefaultRoute()` / `setDefaultRoute()` | removed; use `setNotFoundHandler()` | [Migration-Guide-V5#L538-L546](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L538-L546) |
| `request.context`, `request.routeSchema`, `request.routeConfig`, `request.routerPath`, `request.routerMethod`, `reply.context` | removed; use `request.routeOptions.*` / `reply.routeOptions.*` | [Migration-Guide-V5#L221-L235](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L221-L235) |
| Variadic `listen(port, host)` | removed; single options object with optional callback | [Migration-Guide-V5#L172-L190](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L172-L190) |
| Assigning `reply.sent` | forbidden; call `reply.hijack()` | [Migration-Guide-V5#L258-L283](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L258-L283) |
| `reply.redirect(code, url)` | signature changed to `reply.redirect(url, code?)`; the old order throws `FST_ERR_BAD_STATUS_CODE` and the request gets 500 | [Migration-Guide-V5#L237-L255](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L237-L255) |
| Direct trailer return | removed; the trailer callback must be async or callback-based | [Migration-Guide-V5#L192-L219](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L192-L219) |
| Non-standard HTTP methods | `PROPFIND`, `PROPPATCH`, `MKCOL`, `COPY`, `MOVE`, `LOCK`, `UNLOCK`, `TRACE`, `SEARCH` removed from the default set; re-add with `addHttpMethod()` (NOTE: `fastify.trace()` is still bound at this SHA) | [Migration-Guide-V5#L422-L451](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L422-L451), [fastify.js#L207](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L207) |
| Reference-type request/reply decorators | prohibited — `FST_ERR_DEC_REFERENCE_TYPE`; use a factory or getter | [Migration-Guide-V5#L453-L489](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L453-L489) |
| `DELETE` + `application/json` with empty body | no longer accepted; the default JSON parser raises `FST_ERR_CTP_EMPTY_JSON_BODY` | [Migration-Guide-V5#L491-L497](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L491-L497) |
| Plugins mixing callback and promise API | rejected — async plugin with `done` throws `FST_ERR_PLUGIN_INVALID_ASYNC_HANDLER` | [Migration-Guide-V5#L499-L525](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L499-L525) |
| `request.hostname` | no longer includes the port; `request.host` and `request.port` added | [Migration-Guide-V5#L527-L536](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L527-L536) |
| `fastify.hasRoute()` | requires the route definition exactly as declared (parameters included) | [Migration-Guide-V5#L396-L420](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L396-L420) |
| Route schemas | full JSON Schema required for `querystring`/`params`/`body`/`response`; `jsonShortHand` removed | [Migration-Guide-V5#L29-L45](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L29-L45) |
| `logger` option with a pino instance | rejected — `FST_ERR_LOG_INVALID_LOGGER_CONFIG`; use `loggerInstance` | [Migration-Guide-V5#L78-L101](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L78-L101) |
| `useSemicolonDelimiter` | defaults to `false` | [Migration-Guide-V5#L103-L117](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L103-L117) |
| `request.params` prototype | null prototype; inherited `Object.prototype` members are unavailable | [Migration-Guide-V5#L119-L142](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L119-L142) |
| Type providers | split into `validator` / `serializer` schemas | [Migration-Guide-V5#L144-L170](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L144-L170) |
| `HEAD` route ordering | with `exposeHeadRoutes: true` a custom `HEAD` must be registered before the `GET` (or the `GET` must set `exposeHeadRoute: false`, singular) | [Migration-Guide-V5#L296-L346](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L296-L346) |
| `time` / `date-time` formats | now require a timezone; use `iso-time` / `iso-date-time` for the permissive behaviour | [Migration-Guide-V5#L548-L556](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L548-L556) |
| v5 deprecations | `FSTDEP022` (top-level router options), `FSTDEP023` (`disableRequestLogging`), `FSTDEP024` (`requestIdLogLabel`), `FSTDEP025` (`addHttpMethod` on an existing method); v4 codes `FSTDEP001`–`FSTDEP021` must not be reused | [warnings.js#L63-L89](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/warnings.js#L63-L89) |
| v5 security warnings | `FSTSEC001` (unanchored RegExp Content-Type), `FSTSEC002`/`FSTSEC003` (headers schema `$ref` not case-normalised) | [warnings.js#L42-L61](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/warnings.js#L42-L61) |
| v5 code policy | `FSTDEP022`–`FSTDEP025` reserved for v5; `FSTSEC001`–`FSTSEC003` and `FSTWRN001`/`FSTWRN003`/`FSTWRN004` in use | [warnings.js#L6-L19](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/warnings.js#L6-L19) |

## 9. Option constraints, enums and defaults

| Option | Constraint | Default | Source |
| --- | --- | --- | --- |
| factory options object | `additionalProperties: false` — unknown keys are dropped without an error | `{}` | [config-validator.js#L6](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/config-validator.js#L6) |
| `bodyLimit` | integer `>= 1` (no coercion from numeric strings) | `1048576` (1 MiB) | [config-validator.js#L6](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/config-validator.js#L6), [fastify.js#L930](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L930) |
| `handlerTimeout` | integer, `maximum: 2147483647` | `0` (disabled) | [config-validator.js#L6](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/config-validator.js#L6) |
| route `bodyLimit` | integer `>= 1` (no coercion) | inherits the server value | [route.js#L686-L691](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) |
| route `handlerTimeout` | integer `>= 1` and `<= 2147483647` | inherits the server value | [route.js#L693-L698](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) |
| `connectionTimeout`, `requestTimeout`, `maxRequestsPerSocket` | integer | `0` (no limit) | [config-validator.js#L6](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/config-validator.js#L6) |
| `keepAliveTimeout`, `http2SessionTimeout` | integer | `72000` ms | [config-validator.js#L6](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/config-validator.js#L6) |
| `forceCloseConnections` | `boolean` or the string `'idle'` (oneOf) | `'idle'` when the server supports `closeIdleConnections`, otherwise `false` | [config-validator.js#L6](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/config-validator.js#L6) |
| `caseSensitive` / `allowUnsafeRegex` / `ignoreTrailingSlash` / `ignoreDuplicateSlashes` | boolean | `true` / `false` / `false` / `false` | [config-validator.js#L6](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/config-validator.js#L6) |
| `maxParamLength` | integer | `100` | [config-validator.js#L6](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/config-validator.js#L6) |
| `pluginTimeout` | integer | `10000` ms | [config-validator.js#L6](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/config-validator.js#L6) |
| `exposeHeadRoutes` / `useSemicolonDelimiter` | boolean | `true` / `false` | [config-validator.js#L6](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/config-validator.js#L6) |
| `requestIdHeader` | `anyOf` boolean or string (normalised to a lowercased header name; `true` → `request-id`) | `false` | [config-validator.js#L6](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/config-validator.js#L6) |
| `onProtoPoisoning` / `onConstructorPoisoning` | string; documented values `'error'`, `'remove'`, `'ignore'` | `'error'` | [config-validator.js#L6](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/config-validator.js#L6) |
| `requestIdLogLabel` | string | `'reqId'` (deprecated option: `FSTDEP024`) | [config-validator.js#L6](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/config-validator.js#L6) |
| `constraints` (custom strategies) | object of strategies, each requiring `name`, `storage`, `validate`, `deriveConstraint` | `{}` | [config-validator.js#L6](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/config-validator.js#L6) |
| `parseAs` (content-type parser) | `'string'` or `'buffer'` | `undefined` (the parser receives the raw request stream and `bodyLimit` is not enforced) | [content-type-parser.js#L62-L73](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L62-L73) |
| `prefixTrailingSlash` (route option) | `'both'` (default), `'slash'`, `'no-slash'` | `'both'` | [Reference/Routes](https://fastify.dev/docs/v5.12.x/Reference/Routes) |
| route `schema` keys | schema normalisation reads only `params`, `body`, `querystring` (alias `query`), `headers` and `response` | — | [schemas.js#L15](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/schemas.js#L15) |

## 10. Overload forms

| API | Accepted forms | Source |
| --- | --- | --- |
| `addContentTypeParser` | `(contentType, handler)` — arg 1 is the parser; `(contentType, options, handler)` — arg 2 is the parser; `contentType` may be an array of strings/RegExps; `'*'` registers a catch-all | [content-type-parser.js#L422-L442](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L422-L442) |
| `decorate` | `(name, value)` or `(name, value, dependencies[])`; a `{ getter, setter }` object defines an accessor | [decorate.js#L19-L34](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/decorate.js#L19-L34) |
| `route()` / shorthand | `route({ method, url, handler, ... })`; `fastify.get(path, handler)`; `fastify.get(path, options, handler)`; `options.handler` must not duplicate the handler argument | [route.js#L152-L175](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L152-L175) |
| `listen` | `listen()` (port 0, localhost), `listen(options)`, `listen(options, cb)`; defaults `{ port: 0, host: 'localhost' }` | [server.js#L31-L41](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/server.js#L31-L41) |
| `addHook('onClose', …)` | function `(instance, done)`, async function `(instance)`, or a disposable object exposing `Symbol.asyncDispose` / `Symbol.dispose` | [fastify.js#L641-L653](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L641-L653) |
| `inject` | `inject(opts, cb)` callback form or `inject(opts)` returning a promise; forces `ready()` when not started | [fastify.js#L514-L530](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L514-L530) |
| `addHttpMethod` | `(method)` or `(method, { hasBody, overrideExisting })`; default `{ hasBody: false, overrideExisting: false }`; also decorates `app[method.toLowerCase()]` | [fastify.js#L876-L904](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L876-L904) |
| `reply.code` / `reply.status` | aliases; accept a number or numeric string (coerced with `+code`) | [reply.js#L377-L388](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/reply.js#L377-L388) |
| `reply.redirect` | v5 signature `redirect(url, code?)` | [Migration-Guide-V5#L237-L255](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L237-L255) |

# `@trpc/server` 11.37.2 — contract inventory

Engine-independent checklist. Each row is a contract a reviewer can verify
against the pinned source (`trpc/trpc@cc244082da130563811707d8d3bd0bbfef1c99dd`,
directory `packages/server`) without running the analyzer. `pattern` is the code
shape the contract applies to; `severity + why` says how the pack treats it.

Pinned prefix for the links column (all under `packages/server/`):
`https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/`

| N | Contract | pattern | severity + why | pinned links |
| --- | --- | --- | --- | --- |
| 1 | `initTRPC` is a singleton builder instance exported from the root entry | `import { initTRPC } from "@trpc/server"` | should — one instance per backend; merging fails when two instances each set a transformer or a formatter | `src/@trpc/server/index.ts` L8; `initTRPC.ts` L250 |
| 2 | `initTRPC.context<T>()` / `.meta<T>()` are type-only chain steps, callable in either order | `initTRPC.context<Ctx>().meta<Meta>().create()` | should — the only place ctx/meta types enter procedures | `initTRPC.ts` L141-L154 |
| 3 | `create()` accepts only `transformer`, `errorFormatter`, `allowOutsideOfServer`, `isServer`, `isDev`, `defaultMeta`, `sse`, `jsonl`, `pathSeparator`, `experimental` | `initTRPC.create({ ... })` | advisory (TRPC-004/005) — unknown keys ignored silently | `initTRPC.ts` L35-L55; `rootConfig.ts` L75-L146 |
| 4 | `create()` throws outside a server unless `allowOutsideOfServer: true` | `initTRPC.create()` in browser-like env | info — environment dependent, not statically decidable | `initTRPC.ts` L188-L197; `rootConfig.ts` L54-L60 |
| 5 | `errorFormatter` is invoked as a function of `{ shape, error, type, path, input, ctx }` | `create({ errorFormatter })` | advisory (TRPC-006/007) — non-function fails late | `initTRPC.ts` L173-L186 |
| 6 | `transformer` must not be a primitive; `getDataTransformer` probes `'input' in transformer` | `create({ transformer })` | blocking (TRPC-008/009) — strings, numbers and booleans throw `TypeError`, `null` means none | `transformer.ts` L80-L87 |
| 7 | A combined transformer uses `{ input, output }`, a simple one `{ serialize, deserialize }` | `create({ transformer: superjson })` | info — both shapes are accepted | `transformer.ts` L80-L87 |
| 8 | `defaultMeta` is the base metadata that `.meta()` shallow-merges over | `create({ defaultMeta: {...} })` | info — typed by `meta<T>()` | `initTRPC.ts` L213; `rootConfig.ts` L108-L112 |
| 9 | `pathSeparator` accepts only `.`, `_`, `~`, `-` and defaults to `.` | `create({ pathSeparator: "~" })` | info — a type only, other values are not rejected at runtime | `http/pathSeparator.ts` L11-L24 |
| 10 | The root object exposes `procedure`, `middleware`, `router`, `mergeRouters`, `createCallerFactory` | `t.router`, `t.procedure`, ... | must — these are the only public builders | `initTRPC.ts` L64-L129; L198-L236 |
| 11 | `t.procedure` is an immutable builder; `.input/.output/.use/.meta/.errors/.query/.mutation/.subscription` return new builders | `t.procedure.input(x).query(fn)` | should — never mutate, always assign | `procedureBuilder.ts` L603-L643 |
| 12 | `.input()` and `.output()` accept any Standard Schema validator or a plain function; for a subscription `.output()` gets the async iterable | `procedure.input(z.object({...}))` | must — the boundary validator | `unstable-core-do-not-import/parser.ts`; docs server/validators |
| 13 | Stacked `.input()` calls merge by spreading object properties; every schema checks the whole raw input; only object schemas can be chained | `.input(a).input(b)` | should — non-object schemas cannot merge | docs server/validators |
| 14 | A typed function parser (`.input((value: T) => ...)`) validates nothing at runtime | `.input((v: { id: string }) => v)` | must — documented trap | docs server/validators |
| 15 | `.errors()` handlers run from the last to the first until one returns a shape, else the root errorFormatter runs | `procedure.errors((opts) => ...)` | info — v11 feature, place before `.input()` | `procedureBuilder.ts` L293-L295, L603; docs server/error-formatting |
| 16 | Middleware receives `ctx`, `input`, `getRawInput`, `next`, `path`, `type`, `meta`, `signal` | `t.middleware(async (opts) => ...)` | must — the middleware surface | docs server/middlewares |
| 17 | `opts.next()` must be called and its result returned; `opts.next({ ctx })` merges extra context | `return opts.next({ ctx: { user } })` | must — without the return the call fails with `No result from middlewares` | docs server/middlewares |
| 18 | A middleware chained before `.input()` sees `opts.input === undefined`; raw input needs `await opts.getRawInput()` | `.use(mw).input(schema)` | should — chain ordering | docs server/middlewares |
| 19 | `rawInput` from v10 is replaced by `getRawInput()`; inputs are materialised lazily | `await opts.getRawInput()` | must — v11 migration | `www/v11/docs/migrate-from-v10-to-v11.md` L397-L399 and L260-L262 |
| 20 | `TRPCRequestInfo.calls[index].getRawInput()` replaces eager `calls[].input`; `createContext` cannot see the input | `info.calls[i].getRawInput()` | should — v11 migration | `www/v11/docs/migrate-from-v10-to-v11.md` L258-L264 |
| 21 | `new TRPCError({ code, message, cause })` — `code` is required and typed as `TRPC_ERROR_CODE_KEY` | `throw new TRPCError({...})` | must — sets JSON-RPC code and HTTP status | `error/TRPCError.ts` L103-L121 |
| 22 | `code` must be one of the 21 `TRPC_ERROR_CODES_BY_KEY` keys | `new TRPCError({ code: "NOT_FOUND" })` | advisory (TRPC-010) — unknown codes fall back to 500 | `rpc/codes.ts` L11-L44 |
| 23 | An options object without `code` yields `code === undefined` | `new TRPCError({ message })` | advisory (TRPC-011) | `error/TRPCError.ts` L111-L121 |
| 24 | `new TRPCError()` with no argument throws a `TypeError` | `new TRPCError()` | blocking (TRPC-012) — also for `null` | `error/TRPCError.ts` L111-L121 |
| 25 | `TRPCError.cause` keeps the original error; other values except functions and `null` are wrapped by `getCauseFromUnknown`; without `message` the cause message is sent to the client | `new TRPCError({ cause: err })` | should — logging and formatters inspect it | `error/TRPCError.ts` L35-L57, L99-L120 |
| 26 | Code → HTTP status table: `UNPROCESSABLE_CONTENT` 422, `TOO_MANY_REQUESTS` 429, `CLIENT_CLOSED_REQUEST` 499, unknown → 500 | `getHTTPStatusCodeFromError(err)` | info — never hand-roll the table | `http/getHTTPStatusCode.ts` L7-L69 |
| 27 | Several codes share JSON-RPC `-32603`, so a response alone cannot recover the status | `getHTTPStatusCode(response, errors)` | info — pass the errors array | `http/getHTTPStatusCode.ts` L76-L111 |
| 28 | A batch whose responses disagree yields HTTP 207 | `getHTTPStatusCode([...])` | info — batch handling | `http/getHTTPStatusCode.ts` L103-L105 |
| 29 | `t.router({...})` accepts procedures, sub-routers, plain nested records and `lazy()` loaders | `t.router({ post: postRouter })` | must — the router record shape | `router.ts` L331-L411; `router.ts` L273-L279 |
| 30 | Top-level router keys `then`, `call`, `apply` are reserved and throw at creation time | `t.router({ then: proc })` | blocking (TRPC-003) — reproduced, paired upstream test | `router.ts` L256-L271, L334-L342; `router.test.ts` L7-L15 |
| 31 | Two keys that normalise to the same dotted path throw `Duplicate key: …` | `t.router({ "foo.": r1, foo: r2 })` | info — only on collision, not per dotted key | `router.ts` L399-L405; `router.test.ts` L28-L40 |
| 32 | A key containing the configured `pathSeparator` throws because the URL would be ambiguous | `pathSeparator: "_"` + `{ a_b: proc }` | info — config dependent | `router.ts` L371-L379; docs server/routers |
| 33 | `t.router()` needs an object record; a missing or `null` argument throws `TypeError` via `Object.keys(input)` | `t.router()` | blocking (TRPC-014) | `router.ts` L334-L336 |
| 34 | `lazy(() => import(...))` must resolve to a router or a module whose only export is the router | `lazy(() => import("./x").then(m => m.router))` | info — otherwise `Invalid router module` | `router.ts` L128-L158 |
| 35 | `t.mergeRouters(...routers)` is variadic, dedupes identical routers and flattens records | `t.mergeRouters(a, b, c)` | should — the supported composition API | `router.ts` L593-L599 |
| 36 | `mergeRouters` throws `You seem to have several error formatters` when two routers carry different formatters | `t.mergeRouters(r1, r2)` with two `initTRPC.create` formatters | held — needs two configs, unprovable per site | `router.ts` L600-L617; `router.mergeRouters.test.ts` L101-L122 |
| 37 | `mergeRouters` throws `You seem to have several transformers` and `several pathSeparators` likewise | same | held — as row 36; two instances that use the same superjson count as different | `router.ts` L619-L644; `router.mergeRouters.test.ts` L124-L149 |
| 38 | The merged router inherits root options from the first router (`isDev`, `isServer` and `allowOutsideOfServer` need every router) | `mergeRouters(first, second)` | info — first router wins | `router.ts` L646-L658 |
| 39 | `t.createCallerFactory(router)` returns `createCaller(ctxOrCallback, opts?)`; ctx may be an object or a function | `t.createCallerFactory(appRouter)` | must — the documented server-side call path | `router.ts` L510-L576 |
| 40 | A caller throws `NOT_FOUND` for an unknown path and reports failures through `opts.onError` | `caller.missing()` | info — same error shape as HTTP | `router.ts` L540-L571 |
| 41 | `callProcedure` (re-exported as `callTRPCProcedure`) is async, throws `NOT_FOUND`/`METHOD_NOT_SUPPORTED`, and must be awaited | `await callTRPCProcedure({...})` | advisory (TRPC-018) | `router.ts` L471-L508; `src/@trpc/server/index.ts` L78 |
| 42 | `tracked(id, data)` builds the `[id, data, symbol]` envelope; `isTrackedEnvelope` tests it | `yield tracked(post.id, post)` | should — resumable subscriptions | `stream/tracked.ts` L1-L20, L38-L66 |
| 43 | `tracked()` throws on an empty id and on ids containing `\n`, `\r`, `\0` | `tracked("", data)` | blocking (TRPC-016) — reports the empty string and line breaks | `stream/tracked.ts` L50-L60; `stream/sse.test.ts` L651-L660 |
| 44 | `sse({ id, data })` is deprecated and forwards to `tracked(id, data)` | `sse({ id, data })` | advisory (TRPC-019) — still works | `stream/tracked.ts` L24-L31 |
| 45 | Subscriptions are async generators; the output type is `AsyncGenerator`, Observables are deprecated | `.subscription(async function* (opts) {...})` | must — v11 subscription shape | docs server/subscriptions |
| 46 | `opts.signal` aborts when the client disconnects; generators must pass it to everything they wait for; `finally` does not run while a wait is pending | `while (!opts.signal.aborted)` | must — otherwise listeners leak | docs server/subscriptions |
| 47 | SSE options live on the root: `enabled`, `ping.{enabled,intervalMs}`, `emitAndEndImmediately`, `maxDurationMs`, `client`; a function of `{path,ctx,meta}` is also accepted | `create({ sse: { ping: {...} } })` | should — transport tuning | `rootConfig.ts` L40-L49, L120-L126 |
| 48 | `jsonl` options configure batch-stream responses (`contentType`, `pingMs`) | `create({ jsonl: { contentType } })` | info — `httpBatchStreamLink` reads them | `rootConfig.ts` L24-L38, L128-L133 |
| 49 | `resolveResponse({ req, path, error: null, router, createContext })` is the Fetch entry point; it is async | `await resolveResponse({...})` | advisory (TRPC-017) — must be awaited/returned | `http/resolveResponse.ts` L356-L358 |
| 50 | `resolveHTTPResponse` no longer exists; `@trpc/server/http` exports only the Fetch-based helpers | `import { resolveHTTPResponse }` | blocking (TRPC-001) — removed symbol | `src/@trpc/server/http.ts` L1-L27; migration guide L252-L256 |
| 51 | `octetInputParser` passes a binary body on as a `ReadableStream`; multipart goes through `FormData`; both need `httpLink` | `.input(octetInputParser)` | info — non-JSON content types | `src/@trpc/server/http.ts` L23-L27; docs server/non-json-content-types |
| 52 | The `experimental_*` form-data helpers and their module `adapters/node-http/content-type/form-data` were removed | `experimental_parseMultipartFormData(...)` | blocking (TRPC-002) — removed symbols | migration guide L266-L277 |
| 53 | `@trpc/server` exports no v9-style `router()` entry | `trpc.router({...})` | held — `trpc.router()` throws a `TypeError`; no rule yet | `src/@trpc/server/index.ts` L1-L153; blog L167-L168 |
| 54 | `.interop()` was removed with the v9 compatibility mode | `router.interop()` | held — `t.router({}).interop()` throws a `TypeError`; no rule yet | migration guide L423-L425 |
| 55 | Deprecated v11 aliases still exported: `experimental_standaloneMiddleware`/`experimental_trpcMiddleware`, `experimental_lazy`/`lazy`, `getErrorShape`/`getTRPCErrorShape`, `sse` | `getErrorShape(...)` | info — pick the non-deprecated name | `src/@trpc/server/index.ts` L1-L78, L140-L146 |
| 56 | The `unstable-core-do-not-import` subpath exists for TypeScript naming only and says "DO NOT IMPORT FROM THIS FILE" | `import ... from "@trpc/server/unstable-core-do-not-import"` | must — treat as internal | `src/unstable-core-do-not-import.ts` L1-L10 |
| 57 | Inference helpers exported for consumers: `inferRouterInputs`, `inferRouterOutputs`, `inferRouterContext`, `inferRouterError`, `inferProcedureInput/Output` | `inferRouterOutputs<AppRouter>` | should — derive, never duplicate types | `src/@trpc/server/index.ts` L14-L64 |

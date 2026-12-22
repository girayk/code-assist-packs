# Evidence ledger — `@trpc/server` 11.37.2

Status legend: **Reproduced** = blocking finding, every reported value was run
with the published 11.37.2 package and fails, **Document** = advisory finding, **Hold** = not encoded in this pack (kept for
reviewers only). Every rule id in `pack.json` appears below.

Pinned permalinks use `trpc/trpc@cc244082da130563811707d8d3bd0bbfef1c99dd` under
`packages/server/`.

| Rule | Status | Why | Evidence |
| --- | --- | --- | --- |
| TRPC-001 | Reproduced | Removed symbol. `resolveHTTPResponse` appears nowhere in the package source. A named import fails with `SyntaxError: The requested module '@trpc/server/http' does not provide an export named 'resolveHTTPResponse'`; a namespace call throws `TypeError: http.resolveHTTPResponse is not a function`. The replacement `resolveResponse` needs `path` and `error: null` and has no `endpoint` option. | `src/@trpc/server/http.ts` L1-L27; `www/v11/docs/migrate-from-v10-to-v11.md` L252-L256 |
| TRPC-002 | Reproduced | Removed symbols. In v10 the helpers were exported from `@trpc/server/adapters/node-http/content-type/form-data`. v11 does not export that subpath: `ERR_PACKAGE_PATH_NOT_EXPORTED`. The names are absent from the source and listed as removed in the migration guide. | `www/v11/docs/migrate-from-v10-to-v11.md` L266-L277 |
| TRPC-003 | Reproduced | Runtime throw with a paired rejection test. `createRouterInner` filters the top-level keys against `['then','call','apply']` and throws `Reserved words used in \`router({})\` call: …`, also for the value `undefined`; the upstream test asserts the same throw for `t.router({ then: t.procedure.query(...) })`. The rule checks the keys of the record with a key pattern, after every order of `context()`, `meta()` and `create()`. A nested reserved key builds, but `then` cannot be called through the caller or the client. | Source `router.ts` L256-L271 + L331-L342; test `router.test.ts` L7-L15 |
| TRPC-004 | Document | Not a throw: unknown option keys are spread into the config and silently ignored. The allowed key list is the exact `Partial<Omit<RootConfig,'$types'\|'transformer'>>` plus `transformer` in `RuntimeConfigOptions` (10 keys). TypeScript usually catches this, so advisory. | `initTRPC.ts` L35-L55; `rootConfig.ts` L75-L146 |
| TRPC-005 | Document | Same option contract reached through the `initTRPC.context<T>()` / `.meta<T>()` builder chain, which is a different syntactic site (`initTRPC.context.create`), so it needs its own rule id. | `initTRPC.ts` L135-L163 |
| TRPC-006 | Document | `errorFormatter` is stored as-is and called for every failed procedure. With a non-function, successful calls work and the first error rejects with `TypeError: config.errorFormatter is not a function`. `null` and `undefined` give the default formatter. Advisory. | `initTRPC.ts` L173-L186 |
| TRPC-007 | Document | Chained-`create()` variant of TRPC-006. | `initTRPC.ts` L173-L186 |
| TRPC-008 | Reproduced | `getDataTransformer` evaluates `'input' in transformer`. A string, number or boolean throws `TypeError: Cannot use 'in' operator to search for 'input' in superjson`. `null` and `undefined` mean no transformer. Lists and functions pass `create()` and are not reported. | `transformer.ts` L80-L87; `initTRPC.ts` L54 |
| TRPC-009 | Reproduced | Chained-`create()` variant of TRPC-008. | `transformer.ts` L80-L87 |
| TRPC-010 | Document | An unknown `code` does not throw: `TRPCError` stores it and `getStatusCodeFromKey` falls back to HTTP 500 while `TRPC_ERROR_CODES_BY_NUMBER` no longer matches. The 21 values are copied verbatim from `TRPC_ERROR_CODES_BY_KEY`. Advisory because TypeScript already types the field. | `rpc/codes.ts` L11-L44; `http/getHTTPStatusCode.ts` L59-L69; `error/TRPCError.ts` L103-L121 |
| TRPC-011 | Document | `new TRPCError({})` assigns `this.code = undefined`, which serialises as an unknown 500. No paired rejection test; advisory. | `error/TRPCError.ts` L111-L121 |
| TRPC-012 | Reproduced | `new TRPCError()` and `new TRPCError(null)` throw `TypeError: Cannot read properties of undefined (reading 'cause')` rather than a TRPCError. A string or a list creates an error object with `code` undefined, so only a missing or `null` argument is reported. | `error/TRPCError.ts` L103-L121 |
| TRPC-013 | Reproduced | `t.createCallerFactory` is `createCallerFactory<TRoot>()`, i.e. `(router) => createCaller`; it destructures `router._def` at once. Without a router it throws `TypeError: Cannot destructure property '_def' of 'router' as it is undefined.` | `router.ts` L510-L576; `initTRPC.ts` L231-L235 |
| TRPC-014 | Reproduced | `t.router()` runs `Object.keys(input)` immediately, so a missing or `null` record throws `TypeError: Cannot convert undefined or null to object`. A list, a number or an empty string builds an empty router and is not reported. | `router.ts` L331-L342 |
| TRPC-015 | Reproduced | `t.mergeRouters()` reads `router._def.record` of every argument. A list, `null` or a simple value throws `TypeError: Cannot read properties of undefined (reading 'record')`. `t.mergeRouters()` without arguments works. The throws for several error formatters, transformers or pathSeparators (`router.mergeRouters.test.ts` L101-L149) depend on two `initTRPC.create()` configs and are not checked. | `router.ts` L592-L661; upstream tests `router.mergeRouters.test.ts` L101-L149 |
| TRPC-016 | Reproduced | `tracked()` throws for an empty id and for ids containing `\n`, `\r` or `\0`. The upstream test covers the line-break and null cases (`sse.test.ts` L651-L660). The rule reports the empty string and line breaks. A number, `null` or `undefined` does not throw and is not reported. | `stream/tracked.ts` L46-L66; upstream test `stream/sse.test.ts` L651-L660 |
| TRPC-017 | Document | `resolveResponse` is `async` and returns `Promise<Response>`; an unawaited call leaves the request unanswered. No upstream test asserts the unawaited case, so advisory. | `http/resolveResponse.ts` L356-L358 |
| TRPC-018 | Document | `callProcedure` (re-exported as `callTRPCProcedure`) is `async`; dropping the promise swallows both the result and the thrown `TRPCError`. Advisory. | `router.ts` L471-L508; `src/@trpc/server/index.ts` L78 |
| TRPC-019 | Document | `sse({ id, data })` is `@deprecated` and forwards to `tracked(id, data)`. It still works in v11, so the rule must not block existing code. | `stream/tracked.ts` L24-L31 |

## Contracts deliberately held back

| Candidate | Status | Reason |
| --- | --- | --- |
| Removed adapter subpaths | Hold | Every main adapter subpath of v10 (`./adapters/express`, `./adapters/next`, `./adapters/fastify`, `./adapters/fetch`, `./adapters/ws`, `./adapters/aws-lambda`, `./adapters/node-http`, `./adapters/standalone`) is still present in the v11 `exports` map. Removed are `./adapters/node-http/content-type/form-data` (TRPC-002), `./adapters/node-http/content-type/json` and `./subscription`; the last two have no rule. |
| `initTRPC.create({ transformer })` | Hold | Still valid in v11: `RuntimeConfigOptions` explicitly re-adds `transformer`. Any rule banning it would be a false positive. |
| Node `engines` rule | Hold | The published manifest has `engines: null`; there is no range to declare. |
| `mergeRouters` mismatch throw as a blocking rule | Hold | The throw needs two different root configs to be compared; a single-site selector cannot prove it. Covered by best practice TRPC-BP-009. |
| Duplicate procedure path (`Duplicate key: foo..bar`) | Hold | Only dotted/nested key collisions trigger it; flagging a single dotted key would be a false positive because dotted keys are legal on their own. |
| `lazy()` invalid router module | Hold | The throw depends on the shape of the dynamically imported module, which is not statically decidable. Covered by best practice TRPC-BP-012. |
| `getHTTPStatusCodeFromError(nonTRPCError)` | Hold | No runtime guard in the source (it reads `error.code` and falls back to 500), so there is nothing deterministic to report. Covered by best practice TRPC-BP-030. |
| v10 `interop` mode (`router.interop()`) | Hold | Removed in v11. There is no rule for it. The removed export `router` of `@trpc/server` could be reported like TRPC-001; `trpc.router()` throws `TypeError: trpc.router is not a function`. Documented as best practice TRPC-BP-040, with the migration guide `https://trpc.io/docs/migrate-from-v10-to-v11.md`. |

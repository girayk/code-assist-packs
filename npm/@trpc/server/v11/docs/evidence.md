# Evidence ledger — `@trpc/server` 11.37.2

Status legend: **Block** = blocking finding (see `docs/README.md` for the bar),
**Document** = advisory finding, **Hold** = not encoded in this pack (kept for
reviewers only). Every rule id in `pack.json` appears below.

Pinned permalinks use `trpc/trpc@cc244082da130563811707d8d3bd0bbfef1c99dd` under
`packages/server/`.

| Rule | Status | Why | Evidence |
| --- | --- | --- | --- |
| TRPC-001 | Block | Removed symbol. `resolveHTTPResponse` appears nowhere in the package source; `@trpc/server/http` exports only `getHTTPStatusCode`, `getHTTPStatusCodeFromError`, `resolveResponse` and helpers. The v11 migration guide states the replacement. Prohibit rules on removed symbols are the only blocking category besides paired throws. | `src/@trpc/server/http.ts` L1-L27; `www/v11/docs/migrate-from-v10-to-v11.md` L252-L256 |
| TRPC-002 | Block | Removed symbols. `experimental_parseMultipartFormData`, `experimental_isMultipartFormDataRequest`, `experimental_composeUploadHandlers`, `experimental_createMemoryUploadHandler` and `experimental_contentTypeHandlers` are absent from the source and listed as removed in the migration guide. | `www/v11/docs/migrate-from-v10-to-v11.md` L266-L277 |
| TRPC-003 | Block | Runtime throw with a paired rejection test. `createRouterInner` filters the top-level keys against `['then','call','apply']` and throws `Reserved words used in \`router({})\` call: …`; the upstream test asserts the same throw for `t.router({ then: t.procedure.query(...) })`. The check only fires on top-level keys, which is exactly what the selector inspects. | Source `router.ts` L256-L271 + L331-L342; test `router.test.ts` L7-L15 |
| TRPC-004 | Document | Not a throw: unknown option keys are spread into the config and silently ignored. The allowed key list is the exact `Partial<Omit<RootConfig,'$types'\|'transformer'>>` plus `transformer` in `RuntimeConfigOptions` (10 keys). TypeScript usually catches this, so advisory. | `initTRPC.ts` L35-L55; `rootConfig.ts` L75-L146 |
| TRPC-005 | Document | Same option contract reached through the `initTRPC.context<T>()` / `.meta<T>()` builder chain, which is a different syntactic site (`initTRPC.context.create`), so it needs its own rule id. | `initTRPC.ts` L135-L163 |
| TRPC-006 | Document | `errorFormatter` is stored as-is and invoked on every error response; a non-function only fails later, inside the response pipeline, with no upstream unit test for the bad value. Advisory. | `initTRPC.ts` L173-L186 |
| TRPC-007 | Document | Chained-`create()` variant of TRPC-006. | `initTRPC.ts` L173-L186 |
| TRPC-008 | Document | `getDataTransformer` evaluates `'input' in transformer`, which throws a `TypeError` for primitives. No paired rejection test exists for a string transformer, so advisory. | `transformer.ts` L80-L87; `initTRPC.ts` L54 |
| TRPC-009 | Document | Chained-`create()` variant of TRPC-008. | `transformer.ts` L80-L87 |
| TRPC-010 | Document | An unknown `code` does not throw: `TRPCError` stores it and `getStatusCodeFromKey` falls back to HTTP 500 while `TRPC_ERROR_CODES_BY_NUMBER` no longer matches. The 21 values are copied verbatim from `TRPC_ERROR_CODES_BY_KEY`. Advisory because TypeScript already types the field. | `rpc/codes.ts` L11-L44; `http/getHTTPStatusCode.ts` L59-L69; `error/TRPCError.ts` L103-L121 |
| TRPC-011 | Document | `new TRPCError({})` assigns `this.code = undefined`, which serialises as an unknown 500. No paired rejection test; advisory. | `error/TRPCError.ts` L111-L121 |
| TRPC-012 | Document | `new TRPCError()` throws `TypeError` (dereferencing `opts.cause`) rather than a TRPCError, but no upstream test asserts that exact call, so the rule stays advisory. | `error/TRPCError.ts` L103-L121 |
| TRPC-013 | Document | `t.createCallerFactory` is `createCallerFactory<TRoot>()`, i.e. `(router) => createCaller`; the returned function destructures `router._def`. Calling it without a router fails on first use, not at the call, so advisory. | `router.ts` L510-L576; `initTRPC.ts` L231-L235 |
| TRPC-014 | Document | `t.router()` runs `Object.keys(input)` immediately, so a missing record throws a `TypeError`; the type system requires the argument, so advisory. | `router.ts` L331-L342 |
| TRPC-015 | Document | `t.mergeRouters(...routers)` throws `You seem to have several error formatters` / `several transformers` / `several pathSeparators` when two routers carry different non-default config. Upstream tests do assert those exact throws (`router.mergeRouters.test.ts` L101-L149), but the condition depends on two different `initTRPC.create()` configs, which a single-site selector cannot prove — so the encoded rule only checks the argument shape (router objects from one instance). Kept advisory to avoid false positives. | `router.ts` L592-L661; upstream tests `router.mergeRouters.test.ts` L101-L149 |
| TRPC-016 | Document | `tracked()` throws for an empty id and for ids containing `\n`, `\r` or `\0`. The upstream test covers only the line-break/null cases (`sse.test.ts` L651-L660), which the field predicates cannot express, so the rule checks the empty-string case and stays advisory. | `stream/tracked.ts` L46-L66; upstream test `stream/sse.test.ts` L651-L660 |
| TRPC-017 | Document | `resolveResponse` is `async` and returns `Promise<Response>`; an unawaited call leaves the request unanswered. No upstream test asserts the unawaited case, so advisory. | `http/resolveResponse.ts` L356-L358 |
| TRPC-018 | Document | `callProcedure` (re-exported as `callTRPCProcedure`) is `async`; dropping the promise swallows both the result and the thrown `TRPCError`. Advisory. | `router.ts` L471-L508; `src/@trpc/server/index.ts` L78 |
| TRPC-019 | Document | `sse({ id, data })` is `@deprecated` and forwards to `tracked(id, data)`. It still works in v11, so the rule must not block existing code. | `stream/tracked.ts` L24-L31 |

## Contracts deliberately held back

| Candidate | Status | Reason |
| --- | --- | --- |
| Removed adapter subpaths | Hold | Every subpath in the v10 adapter list (`./adapters/express`, `./adapters/next`, `./adapters/next-app-dir`, `./adapters/fastify`, `./adapters/fetch`, `./adapters/ws`, `./adapters/aws-lambda`, `./adapters/node-http`, `./adapters/standalone`) is still present in the v11 `exports` map, so there is no removed subpath to prohibit. |
| `initTRPC.create({ transformer })` | Hold | Still valid in v11: `RuntimeConfigOptions` explicitly re-adds `transformer`. Any rule banning it would be a false positive. |
| Node `engines` rule | Hold | The published manifest has `engines: null`; there is no range to declare. |
| `mergeRouters` mismatch throw as a blocking rule | Hold | The throw needs two different root configs to be compared; a single-site selector cannot prove it. Encoded as the advisory TRPC-015 plus best practice TRPC-BP-009. |
| Duplicate procedure path (`Duplicate key: foo..bar`) | Hold | Only dotted/nested key collisions trigger it; flagging a single dotted key would be a false positive because dotted keys are legal on their own. |
| `lazy()` invalid router module | Hold | The throw depends on the shape of the dynamically imported module, which is not statically decidable. Covered by best practice TRPC-BP-012. |
| `getHTTPStatusCodeFromError(nonTRPCError)` | Hold | No runtime guard in the source (it reads `error.code` and falls back to 500), so there is nothing deterministic to report. Covered by best practice TRPC-BP-030. |
| v10 `interop` mode (`router.interop()`) | Hold | Removed in v11. The engine cannot resolve a method on an instance returned by `t.router(...)`, and no `router` export exists to anchor a `prohibit`, so a rule here would only ever fire in an in-memory fixture whose code cannot resolve. Documented instead as best practice TRPC-BP-040, with the migration guide `https://trpc.io/docs/migrate-from-v10-to-v11.md`. |

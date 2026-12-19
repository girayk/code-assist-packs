# `@trpc/server` v11 code-assist pack

Static-assist pack for **`@trpc/server` 11.37.2** (repo `trpc/trpc`, `packages/server`).
It encodes the contracts that the v11 server package actually enforces — the
`initTRPC` builder chain, `TRPCError` codes, router/caller construction, the
`tracked()` subscription envelope and the APIs that v11 removed — plus a
synthesized best-practice guide for the seven server topics.

- 19 rules: **3 blocking**, **16 advisory**
- 40 best practices across 7 topics
- 57 numbered contract rows in [`sdk-contracts.md`](./sdk-contracts.md)
- per-rule justification in [`evidence.md`](./evidence.md)

## Blocking policy

A rule blocks only when the pack can prove it:

1. **Removed API (prohibit)** — the symbol or subpath is absent from the pinned
   source *and* the official v11 migration material says it was removed
   (`TRPC-001`, `TRPC-002`).
2. **Runtime throw with a paired upstream rejection test** — the exact throw and
   the exact argument condition are asserted by an upstream test at the pinned
   SHA (`TRPC-003`, paired with `router.test.ts`).

Everything else is `advisory: true`: the type system already rejects most of
these calls, the failure is a runtime `TypeError`/misconfiguration without a
paired rejection test, or the engine cannot prove the argument shape. Advisory
rules never block a review; they surface the contract and the fix.

## Rules

| ID | kind | blocking | contract |
| --- | --- | --- | --- |
| TRPC-001 | call + prohibit | yes | `resolveHTTPResponse` no longer exists in `@trpc/server/http`; call the Fetch-based `resolveResponse` |
| TRPC-002 | call + prohibit | yes | the five removed `experimental_*` form-data helpers |
| TRPC-003 | instance + checks | yes | top-level router keys `then`, `call`, `apply` throw "Reserved words used in `router({})` call" |
| TRPC-004 | call + checks | no | `initTRPC.create({...})` accepts only the 10 documented runtime-config keys |
| TRPC-005 | instance + checks | no | same option-key contract on the `initTRPC.context<T>().create({...})` chain |
| TRPC-006 | call + checks | no | `errorFormatter` on `initTRPC.create()` must be a function |
| TRPC-007 | instance + checks | no | `errorFormatter` on the chained `create()` must be a function |
| TRPC-008 | call + checks | no | `transformer` on `initTRPC.create()` must be an object (`'input' in transformer` probe) |
| TRPC-009 | instance + checks | no | `transformer` on the chained `create()` must be an object |
| TRPC-010 | new + checks | no | `new TRPCError({ code })` code must be one of the 21 `TRPC_ERROR_CODES_BY_KEY` keys |
| TRPC-011 | new + checks | no | `new TRPCError({...})` must carry a `code` |
| TRPC-012 | new + argument | no | `new TRPCError()` needs its options object (dereferences `opts.cause`) |
| TRPC-013 | instance + argument | no | `t.createCallerFactory(router)` requires the router argument |
| TRPC-014 | instance + argument | no | `t.router({...})` needs a router record object (`Object.keys(input)`) |
| TRPC-015 | instance + argument | no | `t.mergeRouters(...routers)` takes router objects from one `initTRPC` instance |
| TRPC-016 | call + argument | no | `tracked(id, data)` rejects an empty / unusable SSE id |
| TRPC-017 | call + requireAwait | no | `resolveResponse()` returns `Promise<Response>` and must be awaited or returned |
| TRPC-018 | call + requireAwait | no | `callTRPCProcedure()` is async and must be awaited or returned |
| TRPC-019 | call + prohibit | no | `sse({ id, data })` is the deprecated alias of `tracked(id, data)` |

## Best-practice topics

| topic | entries | focus |
| --- | --- | --- |
| `core` | 6 | single `initTRPC` instance, typed root config, Fetch adapters, public entry points, type inference |
| `routers-and-procedures` | 6 | domain routers, reserved keys, merging, layered procedures, callers, lazy loading |
| `context-and-middleware` | 6 | `createContext`, derived `Context` type, authorization, `opts.next()`, chain ordering, metadata |
| `validation-and-transformers` | 6 | `.input()` / `.output()`, stacking, transformers on both sides, function parsers, binary bodies |
| `error-handling` | 6 | `TRPCError` codes and `cause`, `errorFormatter`, `.errors()`, `onError`, status helpers |
| `subscriptions-and-streaming` | 5 | async generators, `tracked()` ids, SSE options, cleanup, output validation |
| `v11-migration` | 5 | root transformer moved to the links + hydrator, `resolveResponse`, `getRawInput()`, removed form-data helpers |

Best practices render through the shared guide engine (`renderGuide` and
`renderTopicGuides`), so every entry id appears in the generated guide and in
the per-topic guide for its `topic`.

## Files

- `pack.json` — machine-readable pack (`format: 1`, `type: library`, name
  `trpc-server`, dependency `@trpc/server`, version `11.37.2`, `requires: {}`).
- `docs/evidence.md` — status, reasoning and pinned links for every rule id.
- `docs/sdk-contracts.md` — engine-independent inventory of 57 contracts that a
  reviewer can check against the pinned source without running the analyzer.

## Notes on scope

- No `manifest` block: `@trpc/server` 11.37.2 publishes no `engines` field, so
  the pack deliberately declares no Node-version rule.
- Citations use only current `trpc.io/docs/**` pages, the v11 repo docs under
  `www/v11/docs`, or pinned GitHub permalinks at
  `cc244082da130563811707d8d3bd0bbfef1c99dd`. Legacy versioned doc paths are
  never cited.

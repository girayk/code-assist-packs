# rxjs pack (v7)

Deterministic checks, production best practices and an engine-independent
SDK/API contract inventory for `rxjs`, pinned to **rxjs 7.8.2** (upstream
`ReactiveX/rxjs` commit `e5351d02e225e275ac0e497c7b66eaa5f0c88791`, resolved from
npm `gitHead` and verified against GitHub).

`rxjs` 7.8.2 declares no `engines` field, so this pack has no manifest rule.
Every deterministic check is an import, call-signature or argument contract
verified against the pinned `src/**` sources and, where one exists, the paired
upstream spec. See [evidence.md](evidence.md) for the rule ledger, the
smoke-test matrix and the engine-gap list, and
[sdk-contracts.md](sdk-contracts.md) for the full engine-independent contract
inventory (module surface, deprecations, multicasting and v7 semantics).

## Deterministic rules (11: 4 blocking, 7 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| RXJS-001 | call `pluck()` argument 0 | yes | `pluck()` requires at least one property name and throws `list of properties cannot be empty.` |
| RXJS-002 | call `timeout()` argument 0 | yes | `timeout()` requires a duration, date or configuration object (`No timeout provided.`). |
| RXJS-003 | call `timeoutWith()` argument 0 | yes | `timeoutWith()` requires a due time or date before the fallback. |
| RXJS-004 | call `timeoutWith()` argument 1 | yes | `timeoutWith()` requires the fallback observable (`No observable provided to switch to`). |
| RXJS-005 | call `defer()` argument 0 | yes | `defer()` requires an observable factory. |
| RXJS-006 | call `firstValueFrom()` argument 0 | yes | `firstValueFrom()` requires an observable source. |
| RXJS-007 | call `lastValueFrom()` argument 0 | yes | `lastValueFrom()` requires an observable source. |
| RXJS-008 | call `throwError()` argument 0 | no | Passing an error value instead of a factory is deprecated in v7. |
| RXJS-009 | import of `rxjs/Rx` | yes | The `rxjs/Rx` import site was removed and is absent from the 7.8.2 exports map. |
| RXJS-010 | call `ajax()` argument 0 | no | `ajax()` with no argument throws `TypeError('url is required')` when subscribed. |
| RXJS-011 | import of `rxjs/operators` | no | Since 7.2 operators are preferred from `rxjs`; the `rxjs/operators` path is deprecated. |

The complete, engine-independent inventory of 59 catalogued rows (export
sites, deprecations, multicasting replacements and v7 semantics) is in
[sdk-contracts.md](sdk-contracts.md), including the engine gaps that the current
AST engine cannot express without false positives.

## Best practices (24 across 5 topics)

`core` renders inline in `guides/rxjs.md`; the other four topics render as
`guides/rxjs/<topic>.md` with a compact index in the main guide (topic-split
mode). Each entry gives concrete API names, defaults, a `checklist` and a short
`example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 5 | Import sites, teardown in `new Observable`, `pipe()` and custom operators, cold vs shared streams, pure operators. |
| subscriptions-and-leaks | 5 | Bounding subscriptions (`takeUntil`/`firstValueFrom`), `finalize`, `Subscription.add` returning void, one-shot conversion, completing Subjects. |
| flattening-and-concurrency | 5 | Choosing `switchMap`/`mergeMap`/`concatMap`/`exhaustMap`, concurrency caps, cancellation semantics for writes, flattening instead of nested `subscribe`, `exhaustMap`/`concatMap` usage. |
| error-handling-and-retries | 4 | `catchError` placement, `retry({ count, delay, resetOnSuccess })`, `throwError(factory)` and `config.onUnhandledError`, rethrowing decisions. |
| subjects-and-v7-deprecations | 5 | Subject variants, `share`/`connectable` replacing multicast/publish/refCount, `firstValueFrom`/`lastValueFrom` replacing `toPromise`, observer-object `subscribe`, deprecated scheduler/resultSelector/variadic arguments. |

## Scope boundaries

- Schedulers and marble testing are documented upstream and only referenced where
  a deprecation requires it.
- Framework bindings (`@angular/core` `async` pipe, `rxjs-hooks`, …) belong to
  their own packs; this pack covers the core library only.
- Interop APIs (`rxjs/fetch`, `rxjs/webSocket`) are referenced by name; their
  internal behaviour is not modelled as rules.

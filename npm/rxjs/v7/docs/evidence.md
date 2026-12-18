# Release evidence for 7.8.2

The [npm release metadata](https://registry.npmjs.org/rxjs/7.8.2) records `gitHead` `e5351d02e225e275ac0e497c7b66eaa5f0c88791`, and the [upstream tag `7.8.2`](https://github.com/ReactiveX/rxjs/tree/7.8.2) points at the same commit. The `rxjs` package declares no `engines` field, so the pack has no manifest rule.

| Rule | Status | Evidence |
| --- | --- | --- |
| RXJS-001 | Paired | `pluck()` throws when no property is given. The upstream spec asserts the error. [Source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/pluck.ts#L89-L93) and [upstream test](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/spec/operators/pluck-spec.ts#L126-L130). |
| RXJS-002 | Document | The operator destructures its configuration and rejects a missing timeout. No upstream spec covers the empty call. [Source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321). |
| RXJS-003 | Document | Without a due time or date, `timeoutWith()` throws `TypeError('No timeout provided.')`. [Source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeoutWith.ts#L105-L108). |
| RXJS-004 | Document | Without a fallback observable, `timeoutWith()` throws `TypeError('No observable provided to switch to')`. [Source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeoutWith.ts#L99-L103). |
| RXJS-005 | Document | `defer()` calls the factory on subscription. A missing factory is delivered as `TypeError: observableFactory is not a function` to the subscriber's error handler (or reported as unhandled). [Source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56). |
| RXJS-006 | Document | `firstValueFrom()` subscribes to its source inside the promise executor, so a missing source rejects the promise with a `TypeError`. [Source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75). |
| RXJS-007 | Document | `lastValueFrom()` behaves like `firstValueFrom()`: a missing source rejects the promise. [Source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76). |
| RXJS-008 | Document | Passing an error value instead of a factory is deprecated in RxJS 7 and still works. The rule is advisory. [Source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108). |

### Scope and examples

The snippets use named imports from `rxjs`. `readValue()` stands in for an opaque application value, and `condition` for an unknown boolean.

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| pluck | `pluck()` | `pluck('name')` | `pluck(condition ? 'name' : undefined)` |
| timeout | `timeout()` | `timeout(1000)` | `timeout(condition ? 1000 : undefined)` |
| timeoutWith due | `timeoutWith(undefined, fallback)` | `timeoutWith(1000, fallback)` | `timeoutWith(condition ? 1000 : undefined, fallback)` |
| timeoutWith fallback | `timeoutWith(1000)` | `timeoutWith(1000, of(1))` | `timeoutWith(1000, condition ? of(1) : undefined)` |
| defer | `defer()` | `defer(() => of(1))` | `defer(condition ? () => of(1) : undefined)` |
| firstValueFrom | `firstValueFrom()` | `firstValueFrom(of(1))` | `firstValueFrom(condition ? of(1) : undefined)` |
| lastValueFrom | `lastValueFrom()` | `lastValueFrom(of(1))` | `lastValueFrom(condition ? of(1) : undefined)` |
| throwError | `throwError(new Error('x'))` | `throwError(() => new Error('x'))` | `throwError(condition ? factory : new Error('x'))` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| `fromEvent` target capability | The target must be an event target, a Node emitter, a jQuery object or array-like. The engine cannot prove those capabilities from an arbitrary expression. [Runtime rejection](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/fromEvent.ts#L286-L289) with [upstream test](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/spec/observables/fromEvent-spec.ts#L183-L191). |
| `elementAt` negative index | The operator rejects a negative index, but the selector contract cannot compare a number against zero. [Source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/elementAt.ts#L62-L65). |
| `take()` and `takeLast()` | The v7 migration guide says a missing count throws, but the 7.8.2 implementation treats it as an empty or full buffer instead. Re-check before adding a rule. |
| Operator function arguments | `map`, `filter`, `switchMap`, `mergeMap`, `reduce` and similar operators accept a missing function and fail only when a value arrives. The engine needs per-emission evidence to separate them from valid calls. |

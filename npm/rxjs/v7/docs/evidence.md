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

| RXJS-009 | Prohibit (blocking) | `rxjs/Rx` is no longer a valid import site ([breaking-changes.md](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/deprecations/breaking-changes.md#L36-L36)) and the 7.8.2 exports map only lists `.`, `./ajax`, `./fetch`, `./operators`, `./testing`, `./webSocket`, `./internal/*` and `./package.json` ([package.json](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/package.json#L17-L68)), so both `import … from 'rxjs/Rx'` and `require('rxjs/Rx')` fail module resolution. |
| RXJS-010 | Document (advisory) | `ajax()` builds the config and throws `TypeError('url is required')` at subscribe time when no `url` is present ([ajax.ts](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/ajax/ajax.ts#L310-L314)). No upstream spec asserts the message, so the rule is advisory: argument 0 with `present`, which only fires on a zero-argument call. |
| RXJS-011 | Document (advisory) | Since 7.2 the documented operator import site is `'rxjs'` and `'rxjs/operators'` is deprecated, kept only for a handful of old operators ([importing.md](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)). The module is still exported in 7.8.2, so the prohibition is advisory: any import from `rxjs/operators`. `since` is 7.2.0: `rxjs` 7.1.0 does not export the operators. |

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

## Best practices coverage

The 24 best-practice entries (`RXJS-BP-001..024`) cover the five topics listed in
README.md; every entry cites pinned `docs_app/content/**` pages (or `src/**`
sources) that exist in the checkout. Import-site, deprecation and cancellation
claims additionally point at the 6-to-7 change summary and the deprecation guides
that ship with the repository.

## Additional engine gaps (new rules)

| Contract | Why the current engine cannot check it | Pinned source |
| --- | --- | --- |
| `fromEvent(target, eventName)` invalid target | The target must be a DOM target, Node emitter, jQuery-like object or array-like; the check inspects `addEventListener`/`on`/`addListener` members at runtime and an object literal can legitimately satisfy it. [Runtime throw](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/fromEvent.ts#L285-L290) with [upstream spec](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/spec/observables/fromEvent-spec.ts#L183-L192). | `src/internal/observable/fromEvent.ts` |
| `from(primitive)` invalid ObservableInput | Strings are valid inputs (iterables), numbers/booleans/null are not; the engine has no "primitive literal" argument test, and a string test would false-positive on valid `from('abc')`. [innerFrom throw](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/innerFrom.ts#L41-L41) and [string source spec](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/spec/observables/from-spec.ts#L207-L230). | `src/internal/observable/innerFrom.ts` |
| `fromEvent`/`take`/`takeLast` count checks | `take(count)` returns `EMPTY` for `count <= 0` and `takeLast()` has no throw in 7.8.2 even though the v7 migration guide describes runtime errors. No rule is invented. [take source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/take.ts#L48-L51). | `src/internal/operators/take.ts` |
| Deprecated operator provenance (`multicast`, `publish*`, `refCount`, `pluck`, positional `subscribe`) | Deprecation is a `@deprecated` JSDoc marker, not a runtime throw; the engine can only inspect call shapes. Documented as RXJS-BP-021/RXJS-BP-023 and contract rows instead. | `src/index.ts#L156-L193` |

## Skipped (runtime-only / silent / doc-only)

- Scheduler arguments, result selectors and variadic `combineLatest`/`forkJoin` arguments are deprecated but still functional; flagging them would produce advisory noise without a rejection surface (RXJS-BP-024).
- `Subject` state errors (`ObjectUnsubscribedError` after `unsubscribe()`) depend on runtime state, not on call shape.
- `TestScheduler` marble-diagram validation errors depend on string contents.
- `elementAt(negative)` throws `ArgumentOutOfRangeError`, but the value model does not evaluate unary minus literals (see the deferred table above).

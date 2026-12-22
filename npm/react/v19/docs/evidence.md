# react evidence

The [npm release 19.3.1](https://registry.npmjs.org/react/19.3.1) records `gitHead` `61aa00df822d0eb76d0362eb8b6fdd3527693efe`. The GitHub tag `v19.3.1` resolves to the same commit. The downloaded tarball matched the npm SHA-512 integrity value.

Selectors share IDs across equivalent import forms. Presence checks accept opaque supplied expressions. Shape checks keep an indeterminate value unresolved. Removal rules target resolved call origins and use the official release or migration note with the published export surface.

## Rule evidence

| Rule | Status | Evidence |
| --- | --- | --- |
| REACT-001 | Paired | The test renders elements created with undefined and null types and asserts the resulting invalid-type errors. The check observes the presence of the type. [Renderer rejection](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiber.js#L683-L720). [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624). [Upstream test](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/__tests__/ReactElementValidator-test.internal.js#L253-L345). |
| REACT-002 | Paired | The test asserts that null and undefined both throw. The check observes the presence of the element. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775). [Upstream test](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/__tests__/ReactElementClone-test.js#L383-L395). |
| REACT-003 | Hold | The test asserts development console diagnostics for missing and null inputs. The call still returns a memo wrapper. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29). [Upstream test](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/__tests__/ReactMemo-test.js#L376-L390). |
| REACT-004 | Document | The release notes record the removal, and the published React entry point omits the factory. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L302-L307). |
| REACT-005 | Document | The reference requires the context value created by createContext. A Provider or Consumer is a separate value. [Source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41). |
| REACT-006 | Document | The reference describes resource reads and the release reconciler rejects nullish resources. [Source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14). |
| REACT-007 | Document | The reference requires a loader. React calls it on first initialization of the lazy component. [Source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39). |
| REACT-008 | Hold | The test asserts development diagnostics for omitted and null render callbacks. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29). [Upstream test](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/__tests__/forwardRef-test.js#L79-L94). |
| REACT-009 | Document | The reference specifies an immediately invoked action. The implementation reports an exception if invocation fails. [Source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48). |
| REACT-010 | Hold | The server wrapper invokes the callback when needed. The client implementation returns the supplied value. [Source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55). |
| REACT-011 | Document (advisory) | The reference requires a reducer. Queued updates call it with the state and action. [Source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43). |
| REACT-012 | Document (advisory) | The reference requires a reducer action. Dispatch invokes it with the previous state and the submitted payload. [Source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44). |
| REACT-013 | Document | The reference requires subscribe and the client renderer calls it when setting up the subscription. [Source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48). |
| REACT-014 | Document | The reference requires getSnapshot. The client renderer calls it to read the current state. [Source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48). |
| REACT-015 | Hold | Development builds diagnose a missing handle factory. The caller may pass a null ref. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870). |
| REACT-016 | Blocking | React calls the callback when the component mounts, so a value that is not a function throws. Each effect wrapper also reports a development diagnostic for a nullish callback. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactHooks.js#L87-L133). Reproduced with the published release. |
| REACT-017 | Document | The reference requires the calculation. The implementation invokes it during mounting. [Source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53). |
| REACT-018 | Hold | The development dispatcher warns when a dependency list is supplied but is not an array; `null` and `undefined` are accepted. The test asserts the warning for string, number and object lists of `useEffect`, `useLayoutEffect`, `useMemo` and `useCallback`. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349). [Upstream test](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/__tests__/ReactHooks-test.internal.js#L628-L708). |

## Release and implementation references

- [React npm manifest](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/package.json#L1-L10)
- [Public React entry point](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/index.js#L27-L77)
- [Release notes for createFactory](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L302-L307)
- [Context argument at the Hook entry point](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactHooks.js#L53-L64)
- [Unsupported resource rejection](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L1159-L1179)
- [Lazy loader invocation](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactLazy.js#L82-L94)
- [Transition action invocation](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactStartTransition.js#L73-L97)
- [Server cache wrapper](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactCacheImpl.js#L55-L71)
- [Client cache fallback](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactCacheClient.js#L12-L24)
- [Reducer invocation](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L1524-L1540)
- [Action dispatch](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2210-L2224)
- [Store subscription](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L1892-L1901)
- [Store snapshot read](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L1664-L1681)
- [Handle factory and optional dependencies](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useImperativeHandle.md#L39-L45)
- [Nullable dependency list validation](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349)
- [Dependency list warning test](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/__tests__/ReactHooks-test.internal.js#L628-L708)
- [Callback storage without a runtime type check](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2923-L2932)
- [Memo calculation on mount](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2944-L2955)

## Deferred (needs engine or evidence support)

| Area | Remaining work |
| --- | --- |
| Dependency contents | The check validates only that a supplied dependency list is an array. Element stability and exhaustive dependency lists need a separate analysis. |
| useCallback value | The runtime stores and returns the supplied value without rejecting nullish inputs. Callback callability and Hook order need separate analysis. |
| Component and resource shape | Resolve component identity, thenables, context objects, Hook call sites, and custom Hooks. |

## Upstream contract audit (pinned SHA)

Full-source scan at `61aa00df822d0eb76d0362eb8b6fdd3527693efe` covered every `throw new` / `console.error` / invariant in `packages/react/src` and the paired `toThrow` / `toErrorDev` tests.

Upgraded rules: REACT-007, REACT-008, REACT-009, REACT-010, REACT-011, REACT-012, REACT-013, REACT-014, REACT-015, REACT-016 and REACT-017 moved from a `present` contract to a `function` contract. Each of these parameters is documented as a callback and is invoked by the runtime, so a supplied non-function value crashes (`TypeError`) while a function value passes. The `function` test keeps opaque supplied expressions unresolved and still rejects missing/nullish arguments, so the existing valid/violating/unresolved examples remain correct. REACT-001, REACT-002, REACT-003, REACT-005 and REACT-006 stay `present` because their arguments are elements, components, contexts or resources rather than callbacks.

### Added rules

| Rule | Status | Evidence |
| --- | --- | --- |
| REACT-019 | Paired | `Children.only` throws unless `isValidElement(children)`; the test asserts the throw for null and undefined children. The `present` contract catches the nullish cases. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L455-L462). [Upstream test](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/__tests__/onlyChild-test.js#L41-L51). |
| REACT-020 | Hold | `Children.map` and `Children.forEach` invoke the second argument as a callback (`func.call` / `forEachFunc.apply`); a non-function value throws `TypeError`. No upstream test asserts the non-function callback, so the rule is advisory. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381). |

## Engine gap audit (Bucket B)

Real runtime failures that the current engine cannot express. Each row cites the pinned source and the minimal generic primitive needed.

| Missing primitive | Real failure (pinned source) | Impact | Minimal engine change |
| --- | --- | --- | --- |
| Class-heritage `this` receiver | `Component.prototype.setState` throws for a partial state that is not object/function/null. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactBaseClasses.js#L56-L67). | medium | `receiver()` in `src/sites.ts` resolves identifiers and declarations but not `ThisExpression`; resolve `this` inside a class that extends `Component`/`PureComponent` to the react instance origin so an instance `argumentContract` can inspect `setState` arguments. |
| JSX attribute string-literal rejection | String refs are rejected (`String refs are no longer supported.`). [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L810). | medium | `checks` in `src/fields.ts` supports `nonEmptyString`/`function`/`present`/`array`/`absent`/`oneOf` but no `notString`; add a `notString` expect for the JSX `ref` attribute (argumentContract is not allowed on `jsx`). |
| React-element / child shape | `Children.only` throws for non-element children (strings, arrays, plain objects). [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L455-L462). `Children.map` throws for object children. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L334-L344). | low | Add an `isValidElement`-style element-shape test to `argumentContract`; `present` only catches nullish values. |
| Execution-context tracking | A `useEffectEvent` function throws when called during rendering. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2754-L2761). `addTransitionType` warns outside a `startTransition` callback. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactTransitionType.js#L31-L44). | medium | Track the enclosing execution context (render phase vs effect, transition scope) so a selector can reject calls in the wrong context. |
| Build-environment conditional | `act` throws in production builds. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactAct.js#L252). | low | Make the dev/prod build flag visible to selectors so a rule can apply only to production code. |

## Skipped candidates (Bucket C)

- `startGestureTransition` and other `unstable_*` / experimental exports: their throws are internal feature-flag guards, not stable public contracts. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactStartTransition.js#L121-L139).
- `Children.count` and `Children.toArray` accept nullish children and never reject an argument.
- `useRef` has no missing-initial-value runtime or development check in this release.
- `useId`, `useDebugValue`, `useOptimistic`, `useDeferredValue` and `cacheSignal` perform no argument rejection.
Smoke-test note: REACT-019 and REACT-020 now resolve through the default import (`React.Children.only` / `React.Children.map` / `React.Children.forEach`) as well as the named `Children` and namespace forms, following the engine's recursive nested default-member call-origin support. The violating, valid and unresolved outcomes were verified for every rule (selector contracts, prohibit rules, requireAwait handling and manifest Node-range declarations).

## Best-practice evidence basis

- The 59 `bestPractices` entries were read out of the archived React 19 documentation at the pinned commit `61aa00df822d0eb76d0362eb8b6fdd3527693efe`: the Rules of React reference (`https://react.dev/reference/rules.md`, `https://react.dev/reference/rules/components-and-hooks-must-be-pure.md`, `https://react.dev/reference/rules/rules-of-hooks.md`, `https://react.dev/reference/rules/react-calls-components-and-hooks.md`).
- API reference pages for every API named in the practices: `https://react.dev/reference/react/useActionState.md`, `https://react.dev/reference/react/useEffectEvent.md`, `https://react.dev/reference/react/useDeferredValue.md`, `https://react.dev/reference/react/Suspense.md`, `https://react.dev/reference/react/StrictMode.md`, `https://react.dev/reference/react/forwardRef.md`, `https://react.dev/reference/react/useRef.md`, `https://react.dev/reference/react/useSyncExternalStore.md`, `https://react.dev/reference/react/Component.md`, `https://react.dev/reference/react/use.md`, `https://react.dev/reference/react/useTransition.md`, `https://react.dev/reference/react/useOptimistic.md`, `https://react.dev/reference/react/cache.md`, `https://react.dev/reference/react/Activity.md`, `https://react.dev/reference/react/legacy.md`.
- react-dom pages for the DOM-facing practices: `https://react.dev/reference/react-dom/components/form.md`, `https://react.dev/reference/react-dom/hooks/useFormStatus.md`, `https://react.dev/reference/react-dom/requestFormReset.md`, `https://react.dev/reference/react-dom/components/common.md`, `https://react.dev/reference/react-dom/client/createRoot.md`, `https://react.dev/reference/react-dom/client/hydrateRoot.md`.
- Server Components pages: `https://react.dev/reference/rsc/server-components.md`, `https://react.dev/reference/rsc/use-client.md`, `https://react.dev/reference/rsc/use-server.md`, `https://react.dev/reference/rsc/server-functions.md`.
- Learn guides: `https://react.dev/learn/keeping-components-pure.md`, `https://react.dev/learn/rendering-lists.md`, `https://react.dev/learn/preserving-and-resetting-state.md`, `https://react.dev/learn/synchronizing-with-effects.md`, `https://react.dev/learn/you-might-not-need-an-effect.md`, `https://react.dev/learn/removing-effect-dependencies.md`, `https://react.dev/learn/separating-events-from-effects.md`, `https://react.dev/learn/choosing-the-state-structure.md`, `https://react.dev/learn/state-as-a-snapshot.md`, `https://react.dev/learn/queueing-a-series-of-state-updates.md`.
- Official lint documentation for the enforceable items: `https://react.dev/reference/eslint-plugin-react-hooks.md` and the `lints/*` pages (purity, immutability, exhaustive-deps, refs, static-components, set-state-in-effect, rules-of-hooks, error-boundaries, component-hook-factories).
- Pinned repository evidence for the React 19 removals and additions: [CHANGELOG.md](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L291-L345), [react-server export surface](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactServer.js#L43-L67), [package exports with the react-server condition](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/package.json#L24-L43).

## Added rules (this pass)

| Rule | Status | Evidence |
| --- | --- | --- |
| REACT-021 | Hold (advisory) | `hydrateRoot(container, initialChildren)` reports a missing second argument in development (`Must provide initial children as second argument to hydrateRoot.`); the upstream test calls `hydrateRoot(container)` and asserts the diagnostic. The `present` contract catches the omitted-children call while `hydrateRoot(container, <App />)` and opaque expressions stay valid. The diagnostic is development-only and production builds do not reject the call, so the rule is published as an advisory, matching the other development-diagnostic rules in this pack (REACT-003, REACT-008, REACT-015, REACT-018). [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L287-L294). [Upstream test](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/__tests__/ReactDOMRoot-test.js#L395-L401). |
| REACT-022 | Document | The reference documents `useEffectEvent(callback)` where the callback is the Effect Event logic, and the entry point forwards it to `dispatcher.useEffectEvent` with no nullish guard; a missing or non-function callback throws when the returned Effect Event is invoked. No upstream test asserts the missing callback, so the rule pairs the Hook signature with the entry point. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactHooks.js#L218-L223). [Reference](https://react.dev/reference/react/useEffectEvent.md). |

## Deferred contract candidates

| Contract | Why it was not turned into a rule |
| --- | --- |
| `useSyncExternalStore` without `getServerSnapshot` while hydrating ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L1656-L1664)) | The throw is gated on `getIsHydrating()`, so a client-only call is legitimate; a "third argument required" rule would be a false positive. |
| `createRoot`/`hydrateRoot` non-DOM container ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L177)) | Needs a DOM-node shape test that `argumentContract` does not provide, and opaque identifiers must stay unresolved. |
| Effect Event called during rendering ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2749-L2778)) and `useActionState` / `useOptimistic` dispatched outside an Action | Depend on the enclosing execution context (render phase, transition scope) rather than on arguments. |
| `useFormStatus` called outside a `<form>` ancestor ([reference](https://react.dev/reference/react-dom/hooks/useFormStatus.md)) | Needs JSX ancestry analysis across component boundaries. |
| `use` called inside `try`/`catch` ([reference](https://react.dev/reference/react/use.md)) | `enclosing` is only available for `instance` selectors. |
| `propTypes`, `defaultProps`, `element.ref` and string refs removals ([release notes](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L291-L307)) | These are property assignments on arbitrary identifiers, not calls into the package; they need component-definition origin resolution. |
| `useOptimistic` non-function reducer ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2027-L2031)) | The runtime silently falls back to `basicStateReducer`; the optional argument must stay valid, which `argumentContract` cannot express (`allowMissing` exists only in `checks`). |
| Server/client boundary contracts ([reference](https://react.dev/reference/rsc/use-client.md)) | Depend on the bundler's `react-server` export condition and network serialization, which are invisible in a single file. |

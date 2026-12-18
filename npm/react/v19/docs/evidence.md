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
| REACT-011 | Document | The reference requires a reducer. Queued updates call it with the state and action. [Source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43). |
| REACT-012 | Document | The reference requires a reducer action. Dispatch invokes it with the previous state and the submitted payload. [Source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44). |
| REACT-013 | Document | The reference requires subscribe and the client renderer calls it when setting up the subscription. [Source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48). |
| REACT-014 | Document | The reference requires getSnapshot. The client renderer calls it to read the current state. [Source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48). |
| REACT-015 | Hold | Development builds diagnose a missing handle factory. The caller may pass a null ref. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870). |
| REACT-016 | Hold | Each effect wrapper reports a development diagnostic for a nullish callback. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactHooks.js#L87-L133). |
| REACT-017 | Document | The reference requires the calculation. The implementation invokes it during mounting. [Source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53). |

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
- [Callback storage without a runtime type check](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2923-L2932)
- [Memo calculation on mount](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2944-L2955)

## Deferred (needs engine or evidence support)

| Area | Remaining work |
| --- | --- |
| Hook dependencies | The runtime treats omission, undefined, and null alike. The current array predicate accepts omitted or undefined inputs with allowMissing and rejects null. Wait for a null-aware shape predicate before checking these dependencies. |
| useCallback value | The runtime stores and returns the supplied value without rejecting nullish inputs. Callback callability and Hook order need separate analysis. |
| Component and resource shape | Resolve component identity, thenables, context objects, Hook call sites, and custom Hooks. |

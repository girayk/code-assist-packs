# Redux Toolkit

The [pack](../pack.json) pins **@reduxjs/toolkit 2.16.0** at its npm provenance commit `78e9a12f1176e2eace65731f76f9ef7168e881cb` ([package manifest](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/package.json#L1-L4)). The package manifest declares **no `engines` field**, so this pack carries no manifest engine rule; its optional peers are `react`/`react-redux` ([peerDependencies](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/package.json#L254-L258)) and it depends on `redux`, `redux-thunk`, `reselect` and `immer` ([dependencies](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/package.json#L246-L253)).

## Deterministic checks (15 rules)

**Blocking (7)**

| Rule | Contract |
| --- | --- |
| RTK-001 | `configureStore` requires a `reducer` option; a missing or invalid value throws. |
| RTK-002 | `configureStore` `middleware` must be a callback, never a plain array (throws). |
| RTK-003 | `configureStore` `enhancers` must be a callback, never a plain array (throws). |
| RTK-004 | `createSlice` `extraReducers` must be a builder callback; the v1 object notation was removed and throws. |
| RTK-005 | `createReducer`'s second argument must be a builder callback; the v1 action-map object was removed and throws. |
| RTK-006 | Standalone `getDefaultMiddleware()` was removed in v2; the import resolves to `undefined` and the call throws. |
| RTK-007 | `getType()` was removed in v2; use `actionCreator.type` instead. |

**Advisory (8)**

| Rule | Contract |
| --- | --- |
| RTK-008 | `createSlice` requires a non-empty `name` (throws when falsy). |
| RTK-009 | `createSlice` `initialState` must not be left `undefined` (dev-mode console error). |
| RTK-010 | `createSlice` `reducers` is required in the v2 types; omitting it yields an empty case-reducer map. |
| RTK-011 | `createAsyncThunk`'s first argument is a non-empty `typePrefix` string (type contract, not validated at runtime). |
| RTK-012 | `createAsyncThunk`'s second argument must be the `payloadCreator` function (type contract; only fails when dispatched). |
| RTK-013 | `createApi` requires both `baseQuery` and `endpoints`; a missing `endpoints` throws while the API is created. |
| RTK-014 | `configureStore` options accept only `reducer`, `middleware`, `devTools`, `duplicateMiddlewareCheck`, `preloadedState`, `enhancers`. |
| RTK-015 | `configureStore` `devTools` must be a boolean or a DevTools options object. |

Each blocking rule is backed by an upstream removal or by a runtime throw with a paired upstream rejection test. Rules whose throw has no upstream test stay advisory. See [evidence.md](evidence.md) for the per-rule proof and [sdk-contracts.md](sdk-contracts.md) for the full contract inventory.

## Best practices (36 entries, 7 topics)

`core` (5, rendered inline), `store-and-typescript` (5), `slices-and-immer` (5), `async-thunks` (5), `rtk-query-and-caching` (6), `selectors-and-normalization` (5), `v2-migration` (5). Each entry carries a source URL, a severity, an `appliesTo` scope, a `when` trigger, a concrete `ts`/`tsx` example and an implementation checklist. Topics above the inline threshold are split into per-topic guides when the pack is rendered into a release guide.

## Scope notes

- Only the 2.16.0 source tree and the archived documentation set are cited (`packages/toolkit/src/**`, `docs/**`, and the redux.js.org pages for the toolkit).
- The `v8-*`/v1-era API surface is referenced only where the v2.0 migration guide documents a removal or a behaviour change.
- React is the only supported view layer in this pack: RTK Query examples use `@reduxjs/toolkit/query/react` and React Redux hooks. No other framework adapter is cited.
- Engine gaps (contracts that cannot be expressed as zero-false-positive selectors) are listed at the end of [sdk-contracts.md](sdk-contracts.md).

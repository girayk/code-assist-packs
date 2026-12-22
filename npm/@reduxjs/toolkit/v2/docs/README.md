# Redux Toolkit

The [pack](../pack.json) pins **@reduxjs/toolkit 2.16.0** at its npm provenance commit `78e9a12f1176e2eace65731f76f9ef7168e881cb` ([package manifest](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/package.json#L1-L4)). The package manifest declares **no `engines` field**, so this pack carries no manifest engine rule; its optional peers are `react`/`react-redux` ([peerDependencies](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/package.json#L254-L258)) and it depends on `redux`, `redux-thunk`, `reselect` and `immer` ([dependencies](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/package.json#L246-L253)).

## Deterministic checks (16 rules)

**Blocking (9)**

| Rule | Contract |
| --- | --- |
| RTK-001 | `configureStore` requires a `reducer` option; a missing or invalid value throws. |
| RTK-002 | `configureStore` `middleware` must be a callback, never a plain array (throws outside production builds). |
| RTK-003 | `configureStore` `enhancers` must be a callback, never a plain array (throws outside production builds). |
| RTK-004 | `createSlice` `extraReducers` must be a builder callback; the v1 object notation was removed and throws when the reducer first runs (outside production builds). |
| RTK-005 | `createReducer`'s second argument must be a builder callback; the v1 action-map object was removed and throws. |
| RTK-006 | Standalone `getDefaultMiddleware()` was removed in v2; an ES module import fails, and with `require()` the call throws. |
| RTK-007 | `getType()` was removed in v2; use `actionCreator.type` instead. |
| RTK-008 | `createSlice` requires a non-empty `name`; a missing or falsy name throws. |
| RTK-013 | `createApi` requires an `endpoints` callback; without one it throws while the API is created. |

**Advisory (7)**

| Rule | Contract |
| --- | --- |
| RTK-009 | `createSlice` `initialState` must not be left `undefined`: in a reducer map the store cannot be created; as the root reducer the slice runs with undefined state. |
| RTK-010 | `createSlice` `reducers` is required in the v2 types; omitting it yields an empty case-reducer map. |
| RTK-011 | `createAsyncThunk`'s first argument is a non-empty `typePrefix` string (type contract, not validated at runtime). |
| RTK-012 | `createAsyncThunk`'s second argument must be the `payloadCreator` function (type contract; without it every dispatch ends in a rejected action). |
| RTK-014 | `configureStore` options accept only `reducer`, `middleware`, `devTools`, `duplicateMiddlewareCheck`, `preloadedState`, `enhancers`. |
| RTK-015 | `configureStore` `devTools` must be a boolean or a DevTools options object. |
| RTK-016 | An endpoint with a `query` needs the `baseQuery` of its API; only `queryFn` endpoints work without it. |

Each blocking rule was reproduced with the 2.16.0 package. RTK-002, RTK-003 and RTK-004 fail in development, in tests and when `NODE_ENV` is not set; a production build skips these three checks. See [evidence.md](evidence.md) for the per-rule proof and [sdk-contracts.md](sdk-contracts.md) for the full contract inventory.

## Best practices (36 entries, 7 topics)

`core` (5, rendered inline), `store-and-typescript` (5), `slices-and-immer` (5), `async-thunks` (5), `rtk-query-and-caching` (6), `selectors-and-normalization` (5), `v2-migration` (5). Each entry carries a source URL, a severity, an `appliesTo` scope, a `when` trigger, a concrete `ts`/`tsx` example and an implementation checklist. Topics above the inline threshold are split into per-topic guides when the pack is rendered into a release guide.

## Scope notes

- Only the 2.16.0 source tree and the archived documentation set are cited (`packages/toolkit/src/**`, `docs/**`, and the redux.js.org pages for the toolkit).
- The `v8-*`/v1-era API surface is referenced only where the v2.0 migration guide documents a removal or a behaviour change.
- React is the only supported view layer in this pack: RTK Query examples use `@reduxjs/toolkit/query/react` and React Redux hooks. No other framework adapter is cited.
- Engine gaps (contracts that cannot be expressed as zero-false-positive selectors) are listed at the end of [sdk-contracts.md](sdk-contracts.md).

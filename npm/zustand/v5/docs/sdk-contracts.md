# zustand v5 — SDK & API contract inventory (engine-independent)

Pinned: **zustand 5.1.0**, upstream `pmndrs/zustand` @
`9fed2eb2f3af672da9f7bf694b996df3831fc207` (resolved from the lightweight tag
`v5.1.0`).

This is a complete, engine-independent inventory of published API contracts,
runtime throws, v4 removals and breaking behaviour changes in the zustand 5 line.
It is written for the engine team to implement checks in parallel and for AI
agents to avoid real bugs. **No contract here was dropped or censored because of
what the current AST engine supports.** Every permalink was verified against the
pinned checkout (path exists, anchor in range).

Severity legend: **throw** = runtime exception; **removed** = symbol no longer
exported or accepted; **deprecated** = still works but not recommended;
**behavior** = silent behaviour change; **API** = documented contract not
enforced at runtime.

Mapping: rows covered by a deterministic rule name the rule id (`ZUSTAND-00x`);
the rest are candidates with the engine gap recorded in [evidence.md](evidence.md).

## A. Entry points and package surface

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 1 | Entry point re-exports vanilla + react named exports only | `import { create } from 'zustand'` | API: no default export (ZUSTAND-002) | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/index.ts#L1-L2 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L27-L44 |
| 2 | Default export removed | `import create from 'zustand'` | removed: resolves to undefined and throws when called (ZUSTAND-002) | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/migrations/migrating-to-v5.md · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/index.ts#L1-L2 |
| 3 | `zustand/vanilla` exports `createStore` (and types) | `import { createStore } from 'zustand/vanilla'` | API: React-free store factory | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L99-L100 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/apis/create-store.md |
| 4 | `zustand/shallow` exports `shallow` and `useShallow` | `import { useShallow } from 'zustand/shallow'` | API: v4 import path kept as a re-export | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/shallow.ts#L1-L2 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/apis/shallow.md |
| 5 | `zustand/react/shallow` also exports `useShallow` | `import { useShallow } from 'zustand/react/shallow'` | API: canonical path used by the migration guide | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react/shallow.ts#L4-L12 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/hooks/use-shallow.md |
| 6 | `zustand/traditional` exports `createWithEqualityFn` and `useStoreWithEqualityFn` | `import { createWithEqualityFn } from 'zustand/traditional'` | API: requires the `use-sync-external-store` peer dependency | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/traditional.ts#L1-L12 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/traditional.ts#L55-L88 |
| 7 | `zustand/middleware` exports the bundled middlewares | `import { persist, devtools, subscribeWithSelector, combine, redux } from 'zustand/middleware'` | API: `createJSONStorage` and `unstable_ssrSafe` are exported from the same entry | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/middleware.ts#L1-L17 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/middlewares/persist.md |
| 8 | Wildcard subpath export map | `zustand/middleware/immer`, `zustand/react/shallow` | API: `./*` maps to both CJS and ESM builds | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L27-L44 |

## B. Store creation and updates

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 9 | `create(initializer)` or curried `create<T>()(initializer)` | `const useStore = create<State>()((set) => ({ … }))` | throw: truthy non-function initializer throws `createState is not a function` (ZUSTAND-004 advisory) | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/apis/create.md |
| 10 | `create` ignores a second equality argument | `create(initializer, shallow)` | removed: custom equality function dropped in v5 (ZUSTAND-003 advisory) | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L51 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/migrations/migrating-to-v5.md |
| 11 | `createStore(initializer)` is curried the same way | `createStore<State>()((set) => ({ … }))` | throw: non-function initializer throws when the store is built (ZUSTAND-004) | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/apis/create-store.md |
| 12 | `setState(partial)` shallow-merges; `setState(fn)` receives the current state | `store.setState((s) => ({ count: s.count + 1 }))` | API: new references are required for subscribers to notice changes | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L66-L74 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/learn/guides/updating-state.md |
| 13 | `setState(state, true)` replaces the whole state and needs a complete object | `store.setState({}, true)` | behavior: v5 type error / invalid state for partial replacement | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/migrations/migrating-to-v5.md · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/learn/guides/immutable-state-and-merging.md |
| 14 | Store api exposes `getState`, `getInitialState`, `subscribe`, `setState` | `const { getState, subscribe } = useStore` (bound store) | API: `create` attaches the api to the hook object | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L9-L14 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L39-L42 |
| 15 | `getInitialState()` returns the state produced by the initializer | `useStore.setState(useStore.getInitialState(), true)` | API: canonical reset source in v5 | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L85-L96 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/learn/guides/how-to-reset-state.md |

## C. React hooks and selectors

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 16 | Bound hook returns the whole state without a selector | `const state = useStore()` | API: subscribes to every change; prefer atomic selectors | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L39-L42 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/learn/guides/prevent-rerenders-with-use-shallow.md |
| 17 | Selector results are compared with `Object.is` | `useStore((s) => ({ a: s.a, b: s.b }))` | behavior: new references every call cause re-render loops in v5 | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L26-L37 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/migrations/migrating-to-v5.md |
| 18 | `useStore(api, selector?)` requires the store api | `useStore()` | throw: `api.subscribe` on undefined during render (ZUSTAND-005 advisory) | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L17-L37 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/hooks/use-store.md |
| 19 | `useShallow(selector)` memoises by shallow comparison | `useStore(useShallow((s) => ({ a: s.a })))` | throw: non-function selector throws on next render (ZUSTAND-006 advisory); warn: unstable nesting | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react/shallow.ts#L4-L12 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/hooks/use-shallow.md |
| 20 | `shallow(a, b)` compares Maps/Sets and plain objects/arrays one level deep | `shallow({ a: 1 }, { a: 1 })` | API: the default equality used by `useShallow` | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/apis/shallow.md · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/learn/guides/prevent-rerenders-with-use-shallow.md |
| 21 | `createWithEqualityFn(initializer, defaultEqualityFn?)` | `createWithEqualityFn<State>()((set) => ({ … }), shallow)` | API: replacement for `create`'s removed second argument | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/traditional.ts#L55-L88 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/apis/create-with-equality-fn.md |
| 22 | `useStoreWithEqualityFn(api, selector, equalityFn?)` | `useStoreWithEqualityFn(store, (s) => s, shallow)` | API: hook-level equality function through `useSyncExternalStoreWithSelector` | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/traditional.ts#L21-L45 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/hooks/use-store-with-equality-fn.md |
| 23 | `store.subscribe(listener)` returns an unsubscribe function | `const unsub = useStore.subscribe((s) => console.log(s)); unsub()` | API: fires on every state change | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L88-L93 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/apis/create-store.md |

## D. Middleware

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 24 | `subscribeWithSelector` adds selector-based subscribe | `store.subscribe((s) => s.bears, listener, { fireImmediately: true })` | API: without the middleware `subscribe` only accepts a listener | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/middleware.ts#L7-L7 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/middlewares/subscribe-with-selector.md |
| 25 | `devtools(initializer, options?)` connects Redux DevTools | `devtools(initializer, { name: 'BearStore', enabled: import.meta.env.DEV })` | API: `enabled: false` disables instrumentation; action names come from the third `set` argument | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/middlewares/devtools.md · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/middlewares/devtools.md |
| 26 | `combine(state, actions)` builds an initializer from separate pieces | `create(combine({ bears: 0 }, { addBear: (set) => () => set((s) => ({ bears: s.bears + 1 })) }))` | API: `state` must be an object; cannot be mixed with `StateCreator` slices | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/middlewares/combine.md |
| 27 | `redux(reducer, initialState)` adapts a reducer | `create(redux(reducer, initialState))` | API: `store.dispatch` is added; slices pattern is not compatible | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/middlewares/redux.md |
| 28 | `immer(initializer, ...)` enables draft mutation | `immer((set) => ({ items: [], inc: (i) => set((s) => { s.items[i].qty += 1 }) }))` | API: changes `set`/`setState` to accept draft mutators; needs immer ≥ 9.0.6 | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/middlewares/immer.md · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/integrations/immer-middleware.md |
| 29 | Middleware mutator identifiers are typed in `StateCreator` | `persist<State, [], [['zustand/persist', State]]>((set) => …)` | API: keeps `get`/`set` and middleware-added store apis typed | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/learn/guides/advanced-typescript.md |
| 30 | `subscribe` listener receives `(state, prevState)` | `store.subscribe((state, prevState) => …)` | API: second argument added for selector-less subscriptions | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L9-L14 |
| 31 | Middleware composition order is significant | `devtools(persist(subscribeWithSelector(immer(initializer))))` | behavior: outermost middleware wraps the whole api; types must mirror the order | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/learn/guides/advanced-typescript.md |

## E. Persist middleware

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 32 | `persist(initializer, options)` options include `name`, `storage`, `partialize`, `version`, `migrate`, `skipHydration`, `onRehydrateStorage` | `persist(fn, { name: 'cart', partialize: (s) => ({ items: s.items }) })` | API: `name` is the storage key; missing it leaves the storage entry unnamed | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/middlewares/persist.md · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/integrations/persisting-store-data.md |
| 33 | `createJSONStorage(getStorage, options?)` wraps Web Storage / async storage | `storage: createJSONStorage(() => sessionStorage)` | API: returns undefined when the factory throws (for example `window` on the server) | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/middleware/persist.ts#L31-L41 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/integrations/persisting-store-data.md |
| 34 | Default storage is `createJSONStorage(() => window.localStorage)` | `persist(fn, { name: 'x' })` in an SSR process | behavior: storage resolves to undefined on the server instead of crashing | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/middleware/persist.ts#L178-L179 |
| 35 | v5 no longer writes the initial state at store creation | relying on `localStorage` having the entry right after `create` | behavior: removed in v5 (PR 2580); call `setState(getState())` first if needed | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/migrations/migrating-to-v5.md · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/middlewares/persist.md |
| 36 | The persist api is attached to the store (`store.persist`) | `useStore.persist.rehydrate()` / `clearStorage()` | API: typed through the persist mutator identifier | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/middleware/persist.ts#L401-L401 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/middlewares/persist.md |

## F. SSR, testing and the v4→v5 migration

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 37 | React 18 and TypeScript 4.5 are the minimum versions | `peerDependencies: react >=18`; TS 4.4 project | behavior: v5 requires React 18+ and TypeScript 4.5+ | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/migrations/migrating-to-v5.md · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L27-L44 |
| 38 | `use-sync-external-store >= 1.2.0` is a peer dependency of `zustand/traditional` | `createWithEqualityFn` without the package installed | cb error at build/module resolution: missing peer | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/migrations/migrating-to-v5.md · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/traditional.ts#L1-L12 |
| 39 | `unstable_ssrSafe` refuses server-side state writes | `create<T>()(ssrSafe(initializer))` on the server | throw: `Error('Cannot set state of Zustand store in SSR')` when a write happens during SSR | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/middleware/ssrSafe.ts#L6-L24 · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/middleware.ts#L16-L16 |
| 40 | One store per request in SSR; store factories instead of module singletons | module-level `create()` imported by server code | behavior: a module-level store is shared across requests; create per request | https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/learn/guides/ssr-and-hydration.md · https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/learn/guides/nextjs.md |

# Release evidence for 5.1.0

The pinned repository checkout is `pmndrs/zustand` @
`9fed2eb2f3af672da9f7bf694b996df3831fc207` (npm `zustand@5.1.0`, resolved from
the lightweight tag `v5.1.0`). All paths below are relative to the repository
root, and the downloaded package markdown pages live under `docs/`.

| Rule | Status | Evidence |
| --- | --- | --- |
| ZUSTAND-001 | Manifest | `package.json` declares `engines.node: ">=12.20.0"`. The check compares the declared semver range of the consumer manifest against this floor; a missing declaration is inapplicable and an unrecognised range is unresolved. [Source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91). |
| ZUSTAND-002 | Reproduced | `src/index.ts` only contains `export * from './vanilla.ts'` and `export * from './react.ts'`, and the v5 migration guide lists "Drop default exports". Node.js ESM rejects a default import (`does not provide an export named 'default'`), esbuild and Vite fail the build, and in CommonJS output the import is the module object, so calling it throws `TypeError` (`is not a function`). The selector matches call sites whose receiver comes from the default import. [Source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/index.ts#L1-L2) · [migration guide](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/migrations/migrating-to-v5.md). |
| ZUSTAND-003 | Document (advisory) | The `create` type in `src/react.ts` accepts only the state initializer (or none, for the curried overload) and `createWithEqualityFn` in `src/traditional.ts` is the replacement that takes a `defaultEqualityFn`. The v5 migration guide states "The `create` function in v5 does not support customizing equality function." A second argument is silently ignored, so the rule is advisory: `argumentContract` argument 1 with `notFunction` + `allowMissing` flags only definite function literals/identifiers resolved as closures. [Source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) · [source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/traditional.ts#L55-L88). |
| ZUSTAND-004 | Reproduced | `createStoreImpl` calls `createState(setState, getState, api)` unconditionally, so a truthy non-function initializer throws `TypeError` (`createState is not a function`); `createImpl` reaches the same path through `createStore`. Both exported factories are curried (`createState ? … : createStoreImpl`), so a missing or falsy first argument is valid. The rule uses `anyOf` with `function` (`allowMissing`, `allowNull`) and `oneOf` (`''`, `0`, `false`). [Source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) · [source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L53-L64). |
| ZUSTAND-005 | Reproduced | `useStore(api, selector?)` calls `React.useSyncExternalStore(api.subscribe, …)`, so a missing, `undefined` or `null` `api` throws `TypeError` (`Cannot read properties of undefined (reading 'subscribe')`) in a client render and in `renderToString`. `argumentContract` argument 0 with `present` is gap-free for identifiers. [Source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L26-L37). |
| ZUSTAND-006 | Document (advisory) | `useShallow(selector)` returns `(state) => { const next = selector(state); … }`; a non-function literal or missing argument is stored as `selector` and throws `TypeError` (`selector is not a function`) on the first render that uses it. An unused `useShallow({})` runs, so the rule stays advisory. [Source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react/shallow.ts#L4-L12). |

### Scope and examples

Rules operate on named imports from `zustand`, `zustand/vanilla`,
`zustand/shallow` and `zustand/react/shallow`. Every rule was smoke-tested
against the real `analyze()` engine with a violating fixture, a valid neighbour
and an unresolved/edge fixture (6 rules × 3 cases = 18 fixtures, plus 2 extra
violating variants, 20 total, all passing):

| Rule | Invalid input | Valid neighbour | Unresolved / edge input |
| --- | --- | --- | --- |
| ZUSTAND-001 | `engines: { node: "12.0.0" }` | `engines: { node: ">=20" }` | `engines: { node: "team-runtime" }` |
| ZUSTAND-002 | `import create from 'zustand'; create((set) => ({ n: 0 }))` | `import { create } from 'zustand'; create(...)` | `const factory = create` (reference, not call) |
| ZUSTAND-003 | `create((set) => ({ n: 0 }), (a, b) => a === b)` | `create((set) => ({ n: 0 }))`, `createWithEqualityFn(fn, (a, b) => a === b)` from `zustand/traditional` | `create(fn, shallow)` through an import |
| ZUSTAND-004 | `create('state')`, `createStore({ count: 0 })` | `create((set) => ({ n: 0 }))`, `create()((set) => ({ n: 0 }))`, `create(null)`, `create('')` | `create(initializer)` identifier |
| ZUSTAND-005 | `useStore()` | `useStore(api, (s) => s.count)` | `(useStore)(...args)` spread |
| ZUSTAND-006 | `useShallow()`, `useShallow({ a: 1 })` | `useShallow((state) => ({ a: state.a }))` | `useShallow(selector)` identifier |

## Engine gaps (contracts verified but not expressible without false positives)

| Contract | Why the current engine cannot check it | Pinned source |
| --- | --- | --- |
| Infinite render loop from selectors returning new references | The loop is a runtime consequence of `Object.is` result comparison during render; proving a selector allocates a fresh object/array needs return-value analysis across renders. Documented as ZUSTAND-BP-006/007. | [Source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L26-L37) |
| `store.setState(partial, true)` with an incomplete state | v5 made `replace: true` require the complete state at the type level; the runtime value is the caller's object and completeness depends on the state type, not syntax. | [Source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/migrations/migrating-to-v5.md) |
| `persist` no longer writing initial state at creation | Behaviour change (PR 2580, v4.5.5 and v5) observable only by inspecting storage after `create`; no call-site pattern. Documented as ZUSTAND-BP-023. | [Source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/docs/reference/migrations/migrating-to-v5.md) |
| `createWithEqualityFn` requiring the `use-sync-external-store` peer dependency | Dependency resolution spans `package.json` and the lockfile of the consumer; the pack has no manifest package rule for companion peer deps. Documented as ZUSTAND-BP-008. | [Source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/traditional.ts#L1-L12) |
| `ssrSafe` throwing `Cannot set state of Zustand store in SSR` | The throw depends on `typeof window === 'undefined'` at runtime (or the `isSSR` option), not on the call site. Documented as ZUSTAND-BP-024 and contract row 39. | [Source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/middleware/ssrSafe.ts#L6-L24) |
| Default import used as a value (not called) | `call` selectors match call sites; a bare `const factory = create` reference is not flagged and stays a documented edge case. | [Source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/index.ts#L1-L2) |
| Equality function passed to the bound hook, `useStore(selector, shallow)` | The v4 form is ignored in v5. The receiver is the result of `create`, and the call is valid with a primitive selector. Documented as ZUSTAND-BP-008. | [Source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L53-L61) |
| Vanilla store passed to `create` | `create(vanillaStore)` worked in v4 and throws in v5; the argument is the result of a call, so ZUSTAND-004 is unresolved. | [Source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) |

## Skipped (runtime-only / silent / false-positive risk)

- `create()` with no arguments returns the curried factory, so it is valid and deliberately not flagged.
- `devtools` options: unknown keys are passed to the browser extension, so `allowedKeys` would flag valid configuration. `subscribeWithSelector`, `combine` and `redux` have no options object.
- `unstable_ssrSafe` naming: the unstable export is not documented, but using it is not a contract violation.
- React 18 minimum version and TypeScript 4.5 minimum: peer/toolchain ranges, documented in `sdk-contracts.md` rows 37-38 and best practice ZUSTAND-BP-022.

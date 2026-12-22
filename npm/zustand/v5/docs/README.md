# zustand pack (v5)

Deterministic checks, production-grade best practices, and an engine-independent
SDK/API contract inventory for `zustand`, pinned to **zustand 5.1.0** (upstream
`pmndrs/zustand` commit `9fed2eb2f3af672da9f7bf694b996df3831fc207`, resolved from
the lightweight tag `v5.1.0`).

Every deterministic rule cites a pinned `blob/<SHA>/...#Lx-Ly` source or the
pinned v5 migration guide verified against the upstream repository at that
commit; every best practice cites the pinned Zustand documentation. See
[evidence.md](evidence.md) for the rule ledger, the smoke-test matrix and the
engine-gap list, and [sdk-contracts.md](sdk-contracts.md) for the full
engine-independent contract inventory.

## Deterministic rules (6: 3 blocking, 3 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| ZUSTAND-001 | manifest `engines.node` | no | Consumer Node.js range must overlap `>=12.20.0`. |
| ZUSTAND-002 | call through the default import of `zustand` | yes | v5 dropped the default export; `import create from 'zustand'` fails in ESM and is the module object in CommonJS, so the call throws. |
| ZUSTAND-003 | call `create`/`createStore` argument 1 | no | The second equality-function argument is ignored in v5. |
| ZUSTAND-004 | call `create`/`createStore` argument 0 | yes | An object, a list, a non-empty string, a number other than 0 or `true` throws `createState is not a function` (both functions are curried, so a missing or falsy argument is valid). |
| ZUSTAND-005 | call `useStore` argument 0 | yes | `useStore()` without the store api throws at render time. |
| ZUSTAND-006 | call `useShallow` argument 0 | no | `useShallow(selector)` requires a selector function; the store hook throws when it calls anything else. |

The complete, engine-independent inventory of 40 catalogued rows (entry points,
`create`/`createStore`/`useStore`, selectors, `useShallow` and `shallow`,
middlewares, persist, SSR and the v4→v5 migration breaks) is in
[sdk-contracts.md](sdk-contracts.md), including the engine gaps such as
`useStore(api, selector)` unstable-selector loops that need runtime reasoning.

## Best practices (27 across 5 topics)

`core` renders inline in `guides/zustand.md`; the other topics render as
`guides/zustand/<topic>.md` with a compact index in the main guide
(topic-split mode). Each entry gives concrete API names, defaults, code patterns,
a `checklist` and a short `example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 5 | Named `create` + curried typing, actions in the store, immutable updates and `replace`, vanilla stores for shared/per-request use, resetting state. |
| selectors-and-rerenders | 6 | Stable selector outputs, `useShallow`, `createWithEqualityFn` from `zustand/traditional`, selecting actions, subscriptions outside React, no derived arrays or objects from selectors. |
| typescript-and-slices | 4 | Slices pattern with `StateCreator`, middleware mutator types, derived props from exported state types, Maps and Sets. |
| middleware-and-persist | 5 | `persist` options (`name`, `partialize`, `version`, `migrate`), `createJSONStorage`, `devtools`, middleware ordering, `immer`. |
| ssr-and-v5-migration | 7 | Per-request stores, hydration from server state, the v4→v5 migration checklist, persist initial-write change, `unstable_ssrSafe`, testing stores, generated selectors. |

## Scope boundaries

- React itself (`react`, `react-dom`) and `use-sync-external-store` belong to
  their own packs; guidance mentions them only where zustand requires them.
- State-shape architecture (single store vs many stores) is intentionally left
  to the best-practice entries about slices and shared store modules.
- Other state libraries are out of scope.

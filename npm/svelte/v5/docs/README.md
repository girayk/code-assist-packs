# svelte pack (v5)

Deterministic checks, production-grade best practices, and an engine-independent
SDK/API contract inventory for the `svelte` compiler and runtime, pinned to **svelte 5.61.1** (upstream `sveltejs/svelte`
commit `9aa1a82c3c3264611b8fa366ebd593a0d113cb93`).

Every deterministic rule cites a pinned `blob/<SHA>/...#Lx-Ly` source (and, where
one exists, the paired upstream rejection test) verified against the upstream
repository at that commit; every best practice cites official Svelte
documentation. See [evidence.md](evidence.md) for the rule ledger and the
engine-gap list, and [sdk-contracts.md](sdk-contracts.md) for the full
engine-independent contract inventory.

## Deterministic rules (8: 2 blocking, 6 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| SVELTE-001 | manifest `engines.node` | no | Consumer Node range must overlap `>=18`. |
| SVELTE-002 | call `walk` from `svelte/compiler` | yes | `walk` was removed from `svelte/compiler` in v5; the stub always throws. Install `estree-walker` and import `walk` from it. |
| SVELTE-003 | call `createEventDispatcher` from `svelte` | no | Deprecated in v5; components should accept callback props. |
| SVELTE-004 | call `beforeUpdate`/`afterUpdate` from `svelte` | no | Deprecated in v5; works in legacy mode. In runes mode the import by name does not compile (`runes_mode_invalid_import`). |
| SVELTE-005 | call `render` from `svelte/server` option `csp` | yes | `csp.hash` and `csp.nonce` that are both truthy throw `invalid_csp`; an empty nonce does not. |
| SVELTE-006 | call `mount` options `target`, `anchor`, `renderer` | no | `mount(component, { target })` needs a DOM target; reported when all three are missing. |
| SVELTE-007 | call `hydrate` options `target` | no | `hydrate(component, { target })` reads `options.target` and throws a `TypeError` without it. |
| SVELTE-008 | call `unmount` argument 0 | no | `unmount` needs the instance returned by `mount`/`hydrate`. |

The complete, engine-independent inventory of 116 catalogued rows (API and
removal contracts plus every runtime error code) is catalogued in
[sdk-contracts.md](sdk-contracts.md). The contracts that the current AST engine
cannot express without false positives are listed in [evidence.md](evidence.md).

## Best practices (35 across 7 topics)

`core` renders inline in `guides/svelte.md`; the other topics render as
`guides/svelte/<topic>.md` with a compact index in the main guide
(topic-split mode). Each entry gives concrete API names, defaults, code
patterns, a `checklist` and a short `example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 4 | Runes-mode selection per component, `.svelte.ts` modules, props/context instead of module state, TypeScript component typing. |
| runes-and-reactivity | 6 | `$state` deep proxies vs `$state.raw`, `$derived`/`$derived.by`, `$state.snapshot`, `$effect` boundaries, `$bindable`. |
| components-and-snippets | 5 | `children` snippet, parameterised/recursive snippets, callback props, `$props()` destructuring, keyed `{#each}`. |
| effects-and-lifecycle | 5 | Effect cleanup, `onMount`/`onDestroy`, `$effect.pre` vs legacy update hooks, `untrack`/`tick`/`flushSync`, `getAbortSignal`/`$effect.root`. |
| bindings-and-events | 5 | `onclick` event attributes, `bind:value`/`bind:group`, `bind:this`, actions and `{@attach}`, bindings inside `{#each}`. |
| ssr-and-hydration | 5 | `render`/`hydrate` entry points, CSP hash vs nonce, SSR-safe browser access, `<svelte:boundary>` and `transformError`, await expressions and `hydratable`. |
| v5-migration | 5 | `let`/`export let`/`$:` mapping, `mount` instead of `new`, slots to snippets, removed and ignored compiler options, `svelte/legacy` debt. |

## Scope boundaries

- SvelteKit APIs (`$app/*`, `$env/*`, `+page.svelte`, `load`) belong to the
  `sveltekit` pack, not this one.
- Every rule operates on imports from `svelte`, `svelte/server` or
  `svelte/compiler`; framework-agnostic stores (`svelte/store`) are not
  restricted here.

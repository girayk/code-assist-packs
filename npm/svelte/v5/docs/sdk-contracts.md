# svelte v5 — SDK & API contract inventory (engine-independent)

Pinned: **svelte 5.61.1**, upstream `sveltejs/svelte` @
`9aa1a82c3c3264611b8fa366ebd593a0d113cb93` (resolved from the lightweight tag `svelte@5.61.1`).

This is a complete, engine-independent inventory of published API contracts,
runtime throws, removed v4 APIs and breaking behaviour changes in the Svelte 5
line. It is written for the engine team to implement checks in parallel and for
AI agents to avoid real bugs. **No contract here was dropped or censored because
of what the current AST engine supports.** Every permalink was verified against
the pinned checkout (path exists, anchor in range).

Severity legend: **throw** = runtime exception (client or server); **compile** =
rejected while compiling; **removed** = symbol no longer exported or always
throws; **deprecated** = still works but documented as deprecated; **behavior**
= silent behaviour change; **API** = documented contract not enforced at runtime.

Mapping: rows that a deterministic rule covers name the rule id (`SVELTE-00x`);
the rest are candidates with the engine gap recorded in [evidence.md](evidence.md).

## A. Module entry points and runtime API contracts

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 1 | `engines.node` floor | running svelte 5 on Node 16 | manifest: `engines.node: ">=18"` (SVELTE-001) | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10 |
| 2 | `svelte/compiler` `walk` removed | `import { walk } from 'svelte/compiler'; walk(...)` | removed: the stub always throws (SVELTE-002) | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/compiler/index.js#L227-L234 · https://svelte.dev/docs/svelte/v5-migration-guide |
| 3 | `mount(component, options)` needs a target | `mount(App, { props })` | throw: `TypeError`, internal mount appends its anchor to `target`; `anchor` or a custom `renderer` can replace it (SVELTE-006, advisory) | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202 · https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/types/index.d.ts#L351-L355 |
| 4 | `hydrate(component, options)` needs a target | `hydrate(App, { props })` | throw: `TypeError`, `options.target` is read immediately (SVELTE-007, advisory) | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L102-L104 |
| 5 | `unmount(component)` needs the mounted instance | `unmount()` / `unmount(App)` | behavior: `lifecycle_double_unmount` dev warning, nothing unmounted (SVELTE-008, advisory) | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307 |
| 6 | `render(component, options)` CSP exclusivity | `render(App, { csp: { hash: true, nonce } })` | throw: `invalid_csp` when both are truthy (SVELTE-005) | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/server/index.js#L71-L76 · https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/tests/server-side-rendering/samples/csp-config-error/_config.js#L1-L7 |
| 7 | `createEventDispatcher()` deprecated | `const dispatch = createEventDispatcher()` | deprecated: use callback props (SVELTE-003, advisory) | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/CHANGELOG.md#L5938-L5938 · https://svelte.dev/docs/svelte/v5-migration-guide |
| 8 | `beforeUpdate` / `afterUpdate` deprecated | `beforeUpdate(() => {})` | deprecated: use `$effect.pre` / `$effect` / `$derived`; in runes mode the import by name is the compile error `runes_mode_invalid_import`, and a call through a namespace import throws `lifecycle_legacy_only` (SVELTE-004, advisory) | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/index-client.js#L196-L233 · https://svelte.dev/docs/svelte/lifecycle-hooks |
| 9 | `onMount` must run during initialisation | `onMount(fn)` inside a later callback | throw: `lifecycle_outside_component` | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L55-L76 · https://svelte.dev/docs/svelte/lifecycle-hooks |
| 10 | `onMount` does not run during SSR | `onMount(() => window.innerWidth)` | behavior: server render never calls it | https://svelte.dev/docs/svelte/lifecycle-hooks · https://svelte.dev/docs/svelte/svelte-server |
| 11 | `onDestroy` runs inside server components | `onDestroy(cleanup)` | behavior: the only lifecycle hook that also runs on the server | https://svelte.dev/docs/svelte/lifecycle-hooks |
| 12 | `tick()` resolves after pending updates | `await tick()` before reading the DOM | API: resolves once pending state changes are applied | https://svelte.dev/docs/svelte/svelte |
| 13 | `untrack(fn)` suppresses dependency tracking | `untrack(() => other)` inside `$effect` | API: reads without registering dependencies | https://svelte.dev/docs/svelte/svelte · https://svelte.dev/docs/svelte/$effect |
| 14 | `flushSync(fn)` forces pending effects | `flushSync(); expect(dom)` | API: inside an effect it logs `flush_sync_ignored`, and with `experimental.async` it does not flush there | https://svelte.dev/docs/svelte/svelte |
| 15 | `getAbortSignal()` scope | `getAbortSignal()` after an `await` | throw: `get_abort_signal_after_await` / `get_abort_signal_outside_reaction` | https://svelte.dev/docs/svelte/svelte · https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L137-L146 |
| 16 | `$effect.root(fn)` manual roots | creating effects outside a component | API: returns a teardown that destroys nested effects | https://svelte.dev/docs/svelte/$effect |
| 17 | `setContext` must run during initialisation | `setContext('k', v)` after an `await` | throw: `set_context_after_init` | https://svelte.dev/docs/svelte/context · https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L83-L88 |
| 18 | `createContext` getter requires a provider | `const [get, set] = createContext(); get()` | throw: `missing_context`; `getContext('missing')` returns `undefined` | https://svelte.dev/docs/svelte/context · https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L77-L82 |
| 19 | `$props()` rest properties are readonly | `rest.extra = 1` | throw: `props_rest_readonly` | https://svelte.dev/docs/svelte/$props · https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L188-L191 |
| 20 | `$bindable()` opt-in for two-way props | child assigns plain prop | behavior: only the local value of the child changes; `bind:` to such a prop does not throw either, `svelte-check` reports it | https://svelte.dev/docs/svelte/$bindable |
| 21 | `bind:value` on checkboxes | `<input type="checkbox" bind:value={x}>` | throw: `bind_invalid_checkbox_value` | https://svelte.dev/docs/svelte/bind · https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L11-L14 |
| 22 | `bind:x={undefined}` with fallback | `<Child bind:value={undefined}>` where the prop has a default | throw: `props_invalid_value` | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L184-L187 |
| 23 | Keyed `{#each}` keys must be unique and stable | `{#each items as item (item.tempId)}` | throw: `each_key_duplicate` / `each_key_volatile` | https://svelte.dev/docs/svelte/each · https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L45-L56 |
| 24 | State must not be mutated inside `$derived` or templates | `$derived(items.push(x))` | throw: `state_unsafe_mutation` | https://svelte.dev/docs/svelte/$derived · https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L212-L246 |
| 25 | Effects must not read and write the same state | `$effect(() => { count += count })` | throw: `effect_update_depth_exceeded` | https://svelte.dev/docs/svelte/$effect · https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L79-L120 |
| 26 | Snippets render only via `{@render}` | `{snippet()}` in markup | throw: `snippet_without_render_tag` | https://svelte.dev/docs/svelte/snippet · https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L89-L123 |
| 27 | Stores must expose `subscribe` | `writable`-shaped object without `subscribe` | throw: `store_invalid_shape` | https://svelte.dev/docs/svelte/stores · https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L124-L127 |
| 28 | `<svelte:element this>` must be a string | `<svelte:element this={5}>` | throw: `svelte_element_invalid_this_value` | https://svelte.dev/docs/svelte/svelte-element · https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L128-L130 |

## B. Server rendering and hydration contracts

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 29 | `render()` idPrefix cannot contain `--` | `render(App, { idPrefix: 'a--b' })` | throw: `invalid_id_prefix` | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/server-errors/errors.md#L56-L59 · https://svelte.dev/docs/svelte/svelte-server |
| 30 | Async work while rendering synchronously | a promise resolved during a sync render | throw: `await_invalid` | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/server-errors/errors.md#L7-L12 · https://svelte.dev/docs/svelte/await-expressions |
| 31 | `mount`/`hydrate`/`unmount` unavailable on the server build | `import { mount } from 'svelte'` on the server without a branch | throw: `lifecycle_function_unavailable` | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/server-errors/errors.md#L60-L65 |
| 32 | `hydratable()` data must serialize | non-serializable hydratable value | throw: `hydratable_serialization_failed` | https://svelte.dev/docs/svelte/hydratable · https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/server-errors/errors.md#L43-L51 |
| 33 | `hydratable()` keys must be written once | same key serialised twice with different values | throw (dev): `hydratable_clobbering`; in production the first value is used | https://svelte.dev/docs/svelte/hydratable · https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/server-errors/errors.md#L23-L42 |
| 34 | Hydration requires the serialised hydratable value | server wrote a key the client cannot find | throw (dev): `hydratable_missing_but_required` | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L147-L163 |
| 35 | Hydration mismatch recovery | `hydrate(App, { target, recover: false })` | throw: `hydration_failed` when recovery is disabled | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L164-L167 · https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L150-L157 |
| 36 | Server render result `html` deprecated | `const { html } = render(App)` | deprecated: use `body`; the result of `await render(App)` throws `html_deprecated` with `experimental.async` | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/server-errors/errors.md#L19-L22 · https://svelte.dev/docs/svelte/svelte-server |
| 37 | Server render context required | rendering children outside a render context | throw: `server_context_required` | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/server-errors/errors.md#L66-L70 |
| 38 | `AsyncLocalStorage` required for async SSR | async server render on a runtime without it | throw: `async_local_storage_unavailable` | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/server-errors/errors.md#L1-L6 |
| 39 | `<svelte:element>` tag validation on the server | `<svelte:element this="not a tag">` | throw: `dynamic_element_invalid_tag` | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/server-errors/errors.md#L13-L18 |

## C. Compiler option and v4 API removals

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 40 | `legacy` compiler option removed | `compilerOptions: { legacy: true }` | compile: error `options_removed` | https://svelte.dev/docs/svelte/v5-migration-guide |
| 41 | `css` option true/false/'none' removed | `compilerOptions: { css: false }` | compile: error `options_invalid_value`; only `'injected'` and `'external'` remain | https://svelte.dev/docs/svelte/v5-migration-guide |
| 42 | `hydratable`, `enableSourcemap`, `tag` options removed | `compilerOptions: { hydratable: true, tag: 'x' }` | compile: `tag` is the error `options_removed`; the other two log a warning and are ignored | https://svelte.dev/docs/svelte/v5-migration-guide |
| 43 | `loopGuardTimeout`, `format`, `sveltePath`, `errorMode`, `varsReport` removed | `compilerOptions: { loopGuardTimeout: 100 }` | compile: error `options_removed`, except `loopGuardTimeout`, which logs a warning and is ignored | https://svelte.dev/docs/svelte/v5-migration-guide |
| 44 | Components are no longer classes | `new App({ target })` | throw: `component_api_invalid_new` in development, `TypeError` in production | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L29-L34 · https://svelte.dev/docs/svelte/v5-migration-guide |
| 45 | Instance `$set`/`$on`/`$destroy` removed | `app.$set({ x: 1 })` | throw: `component_api_changed` in development, `TypeError` in production | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L23-L28 · https://svelte.dev/docs/svelte/v5-migration-guide |
| 46 | `compatibility.componentApi: 4` bridge | `compilerOptions: { compatibility: { componentApi: 4 } }` | API: restores the class API temporarily | https://svelte.dev/docs/svelte/v5-migration-guide |
| 47 | `SvelteComponent`, `ComponentType`, `ComponentEvents` deprecated | `let C: ComponentType<SvelteComponent>` | deprecated: use `Component<Props>` | https://svelte.dev/docs/svelte/v5-migration-guide · https://svelte.dev/docs/svelte/typescript |
| 48 | `<slot>` / `$$slots` deprecated | `<slot name="header" />` | deprecated: snippet props | https://svelte.dev/docs/svelte/legacy-slots · https://svelte.dev/docs/svelte/v5-migration-guide |
| 49 | `<svelte:component>` no longer needed | `<svelte:component this={C} />` | behavior: components are dynamic values | https://svelte.dev/docs/svelte/legacy-svelte-component · https://svelte.dev/docs/svelte/v5-migration-guide |
| 50 | `<svelte:self>` deprecated in runes mode | `<svelte:self />` | deprecated: import the component's own file | https://svelte.dev/docs/svelte/legacy-svelte-self · https://svelte.dev/docs/svelte/v5-migration-guide |
| 51 | `on:` directive and modifiers are deprecated | `<button on:click|once={fn}>` | deprecated: compiles with a warning in runes mode; compile error `mixed_event_handler_syntaxes` next to `onclick` | https://svelte.dev/docs/svelte/legacy-on · https://svelte.dev/docs/svelte/v5-migration-guide |
| 52 | `$:` reactive statements are legacy-only | `$: doubled = count * 2;` | compile: not allowed in runes mode | https://svelte.dev/docs/svelte/legacy-reactive-assignments · https://svelte.dev/docs/svelte/v5-migration-guide |
| 53 | `export let` props are legacy-only | `export let count = 0;` | compile: not allowed in runes mode | https://svelte.dev/docs/svelte/legacy-export-let · https://svelte.dev/docs/svelte/v5-migration-guide |
| 54 | Runes outside `.svelte`/`.svelte.ts` | `let x = $state(0)` in `store.ts` | throw: `rune_outside_svelte` in development, `ReferenceError` in production | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L196-L199 · https://svelte.dev/docs/svelte/svelte-js-files |
| 55 | `experimental.async` gate for await expressions | `await` in `$derived` without the option | compile: `experimental_async`; `experimental_async_required` is the runtime error of `hydratable` and `fork` | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/compile-errors/script.md#L77-L79 · https://svelte.dev/docs/svelte/await-expressions |
| 56 | `svelte/legacy` migration shims | `import { run } from 'svelte/legacy'` | deprecated: temporary migration helpers (SVELTE-BP-035) | https://svelte.dev/docs/svelte/svelte-legacy |
| 57 | `{@debug}` deprecated | `{@debug user}` | deprecated: use `$inspect` | https://svelte.dev/docs/svelte/@debug · https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/CHANGELOG.md#L157-L157 |
| 58 | CSS no longer returned by `render()` by default | `render(App)` expecting component CSS | behavior: set `css: 'injected'` if needed | https://svelte.dev/docs/svelte/v5-migration-guide |
| 59 | `accessors` and `immutable` deprecated compiler options | `compilerOptions: { accessors: true }` | deprecated: documented in the migration guide | https://svelte.dev/docs/svelte/v5-migration-guide |

## D. Runtime error catalogue (client, server, shared)

The codes below come from the in-repo error message catalogues of the pinned
release. Nothing in the release throws `bind_invalid_export`,
`bind_not_bindable` or `flush_sync_in_effect`. Some codes, such as
`invalid_snippet`, are thrown in development only. `%name%` placeholders in the upstream
text are rendered without percent signs here.

### Client errors (`svelte` browser build)

| # | Error code | Meaning at the pinned release | Pinned source |
| --- | --- | --- | --- |
| 60 | `async_derived_orphan` | Can only create a `$derived(...)` with an `await` expression during component initialization or in a declaration tag | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L1-L1 |
| 61 | `bind_invalid_checkbox_value` | Using `bind:value` together with a checkbox input is not allowed. Use `bind:checked` instead | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L11-L11 |
| 62 | `bind_invalid_export` | Component component has an export named `key` that a consumer component is trying to access using `bind:key`, which is disallowed. Instead, use `bind:this` (e.g. `<name bind:this={component} />`) and then access the property on the bound component instance (e.g. `component.key`) | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L15-L15 |
| 63 | `bind_not_bindable` | A component is attempting to bind to a non-bindable property `key` belonging to component (i.e. `<name bind:key={...}>`). To mark a property as bindable: `let { key = $bindable() } = $props()` | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L19-L19 |
| 64 | `component_api_changed` | Calling `method` on a component instance (of component) is no longer valid in Svelte 5 | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L23-L23 |
| 65 | `component_api_invalid_new` | Attempted to instantiate component with `new name`, which is no longer valid in Svelte 5. If this component is not under your control, set the `compatibility.componentApi` compiler option to `4` to keep it working. | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L29-L29 |
| 66 | `custom_renderer_unsupported_operation` | `operation` is not supported when rendering with a custom renderer | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L35-L35 |
| 67 | `derived_references_self` | A derived value cannot reference itself recursively | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L41-L41 |
| 68 | `each_key_duplicate` | Keyed each block has duplicate key at indexes a and b | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L45-L45 |
| 69 | `each_key_volatile` | Keyed each block has key that is not idempotent — the key for item at index index was `a` but is now `b`. Keys must be the same each time for a given item | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L51-L51 |
| 70 | `effect_in_teardown` | `rune` cannot be used inside an effect cleanup function | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L57-L57 |
| 71 | `effect_in_unowned_derived` | Effect cannot be created inside a `$derived` value that was not itself created inside an effect | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L61-L61 |
| 72 | `effect_orphan` | `rune` can only be used inside an effect (e.g. during component initialisation) | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L65-L65 |
| 73 | `effect_pending_outside_reaction` | `$effect.pending()` can only be called inside an effect or derived | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L75-L75 |
| 74 | `effect_update_depth_exceeded` | Maximum update depth exceeded. This typically indicates that an effect reads and writes the same piece of state | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L79-L79 |
| 75 | `flush_sync_in_effect` | Cannot use `flushSync` inside an effect | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L121-L121 |
| 76 | `fork_discarded` | Cannot commit a fork that was already discarded | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L129-L129 |
| 77 | `fork_timing` | Cannot create or commit a fork inside an effect or when state changes are pending | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L133-L133 |
| 78 | `get_abort_signal_after_await` | `getAbortSignal()` cannot be called after an `await` | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L137-L137 |
| 79 | `get_abort_signal_outside_reaction` | `getAbortSignal()` can only be called inside an effect or derived | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L143-L143 |
| 80 | `hydratable_missing_but_required` | Expected to find a hydratable with key `key` during hydration, but did not. | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L147-L147 |
| 81 | `hydration_failed` | Failed to hydrate the application | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L164-L164 |
| 82 | `invalid_bundler_config` | Svelte's DOM operations have not been initialized. This can happen if a bundler incorrectly removes side-effect-only imports. Check the `sideEffects` setting in your package.json | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L168-L168 |
| 83 | `invalid_snippet_in_custom_renderer` | `createRawSnippet` cannot be used with a custom renderer | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L176-L176 |
| 84 | `lifecycle_legacy_only` | `name(...)` cannot be used in runes mode | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L180-L180 |
| 85 | `props_invalid_value` | Cannot do `bind:key={undefined}` when `key` has a fallback value | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L184-L184 |
| 86 | `props_rest_readonly` | Rest element properties of `$props()` such as `property` are readonly | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L188-L188 |
| 87 | `renderer_cannot_cross` | Cannot render content belonging to guest inside host. A custom renderer must define `embed` or `host` to be combined with another renderer | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L192-L192 |
| 88 | `rune_outside_svelte` | The `rune` rune is only available inside `.svelte` and `.svelte.js/ts` files | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L196-L196 |
| 89 | `snippet_renderer_mismatch` | A snippet created in a component that was compiled without `experimental.customRenderer` cannot be rendered by a custom renderer | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L200-L200 |
| 90 | `state_descriptors_fixed` | Property descriptors defined on `$state` objects must contain `value` and always be `enumerable`, `configurable` and `writable`. | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L204-L204 |
| 91 | `state_prototype_fixed` | Cannot set prototype of `$state` object | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L208-L208 |
| 92 | `state_unsafe_mutation` | Updating state inside `$derived(...)`, `$inspect(...)` or a template expression is forbidden. If the value should not be reactive, declare it without `$state` | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L212-L212 |
| 93 | `svelte_boundary_reset_onerror` | A `<svelte:boundary>` `reset` function cannot be called while an error is still being handled | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L247-L247 |

### Server errors (`svelte/server`)

| # | Error code | Meaning at the pinned release | Pinned source |
| --- | --- | --- | --- |
| 94 | `async_local_storage_unavailable` | The node API `AsyncLocalStorage` is not available, but is required to use async server rendering. | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/server-errors/errors.md#L1-L1 |
| 95 | `await_invalid` | Encountered asynchronous work while rendering synchronously. | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/server-errors/errors.md#L7-L7 |
| 96 | `dynamic_element_invalid_tag` | `<svelte:element this="tag">` is not a valid element name — the element will not be rendered | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/server-errors/errors.md#L13-L13 |
| 97 | `html_deprecated` | The `html` property of server render results has been deprecated. Use `body` instead. | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/server-errors/errors.md#L19-L19 |
| 98 | `hydratable_clobbering` | Attempted to set `hydratable` with key `key` twice with different values. | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/server-errors/errors.md#L23-L23 |
| 99 | `hydratable_serialization_failed` | Failed to serialize `hydratable` data for key `key`. | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/server-errors/errors.md#L43-L43 |
| 100 | `invalid_csp` | `csp.nonce` was set while `csp.hash` was `true`. These options cannot be used simultaneously. | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/server-errors/errors.md#L52-L52 |
| 101 | `invalid_id_prefix` | The `idPrefix` option cannot include `--`. | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/server-errors/errors.md#L56-L56 |
| 102 | `lifecycle_function_unavailable` | `name(...)` is not available on the server | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/server-errors/errors.md#L60-L60 |
| 103 | `server_context_required` | Could not resolve `render` context. | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/server-errors/errors.md#L66-L66 |

### Shared errors (both builds)

| # | Error code | Meaning at the pinned release | Pinned source |
| --- | --- | --- | --- |
| 104 | `custom_renderer_unavailable_on_server` | You need to specify a custom condition to use a custom renderer in a non-browser environment such as Node. Add the `svelte-custom-renderer` resolve condition (eg. run Node with `--conditions=svelte-custom-renderer`). | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L1-L1 |
| 105 | `experimental_async_required` | Cannot use `name(...)` unless the `experimental.async` compiler option is `true` | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L7-L7 |
| 106 | `invalid_default_snippet` | Cannot use `{@render children(...)}` if the parent component uses `let:` directives. Consider using a named snippet instead | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L11-L11 |
| 107 | `invalid_snippet` | Could not `{@render}` a non-snippet value | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L39-L39 |
| 108 | `invalid_snippet_arguments` | A snippet function was passed invalid arguments. Snippets should only be instantiated via `{@render ...}` | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L43-L43 |
| 109 | `invalid_snippet_nullish` | Could not `{@render}` snippet due to the expression being `null` or `undefined`. Consider using optional chaining `{@render snippet?.()}` | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L47-L47 |
| 110 | `invariant_violation` | An invariant violation occurred, meaning Svelte's internal assumptions were flawed. This is a bug in Svelte, not your app — please open an issue at the sveltejs/svelte repository, citing the following message: "message" | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L51-L51 |
| 111 | `lifecycle_outside_component` | `name(...)` can only be used during component initialisation | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L55-L55 |
| 112 | `missing_context` | Context was not set in the current component or any of its ancestors | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L77-L77 |
| 113 | `set_context_after_init` | `setContext` must be called when a component first initializes, not in a subsequent effect or after an `await` expression | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L83-L83 |
| 114 | `snippet_without_render_tag` | Attempted to render a snippet without a `{@render}` block. This would cause the snippet code to be stringified instead of its content being rendered to the DOM. To fix this, change `{snippet}` to `{@render snippet()}`. | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L89-L89 |
| 115 | `store_invalid_shape` | `name` is not a store with a `subscribe` method | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L124-L124 |
| 116 | `svelte_element_invalid_this_value` | The `this` prop on `<svelte:element>` must be a string, if defined | https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L128-L128 |

## E. Coverage summary

Total inventoried rows: **116** (sections A–D).

Deterministic coverage in this pack: `SVELTE-001` (engines), `SVELTE-005`
(`invalid_csp`), `SVELTE-002` (removed `walk`), plus the advisory
`SVELTE-003`/`SVELTE-004`/`SVELTE-006`/`SVELTE-007`/`SVELTE-008`. Every other
row is either an engine gap listed in [evidence.md](evidence.md) or a
template/compile-time diagnostic that the JS/TS selector engine cannot see.

# Release evidence for 3.5.48

The pinned repository checkout is `vuejs/core` @
`66fe123e2cf87e5e9ee752e0d90af2494ca3048c` (npm `vue@3.5.48`, resolved from the
lightweight tag `v3.5.48`). `vue` publishes no `engines` field, so no manifest
rule exists. All paths are relative to `packages/` of that monorepo.

| Rule | Status | Evidence |
| --- | --- | --- |
| VUE-001 | Prohibit (advisory) | `runtime-core/src/index.ts` re-exports `defineProps`, `defineEmits`, `defineExpose`, `defineOptions`, `defineSlots`, `defineModel` and `withDefaults` from `apiSetupHelpers.ts` as "macros runtime, for typing and warnings only". Each implementation calls `warnRuntimeUsage('<name>')` (`<name>() is a compiler-hint helper that is only usable inside <script setup> …`) and returns `null`/`undefined`. The paired upstream test calls `defineProps()`, `defineEmits()`, `defineExpose()` and `withDefaults({}, {})` and asserts the warning. This AST engine only parses `.ts/.tsx/.js/.jsx`, so a call from those files can never be a compiled SFC macro. [Source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiSetupHelpers.ts#L39-L44) · [test](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/__tests__/apiSetupHelpers.spec.ts#L32-L44). |
| VUE-002 | Prohibit (blocking) | `packages/vue/src/index.ts` ends with `export { compileToFunction as compile }` and `export * from '@vue/runtime-dom'`; no module in `packages/vue/src`, `packages/runtime-dom/src` or `packages/runtime-core/src` has a default export. A default import therefore resolves to `undefined` under ESM interop, and Vue 2-style member calls (`Vue.use`, `Vue.component`, `Vue.set`, …) throw `TypeError`. [Source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/vue/src/index.ts#L106-L107). |
| VUE-003 | Prohibit (blocking) | The complete public surface is `export * from '@vue/runtime-core'` (reached through `runtime-dom/src/index.ts`) plus the runtime-dom exports; none of `set`, `del`, `observable`, `extend`, `mixin`, `use`, `component`, `directive`, `filter` or `prototype` is exported by vue 3.5.48. These were the Vue 2 global APIs; importing and calling them yields `undefined is not a function`. [Source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/vue/src/index.ts#L106-L107) · [source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L312-L312). |
| VUE-004 | Document (advisory) | `createApp(rootComponent, rootProps = null)` checks `rootProps != null && !isObject(rootProps)` and in dev warns `root props passed to app.mount() must be an object.`, then discards the value. `argumentContract` argument 1 with `plainObject` + `allowMissing` flags only definite non-object literals. [Source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265). |
| VUE-005 | Document (advisory) | `createApp` clones a non-function rootComponent with `extend({}, rootComponent)` and later renders it; a literal string/number/boolean or a missing root produces an empty component and the "missing template or render function" warning. `anyOf(function, plainObject)` with gap-free behaviour for identifiers. [Source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261). |
| VUE-006 | Document (advisory) | `app.mount(rootContainer, isHydrate?, namespace?)` forwards the container to `render`/`hydrate`; an absent argument reaches the renderer as `undefined` and throws while reading DOM container properties. Instance selector over `createApp`/`createSSRApp` receivers; `present` test is gap-free for identifiers. [Source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L358-L366). |
| VUE-007 | Document (advisory) | `app.use(plugin, ...options)` installs objects with `install`, calls function plugins, and otherwise warns `A plugin must either be a function or an object with an "install" function.` The upstream test registers `PluginD` (an invalid plugin) and asserts that warning; the rule flags literal non-function/non-object plugins. [Source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) · [test](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/__tests__/apiCreateApp.spec.ts#L356-L366). |
| VUE-008 | Document (advisory) | `watch(source, cb, options?)` warns in dev when `!isFunction(cb)`: the `watch(fn, options?)` signature moved to `watchEffect`. The `function` argument contract on argument 1 flags literal non-functions and a missing callback. [Source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147). |
| VUE-009 | Document (advisory) | `computed(getterOrOptions)` reads `isFunction(getterOrOptions)` and otherwise takes `.get`/`.set`; a missing argument or primitive literal leaves the ComputedRefImpl without a callable getter, so `.value` throws `TypeError`. No upstream rejection test asserts a message, so the rule is advisory. [Source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211). |
| VUE-010 | Document (advisory) | `createReactiveObject` warns `value cannot be made reactive: <value>` for non-object targets and returns them unchanged. The paired upstream test calls `reactive(1)`, `reactive('foo')`, `reactive(false)` and `reactive(null)` and asserts the warning; the warning (not a throw) keeps the rule advisory. [Source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) · [test](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/__tests__/reactive.spec.ts#L284-L299). |
| VUE-011 | Document (advisory) | `defineAsyncComponent(source)` wraps function sources as `{ loader: source }` and destructures `loader` from the argument; `undefined`/`null` throw `TypeError` during destructuring and other primitives have no callable `loader` when the component mounts (the loader call then throws or triggers `Invalid async component load result`). No upstream rejection test covers a missing argument, so the rule is advisory. [Source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiAsyncComponent.ts#L47-L65). |

### Scope and examples

Every rule was smoke-tested against the real `analyze()` engine with a violating
fixture, a valid neighbour and an unresolved/edge fixture (11 rules × 3 cases =
33 fixtures, plus 6 extra violating variants, 39 total, all passing):

| Rule | Invalid input | Valid neighbour | Unresolved / edge input |
| --- | --- | --- | --- |
| VUE-001 | `defineProps(['foo'])`, `withDefaults({}, { a: 1 })` from `vue` | `computed(() => 1)` | `const macroRef = defineProps` (reference, not call) |
| VUE-002 | `import Vue from 'vue'; Vue.use({})`; `Vue.component('A', {})` | `createApp(App).use({ install() {} })` | `const ref = Vue` |
| VUE-003 | `import { set } from 'vue'; set(obj, 'k', 1)`; `observable({})` | `reactive({ count: 0 })`, `ref(0)` | `import { use } from 'vue'` without call |
| VUE-004 | `createApp(App, 'props')` | `createApp(App, { count: 1 })`, `createApp(App)` | `createApp(App, props)` identifier |
| VUE-005 | `createApp()`, `createApp('div')` | `createApp({ render: () => null })` | `createApp(component)` identifier |
| VUE-006 | `createApp(App).mount()`; `const app = createApp(App); app.mount()` | `createApp(App).mount('#app')` | `app.mount(target)` identifier |
| VUE-007 | `createApp(App).use('router')` | `.use(router)`, `.use({ install() {} })`, `.use(() => {})` | `.use(plugin)` identifier |
| VUE-008 | `watch(count, 'nope')`, `watch(count)` | `watch(count, (value) => {})` | `watch(count, onChange)` identifier |
| VUE-009 | `computed(1)`, `computed()` | `computed(() => n.value * 2)`, `computed({ get, set })` | `computed(getter)` identifier |
| VUE-010 | `reactive(1)`, `readonly('x')` | `reactive({ count: 0 })`, `shallowReactive({ list: [] })` | `reactive(source)` identifier |
| VUE-011 | `defineAsyncComponent()`, `defineAsyncComponent('x')` | `defineAsyncComponent(() => import('./X.vue'))`, `defineAsyncComponent({ loader })` | `defineAsyncComponent(load)` identifier |

## Engine gaps (contracts verified but not expressible without false positives)

| Contract | Why the current engine cannot check it | Pinned source |
| --- | --- | --- |
| `.vue` Single File Component templates and scripts | The AST engine indexes `.ts/.tsx/.js/.jsx` only; `<script setup>` blocks and templates are compiled by `@vue/compiler-sfc` and never parsed. All template-level contracts (v-for keys, v-model, directives) are out of scope for deterministic rules. | https://vuejs.org/api/sfc-spec.html |
| `watch(1, cb)` / `[1]` invalid watch sources | `watch` accepts functions, refs (call expressions), reactive objects and arrays; `checks` cannot express "ref call result is valid, number literal is not" without flagging `watch([a, b], cb)` arrays. Documented as VUE-BP-016. | [Source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/watch.ts#L131-L144) |
| Lifecycle hooks registered outside `setup()` | Requires knowing the call context (after `await`, inside a later callback); a same-file heuristic would flag valid composable wrappers. Documented as VUE-BP-018. | [Source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiLifecycle.ts#L20-L60) |
| `provide()`/`inject()` outside setup | Data-flow/lifecycle ordering cannot be proven statically; `inject` with a default is valid in functional components. | [Source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiInject.ts#L10-L84) |
| `app.mount()` on an already-mounted app / double mount warning | State across calls of the same `app` instance; instance selectors do not track control flow. | [Source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L386-L410) |
| `app.provide` duplicate key warning and `app.use` duplicate plugin warning | Registry order and identity of plugins; not a static argument shape. | [Source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L447-L462) |
| Vue 2 options API lifecycle renames (`beforeDestroy`/`destroyed`) | Options-object property names inside component definitions are not selectable by the current selector kinds; documented in VUE-BP-002. | https://vuejs.org/api/options-lifecycle.html |
| Template-only behaviours (v-html XSS, keyed `v-for`, `v-memo`) | Template syntax is out of the engine's reach (`.vue` SFCs and render-function JSX attributes without runtime semantics). | https://vuejs.org/guide/best-practices/security.html |

## Skipped (runtime-only / silent / false-positive risk)

- `inject()` missing provider (`injection "x" not found.`): depends on the runtime component tree; catalogued as part of row 33.
- `nextTick()` DOM ordering and hydration mismatch (`Hydration node mismatch`): runtime state, not syntax; catalogued in rows 44-45 and VUE-BP-019/VUE-BP-028.
- `defineOptions`/`defineSlots` runtime stub warnings: covered by the same VUE-001 prohibit (all seven macros share `warnRuntimeUsage`).
- SSR module-scope state leakage: cross-request reasoning is architectural; documented as VUE-BP-029.

## Post-audit adjustment

- Added `allowNull: true` to `VUE-004` (`createApp(App, null)` is explicitly accepted by `rootProps != null` at `apiCreateApp.ts#L262`).
- Updated `VUE-010` (`reactive`/`readonly`) to `anyOf: [plainObject, array]` so reactive arrays like `reactive([1, 2])` are not flagged.

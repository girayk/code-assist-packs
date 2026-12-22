# vue v3 — SDK & API contract inventory (engine-independent)

Pinned: **vue 3.5.48**, upstream `vuejs/core` @
`66fe123e2cf87e5e9ee752e0d90af2494ca3048c` (resolved from the lightweight tag
`v3.5.48`). Paths below are relative to `packages/` of that monorepo.

This is a complete, engine-independent inventory of published API contracts,
runtime throws, development warnings, removed Vue 2 API surface and behaviour
changes in the Vue 3.5 line. It is written for the engine team to implement
checks in parallel and for AI agents to avoid real bugs. **No contract here was
dropped or censored because of what the current AST engine supports.** Every
permalink was verified against the pinned checkout (path exists, anchor in range).

Severity legend: **throw** = runtime exception; **warn** = development warning
with documented behaviour; **removed** = symbol no longer exported;
**behavior** = silent behaviour change; **API** = documented contract not
enforced at runtime.

Mapping: rows covered by a deterministic rule name the rule id (`VUE-0xx`);
the rest are candidates with the engine gap recorded in [evidence.md](evidence.md).

## A. Application instance and module surface

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 1 | `vue` has no default export | `import Vue from 'vue'; Vue.use(router)` | removed: the default import does not link in ES modules and is undefined in CommonJS (VUE-002) | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/vue/src/index.ts#L106-L107 · https://vuejs.org/api/application.html |
| 2 | Vue 2 global APIs are not exported | `import { set, del, observable, mixin, filter } from 'vue'` | removed: named imports do not link in ES modules and are undefined in CommonJS (VUE-003) | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/vue/src/index.ts#L106-L107 · https://vuejs.org/api/application.html |
| 3 | `createApp(rootComponent, rootProps?)` creates the app instance | `const app = createApp(App, { count: 1 })` | warn: non-object rootProps is discarded (VUE-004); root must be a component (VUE-005) | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L265 · https://vuejs.org/api/application.html |
| 4 | `createSSRApp(rootComponent, rootProps?)` | `createSSRApp(App).mount('#app')` | API: SSR entry point that hydrates existing markup | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L154-L171 · https://vuejs.org/api/application.html |
| 5 | `app.mount(rootContainer, isHydrate?, namespace?)` | `app.mount('#app')` / `app.mount(document.body)` | behavior: without a container it returns undefined and renders nothing, with no warning (VUE-006) | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115 · https://vuejs.org/api/application.html |
| 6 | `app.unmount()` warns when not mounted | `app.unmount()` on an unmounted app | warn: `Cannot unmount an app that is not mounted.` | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L431-L447 |
| 7 | `app.use(plugin, ...options)` | `app.use(router)` | warn: plugin must be a function or have `install` (VUE-007); warn on re-install | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320 · https://vuejs.org/api/application.html |
| 8 | `app.component(name, comp?)` / `app.directive(name, def?)` | `app.component('GlobalButton', Button)` | warn: re-registering an existing name; getter form returns the registered value | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L329-L356 |
| 9 | `app.provide(key, value)` | `app.provide('apiBase', url)` | warn: overwriting an existing app-level key | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L449-L462 · https://vuejs.org/api/application.html |
| 10 | `app.config` is read-only and `app.onUnmount(fn)` needs a function | `app.config = {}`; `app.onUnmount(cleanup)` | warn: `app.config cannot be replaced`; `Expected function as first argument to app.onUnmount()` | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L285-L293 · https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L421-L430 |

## B. Reactivity

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 11 | `ref(value)` wraps any value; primitives need `.value` in script | `const n = ref(0); n.value++` | API: template auto-unwraps top-level refs | https://vuejs.org/api/reactivity-core.html |
| 12 | `reactive(target)` only proxies objects | `reactive(1)`, `reactive('x')` | warn: `value cannot be made reactive: …` and target returned unchanged (VUE-010) | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277 · https://vuejs.org/api/reactivity-core.html |
| 13 | `shallowReactive`/`readonly`/`shallowReadonly` share the object target rule | `shallowReadonly(1)` | warn: same path as reactive; the readonly functions warn `value cannot be made readonly: …` (VUE-010) | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L143-L145 · https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L209-L211 |
| 14 | `shallowRef`/`triggerRef`/`markRaw`/`toRaw` | `const rows = shallowRef<Row[]>([]); rows.value = next` | API: shallow tracking and raw escape hatches for large/3rd-party objects | https://vuejs.org/api/reactivity-advanced.html |
| 15 | `computed(getterOrOptions)` | `computed(() => n.value * 2)`, `computed({ get, set })` | throw: a missing argument or null throws in the call, another non-function/non-object value throws when `.value` is read (VUE-009) | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211 · https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiComputed.ts#L4-L16 · https://vuejs.org/api/reactivity-core.html |
| 16 | `toRef`/`toRefs`/`toValue`/`isRef`/`unref`/`proxyRefs` | `const query = toRef(filters, 'query')` | API: keeps reactivity when destructuring or passing props to composables | https://vuejs.org/api/reactivity-utilities.html |
| 17 | `effect`/`stop`/`getCurrentWatcher`/`onWatcherCleanup`/`ReactiveEffect` | `onWatcherCleanup(() => clearTimeout(id))` | API: low-level reactive effect primitives used by watchers | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/watch.ts#L99-L129 · https://vuejs.org/api/reactivity-core.html |
| 18 | `effectScope`/`getCurrentScope`/`onScopeDispose` | `onScopeDispose(stop)` in a composable | API: groups effects so they can be disposed together | https://vuejs.org/api/reactivity-advanced.html |
| 19 | `watch(source, cb, options?)` requires a callback | `watch(count)`, `watch(count, 'x')` | warn: `watch(fn, options?)` signature moved to watchEffect (VUE-008) | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147 · https://vuejs.org/guide/essentials/watchers.html |
| 20 | `watchEffect`/`watchPostEffect`/`watchSyncEffect` | `watchEffect(() => { … })` | API: immediate effect with automatic dependency tracking and flush timing | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L59-L90 · https://vuejs.org/guide/essentials/watchers.html |

## C. Components, props, emits and slots

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 21 | `defineProps` is a `<script setup>` compiler macro | `defineProps<{ count?: number }>()` inside SFC | warn: runtime stub warns `defineProps() is a compiler-hint …` (VUE-001) | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiSetupHelpers.ts#L92-L97 · https://vuejs.org/guide/components/props.html |
| 22 | `defineEmits` is a compiler macro | `defineEmits<{ (e: 'change', v: number): void }>()` | warn: runtime stub `defineEmits() is a compiler-hint …` (VUE-001) | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiSetupHelpers.ts#L150-L155 · https://vuejs.org/guide/components/events.html |
| 23 | `defineExpose` is a compiler macro | `defineExpose({ focus })` | warn: runtime stub (VUE-001); only exposed members are reachable through template refs | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiSetupHelpers.ts#L181-L187 · https://vuejs.org/guide/essentials/template-refs.html |
| 24 | `defineModel`/`defineOptions`/`defineSlots`/`withDefaults` are macros | `const model = defineModel<string>()` | warn: runtime stubs (VUE-001); `defineModel` (3.4+) compiles to a model prop plus update event | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/index.ts#L60-L90 · https://vuejs.org/guide/components/v-model.html |
| 25 | Props are readonly one-way bindings | `props.count = 1` in a child | behavior: a direct write is ignored with a warning in development and changes only the child's copy in production; emit instead | https://vuejs.org/guide/components/props.html |
| 26 | `useAttrs()`/`useSlots()` replace `this.$attrs`/`this.$slots` | `const attrs = useAttrs()` in `<script setup>` | API: live attrs/slots for the current render | https://vuejs.org/api/composition-api-helpers.html |
| 27 | `inheritAttrs: false` for manual attribute forwarding | `defineOptions({ inheritAttrs: false })` | behavior: fallthrough attributes stop landing on the root element | https://vuejs.org/guide/components/attrs.html |
| 28 | `defineComponent` for typed Options API / render-function components | `defineComponent({ props, setup() { return () => h('div') } })` | API: type inference for props/setup/render | https://vuejs.org/guide/extras/render-function.html |
| 29 | `useTemplateRef(name)` (3.5) and template refs | `const input = useTemplateRef<HTMLInputElement>('input')` | API: typed readonly ref populated at mount; null after unmount | https://vuejs.org/guide/essentials/template-refs.html |
| 30 | `useModel`/`useId`/`useCssModule`/`useCssVars`/`useHost` helpers | `const id = useId()` | API: composition helpers exported by runtime-core/runtime-dom | https://vuejs.org/api/composition-api-helpers.html |

## D. Lifecycle, provide/inject and watchers

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 31 | Lifecycle hooks register against the active instance | `onMounted(() => {})` after an `await` inside `async setup()` (a top-level `await` in `<script setup>` is safe) | warn: `onMounted is called when there is no active component instance …` | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiLifecycle.ts#L20-L60 · https://vuejs.org/api/composition-api-lifecycle.html |
| 32 | `onMounted`/`onUnmounted`/`onBeforeMount`/`onBeforeUnmount`/`onUpdated`/`onBeforeUpdate` | `onUnmounted(() => cleanup())` | API: composition lifecycle hooks bound to the component scope | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiLifecycle.ts#L85-L94 · https://vuejs.org/guide/essentials/lifecycle.html |
| 33 | `onActivated`/`onDeactivated`/`onErrorCaptured`/`onRenderTracked`/`onRenderTriggered`/`onServerPrefetch` | `onErrorCaptured((err) => { … })` | API: additional lifecycle hooks; `onServerPrefetch` runs only during SSR | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiLifecycle.ts#L95-L116 · https://vuejs.org/api/composition-api-lifecycle.html |
| 34 | `provide(key, value)` must run inside setup | `provide(apiKey, api)` after an `await` | warn: `provide() can only be used inside setup().` | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiInject.ts#L10-L18 · https://vuejs.org/guide/components/provide-inject.html |
| 35 | `inject(key, defaultValue?, treatDefaultAsFactory?)` | `const api = inject(apiKey)` / `inject(apiKey, makeApi)` | warn: `injection "x" not found.` when no provider and no default | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiInject.ts#L36-L84 · https://vuejs.org/api/composition-api-dependency-injection.html |
| 36 | `inject()` outside setup or functional components warns | `inject(apiKey)` at module scope | warn: `inject() can only be used inside setup() or functional components.` | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiInject.ts#L82-L84 · https://vuejs.org/api/composition-api-dependency-injection.html |
| 37 | `hasInjectionContext()` guards library code | `if (hasInjectionContext()) inject(key)` | API: lets libraries use inject without triggering warnings | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiInject.ts#L87-L94 · https://vuejs.org/api/composition-api-dependency-injection.html |
| 38 | `nextTick(fn?)` resolves after pending DOM updates | `await nextTick(); input.value?.focus()` | API: awaits the scheduler flush | https://vuejs.org/api/general.html |
| 39 | `useSlots()`/`useAttrs()` return values for the current render | `const slots = useSlots(); slots.header?.()` | API: non-reactive attrs object; slot functions for conditional rendering | https://vuejs.org/api/composition-api-helpers.html |

## E. Async components, SSR and template-hint exports

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 40 | `defineAsyncComponent(loaderOrOptions)` needs a loader | `defineAsyncComponent()`, `defineAsyncComponent('x')` | throw/warn: destructuring undefined throws; primitive has no loader (VUE-011) | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiAsyncComponent.ts#L47-L65 · https://vuejs.org/guide/components/async.html |
| 41 | Async loader result must be a component object/function | loader resolves to a string or `undefined` | throw in development: `Invalid async component load result: …` / warn `Async component loader resolved to undefined` | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiAsyncComponent.ts#L98-L112 · https://vuejs.org/guide/components/async.html |
| 42 | Async component timeout and error component hooks | `defineAsyncComponent({ loader, timeout: 5000, errorComponent })` | error: `Async component timed out after 5000ms.` is reported and `errorComponent` is shown; the `onError` option runs only when the loader rejects | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiAsyncComponent.ts#L224-L234 · https://vuejs.org/guide/components/async.html |
| 43 | `createSSRApp` + `renderToString`/`hydrate` SSR entry points | `renderToString(createSSRApp(App))` | API: hydration requires identical trees on server and client | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L96-L102 · https://vuejs.org/guide/scaling-up/ssr.html |
| 44 | SSR module-scope state is shared across requests | `export const user = ref(null)` used during SSR | behavior: request leakage; create state per request (VUE-BP-029) | https://vuejs.org/guide/scaling-up/ssr.html |
| 45 | Hydration mismatch reporting | client markup differs from server HTML | warn: text and elements are repaired; a wrong class, style or attribute stays and is reported only in development | https://vuejs.org/guide/scaling-up/ssr.html |
| 46 | `version` and `compile` are exported; macros are typing-only exports | `import { version, compile } from 'vue'` | API: `version` is `"3.5.48"`; `compile` compiles templates at runtime (full build; the runtime-only build warns and returns undefined) | https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/vue/src/index.ts#L106-L107 · https://vuejs.org/api/general.html |

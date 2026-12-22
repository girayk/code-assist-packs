# vue pack (v3)

Deterministic checks, production-grade best practices, and an engine-independent
SDK/API contract inventory for the `vue` runtime, pinned to **vue 3.5.48**
(upstream `vuejs/core` commit `66fe123e2cf87e5e9ee752e0d90af2494ca3048c`,
resolved from the lightweight tag `v3.5.48`).

`vue` publishes no `engines` field in its `package.json`, so this pack has no
manifest compatibility rule. Every deterministic check is an export, constructor,
argument or option contract verified against `packages/runtime-core`,
`packages/reactivity`, `packages/runtime-dom` and `packages/vue`. See
[evidence.md](evidence.md) for the rule ledger, the smoke-test matrix and the
engine-gap list (including the `.vue` Single File Component limitation), and
[sdk-contracts.md](sdk-contracts.md) for the full engine-independent contract
inventory.

## Deterministic rules (11: 2 blocking, 9 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| VUE-001 | call `defineProps`/`defineEmits`/`defineExpose`/`defineOptions`/`defineSlots`/`defineModel`/`withDefaults` from `vue` | no | Compiler macros are `<script setup>` hints; the runtime exports warn in development and return `null` or `undefined`. |
| VUE-002 | call `default.use`/`default.component`/… on a default-imported or required `vue` | yes | `vue` 3.5.48 has no default export: the import does not link, or `Vue.use`/`Vue.set` throw `TypeError`. Not checked when the project declares `@vue/compat`. |
| VUE-003 | call Vue 2 named globals (`set`, `del`, `observable`, `extend`, `mixin`, `use`, `component`, `directive`, `filter`, `prototype`) from `vue` | yes | `vue` 3.5.48 does not export these names: the import does not link, or the call throws `TypeError`. Not checked when the project declares `@vue/compat`. |
| VUE-004 | call `createApp`/`createSSRApp` argument 1 | no | Root props must be an object; strings, numbers and booleans warn and are discarded. |
| VUE-005 | call `createApp`/`createSSRApp` argument 0 | no | Root component must be a component definition/function; other literals render nothing, unless the full build finds a template in the container. |
| VUE-006 | call `app.mount` argument 0 | no | `mount()` without a container returns `undefined`: nothing is rendered and nothing is reported. |
| VUE-007 | call `app.use` argument 0 | no | Plugins must be functions or objects with `install`. |
| VUE-008 | call `watch` argument 1 | no | The second argument must be a callback function (`watch(fn, options)` warns). |
| VUE-009 | call `computed` argument 0 | no | Must be a getter function or `{ get, set }` object. |
| VUE-010 | call `reactive`/`shallowReactive`/`readonly`/`shallowReadonly` argument 0 | no | Primitive targets warn in development and are returned unchanged. |
| VUE-011 | call `defineAsyncComponent` argument 0 | no | Must be a loader function or an options object with `loader`. |

The complete, engine-independent inventory of 46 catalogued rows (application
API, reactivity core, components/props/emits, lifecycle, provide/inject, SSR,
async components and TypeScript-hint exports) is in
[sdk-contracts.md](sdk-contracts.md), including the `.vue` SFC engine gap.

## Best practices (33 across 7 topics)

`core` renders inline in `guides/vue.md`; the other topics render as
`guides/vue/<topic>.md` with a compact index in the main guide (topic-split
mode). Each entry gives concrete API names, defaults, code patterns, a
`checklist` and a short `example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 4 | `createApp().mount()`, Composition API vs Vue 2 globals, where logic lives relative to `.vue` SFCs, version branching. |
| reactivity-and-refs | 6 | `ref` vs `reactive`, `.value`, stable identity, `toRef`/`toRefs`, `shallowRef`/`markRaw`, pure computeds. |
| components-and-props | 5 | `defineProps` forms, `defineEmits`, `defineModel`, slots and local registration, typed props and generics. |
| watchers-and-lifecycle | 5 | `watch` vs `watchEffect`, cleanup with `onCleanup`/`onWatcherCleanup`, synchronous hook registration, `nextTick`, template refs and `useTemplateRef`. |
| composables-and-di | 5 | `use*` composables, typed `provide`/`inject`, `useAttrs`/`useSlots`, shared store modules, directives and plugins. |
| performance-and-ssr | 4 | `defineAsyncComponent`/Suspense, computed caching and keyed lists, `createSSRApp` hydration, per-request state isolation. |
| typescript-and-v35 | 4 | 3.5 reactive props destructuring, typed template refs, `InjectionKey<T>` and module augmentation, render-function `.tsx`. |

## Scope boundaries

- Vue Router, Pinia, VueUse and test-utils are separate packages with their own
  packs; guidance mentions them only where the core runtime contract requires it.
- `.vue` Single File Component templates are compiled by `@vue/compiler-sfc` and
  are not parsed by this AST engine; the pack documents that limit in
  [evidence.md](evidence.md) and best practice VUE-BP-003.
- Build tooling (`vite`, `@vitejs/plugin-vue`, `vue-tsc`) belongs to their own
  packs.

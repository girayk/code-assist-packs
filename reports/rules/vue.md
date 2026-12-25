# Rules for vue

This page shows the evidence for each of the 11 rules for `vue`. The rules were reviewed for release 3.5.48. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 8 |
| Catches known mistakes, no decision in real code | 3 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`VUE-001`](#vue-001) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 24 of 24 |
| [`VUE-002`](#vue-002) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 33 of 33 |
| [`VUE-003`](#vue-003) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 36 of 36 |
| [`VUE-004`](#vue-004) | Warning | Catches known mistakes, decides in real code | 1,043 | 31 | 0 | 0 | 0 | 12 of 12 |
| [`VUE-005`](#vue-005) | Warning | Catches known mistakes, decides in real code | 543 | 531 | 0 | 0 | 0 | 12 of 12 |
| [`VUE-006`](#vue-006) | Warning | Catches known mistakes, decides in real code | 574 | 3 | 0 | 0 | 0 | 12 of 12 |
| [`VUE-007`](#vue-007) | Warning | Catches known mistakes, decides in real code | 6 | 302 | 0 | 0 | 0 | 12 of 12 |
| [`VUE-008`](#vue-008) | Warning | Catches known mistakes, decides in real code | 939 | 70 | 0 | 0 | 0 | 6 of 6 |
| [`VUE-009`](#vue-009) | Warning | Catches known mistakes, decides in real code | 4,051 | 47 | 0 | 0 | 0 | 6 of 6 |
| [`VUE-010`](#vue-010) | Warning | Catches known mistakes, decides in real code | 544 | 274 | 0 | 0 | 0 | 15 of 15 |
| [`VUE-011`](#vue-011) | Warning | Catches known mistakes, decides in real code | 57 | 8 | 0 | 0 | 0 | 6 of 6 |

## VUE-001

defineProps, defineEmits, defineExpose, defineOptions, defineSlots, defineModel and withDefaults are &lt;script setup> compiler macros that are compiled away in Single File Components. The runtime exports are compiler-hint stubs that warn '&lt;name>() is a compiler-hint helper that is only usable inside &lt;script setup>' in development and return null or undefined. ([source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiSetupHelpers.ts#L39-L44))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 24 of 24 caught ([IAMSDR/MyAuthenticator](https://github.com/IAMSDR/MyAuthenticator/tree/e57b3305fac8cab9c320d8daf18829787ee714e9) with release 3.5.45: 8 of 8, [infinite-industries/infinite](https://github.com/infinite-industries/infinite/tree/5eeada68b00c573b386de472e6fad5db0da0d821) with release 3.5.45: 8 of 8, [bcgov/SIMS](https://github.com/bcgov/SIMS/tree/a23de7b2b45913e9fc5e4e1364a8900ae523dc19) with release 3.5.47: 8 of 8).

## VUE-002

The vue 3.5.48 package has no default export. import Vue from 'vue' does not link in ES modules (SyntaxError); in CommonJS, or with a bundler that only warns, Vue is undefined. The module object from require('vue') has no use, set, delete, component, directive, mixin, filter, extend or observable either, so the call throws TypeError. ([source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/vue/src/index.ts#L106-L107))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 33 of 33 caught ([IAMSDR/MyAuthenticator](https://github.com/IAMSDR/MyAuthenticator/tree/e57b3305fac8cab9c320d8daf18829787ee714e9) with release 3.5.45: 11 of 11, [infinite-industries/infinite](https://github.com/infinite-industries/infinite/tree/5eeada68b00c573b386de472e6fad5db0da0d821) with release 3.5.45: 11 of 11, [bcgov/SIMS](https://github.com/bcgov/SIMS/tree/a23de7b2b45913e9fc5e4e1364a8900ae523dc19) with release 3.5.47: 11 of 11).

## VUE-003

The Vue 2 global APIs set, del, observable, extend, mixin, use, component, directive, filter and prototype are not exported by vue 3.5.48. A named import of them does not link in ES modules (SyntaxError); through a namespace import, in CommonJS, or with a bundler that only warns, the value is undefined and the call throws TypeError. ([source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/vue/src/index.ts#L106-L107))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 36 of 36 caught ([IAMSDR/MyAuthenticator](https://github.com/IAMSDR/MyAuthenticator/tree/e57b3305fac8cab9c320d8daf18829787ee714e9) with release 3.5.45: 12 of 12, [infinite-industries/infinite](https://github.com/infinite-industries/infinite/tree/5eeada68b00c573b386de472e6fad5db0da0d821) with release 3.5.45: 12 of 12, [bcgov/SIMS](https://github.com/bcgov/SIMS/tree/a23de7b2b45913e9fc5e4e1364a8900ae523dc19) with release 3.5.47: 12 of 12).

## VUE-004

createApp(rootComponent, rootProps) only accepts an object as rootProps: a non-object second argument triggers the development warning 'root props passed to app.mount() must be an object.' and is discarded (rootProps = null). ([source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,043 checks passed and 31 stayed open. The rule reached a decision in 62 repositories.
- **New projects:** 11 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([IAMSDR/MyAuthenticator](https://github.com/IAMSDR/MyAuthenticator/tree/e57b3305fac8cab9c320d8daf18829787ee714e9) with release 3.5.45: 4 of 4, [infinite-industries/infinite](https://github.com/infinite-industries/infinite/tree/5eeada68b00c573b386de472e6fad5db0da0d821) with release 3.5.45: 4 of 4, [bcgov/SIMS](https://github.com/bcgov/SIMS/tree/a23de7b2b45913e9fc5e4e1364a8900ae523dc19) with release 3.5.47: 4 of 4).

## VUE-005

createApp(rootComponent) expects a component definition (component options object or functional component). A literal string, number, boolean, null or a missing argument becomes an empty component: Vue renders nothing and warns that the component is missing a template or render function, unless the full build finds a template in the mount container. ([source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 543 checks passed and 531 stayed open. The rule reached a decision in 25 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([IAMSDR/MyAuthenticator](https://github.com/IAMSDR/MyAuthenticator/tree/e57b3305fac8cab9c320d8daf18829787ee714e9) with release 3.5.45: 4 of 4, [infinite-industries/infinite](https://github.com/infinite-industries/infinite/tree/5eeada68b00c573b386de472e6fad5db0da0d821) with release 3.5.45: 4 of 4, [bcgov/SIMS](https://github.com/bcgov/SIMS/tree/a23de7b2b45913e9fc5e4e1364a8900ae523dc19) with release 3.5.47: 4 of 4).

## VUE-006

app.mount(rootContainer) renders into the supplied container element or selector. Without a container it returns undefined at once: nothing is rendered, and Vue shows no warning and throws no error. ([source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 574 checks passed and 3 stayed open. The rule reached a decision in 56 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([IAMSDR/MyAuthenticator](https://github.com/IAMSDR/MyAuthenticator/tree/e57b3305fac8cab9c320d8daf18829787ee714e9) with release 3.5.45: 4 of 4, [infinite-industries/infinite](https://github.com/infinite-industries/infinite/tree/5eeada68b00c573b386de472e6fad5db0da0d821) with release 3.5.45: 4 of 4, [bcgov/SIMS](https://github.com/bcgov/SIMS/tree/a23de7b2b45913e9fc5e4e1364a8900ae523dc19) with release 3.5.47: 4 of 4).

## VUE-007

app.use(plugin) requires a function or an object with an install() method; a literal string or number plugin triggers the development warning 'A plugin must either be a function or an object with an "install" function.' and is ignored. ([source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 6 checks passed and 302 stayed open. The rule reached a decision in 1 repository.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 12 of 12 caught ([IAMSDR/MyAuthenticator](https://github.com/IAMSDR/MyAuthenticator/tree/e57b3305fac8cab9c320d8daf18829787ee714e9) with release 3.5.45: 4 of 4, [infinite-industries/infinite](https://github.com/infinite-industries/infinite/tree/5eeada68b00c573b386de472e6fad5db0da0d821) with release 3.5.45: 4 of 4, [bcgov/SIMS](https://github.com/bcgov/SIMS/tree/a23de7b2b45913e9fc5e4e1364a8900ae523dc19) with release 3.5.47: 4 of 4).

## VUE-008

watch(source, callback, options?) requires a callback function as its second argument. The Vue 2 style watch(fn, options) form triggers the development warning '`watch(fn, options?)` signature has been moved to a separate API. Use `watchEffect(fn, options?)` instead.' and has no callback to invoke. ([source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 939 checks passed and 70 stayed open. The rule reached a decision in 44 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([IAMSDR/MyAuthenticator](https://github.com/IAMSDR/MyAuthenticator/tree/e57b3305fac8cab9c320d8daf18829787ee714e9) with release 3.5.45: 2 of 2, [infinite-industries/infinite](https://github.com/infinite-industries/infinite/tree/5eeada68b00c573b386de472e6fad5db0da0d821) with release 3.5.45: 2 of 2, [bcgov/SIMS](https://github.com/bcgov/SIMS/tree/a23de7b2b45913e9fc5e4e1364a8900ae523dc19) with release 3.5.47: 2 of 2).

## VUE-009

computed(getterOrOptions) expects a getter function or a { get, set } object. No argument, undefined or null throws TypeError in the call itself; a string, number, boolean or array creates a ref without a callable getter, so reading .value throws TypeError. ([source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4,051 checks passed and 47 stayed open. The rule reached a decision in 60 repositories.
- **New projects:** 49 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([IAMSDR/MyAuthenticator](https://github.com/IAMSDR/MyAuthenticator/tree/e57b3305fac8cab9c320d8daf18829787ee714e9) with release 3.5.45: 2 of 2, [infinite-industries/infinite](https://github.com/infinite-industries/infinite/tree/5eeada68b00c573b386de472e6fad5db0da0d821) with release 3.5.45: 2 of 2, [bcgov/SIMS](https://github.com/bcgov/SIMS/tree/a23de7b2b45913e9fc5e4e1364a8900ae523dc19) with release 3.5.47: 2 of 2).

## VUE-010

reactive()/shallowReactive()/readonly()/shallowReadonly() only proxy objects: a literal number, string, boolean or null target triggers the development warning 'value cannot be made reactive: &lt;value>' (or 'readonly' for the readonly functions) and is returned unchanged, so mutations never trigger updates. ([source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 544 checks passed and 274 stayed open. The rule reached a decision in 28 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 15 of 15 caught ([IAMSDR/MyAuthenticator](https://github.com/IAMSDR/MyAuthenticator/tree/e57b3305fac8cab9c320d8daf18829787ee714e9) with release 3.5.45: 5 of 5, [infinite-industries/infinite](https://github.com/infinite-industries/infinite/tree/5eeada68b00c573b386de472e6fad5db0da0d821) with release 3.5.45: 5 of 5, [bcgov/SIMS](https://github.com/bcgov/SIMS/tree/a23de7b2b45913e9fc5e4e1364a8900ae523dc19) with release 3.5.47: 5 of 5).

## VUE-011

defineAsyncComponent(loaderOrOptions) expects a loader function (() => import('./Comp.vue')) or an options object with a loader. Calling it with no argument or null throws TypeError while destructuring the options, and a primitive source has no loader to call when the component mounts. ([source](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiAsyncComponent.ts#L47-L65))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 57 checks passed and 8 stayed open. The rule reached a decision in 12 repositories.
- **Known mistakes:** 6 of 6 caught ([IAMSDR/MyAuthenticator](https://github.com/IAMSDR/MyAuthenticator/tree/e57b3305fac8cab9c320d8daf18829787ee714e9) with release 3.5.45: 2 of 2, [infinite-industries/infinite](https://github.com/infinite-industries/infinite/tree/5eeada68b00c573b386de472e6fad5db0da0d821) with release 3.5.45: 2 of 2, [bcgov/SIMS](https://github.com/bcgov/SIMS/tree/a23de7b2b45913e9fc5e4e1364a8900ae523dc19) with release 3.5.47: 2 of 2).

[All rules](../rules.md)

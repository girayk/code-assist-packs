# Release evidence for 4.7.1

The pinned repository checkout is `nuxt/nuxt` @
`da381c44540ad418531867068abdc872d22f0b78` (npm `nuxt@4.7.1`, resolved from the
lightweight tag `v4.7.1`). The npm package is published from
`packages/nuxt`, so every source path below is relative to the repository root.
Runtime diagnostics are the `nostics` codes defined in
`packages/nuxt/src/app/diagnostics/`.

| Rule | Status | Evidence |
| --- | --- | --- |
| NUXT-001 | Manifest | `packages/nuxt/package.json` declares `engines.node: "^22.22.3 \|\| ^24.15.0 \|\| >=26.0.0"`. The check compares the declared semver ranges of the consumer manifest against this floor. [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207). |
| NUXT-002 | Reproduced (blocking) | `useAsyncData`/`useLazyAsyncData` validate the key before anything else: a non-string or empty key throws `NUXT_E3008`. The paired upstream rejection test calls `useAsyncData('', () => Promise.resolve('test'))` and asserts the throw. The rule uses `argumentContract` argument 0 with the `notEquals` test over `[""]`, which fires only for an empty-string key literal and stays silent for the documented key-less (auto-key) form. Run with the release: every reported form throws on the server and in the browser, and a page with the call answers with HTTP 500. [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L411-L415) · [upstream test](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/test/nuxt/use-async-data.test.ts#L118-L120) · [docs](https://nuxt.com/docs/4.x/errors/e3008). |
| NUXT-003 | Test (advisory) | In the browser `useCookie` serializes every write through `serializeOrThrow`, which wraps the serializer failure in `NUXT_E7011`. The paired upstream rejection test writes `useCookie('invalid-same-site', { default: () => 'value', sameSite: 'none' })` and asserts the `NUXT_E7011` throw, because the `cookie-es` serializer rejects it with "SameSite=None cookies must have the Secure attribute". Advisory because reported code can work: a cookie that is only read never throws, and the default server writes the header without an error (browsers then reject the cookie). The rule is a `checks` entry on argument 1 (`secure` must be present) gated by `when: { field: 'sameSite', startsWith: ['none'] }`, so `sameSite: 'lax'`, `'strict'` and opaque option objects stay clean. [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) · [upstream test](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/test/nuxt/use-cookie.test.ts#L391-L399). |
| NUXT-004 | Reproduced (blocking) | `useState` throws `NUXT_E7009` when the key is falsy or not a string (`state.ts` lines 23-25). No upstream test asserts the empty-key shape in this checkout. Run with the release: every reported form throws on the server and in the browser. `argumentContract` argument 0 with `notEquals [""]`. [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L23-L28) · [docs](https://nuxt.com/docs/4.x/errors/e7009). |
| NUXT-005 | Reproduced (blocking) | `callOnce` rejects with `NUXT_E7010` on a falsy or non-string key before the callback is stored (`once.ts` lines 25-27). Run with the release: every reported form rejects on the server and in the browser, and the callback never runs. Same `notEquals [""]` shape on argument 0. [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/once.ts#L25-L30). |
| NUXT-006 | Document (advisory) | `NuxtError` marks `statusCode` and `statusMessage` as `@deprecated` in favour of `status`/`statusText`, and `createError` only installs compatibility getters for them behind a "TODO: remove in Nuxt 5" note. The rule is a `checks` entry on argument 0 with `fields: ["statusCode", "statusMessage"]`, `expect: "absent"`: a string argument or an opaque object is not an object literal and is left alone. [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/error.ts#L57-L70) · [type](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/error.ts#L22-L25) · [docs](https://nuxt.com/docs/4.x/api/utils/create-error). |
| NUXT-007 | Document (advisory) | `defineNuxtConfig(config: NuxtConfig)` is an identity function. Options in an array, a string or a missing argument are ignored without an error, so the rule is advisory; a function works, because the config loader calls it. `argumentContract` argument 0 with `plainObject`: an array literal is reported, an object literal (inline or through an unchanged `const`) is clean, and an opaque or computed argument is unresolved. [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/index.ts#L6-L8). |
| NUXT-008 | Document (advisory) | `definePageMeta(meta: PageMeta)` takes one metadata object; the runtime stub only warns (`NUXT_E1007`) when a surviving call is not made from a route component. `plainObject` on argument 0 flags a string or array argument and leaves variables unresolved. Upstream also warns at build time (`NUXT_B4005`), and the page still renders. The selector accepts `#imports` and `#app/composables/pages`; `#app` does not export the macro. [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/pages/runtime/composables.ts#L69-L74) · [re-export](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/pages.ts#L1-L3) · [docs](https://nuxt.com/docs/4.x/api/utils/define-page-meta). |
| NUXT-009 | Prohibit (advisory) | `useServerHead`, `useServerHeadSafe` and `useServerSeoMeta` carry `@deprecated` JSDoc at the pinned SHA with the replacement spelled out (guard `useHead`/`useHeadSafe`/`useSeoMeta` with `import.meta.server`). They still work, so the rule is a `prohibit` with `advisory: true`. [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/head/runtime/composables.ts#L58-L84). |
| NUXT-010 | Prohibit (advisory) | Nuxt's `useId` is a one-line re-export of Vue's `useId` marked `@deprecated Use useId from vue`. Advisory `prohibit`; the selector only matches imports from `nuxt/app` and `#app`, so `import { useId } from 'vue'` is clean. `#imports` is not in the list because its `useId` is Vue's own. [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/id.ts#L1-L4). |
| NUXT-011 | Document (advisory) | The `getRouteRules(url: string)` overload is marked `@deprecated use getRouteRules({ path })`; the supported forms are `(event)` and `({ path })`. `argumentContract` argument 0 with `notString` fires on a string literal (including a template expression) and stays silent for an object, an event value or an opaque identifier. [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/manifest.ts#L74-L78). |
| NUXT-012 | Document (advisory) | `useCookie(name, options)` requires `name: string`, and every write serializes the name through `serializeOrThrow` (`NUXT_E7011` on failure; the paired test covers the invalid-name shape `useCookie('invalid name', ...)`, which only the browser serializer rejects). `argumentContract` argument 0 with `nonEmptyString` flags an empty or non-string name and leaves identifiers unresolved. Advisory because reported code can work: a cookie that is only read never throws, and a number as name is written normally. [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) · [upstream test](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/test/nuxt/use-cookie.test.ts#L391-L399). |

### Scope and examples

Snippets use named, namespace and type-only imports from `nuxt/app`, `#app`,
`#imports` and `nuxt/config`. Every rule was smoke-tested against the engine with
three fixtures (violating, valid neighbour, unresolved): 12 rules × 3 cases, all
passing. Fixtures are `.ts` files under `app/`, `server/` and the config file
name, because the engine parses `.ts`/`.tsx`/`.js`/`.jsx`/`.mts`/`.cts` only.

| Rule | Invalid input | Valid neighbour | Unresolved input |
| --- | --- | --- | --- |
| NUXT-001 | `"engines": { "node": "20.x" }` | `"engines": { "node": ">=22.22.3" }` | `"engines": { "node": "team-runtime" }` |
| NUXT-002 | `useAsyncData('', handler)` | `useAsyncData('page-data', handler)` and the key-less `useLazyAsyncData(handler)` | `useAsyncData(keyFromHelper(), handler)` |
| NUXT-003 | `useCookie('session', { sameSite: 'none' })` | `useCookie('session', { sameSite: 'none', secure: true })` and `useCookie('theme', { sameSite: 'lax' })` | `useCookie('session', opts)` |
| NUXT-004 | `useState('', () => 0)` | `useState('counter', () => 0)` and `useState(() => 1)` | `useState(keyFromHelper(), () => 0)` |
| NUXT-005 | `callOnce('', fn)` | `callOnce('init', fn)` and the key-less `callOnce(fn)` | `callOnce(keyFromHelper(), fn)` |
| NUXT-006 | `createError({ statusCode: 404, statusMessage: 'Not Found' })` | `createError({ status: 404, statusText: 'Not Found' })` | `createError(details)` |
| NUXT-007 | `defineNuxtConfig([baseConfig, { devtools: { enabled: true } }])` | `defineNuxtConfig(baseConfig)` with a `const` object and an inline object literal | `defineNuxtConfig(getSharedConfig())` |
| NUXT-008 | `definePageMeta('default')` | `definePageMeta({ layout: 'default', name: 'about' })` | `definePageMeta(meta)` |
| NUXT-009 | `useServerSeoMeta({ title: 'Home' })` | `useSeoMeta({ title: 'Home' })` | `nuxtApp[name](...)` through namespace access |
| NUXT-010 | `import { useId } from 'nuxt/app'` then `useId()` | `import { useId } from 'vue'` | `nuxtApp[name]()` through namespace access |
| NUXT-011 | `getRouteRules('/about')` | `getRouteRules({ path: '/about' })` and `getRouteRules(event)` | `getRouteRules(pathFromHelper())` |
| NUXT-012 | `useCookie('')` | `useCookie('token')` | `useCookie(nameFromHelper())` |

## Engine gaps (contracts verified but not expressible without false positives)

| Contract | Why the current engine cannot check it | Pinned source |
| --- | --- | --- |
| `navigateTo(absoluteUrl)` without `{ external: true }` (`NUXT_E2001`) | The trigger is the *value* of argument 0 (an absolute URL) gating a field on argument 1. `whenArg` compares a field to a literal and cannot test a string prefix, and the `prefix` test kind asserts that the checked argument *must* start with the prefix, so it cannot be used as a trigger. A paired rejection test exists, so this is the first candidate for an engine extension. | [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/router.ts#L263-L273) · [test](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/test/nuxt/dev/diagnostics.dev.test.ts#L12-L14) |
| `navigateTo(scriptUrl, { external: true })` (`NUXT_E2002`) | Same shape: it needs "argument 0 has a `javascript:`/`data:` prefix" as a trigger. | [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/router.ts#L233-L238) |
| `useAsyncData(key, handler)` handler must be a function (`NUXT_E3009`), `useState(key, init)` init must be a function (`NUXT_E7007`), `callOnce(key, fn)` fn must be a function (`NUXT_E7008`) | A `function` test on argument 1 fires on the documented key-less overloads, where the handler/initializer is argument 0 and argument 1 is the options object (`useAsyncData(handler, options)`, `callOnce(fn, options)`, `useState(init, key)`). Guarding on argument 0 only works for `present`, which cannot tell a function from an options object. | [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L416-L418) · [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L26-L28) · [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/once.ts#L28-L30) |
| `useFetch('//host/path')` (`NUXT_E3001`) | Needs "argument 0 must *not* start with `//`". No negation of `prefix` exists, and `notEquals` only matches whole literals. A `baseURL` in the second argument also suppresses the throw, which no single-argument test can see. | [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/fetch.ts#L717-L719) |
| `useCookie` name charset (`NUXT_E7011` for `'invalid name'`) | The failing condition is a character-class validation inside the serializer; the engine has no regex test, only `nonEmptyString` (covered by NUXT-012). | [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L517-L527) · [test](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/test/nuxt/use-cookie.test.ts#L391-L399) |
| `defineNuxtConfig(() => ({ ... }))` | Not a gap: the config loader calls a function, so this form works. `plainObject` returns "cannot verify" for it, which is the wanted result. | [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/index.ts#L6-L8) |
| `useNuxtApp()` outside a Nuxt context (`NUXT_E1001`), `abortNavigation()` outside middleware (`NUXT_E2003`), `useRoute()` inside middleware (`NUXT_E2005`), `setPageLayout` during hydration (`NUXT_E2007`/`NUXT_E2008`) | These depend on *where* the call runs (setup vs. event handler vs. middleware vs. hydration), which needs call-graph and lifecycle analysis the selector engine does not perform. | [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/nuxt.ts#L593-L600) · [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/router.ts#L396-L400) · [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/router.ts#L62-L68) |
| `useFetch(url, { params })` (`NUXT_E3010`, "no longer accepts `params`") | The drop only happens when `experimental.routeTypedFetch` is enabled, and that flag defaults to `false` in the 4.x line (it turns on with `future.compatibilityVersion: 5`). A static rule cannot read the project config, so shipping a `prohibit` would flag correct 4.x code. | [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/fetch.ts#L698-L706) · [default](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/resolve/experimental.ts#L91-L91) |
| `refresh({ dedupe: true })` (boolean `dedupe` removed in v4) | The receiver is the object returned by `useAsyncData`/`useFetch`, not an import from the package, so no `from` selector can reach it. | [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L173-L173) |
| `definePageMeta` must be a static top-level macro call in a page's `<script setup>` | The constraint is about the enclosing file type and statement position inside `.vue`; the engine parses `.ts`/`.tsx`/`.js`/`.jsx`/`.mts`/`.cts` only and has no template/script-block model. | [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/pages/runtime/composables.ts#L69-L74) |
| Template-only contracts (`<NuxtPage>`, `<NuxtLayout>`, `<NuxtLink>`, `<ClientOnly>`, `<NuxtTime>`, `<NuxtIsland>`) | They live in `.vue` templates, which the engine does not parse. The best practices for these are documentation-only by construction. | [Docs](https://nuxt.com/docs/4.x/directory-structure/app/app) |
| `window.__NUXT__` read after hydration | The global still exists *during* hydration and is deleted by the reviver plugin afterwards, so flagging member access would hit Nuxt's own runtime and legitimate pre-hydration reads. | [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/plugins/revive-payload.client.ts#L78-L84) |
| `sameSite: 'none'` without `secure` behind a spread or reuse of a shared options object | `checks` returns "cannot verify" for non-literal option objects; this is the documented unresolved shape of NUXT-003, listed here so it is not mistaken for a missed check. | [Source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L412-L419) |
| Auto-imported usage without an explicit `import` statement | Every selector is scoped to `nuxt/app`, `#app`, `#imports` or `nuxt/config`. Nuxt's auto-import transform happens at build time, so a call site that never imports the composable has no import edge for the engine to follow and produces no finding. Explicit imports (the `#imports` form recommended in the docs) are matched. | [Docs](https://nuxt.com/docs/4.x/guide/concepts/auto-imports) |

## Skipped (config-dependent / silent / false-positive risk)

- `useServerHead`, `useServerHeadSafe`, `useServerSeoMeta` and `useId` are
  deprecated rather than removed, so they are advisory prohibits (NUXT-009,
  NUXT-010) instead of blocking ones.
- Removed Nuxt 4 configuration switches (`experimental.treeshakeClientOnly`,
  `experimental.configSchema`, `experimental.polyfillVueUseHead`,
  `experimental.respectNoSSRHeader`) and the superseded top-level `generate`
  option: the `generate` resolver still exists in
  `packages/schema/src/config/generate.ts` with a remove-in-Nuxt-5 marker, so a
  `prohibit` would be wrong for 4.7.1; the experimental switches are plain config
  keys with no call site to anchor a selector on. Catalogued as rows in
  [sdk-contracts.md](sdk-contracts.md) section G.
- `getAppManifest()` (`NUXT_E5001`) throws only while
  `experimental.appManifest` is off, which is a project-config decision.
- Route-typed fetch removal of `params` (`NUXT_E3010`): gated behind
  `experimental.routeTypedFetch`, off by default in 4.x (see the engine-gap
  table).
- `defineKeyedFunctionFactory` factories (`createUseFetch`,
  `createUseAsyncData`) throw `NUXT_E1007` only when the call was *not*
  transformed by the Nuxt build, which is exactly the case a static check cannot
  distinguish from a correct build-time registration.
- `reloadNuxtApp({ path })` cross-host rejection (`NUXT_E2010`) needs a URL
  host comparison at runtime.
- `useReactiveFetch`-style wrappers and Nuxt module APIs (`nuxt/kit`) are out of
  scope for this pack: the kit surface is documented in
  [sdk-contracts.md](sdk-contracts.md) only where a composition API rule needs
  it.
- All behaviour-only changes from the 4.x upgrade guide (singleton data-fetching
  layer, shallow data reactivity, default `data`/`error` values, `pending`
  alignment, shared prerender data, the Unhead upgrade, directory index scanning) are
  catalogued as rows 68-78 of [sdk-contracts.md](sdk-contracts.md) and are
  covered by best practices instead of deterministic rules.

## Post-audit adjustment

- Added `unlessTrue: "readonly"` to `NUXT-003` (`useCookie` `sameSite: "none"`) because `readonly: true` skips all cookie writes and never triggers serialization (`packages/nuxt/src/app/composables/cookie.ts#L181,L202,L226,L673`).

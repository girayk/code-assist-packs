# nuxt v4 — SDK & API contract inventory (engine-independent)

Pinned: **nuxt 4.7.1**, upstream `nuxt/nuxt` @
`da381c44540ad418531867068abdc872d22f0b78` (resolved from the lightweight tag `v4.7.1`).

This is a complete, engine-independent inventory of published API contracts,
runtime diagnostics, deprecations and behaviour changes in the Nuxt 4 line. It
is written for the engine team to implement checks in parallel and for AI agents
to avoid real bugs. **No contract here was dropped or censored because of what
the current AST engine supports.** Every permalink was verified against the
pinned checkout (path exists, anchor in range).

Severity legend: **throw** = runtime exception; **diagnostic** = `nostics` code
that Nuxt reports at runtime (dev) or in the production report; **deprecated** =
still works but documented as deprecated at the pinned SHA; **removed** = symbol
or option no longer accepted; **behavior** = silent behaviour change; **API** =
documented contract not enforced at runtime.

Mapping: rows covered by a deterministic rule name the rule id (`NUXT-00x`); the
rest are candidates with the engine gap recorded in [evidence.md](evidence.md).

## A. Entry points, aliases and configuration

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 1 | `engines.node` floor | `installing nuxt 4 on Node 20` | manifest: `engines.node: "^22.22.3 || ^24.15.0 || >=26.0.0"` | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207 |
| 2 | `nuxt/app` export surface | `import { useFetch } from 'nuxt/app'` | API: one barrel re-exports every app composable, `useId`, `useServer*` head helpers included | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/index.ts#L9-L9 |
| 3 | `defineNuxtConfig(config)` is an identity helper | `defineNuxtConfig({ ssr: true })` | API: returns its argument unchanged; options in an array or string are ignored, a function is called by the config loader (NUXT-007) | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/index.ts#L6-L8 |
| 4 | published entry points | `import { defineNuxtConfig } from 'nuxt/config'` | API: `./config` and `./app` (and `./server`, `./kit`, `./schema`) are the public specifiers | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L23-L31 |
| 5 | `#app` / `nuxt/app` alias to the app directory | `import { navigateTo } from '#app'` | API: the build sets `alias['#app']` and `alias['nuxt/app']` to the app directory | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/core/nuxt.ts#L351-L352 |
| 6 | compiler intercepts `navigateTo` imports from #app/#imports/nuxt/app | `await navigateTo('/dashboard')` | API: the early-return transform only rewrites these five specifiers | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/core/plugins/navigate-to.ts#L8-L11 |
| 7 | `definePageMeta` and `defineRouteRules` are served from the pages runtime module | `import { definePageMeta } from '#app/composables/pages'` | API: `#app/composables/pages` re-exports both macros; `nuxt/app` does not export them | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/pages.ts#L1-L3 |
| 8 | `defineRouteRules` is a compile-time no-op at runtime | `defineRouteRules({ prerender: true })` | behavior: the runtime export has an empty body; rules come from the build-time macro | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/pages/runtime/composables.ts#L107-L107 |
| 9 | `experimental.routeTypedFetch` default depends on compatibility version | `experimental: { routeTypedFetch: true }` | behavior: enabled by `future.compatibilityVersion: 5`, off by default in the 4.x line | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/resolve/experimental.ts#L91-L91 |

## B. Data fetching (`useFetch`, `useAsyncData`, `$fetch`)

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 10 | `useAsyncData` key must be a non-empty string | `useAsyncData('', handler)` | throw: `NUXT_E3008`, before the handler runs (NUXT-002) | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L412-L415 · https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/test/nuxt/use-async-data.test.ts#L118-L120 · https://nuxt.com/docs/4.x/errors/e3008 |
| 11 | `useAsyncData` handler must be a function | `useAsyncData('key', 'not a function')` | throw: `NUXT_E3009` | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L416-L418 · https://nuxt.com/docs/4.x/errors/e3009 |
| 12 | key-less calls rely on compiler-injected auto-keys | `useAsyncData(() => $fetch('/api/x'))` | API: the last string argument is popped as the key, otherwise the compiler injects one; a static rule must not flag the 1-argument form | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L402-L403 |
| 13 | `deep` defaults to the asyncData default and `dedupe` to `'cancel'` | `useAsyncData('k', fn, { dedupe: 'defer' })` | API: `opts.dedupe ??= 'cancel'`; the boolean `dedupe` form is gone in v4 | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L447-L448 · https://nuxt.com/docs/4.x/getting-started/upgrade |
| 14 | handler that returns `undefined` | `useAsyncData('k', () => { doThing() })` | diagnostic: `NUXT_E3006`, the request may be duplicated on the client | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L1003-L1006 |
| 15 | `useAsyncData` called after mount | `useAsyncData('k', fn) inside onMounted` | diagnostic: `NUXT_E3003`, data cannot be awaited during setup | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L539-L543 |
| 16 | two calls sharing a key with different options | `useAsyncData('k', fn, { deep: true }) after useAsyncData('k', fn, { deep: false })` | diagnostic: `NUXT_E3004` incompatible options for one key | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L478-L482 |
| 17 | `passing execute straight to watch` | `watch(source, data.execute)` | diagnostic: `NUXT_E3005`, wrap it in `() => execute()` | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L905-L908 |
| 18 | `useFetch` request URL must not be protocol-relative | `useFetch('//evil.example/data')` | throw: `NUXT_E3001` unless a `baseURL` is set | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/fetch.ts#L717-L719 · https://nuxt.com/docs/4.x/errors/e3001 |
| 19 | `useFetch` drops the `params` alias under route-typed fetch | `useFetch('/api/x', { params: { id: 1 } })` | removed: `NUXT_E3010`, rename to `query`; only active when `experimental.routeTypedFetch` is on | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/fetch.ts#L698-L706 |
| 20 | `useFetch` body that cannot be hashed for the key | `useFetch('/api/x', { method: 'POST', body: weird })` | diagnostic: `NUXT_E3002`, pass a serializable body or an explicit `key` | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/fetch.ts#L105-L109 |
| 21 | `useFetch` key derivation from request and options | `useFetch('/api/x', { query: { id } })` | API: `key` defaults to `$f` + hash of url, method, baseURL, query/params and body | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/fetch.ts#L710-L715 |
| 22 | server-side local `useFetch` calls reuse the request context | `useFetch('/api/local') during SSR` | behavior: local paths go through `useRequestFetch()` so cookies and headers are forwarded | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/fetch.ts#L767-L773 |
| 23 | lazy variants are the same composable with `lazy: true` | `import { useLazyFetch } from 'nuxt/app'` | API: `useLazyFetch`/`useLazyAsyncData` are `_createUseFetch({ lazy: true })` | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/fetch.ts#L792-L798 · https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L714-L719 |
| 24 | `$fetch` is the raw ofetch client | `$fetch('/api/posts', { method: 'POST', body })` | API: no payload transfer and no setup integration; use it after mount | https://nuxt.com/docs/4.x/api/utils/$fetch |
| 25 | `refreshNuxtData` / `clearNuxtData` re-run or drop keyed entries | `await refreshNuxtData('posts')` | API: keyed cache invalidation; `useNuxtData(key)` reads the entry | https://nuxt.com/docs/4.x/api/utils/refresh-nuxt-data · https://nuxt.com/docs/4.x/api/composables/use-nuxt-data |
| 26 | `createUseFetch` / `createUseAsyncData` factories | `const useApiFetch = createUseFetch({ baseURL: '/api' })` | API: factory-produced composables; calling the stub without the build transform throws `NUXT_E1007` | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/fetch.ts#L569-L577 · https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/compiler/runtime/index.ts#L19-L27 |

## C. State, cookies and payload

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 27 | `useState` key must be a string | `useState('')` | throw: `NUXT_E7009` (NUXT-004) | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L23-L25 · https://nuxt.com/docs/4.x/errors/e7009 |
| 28 | `useState` initializer must be a function | `useState('counter', 0)` | throw: `NUXT_E7007` | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L26-L28 · https://nuxt.com/docs/4.x/errors/e7007 |
| 29 | `useState` key-less form takes the auto-key | `useState(() => 0)` | API: a leading non-string argument gets the injected auto-key prepended | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L20-L22 |
| 30 | `useState` stores into the payload state under a `$s` prefix | `useState('counter', () => 0)` | API: state lives in `nuxtApp.payload.state` as `$scounter`, which is why it is serialized | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L29-L32 |
| 31 | `callOnce` key must be a string | `callOnce('', fn)` | throw: rejects with `NUXT_E7010` (NUXT-005) | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/once.ts#L25-L27 |
| 32 | `callOnce` callback must be a function | `callOnce('init', 'not a function')` | throw: `NUXT_E7008` | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/once.ts#L28-L30 |
| 33 | `useCookie` write that cannot be serialized | `useCookie('invalid name', { default: () => 'value' })` | throw: `NUXT_E7011` wraps the serializer failure in the browser; the default server accepts this name | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L515 · https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/test/nuxt/use-cookie.test.ts#L391-L399 |
| 34 | `useCookie` defaults | `useCookie('theme')` | API: `path: '/'`, `watch: true`, JSON encode/decode; `httpOnly`, `secure`, `sameSite` are unset | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L74-L77 · https://nuxt.com/docs/4.x/api/composables/use-cookie |
| 35 | `sameSite: 'none'` without `secure: true` cannot be written | `useCookie('session', { sameSite: 'none' })` | throw: `NUXT_E7011` on a write in the browser; the default server sends the header and browsers reject the cookie (NUXT-003) | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527 · https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/test/nuxt/use-cookie.test.ts#L391-L399 |
| 36 | already-expired cookie write | `useCookie('session', { maxAge: -1 })` | diagnostic: `NUXT_E7005`, the cookie is not set | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L208-L211 |
| 37 | `useAppConfig` / `updateAppConfig` read and merge app config | `const appConfig = useAppConfig()` | API: reactive build-time config, bundled into the client | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/index.ts#L16-L16 · https://nuxt.com/docs/4.x/api/composables/use-app-config |
| 38 | `useState` values are serialized into the payload | `useState('user', () => new User())` | throw: a class instance, function or symbol fails the server render with HTTP 500; Date, Map and Set survive | https://nuxt.com/docs/4.x/api/composables/use-state · https://nuxt.com/docs/4.x/getting-started/state-management |

## D. Routing, navigation and middleware

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 39 | `navigateTo` refuses absolute URLs without `external: true` | `navigateTo('absolute URL')` | throw: `NUXT_E2001` | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/router.ts#L263-L273 · https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/test/nuxt/dev/diagnostics.dev.test.ts#L12-L14 · https://nuxt.com/docs/4.x/errors/e2001 |
| 40 | `navigateTo` blocks script-capable protocols | `navigateTo(scriptUrl, { external: true })` | throw: `NUXT_E2002`; also checked for `options.open` | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/router.ts#L233-L238 · https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/router.ts#L269-L273 · https://nuxt.com/docs/4.x/errors/e2002 |
| 41 | `abortNavigation()` outside a middleware handler | `abortNavigation() in a component` | throw: `NUXT_E2003` in dev | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/router.ts#L396-L400 · https://nuxt.com/docs/4.x/errors/e2003 |
| 42 | `addRouteMiddleware` without a middleware function | `addRouteMiddleware('auth')` | diagnostic: `NUXT_E2006`, returns a no-op | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/router.ts#L120-L126 |
| 43 | `useRoute()` inside route middleware | `defineNuxtRouteMiddleware(() => { useRoute() })` | diagnostic: `NUXT_E2005`, use the `to`/`from` arguments | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/router.ts#L62-L68 · https://nuxt.com/docs/4.x/errors/e2005 |
| 44 | `defineNuxtRouteMiddleware` and `navigateTo` return values | `return navigateTo('/login', { redirectCode: 301 })` | API: middleware returns `navigateTo`, `abortNavigation` or nothing | https://nuxt.com/docs/4.x/api/utils/define-nuxt-route-middleware · https://nuxt.com/docs/4.x/api/utils/navigate-to |
| 45 | `definePageMeta` is a compiler macro | `definePageMeta({ layout: 'default' }) in a page script` | diagnostic: `NUXT_E1007` when it survives to runtime outside a route component (NUXT-008) | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/pages/runtime/composables.ts#L69-L74 |
| 46 | `useRoute` / `useRouter` are the router accessors | `const route = useRoute()` | API: `useRoute` prefers the injected page route, `useRouter` returns the app router | https://nuxt.com/docs/4.x/api/composables/use-route · https://nuxt.com/docs/4.x/api/composables/use-router |

## E. Head, SEO and errors

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 47 | `createError` accepts a string, an Error or a partial NuxtError | `createError('Not found')` | API: returns a NuxtError marked with the `__nuxt_error` signature | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/error.ts#L42-L56 · https://nuxt.com/docs/4.x/api/utils/create-error |
| 48 | `statusCode` / `statusMessage` are deprecated error fields | `createError({ statusCode: 404, statusMessage: 'Not Found' })` | deprecated: use `status` and `statusText` (NUXT-006) | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/error.ts#L22-L25 · https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/error.ts#L57-L70 |
| 49 | NuxtError carries `fatal`, `unhandled`, `data` and a JSON form | `throw createError({ status: 404, fatal: true })` | API: `unhandled` errors keep their message and data out of the response | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/error.ts#L11-L27 |
| 50 | `showError` / `clearError` drive the error page | `clearError({ redirect: '/' })` | API: `showError` sets the payload error, `clearError` clears it and optionally redirects | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/error.ts#L20-L45 · https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/error.ts#L88-L92 |
| 51 | `useHead`, `useHeadSafe`, `useSeoMeta` signatures | `useSeoMeta({ title: 'Home' })` | API: all three take an input object and optional `{ head, nuxt }` options | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/head/runtime/composables.ts#L41-L52 |
| 52 | `useServerHead`, `useServerHeadSafe`, `useServerSeoMeta` are deprecated | `useServerSeoMeta({ title: 'Home' })` | deprecated: guard `useHead`/`useSeoMeta` with `import.meta.server` (NUXT-009) | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/head/runtime/composables.ts#L58-L84 |
| 53 | Nuxt's `useId` is a deprecated re-export of Vue's `useId` | `import { useId } from 'nuxt/app'` | deprecated: import `useId` from `vue` instead (NUXT-010) | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/id.ts#L1-L4 |
| 54 | `getAppManifest()` throws unless the app manifest is enabled | `const manifest = await getAppManifest()` | throw: `NUXT_E5001` when `experimental.appManifest` is off | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/manifest.ts#L66-L70 |
| 55 | `getRouteRules(url: string)` overload is deprecated | `getRouteRules('/about')` | deprecated: pass `{ path }` or the request event (NUXT-011) | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/manifest.ts#L74-L78 |

## F. Server, Nitro and request context

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 56 | `useNuxtApp()` outside a Nuxt context | `useNuxtApp() in a plain module at import time` | throw: `NUXT_E1001`, the instance is unavailable | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/nuxt.ts#L593-L600 · https://nuxt.com/docs/4.x/errors/e1001 |
| 57 | `useRequestFetch()` forwards the incoming request headers and cookies | `useRequestFetch()('/api/me') in setup during SSR` | API: returns a `$fetch` bound to the current request event; in a Nitro handler use `event.$fetch` | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/ssr.ts#L128-L140 |
| 58 | `useRequestHeaders` / `useRequestHeader` read the incoming request | `useRequestHeader('user-agent')` | API: server-only; returns `undefined` when no event is available | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/ssr.ts#L35-L54 · https://nuxt.com/docs/4.x/api/composables/use-request-headers |
| 59 | `setResponseStatus` is a server-only no-op on the client | `setResponseStatus(event, 201)` | behavior: returns immediately in the browser; the deprecated overload takes a code first | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/ssr.ts#L145-L156 |
| 60 | `useResponseHeader` writes response headers | `useResponseHeader('x-request-id').value = id` | diagnostic: `NUXT_E1010` when set in the browser | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/ssr.ts#L169-L176 |
| 61 | `server/api` and `server/routes` path mapping | `server/api/users/[id].ts` | API: `/api` prefix for `server/api`, none for `server/routes` | https://nuxt.com/docs/4.x/directory-structure/server/api · https://nuxt.com/docs/4.x/directory-structure/server |
| 62 | request body and query helpers | `const body = await readBody(event)` | API: `readBody`, `getQuery`, `getRouterParam`, `getHeader` are auto-imported in server code | https://nuxt.com/docs/4.x/api/server/body · https://nuxt.com/docs/4.x/api/server/request |
| 63 | `routeRules` shapes | `'/blog/**': { swr: 600 }` | API: `redirect`, `proxy`, `ssr`, `cors`, `headers`, `swr`, `isr`, `prerender`, `noScripts`, `appMiddleware` | https://nuxt.com/docs/4.x/guide/concepts/rendering |
| 64 | Nitro cached handlers | `defineCachedEventHandler(handler, { maxAge: 3600 })` | API: only GET/HEAD cached; only headers listed in `varies` reach the handler | https://nuxt.com/docs/4.x/guide/nitro/cache |
| 65 | `runtimeConfig` environment overrides | `NUXT_PUBLIC_API_BASE=/api` | API: `NUXT_` prefixed variables override runtimeConfig keys; values are cast with destr | https://nuxt.com/docs/4.x/guide/going-further/runtime-config |

## G. Removed or deprecated in the Nuxt 4 line (migration)

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 66 | `window.__NUXT__` is deleted after hydration | `console.log(window.__NUXT__)` | removed: read `useNuxtApp().payload` instead | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/plugins/revive-payload.client.ts#L78-L84 · https://nuxt.com/docs/4.x/getting-started/upgrade |
| 67 | top-level `generate` configuration is superseded by `nitro.prerender` | `generate: { routes: [...] }` | behavior: the option is gone from the types, but `generate.routes` is still read and prerendered; the resolver has a remove-in-Nuxt-5 marker | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/schema/src/config/generate.ts#L3-L9 · https://nuxt.com/docs/4.x/getting-started/upgrade |
| 68 | `experimental.treeshakeClientOnly`, `configSchema`, `polyfillVueUseHead`, `respectNoSSRHeader` are no longer configurable | `experimental: { treeshakeClientOnly: true }` | removed: fixed at their current defaults in the 4.x line | https://nuxt.com/docs/4.x/getting-started/upgrade |
| 69 | application source moves to the `app/` directory | `pages/index.vue -> app/pages/index.vue` | behavior: `~` and `@` now resolve into `app/`; `public/`, `server/` and `shared/` stay at the root | https://nuxt.com/docs/4.x/getting-started/upgrade · https://nuxt.com/docs/4.x/directory-structure/app/app |
| 70 | `dedupe` accepts only `'cancel'` or `'defer'` | `refresh({ dedupe: true })` | removed: the boolean form is gone; use `'cancel'`/`'defer'` | https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L173-L173 · https://nuxt.com/docs/4.x/getting-started/upgrade |

## H. Behaviour changes called out in the 4.x upgrade guide

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 71 | singleton data-fetching layer | `useAsyncData('k', fn) in two components` | behavior: one entry in the payload per key is shared by every caller | https://nuxt.com/docs/4.x/getting-started/upgrade |
| 72 | default `data` and `error` values | `const { data } = await useFetch('/api/x')` | behavior: `data` starts as the option default (`undefined` unless `default` is set) and `error` as `undefined` | https://nuxt.com/docs/4.x/getting-started/upgrade |
| 73 | shallow data reactivity by default | `const { data } = await useFetch('/api/deep')` | behavior: nested mutations do not trigger updates unless `deep: true` | https://nuxt.com/docs/4.x/getting-started/upgrade |
| 74 | `pending` is aligned across composables | `const { pending, status } = await useAsyncData('k', fn)` | behavior: `pending` is true while a request is in flight, including on refresh | https://nuxt.com/docs/4.x/getting-started/upgrade |
| 75 | key changes re-execute the handler | `const key = ref('a'); useAsyncData(key, fn)` | behavior: changing a reactive key triggers a new request | https://nuxt.com/docs/4.x/getting-started/upgrade |
| 76 | clearing `data` respects the configured default | `clearNuxtData('posts')` | behavior: the entry is reset to the `default` value rather than `undefined` | https://nuxt.com/docs/4.x/getting-started/upgrade |
| 77 | `useState` clearing respects the initial value | `clearNuxtState('counter')` | behavior: the entry is removed; it resets to what the initializer returns only with `{ reset: true }` or `experimental.defaults.useState.resetOnClear` (on with `future.compatibilityVersion: 5`) | https://nuxt.com/docs/4.x/getting-started/upgrade |
| 78 | Unhead head API | `useHead({ meta: [{ name: 'description', content }] })` | behavior: this release ships Unhead 3; the options that Unhead 2 removed (`vmid`, `hid`, `children`, `body`) are gone | https://nuxt.com/docs/4.x/getting-started/upgrade |

## Coverage summary

Rows in this inventory: **78**. Rules in this pack cover these rows:

- `NUXT-001` — row 1
- `NUXT-002` — row 10
- `NUXT-003` — row 35
- `NUXT-004` — row 27
- `NUXT-005` — row 31
- `NUXT-006` — row 48
- `NUXT-007` — row 3
- `NUXT-008` — row 45
- `NUXT-009` — row 52
- `NUXT-010` — row 53
- `NUXT-011` — row 55
- `NUXT-012` — row 33

Rules `NUXT-001` … `NUXT-012` therefore cover 12 distinct contracts, each cited
above with its pinned source. Every other row is a verified contract that the
current AST engine cannot express without false positives; the reasons are
listed in the engine-gap table of [evidence.md](evidence.md).

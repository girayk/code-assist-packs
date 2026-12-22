# nuxt pack (v4)

Deterministic checks, production-grade best practices, and an engine-independent
SDK/API contract inventory for the `nuxt` framework package, pinned to
**nuxt 4.7.1** (upstream `nuxt/nuxt` commit
`da381c44540ad418531867068abdc872d22f0b78`).

Every deterministic rule cites a pinned `blob/<SHA>/...#Lx-Ly` source (and, where
one exists, the paired upstream rejection test) verified against the upstream
repository at that commit; every best practice cites official Nuxt 4.x
documentation. See [evidence.md](evidence.md) for the rule ledger and the
engine-gap list, and [sdk-contracts.md](sdk-contracts.md) for the full
engine-independent contract inventory.

## Deterministic rules (12: 3 blocking, 9 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| NUXT-001 | manifest `engines.node` | no | Consumer Node range must overlap `^22.22.3 \|\| ^24.15.0 \|\| >=26.0.0`. |
| NUXT-002 | call `useAsyncData` / `useLazyAsyncData` argument 0 | yes | An empty-string key throws `NUXT_E3008` before the handler runs. |
| NUXT-003 | call `useCookie` options `secure` when `sameSite` is `none` | no | `sameSite: 'none'` without `secure: true` cannot store a value: a write in the browser throws `NUXT_E7011`, the server sends a cookie that browsers reject. |
| NUXT-004 | call `useState` argument 0 | yes | An empty-string key throws `NUXT_E7009`. |
| NUXT-005 | call `callOnce` argument 0 | yes | An empty-string key rejects with `NUXT_E7010`; the callback never runs. |
| NUXT-006 | call `createError` options `statusCode` / `statusMessage` | no | Deprecated aliases that still work; use `status` and `statusText`. |
| NUXT-007 | call `defineNuxtConfig` argument 0 | no | `defineNuxtConfig` is an identity helper: options in an array or string argument are ignored. |
| NUXT-008 | call `definePageMeta` argument 0 | no | The compiler macro takes a single `PageMeta` object literal. |
| NUXT-009 | prohibit `useServerHead`, `useServerHeadSafe`, `useServerSeoMeta` | no | Deprecated; guard `useHead`/`useHeadSafe`/`useSeoMeta` with `import.meta.server`. |
| NUXT-010 | prohibit `useId` from `nuxt/app` | no | Deprecated Nuxt re-export; import `useId` from `vue`. |
| NUXT-011 | call `getRouteRules` argument 0 | no | The `getRouteRules(url: string)` overload is deprecated; pass `{ path }` or the event. |
| NUXT-012 | call `useCookie` argument 0 | no | The cookie name must be a non-empty string; a write with an empty name throws `NUXT_E7011`. |

Selectors are scoped to the package specifiers `nuxt/app`, `#app`, `#imports`,
`#app/composables/pages` and `nuxt/config`, so a call site has to import the composable explicitly (or from
`#imports`); see the auto-import note in [evidence.md](evidence.md).

The complete, engine-independent inventory of 78 catalogued rows (API and
removal contracts plus the runtime diagnostics found in the pinned checkout) is
catalogued in [sdk-contracts.md](sdk-contracts.md), including the engine gaps
that the current AST engine cannot express without false positives.

## Best practices (40 across 8 topics)

`core` renders inline in `guides/nuxt.md`; the other topics render as
`guides/nuxt/<topic>.md` with a compact index in the main guide (topic-split
mode). Each entry gives concrete API names, defaults, code patterns, a
`checklist` and a short `example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 4 | `app/app.vue` shell, `app/` auto-imports and `#imports`, typed `nuxt.config`, TypeScript project references. |
| directory-and-routing | 5 | File-based routes in `app/pages`, `definePageMeta`, route middleware, layouts, `<NuxtLink>`. |
| data-fetching | 6 | `useFetch`/`useAsyncData` in setup, keys and handlers, `$fetch` placement, fetch options, keyed invalidation, `createUseFetch` factories. |
| server-routes-and-nitro | 5 | `server/api` vs `server/routes`, `readBody`/`getQuery` validation, `createError` statuses, `server/utils` + `server/middleware`, Nitro caching. |
| state-and-composables | 5 | `useState` keys and initializers, composable authoring, `app.config.ts`, `useCookie` attributes, serializable state and `shallowRef`. |
| rendering-and-caching | 5 | Universal rendering and `routeRules`, prerendering, `<ClientOnly>`, server components, `swr`/`isr` caching. |
| seo-and-assets | 5 | `useSeoMeta`, `useHead`, `useHeadSafe`, `public/` vs `app/assets/`, `<NuxtTime>`. |
| security-and-v4-migration | 5 | `runtimeConfig` secrets and `NUXT_` env, cookie hardening, `navigateTo` validation, the Nuxt 4 `app/` layout, deprecated API replacements. |

## Scope boundaries

- Vue package rules belong to the `vue` pack: this pack never restricts APIs
  imported from `vue`, and it only recommends `vue`'s own `useId` as the
  replacement for Nuxt's deprecated re-export.
- Nuxt module and CLI surfaces (`nuxt/kit`, `nuxt/schema`, `nuxt` build entry)
  are not targeted by selectors; they are described only where a rule needs the
  surrounding config contract (`nuxt/config` `defineNuxtConfig`).
- `@nuxt/image`, `@nuxt/content`, `nuxt-auth-utils` and other modules are
  separate packages with their own packs; the best practices stay on Nuxt core
  APIs and mention third-party packages only as context.
- Nitro/h3 server helpers are covered through the Nuxt directory contracts
  (`server/api`, `server/utils`, `server/middleware`) and the `nuxt/server`
  entry; h3's own API surface belongs to the `h3` pack.

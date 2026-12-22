# sveltekit pack (`@sveltejs/kit` v3)

Deterministic checks, production-grade best practices, and an engine-independent
SDK/API contract inventory for the `@sveltejs/kit` application framework, pinned to **@sveltejs/kit 3.5.3** (upstream
`sveltejs/kit` commit `b7148c5cafb8540304dee66bd9c8032f4990afa5`).

The route-ownership file map (`files`) that this pack shipped with is unchanged.
This revision re-pins the pack evidence to the manifest commit, adds the SvelteKit 3
deterministic rules, the 35 best practices and the contract inventory.

Every deterministic rule cites a pinned `blob/<SHA>/...#Lx-Ly` source (and, where
one exists, the paired upstream rejection test) verified against the upstream
repository at that commit; every best practice cites the official SvelteKit
documentation or source at the same commit. See [evidence.md](evidence.md) for the rule ledger and the
engine-gap list, and [sdk-contracts.md](sdk-contracts.md) for the full
engine-independent contract inventory.

## Deterministic rules (14: 4 blocking, 10 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| SVELTEKIT-001 | manifest `engines.node` | no | Consumer Node range must overlap `>=22.17`. |
| SVELTEKIT-002 | call `error(status, ...)` | yes | On the server, a status that is not a number between 400 and 599 throws (`invalid_error_status`). Numeric strings, lists and browser code are not reported. |
| SVELTEKIT-003 | call `redirect(status, ...)` | yes | On the server, a status that is not a number between 300 and 308 throws (`invalid_redirect_status`). Numeric strings, lists and browser code are not reported. |
| SVELTEKIT-004 | import `$app/stores` | no | Only stubs are left in v3: the import works, `getStores()` and every subscription throw `app_stores_removed`. |
| SVELTEKIT-005 | import `$service-worker` | yes | Module removed in v3; the build fails with `module_removed_service_worker`. |
| SVELTEKIT-006 | import `$lib` | no | Alias removed in v3; the build fails with `module_removed_lib` unless the deprecated `alias` option defines it. |
| SVELTEKIT-007 | import `@sveltejs/kit/node/polyfills` | yes | Subpath no longer exported in v3. |
| SVELTEKIT-008 | import `$app/environment` | no | Deprecated in favour of `$app/env`; warns in development. |
| SVELTEKIT-009 | import `$env/static/*`, `$env/dynamic/*` | no | Deprecated in favour of `$app/env/private` and `$app/env/public`. |
| SVELTEKIT-010 | call `json` / `text` from `@sveltejs/kit` | no | Deprecated in favour of `Response.json` / `new Response`. |
| SVELTEKIT-011 | call `pushState` / `replaceState` | no | Deprecated in favour of `goto(url, { shallow: true })`. |
| SVELTEKIT-012 | call `invalidateAll` | no | Deprecated in favour of `refreshAll`. |
| SVELTEKIT-013 | call `goto(url, { keepFocus \| noScroll })` | no | Options replaced by `reset: false`; throws `goto_options_removed` in dev. |
| SVELTEKIT-014 | call `goto(url, { replaceState \| invalidateAll })` | no | Options renamed to `replace` / `refreshAll`; warns in development. |

The complete, engine-independent inventory of SvelteKit 3 configuration options,
module contracts, removals and message codes lives in
[sdk-contracts.md](sdk-contracts.md).

## Best practices (35 across 8 topics)

`core` renders inline in `guides/sveltekit.md`; the other topics render as
`guides/sveltekit/<topic>.md` with a compact index in the main guide
(topic-split mode). Each entry gives concrete API names, defaults, code
patterns, a `checklist` and a short `example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 4 | `vite.config.js` configuration in v3, `$app/state`, `#lib` subpath imports, server-only module boundaries. |
| routing-and-layouts | 5 | `+file` roles, params/matchers via `@sveltejs/kit/params`, route groups and layout resets, `resolve()`/`asset()`, page metadata. |
| load-functions | 5 | `+page.server.js` vs `+page.js`, serialisable return values, `depends()`/`invalidate`/`refreshAll`, streamed promises, `parent()` waterfalls. |
| form-actions | 4 | Named actions with `fail()`, `use:enhance`, server-side validation, remote-function forms. |
| hooks-and-auth | 5 | `handle` + `locals`, `sequence()`, httpOnly session cookies, `defineEnvVars`, `csrf.trustedOrigins`. |
| caching-and-prerendering | 4 | `prerender` and `paths.origin`, `setHeaders` caching, `data-sveltekit-preload-data`/`preloadData`, `updated.current`. |
| errors-and-redirects | 4 | `error()` ranges and `App.Error`, `redirect(303)`, `handleError`, `+error.svelte` boundaries. |
| adapters-and-deployment | 4 | Adapter selection, adapter-node origin headers, adapter-static fallback, v3 migration checklist. |

## Scope boundaries

- Svelte compiler and runtime contracts (`mount`, `hydrate`, runes) belong to the
  `svelte` pack, not this one.
- Adapter packages (`@sveltejs/adapter-node`, `@sveltejs/adapter-static`, ...) are
  documented here only where their configuration is part of the SvelteKit build
  contract.

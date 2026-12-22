# Release evidence for 3.5.3

Pinned repository checkout: `sveltejs/kit` @
`b7148c5cafb8540304dee66bd9c8032f4990afa5` (npm `@sveltejs/kit@3.5.3`, resolved
from the lightweight tag `@sveltejs/kit@3.5.3`). All `packages/kit/...` paths below
are relative to the repository root.

The six pack-level evidence links were previously pinned to an earlier commit
(`3b204df3ccbb2e11238088b451d8524ceed2e669`); they point at the same files and
line ranges, re-verified at the manifest commit.

| Rule | Status | Evidence |
| --- | --- | --- |
| SVELTEKIT-001 | Manifest | `packages/kit/package.json` declares `engines.node: ">=22.17"`. The check compares the consumer's declared semver range against this floor. [Source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/package.json#L197-L199). |
| SVELTEKIT-002 | Test (blocking) | `error(status, message, properties)` calls `invalid_error_status` unless the status is between 400 and 599. The paired upstream rejection test covers `undefined`, `302`, `600` and `NaN`. The `number` argument test (min 400, max 599) flags exactly those literal shapes and leaves variables unresolved. The published TypeScript signature is `error(status: number, ...)`, so a numeric string is not a type-valid call; the runtime guard only rejects it when `isNaN` or the range comparisons fail, and the rule therefore treats any non-number status literal as a violation rather than modelling that leniency. [Source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86) · [upstream test](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.spec.js#L211-L217). |
| SVELTEKIT-003 | Test (blocking) | `redirect(status, location, options)` calls `invalid_redirect_status` unless the status is between 300 and 308. The paired upstream rejection test covers `undefined`, `200`, `309` and `555`. As with `error`, the published signature is `redirect(status: 300 | ... | number, ...)`, so the rule checks for a number in range. [Source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) · [upstream test](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.spec.js#L219-L231). |
| SVELTEKIT-004 | Prohibit (blocking) | The `$app/stores` module survives only as a stub: `getStores` and every store's `subscribe` call `removed()`, which throws `app_stores_removed`. The v3 migration guide lists `$app/stores` as removed in favour of `$app/state`. [Source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/stores.js#L1-L20) · [migration guide](https://svelte.dev/docs/kit/migrating-to-sveltekit-3). |
| SVELTEKIT-005 | Prohibit (blocking) | `$service-worker` is in the Vite plugin's `removed_modules` table, so any import fails the build with `module_removed_service_worker`. [Source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/vite/index.js#L83-L87) · [build error](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/messages/build-errors.js#L531-L537). |
| SVELTEKIT-006 | Prohibit (advisory) | `$lib` is the other entry in the plugin's `removed_modules` table (build error `module_removed_lib`); the v3 migration guide replaces it with a `#lib` subpath import. [Source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/vite/index.js#L78-L82) · [migration guide](https://svelte.dev/docs/kit/migrating-to-sveltekit-3). |
| SVELTEKIT-007 | Prohibit (blocking) | The package `exports` map no longer exposes `./node/polyfills`; only `./package.json`, `.`, `./internal*`, `./adapter`, `./node`, `./hooks`, `./env`, `./params` and `./vite` remain. The v3 migration guide lists `@sveltejs/kit/node/polyfills` as removed. [Source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/package.json#L150-L195) · [migration guide](https://svelte.dev/docs/kit/migrating-to-sveltekit-3). |
| SVELTEKIT-008 | Prohibit (advisory) | `$app/environment` re-exports `$app/env` and calls `app_environment_deprecated()` in development builds; it still works, so the rule is advisory. [Source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/environment/index.js#L1-L7). |
| SVELTEKIT-009 | Prohibit (advisory) | The four `$env/static/*` and `$env/dynamic/*` entry points re-export the `$app/env` modules and warn with `env_module_deprecated` in development. [Source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/env/static/private.js#L1-L7). |
| SVELTEKIT-010 | Prohibit (advisory) | `json(data, init)` and `text(body, init)` are still exported from the package root but carry `@deprecated use Response.json` / `@deprecated use new Response`. [Source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L159). |
| SVELTEKIT-011 | Prohibit (advisory) | `pushState` and `replaceState` are `@deprecated Use goto(url, { state, shallow: true })` and emit `push_state_deprecated` / `replace_state_deprecated` in development. [Source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2860-L2882). |
| SVELTEKIT-012 | Prohibit (advisory) | `invalidateAll()` is `@deprecated Use refreshAll instead. Unlike invalidateAll, refreshAll does not reset page.state`. [Source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2717-L2722). |
| SVELTEKIT-013 | Document (advisory) | `goto` throws `goto_options_removed` in development when `keepFocus` or `noScroll` is present in the options object (`'noScroll' in opts \|\| 'keepFocus' in opts`). The throw is development-only and no upstream test asserts it, so the rule is advisory; `expect: "absent"` flags any supplied value, matching the `in` check. [Source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2642-L2644) · [error text](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/messages/client-errors.js#L33-L42). |
| SVELTEKIT-014 | Document (advisory) | `goto` warns `goto_replace_state_deprecated` when `replaceState` is present and `goto_invalidate_all_deprecated` when `invalidateAll` is present, in favour of `replace` and `refreshAll`. [Source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2637-L2640). |

### Scope and examples

All new rules were smoke-tested against the engine with three fixtures (violating,
valid neighbour, unresolved): 14 rules × 3 cases, all passing. The engine parses
JavaScript/TypeScript sources only, so the fixtures place imports and calls in
`.ts` files. See the engine-gap table for the consequence.

| Rule | Invalid input | Valid neighbour | Unresolved input |
| --- | --- | --- | --- |
| SVELTEKIT-001 | `"engines": { "node": "20.x" }` | `"engines": { "node": ">=22.17" }` | `"engines": { "node": "team-runtime" }` |
| SVELTEKIT-002 | `error(200, 'nope')` | `error(404, 'Not found')` | `error(status, 'nope')` |
| SVELTEKIT-003 | `redirect(200, '/a')` | `redirect(303, '/a')` | `redirect(code, '/a')` |
| SVELTEKIT-004 | `import { page } from '$app/stores'` | `import { page } from '$app/state'` | dynamic `import('$app/' + name)` |
| SVELTEKIT-005 | `import { version } from '$service-worker'` | `import { version } from '$app/env'` | dynamic `import('$' + name)` |
| SVELTEKIT-006 | `import { thing } from '$lib'` | `import { thing } from '#lib/index.js'` | dynamic `import('$lib/' + name)` |
| SVELTEKIT-007 | `import '@sveltejs/kit/node/polyfills'` | `import { getRequest } from '@sveltejs/kit/node'` | dynamic `import('@sveltejs/kit/node/' + name)` |
| SVELTEKIT-008 | `import { browser } from '$app/environment'` | `import { browser } from '$app/env'` | dynamic `import('$app/' + name)` |
| SVELTEKIT-009 | `import { SECRET } from '$env/static/private'` | `import { env } from '$app/env/private'` | dynamic `import('$env/static/' + name)` |
| SVELTEKIT-010 | `json({ ok: true })` | `Response.json({ ok: true })` | `kit[someName]({ ok: true })` |
| SVELTEKIT-011 | `pushState('/a', {})` | `goto('/a', { state: {}, shallow: true })` | `nav[someName]('/a', {})` |
| SVELTEKIT-012 | `invalidateAll()` | `refreshAll()` | `nav[someName]()` |
| SVELTEKIT-013 | `goto('/a', { keepFocus: true })` | `goto('/a', { reset: false })` | `goto('/a', opts)` |
| SVELTEKIT-014 | `goto('/a', { replaceState: true })` | `goto('/a', { replace: true })` | `goto('/a', opts)` |

## Engine gaps (contracts verified but not expressible without false positives)

| Contract | Why the current engine cannot check it | Pinned source |
| --- | --- | --- |
| `$lib/*` and `$service-worker/*` subpath specifiers | `kind: "import"` matches an exact module specifier, so only the bare `$lib` and `$service-worker` specifiers are covered. Wildcard specifiers (`$lib/foo`) are not matched and stay out of scope instead of producing a partial, confusing rule. | [Source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/vite/index.js#L78-L82). |
| Imports inside `.svelte` files | The engine indexes `.ts/.tsx/.js/.jsx` sources; `<script>` blocks inside `.svelte` files are not parsed, so `import { page } from '$app/stores'` written directly in a component is not seen. Imports in `.svelte.js/.svelte.ts` modules and `.ts` files are covered. | [Docs](https://svelte.dev/docs/kit/migrating-to-sveltekit-3). |
| `$app/paths` `base`, `assets`, `resolveRoute` removal | They are value exports with no call site; the engine has no data-flow rule for "named import of a removed constant". | [Docs](https://svelte.dev/docs/kit/$app-paths). |
| `svelte.config.js` presence | The v3 removal is a configuration-file convention. The pack's `files.pluginLayout` already rejects `svelte.config.js` / `svelte.config.ts` at the project-configuration level. | [Migration guide](https://svelte.dev/docs/kit/migrating-to-sveltekit-3). |
| Removed plugin options (`vitePlugin`, `preloadStrategy`, `files.lib`, `experimental.handleRenderingErrors`, `experimental.instrumentation`, `prerender.origin`, `csrf.checkOrigin`) | They are object keys of a call into the Vite plugin; the engine has no allowed-keys model for `sveltekit({...})` that would not flag legitimate third-party Vite options forwarded by the plugin. | [Migration guide](https://svelte.dev/docs/kit/migrating-to-sveltekit-3). |
| `error(status, appErrorObject)` deprecation | The deprecated form passes an object as the second argument; the engine's argument tests describe scalars and shapes ("must be a plain object"), not "must not be an object". | [Source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L81-L99). |
| `@sveltejs/kit/node` `getRequest`/`setResponse` becoming synchronous | Dropping an `await` is a data-flow change with no call-site shape. | [Migration guide](https://svelte.dev/docs/kit/migrating-to-sveltekit-3). |

## Skipped (runtime-only / silent / false-positive risk)

- `handle` hook ordering and `locals` typing: architectural, covered by best
  practices `SVELTEKIT-BP-019` and `SVELTEKIT-BP-020`.
- `updated.current` polling semantics and `version.pollInterval`: runtime
  behaviour, covered by `SVELTEKIT-BP-027`.
- `preloadData` returning `{ type: 'error' }`: covered by `SVELTEKIT-BP-026`.
- `goto()` rejecting for URLs that do not resolve to a route: depends on the route
  manifest at runtime.
- `page.url` becoming a `ReadonlyURL`: a type-level change only.
- Cross-origin form submissions without `Content-Type` being rejected as CSRF:
  request-shape runtime behaviour, covered by `SVELTEKIT-BP-023`.
- `$app/server` remote function contracts (`form`, `query`, `command`,
  `invalid`): the API surface is experimental and validators are supplied per
  call site, so the argument shapes vary by schema. Catalogued in
  [sdk-contracts.md](sdk-contracts.md).

## Post-audit adjustment

- Demoted `SVELTEKIT-006` (`$lib`) to `advisory: true` because `packages/kit/src/exports/vite/index.js#L307` and `packages/kit/src/messages/build-errors.js#L527` allow projects to keep `$lib` by defining `kit.alias`.

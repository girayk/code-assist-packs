# vite v8 — SDK & API contract inventory (engine-independent)

Pinned: **vite 8.4.2**, upstream `vitejs/vite` @
`e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6` (lightweight tag `v8.4.2`), package
directory `packages/vite`.

This is an engine-independent inventory of the contracts a Vite 8 project meets:
the JavaScript API surface (`defineConfig`, `mergeConfig`, `resolveConfig`,
`loadEnv`, `resolveEnvPrefix`, `createServer`, `build`, `preview`), the
environment/config model, the build pipeline and its Vite 8 changes (Rolldown,
Oxc, Lightning CSS), and the documented footguns. The code rows cite pinned
`blob/e6dcf986…` permalinks; the pipeline and migration rows cite the versioned
`vite.dev` documentation.

> The offline upstream checkout used to validate the permalinks is the 8.4.4
> patch release, while the pack pins 8.4.2. Paths exist at both commits, but a
> line anchor could drift by a few lines between the two patch releases; see
> [Patch drift](#patch-drift) before quoting a line number in a review.

Severity legend: **throw** = synchronous runtime exception or rejected promise;
**build** = build or module-resolution failure; **type** = compile-time error;
**behavior** = silent behavior change; **warn** = console warning;
**removed** = option or feature gone; **docs** = documented contract with no
runtime guard.

| # | Contract / Bug | Real code pattern | Why it fails / Severity | Pinned upstream source / docs |
| --- | --- | --- | --- | --- |
| 1 | Node.js engine floor | `engines.node` outside `^20.19.0 \|\| >=22.12.0` | build: `packages/vite/package.json` declares `engines.node: "^20.19.0 \|\| >=22.12.0"` — enforced by VITE-005 | https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L193-L195 |
| 2 | `mergeConfig()` requires configuration objects | `mergeConfig(callback, {})` | type/throw: both arguments are `UserConfig`; a config function is not merged, it must be resolved first — enforced by VITE-001 / VITE-002 | https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/__tests__/config.spec.ts#L673-L692 · https://vite.dev/guide/api-javascript.md |
| 3 | `resolveConfig()` / `resolveEnvPrefix()` require a config argument | `resolveConfig(undefined, 'serve')` | throw: the helpers read properties from the supplied object — enforced by VITE-003 | https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/config.ts#L1480-L1499 |
| 4 | `loadEnv()` requires the env directory argument | `loadEnv('development')` | throw: the directory (or `false`) is a positional parameter of `loadEnv(mode, envDir, prefixes)` — enforced by VITE-004 | https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26 |
| 5 | An empty `envPrefix` throws | `envPrefix: ''`, `envPrefix: ['', 'CUSTOM_']` | throw: `resolveEnvPrefix` raises `envPrefix option contains value '', which could lead unexpected exposure of sensitive information.` — enforced by VITE-006 | https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L109-L127 · https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/__tests__/config.spec.ts#L1303-L1312 |
| 6 | `'local'` is a reserved env mode | `loadEnv('local', process.cwd())` | throw: `"local" cannot be used as a mode name because it conflicts with the .local postfix for .env files.` — enforced by VITE-007 | https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L33-L46 |
| 7 | Whitespace in an `envPrefix` warns | `envPrefix: 'WITH SPACE'` | warn: `[vite] Warning: envPrefix option contains values with whitespace, which does not work in practice.` | https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L119-L126 · https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/__tests__/config.spec.ts#L1314-L1325 |
| 8 | Only prefixed env vars reach `import.meta.env` | `import.meta.env.DATABASE_URL` in client code | behavior: `import.meta.env` is statically replaced and only exposes names starting with `envPrefix` (`VITE_` by default) | https://vite.dev/guide/env-and-mode · https://vite.dev/config/shared-options |
| 9 | `.env` file precedence | a stale value overriding a mode file | behavior: `.env` → `.env.local` → `.env.[mode]` → `.env.[mode].local`, later files win | https://vite.dev/guide/env-and-mode |
| 10 | `MODE` is not `NODE_ENV` | branching on `NODE_ENV` under a custom mode | behavior: `vite build --mode staging` loads `.env.staging` and leaves `NODE_ENV` alone unless it was set externally | https://vite.dev/guide/env-and-mode |
| 11 | `defineConfig()` accepts an object or a `(env) => config` function | exporting a bare object from a `.ts` config | type: `defineConfig` provides the contextual type; the function form receives `{ command, mode }` | https://vite.dev/guide/api-javascript.md · https://vite.dev/config/ |
| 12 | `build.target` default moved up in Vite 8 | relying on the Vite 7 browser matrix | behavior: defaults are now Chrome 111 / Edge 111 / Firefox 114 / Safari 16.4 (Baseline Widely Available as of 2026-01-01) | https://vite.dev/guide/migration · https://vite.dev/config/build-options |
| 13 | `build.rollupOptions` is an alias | `build: { rollupOptions: … }` | behavior: the build options reference says it is an alias of `build.rolldownOptions` and to use `build.rolldownOptions` instead | https://vite.dev/config/build-options |
| 14 | Object-form `manualChunks` removed | `output: { manualChunks: { vendor: [...] } }` | build: removed in Vite 8; the function form is deprecated in favour of Rolldown's `codeSplitting` | https://vite.dev/guide/migration · https://vite.dev/config/build-options |
| 15 | `build.rollupOptions.watch.chokidar` removed | `watch: { chokidar: {...} }` | removed: the option no longer exists in Vite 8 | https://vite.dev/guide/migration |
| 16 | `build()` throws `BundleError` | `catch (e) { e.message }` | behavior: the error is `Error & { errors?: RolldownError[] }`; the individual failures are in `.errors` | https://vite.dev/guide/migration · https://vite.dev/guide/api-javascript.md |
| 17 | `esbuild` option deprecated in favour of `oxc` | `esbuild: { jsx: 'automatic' }` | behavior: Vite converts `esbuild.*` to `oxc.*` automatically and deprecates the option; `esbuild.supported` has no equivalent | https://vite.dev/guide/migration · https://vite.dev/config/shared-options |
| 18 | JavaScript minification moved to Oxc | `build.minify: 'esbuild'` | behavior: default is now Oxc; `'esbuild'` still works but requires installing `esbuild` as a devDependency | https://vite.dev/guide/migration · https://vite.dev/config/build-options |
| 19 | CSS minification moved to Lightning CSS | `build.cssMinify: 'esbuild'` | behavior: default is now `lightningcss`; `'esbuild'` requires installing `esbuild` | https://vite.dev/guide/migration · https://vite.dev/config/build-options |
| 20 | Consistent CommonJS interop | `import pkg from 'cjs'; pkg.default.x` | behavior: the `default` import is `module.exports` when the documented conditions match, otherwise `module.exports.default` | https://vite.dev/guide/migration |
| 21 | No more module-format sniffing | ESM syntax in a package without `"type": "module"` | build: the module type now comes from `type` and `exports` instead of being guessed from the file contents | https://vite.dev/guide/migration |
| 22 | `require` calls for externalized modules | `require()` inside an externalized server dependency | behavior: the migration guide documents the handling change for `require` calls in externalized modules | https://vite.dev/guide/migration |
| 23 | `import.meta.url` in UMD/IIFE builds | `import.meta.url` in an IIFE output | behavior: the migration guide documents the changed handling of `import.meta.url` for UMD/IIFE | https://vite.dev/guide/migration |
| 24 | `rolldown-vite` is the staged migration package | upgrading a plugin-heavy app in one step | docs: `rolldown-vite` is Vite 7 with Rolldown; the documented intermediate step before Vite 8 | https://vite.dev/guide/migration |
| 25 | `server.host` defaults to localhost, `server.allowedHosts` guards rebinding | `host: true` / `allowedHosts: 'all'` | docs: the dev server is localhost-only by default and the Host header is checked against `allowedHosts` | https://vite.dev/config/server-options · https://vite.dev/guide/troubleshooting |
| 26 | `server.fs.strict` / `fs.allow` / `fs.deny` | serving a linked monorepo package | docs: the file-system boundary; `allow` widens it, `deny` blocks patterns, `strict` keeps it on | https://vite.dev/config/server-options |
| 27 | `server.proxy` for dev-time API routing | disabling CORS in the backend | docs: proxy forwards matching paths so the browser sees a same-origin request | https://vite.dev/config/server-options |
| 28 | `preview` has its own host/port/allowedHosts/proxy | deploying `vite preview` | docs: preview serves `build.outDir` for local verification; it is not a production server | https://vite.dev/config/preview-options |
| 29 | `ssr.noExternal` / `ssr.external` | bundling every dependency for SSR | docs: SSR dependencies are externalized by default; `noExternal` forces bundling | https://vite.dev/config/ssr-options |
| 30 | `ssr.target: 'webworker'` | Node built-ins in an edge SSR build | docs: targets a Web Worker-like runtime; `ssr.resolve.conditions`/`externalConditions` pick the export conditions | https://vite.dev/config/ssr-options |
| 31 | The Environment API (`environments`, `this.environment`) | a shared plugin branching on `config.command` | behavior: Vite 6+ runs shared plugins per environment and exposes `this.environment`; the change pages document the migration | https://vite.dev/guide/api-environment · https://vite.dev/changes/per-environment-apis · https://vite.dev/changes/this-environment-in-hooks |
| 32 | `import.meta.env.SSR` | `typeof window === 'undefined'` | behavior: the SSR flag is statically replaced, so the dead branch is dropped from the other build | https://vite.dev/guide/env-and-mode |
| 33 | `import.meta.glob` patterns must be literals | a computed glob pattern | build: the transform expands string literals only | https://vite.dev/guide/features.md · https://vite.dev/guide/assets |
| 34 | `?url` / `?raw` / `?inline` / `?worker` suffixes | importing a file with no suffix and expecting a URL | behavior: without a suffix, files under `assetsInlineLimit` are inlined and larger ones become hashed assets | https://vite.dev/guide/assets |
| 35 | `public/` files are copied verbatim | importing `public/robots.txt` for its URL | docs: files in `public/` are served at the root path and copied unprocessed; reference them by absolute path | https://vite.dev/guide/assets · https://vite.dev/guide/static-deploy |
| 36 | `optimizeDeps` pre-bundles CJS and deep imports | excluding a CJS dependency | behavior: the dependency optimizer (Rolldown-powered in Vite 8) converts CJS to ESM; `include` forces a deep path, `exclude` keeps a package out | https://vite.dev/config/dep-optimization-options · https://vite.dev/guide/dep-pre-bundling |
| 37 | `build.chunkSizeWarningLimit` | raising the limit to silence the warning | docs: the warning marks a chunk large enough to delay first render; the performance guide's answer is code splitting | https://vite.dev/guide/performance · https://vite.dev/config/build-options |
| 38 | `base` is a top-level option baked into asset URLs | deploying under a sub-path with the default `/` | behavior: `base` is written into asset URLs and `import.meta.env.BASE_URL`; `vite preview` honours it | https://vite.dev/config/shared-options · https://vite.dev/guide/static-deploy |

## Patch drift

The pack pins 8.4.2 (`e6dcf986…`); the offline checkout used to validate these
permalinks is 8.4.4. The files cited above exist at both commits and the cited
ranges are inside the files, but a range can shift by a few lines between the
two patch releases. Treat the range as a locator, and re-read the file before
quoting an exact line in a review.

## Deferred (engine gap)

| Candidate | Remaining work |
| --- | --- |
| Empty member of an `envPrefix` array | VITE-006 uses `anyOf: [array, nonEmptyString]`, so `envPrefix: ['', 'CUSTOM_']` is accepted. Expressing "no element is the empty string" needs a negative array-element test that `checks` does not provide. |
| Option keys inside a config object | `build.target`, `build.minify`, `esbuild.*`, `ssr.noExternal` and the rest live several levels deep inside the `defineConfig({…})` literal; the engine's `checks` are keyed on call arguments, not on object-graph paths. |
| Plugin ordering (`enforce`/`apply`) | Reading plugin object fields and their relative order is not a modelled contract. |
| Effective configuration | Following config callbacks, async factories, plugin hooks and merges to assess the final client exposure is beyond the current static model. |
| Removed/changed build output behaviour | `BundleError` shape, CJS interop, format sniffing and the minifier change are runtime/build behaviours with no static misuse pattern to match. |

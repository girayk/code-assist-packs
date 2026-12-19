# vite

The [pack](../pack.json) pins [the npm release](https://registry.npmjs.org/vite/8.4.2) at [the upstream commit](https://github.com/vitejs/vite/commit/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6).

This pack checks object-form configuration merges, required arguments on configuration and environment helpers, the rejected empty `envPrefix`, the reserved `local` env mode, and declared Node.js compatibility.

See the [release evidence and synthetic examples](evidence.md) and the
[engine-independent contract inventory](sdk-contracts.md).

## Deterministic rules (7: 4 blocking, 3 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| VITE-001 | call `mergeConfig` argument 0 | yes | The base argument must be a configuration object; a callback is resolved first. Paired with the upstream test. |
| VITE-002 | call `mergeConfig` argument 1 | yes | The overrides argument must be a configuration object. Paired with the upstream test. |
| VITE-003 | call `resolveConfig`/`resolveEnvPrefix` argument 0 | no | A configuration argument is expected. |
| VITE-004 | call `loadEnv` argument 1 | no | The env directory (or `false`) must be passed. |
| VITE-005 | manifest `engines.node` | yes | The consumer Node range must overlap `^20.19.0 || >=22.12.0`. |
| VITE-006 | call `resolveEnvPrefix` field `envPrefix` | yes | An empty `envPrefix` throws "could lead unexpected exposure of sensitive information". Paired with the upstream test. |
| VITE-007 | call `loadEnv` argument 0 | no | `'local'` is rejected as a mode name; no upstream test asserts it. |

VITE-001, VITE-002, VITE-005 and VITE-006 are blocking. VITE-001 and VITE-002
were already blocking in the original pack and are paired with the upstream
`config.spec.ts` merge test; VITE-005 is a manifest engine check; VITE-006 is a
runtime throw with a paired upstream rejection test (`config.spec.ts` "throw
error if envPrefix contains ''"). VITE-003, VITE-004 and VITE-007 are advisory.

## Best practices (40 across 8 topics)

`core` renders inline in `guides/vite.md`; the other topics render as
`guides/vite/<topic>.md` with a compact index in the main guide (topic-split
mode).

| Topic | Count | Focus |
| --- | --- | --- |
| core | 5 | `defineConfig()`, the Node.js engine floor, the JavaScript API, `BundleError`, the Rolldown/Oxc pipeline. |
| config-and-plugins | 5 | `mergeConfig()` with objects, plugin `enforce`/`apply`, the deprecated `esbuild` option, `configResolved`, top-level `input`. |
| env-and-modes | 5 | Non-empty `envPrefix`, `loadEnv()` and the reserved `local` mode, which variables reach `import.meta.env`, built-in constants, `.env` precedence vs `MODE`. |
| assets-and-imports | 5 | `?url`/`?raw`/`?inline`/`?worker`, `public/`, `import.meta.glob`, `new URL(..., import.meta.url)`, `assetsInclude`/`assetsInlineLimit`. |
| ssr-and-environments | 5 | `ssr.noExternal`/`external`, the Environment API, `import.meta.env.SSR`, `ssr.target`/`ssr.resolve`, `optimizeDeps`. |
| build-and-chunking | 5 | The new default browser target, `manualChunks` removal and `rolldownOptions`, Oxc/Lightning CSS minifiers, `base`/`outDir`/`sourcemap`, chunk-size warnings. |
| security-and-dev-server | 5 | `server.host`/`allowedHosts`, `server.fs`, `server.proxy` instead of CORS changes, no credentials in the config, `preview`. |
| v8-upgrades | 5 | The `esbuild` → `oxc` mapping, CommonJS interop, `type`/`exports` without format sniffing, `rolldown-vite` as a staged path, removed options. |

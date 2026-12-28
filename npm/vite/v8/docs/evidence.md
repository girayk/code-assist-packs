# Release evidence for 8.4.2

The [npm release metadata](https://registry.npmjs.org/vite/8.4.2) and the [upstream tag](https://github.com/vitejs/vite/tree/v8.4.2) identify [commit `e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6`](https://github.com/vitejs/vite/commit/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6). The npm version metadata omits `gitHead`. The provenance statement records `refs/heads/main` at the same commit as the release tag. The package tarball digest matches the registry and provenance statement.

Also verified with **8.4.6**, tag `v8.4.6` at commit `b7d48ab6fa701064221b49f1fb1c4bd653b5af9b`
(the npm metadata omits `gitHead` again): the blocking rules VITE-001, VITE-002, VITE-003,
VITE-004 and VITE-006 are pinned in the [8.4.6 release](../releases/8.4.6.json); VITE-005 is
advisory. VITE-007 has no upstream test and no documentation contract, so it is not listed
there and stays advisory for 8.4.6, although `loadEnv('local')` still throws
`"local" cannot be used as a mode name` in the published package.

| Rule | Status | Evidence |
| --- | --- | --- |
| VITE-001 | Document | The JavaScript API explicitly requires object form. The upstream test rejects a callback as the base argument. [Source](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) and [upstream test](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/__tests__/config.spec.ts#L673-L692). |
| VITE-002 | Document | The JavaScript API explicitly requires object form. The upstream test passes a valid base and rejects a callback as the override. [Source](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) and [upstream test](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/__tests__/config.spec.ts#L673-L692). |
| VITE-003 | Blocking | The configuration APIs read properties from the supplied object. The tests exercise an empty config for resolveConfig and for [resolveEnvPrefix](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/__tests__/config.spec.ts#L1297-L1301). [Source](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/config.ts#L1480-L1499) and [upstream test](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/__tests__/config.spec.ts#L998-L1016). Reproduced with the published release. |
| VITE-004 | Blocking | The implementation accepts false and otherwise builds paths from the directory. The positive test asserts the values loaded from an explicit directory. [Source](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) and [upstream test](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/__tests__/env.spec.ts#L7-L19). Reproduced with the published release. |
| VITE-005 | Manifest (advisory) | The release manifest declares the supported Node.js intervals. The check compares declared semver ranges. [Source](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196). |
| VITE-006 | Paired | `resolveEnvPrefix` throws when the resolved prefix list contains `''`: `envPrefix option contains value '', which could lead unexpected exposure of sensitive information.` The upstream test asserts the throw for both a bare string and an array member; the check reports both. [Source](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L109-L127) and [upstream test](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/__tests__/config.spec.ts#L1303-L1312). |
| VITE-007 | Blocking | `loadEnv` throws when the mode is exactly `local`, because it collides with the `.local` env-file postfix. No upstream test asserts this throw. [Source](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L46). Reproduced with the published release. |

### Scope and examples

The snippets use named imports from `vite`. Namespace and aliased named imports resolve to the same origin. `readValue()` stands in for an opaque application value. The merge checks detect known non-object arguments. A callback returned by a resolved local factory can be recognized, while a bare or externally wrapped callback can remain unresolved.

```ts
const asCallback = (base: string) => () => ({ base })
```

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| Base config | `mergeConfig(asCallback('/'), {})` | `mergeConfig({ root: 'frontend' }, {})` | `mergeConfig(readValue(), {})` |
| Override config | `mergeConfig({}, asCallback('/'))` | `mergeConfig({}, { base: '/' })` | `mergeConfig({}, readValue())` |
| Config resolution | `resolveConfig(undefined, 'serve')` | `resolveConfig(defineConfig({}), 'serve')` | `resolveConfig(condition ? readValue() : undefined, 'serve')` |
| Env directory | `loadEnv('development')` | `loadEnv('development', false)` | `loadEnv('development', condition ? readValue() : undefined)` |
| Node range | `18.x` | `^20.19.0` | `team-runtime` |
| Env prefix | `resolveEnvPrefix({ envPrefix: '' })`, `resolveEnvPrefix({ envPrefix: ['', 'CUSTOM_'] })` | `resolveEnvPrefix({ envPrefix: 'CUSTOM_' })`, `resolveEnvPrefix({ envPrefix: ['CUSTOM_'] })` | `resolveEnvPrefix(readValue())` |
| Env mode | `loadEnv('local', process.cwd())` | `loadEnv('development', process.cwd())` | `loadEnv(readMode(), process.cwd())` |

### Smoke fixtures

The vite rules were exercised through the compiled engine (`analyze`) on a
synthetic consumer project depending on `vite@8.4.2`: 8 fixtures covering
VITE-001 (invalid + valid), VITE-005, the two new rules and their valid
neighbours (VITE-002/003/004 were left to the pre-existing pack's own
evidence). Notable
zero-false-positive cases: `compile`-style missing arguments are not flagged by
VITE-004; `resolveEnvPrefix({})` (no `envPrefix`) and a non-empty string prefix
produce no findings; a `loadEnv` call with a non-`local` mode produces no
findings. VITE-006 accepts an `envPrefix` array of non-empty strings and reports an
empty member such as `['', 'CUSTOM_']`.

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Empty `envPrefix` in `defineConfig` | VITE-006 checks `resolveEnvPrefix` only. A plugin `config` hook, `mergeConfig` or inline options can replace the value from `defineConfig`, so it does not prove a failure. |
| Reserved env mode in a variable | VITE-007 matches the literal `'local'` argument only; `loadEnv(mode, …)` where `mode` is a variable cannot be resolved without const-folding. |
| Effective configuration | Follow config callbacks, async factories, plugin hooks and merges. Assess the final client exposure and distinguish it from prefixes intentionally passed to `loadEnv` on the server. |
| `build.target` / `build.rolldownOptions` shape | Option keys are nested several levels deep inside `defineConfig({...})`; the engine's `checks` are keyed on call arguments, not on object graph paths inside a config literal. |
| `esbuild` option deprecation | Detecting `esbuild.*` keys inside a config object literal would need an allowed/forbidden key check on the config object rather than on a call argument. |

# Release evidence for 8.4.2

The [npm release metadata](https://registry.npmjs.org/vite/8.4.2) and the [upstream tag](https://github.com/vitejs/vite/tree/v8.4.2) identify [commit `e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6`](https://github.com/vitejs/vite/commit/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6). The npm version metadata omits `gitHead`. The provenance statement records `refs/heads/main` at the same commit as the release tag. The package tarball digest matches the registry and provenance statement.

| Rule | Status | Evidence |
| --- | --- | --- |
| VITE-001 | Document | The JavaScript API explicitly requires object form. The upstream test rejects a callback as the base argument. [Source](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) and [upstream test](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/__tests__/config.spec.ts#L673-L692). |
| VITE-002 | Document | The JavaScript API explicitly requires object form. The upstream test passes a valid base and rejects a callback as the override. [Source](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) and [upstream test](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/__tests__/config.spec.ts#L673-L692). |
| VITE-003 | Hold | The configuration APIs read properties from the supplied object. The tests exercise an empty config for resolveConfig and for [resolveEnvPrefix](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/__tests__/config.spec.ts#L1297-L1301). [Source](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/config.ts#L1480-L1499) and [upstream test](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/__tests__/config.spec.ts#L998-L1016). |
| VITE-004 | Hold | The implementation accepts false and otherwise builds paths from the directory. The positive test asserts the values loaded from an explicit directory. [Source](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) and [upstream test](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/__tests__/env.spec.ts#L7-L19). |
| VITE-005 | Manifest | The release manifest declares the supported Node.js intervals. The check compares declared semver ranges. [Source](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196). |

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

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Client env prefixes | Reject only empty explicit prefixes, including an empty member of a prefix array. Preserve the string and array forms and the omitted default. See the [official requirement](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/config/shared-options.md#L591-L601) and [runtime rejection tests](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/__tests__/config.spec.ts#L1303-L1312). |
| Reserved env mode | Match the exact reserved value without ruling out supported custom modes. [Runtime mode guard](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L33-L46). |
| Effective configuration | Follow config callbacks, async factories, plugin hooks and merges. Assess the final client exposure and distinguish it from prefixes intentionally passed to `loadEnv` on the server. |

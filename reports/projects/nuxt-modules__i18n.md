# nuxt-modules/i18n

The scan reported no problems. 8 of the 115 checks stayed open.

| | |
|---|---|
| Project | [nuxt-modules/i18n](https://github.com/nuxt-modules/i18n), "Internationalization for Nuxt" |
| Commit | [`8973d7d`](https://github.com/nuxt-modules/i18n/tree/8973d7d25e31ca6c470335cc38a26846c67f799a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 277 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 115 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 14 | The code follows the rule |
| Open | 8 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 93 | The rule does not concern this place or the installed version |
| **Total** | **115** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nuxt-modules__i18n.csv](nuxt-modules__i18n.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **8** | |

<details>
<summary>All 8 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NUXT-003` | [src/runtime/context.ts:105](https://github.com/nuxt-modules/i18n/blob/8973d7d25e31ca6c470335cc38a26846c67f799a/src/runtime/context.ts#L105) | Cannot verify #imports#useCookie secure |
| 2 | `NUXT-003` | [src/runtime/shared/detection.ts:20](https://github.com/nuxt-modules/i18n/blob/8973d7d25e31ca6c470335cc38a26846c67f799a/src/runtime/shared/detection.ts#L20) | A condition decides whether #app#useCookie runs |
| 3 | `NUXT-006` | [src/runtime/plugins/route-locale-detect.ts:43](https://github.com/nuxt-modules/i18n/blob/8973d7d25e31ca6c470335cc38a26846c67f799a/src/runtime/plugins/route-locale-detect.ts#L43) | A condition decides whether #imports#createError runs |
| 4 | `NUXT-012` | [src/runtime/composables/index.ts:250](https://github.com/nuxt-modules/i18n/blob/8973d7d25e31ca6c470335cc38a26846c67f799a/src/runtime/composables/index.ts#L250) | Unresolved argument of #imports#useCookie |
| 5 | `NUXT-012` | [src/runtime/context.ts:105](https://github.com/nuxt-modules/i18n/blob/8973d7d25e31ca6c470335cc38a26846c67f799a/src/runtime/context.ts#L105) | Unresolved argument of #imports#useCookie |
| 6 | `NUXT-012` | [src/runtime/shared/detection.ts:20](https://github.com/nuxt-modules/i18n/blob/8973d7d25e31ca6c470335cc38a26846c67f799a/src/runtime/shared/detection.ts#L20) | A condition decides whether #app#useCookie runs |
| 7 | `VUE-008` | [src/runtime/composables/index.ts:106](https://github.com/nuxt-modules/i18n/blob/8973d7d25e31ca6c470335cc38a26846c67f799a/src/runtime/composables/index.ts#L106) | A condition decides whether vue#watch runs |
| 8 | `VUE-008` | [src/runtime/plugins/i18n.ts:77](https://github.com/nuxt-modules/i18n/blob/8973d7d25e31ca6c470335cc38a26846c67f799a/src/runtime/plugins/i18n.ts#L77) | A condition decides whether vue#watch runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 4.1.12 | 0 | 0 | 0 | 92 |
| `vue` | 3.5.48 | 0 | 11 | 2 | 0 |
| `nuxt` | 4.7.1 | 0 | 3 | 6 | 1 |
| **Total** | | **0** | **14** | **8** | **93** |

<details>
<summary>Results by rule (12 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`NUXT-003`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 0 | 2 | 1 |
| [`NUXT-004`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L23-L28) | 0 | 2 | 0 | 0 |
| [`NUXT-006`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/error.ts#L57-L70) | 0 | 0 | 1 | 0 |
| [`NUXT-012`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 0 | 3 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 29 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 20 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 13 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 29 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 0 | 2 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 11 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **Version not found.** The lock file does not show a usable version of `nuxt`, so their rules did not run.
- **No rule pack.** 61 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@iconify-json/logos`, `@iconify-json/lucide`, `@iconify-json/simple-icons`, `@iconify-json/vscode-icons`, `@intlify/core`, `@intlify/h3`, `@intlify/message-compiler`, `@intlify/shared`, `@intlify/unplugin-vue-i18n`, `@intlify/utils`, `@miyaneee/rollup-plugin-json5`, `@nuxt/eslint-config`, `@nuxt/fonts`, `@nuxt/kit`, `@nuxt/module-builder`, `@nuxt/schema`, `@nuxt/scripts`, `@nuxt/vite-server`, `@oxc-project/types`, `@rollup/plugin-yaml`, `@takumi-rs/core`, `@vue/compiler-sfc`, `better-sqlite3`, `bumpp`, `confbox`, `consola`, `cookie-es`, `defu`, `docus`, `eslint`, `eslint-plugin-perfectionist`, `eslint-typegen`, `get-port-please`, `h3`, `jiti`, `knip`, `knitwork`, `magic-string`, `mlly`, `nitro`, `nitropack`, `nuxt-llms`, `ofetch`, `oxc-parser`, `oxc-transform`, `oxc-walker`, `pathe`, `playwright-core`, `scule`, `sirv`, `tinyexec`, `typescript`, `ufo`, `unbuild`, `undici`, `unhead`, `unplugin`, `unrouting`, `vue-i18n`, `vue-router`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nuxt-modules/i18n.git
cd i18n
git checkout 8973d7d25e31ca6c470335cc38a26846c67f799a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

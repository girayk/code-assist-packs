# clementguillot/graphoenix

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [clementguillot/graphoenix](https://github.com/clementguillot/graphoenix) |
| Commit | [`ef7077b`](https://github.com/clementguillot/graphoenix/tree/ef7077b4dbc0ebcd1969c1ee6c7d6ee7c9a365a2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 26 JavaScript and TypeScript files, not counting type declarations |

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `nuxt` | 4.4.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.2 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.1 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.2 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.31 | 0 | 0 | 0 | 0 |
| `zod` | 4.3.6 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **0** |

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 7.3.1 (rules cover 8.x), `vitest` 4.1.2 (rules cover 5.x).
- **No matching code.** The rules for `nuxt`, `tailwindcss`, `vue`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 45 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@compodium/nuxt`, `@eslint/js`, `@iconify-json/lucide`, `@jnxplus/nx-gradle`, `@nuxt/devtools`, `@nuxt/eslint-config`, `@nuxt/kit`, `@nuxt/test-utils`, `@nuxt/ui`, `@nx-tools/container-metadata`, `@nx-tools/nx-container`, `@nx/eslint`, `@nx/eslint-plugin`, `@nx/js`, `@nx/nuxt`, `@nx/vite`, `@nx/vitest`, `@nx/web`, `@nx/workspace`, `@swc-node/register`, `@swc/core`, `@swc/helpers`, `@tanstack/vue-table`, `@types/node`, `@vitejs/plugin-vue`, `@vitest/coverage-v8`, `@vitest/ui`, `@vue/test-utils`, `@vueuse/core`, `@vueuse/nuxt`, `eslint`, `eslint-config-prettier`, `h3`, `happy-dom`, `jiti`, `jsdom`, `nuxt-auth-utils`, `nx`, `prettier`, `sass`, `tslib`, `typescript`, `typescript-eslint`, `vue-router`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/clementguillot/graphoenix.git
cd graphoenix
git checkout ef7077b4dbc0ebcd1969c1ee6c7d6ee7c9a365a2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

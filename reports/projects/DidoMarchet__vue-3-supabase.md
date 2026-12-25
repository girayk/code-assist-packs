# DidoMarchet/vue-3-supabase

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [DidoMarchet/vue-3-supabase](https://github.com/DidoMarchet/vue-3-supabase), "Simple Vue 3 wrap for Supabase.js Client (v2) build with Vitejs" |
| Commit | [`8a32f04`](https://github.com/DidoMarchet/vue-3-supabase/tree/8a32f049b629f891a15a532fecfb6c9936ef1a2d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 5 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@supabase/supabase-js`, `vite`, `vue`, so their rules did not run.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitejs/plugin-vue`, `@vue/compiler-sfc`, `@vue/eslint-config-typescript`, `babel-eslint`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-vue`, `prettier`, `typescript`, `vite-plugin-dts`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DidoMarchet/vue-3-supabase.git
cd vue-3-supabase
git checkout 8a32f049b629f891a15a532fecfb6c9936ef1a2d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

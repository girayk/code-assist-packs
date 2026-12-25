# nyars-jiten/nyars

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [nyars-jiten/nyars](https://github.com/nyars-jiten/nyars) |
| Commit | [`d8437f1`](https://github.com/nyars-jiten/nyars/tree/d8437f167d83677602b0cf8372868213c47f5e77) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 60 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `nuxt`, `tailwindcss`, `vue`, `yup`, so their rules did not run.
- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@antfu/eslint-config`, `@iconify-json/ic`, `@iconify-json/material-symbols`, `@iconify-json/mdi`, `@iconify-json/ooui`, `@iconify-json/tabler`, `@iconify-json/uil`, `@nuxt/devtools`, `@nuxt/eslint`, `@nuxt/fonts`, `@nuxt/icon`, `@nuxtjs/i18n`, `@pinia/nuxt`, `@tailwindcss/vite`, `@types/set-cookie-parser`, `@vee-validate/nuxt`, `@vee-validate/yup`, `@vueuse/core`, `@vueuse/nuxt`, `cal-heatmap`, `eslint`, `fp-ts`, `io-ts`, `nuxt-typed-router`, `pinia`, `set-cookie-parser`, `tailwind-merge`, `tailwind-variants`, `typescript`, `v-lazy-show`, `vee-validate`, `vue-router`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nyars-jiten/nyars.git
cd nyars
git checkout d8437f167d83677602b0cf8372868213c47f5e77
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

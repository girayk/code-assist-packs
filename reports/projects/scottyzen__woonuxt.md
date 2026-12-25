# scottyzen/woonuxt

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [scottyzen/woonuxt](https://github.com/scottyzen/woonuxt) |
| Commit | [`141ae30`](https://github.com/scottyzen/woonuxt/tree/141ae308cd5f89d1cba94bb3285be9d079b7dbb0) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 33 JavaScript and TypeScript files, not counting type declarations |

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `graphql` | 16.15.0 | 0 | 0 | 0 | 0 |
| `nuxt` | 4.7.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **0** |

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `graphql` 16.15.0 (rules cover 17.x).
- **No matching code.** The rules for `nuxt`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@graphql-codegen/add`, `@graphql-codegen/cli`, `@graphql-codegen/typescript`, `@graphql-codegen/typescript-graphql-request`, `@graphql-codegen/typescript-operations`, `@iconify-json/ion`, `@nuxt/eslint`, `@nuxt/icon`, `@nuxt/image`, `@nuxtjs/i18n`, `@stripe/stripe-js`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@vite-pwa/nuxt`, `@vueuse/core`, `esbuild`, `eslint`, `graphql-request`, `prettier`, `reka-ui`, `tailwind-merge`, `typescript`, `vue-i18n`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/scottyzen/woonuxt.git
cd woonuxt
git checkout 141ae308cd5f89d1cba94bb3285be9d079b7dbb0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

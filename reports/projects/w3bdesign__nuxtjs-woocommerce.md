# w3bdesign/nuxtjs-woocommerce

The scan reported no problems.

| | |
|---|---|
| Project | [w3bdesign/nuxtjs-woocommerce](https://github.com/w3bdesign/nuxtjs-woocommerce) |
| Commit | [`5d2deb1`](https://github.com/w3bdesign/nuxtjs-woocommerce/tree/5d2deb19d15df3c270ce10e79d8e79be2be5a4a7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 33 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 14 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 14 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **14** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [w3bdesign__nuxtjs-woocommerce.csv](w3bdesign__nuxtjs-woocommerce.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vue` | 3.5.47 | 0 | 9 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 2 | 0 | 0 |
| `graphql` | 17.1.0 | 0 | 1 | 0 | 0 |
| `nuxt` | 4.7.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `yup` | 1.7.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **14** | **0** | **0** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 9 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `rxjs`, `tailwindcss`, `yup` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/client`, `@iconify-json/lucide`, `@nuxt/eslint`, `@nuxt/fonts`, `@nuxt/hints`, `@nuxt/icon`, `@nuxt/image`, `@nuxtjs/algolia`, `@nuxtjs/sitemap`, `@pinia/nuxt`, `@playwright/test`, `@tailwindcss/vite`, `@types/sanitize-html`, `eslint`, `htmlparser2`, `nuxt-schema-org`, `pinia`, `pinia-plugin-persistedstate`, `prettier`, `sanitize-html`, `typescript`, `vee-validate`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/w3bdesign/nuxtjs-woocommerce.git
cd nuxtjs-woocommerce
git checkout 5d2deb19d15df3c270ce10e79d8e79be2be5a4a7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

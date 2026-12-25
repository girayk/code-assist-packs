# VuTV-dev/base_nuxt4

The scan reported no problems.

| | |
|---|---|
| Project | [VuTV-dev/base_nuxt4](https://github.com/VuTV-dev/base_nuxt4) |
| Commit | [`a6f7e66`](https://github.com/VuTV-dev/base_nuxt4/tree/a6f7e6662ef3ce8ee41c2423916c44dbf455970a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 41 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 25 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 21 | The rule does not concern this place or the installed version |
| **Total** | **25** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [VuTV-dev__base_nuxt4.csv](VuTV-dev__base_nuxt4.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.25.76 | 0 | 0 | 0 | 19 |
| `nuxt` | 4.3.0 | 0 | 2 | 0 | 2 |
| `vue` | 3.5.27 | 0 | 2 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `vitest` | 4.0.18 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **4** | **0** | **21** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NUXT-003`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 0 | 0 | 2 |
| [`NUXT-012`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 2 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 2 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 0 | 1 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 6 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 11 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `tailwindcss` 3.4.19 (rules cover 4.x), `vitest` 4.0.18 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No rule pack.** 29 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nuxt/eslint`, `@nuxtjs/i18n`, `@nuxtjs/tailwindcss`, `@pinia/nuxt`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/addon-links`, `@storybook/vue3`, `@storybook/vue3-vite`, `@vee-validate/zod`, `@vitest/coverage-v8`, `@vitest/ui`, `autoprefixer`, `class-variance-authority`, `clsx`, `cypress`, `eslint`, `happy-dom`, `lucide-vue-next`, `pinia`, `postcss`, `shadcn-nuxt`, `start-server-and-test`, `storybook`, `tailwind-merge`, `tailwindcss-animate`, `typescript`, `vee-validate`, `vue-router`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/VuTV-dev/base_nuxt4.git
cd base_nuxt4
git checkout a6f7e6662ef3ce8ee41c2423916c44dbf455970a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

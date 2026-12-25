# Nucleify/Nucleify

The scan reported no problems.

| | |
|---|---|
| Project | [Nucleify/Nucleify](https://github.com/Nucleify/Nucleify) |
| Commit | [`28b14a8`](https://github.com/Nucleify/Nucleify/tree/28b14a801233b0c959f96d11e7ac35e93e93c1d3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 440 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 38 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 9 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 29 | The rule does not concern this place or the installed version |
| **Total** | **38** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Nucleify__Nucleify.csv](Nucleify__Nucleify.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.12 | 0 | 0 | 0 | 26 |
| `vue` | 3.5.40 | 0 | 6 | 0 | 0 |
| `nuxt` | 4.6.3 | 0 | 2 | 0 | 0 |
| `vitest` | 3.2.0 | 0 | 0 | 0 | 2 |
| `astro` | 5.18.2 | 0 | 0 | 0 | 1 |
| `svelte` | 5.57.2 | 0 | 1 | 0 | 0 |
| `@supabase/supabase-js` | 2.105.1 | 0 | 0 | 0 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **9** | **0** | **29** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 13 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 13 |
| [`NUXT-007`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/index.ts#L6-L8) | 0 | 2 | 0 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 1 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 1 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 5 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `astro` 5.18.2 (rules cover 7.x), `vitest` 3.2.0 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `@supabase/supabase-js` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 40 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@iconify-json/mdi`, `@nuxt/icon`, `@nuxt/kit`, `@nuxt/test-utils`, `@nuxtjs/critters`, `@nuxtjs/google-fonts`, `@nuxtjs/html-validator`, `@nuxtjs/i18n`, `@nuxtjs/sitemap`, `@supabase/ssr`, `@testing-library/jest-dom`, `@vue/compiler-dom`, `@vue/compiler-sfc`, `@vue/test-utils`, `animejs`, `chart.js`, `citty`, `dotenv`, `happy-dom`, `highlight.js`, `html-validate`, `husky`, `jsdom`, `lit`, `marked`, `nucleify-ui`, `nuxt-link-checker`, `nuxt-schema-org`, `nuxt-seo-utils`, `nuxt-vitalizer`, `oxc-parser`, `sass`, `stylelint`, `stylelint-config-standard-scss`, `supabase`, `tsx`, `typescript`, `vue-router`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Nucleify/Nucleify.git
cd Nucleify
git checkout 28b14a801233b0c959f96d11e7ac35e93e93c1d3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

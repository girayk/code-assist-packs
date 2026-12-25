# erpgap/storefront-ui

The scan reported no problems. 3 of the 24 checks stayed open.

| | |
|---|---|
| Project | [erpgap/storefront-ui](https://github.com/erpgap/storefront-ui) |
| Commit | [`3eca46b`](https://github.com/erpgap/storefront-ui/tree/3eca46b396241c5e7e506a46103fd54d54e47380) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 272 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 24 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 14 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **24** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [erpgap__storefront-ui.csv](erpgap__storefront-ui.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **3** | |

<details>
<summary>All 3 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NUXT-002` | [layers/core/composables/useStateList.ts:21](https://github.com/erpgap/storefront-ui/blob/3eca46b396241c5e7e506a46103fd54d54e47380/layers/core/composables/useStateList.ts#L21) | Unresolved argument of nuxt/app#useAsyncData |
| 2 | `NUXT-004` | [layers/core/composables/useStateList.ts:12](https://github.com/erpgap/storefront-ui/blob/3eca46b396241c5e7e506a46103fd54d54e47380/layers/core/composables/useStateList.ts#L12) | Unresolved argument of nuxt/app#useState |
| 3 | `VUE-010` | [layers/checkout/composables/useCheckout.ts:14](https://github.com/erpgap/storefront-ui/blob/3eca46b396241c5e7e506a46103fd54d54e47380/layers/checkout/composables/useCheckout.ts#L14) | Unresolved argument of vue#readonly |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `nuxt` | 4.6.3 | 0 | 6 | 2 | 0 |
| `vitest` | 5.0.5 | 0 | 8 | 0 | 0 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 7 |
| `vue` | 3.5.44 | 0 | 0 | 1 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **14** | **3** | **7** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 1 |
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`NUXT-002`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L411-L415) | 0 | 1 | 1 | 0 |
| [`NUXT-004`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L23-L28) | 0 | 3 | 1 | 0 |
| [`NUXT-007`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/index.ts#L6-L8) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 7 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ioredis` 5.11.1 (rules cover 6.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 48 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@adyen/adyen-web`, `@commitlint/cli`, `@commitlint/config-conventional`, `@erpgap/odoo-sdk`, `@graphql-codegen/add`, `@graphql-codegen/cli`, `@graphql-codegen/typescript`, `@iconify-json/ion`, `@nuxt/devtools`, `@nuxt/eslint`, `@nuxt/icon`, `@nuxt/image`, `@nuxt/scripts`, `@nuxtjs/google-fonts`, `@nuxtjs/i18n`, `@nuxtjs/robots`, `@nuxtjs/sitemap`, `@pinia/nuxt`, `@playwright/test`, `@storefront-ui/typography`, `@storefront-ui/vue`, `@stripe/stripe-js`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@types/lodash-es`, `@types/object-hash`, `@vue-storefront/sdk`, `@vueuse/core`, `@vueuse/nuxt`, `bowser`, `currency.js`, `dotenv`, `eslint`, `git-cz`, `h3`, `husky`, `lodash-es`, `nitropack`, `nuxt-delay-hydration`, `nuxt-typed-router`, `nuxt-viewport`, `object-hash`, `ofetch`, `typescript`, `unstorage`, `vue-router`, `vue-toastification`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/erpgap/storefront-ui.git
cd storefront-ui
git checkout 3eca46b396241c5e7e506a46103fd54d54e47380
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

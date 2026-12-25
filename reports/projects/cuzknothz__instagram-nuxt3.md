# cuzknothz/instagram-nuxt3

The scan reported no problems.

| | |
|---|---|
| Project | [cuzknothz/instagram-nuxt3](https://github.com/cuzknothz/instagram-nuxt3) |
| Commit | [`de8756b`](https://github.com/cuzknothz/instagram-nuxt3/tree/de8756b0bb05181f74aea46885ab6a4c3edd4fdb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 149 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **5** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cuzknothz__instagram-nuxt3.csv](cuzknothz__instagram-nuxt3.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `axios` | 1.6.1 | 0 | 2 | 0 | 1 |
| `nuxt` | 3.8.1 | 0 | 0 | 0 | 1 |
| `yup` | 1.3.2 | 0 | 1 | 0 | 0 |
| `@sentry/node` | 7.80.0 | 0 | 0 | 0 | 0 |
| `jsonwebtoken` | 9.0.2 | 0 | 0 | 0 | 0 |
| `next-auth` | 4.22.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.1 | 0 | 0 | 0 | 0 |
| `vitest` | 0.31.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **3** | **0** | **2** |

<details>
<summary>Results by rule (5 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`NUXT-007`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/index.ts#L6-L8) | 0 | 0 | 0 | 1 |
| [`YUP-001`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/Reference.ts#L32-L38) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sentry/node` 7.80.0 (rules cover 11.x), `nuxt` 3.8.1 (rules cover 4.x), `vitest` 0.31.4 (rules cover 5.x).
- **No matching code.** The rules for `jsonwebtoken`, `next-auth`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 86 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@dicebear/collection`, `@dicebear/core`, `@morev/vue-transitions`, `@nuxt/content`, `@nuxt/devalue`, `@nuxt/devtools`, `@nuxt/image-edge`, `@nuxt/test-utils-edge`, `@nuxt/ufo`, `@nuxtjs/algolia`, `@nuxtjs/device`, `@nuxtjs/eslint-config-typescript`, `@nuxtjs/eslint-module`, `@nuxtjs/fontaine`, `@nuxtjs/html-validator`, `@nuxtjs/i18n`, `@nuxtjs/pwa`, `@nuxtjs/robots`, `@nuxtjs/supabase`, `@nuxtjs/tailwindcss`, `@nuxtjs/web-vitals`, `@pinia-plugin-persistedstate/nuxt`, `@pinia/nuxt`, `@sentry/tracing`, `@sidebase/nuxt-auth`, `@tailwindcss/line-clamp`, `@tailwindcss/typography`, `@twicpics/components`, `@types/jwt-decode`, `@types/node`, `@types/uuid`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vercel/analytics`, `@vite-pwa/nuxt`, `@vue/eslint-config-standard`, `@vueuse/core`, `@vueuse/nuxt`, `add`, `autoprefixer`, `axios-debug-log`, `camelcase-keys`, `custom-vue-scrollbar`, `devalue`, `devfools`, `eslint`, `eslint-config-prettier`, `eslint-plugin-nuxt`, `eslint-plugin-prettier`, `eslint-plugin-vue`, `gsap`, `jwt-decode`, `keen-slider`, `magic-regexp`, `moment`, `nanoid`, `node-fetch-native`, `nuxt-graphql-client`, `nuxt-icon`, `nuxt-ionic`, `nuxt-lodash`, `nuxt-logrocket`, `nuxt-security`, `nuxt-seo-kit`, `nuxt-svgo`, `nuxt-typed-router`, `pinia`, `postcss`, `postcss-custom-properties`, `prettier`, `prettier-plugin-tailwindcss`, `sass`, `socket.io-client`, `tailwind-clip-path`, `tailwind-scrollbar`, `tailwind-scrollbar-hide`, `three`, `troisjs`, `typescript`, `uuid`, `vee-validate`, `vite-plugin-eslint`, `vite-plugin-pwa`, `vite-svg-loader`, `vue-gtag-next`, `vue3-lottie`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cuzknothz/instagram-nuxt3.git
cd instagram-nuxt3
git checkout de8756b0bb05181f74aea46885ab6a4c3edd4fdb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

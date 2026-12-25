# aortem/dartstream

The scan reported no problems. 14 of the 62 checks stayed open.

| | |
|---|---|
| Project | [aortem/dartstream](https://github.com/aortem/dartstream) |
| Commit | [`81f043e`](https://github.com/aortem/dartstream/tree/81f043ec008490a70a50205bfa42f309022f688f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 84 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 62 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 21 | The code follows the rule |
| Open | 14 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 27 | The rule does not concern this place or the installed version |
| **Total** | **62** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aortem__dartstream.csv](aortem__dartstream.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **14** | |

<details>
<summary>All 14 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NUXT-003` | [dartstream/example/nuxt/plugins/00-promotekit.client.ts:19](https://github.com/aortem/dartstream/blob/81f043ec008490a70a50205bfa42f309022f688f/dartstream/example/nuxt/plugins/00-promotekit.client.ts#L19) | A condition decides whether nuxt/app#useCookie runs |
| 2 | `NUXT-012` | [dartstream/example/nuxt/plugins/00-promotekit.client.ts:19](https://github.com/aortem/dartstream/blob/81f043ec008490a70a50205bfa42f309022f688f/dartstream/example/nuxt/plugins/00-promotekit.client.ts#L19) | A condition decides whether nuxt/app#useCookie runs |
| 3 | `VUE-005` | [dartstream/backend/packages/standard/standard\_extensions/auth/providers/auth0/example/auth0-vue-test/src/main.js:6](https://github.com/aortem/dartstream/blob/81f043ec008490a70a50205bfa42f309022f688f/dartstream/backend/packages/standard/standard_extensions/auth/providers/auth0/example/auth0-vue-test/src/main.js#L6) | Unresolved argument of vue#createApp |
| 4 | `VUE-005` | [dartstream/backend/packages/standard/standard\_extensions/auth/providers/auth0/example/auth0-vue/src/main.ts:10](https://github.com/aortem/dartstream/blob/81f043ec008490a70a50205bfa42f309022f688f/dartstream/backend/packages/standard/standard_extensions/auth/providers/auth0/example/auth0-vue/src/main.ts#L10) | Unresolved argument of vue#createApp |
| 5 | `VUE-005` | [dartstream/backend/packages/standard/standard\_extensions/auth/providers/entraid/example/entraid-vue-test/src/main.js:7](https://github.com/aortem/dartstream/blob/81f043ec008490a70a50205bfa42f309022f688f/dartstream/backend/packages/standard/standard_extensions/auth/providers/entraid/example/entraid-vue-test/src/main.js#L7) | Unresolved argument of vue#createApp |
| 6 | `VUE-005` | [dartstream/backend/packages/standard/standard\_extensions/auth/providers/fingerprint/example/fingerprint-vue/src/main.js:5](https://github.com/aortem/dartstream/blob/81f043ec008490a70a50205bfa42f309022f688f/dartstream/backend/packages/standard/standard_extensions/auth/providers/fingerprint/example/fingerprint-vue/src/main.js#L5) | Unresolved argument of vue#createApp |
| 7 | `VUE-005` | [dartstream/backend/packages/standard/standard\_extensions/auth/providers/okta/example/okta-test-app/src/main.js:6](https://github.com/aortem/dartstream/blob/81f043ec008490a70a50205bfa42f309022f688f/dartstream/backend/packages/standard/standard_extensions/auth/providers/okta/example/okta-test-app/src/main.js#L6) | Unresolved argument of vue#createApp |
| 8 | `VUE-007` | [dartstream/backend/packages/standard/standard\_extensions/auth/providers/auth0/example/auth0-vue-test/src/main.js:6](https://github.com/aortem/dartstream/blob/81f043ec008490a70a50205bfa42f309022f688f/dartstream/backend/packages/standard/standard_extensions/auth/providers/auth0/example/auth0-vue-test/src/main.js#L6) | Unresolved argument of vue#createApp |
| 9 | `VUE-007` | [dartstream/backend/packages/standard/standard\_extensions/auth/providers/auth0/example/auth0-vue/src/main.ts:12](https://github.com/aortem/dartstream/blob/81f043ec008490a70a50205bfa42f309022f688f/dartstream/backend/packages/standard/standard_extensions/auth/providers/auth0/example/auth0-vue/src/main.ts#L12) | Unresolved argument of vue#createApp |
| 10 | `VUE-007` | [dartstream/backend/packages/standard/standard\_extensions/auth/providers/auth0/example/auth0-vue/src/main.ts:20](https://github.com/aortem/dartstream/blob/81f043ec008490a70a50205bfa42f309022f688f/dartstream/backend/packages/standard/standard_extensions/auth/providers/auth0/example/auth0-vue/src/main.ts#L20) | Unresolved argument of vue#createApp |
| 11 | `VUE-007` | [dartstream/backend/packages/standard/standard\_extensions/auth/providers/auth0/example/auth0-vue/src/main.ts:21](https://github.com/aortem/dartstream/blob/81f043ec008490a70a50205bfa42f309022f688f/dartstream/backend/packages/standard/standard_extensions/auth/providers/auth0/example/auth0-vue/src/main.ts#L21) | Unresolved argument of vue#createApp |
| 12 | `VUE-007` | [dartstream/backend/packages/standard/standard\_extensions/auth/providers/entraid/example/entraid-vue-test/src/main.js:7](https://github.com/aortem/dartstream/blob/81f043ec008490a70a50205bfa42f309022f688f/dartstream/backend/packages/standard/standard_extensions/auth/providers/entraid/example/entraid-vue-test/src/main.js#L7) | Unresolved argument of vue#createApp |
| 13 | `VUE-007` | [dartstream/backend/packages/standard/standard\_extensions/auth/providers/fingerprint/example/fingerprint-vue/src/main.js:5](https://github.com/aortem/dartstream/blob/81f043ec008490a70a50205bfa42f309022f688f/dartstream/backend/packages/standard/standard_extensions/auth/providers/fingerprint/example/fingerprint-vue/src/main.js#L5) | Unresolved argument of vue#createApp |
| 14 | `VUE-007` | [dartstream/backend/packages/standard/standard\_extensions/auth/providers/okta/example/okta-test-app/src/main.js:6](https://github.com/aortem/dartstream/blob/81f043ec008490a70a50205bfa42f309022f688f/dartstream/backend/packages/standard/standard_extensions/auth/providers/okta/example/okta-test-app/src/main.js#L6) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vue` | 3.5.27, 3.5.32 | 0 | 11 | 12 | 0 |
| `@vitejs/plugin-react` | 4.7.0, 5.1.3 | 0 | 0 | 0 | 18 |
| `nuxt` | 4.2.1 | 0 | 6 | 2 | 4 |
| `axios` | 1.13.4 | 0 | 2 | 0 | 1 |
| `react-dom` | 18.3.1, 19.2.4 | 0 | 2 | 0 | 1 |
| `vite` | 5.4.21, 7.3.1 | 0 | 0 | 0 | 3 |
| `react` | 18.3.1, 19.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **21** | **14** | **27** |

<details>
<summary>Results by rule (20 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`NUXT-003`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 0 | 1 | 4 |
| [`NUXT-004`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L23-L28) | 0 | 1 | 0 | 0 |
| [`NUXT-012`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 4 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 1 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 3 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 5 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 5 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 5 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 7 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0, 5.1.3 (rules cover 6.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `vite` 5.4.21, 7.3.1 (rules cover 8.x).
- **No matching code.** The rules for `react` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@antora/cli`, `@antora/site-generator-default`, `@auth0/auth0-vue`, `@eslint/js`, `@gtm-support/vue-gtm`, `@nuxt/content`, `@nuxt/eslint`, `@nuxt/icon`, `@nuxt/image`, `@nuxt/scripts`, `@nuxtjs/tailwindcss`, `@tanstack/vue-table`, `@tsconfig/node24`, `@types/node`, `@types/react`, `@types/react-dom`, `@unhead/vue`, `@vitejs/plugin-vue`, `@vue/tsconfig`, `better-sqlite3`, `chart.js`, `concurrently`, `cypress`, `cypress-parallel`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `firebase`, `globals`, `gulp`, `magic-sdk`, `npm-run-all2`, `pinia`, `shepherd.js`, `typescript`, `vite-plugin-vue-devtools`, `vue-chartjs`, `vue-multiselect`, `vue-router`, `vue-toastification`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aortem/dartstream.git
cd dartstream
git checkout 81f043ec008490a70a50205bfa42f309022f688f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

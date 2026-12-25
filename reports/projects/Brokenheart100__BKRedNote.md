# Brokenheart100/BKRedNote

The scan reported no problems. 3 of the 26 checks stayed open.

| | |
|---|---|
| Project | [Brokenheart100/BKRedNote](https://github.com/Brokenheart100/BKRedNote) |
| Commit | [`30c4db0`](https://github.com/Brokenheart100/BKRedNote/tree/30c4db0a5b2826c2a298c10591c4c3737cc04177) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 19 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 26 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 13 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 10 | The rule does not concern this place or the installed version |
| **Total** | **26** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Brokenheart100__BKRedNote.csv](Brokenheart100__BKRedNote.csv).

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
| 1 | `NUXT-003` | [Src/BKRedNote.Web/app/stores/user.ts:20](https://github.com/Brokenheart100/BKRedNote/blob/30c4db0a5b2826c2a298c10591c4c3737cc04177/Src/BKRedNote.Web/app/stores/user.ts#L20) | Cannot verify nuxt/app#useCookie secure |
| 2 | `NUXT-003` | [Src/BKRedNote.Web/app/stores/user.ts:21](https://github.com/Brokenheart100/BKRedNote/blob/30c4db0a5b2826c2a298c10591c4c3737cc04177/Src/BKRedNote.Web/app/stores/user.ts#L21) | Cannot verify nuxt/app#useCookie secure |
| 3 | `VUE-005` | [Src/bknote.vue.frontend/src/main.ts:6](https://github.com/Brokenheart100/BKRedNote/blob/30c4db0a5b2826c2a298c10591c4c3737cc04177/Src/bknote.vue.frontend/src/main.ts#L6) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `nuxt` | 4.2.2 | 0 | 7 | 2 | 3 |
| `@vitejs/plugin-react` | 5.1.1 | 0 | 0 | 0 | 6 |
| `vue` | 3.5.26 | 0 | 3 | 1 | 0 |
| `react` | 19.2.1 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.2.1 | 0 | 1 | 0 | 0 |
| `vite` | 7.2.6, 7.3.0 | 0 | 0 | 0 | 1 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| `zod` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **13** | **3** | **10** |

<details>
<summary>Results by rule (18 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NUXT-003`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 0 | 2 | 3 |
| [`NUXT-004`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L23-L28) | 0 | 1 | 0 | 0 |
| [`NUXT-007`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/index.ts#L6-L8) | 0 | 1 | 0 | 0 |
| [`NUXT-012`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 5 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.1.1 (rules cover 6.x), `vite` 7.2.6, 7.3.0 (rules cover 8.x).
- **No matching code.** The rules for `tailwindcss`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 37 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@bg-dev/nuxt-naiveui`, `@eslint/js`, `@nuxt/eslint`, `@nuxt/icon`, `@nuxt/image`, `@nuxt/ui`, `@nuxtjs/tailwindcss`, `@opentelemetry/api`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/sdk-node`, `@pinia/nuxt`, `@tailwindcss/vite`, `@tsconfig/node24`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-vue`, `@vue/eslint-config-typescript`, `@vue/tsconfig`, `@vueuse/core`, `@vueuse/nuxt`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eslint-plugin-vue`, `globals`, `jiti`, `naive-ui`, `npm-run-all2`, `pinia`, `typescript`, `typescript-eslint`, `vfonts`, `vite-plugin-vue-devtools`, `vue-router`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Brokenheart100/BKRedNote.git
cd BKRedNote
git checkout 30c4db0a5b2826c2a298c10591c4c3737cc04177
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

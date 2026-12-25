# LisovskiyIvan/captioncraft-frontend

The scan reported no problems. 6 of the 9 checks stayed open.

| | |
|---|---|
| Project | [LisovskiyIvan/captioncraft-frontend](https://github.com/LisovskiyIvan/captioncraft-frontend) |
| Commit | [`e5fb2cc`](https://github.com/LisovskiyIvan/captioncraft-frontend/tree/e5fb2cc05020401bdbd2c458ae59b7d0874317d8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 7 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 9 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **9** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [LisovskiyIvan__captioncraft-frontend.csv](LisovskiyIvan__captioncraft-frontend.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **6** | |

<details>
<summary>All 6 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VUE-005` | [main.ts:11](https://github.com/LisovskiyIvan/captioncraft-frontend/blob/e5fb2cc05020401bdbd2c458ae59b7d0874317d8/main.ts#L11) | Unresolved argument of vue#createApp |
| 2 | `VUE-007` | [main.ts:12](https://github.com/LisovskiyIvan/captioncraft-frontend/blob/e5fb2cc05020401bdbd2c458ae59b7d0874317d8/main.ts#L12) | Unresolved argument of vue#createApp |
| 3 | `VUE-007` | [main.ts:23](https://github.com/LisovskiyIvan/captioncraft-frontend/blob/e5fb2cc05020401bdbd2c458ae59b7d0874317d8/main.ts#L23) | Unresolved argument of vue#createApp |
| 4 | `VUE-007` | [main.ts:24](https://github.com/LisovskiyIvan/captioncraft-frontend/blob/e5fb2cc05020401bdbd2c458ae59b7d0874317d8/main.ts#L24) | Unresolved argument of vue#createApp |
| 5 | `VUE-007` | [main.ts:25](https://github.com/LisovskiyIvan/captioncraft-frontend/blob/e5fb2cc05020401bdbd2c458ae59b7d0874317d8/main.ts#L25) | Unresolved argument of vue#createApp |
| 6 | `VUE-007` | [main.ts:26](https://github.com/LisovskiyIvan/captioncraft-frontend/blob/e5fb2cc05020401bdbd2c458ae59b7d0874317d8/main.ts#L26) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vue` | 3.5.12 | 0 | 2 | 6 | 0 |
| `tailwindcss` | 3.4.15 | 0 | 0 | 0 | 1 |
| `vite` | 5.4.11 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2** | **6** | **1** |

<details>
<summary>Results by rule (5 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`TAILWIND-003`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L871-L875) | 0 | 0 | 0 | 1 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 5 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `tailwindcss` 3.4.15 (rules cover 4.x), `vite` 5.4.11 (rules cover 8.x).
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@primevue/themes`, `@tsconfig/node22`, `@types/node`, `@vitejs/plugin-vue`, `@vue/eslint-config-prettier`, `@vue/eslint-config-typescript`, `@vue/tsconfig`, `@vueuse/core`, `@vueuse/motion`, `autoprefixer`, `eslint`, `eslint-plugin-vue`, `npm-run-all2`, `postcss`, `prettier`, `primeicons`, `primevue`, `sass`, `tailwindcss-primeui`, `typescript`, `vite-plugin-vue-devtools`, `vue-router`, `vue-tsc`, `vue3-lottie`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/LisovskiyIvan/captioncraft-frontend.git
cd captioncraft-frontend
git checkout e5fb2cc05020401bdbd2c458ae59b7d0874317d8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

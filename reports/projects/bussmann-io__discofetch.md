# bussmann-io/discofetch

The scan reported no problems. 5 of the 7 checks stayed open.

| | |
|---|---|
| Project | [bussmann-io/discofetch](https://github.com/bussmann-io/discofetch), "🪩 The fetch client that types itself." |
| Commit | [`cfac9e6`](https://github.com/bussmann-io/discofetch/tree/cfac9e6fc26e1d07cc1ad2e83fb577980b39091f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 16 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 7 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2 | The code follows the rule |
| Open | 5 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **7** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bussmann-io__discofetch.csv](bussmann-io__discofetch.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **5** | |

<details>
<summary>All 5 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `OPENAPI-FETCH-005` | [src/runtime/client.ts:6](https://github.com/bussmann-io/discofetch/blob/cfac9e6fc26e1d07cc1ad2e83fb577980b39091f/src/runtime/client.ts#L6) | Cannot verify openapi-fetch#default fetch |
| 2 | `OPENAPI-FETCH-006` | [src/runtime/client.ts:6](https://github.com/bussmann-io/discofetch/blob/cfac9e6fc26e1d07cc1ad2e83fb577980b39091f/src/runtime/client.ts#L6) | Cannot verify openapi-fetch#default bodySerializer |
| 3 | `OPENAPI-FETCH-007` | [src/runtime/client.ts:6](https://github.com/bussmann-io/discofetch/blob/cfac9e6fc26e1d07cc1ad2e83fb577980b39091f/src/runtime/client.ts#L6) | Cannot verify openapi-fetch#default querySerializer |
| 4 | `OPENAPI-FETCH-008` | [src/runtime/client.ts:6](https://github.com/bussmann-io/discofetch/blob/cfac9e6fc26e1d07cc1ad2e83fb577980b39091f/src/runtime/client.ts#L6) | Unresolved argument of openapi-fetch#default |
| 5 | `VUE-005` | [examples/vite/src/main.ts:5](https://github.com/bussmann-io/discofetch/blob/cfac9e6fc26e1d07cc1ad2e83fb577980b39091f/examples/vite/src/main.ts#L5) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `openapi-fetch` | 0.17.0 | 0 | 0 | 4 | 0 |
| `vue` | 3.5.43 | 0 | 2 | 1 | 0 |
| `nuxt` | 4.5.2, 4.6.4 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2** | **5** | **0** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 0 | 1 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `nuxt`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@antfu/eslint-config`, `@nuxt/kit`, `@nuxt/module-builder`, `@nuxt/schema`, `@types/node`, `@vitejs/plugin-vue`, `@vue/tsconfig`, `autodisco`, `consola`, `defu`, `eslint`, `openapi-typescript`, `typescript`, `unbuild`, `unplugin`, `vue-router`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bussmann-io/discofetch.git
cd discofetch
git checkout cfac9e6fc26e1d07cc1ad2e83fb577980b39091f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# CaccaBOT/CaccaBOT

The scan reported no problems. 7 of the 9 checks stayed open.

| | |
|---|---|
| Project | [CaccaBOT/CaccaBOT](https://github.com/CaccaBOT/CaccaBOT), "The official CaccaBOT project" |
| Commit | [`0bf7bee`](https://github.com/CaccaBOT/CaccaBOT/tree/0bf7beebae7d49923ff009cab89542eaa01eb373) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 161 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 9 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2 | The code follows the rule |
| Open | 7 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **9** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CaccaBOT__CaccaBOT.csv](CaccaBOT__CaccaBOT.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **7** | |

<details>
<summary>All 7 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VUE-005` | [client/src/main.ts:19](https://github.com/CaccaBOT/CaccaBOT/blob/0bf7beebae7d49923ff009cab89542eaa01eb373/client/src/main.ts#L19) | Unresolved argument of vue#createApp |
| 2 | `VUE-007` | [client/src/main.ts:19](https://github.com/CaccaBOT/CaccaBOT/blob/0bf7beebae7d49923ff009cab89542eaa01eb373/client/src/main.ts#L19) | Unresolved argument of vue#createApp |
| 3 | `VUE-007` | [client/src/main.ts:19](https://github.com/CaccaBOT/CaccaBOT/blob/0bf7beebae7d49923ff009cab89542eaa01eb373/client/src/main.ts#L19) | Unresolved argument of vue#createApp |
| 4 | `VUE-007` | [client/src/main.ts:19](https://github.com/CaccaBOT/CaccaBOT/blob/0bf7beebae7d49923ff009cab89542eaa01eb373/client/src/main.ts#L19) | Unresolved argument of vue#createApp |
| 5 | `VUE-007` | [client/src/main.ts:19](https://github.com/CaccaBOT/CaccaBOT/blob/0bf7beebae7d49923ff009cab89542eaa01eb373/client/src/main.ts#L19) | Unresolved argument of vue#createApp |
| 6 | `VUE-007` | [client/src/main.ts:19](https://github.com/CaccaBOT/CaccaBOT/blob/0bf7beebae7d49923ff009cab89542eaa01eb373/client/src/main.ts#L19) | Unresolved argument of vue#createApp |
| 7 | `VUE-007` | [client/src/main.ts:19](https://github.com/CaccaBOT/CaccaBOT/blob/0bf7beebae7d49923ff009cab89542eaa01eb373/client/src/main.ts#L19) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vue` | 3.5.13 | 0 | 2 | 7 | 0 |
| `tailwindcss` | 4.0.9 | 0 | 0 | 0 | 0 |
| `vite` | 5.4.11 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2** | **7** | **0** |

<details>
<summary>Results by rule (4 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 6 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 5.4.11 (rules cover 8.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `fastify`, `socket.io`, so their rules did not run.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 73 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@ericedouard/fastify-socket.io`, `@fastify/autoload`, `@fastify/compress`, `@fastify/cors`, `@fastify/static`, `@fastify/swagger`, `@fastify/swagger-ui`, `@iconify-json/akar-icons`, `@iconify-json/ant-design`, `@iconify-json/fluent`, `@iconify-json/heroicons`, `@iconify-json/heroicons-outline`, `@iconify-json/hugeicons`, `@iconify-json/ic`, `@iconify-json/iconoir`, `@iconify-json/line-md`, `@iconify-json/material-symbols`, `@iconify-json/mdi`, `@iconify-json/ri`, `@iconify-json/si`, `@iconify-json/simple-icons`, `@iconify-json/streamline`, `@iconify-json/tabler`, `@iconify-json/uil`, `@iconify-json/weui`, `@programic/vue3-tooltip`, `@swc/core`, `@swc/helpers`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@types/node`, `@types/node-schedule`, `@types/showdown`, `@types/three`, `@unhead/vue`, `@vitejs/plugin-vue`, `@vue/compiler-sfc`, `apexcharts`, `autoprefixer`, `better-sqlite3`, `daisyui`, `discord.js`, `dotenv`, `draco3d`, `gsap`, `js-confetti`, `lenis`, `loglevel`, `marked`, `marked-katex-extension`, `moment`, `moment-timezone`, `node-schedule`, `npm`, `pinia`, `prettier`, `prettier-plugin-tailwindcss`, `prettier-plugin-vue`, `puppeteer`, `regenerator-runtime`, `socket.io-client`, `three`, `ts-node`, `typescript`, `unplugin-icons`, `vite-plugin-pwa`, `vite-plugin-static-copy`, `vue-router`, `vue-toastification`, `vue-tsc`, `vue3-apexcharts`, `workbox-window`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CaccaBOT/CaccaBOT.git
cd CaccaBOT
git checkout 0bf7beebae7d49923ff009cab89542eaa01eb373
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

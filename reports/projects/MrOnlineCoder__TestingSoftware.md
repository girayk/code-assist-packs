# MrOnlineCoder/TestingSoftware

The scan reported no problems. 6 of the 31 checks stayed open.

| | |
|---|---|
| Project | [MrOnlineCoder/TestingSoftware](https://github.com/MrOnlineCoder/TestingSoftware) |
| Commit | [`51205a9`](https://github.com/MrOnlineCoder/TestingSoftware/tree/51205a9fde671eba6b9fbca89ca8586063ab83fd) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 81 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 31 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 23 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **31** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MrOnlineCoder__TestingSoftware.csv](MrOnlineCoder__TestingSoftware.csv).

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
| 1 | `VUE-005` | [frontend/src/main.ts:16](https://github.com/MrOnlineCoder/TestingSoftware/blob/51205a9fde671eba6b9fbca89ca8586063ab83fd/frontend/src/main.ts#L16) | Unresolved argument of vue#createApp |
| 2 | `VUE-007` | [frontend/src/main.ts:19](https://github.com/MrOnlineCoder/TestingSoftware/blob/51205a9fde671eba6b9fbca89ca8586063ab83fd/frontend/src/main.ts#L19) | Unresolved argument of vue#createApp |
| 3 | `VUE-007` | [frontend/src/main.ts:20](https://github.com/MrOnlineCoder/TestingSoftware/blob/51205a9fde671eba6b9fbca89ca8586063ab83fd/frontend/src/main.ts#L20) | Unresolved argument of vue#createApp |
| 4 | `VUE-007` | [frontend/src/main.ts:21](https://github.com/MrOnlineCoder/TestingSoftware/blob/51205a9fde671eba6b9fbca89ca8586063ab83fd/frontend/src/main.ts#L21) | Unresolved argument of vue#createApp |
| 5 | `VUE-007` | [frontend/src/main.ts:29](https://github.com/MrOnlineCoder/TestingSoftware/blob/51205a9fde671eba6b9fbca89ca8586063ab83fd/frontend/src/main.ts#L29) | Unresolved argument of vue#createApp |
| 6 | `VUE-007` | [frontend/src/main.ts:30](https://github.com/MrOnlineCoder/TestingSoftware/blob/51205a9fde671eba6b9fbca89ca8586063ab83fd/frontend/src/main.ts#L30) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vue` | 3.5.43 | 0 | 12 | 6 | 0 |
| `fastify` | 5.12.5 | 0 | 6 | 0 | 2 |
| `drizzle-orm` | 0.45.3 | 0 | 5 | 0 | 0 |
| `vite` | 8.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **23** | **6** | **2** |

<details>
<summary>Results by rule (15 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 5 | 0 | 0 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-007`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L1053-L1058) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 1 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 1 | 0 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 1 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 1 | 0 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 1 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 5 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 1 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 9 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 37 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@fastify/cookie`, `@fastify/cors`, `@fastify/multipart`, `@fastify/static`, `@fastify/swagger`, `@fastify/swagger-ui`, `@fastify/type-provider-typebox`, `@primeuix/themes`, `@sinclair/typebox`, `@techstark/opencv-js`, `@types/better-sqlite3`, `@types/dotenv-safe`, `@types/node`, `@types/qrcode`, `@vitejs/plugin-vue`, `better-sqlite3`, `dompurify`, `dotenv-safe`, `drizzle-kit`, `eslint`, `eslint-plugin-vue`, `eta`, `globals`, `jsqr`, `marked`, `pdf-lib`, `pinia`, `primeicons`, `primevue`, `qrcode`, `sharp`, `tsx`, `typescript`, `typescript-eslint`, `vue-router`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MrOnlineCoder/TestingSoftware.git
cd TestingSoftware
git checkout 51205a9fde671eba6b9fbca89ca8586063ab83fd
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

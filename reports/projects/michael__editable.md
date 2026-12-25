# michael/editable

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [michael/editable](https://github.com/michael/editable) |
| Commit | [`7e81e09`](https://github.com/michael/editable/tree/7e81e0942ac66dd58c5f700db42de8ee635e680c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 204 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 223 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 169 | The code follows the rule |
| Open | 53 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **223** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [michael__editable.csv](michael__editable.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `SVELTEKIT-010`, 1 place

| | |
|---|---|
| Rule | `SVELTEKIT-010` ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186)) |
| Severity | Warning |
| Library | `@sveltejs/kit` 3.2.0 |
| Review | Confirmed by reading the code |

**Problem.** json() and text() are deprecated in SvelteKit 3.

**Fix.** Return Response.json(data, init) or new Response(text, init) from endpoints.

<details>
<summary>The place</summary>

- [src/routes/static-paths.json/+server.ts:14](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/static-paths.json/%2Bserver.ts#L14)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 34 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 19 | It is added in a way that the source does not show completely. |
| **Total** | **53** | |

<details>
<summary>All 53 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SVELTEKIT-002` | [src/app/api.remote.ts:225](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/app/api.remote.ts#L225) | A condition decides whether @sveltejs/kit#error runs |
| 2 | `SVELTEKIT-002` | [src/app/api.remote.ts:257](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/app/api.remote.ts#L257) | A condition decides whether @sveltejs/kit#error runs |
| 3 | `SVELTEKIT-002` | [src/lib/server/auth.ts:132](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/lib/server/auth.ts#L132) | A condition decides whether @sveltejs/kit#error runs |
| 4 | `SVELTEKIT-002` | [src/routes/api/assets/+server.ts:24](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/api/assets/%2Bserver.ts#L24) | A condition decides whether @sveltejs/kit#error runs |
| 5 | `SVELTEKIT-002` | [src/routes/api/assets/+server.ts:38](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/api/assets/%2Bserver.ts#L38) | A condition decides whether @sveltejs/kit#error runs |
| 6 | `SVELTEKIT-002` | [src/routes/api/assets/+server.ts:86](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/api/assets/%2Bserver.ts#L86) | A condition decides whether @sveltejs/kit#error runs |
| 7 | `SVELTEKIT-002` | [src/routes/api/assets/+server.ts:99](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/api/assets/%2Bserver.ts#L99) | A condition decides whether @sveltejs/kit#error runs |
| 8 | `SVELTEKIT-002` | [src/routes/api/assets/\[asset\_id\]/variants/+server.ts:38](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/api/assets/%5Basset_id%5D/variants/%2Bserver.ts#L38) | A condition decides whether @sveltejs/kit#error runs |
| 9 | `SVELTEKIT-002` | [src/routes/api/assets/\[asset\_id\]/variants/+server.ts:42](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/api/assets/%5Basset_id%5D/variants/%2Bserver.ts#L42) | A condition decides whether @sveltejs/kit#error runs |
| 10 | `SVELTEKIT-002` | [src/routes/api/assets/\[asset\_id\]/variants/+server.ts:69](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/api/assets/%5Basset_id%5D/variants/%2Bserver.ts#L69) | A condition decides whether @sveltejs/kit#error runs |
| 11 | `SVELTEKIT-002` | [src/routes/assets/\[...path\]/+server.ts:91](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/assets/%5B...path%5D/%2Bserver.ts#L91) | A condition decides whether @sveltejs/kit#error runs |
| 12 | `SVELTEKIT-002` | [src/routes/assets/\[...path\]/+server.ts:125](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/assets/%5B...path%5D/%2Bserver.ts#L125) | A condition decides whether @sveltejs/kit#error runs |
| 13 | `SVELTEKIT-002` | [src/routes/assets/\[...path\]/+server.ts:148](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/assets/%5B...path%5D/%2Bserver.ts#L148) | A condition decides whether @sveltejs/kit#error runs |
| 14 | `SVELTEKIT-002` | [src/routes/new/+page.server.ts:24](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/new/%2Bpage.server.ts#L24) | A condition decides whether @sveltejs/kit#error runs |
| 15 | `SVELTEKIT-002` | [src/routes/static-paths.json/+server.ts:9](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/static-paths.json/%2Bserver.ts#L9) | A condition decides whether @sveltejs/kit#error runs |
| 16 | `SVELTEKIT-003` | [src/hooks.server.ts:61](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/hooks.server.ts#L61) | A condition decides whether @sveltejs/kit#redirect runs |
| 17 | `SVELTEKIT-003` | [src/hooks.server.ts:94](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/hooks.server.ts#L94) | A condition decides whether @sveltejs/kit#redirect runs |
| 18 | `SVELTEKIT-003` | [src/hooks.server.ts:105](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/hooks.server.ts#L105) | A condition decides whether @sveltejs/kit#redirect runs |
| 19 | `SVELTEKIT-003` | [src/routes/login/+page.server.ts:9](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/login/%2Bpage.server.ts#L9) | A condition decides whether @sveltejs/kit#redirect runs |
| 20 | `VALIBOT-006` | [src/routes/mcp/+server.ts:179](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L179) | Cannot verify valibot#safeParse ~run |
| 21 | `VALIBOT-007` | [src/routes/mcp/+server.ts:73](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L73) | Cannot verify valibot#pipe ~run |
| 22 | `VALIBOT-007` | [src/routes/mcp/+server.ts:78](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L78) | Cannot verify valibot#pipe ~run |
| 23 | `VALIBOT-007` | [src/routes/mcp/+server.ts:94](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L94) | Cannot verify valibot#pipe ~run |
| 24 | `VALIBOT-007` | [src/routes/mcp/+server.ts:96](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L96) | Cannot verify valibot#pipe ~run |
| 25 | `VALIBOT-007` | [src/routes/mcp/+server.ts:112](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L112) | Cannot verify valibot#pipe ~run |
| 26 | `VALIBOT-007` | [src/routes/mcp/+server.ts:116](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L116) | Cannot verify valibot#pipe ~run |
| 27 | `VALIBOT-007` | [src/routes/mcp/+server.ts:128](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L128) | Cannot verify valibot#pipe ~run |
| 28 | `VALIBOT-007` | [src/routes/mcp/+server.ts:153](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L153) | Cannot verify valibot#pipe ~run |
| 29 | `VALIBOT-007` | [src/routes/mcp/+server.ts:154](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L154) | Cannot verify valibot#pipe ~run |
| 30 | `VALIBOT-007` | [src/routes/mcp/+server.ts:159](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L159) | Cannot verify valibot#pipe ~run |
| 31 | `VALIBOT-008` | [src/routes/mcp/+server.ts:73](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L73) | Unresolved argument of valibot#pipe |
| 32 | `VALIBOT-008` | [src/routes/mcp/+server.ts:78](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L78) | Unresolved argument of valibot#pipe |
| 33 | `VALIBOT-008` | [src/routes/mcp/+server.ts:94](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L94) | Unresolved argument of valibot#pipe |
| 34 | `VALIBOT-008` | [src/routes/mcp/+server.ts:96](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L96) | Unresolved argument of valibot#pipe |
| 35 | `VALIBOT-008` | [src/routes/mcp/+server.ts:112](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L112) | Unresolved argument of valibot#pipe |
| 36 | `VALIBOT-008` | [src/routes/mcp/+server.ts:116](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L116) | Unresolved argument of valibot#pipe |
| 37 | `VALIBOT-008` | [src/routes/mcp/+server.ts:128](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L128) | Unresolved argument of valibot#pipe |
| 38 | `VALIBOT-008` | [src/routes/mcp/+server.ts:153](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L153) | Unresolved argument of valibot#pipe |
| 39 | `VALIBOT-008` | [src/routes/mcp/+server.ts:154](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L154) | Unresolved argument of valibot#pipe |
| 40 | `VALIBOT-008` | [src/routes/mcp/+server.ts:159](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L159) | Unresolved argument of valibot#pipe |
| 41 | `VALIBOT-015` | [src/app/api.remote.ts:44](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/app/api.remote.ts#L44) | Cannot verify valibot#record ~run |
| 42 | `VALIBOT-015` | [src/app/api.remote.ts:55](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/app/api.remote.ts#L55) | Cannot verify valibot#record ~run |
| 43 | `VALIBOT-015` | [src/app/api.remote.ts:56](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/app/api.remote.ts#L56) | Cannot verify valibot#optional ~run |
| 44 | `VALIBOT-015` | [src/app/api.remote.ts:57](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/app/api.remote.ts#L57) | Cannot verify valibot#optional ~run |
| 45 | `VALIBOT-015` | [src/app/api.remote.ts:59](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/app/api.remote.ts#L59) | Cannot verify valibot#record ~run |
| 46 | `VALIBOT-015` | [src/app/api.remote.ts:60](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/app/api.remote.ts#L60) | Cannot verify valibot#array ~run |
| 47 | `VALIBOT-015` | [src/app/api.remote.ts:62](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/app/api.remote.ts#L62) | Cannot verify valibot#array ~run |
| 48 | `VALIBOT-015` | [src/app/api.remote.ts:62](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/app/api.remote.ts#L62) | Cannot verify valibot#optional ~run |
| 49 | `VALIBOT-015` | [src/app/api.remote.ts:64](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/app/api.remote.ts#L64) | Cannot verify valibot#optional ~run |
| 50 | `VALIBOT-015` | [src/app/api.remote.ts:174](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/app/api.remote.ts#L174) | Cannot verify valibot#record ~run |
| 51 | `VALIBOT-015` | [src/routes/mcp/+server.ts:77](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L77) | Cannot verify valibot#optional ~run |
| 52 | `VALIBOT-015` | [src/routes/mcp/+server.ts:95](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L95) | Cannot verify valibot#optional ~run |
| 53 | `VALIBOT-015` | [src/routes/mcp/+server.ts:158](https://github.com/michael/editable/blob/7e81e0942ac66dd58c5f700db42de8ee635e680c/src/routes/mcp/%2Bserver.ts#L158) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.0 | 0 | 121 | 0 | 0 |
| `@sveltejs/kit` | 3.2.0 | 1 | 31 | 19 | 0 |
| `valibot` | 1.5.0 | 0 | 15 | 34 | 0 |
| `svelte` | 5.58.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **169** | **53** | **0** |

<details>
<summary>Results by rule (17 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-001`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/package.json#L197-L199) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-002`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86) | 0 | 28 | 15 | 0 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 2 | 4 | 0 |
| [`SVELTEKIT-010`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186) | 1 | 0 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 1 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 10 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 10 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 13 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 15 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 25 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 29 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 7 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 56 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 52 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/compat`, `@eslint/js`, `@jsquash/webp`, `@mediabunny/aac-encoder`, `@sveltejs/adapter-node`, `@sveltejs/load-config`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/forms`, `@tailwindcss/vite`, `@twinkleplop/bash`, `@twinkleplop/core`, `@twinkleplop/css`, `@twinkleplop/diff`, `@twinkleplop/diff-basic`, `@twinkleplop/dotenv`, `@twinkleplop/go`, `@twinkleplop/html`, `@twinkleplop/http`, `@twinkleplop/ini`, `@twinkleplop/javascript`, `@twinkleplop/json`, `@twinkleplop/jsonc`, `@twinkleplop/markdown`, `@twinkleplop/python`, `@twinkleplop/rust`, `@twinkleplop/shellsession`, `@twinkleplop/sql`, `@twinkleplop/svelte`, `@twinkleplop/toml`, `@twinkleplop/tsx`, `@twinkleplop/typescript`, `@twinkleplop/yaml`, `@types/node`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@valibot/to-json-schema`, `aws4fetch`, `eslint`, `eslint-config-prettier`, `eslint-plugin-svelte`, `globals`, `happy-dom`, `mdast-util-from-markdown`, `mediabunny`, `nanoid`, `prettier`, `prettier-plugin-svelte`, `prettier-plugin-tailwindcss`, `slugify`, `svedit`, `svelte-check`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/michael/editable.git
cd editable
git checkout 7e81e0942ac66dd58c5f700db42de8ee635e680c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

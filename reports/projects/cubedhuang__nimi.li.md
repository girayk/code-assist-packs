# cubedhuang/nimi.li

The scan reported no problems. 4 of the 10 checks stayed open.

| | |
|---|---|
| Project | [cubedhuang/nimi.li](https://github.com/cubedhuang/nimi.li) |
| Commit | [`3d9573e`](https://github.com/cubedhuang/nimi.li/tree/3d9573e3bd377b1247a432466b8b51a1482787cf) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 38 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 10 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 6 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **10** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cubedhuang__nimi.li.csv](cubedhuang__nimi.li.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **4** | |

<details>
<summary>All 4 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SVELTEKIT-002` | [src/routes/\[nimi\]/+page.server.ts:71](https://github.com/cubedhuang/nimi.li/blob/3d9573e3bd377b1247a432466b8b51a1482787cf/src/routes/%5Bnimi%5D/%2Bpage.server.ts#L71) | A condition decides whether @sveltejs/kit#error runs |
| 2 | `SVELTEKIT-002` | [src/routes/internal/api/words/\[lang\]/+server.ts:17](https://github.com/cubedhuang/nimi.li/blob/3d9573e3bd377b1247a432466b8b51a1482787cf/src/routes/internal/api/words/%5Blang%5D/%2Bserver.ts#L17) | A condition decides whether @sveltejs/kit#error runs |
| 3 | `SVELTEKIT-003` | [src/routes/ilo-ku/\[phrase\]/+page.server.ts:6](https://github.com/cubedhuang/nimi.li/blob/3d9573e3bd377b1247a432466b8b51a1482787cf/src/routes/ilo-ku/%5Bphrase%5D/%2Bpage.server.ts#L6) | A condition decides whether @sveltejs/kit#redirect runs |
| 4 | `VITE-007` | [vite.config.ts:15](https://github.com/cubedhuang/nimi.li/blob/3d9573e3bd377b1247a432466b8b51a1482787cf/vite.config.ts#L15) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@sveltejs/kit` | 3.0.1 | 0 | 5 | 3 | 0 |
| `vite` | 8.3.3 | 0 | 1 | 1 | 0 |
| `svelte` | 5.57.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **6** | **4** | **0** |

<details>
<summary>Results by rule (4 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTEKIT-002`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86) | 0 | 4 | 2 | 0 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 1 | 1 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `svelte`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 29 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@axe-core/playwright`, `@cloudflare/workers-types`, `@eslint/compat`, `@eslint/js`, `@kulupu-linku/sona`, `@playwright/test`, `@sveltejs/adapter-cloudflare`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@types/nprogress`, `@types/pngjs`, `bits-ui`, `eslint`, `eslint-config-prettier`, `eslint-plugin-svelte`, `fastest-levenshtein`, `globals`, `jpeg-js`, `nprogress`, `pngjs`, `postcss`, `prettier`, `prettier-plugin-svelte`, `prettier-plugin-tailwindcss`, `svelte-check`, `tslib`, `typescript`, `typescript-eslint`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cubedhuang/nimi.li.git
cd nimi.li
git checkout 3d9573e3bd377b1247a432466b8b51a1482787cf
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

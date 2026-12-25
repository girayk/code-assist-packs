# PaperMC/fill-ui

The scan reported no problems. 2 of the 3 checks stayed open.

| | |
|---|---|
| Project | [PaperMC/fill-ui](https://github.com/PaperMC/fill-ui) |
| Commit | [`f04d8f4`](https://github.com/PaperMC/fill-ui/tree/f04d8f4f5da7ed76c2d461d06faf51e57f228bee) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 41 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **3** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [PaperMC__fill-ui.csv](PaperMC__fill-ui.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SVELTEKIT-013` | [src/lib/auth.svelte.ts:75](https://github.com/PaperMC/fill-ui/blob/f04d8f4f5da7ed76c2d461d06faf51e57f228bee/src/lib/auth.svelte.ts#L75) | A condition decides whether $app/navigation#goto runs |
| 2 | `SVELTEKIT-014` | [src/lib/auth.svelte.ts:75](https://github.com/PaperMC/fill-ui/blob/f04d8f4f5da7ed76c2d461d06faf51e57f228bee/src/lib/auth.svelte.ts#L75) | A condition decides whether $app/navigation#goto runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@sveltejs/kit` | 3.2.0 | 0 | 1 | 2 | 0 |
| `graphql` | 17.1.0 | 0 | 0 | 0 | 0 |
| `svelte` | 5.57.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.4 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1** | **2** | **0** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-013`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2642-L2644) | 0 | 0 | 1 | 0 |
| [`SVELTEKIT-014`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2637-L2667) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `graphql`, `svelte`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 37 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/compat`, `@eslint/js`, `@fontsource-variable/inter`, `@graphql-codegen/cli`, `@graphql-codegen/client-preset`, `@iconify-json/lucide`, `@iconify/tailwind4`, `@internationalized/date`, `@lucide/svelte`, `@scalar/sveltekit`, `@sveltejs/adapter-auto`, `@sveltejs/adapter-cloudflare`, `@sveltejs/load-config`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@urql/exchange-graphcache`, `@urql/svelte`, `bits-ui`, `clsx`, `eslint`, `eslint-config-prettier`, `eslint-plugin-svelte`, `globals`, `mode-watcher`, `prettier`, `prettier-plugin-svelte`, `prettier-plugin-tailwindcss`, `runed`, `shadcn-svelte`, `svelte-check`, `svelte-sonner`, `svelte2tsx`, `tailwind-merge`, `tailwind-variants`, `tw-animate-css`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/PaperMC/fill-ui.git
cd fill-ui
git checkout f04d8f4f5da7ed76c2d461d06faf51e57f228bee
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

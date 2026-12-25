# julien-blanchon/xivly

The scan reported no problems.

| | |
|---|---|
| Project | [julien-blanchon/xivly](https://github.com/julien-blanchon/xivly), "Xivly — papers without distraction" |
| Commit | [`34e0cc5`](https://github.com/julien-blanchon/xivly/tree/34e0cc5d903f9500d1e86db1c5f5a0e32f36f321) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 78 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 13 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 13 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **13** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [julien-blanchon__xivly.csv](julien-blanchon__xivly.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.0.3 | 0 | 9 | 0 | 0 |
| `@sveltejs/kit` | 3.0.1 | 0 | 4 | 0 | 0 |
| `svelte` | 5.57.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **13** | **0** | **0** |

<details>
<summary>Results by rule (5 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTEKIT-013`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2642-L2644) | 0 | 2 | 0 | 0 |
| [`SVELTEKIT-014`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2637-L2667) | 0 | 2 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 3 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 2 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `svelte`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@iconify-json/lucide`, `@iconify/tailwind4`, `@playwright/test`, `@sveltejs/adapter-static`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tauri-apps/plugin-clipboard-manager`, `@tauri-apps/plugin-dialog`, `@tauri-apps/plugin-fs`, `@tauri-apps/plugin-opener`, `@tauri-apps/plugin-store`, `@types/chrome`, `@types/wicg-file-system-access`, `bits-ui`, `clsx`, `fflate`, `knip`, `pdfjs-dist`, `svelte-check`, `svelte-pdf-mini`, `tailwind-merge`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/julien-blanchon/xivly.git
cd xivly
git checkout 34e0cc5d903f9500d1e86db1c5f5a0e32f36f321
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

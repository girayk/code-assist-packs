# paradoxum-wikis/Statistics-Editor

The scan reported no problems. 2 of the 11 checks stayed open.

| | |
|---|---|
| Project | [paradoxum-wikis/Statistics-Editor](https://github.com/paradoxum-wikis/Statistics-Editor) |
| Commit | [`d7ce023`](https://github.com/paradoxum-wikis/Statistics-Editor/tree/d7ce0231efe900cc805e8ab14c202df1543505b4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 76 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 11 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 6 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **11** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [paradoxum-wikis__Statistics-Editor.csv](paradoxum-wikis__Statistics-Editor.csv).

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
| 1 | `SVELTEKIT-013` | [src/lib/stores/tower.svelte.ts:440](https://github.com/paradoxum-wikis/Statistics-Editor/blob/d7ce0231efe900cc805e8ab14c202df1543505b4/src/lib/stores/tower.svelte.ts#L440) | A condition decides whether $app/navigation#goto runs |
| 2 | `SVELTEKIT-014` | [src/lib/stores/tower.svelte.ts:440](https://github.com/paradoxum-wikis/Statistics-Editor/blob/d7ce0231efe900cc805e8ab14c202df1543505b4/src/lib/stores/tower.svelte.ts#L440) | A condition decides whether $app/navigation#goto runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@sveltejs/kit` | 3.1.1 | 0 | 6 | 2 | 1 |
| `svelte` | 5.57.3 | 0 | 0 | 0 | 1 |
| `vite` | 8.3.6 | 0 | 0 | 0 | 1 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **6** | **2** | **3** |

<details>
<summary>Results by rule (5 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 0 | 0 | 1 |
| [`SVELTEKIT-001`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/package.json#L197-L199) | 0 | 0 | 0 | 1 |
| [`SVELTEKIT-013`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2642-L2644) | 0 | 3 | 1 | 0 |
| [`SVELTEKIT-014`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2637-L2667) | 0 | 3 | 1 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@bhsd/codemirror-wikitext`, `@fontsource-variable/montserrat`, `@fontsource-variable/sofia-sans-semi-condensed`, `@internationalized/date`, `@lucide/svelte`, `@replit/codemirror-vim`, `@sveltejs/adapter-static`, `@sveltejs/enhanced-img`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@types/bun`, `@typescript/native`, `bits-ui`, `codemirror`, `layerchart`, `mediawiki-expr`, `mediawiki-file-url`, `prettier`, `prettier-plugin-svelte`, `svelte-check`, `tw-animate-css`, `typescript`, `vaul-svelte`, `vite-plugin-lucide-preprocess`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/paradoxum-wikis/Statistics-Editor.git
cd Statistics-Editor
git checkout d7ce0231efe900cc805e8ab14c202df1543505b4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

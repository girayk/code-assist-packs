# gary2505/filesUp

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [gary2505/filesUp](https://github.com/gary2505/filesUp), "before folderTreePanel refactored" |
| Commit | [`294bc24`](https://github.com/gary2505/filesUp/tree/294bc2479843471baac6f5d1c053e080f9c4de89) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 592 JavaScript and TypeScript files, not counting type declarations |

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@sveltejs/kit` | 2.53.0 | 0 | 0 | 0 | 0 |
| `svelte` | 5.53.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `vite` | 6.4.1 | 0 | 0 | 0 | 0 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **0** |

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.53.0 (rules cover 3.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 6.4.1 (rules cover 8.x), `vitest` 3.2.4 (rules cover 5.x).
- **No matching code.** The rules for `svelte` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@floating-ui/dom`, `@sveltejs/adapter-static`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/forms`, `@tailwindcss/typography`, `@tauri-apps/api`, `@tauri-apps/cli`, `@types/markdown-it`, `@types/node`, `@vitest/ui`, `autoprefixer`, `baseline-browser-mapping`, `bits-ui`, `daisyui`, `docx-preview`, `jsdom`, `markdown-it`, `monaco-editor`, `pdfjs-dist`, `postcss`, `prettier`, `prettier-plugin-svelte`, `svelte-check`, `svelte-i18n`, `svelte-preprocess`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/gary2505/filesUp.git
cd filesUp
git checkout 294bc2479843471baac6f5d1c053e080f9c4de89
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

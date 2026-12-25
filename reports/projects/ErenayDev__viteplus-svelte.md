# ErenayDev/viteplus-svelte

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [ErenayDev/viteplus-svelte](https://github.com/ErenayDev/viteplus-svelte) |
| Commit | [`02b74e6`](https://github.com/ErenayDev/viteplus-svelte/tree/02b74e689327d6d66fe8ee45f97266c2d47dd674) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 5 JavaScript and TypeScript files, not counting type declarations |

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@sveltejs/kit` | 3.5.3 | 0 | 0 | 0 | 0 |
| `svelte` | 5.63.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **0** |

## Not covered

- **No matching code.** The rules for `@sveltejs/kit`, `svelte` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 9 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@sveltejs/adapter-auto`, `@sveltejs/adapter-static`, `@sveltejs/vite-plugin-svelte`, `@types/node`, `@typescript/native`, `@vitest/coverage-v8`, `@vitest/ui`, `typescript`, `vite-plus`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ErenayDev/viteplus-svelte.git
cd viteplus-svelte
git checkout 02b74e689327d6d66fe8ee45f97266c2d47dd674
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# HuakunShen/tauri-plugin-system-info

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [HuakunShen/tauri-plugin-system-info](https://github.com/HuakunShen/tauri-plugin-system-info), "System Info Plugin for Tauri Apps" |
| Commit | [`afb2b7f`](https://github.com/HuakunShen/tauri-plugin-system-info/tree/afb2b7fe50f337500937eb946c1204a728353b63) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 12 JavaScript and TypeScript files, not counting type declarations |

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@sveltejs/kit` | 2.17.1 | 0 | 0 | 0 | 0 |
| `svelte` | 5.20.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.4 | 0 | 0 | 0 | 0 |
| `vite` | 5.4.14 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **0** |

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.17.1 (rules cover 3.x), `tailwindcss` 3.4.4 (rules cover 4.x), `vite` 5.4.14 (rules cover 8.x).
- **No matching code.** The rules for `svelte` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `valibot`, so their rules did not run.
- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@rollup/plugin-typescript`, `@sveltejs/adapter-auto`, `@sveltejs/adapter-static`, `@sveltejs/vite-plugin-svelte`, `@tauri-apps/api`, `@tauri-apps/cli`, `autoprefixer`, `daisyui`, `postcss`, `rollup`, `svelte-check`, `svelte-inspect-value`, `tslib`, `typedoc`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/HuakunShen/tauri-plugin-system-info.git
cd tauri-plugin-system-info
git checkout afb2b7fe50f337500937eb946c1204a728353b63
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

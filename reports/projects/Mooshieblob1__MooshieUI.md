# Mooshieblob1/MooshieUI

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Mooshieblob1/MooshieUI](https://github.com/Mooshieblob1/MooshieUI) |
| Commit | [`d9961e0`](https://github.com/Mooshieblob1/MooshieUI/tree/d9961e06e8178a7c814159e964a6308873059b49) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 460 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `svelte`, `tailwindcss`, `vite`, so their rules did not run.
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@jsquash/avif`, `@lucide/svelte`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tauri-apps/plugin-clipboard-manager`, `@tauri-apps/plugin-dialog`, `@tauri-apps/plugin-fs`, `@tauri-apps/plugin-notification`, `@tauri-apps/plugin-process`, `@tauri-apps/plugin-shell`, `@tauri-apps/plugin-store`, `@tauri-apps/plugin-updater`, `@tsconfig/svelte`, `@types/dompurify`, `@types/three`, `dompurify`, `esbuild`, `konva`, `marked`, `ntc-ts`, `onnxruntime-web`, `sortablejs`, `svelte-check`, `svelte-konva`, `three`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Mooshieblob1/MooshieUI.git
cd MooshieUI
git checkout d9961e06e8178a7c814159e964a6308873059b49
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

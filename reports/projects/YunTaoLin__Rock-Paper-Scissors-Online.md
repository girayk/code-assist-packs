# YunTaoLin/Rock-Paper-Scissors-Online

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [YunTaoLin/Rock-Paper-Scissors-Online](https://github.com/YunTaoLin/Rock-Paper-Scissors-Online) |
| Commit | [`e2813aa`](https://github.com/YunTaoLin/Rock-Paper-Scissors-Online/tree/e2813aad3fb3a20d7e9c38ca6be19507320ed915) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 11 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `axios`, `cookie-parser`, `express`, `vite`, `vue`, so their rules did not run.
- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@line/bot-sdk`, `@types/firebase`, `@types/node`, `@vitejs/plugin-vue`, `@vue/compiler-sfc`, `@vue/server-renderer`, `@vueuse/head`, `body-parser`, `compression`, `critters`, `debug`, `firebase`, `http-errors`, `jade`, `moment`, `morgan`, `prerender-spa-plugin`, `sass`, `typescript`, `vite-ssg`, `vue-router`, `vue-tsc`, `vuex`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/YunTaoLin/Rock-Paper-Scissors-Online.git
cd Rock-Paper-Scissors-Online
git checkout e2813aad3fb3a20d7e9c38ca6be19507320ed915
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

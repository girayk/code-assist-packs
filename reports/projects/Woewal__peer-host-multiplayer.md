# Woewal/peer-host-multiplayer

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Woewal/peer-host-multiplayer](https://github.com/Woewal/peer-host-multiplayer), "Easily create connections between peers and a host" |
| Commit | [`5c29df6`](https://github.com/Woewal/peer-host-multiplayer/tree/5c29df62cd295e2bafd406d4f7b53f7e26b3ae25) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 4 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `vitest`, `vue`, so their rules did not run.
- **No rule pack.** 5 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@vitejs/plugin-vue`, `@vitest/browser-playwright`, `@vueuse/core`, `peerjs`, `vitest-browser-vue`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Woewal/peer-host-multiplayer.git
cd peer-host-multiplayer
git checkout 5c29df62cd295e2bafd406d4f7b53f7e26b3ae25
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

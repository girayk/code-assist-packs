# Woewal/peer-host-multiplayer

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Woewal/peer-host-multiplayer](https://github.com/Woewal/peer-host-multiplayer), "Easily create connections between peers and a host" |
| Commit | [`5c29df6`](https://github.com/Woewal/peer-host-multiplayer/tree/5c29df62cd295e2bafd406d4f7b53f7e26b3ae25) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 4 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `vitest`, `vue`, so their rules did not run.
- **No rule pack.** 5 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@vitejs/plugin-vue`, `@vitest/browser-playwright`, `@vueuse/core`, `peerjs`, `vitest-browser-vue`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Woewal/peer-host-multiplayer.git
cd peer-host-multiplayer
git checkout 5c29df62cd295e2bafd406d4f7b53f7e26b3ae25
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

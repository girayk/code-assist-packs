# FujiwaraChoki/mensa

The scan reported no problems.

| | |
|---|---|
| Project | [FujiwaraChoki/mensa](https://github.com/FujiwaraChoki/mensa) |
| Commit | [`f4377e9`](https://github.com/FujiwaraChoki/mensa/tree/f4377e94f6a7a214a46e307672f2205d9fd63e2c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 33 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **2** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [FujiwaraChoki__mensa.csv](FujiwaraChoki__mensa.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 18.3.1 | 0 | 0 | 0 | 2 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **2** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 1 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x).
- **Version not found.** The lock file does not show a usable version of `@sveltejs/kit`, `svelte`, `vite`, so their rules did not run.
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@anthropic-ai/claude-agent-sdk`, `@codemirror/state`, `@codemirror/view`, `@pierre/diffs`, `@remotion/cli`, `@remotion/google-fonts`, `@remotion/transitions`, `@replit/codemirror-vim`, `@sveltejs/adapter-static`, `@sveltejs/vite-plugin-svelte`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tauri-apps/plugin-dialog`, `@tauri-apps/plugin-fs`, `@tauri-apps/plugin-opener`, `@tauri-apps/plugin-shell`, `@types/react`, `@xterm/addon-fit`, `@xterm/addon-web-links`, `@xterm/xterm`, `codemirror`, `katex`, `marked`, `marked-katex-extension`, `nucleo-glass-icons`, `remotion`, `svelte-check`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/FujiwaraChoki/mensa.git
cd mensa
git checkout f4377e94f6a7a214a46e307672f2205d9fd63e2c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

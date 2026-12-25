# educational-game-project/game-admin-panel

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [educational-game-project/game-admin-panel](https://github.com/educational-game-project/game-admin-panel) |
| Commit | [`f7cd59a`](https://github.com/educational-game-project/game-admin-panel/tree/f7cd59a1e777366d53e4fdf1cdf9da9fe9565d71) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 97 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@reduxjs/toolkit`, `@tanstack/react-table`, `@vitejs/plugin-react`, `axios`, `react`, `react-dom`, `react-hook-form`, `tailwindcss`, `vite`, `yup`, so their rules did not run.
- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@headlessui/react`, `@hookform/resolvers`, `@tailwindcss/forms`, `@types/file-saver`, `@types/luxon`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `async-mutex`, `autoprefixer`, `clipboard-polyfill`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `file-saver`, `kbar`, `lucide-react`, `luxon`, `postcss`, `react-dropzone`, `react-redux`, `react-router-dom`, `react-svg-spinners`, `react-toastify`, `recharts`, `recharts-to-png`, `typescript`, `use-debounce`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/educational-game-project/game-admin-panel.git
cd game-admin-panel
git checkout f7cd59a1e777366d53e4fdf1cdf9da9fe9565d71
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

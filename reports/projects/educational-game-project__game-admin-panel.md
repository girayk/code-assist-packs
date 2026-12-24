# educational-game-project/game-admin-panel

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [educational-game-project/game-admin-panel](https://github.com/educational-game-project/game-admin-panel) |
| Commit | [`f7cd59a`](https://github.com/educational-game-project/game-admin-panel/tree/f7cd59a1e777366d53e4fdf1cdf9da9fe9565d71) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 97 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@reduxjs/toolkit`, `@tanstack/react-table`, `@vitejs/plugin-react`, `axios`, `react`, `react-dom`, `react-hook-form`, `tailwindcss`, `vite`, `yup`, so their rules did not run.
- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@headlessui/react`, `@hookform/resolvers`, `@tailwindcss/forms`, `@types/file-saver`, `@types/luxon`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `async-mutex`, `autoprefixer`, `clipboard-polyfill`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `file-saver`, `kbar`, `lucide-react`, `luxon`, `postcss`, `react-dropzone`, `react-redux`, `react-router-dom`, `react-svg-spinners`, `react-toastify`, `recharts`, `recharts-to-png`, `typescript`, `use-debounce`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/educational-game-project/game-admin-panel.git
cd game-admin-panel
git checkout f7cd59a1e777366d53e4fdf1cdf9da9fe9565d71
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# Mohammed-Poolwla/structuring-next13

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Mohammed-Poolwla/structuring-next13](https://github.com/Mohammed-Poolwla/structuring-next13) |
| Commit | [`c2d4ff9`](https://github.com/Mohammed-Poolwla/structuring-next13/tree/c2d4ff9d2419781cb31537f6e5efe27c5ed98518) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 51 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@prisma/client`, `@reduxjs/toolkit`, `axios`, `next`, `next-auth`, `react`, `react-dom`, `tailwindcss`, `yup`, so their rules did not run.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ant-design/cssinjs`, `@auth/prisma-adapter`, `@types/node`, `@types/react`, `@types/react-dom`, `antd`, `autoprefixer`, `axios-mock-adapter`, `eslint`, `eslint-config-next`, `is-extglob`, `postcss`, `prettier`, `react-redux`, `react-router-dom`, `react-toastify`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Mohammed-Poolwla/structuring-next13.git
cd structuring-next13
git checkout c2d4ff9d2419781cb31537f6e5efe27c5ed98518
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

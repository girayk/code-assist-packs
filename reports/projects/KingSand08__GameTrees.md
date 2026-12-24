# KingSand08/GameTrees

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [KingSand08/GameTrees](https://github.com/KingSand08/GameTrees) |
| Commit | [`9a222e1`](https://github.com/KingSand08/GameTrees/tree/9a222e1f803bd0ab3118caa2bfb4d938fc25527b) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 197 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `mysql2`, `next`, `next-auth`, `react`, `react-dom`, `tailwindcss`, so their rules did not run.
- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/node`, `@types/react`, `@types/react-dom`, `@types/uuid`, `daisyui`, `eslint`, `eslint-config-next`, `i`, `lucide`, `lucide-react`, `postcss`, `sharp`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/KingSand08/GameTrees.git
cd GameTrees
git checkout 9a222e1f803bd0ab3118caa2bfb4d938fc25527b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

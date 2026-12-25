# NeaByteLab/Stateless-JS

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [NeaByteLab/Stateless-JS](https://github.com/NeaByteLab/Stateless-JS), "A universal and lightweight state management library with a clean, stateless API" |
| Commit | [`03e4e56`](https://github.com/NeaByteLab/Stateless-JS/tree/03e4e56c00a9c144d526bc44a52ab9f9d89673b1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 15 JavaScript and TypeScript files, not counting type declarations |

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `svelte` | 5.39.11 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.22 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **0** |

## Not covered

- **No matching code.** The rules for `svelte`, `vue` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `react`, so their rules did not run.
- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular/core`, `@eslint/js`, `@types/node`, `@types/react`, `@types/vue`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `eslint`, `eslint-config-prettier`, `eslint-plugin-security`, `eslint-plugin-sonarjs`, `prettier`, `tsx`, `typescript`, `unbuild`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/NeaByteLab/Stateless-JS.git
cd Stateless-JS
git checkout 03e4e56c00a9c144d526bc44a52ab9f9d89673b1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

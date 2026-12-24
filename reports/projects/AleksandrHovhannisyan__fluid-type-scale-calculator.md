# AleksandrHovhannisyan/fluid-type-scale-calculator

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [AleksandrHovhannisyan/fluid-type-scale-calculator](https://github.com/AleksandrHovhannisyan/fluid-type-scale-calculator), "Generate fluid typography variables with a modular type scale." |
| Commit | [`3d20593`](https://github.com/AleksandrHovhannisyan/fluid-type-scale-calculator/tree/3d20593b6948e51c160540268ba5dfa6ab838d46) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 16 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@sveltejs/kit`, `svelte`, `valibot`, `vite`, `vitest`, so their rules did not run.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fontsource-variable/inter`, `@fontsource-variable/source-code-pro`, `@sveltejs/adapter-cloudflare`, `@sveltejs/vite-plugin-svelte`, `@types/eslint`, `@types/node`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `clsx`, `eslint`, `eslint-config-prettier`, `eslint-plugin-svelte`, `outdent`, `prettier`, `prettier-plugin-svelte`, `sass`, `svelte-check`, `sveltekit-superforms`, `tslib`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AleksandrHovhannisyan/fluid-type-scale-calculator.git
cd fluid-type-scale-calculator
git checkout 3d20593b6948e51c160540268ba5dfa6ab838d46
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

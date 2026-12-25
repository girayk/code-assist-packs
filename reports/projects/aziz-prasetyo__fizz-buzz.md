# aziz-prasetyo/fizz-buzz

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [aziz-prasetyo/fizz-buzz](https://github.com/aziz-prasetyo/fizz-buzz) |
| Commit | [`8984ec4`](https://github.com/aziz-prasetyo/fizz-buzz/tree/8984ec43f2c4caa1a092e0477bdec01d486e643d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 19 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@sveltejs/kit`, `svelte`, `tailwindcss`, `vite`, `vitest`, so their rules did not run.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/compat`, `@eslint/js`, `@fontsource-variable/geist-mono`, `@fontsource-variable/space-grotesk`, `@fontsource/archivo-black`, `@internationalized/date`, `@lucide/svelte`, `@shimmer-from-structure/svelte`, `@sveltejs/adapter-node`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/forms`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@testing-library/jest-dom`, `@testing-library/svelte`, `@types/bun`, `@types/jsdom`, `bits-ui`, `clsx`, `eslint`, `eslint-config-prettier`, `eslint-plugin-svelte`, `globals`, `jsdom`, `prettier`, `prettier-plugin-svelte`, `prettier-plugin-tailwindcss`, `shadcn-svelte`, `svelte-check`, `tailwind-merge`, `tailwind-variants`, `tw-animate-css`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aziz-prasetyo/fizz-buzz.git
cd fizz-buzz
git checkout 8984ec43f2c4caa1a092e0477bdec01d486e643d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

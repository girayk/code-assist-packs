# lux-ok/ds-sv5-test

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [lux-ok/ds-sv5-test](https://github.com/lux-ok/ds-sv5-test) |
| Commit | [`98729f3`](https://github.com/lux-ok/ds-sv5-test/tree/98729f32496eb663be00071d7743302c41de0c49) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 35 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@supabase/supabase-js`, `@sveltejs/kit`, `svelte`, `tailwindcss`, `vite`, `zod`, so their rules did not run.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@lux-ok/ds`, `@sveltejs/adapter-auto`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/typography`, `autoprefixer`, `bits-ui`, `bun-types`, `clsx`, `lucide-svelte`, `mode-watcher`, `prettier`, `prettier-plugin-svelte`, `prettier-plugin-tailwindcss`, `svelte-check`, `svelte-sonner`, `tailwind-merge`, `tailwind-variants`, `tailwindcss-animate`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/lux-ok/ds-sv5-test.git
cd ds-sv5-test
git checkout 98729f32496eb663be00071d7743302c41de0c49
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

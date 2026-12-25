# audibleblink/passdb-frontend

The scan reported no problems. 1 of the 1 checks stayed open.

| | |
|---|---|
| Project | [audibleblink/passdb-frontend](https://github.com/audibleblink/passdb-frontend) |
| Commit | [`f564388`](https://github.com/audibleblink/passdb-frontend/tree/f56438872cd3d858f008680af07d4ee23a471939) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 50 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **1** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [audibleblink__passdb-frontend.csv](audibleblink__passdb-frontend.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SVELTE-006` | [src/main.ts:10](https://github.com/audibleblink/passdb-frontend/blob/f56438872cd3d858f008680af07d4ee23a471939/src/main.ts#L10) | Cannot verify svelte#mount target, anchor, renderer |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `svelte` | 5.34.9 | 0 | 0 | 1 | 0 |
| `tailwindcss` | 3.4.17 | 0 | 0 | 0 | 0 |
| `vite` | 6.3.5 | 0 | 0 | 0 | 0 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **1** | **0** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `tailwindcss` 3.4.17 (rules cover 4.x), `vite` 6.3.5 (rules cover 8.x), `vitest` 3.2.4 (rules cover 5.x).
- **No rule pack.** 31 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@lucide/svelte`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/typography`, `@tanstack/table-core`, `@testing-library/svelte`, `@tsconfig/svelte`, `@types/mousetrap`, `@types/node`, `@types/page`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitest/ui`, `autoprefixer`, `bits-ui`, `clsx`, `eslint`, `eslint-config-prettier`, `eslint-plugin-svelte`, `jsdom`, `lucide-svelte`, `mousetrap`, `page`, `postcss`, `prettier`, `prettier-plugin-svelte`, `shadcn-svelte`, `svelte-check`, `tailwind-merge`, `tailwind-variants`, `typescript`, `vaul-svelte`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/audibleblink/passdb-frontend.git
cd passdb-frontend
git checkout f56438872cd3d858f008680af07d4ee23a471939
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# adityaibrar/api-wilayah-indonesia

The scan reported no problems. 1 of the 3 checks stayed open.

| | |
|---|---|
| Project | [adityaibrar/api-wilayah-indonesia](https://github.com/adityaibrar/api-wilayah-indonesia) |
| Commit | [`01ca79f`](https://github.com/adityaibrar/api-wilayah-indonesia/tree/01ca79f018a4d48bee3f07e8b43a56f625e6771d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 9 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **3** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [adityaibrar__api-wilayah-indonesia.csv](adityaibrar__api-wilayah-indonesia.csv).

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
| 1 | `SVELTE-006` | [docs/src/main.ts:5](https://github.com/adityaibrar/api-wilayah-indonesia/blob/01ca79f018a4d48bee3f07e8b43a56f625e6771d/docs/src/main.ts#L5) | Cannot verify svelte#mount target, anchor, renderer |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `elysia` | 1.4.29 | 0 | 0 | 0 | 2 |
| `svelte` | 5.56.4 | 0 | 0 | 1 | 0 |
| `tailwindcss` | 4.3.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.1.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **1** | **2** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 2 |
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@elysiajs/cors`, `@elysiajs/node`, `@elysiajs/static`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@tsconfig/svelte`, `@types/bun`, `@types/node`, `csv-parse`, `svelte-check`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/adityaibrar/api-wilayah-indonesia.git
cd api-wilayah-indonesia
git checkout 01ca79f018a4d48bee3f07e8b43a56f625e6771d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

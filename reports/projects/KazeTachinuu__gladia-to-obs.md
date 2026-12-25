# KazeTachinuu/gladia-to-obs

The scan reported no problems. 1 of the 6 checks stayed open.

| | |
|---|---|
| Project | [KazeTachinuu/gladia-to-obs](https://github.com/KazeTachinuu/gladia-to-obs), "Live transcription overlay for OBS/VMix with Gladia API" |
| Commit | [`1f1d585`](https://github.com/KazeTachinuu/gladia-to-obs/tree/1f1d585e7a9bf96ee24a5e04b43ac10161c32fda) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 40 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **6** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [KazeTachinuu__gladia-to-obs.csv](KazeTachinuu__gladia-to-obs.csv).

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
| 1 | `ELYSIA-002` | [src/index.ts:77](https://github.com/KazeTachinuu/gladia-to-obs/blob/1f1d585e7a9bf96ee24a5e04b43ac10161c32fda/src/index.ts#L77) | Cannot verify elysia#sse retry |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.1.13 | 0 | 4 | 0 | 0 |
| `elysia` | 1.4.18 | 0 | 0 | 1 | 1 |
| `@sveltejs/kit` | 2.49.2 | 0 | 0 | 0 | 0 |
| `svelte` | 5.45.10 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| `vite` | 7.2.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **4** | **1** | **1** |

<details>
<summary>Results by rule (5 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ELYSIA-002`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L1271-L1276) | 0 | 0 | 1 | 0 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.49.2 (rules cover 3.x), `vite` 7.2.7 (rules cover 8.x).
- **No matching code.** The rules for `svelte`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@elysiajs/cors`, `@internationalized/date`, `@lucide/svelte`, `@sveltejs/adapter-auto`, `@sveltejs/adapter-static`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@types/semver`, `bits-ui`, `bun-types`, `clsx`, `lucide-svelte`, `mode-watcher`, `picocolors`, `semver`, `svelte-check`, `svelte-sonner`, `tailwind-merge`, `tailwind-variants`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/KazeTachinuu/gladia-to-obs.git
cd gladia-to-obs
git checkout 1f1d585e7a9bf96ee24a5e04b43ac10161c32fda
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# Musenxi/Astro-Theme-Mori

The scan reported no problems. 2 of the 14 checks stayed open.

| | |
|---|---|
| Project | [Musenxi/Astro-Theme-Mori](https://github.com/Musenxi/Astro-Theme-Mori), "MORI — a quiet, editorial Astro blog theme with vertical text and travel journals." |
| Commit | [`f8a7c80`](https://github.com/Musenxi/Astro-Theme-Mori/tree/f8a7c80c8ccbb43e7f9ea0cb1e543da5fd643ec5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 88 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 14 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 12 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **14** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Musenxi__Astro-Theme-Mori.csv](Musenxi__Astro-Theme-Mori.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ASTRO-012` | [src/lib/atlas.ts:64](https://github.com/Musenxi/Astro-Theme-Mori/blob/f8a7c80c8ccbb43e7f9ea0cb1e543da5fd643ec5/src/lib/atlas.ts#L64) | Cannot verify astro:assets#getImage src |
| 2 | `ASTRO-012` | [src/pages/rss.xml.ts:24](https://github.com/Musenxi/Astro-Theme-Mori/blob/f8a7c80c8ccbb43e7f9ea0cb1e543da5fd643ec5/src/pages/rss.xml.ts#L24) | Cannot verify astro:assets#getImage src |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `astro` | 7.3.5 | 0 | 12 | 2 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **12** | **2** | **0** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 3 | 0 | 0 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 3 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 3 | 0 | 0 |
| [`ASTRO-011`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L65-L75) | 0 | 2 | 0 | 0 |
| [`ASTRO-012`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L76-L85) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@fontsource/special-elite`, `@shadcn/lint`, `@shikijs/transformers`, `@tailwindcss/vite`, `@types/d3-geo`, `@types/d3-shape`, `@types/topojson-client`, `@types/topojson-specification`, `@typescript-eslint/parser`, `astro-eslint-parser`, `d3-geo`, `d3-shape`, `eslint`, `exif-reader`, `katex`, `lucide`, `maplibre-gl`, `sharp`, `shiki`, `simple-icons`, `topojson-client`, `typescript`, `world-atlas`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Musenxi/Astro-Theme-Mori.git
cd Astro-Theme-Mori
git checkout f8a7c80c8ccbb43e7f9ea0cb1e543da5fd643ec5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

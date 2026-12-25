# Ulysse2211/PronoteStats

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Ulysse2211/PronoteStats](https://github.com/Ulysse2211/PronoteStats) |
| Commit | [`d19d175`](https://github.com/Ulysse2211/PronoteStats/tree/d19d175cb92c588bcd8e6ed4cec9c70eb4f79713) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 14 JavaScript and TypeScript files, not counting type declarations |

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `nuxt` | 4.4.6 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **0** |

## Not covered

- **No matching code.** The rules for `nuxt`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@compodium/nuxt`, `@iconify-json/lucide`, `@iconify-json/simple-icons`, `@nuxt/eslint`, `@nuxt/ui`, `@vercel/analytics`, `@vercel/speed-insights`, `echarts`, `eslint`, `nuxt-charts`, `nuxt-echarts`, `pawnote`, `typescript`, `vue-echarts`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Ulysse2211/PronoteStats.git
cd PronoteStats
git checkout d19d175cb92c588bcd8e6ed4cec9c70eb4f79713
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

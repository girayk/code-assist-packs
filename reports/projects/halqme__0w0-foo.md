# halqme/0w0-foo

The scan reported no problems.

| | |
|---|---|
| Project | [halqme/0w0-foo](https://github.com/halqme/0w0-foo) |
| Commit | [`f969d76`](https://github.com/halqme/0w0-foo/tree/f969d7634151f7d78c6b6121992b1e12eb2b0d3e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 59 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 11 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 11 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **11** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [halqme__0w0-foo.csv](halqme__0w0-foo.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `astro` | 7.5.1 | 0 | 10 | 0 | 0 |
| `hono` | 5.0.2 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **11** | **0** | **0** |

<details>
<summary>Results by rule (5 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 4 | 0 | 0 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 4 | 0 | 0 |
| [`HONO-013`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/docs/MIGRATION.md#L156-L164) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/markdown-satteri`, `@astrojs/mdx`, `@astrojs/sitemap`, `@hinotejs/chart`, `@hinotejs/code`, `@hinotejs/core`, `@hinotejs/qr`, `@pandacss/dev`, `@pandacss/preset-base`, `@pandacss/preset-panda`, `@pandacss/vite`, `@pierre/highlights`, `@resvg/resvg-js`, `@types/hast`, `cf`, `open-graph-scraper`, `prettier`, `prettier-plugin-astro`, `satori`, `satteri`, `sharp`, `typescript`, `vite-plus`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/halqme/0w0-foo.git
cd 0w0-foo
git checkout f969d7634151f7d78c6b6121992b1e12eb2b0d3e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

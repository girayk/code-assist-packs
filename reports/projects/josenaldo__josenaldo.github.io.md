# josenaldo/josenaldo.github.io

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [josenaldo/josenaldo.github.io](https://github.com/josenaldo/josenaldo.github.io) |
| Commit | [`1de4c2a`](https://github.com/josenaldo/josenaldo.github.io/tree/1de4c2a4d90534922d5b42abd520d91f183d359c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 136 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `axios`, `date-fns`, `next`, `react`, `react-dom`, so their rules did not run.
- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@emotion/react`, `@emotion/styled`, `@mdx-js/react`, `@mui/icons-material`, `@mui/lab`, `@mui/material`, `@mui/material-nextjs`, `concurrently`, `contentlayer2`, `date-fns-tz`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-react`, `eslint-plugin-simple-import-sort`, `lighthouse`, `next-contentlayer2`, `next-intl`, `next-sitemap`, `prettier`, `prop-types`, `react-markdown`, `rehype-external-links`, `rehype-prism-plus`, `rehype-raw`, `rehype-slug`, `remark-gfm`, `remark-parse`, `typescript`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/josenaldo/josenaldo.github.io.git
cd josenaldo.github.io
git checkout 1de4c2a4d90534922d5b42abd520d91f183d359c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

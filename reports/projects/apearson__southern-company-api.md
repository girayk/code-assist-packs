# apearson/southern-company-api

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [apearson/southern-company-api](https://github.com/apearson/southern-company-api), "A Library for pulling power usage data from Southern Company or Southern Company subcompanies" |
| Commit | [`2a686c5`](https://github.com/apearson/southern-company-api/tree/2a686c5d6b0a8ca8ba84681b23d90802727c1d4f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 8 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `date-fns`, so their rules did not run.
- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/preset-env`, `@babel/preset-typescript`, `@types/jest`, `@types/node`, `@types/node-fetch`, `babel-jest`, `dotenv`, `jest`, `node-fetch`, `ts-jest`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/apearson/southern-company-api.git
cd southern-company-api
git checkout 2a686c5d6b0a8ca8ba84681b23d90802727c1d4f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

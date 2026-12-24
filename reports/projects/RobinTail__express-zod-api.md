# RobinTail/express-zod-api

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [RobinTail/express-zod-api](https://github.com/RobinTail/express-zod-api) |
| Commit | [`92548bf`](https://github.com/RobinTail/express-zod-api/tree/92548bf254f2ffaad066cfde80d92a804ec83121) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 181 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `cookie-parser`, `cors`, `express`, `vite`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/core`, `@oxlint/plugins`, `@tsconfig/node22`, `@types/compression`, `@types/cookie-parser`, `@types/cors`, `@types/depd`, `@types/express`, `@types/express-fileupload`, `@types/http-errors`, `@types/node`, `@types/node-forge`, `@types/ramda`, `@types/swagger-ui-express`, `@vitest/coverage-v8`, `ansis`, `camelize-ts`, `compression`, `depd`, `eslint-plugin-allowed-dependencies`, `express-fileupload`, `express-rate-limit`, `http-errors`, `husky`, `node-forge`, `node-mocks-http`, `ollama`, `openapi3-ts`, `oxfmt`, `oxlint`, `oxlint-plugin-eslint`, `qs`, `ramda`, `snakify-ts`, `swagger-ui-express`, `tsdown`, `tsgo`, `typescript`, `undici`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/RobinTail/express-zod-api.git
cd express-zod-api
git checkout 92548bf254f2ffaad066cfde80d92a804ec83121
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

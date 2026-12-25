# prisma/create-prisma

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [prisma/create-prisma](https://github.com/prisma/create-prisma), "Create Prisma 8 projects with first-party templates and great DX." |
| Commit | [`a61739c`](https://github.com/prisma/create-prisma/tree/a61739c2d83a28b60a6362fa625f037a0c63c046) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 77 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@clack/prompts`, `@effect/platform-node-shared`, `@prisma/dev`, `@prisma/management-api-sdk`, `@types/bun`, `@types/node`, `ajv`, `changelogithub`, `effect`, `execa`, `handlebars`, `mongodb-memory-server`, `oxfmt`, `oxlint`, `prisma`, `tsdown`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/prisma/create-prisma.git
cd create-prisma
git checkout a61739c2d83a28b60a6362fa625f037a0c63c046
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

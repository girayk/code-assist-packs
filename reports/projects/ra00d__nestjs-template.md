# ra00d/nestjs-template

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [ra00d/nestjs-template](https://github.com/ra00d/nestjs-template) |
| Commit | [`415d4db`](https://github.com/ra00d/nestjs-template/tree/415d4db18c0a9afb7f5099d0625b32041922ad46) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 225 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@nestjs/cli`, `@nestjs/config`, `@nestjs/core`, `@nestjs/schedule`, `@nestjs/serve-static`, `@nestjs/swagger`, `@nestjs/terminus`, `@nestjs/testing`, `@nestjs/throttler`, `drizzle-orm`, `pg`, `rxjs`, `supertest`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 37 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@clack/prompts`, `@keyv/redis`, `@nestjs/authentication`, `@nestjs/common`, `@nestjs/drizzle`, `@nestjs/i18n`, `@nestjs/mail`, `@nestjs/mau`, `@nestjs/platform-node`, `@nestjs/schematics`, `@nestjs/storage`, `@rspack/cli`, `@rspack/core`, `@types/express-session`, `@types/node`, `@types/pg`, `@types/supertest`, `@vitest/coverage-v8`, `commander`, `dotenv`, `drizzle-kit`, `drizzle-seed`, `express-session`, `keyv`, `openapi-typescript`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `run-script-webpack-plugin`, `source-map-support`, `ts-morph`, `tsconfig-paths-webpack-plugin`, `typescript`, `vite-tsconfig-paths`, `webpack-node-externals`, `zod-openapi`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ra00d/nestjs-template.git
cd nestjs-template
git checkout 415d4db18c0a9afb7f5099d0625b32041922ad46
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

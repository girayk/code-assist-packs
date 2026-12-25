# zintesar/nestjs_core

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [zintesar/nestjs_core](https://github.com/zintesar/nestjs_core) |
| Commit | [`f78bb34`](https://github.com/zintesar/nestjs_core/tree/f78bb34497bd2f11c70bb22408fa585db73c67dc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 59 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@nestjs/axios`, `@nestjs/cli`, `@nestjs/config`, `@nestjs/core`, `@nestjs/jwt`, `@nestjs/microservices`, `@nestjs/passport`, `@nestjs/platform-fastify`, `@nestjs/swagger`, `@nestjs/testing`, `axios`, `ioredis`, `jsonwebtoken`, `passport`, `pg`, `redis`, `rxjs`, `sequelize`, `supertest`, so their rules did not run.
- **No rule pack.** 44 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/jest`, `@types/jsonwebtoken`, `@types/lodash`, `@types/node`, `@types/passport-jwt`, `@types/passport-local`, `@types/sequelize`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `bcryptjs`, `class-transformer`, `class-validator`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `i18n-2`, `jest`, `kafkajs`, `nest-winston`, `nestjs-redis`, `passport-jwt`, `passport-local`, `prettier`, `reflect-metadata`, `rimraf`, `sequelize-typescript`, `sqlite3`, `swagger-ui-express`, `tedious`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `winston`, `winston-daily-rotate-file`, `winston-transport`, `winston-transport-sequelize`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/zintesar/nestjs_core.git
cd nestjs_core
git checkout f78bb34497bd2f11c70bb22408fa585db73c67dc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# josephgodwinkimani/tRPC-fastify-starter

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [josephgodwinkimani/tRPC-fastify-starter](https://github.com/josephgodwinkimani/tRPC-fastify-starter) |
| Commit | [`7202531`](https://github.com/josephgodwinkimani/tRPC-fastify-starter/tree/7202531e2976ad19c8b7853f1ffd6f75d267ee4a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 10 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@trpc/server`, `drizzle-orm`, `fastify`, `mysql2`, `supertest`, `yup`, so their rules did not run.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@trpc/client`, `@types/jest`, `@types/node`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-config-prettier`, `eslint-plugin-drizzle`, `eslint-plugin-prettier`, `eslint-plugin-simple-import-sort`, `jest`, `nodemon`, `ts-jest`, `ts-node`, `tsconfig-paths`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/josephgodwinkimani/tRPC-fastify-starter.git
cd tRPC-fastify-starter
git checkout 7202531e2976ad19c8b7853f1ffd6f75d267ee4a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

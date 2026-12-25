# mucamonter/Scheduler

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [mucamonter/Scheduler](https://github.com/mucamonter/Scheduler), "Sistema de agendamento com MySQL" |
| Commit | [`0a30546`](https://github.com/mucamonter/Scheduler/tree/0a3054604191dcde3305b59ae518b2de7d5f6f21) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 59 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@nestjs/cli`, `@nestjs/core`, `@nestjs/serve-static`, `@nestjs/testing`, `@prisma/client`, `express`, `mysql2`, `pg`, `rxjs`, so their rules did not run.
- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/platform-express`, `@prisma/adapter-mariadb`, `@prisma/adapter-pg`, `@prisma/client-runtime-utils`, `@swc/cli`, `@swc/core`, `@types/express`, `@types/express-session`, `@types/node`, `@types/pg`, `bcryptjs`, `cross-env`, `dotenv`, `dotenv-expand`, `express-session`, `prisma`, `reflect-metadata`, `swc-loader`, `ts-node`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mucamonter/Scheduler.git
cd Scheduler
git checkout 0a3054604191dcde3305b59ae518b2de7d5f6f21
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

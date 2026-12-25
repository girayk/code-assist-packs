# BOMBOMA-WRLD/cormery

The scan reported no problems. 5 of the 50 checks stayed open.

| | |
|---|---|
| Project | [BOMBOMA-WRLD/cormery](https://github.com/BOMBOMA-WRLD/cormery), "Plateforme d'intelligence économique industrielle pour le e-commerce et l'arbitrage financier spatio-temporel." |
| Commit | [`400de4e`](https://github.com/BOMBOMA-WRLD/cormery/tree/400de4ef42f121aca73439d71df63fec248a764f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 139 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 50 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 44 | The code follows the rule |
| Open | 5 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **50** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [BOMBOMA-WRLD__cormery.csv](BOMBOMA-WRLD__cormery.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **5** | |

<details>
<summary>All 5 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [apps/backend/src/infrastructure/redis/redis.client.ts:267](https://github.com/BOMBOMA-WRLD/cormery/blob/400de4ef42f121aca73439d71df63fec248a764f/apps/backend/src/infrastructure/redis/redis.client.ts#L267) | Cannot verify ioredis#Redis protocol |
| 2 | `IOREDIS-010` | [apps/backend/src/infrastructure/redis/redis.client.ts:267](https://github.com/BOMBOMA-WRLD/cormery/blob/400de4ef42f121aca73439d71df63fec248a764f/apps/backend/src/infrastructure/redis/redis.client.ts#L267) | Cannot verify ioredis#Redis sentinels |
| 3 | `IOREDIS-016` | [apps/backend/src/infrastructure/redis/redis.client.ts:267](https://github.com/BOMBOMA-WRLD/cormery/blob/400de4ef42f121aca73439d71df63fec248a764f/apps/backend/src/infrastructure/redis/redis.client.ts#L267) | Cannot verify ioredis#Redis retryStrategy |
| 4 | `IOREDIS-017` | [apps/backend/src/infrastructure/redis/redis.client.ts:267](https://github.com/BOMBOMA-WRLD/cormery/blob/400de4ef42f121aca73439d71df63fec248a764f/apps/backend/src/infrastructure/redis/redis.client.ts#L267) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 5 | `IOREDIS-019` | [apps/backend/src/infrastructure/redis/redis.client.ts:267](https://github.com/BOMBOMA-WRLD/cormery/blob/400de4ef42f121aca73439d71df63fec248a764f/apps/backend/src/infrastructure/redis/redis.client.ts#L267) | Cannot verify ioredis#Redis himportFieldsets |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 43 | 0 | 0 |
| `ioredis` | 6.0.0 | 0 | 0 | 5 | 1 |
| `drizzle-orm` | 0.45.4 | 0 | 1 | 0 | 0 |
| `@nestjs/jwt` | 12.0.3 | 0 | 0 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 11.2.7 | 0 | 0 | 0 | 0 |
| `@tanstack/react-query` | 5.104.4 | 0 | 0 | 0 | 0 |
| `axios` | 1.20.0 | 0 | 0 | 0 | 0 |
| `bullmq` | 6.3.16 | 0 | 0 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 0 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `redis` | 6.3.0 | 0 | 0 | 0 | 0 |
| `zustand` | 5.0.15 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **44** | **5** | **1** |

<details>
<summary>Results by rule (12 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 14 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 14 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 12 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/platform-fastify` 11.2.7 (rules cover 12.x), `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `@nestjs/jwt`, `@nestjs/passport`, `@tanstack/react-query`, `axios`, `bullmq`, `cors`, `jsonwebtoken`, `passport`, `redis`, `zustand` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/bullmq`, `@nestjs/throttler`, `@nestjs/websockets`, `@vitejs/plugin-react`, `react`, `react-dom`, `tailwindcss`, `vite`, so their rules did not run.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/deepseek`, `@ai-sdk/openai`, `@nestjs/platform-socket.io`, `@playwright/test`, `@radix-ui/react-popover`, `@types/cors`, `@types/node`, `@types/passport-jwt`, `@types/react`, `@types/react-dom`, `autoprefixer`, `cheerio`, `dotenv`, `drizzle-kit`, `fastest-levenshtein`, `fuse.js`, `lucide-react`, `oxlint`, `passport-jwt`, `postcss`, `postgres`, `prettier`, `tsx`, `turbo`, `typescript`, `undici`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/BOMBOMA-WRLD/cormery.git
cd cormery
git checkout 400de4ef42f121aca73439d71df63fec248a764f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

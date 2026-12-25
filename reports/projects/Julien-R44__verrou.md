# Julien-R44/verrou

The scan reported no problems. 2 of the 24 checks stayed open.

| | |
|---|---|
| Project | [Julien-R44/verrou](https://github.com/Julien-R44/verrou), "Verrou monorepo" |
| Commit | [`3f6a1cc`](https://github.com/Julien-R44/verrou/tree/3f6a1cc03a4b890b0c62a814a4459f021e68e199) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 45 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 24 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 13 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **24** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Julien-R44__verrou.csv](Julien-R44__verrou.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MYSQL2-002` | [packages/verrou/tests/drivers/kysely/mysql.spec.ts:10](https://github.com/Julien-R44/verrou/blob/3f6a1cc03a4b890b0c62a814a4459f021e68e199/packages/verrou/tests/drivers/kysely/mysql.spec.ts#L10) | Cannot verify mysql2#createPool ssl |
| 2 | `MYSQL2-003` | [packages/verrou/tests/drivers/kysely/mysql.spec.ts:10](https://github.com/Julien-R44/verrou/blob/3f6a1cc03a4b890b0c62a814a4459f021e68e199/packages/verrou/tests/drivers/kysely/mysql.spec.ts#L10) | Cannot verify mysql2#createPool maxPreparedStatements |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ioredis` | 6.0.0 | 0 | 6 | 0 | 6 |
| `pino` | 10.4.0 | 0 | 4 | 0 | 3 |
| `kysely` | 0.29.7 | 0 | 3 | 0 | 0 |
| `mysql2` | 3.24.6 | 0 | 0 | 2 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **13** | **2** | **9** |

<details>
<summary>Results by rule (16 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 2 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 2 | 0 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 2 | 0 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 2 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 3 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 0 | 1 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 1 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 1 | 0 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `pg`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 54 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@adonisjs/assembler`, `@adonisjs/core`, `@adonisjs/static`, `@adonisjs/tsconfig`, `@adonisjs/vite`, `@alpinejs/persist`, `@aws-sdk/client-dynamodb`, `@dimerapp/content`, `@dimerapp/docs-theme`, `@dimerapp/edge`, `@dimerapp/shiki`, `@docsearch/css`, `@docsearch/js`, `@japa/assert`, `@japa/expect-type`, `@japa/file-system`, `@japa/runner`, `@julr/tooling-configs`, `@julr/utils`, `@poppinss/utils`, `@radix-ui/colors`, `@ryangjchandler/alpine-tooltip`, `@swc/core`, `@types/better-sqlite3`, `@types/node`, `@types/pg`, `@types/proper-lockfile`, `alpinejs`, `async-mutex`, `better-sqlite3`, `c8`, `collect.js`, `concurrently`, `copyfiles`, `cross-env`, `del-cli`, `dotenv`, `edge-uikit`, `edge.js`, `eslint-plugin-perfectionist`, `knex`, `medium-zoom`, `oxlint`, `pino-pretty`, `prettier`, `reflect-metadata`, `release-it`, `sqlite3`, `tippy.js`, `ts-node`, `tsup`, `typescript`, `undici`, `unpoly`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Julien-R44/verrou.git
cd verrou
git checkout 3f6a1cc03a4b890b0c62a814a4459f021e68e199
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

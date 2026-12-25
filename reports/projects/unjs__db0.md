# unjs/db0

The scan reported no problems.

| | |
|---|---|
| Project | [unjs/db0](https://github.com/unjs/db0), "Lightweight SQL Connector" |
| Commit | [`61c6624`](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 78 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 110 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 64 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 46 | The rule does not concern this place or the installed version |
| **Total** | **110** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [unjs__db0.csv](unjs__db0.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.0.5 | 0 | 63 | 0 | 0 |
| `drizzle-orm` | 0.29.5, 1.0.0-rc.5 | 0 | 0 | 0 | 46 |
| `kysely` | 0.29.7 | 0 | 1 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 0 | 0 | 0 |
| `mysql2` | 3.24.6 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **64** | **0** | **46** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 9 |
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 0 | 0 | 9 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 17 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 0 | 11 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 54 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 4 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 0.29.5, 1.0.0-rc.5 (rules cover 0.x).
- **No matching code.** The rules for `@prisma/client`, `mysql2`, `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/workers-types`, `@electric-sql/pglite`, `@libsql/client`, `@neondatabase/serverless`, `@planetscale/database`, `@prisma/driver-adapter-utils`, `@types/better-sqlite3`, `@types/bun`, `@types/pg`, `@vitest/coverage-v8`, `automd`, `better-sqlite3`, `changelogen`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-config-unjs`, `jiti`, `mlly`, `obuild`, `pathe`, `prettier`, `prisma`, `scule`, `sqlite3`, `typescript`, `undocs`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/unjs/db0.git
cd db0
git checkout 61c6624806914fc2fcba3cc70a97bbe229ca1e10
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

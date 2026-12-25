# A77AY/better-auth-mikro-orm

The scan reported no problems. 2 of the 7 checks stayed open.

| | |
|---|---|
| Project | [A77AY/better-auth-mikro-orm](https://github.com/A77AY/better-auth-mikro-orm), "MikroORM database adapter and entity generator for Better Auth." |
| Commit | [`1804365`](https://github.com/A77AY/better-auth-mikro-orm/tree/180436503d58223f5612e2b21ac79ca0b12edd16) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 32 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 7 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 5 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **7** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [A77AY__better-auth-mikro-orm.csv](A77AY__better-auth-mikro-orm.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MIKRO-PG-001` | [src/adapter/adapter.test.ts:88](https://github.com/A77AY/better-auth-mikro-orm/blob/180436503d58223f5612e2b21ac79ca0b12edd16/src/adapter/adapter.test.ts#L88) | A condition decides whether @mikro-orm/postgresql#MikroORM.init runs |
| 2 | `MIKRO-PG-001` | [tests/official-adapter.test.ts:34](https://github.com/A77AY/better-auth-mikro-orm/blob/180436503d58223f5612e2b21ac79ca0b12edd16/tests/official-adapter.test.ts#L34) | A condition decides whether @mikro-orm/postgresql#MikroORM.init runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@mikro-orm/core` | 7.2.11 | 0 | 5 | 0 | 0 |
| `@mikro-orm/postgresql` | 7.2.11 | 0 | 0 | 2 | 0 |
| `better-auth` | 1.7.30 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **5** | **2** | **0** |

<details>
<summary>Results by rule (4 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MIKRO-004`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/RequestContext.ts#L21-L33) | 0 | 1 | 0 | 0 |
| [`MIKRO-006`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/metadata/EntitySchema.ts#L97-L116) | 0 | 3 | 0 | 0 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 1 | 0 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `better-auth`, `pg` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@better-auth/test-utils`, `@changesets/changelog-github`, `@changesets/cli`, `@mikro-orm/mongodb`, `@mikro-orm/sqlite`, `@types/node`, `@types/pg`, `@vitest/coverage-v8`, `jiti`, `typescript`, `vite-plus`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/A77AY/better-auth-mikro-orm.git
cd better-auth-mikro-orm
git checkout 180436503d58223f5612e2b21ac79ca0b12edd16
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

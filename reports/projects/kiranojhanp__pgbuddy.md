# kiranojhanp/pgbuddy

The scan reported no problems. 9 of the 235 checks stayed open.

| | |
|---|---|
| Project | [kiranojhanp/pgbuddy](https://github.com/kiranojhanp/pgbuddy), "A lightweight set of helper functions for Postgres.js to simplify simple CRUD operations." |
| Commit | [`99eb0f8`](https://github.com/kiranojhanp/pgbuddy/tree/99eb0f8b07cf8fd8d7bab14eb034d36335e724e1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 77 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 235 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 226 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **235** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [kiranojhanp__pgbuddy.csv](kiranojhanp__pgbuddy.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-007` | [tests/integration/validator-adapters.test.ts:37](https://github.com/kiranojhanp/pgbuddy/blob/99eb0f8b07cf8fd8d7bab14eb034d36335e724e1/tests/integration/validator-adapters.test.ts#L37) | Cannot verify valibot#pipe ~run |
| 2 | `VALIBOT-007` | [tests/integration/validator-adapters.test.ts:61](https://github.com/kiranojhanp/pgbuddy/blob/99eb0f8b07cf8fd8d7bab14eb034d36335e724e1/tests/integration/validator-adapters.test.ts#L61) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-007` | [tests/integration/validator-adapters.test.ts:75](https://github.com/kiranojhanp/pgbuddy/blob/99eb0f8b07cf8fd8d7bab14eb034d36335e724e1/tests/integration/validator-adapters.test.ts#L75) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-008` | [tests/integration/validator-adapters.test.ts:37](https://github.com/kiranojhanp/pgbuddy/blob/99eb0f8b07cf8fd8d7bab14eb034d36335e724e1/tests/integration/validator-adapters.test.ts#L37) | Unresolved argument of valibot#pipe |
| 5 | `VALIBOT-008` | [tests/integration/validator-adapters.test.ts:61](https://github.com/kiranojhanp/pgbuddy/blob/99eb0f8b07cf8fd8d7bab14eb034d36335e724e1/tests/integration/validator-adapters.test.ts#L61) | Unresolved argument of valibot#pipe |
| 6 | `VALIBOT-008` | [tests/integration/validator-adapters.test.ts:75](https://github.com/kiranojhanp/pgbuddy/blob/99eb0f8b07cf8fd8d7bab14eb034d36335e724e1/tests/integration/validator-adapters.test.ts#L75) | Unresolved argument of valibot#pipe |
| 7 | `VALIBOT-017` | [src/adapters/valibot.ts:36](https://github.com/kiranojhanp/pgbuddy/blob/99eb0f8b07cf8fd8d7bab14eb034d36335e724e1/src/adapters/valibot.ts#L36) | Cannot verify valibot#partial ~run |
| 8 | `ZOD-027` | [src/adapter.ts:188](https://github.com/kiranojhanp/pgbuddy/blob/99eb0f8b07cf8fd8d7bab14eb034d36335e724e1/src/adapter.ts#L188) | Unresolved argument of zod#z.object |
| 9 | `ZOD-027` | [src/adapter.ts:274](https://github.com/kiranojhanp/pgbuddy/blob/99eb0f8b07cf8fd8d7bab14eb034d36335e724e1/src/adapter.ts#L274) | A condition decides whether zod#z.object runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 208 | 2 | 0 |
| `valibot` | 1.5.0 | 0 | 7 | 7 | 0 |
| `kysely` | 0.29.9 | 0 | 6 | 0 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 5 | 0 | 0 |
| `yup` | 1.7.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **226** | **9** | **0** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 4 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 1 | 0 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 5 | 0 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 3 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 3 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 3 | 0 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 4 | 0 | 0 |
| [`VALIBOT-017`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/partial/partial.ts#L280-L298) | 0 | 0 | 1 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 52 | 2 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 12 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 142 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `yup` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@electric-sql/pglite`, `@electric-sql/pglite-socket`, `@types/bun`, `@types/node`, `kysely-postgres-js`, `postgres`, `tinybench`, `tsup`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/kiranojhanp/pgbuddy.git
cd pgbuddy
git checkout 99eb0f8b07cf8fd8d7bab14eb034d36335e724e1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

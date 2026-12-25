# Rules for kysely

This page shows the evidence for each of the 6 rules for `kysely`. The rules were reviewed for release 0.29.10. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 1 |
| Catches known mistakes, decides in real code | 4 |
| Catches known mistakes, no decision in real code | 1 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`KYSELY-001`](#kysely-001) | Warning | Catches known mistakes, decides in real code | 35 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`KYSELY-002`](#kysely-002) | Error | Catches known mistakes, decides in real code | 290 | 32 | 0 | 0 | 0 | 9 of 9 |
| [`KYSELY-003`](#kysely-003) | Warning | Confirmed in real code | 58 | 252 | 2 | 1 | 2 | 6 of 6 |
| [`KYSELY-004`](#kysely-004) | Warning | Catches known mistakes, decides in real code | 1,669 | 0 | 0 | 0 | 0 | 81 of 81 |
| [`KYSELY-005`](#kysely-005) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 18 of 18 |
| [`KYSELY-006`](#kysely-006) | Error | Catches known mistakes, decides in real code | 27 | 29 | 0 | 0 | 0 | 9 of 9 |

## KYSELY-001

The declared Node.js range must overlap the range supported by this release of kysely. ([source](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 35 checks passed and 0 stayed open. The rule reached a decision in 31 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 0.29.10: 1 of 1, [TimIsOverpowered/archive](https://github.com/TimIsOverpowered/archive/tree/7beed991b753961bed98705271692e8c0608f22a) with release 0.29.5: 1 of 1, [openclaw/crabfleet](https://github.com/openclaw/crabfleet/tree/38d6f692d5aee06fdf0d1a7175b6e47a0e675162) with release 0.29.9: 1 of 1).

## KYSELY-002

new Kysely() calls dialect.createDriver() immediately, so a config without a dialect throws a TypeError at construction. ([source](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 290 checks passed and 32 stayed open. The rule reached a decision in 36 repositories.
- **New projects:** 151 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 0.29.10: 3 of 3, [TimIsOverpowered/archive](https://github.com/TimIsOverpowered/archive/tree/7beed991b753961bed98705271692e8c0608f22a) with release 0.29.5: 3 of 3, [openclaw/crabfleet](https://github.com/openclaw/crabfleet/tree/38d6f692d5aee06fdf0d1a7175b6e47a0e675162) with release 0.29.9: 3 of 3).

## KYSELY-003

sql.raw() inserts its text as is, and sql.lit() writes the value into the SQL text as a literal, so interpolated runtime values are not bound as parameters. ([source](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/raw-builder/sql.ts#L429-L441))

- **Verdict:** Confirmed in real code.
- **Real code:** 58 checks passed and 252 stayed open. The rule reached a decision in 7 repositories.
- **Findings:** 2 right, 1 wrong, 2 unclear.
- **Corrected:** with v2026.12.24, 12 findings were wrong. Now it is 1.
- **New projects:** 27 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 0.29.10: 2 of 2, [TimIsOverpowered/archive](https://github.com/TimIsOverpowered/archive/tree/7beed991b753961bed98705271692e8c0608f22a) with release 0.29.5: 2 of 2, [openclaw/crabfleet](https://github.com/openclaw/crabfleet/tree/38d6f692d5aee06fdf0d1a7175b6e47a0e675162) with release 0.29.9: 2 of 2).

## KYSELY-004

A Kysely builder sends nothing until execute(), executeTakeFirst() or executeTakeFirstOrThrow() is called, so a discarded builder silently does nothing. A discarded execute() promise runs, but its error becomes an unhandled rejection. ([source](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,669 checks passed and 0 stayed open. The rule reached a decision in 22 repositories.
- **New projects:** 502 decisions, no findings.
- **Known mistakes:** 81 of 81 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 0.29.10: 27 of 27, [TimIsOverpowered/archive](https://github.com/TimIsOverpowered/archive/tree/7beed991b753961bed98705271692e8c0608f22a) with release 0.29.5: 27 of 27, [openclaw/crabfleet](https://github.com/openclaw/crabfleet/tree/38d6f692d5aee06fdf0d1a7175b6e47a0e675162) with release 0.29.9: 27 of 27).

## KYSELY-005

On a Transaction, transaction(), startTransaction(), connection() and destroy() are unsupported stubs that throw. ([source](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L746-L780))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 18 of 18 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 0.29.10: 6 of 6, [TimIsOverpowered/archive](https://github.com/TimIsOverpowered/archive/tree/7beed991b753961bed98705271692e8c0608f22a) with release 0.29.5: 6 of 6, [openclaw/crabfleet](https://github.com/openclaw/crabfleet/tree/38d6f692d5aee06fdf0d1a7175b6e47a0e675162) with release 0.29.9: 6 of 6).

## KYSELY-006

TransactionBuilder.execute() invokes its first argument as the transaction callback, so a missing or non-callable value throws. ([source](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L1056-L1081))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 27 checks passed and 29 stayed open. The rule reached a decision in 10 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 0.29.10: 3 of 3, [TimIsOverpowered/archive](https://github.com/TimIsOverpowered/archive/tree/7beed991b753961bed98705271692e8c0608f22a) with release 0.29.5: 3 of 3, [openclaw/crabfleet](https://github.com/openclaw/crabfleet/tree/38d6f692d5aee06fdf0d1a7175b6e47a0e675162) with release 0.29.9: 3 of 3).

Every finding with its verdict is listed in [kysely.csv](kysely.csv).

[All rules](../rules.md)

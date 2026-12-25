# Rules for pg

This page shows the evidence for each of the 23 rules for `pg`. The rules were reviewed for release 8.23.1. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 5 |
| Catches known mistakes, decides in real code | 14 |
| Catches known mistakes, no decision in real code | 4 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`PG-001`](#pg-001) | Error | Catches known mistakes, decides in real code | 3,357 | 8,316 | 0 | 0 | 0 | 12 of 12 |
| [`PG-002`](#pg-002) | Error | Catches known mistakes, decides in real code | 1,296 | 14,218 | 0 | 0 | 0 | 9 of 9 |
| [`PG-003`](#pg-003) | Warning | Catches known mistakes, decides in real code | 318 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`PG-004`](#pg-004) | Error | Catches known mistakes, decides in real code | 2,816 | 8,857 | 0 | 0 | 0 | 9 of 9 |
| [`PG-005`](#pg-005) | Warning | Catches known mistakes, decides in real code | 1,296 | 14,218 | 0 | 0 | 0 | 6 of 6 |
| [`PG-006`](#pg-006) | Warning | Confirmed in real code | 3,808 | 23,377 | 1 | 0 | 1 | 15 of 15 |
| [`PG-007`](#pg-007) | Error | Catches known mistakes, no decision in real code | 0 | 15 | 0 | 0 | 0 | 9 of 9 |
| [`PG-008`](#pg-008) | Error | Catches known mistakes, no decision in real code | 0 | 23,389 | 0 | 0 | 0 | 15 of 15 |
| [`PG-009`](#pg-009) | Warning | Confirmed in real code | 17,689 | 0 | 9 | 0 | 0 | 12 of 12 |
| [`PG-010`](#pg-010) | Error | Catches known mistakes, decides in real code | 3,789 | 23,398 | 0 | 0 | 0 | 18 of 18 |
| [`PG-011`](#pg-011) | Error | Catches known mistakes, decides in real code | 138 | 1,766 | 0 | 0 | 0 | 9 of 9 |
| [`PG-012`](#pg-012) | Warning | Catches known mistakes, decides in real code | 533 | 46 | 0 | 0 | 2 | 6 of 6 |
| [`PG-013`](#pg-013) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 18 of 18 |
| [`PG-014`](#pg-014) | Error | Catches known mistakes, no decision in real code | 0 | 201 | 0 | 0 | 0 | 9 of 9 |
| [`PG-015`](#pg-015) | Warning | Confirmed in real code | 1,374 | 0 | 4 | 0 | 0 | 6 of 6 |
| [`PG-016`](#pg-016) | Warning | Confirmed in real code | 2,075 | 0 | 2 | 0 | 0 | 6 of 6 |
| [`PG-017`](#pg-017) | Warning | Catches known mistakes, decides in real code | 581 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`PG-018`](#pg-018) | Warning | Confirmed in real code | 1,824 | 6 | 3 | 0 | 0 | 6 of 6 |
| [`PG-019`](#pg-019) | Error | Catches known mistakes, decides in real code | 1,233 | 14,281 | 0 | 0 | 0 | 9 of 9 |
| [`PG-020`](#pg-020) | Error | Catches known mistakes, decides in real code | 5,055 | 8 | 0 | 0 | 0 | 3 of 3 |
| [`PG-021`](#pg-021) | Error | Catches known mistakes, decides in real code | 7,538 | 12 | 0 | 0 | 0 | 3 of 3 |
| [`PG-022`](#pg-022) | Error | Catches known mistakes, decides in real code | 1,535 | 15 | 0 | 0 | 0 | 3 of 3 |
| [`PG-023`](#pg-023) | Warning | Catches known mistakes, decides in real code | 513 | 3 | 0 | 0 | 0 | 3 of 3 |

## PG-001

client.query() requires a query text, a query config object or a query instance. ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3,357 checks passed and 8,316 stayed open. The rule reached a decision in 126 repositories.
- **New projects:** 168 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 4 of 4, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 4 of 4, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 4 of 4).

## PG-002

pool.query() requires a query text, a query config object or a query instance; a nullish query rejects. ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,296 checks passed and 14,218 stayed open. The rule reached a decision in 84 repositories.
- **New projects:** 174 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 3 of 3, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 3 of 3, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 3 of 3).

## PG-003

The declared Node.js range must overlap the range supported by this release of pg. ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 318 checks passed and 0 stayed open. The rule reached a decision in 218 repositories.
- **New projects:** 28 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 1 of 1, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 1 of 1, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 1 of 1).

## PG-004

When a callback is passed to client.query(), it must be a function. ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2,816 checks passed and 8,857 stayed open. The rule reached a decision in 111 repositories.
- **New projects:** 146 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 3 of 3, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 3 of 3, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 3 of 3).

## PG-005

When a callback is passed to pool.query(), it must be a function. ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,296 checks passed and 14,218 stayed open. The rule reached a decision in 84 repositories.
- **New projects:** 174 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 2 of 2, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 2 of 2, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 2 of 2).

## PG-006

Query text is sent verbatim, so interpolating runtime values into it bypasses parameter binding. ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698))

- **Verdict:** Confirmed in real code.
- **Real code:** 3,808 checks passed and 23,377 stayed open. The rule reached a decision in 152 repositories.
- **Findings:** 1 right, 1 unclear.
- **Corrected:** with v2026.12.24, 514 findings were wrong. Now it is 0.
- **New projects:** 318 decisions, no findings.
- **Known mistakes:** 15 of 15 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 5 of 5, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 5 of 5, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 5 of 5).

## PG-007

escapeIdentifier() requires a string; null or undefined throws a TypeError. ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/utils.js#L179-L181))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 15 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 3 of 3, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 3 of 3, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 3 of 3).

## PG-008

A query config object must have a text or the name of a prepared statement; with neither the query rejects with "A query must have either text or a name". ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 23,389 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 5 of 5, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 5 of 5, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 5 of 5).

## PG-009

query() returns a promise when no callback is passed; a bare statement leaves rejections unhandled. ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698))

- **Verdict:** Confirmed in real code.
- **Real code:** 17,689 checks passed and 0 stayed open. The rule reached a decision in 195 repositories.
- **Findings:** 9 right.
- **New projects:** 766 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 4 of 4, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 4 of 4, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 4 of 4).

## PG-010

The second query argument must be a values array, a callback function or a falsy placeholder; a truthy non-array values rejects with "Query values must be an array". ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3,789 checks passed and 23,398 stayed open. The rule reached a decision in 151 repositories.
- **New projects:** 280 decisions, no findings.
- **Known mistakes:** 18 of 18 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 6 of 6, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 6 of 6, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 6 of 6).

## PG-011

sslnegotiation must be "postgres" or "direct"; any other non-empty value throws at client construction. ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 138 checks passed and 1,766 stayed open. The rule reached a decision in 35 repositories.
- **New projects:** 8 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 3 of 3, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 3 of 3, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 3 of 3).

## PG-012

A client acquired with await pool.connect() must be released with client.release(); a leaked handle exhausts the pool and a second release throws. ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 533 checks passed and 46 stayed open. The rule reached a decision in 63 repositories.
- **Findings:** 2 unclear.
- **New projects:** 37 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 2 of 2, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 2 of 2, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 2 of 2).

## PG-013

pg 8.x has no module-level pg.connect()/pg.end() singleton pool API; the module exports Client, Pool, Query, defaults, types, escapeIdentifier, escapeLiteral, utils, Result, Connection, DatabaseError, TypeOverrides and a lazy native getter only. ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/index.js#L21-L35))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 18 of 18 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 6 of 6, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 6 of 6, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 6 of 6).

## PG-014

sslnegotiation: 'direct' requires SSL to be enabled; new Client({ ssl: false, sslnegotiation: 'direct' }) throws 'sslnegotiation=direct requires SSL to be enabled'. ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 201 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 3 of 3, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 3 of 3, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 3 of 3).

## PG-015

client.connect() returns a promise when no callback is passed; a bare statement leaves connection failures as unhandled rejections. ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247))

- **Verdict:** Confirmed in real code.
- **Real code:** 1,374 checks passed and 0 stayed open. The rule reached a decision in 153 repositories.
- **Findings:** 4 right.
- **New projects:** 58 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 2 of 2, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 2 of 2, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 2 of 2).

## PG-016

client.end() returns a promise when no callback is passed; a bare statement leaves the shutdown unobserved. ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836))

- **Verdict:** Confirmed in real code.
- **Real code:** 2,075 checks passed and 0 stayed open. The rule reached a decision in 148 repositories.
- **Findings:** 2 right.
- **New projects:** 57 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 2 of 2, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 2 of 2, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 2 of 2).

## PG-017

pool.connect() returns a promise for the checked-out client when no callback is passed; a bare statement leaves checkout failures unhandled. ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 581 checks passed and 0 stayed open. The rule reached a decision in 66 repositories.
- **New projects:** 38 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 2 of 2, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 2 of 2, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 2 of 2).

## PG-018

pool.end() returns a promise when no callback is passed; a bare statement leaves drain failures (and a second end()) unobserved. ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499))

- **Verdict:** Confirmed in real code.
- **Real code:** 1,824 checks passed and 6 stayed open. The rule reached a decision in 140 repositories.
- **Findings:** 3 right.
- **New projects:** 146 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 2 of 2, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 2 of 2, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 2 of 2).

## PG-019

A function as the first argument of pool.query() is not supported: no query is sent, and the function is called with the error 'Passing a function as the first parameter to pool.query is not supported'. ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,233 checks passed and 14,281 stayed open. The rule reached a decision in 74 repositories.
- **New projects:** 164 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 3 of 3, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 3 of 3, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 3 of 3).

## PG-020

A pg Client cannot be used after client.end(); the query rejects with "Client was closed and is not queryable". ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5,055 checks passed and 8 stayed open. The rule reached a decision in 140 repositories.
- **New projects:** 171 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 1 of 1, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 1 of 1, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 1 of 1).

## PG-021

A pool cannot be used after pool.end(); query() and connect() reject with "Cannot use a pool after calling end on the pool". ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 7,538 checks passed and 12 stayed open. The rule reached a decision in 114 repositories.
- **New projects:** 393 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 1 of 1, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 1 of 1, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 1 of 1).

## PG-022

pool.end() may be called once; a second call rejects with "Called end on pool more than once". ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,535 checks passed and 15 stayed open. The rule reached a decision in 126 repositories.
- **New projects:** 136 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 1 of 1, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 1 of 1, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 1 of 1).

## PG-023

A client checked out with pool.connect() must be released exactly once; a second release() throws, or frees the client of another caller when the pool has already handed it out again. ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 513 checks passed and 3 stayed open. The rule reached a decision in 60 repositories.
- **New projects:** 37 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) with release 8.16.3: 1 of 1, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 8.23.1: 1 of 1, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 8.23.1: 1 of 1).

Every finding with its verdict is listed in [pg.csv](pg.csv).

[All rules](../rules.md)

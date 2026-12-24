# danfry1/bonsai-js

The scan reported 6 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [danfry1/bonsai-js](https://github.com/danfry1/bonsai-js), "A safe, zero-dependency expression language for rules, filters, and templates" |
| Commit | [`5a66867`](https://github.com/danfry1/bonsai-js/tree/5a668671cbd5502d736a0ed3d004fba47be47c6c) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 155 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 172 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 6 | Code Assist found that the code breaks the rule |
| Passed | 100 | The code follows the rule |
| Open | 44 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 22 | The rule does not concern this place or the installed version |
| **Total** | **172** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [danfry1__bonsai-js.csv](danfry1__bonsai-js.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `PG-006`, 6 places

| | |
|---|---|
| Rule | `PG-006` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698)) |
| Severity | Warning |
| Library | `pg` 8.23.1 |
| Review | Not reviewed |

**Problem.** Query text is sent verbatim, so interpolating runtime values into it bypasses parameter binding.

**Fix.** Use parameters instead: client.query('SELECT * FROM t WHERE id = $1', [id]) or a { text, values } config object.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 44 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **44** | |

<details>
<summary>All 44 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PG-004` | [tests/query.servers.test.ts:63](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L63) | Unresolved condition argument of pg#default.Client |
| 2 | `PG-004` | [tests/query.servers.test.ts:64](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L64) | Unresolved condition argument of pg#default.Client |
| 3 | `PG-004` | [tests/query.servers.test.ts:203](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L203) | Unresolved condition argument of pg#default.Client |
| 4 | `PG-004` | [tests/query.servers.test.ts:204](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L204) | Unresolved condition argument of pg#default.Client |
| 5 | `PG-004` | [tests/query.servers.test.ts:217](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L217) | Unresolved condition argument of pg#default.Client |
| 6 | `PG-004` | [tests/query.servers.test.ts:225](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L225) | Unresolved condition argument of pg#default.Client |
| 7 | `PG-008` | [tests/query.servers.test.ts:63](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L63) | Cannot verify pg#default.Client text |
| 8 | `PG-008` | [tests/query.servers.test.ts:64](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L64) | Cannot verify pg#default.Client text |
| 9 | `PG-008` | [tests/query.servers.test.ts:203](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L203) | Cannot verify pg#default.Client text |
| 10 | `PG-008` | [tests/query.servers.test.ts:204](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L204) | Cannot verify pg#default.Client text |
| 11 | `PG-008` | [tests/query.servers.test.ts:217](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L217) | Cannot verify pg#default.Client text |
| 12 | `PG-008` | [tests/query.servers.test.ts:225](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L225) | Cannot verify pg#default.Client text |
| 13 | `PG-010` | [tests/query.servers.test.ts:63](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L63) | Unresolved condition argument of pg#default.Client |
| 14 | `PG-010` | [tests/query.servers.test.ts:64](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L64) | Unresolved condition argument of pg#default.Client |
| 15 | `PG-010` | [tests/query.servers.test.ts:203](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L203) | Unresolved condition argument of pg#default.Client |
| 16 | `PG-010` | [tests/query.servers.test.ts:204](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L204) | Unresolved condition argument of pg#default.Client |
| 17 | `PG-010` | [tests/query.servers.test.ts:217](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L217) | Unresolved condition argument of pg#default.Client |
| 18 | `PG-010` | [tests/query.servers.test.ts:225](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L225) | Unresolved condition argument of pg#default.Client |
| 19 | `PG-011` | [tests/query.servers.test.ts:60](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L60) | Cannot verify pg#default.Client sslnegotiation |
| 20 | `PG-011` | [tests/query.servers.test.ts:201](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L201) | Cannot verify pg#default.Client sslnegotiation |
| 21 | `PG-011` | [tests/query.servers.test.ts:207](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/query.servers.test.ts#L207) | Cannot verify pg#default.Client sslnegotiation |
| 22 | `VALIBOT-006` | [tests/schema.test.ts:473](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L473) | Cannot verify valibot#parse ~run |
| 23 | `VALIBOT-006` | [tests/schema.test.ts:494](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L494) | Cannot verify valibot#parse ~run |
| 24 | `VALIBOT-006` | [tests/schema.test.ts:501](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L501) | Cannot verify valibot#parse ~run |
| 25 | `VALIBOT-006` | [tests/schema.test.ts:504](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L504) | Cannot verify valibot#parse ~run |
| 26 | `VALIBOT-007` | [tests/schema.test.ts:463](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L463) | Cannot verify valibot#pipe ~run |
| 27 | `VALIBOT-007` | [tests/schema.test.ts:464](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L464) | Cannot verify valibot#pipe ~run |
| 28 | `VALIBOT-007` | [tests/schema.test.ts:465](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L465) | Cannot verify valibot#pipe ~run |
| 29 | `VALIBOT-007` | [tests/schema.test.ts:481](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L481) | Cannot verify valibot#pipe ~run |
| 30 | `VALIBOT-008` | [tests/schema.test.ts:463](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L463) | Unresolved argument of valibot#pipe |
| 31 | `VALIBOT-008` | [tests/schema.test.ts:464](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L464) | Unresolved argument of valibot#pipe |
| 32 | `VALIBOT-008` | [tests/schema.test.ts:465](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L465) | Unresolved argument of valibot#pipe |
| 33 | `VALIBOT-008` | [tests/schema.test.ts:481](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L481) | Unresolved argument of valibot#pipe |
| 34 | `VALIBOT-015` | [tests/schema.test.ts:139](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L139) | Cannot verify valibot#optional ~run |
| 35 | `VALIBOT-015` | [tests/schema.test.ts:466](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L466) | Cannot verify valibot#undefinedable ~run |
| 36 | `VALIBOT-015` | [tests/schema.test.ts:467](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L467) | Cannot verify valibot#array ~run |
| 37 | `VALIBOT-015` | [tests/schema.test.ts:467](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L467) | Cannot verify valibot#optional ~run |
| 38 | `VALIBOT-015` | [tests/schema.test.ts:482](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L482) | Cannot verify valibot#array ~run |
| 39 | `VALIBOT-015` | [tests/schema.test.ts:488](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L488) | Cannot verify valibot#optional ~run |
| 40 | `VALIBOT-015` | [tests/schema.test.ts:489](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L489) | Cannot verify valibot#nullish ~run |
| 41 | `VALIBOT-015` | [tests/schema.test.ts:490](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L490) | Cannot verify valibot#optional ~run |
| 42 | `VALIBOT-015` | [tests/schema.test.ts:497](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L497) | Cannot verify valibot#nullable ~run |
| 43 | `VALIBOT-015` | [tests/schema.test.ts:498](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L498) | Cannot verify valibot#nullish ~run |
| 44 | `VALIBOT-015` | [tests/schema.test.ts:503](https://github.com/danfry1/bonsai-js/blob/5a668671cbd5502d736a0ed3d004fba47be47c6c/tests/schema.test.ts#L503) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.1 | 6 | 36 | 21 | 5 |
| `zod` | 4.6.7 | 0 | 58 | 0 | 0 |
| `valibot` | 1.6.0 | 0 | 6 | 23 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 17 |
| **Total** | | **6** | **100** | **44** | **22** |

<details>
<summary>Results by rule (34 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 8 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 6 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 6 | 2 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 6 | 2 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 8 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 2 | 6 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 3 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 3 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 3 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 8 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 4 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 4 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 4 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 1 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 11 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 5 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 10 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 2 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 2 |
| [`VITEST-005`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270) | 0 | 0 | 0 | 2 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 2 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 13 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-033`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2713-L2719) | 0 | 1 | 0 | 0 |
| [`ZOD-039`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2079-L2088) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 30 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/lint`, `@codemirror/state`, `@codemirror/view`, `@electric-sql/pglite`, `@fast-check/vitest`, `@fontsource-variable/bricolage-grotesque`, `@marcbachmann/cel-js`, `@stryker-mutator/core`, `@stryker-mutator/vitest-runner`, `@types/node`, `@types/pg`, `@valibot/to-json-schema`, `@varlock/bumpy`, `@vitest/coverage-v8`, `arktype`, `fast-check`, `knip`, `lefthook`, `mingo`, `mongodb`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `postgres`, `tsdown`, `typescript`, `vitepress`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/danfry1/bonsai-js.git
cd bonsai-js
git checkout 5a668671cbd5502d736a0ed3d004fba47be47c6c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

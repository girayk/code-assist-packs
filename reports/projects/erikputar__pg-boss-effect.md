# erikputar/pg-boss-effect

The scan reported no problems. 2 of the 7 checks stayed open.

| | |
|---|---|
| Project | [erikputar/pg-boss-effect](https://github.com/erikputar/pg-boss-effect), "Simple and type-safe pg-boss queues and workers in Effect." |
| Commit | [`9d756f9`](https://github.com/erikputar/pg-boss-effect/tree/9d756f984e8478445f511698d19f77dfcce9f709) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 16 JavaScript and TypeScript files, not counting type declarations |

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

Every check is listed in [erikputar__pg-boss-effect.csv](erikputar__pg-boss-effect.csv).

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
| 1 | `PGBOSS-001` | [src/pgBossInternal.ts:184](https://github.com/erikputar/pg-boss-effect/blob/9d756f984e8478445f511698d19f77dfcce9f709/src/pgBossInternal.ts#L184) | A condition decides whether pg-boss#PgBoss runs |
| 2 | `PGBOSS-001` | [src/pgBossInternal.ts:185](https://github.com/erikputar/pg-boss-effect/blob/9d756f984e8478445f511698d19f77dfcce9f709/src/pgBossInternal.ts#L185) | A condition decides whether pg-boss#PgBoss runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.0.5 | 0 | 4 | 0 | 0 |
| `pg-boss` | 12.38.0 | 0 | 1 | 2 | 0 |
| **Total** | | **0** | **5** | **2** | **0** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 0 | 2 | 0 |
| [`PGBOSS-006`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/package.json#L1-L13) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 1 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@biomejs/biome`, `@changesets/cli`, `@effect/language-service`, `@effect/vitest`, `@types/node`, `effect`, `oxlint`, `oxlint-tsgolint`, `publint`, `tsdown`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/erikputar/pg-boss-effect.git
cd pg-boss-effect
git checkout 9d756f984e8478445f511698d19f77dfcce9f709
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

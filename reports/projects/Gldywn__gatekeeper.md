# Gldywn/gatekeeper

The scan reported no problems. 54 of the 496 checks stayed open.

| | |
|---|---|
| Project | [Gldywn/gatekeeper](https://github.com/Gldywn/gatekeeper), "The database harness for AI agents. Stop gambling with your production database." |
| Commit | [`d0a777d`](https://github.com/Gldywn/gatekeeper/tree/d0a777d440a0d7a39e074e454dd4dac9f2dedc58) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 248 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 496 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 76 | The code follows the rule |
| Open | 54 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 366 | The rule does not concern this place or the installed version |
| **Total** | **496** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Gldywn__gatekeeper.csv](Gldywn__gatekeeper.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 51 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **54** | |

<details>
<summary>All 54 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PG-001` | [packages/executor/src/pg.conformance.test.ts:40](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L40) | A condition decides whether pg#default.Client runs |
| 2 | `PG-001` | [packages/executor/src/pg.conformance.test.ts:92](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L92) | A condition decides whether pg#default.Client runs |
| 3 | `PG-001` | [packages/executor/src/pg.conformance.test.ts:94](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L94) | A condition decides whether pg#default.Client runs |
| 4 | `PG-001` | [packages/executor/src/pg.conformance.test.ts:102](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L102) | A condition decides whether pg#default.Client runs |
| 5 | `PG-001` | [packages/executor/src/pg.conformance.test.ts:131](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L131) | A condition decides whether pg#default.Client runs |
| 6 | `PG-001` | [packages/executor/src/pg.conformance.test.ts:182](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L182) | A condition decides whether pg#default.Client runs |
| 7 | `PG-001` | [packages/executor/src/pg.conformance.test.ts:197](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L197) | A condition decides whether pg#default.Client runs |
| 8 | `PG-001` | [packages/executor/src/pg.conformance.test.ts:337](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L337) | A condition decides whether pg#default.Client runs |
| 9 | `PG-001` | [packages/executor/src/pg.conformance.test.ts:359](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L359) | A condition decides whether pg#default.Client runs |
| 10 | `PG-004` | [packages/executor/src/pg.conformance.test.ts:40](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L40) | A condition decides whether pg#default.Client runs |
| 11 | `PG-004` | [packages/executor/src/pg.conformance.test.ts:92](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L92) | A condition decides whether pg#default.Client runs |
| 12 | `PG-004` | [packages/executor/src/pg.conformance.test.ts:94](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L94) | A condition decides whether pg#default.Client runs |
| 13 | `PG-004` | [packages/executor/src/pg.conformance.test.ts:102](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L102) | A condition decides whether pg#default.Client runs |
| 14 | `PG-004` | [packages/executor/src/pg.conformance.test.ts:131](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L131) | A condition decides whether pg#default.Client runs |
| 15 | `PG-004` | [packages/executor/src/pg.conformance.test.ts:182](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L182) | A condition decides whether pg#default.Client runs |
| 16 | `PG-004` | [packages/executor/src/pg.conformance.test.ts:197](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L197) | A condition decides whether pg#default.Client runs |
| 17 | `PG-004` | [packages/executor/src/pg.conformance.test.ts:337](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L337) | A condition decides whether pg#default.Client runs |
| 18 | `PG-004` | [packages/executor/src/pg.conformance.test.ts:359](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L359) | A condition decides whether pg#default.Client runs |
| 19 | `PG-006` | [packages/executor/src/pg.conformance.test.ts:40](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L40) | A condition decides whether pg#default.Client runs |
| 20 | `PG-006` | [packages/executor/src/pg.conformance.test.ts:92](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L92) | A condition decides whether pg#default.Client runs |
| 21 | `PG-006` | [packages/executor/src/pg.conformance.test.ts:94](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L94) | A condition decides whether pg#default.Client runs |
| 22 | `PG-006` | [packages/executor/src/pg.conformance.test.ts:102](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L102) | A condition decides whether pg#default.Client runs |
| 23 | `PG-006` | [packages/executor/src/pg.conformance.test.ts:131](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L131) | A condition decides whether pg#default.Client runs |
| 24 | `PG-006` | [packages/executor/src/pg.conformance.test.ts:182](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L182) | A condition decides whether pg#default.Client runs |
| 25 | `PG-006` | [packages/executor/src/pg.conformance.test.ts:197](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L197) | A condition decides whether pg#default.Client runs |
| 26 | `PG-006` | [packages/executor/src/pg.conformance.test.ts:337](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L337) | A condition decides whether pg#default.Client runs |
| 27 | `PG-006` | [packages/executor/src/pg.conformance.test.ts:359](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L359) | A condition decides whether pg#default.Client runs |
| 28 | `PG-008` | [packages/executor/src/pg.conformance.test.ts:40](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L40) | A condition decides whether pg#default.Client runs |
| 29 | `PG-008` | [packages/executor/src/pg.conformance.test.ts:92](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L92) | A condition decides whether pg#default.Client runs |
| 30 | `PG-008` | [packages/executor/src/pg.conformance.test.ts:94](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L94) | A condition decides whether pg#default.Client runs |
| 31 | `PG-008` | [packages/executor/src/pg.conformance.test.ts:102](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L102) | A condition decides whether pg#default.Client runs |
| 32 | `PG-008` | [packages/executor/src/pg.conformance.test.ts:131](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L131) | A condition decides whether pg#default.Client runs |
| 33 | `PG-008` | [packages/executor/src/pg.conformance.test.ts:182](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L182) | A condition decides whether pg#default.Client runs |
| 34 | `PG-008` | [packages/executor/src/pg.conformance.test.ts:197](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L197) | A condition decides whether pg#default.Client runs |
| 35 | `PG-008` | [packages/executor/src/pg.conformance.test.ts:337](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L337) | A condition decides whether pg#default.Client runs |
| 36 | `PG-008` | [packages/executor/src/pg.conformance.test.ts:359](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L359) | A condition decides whether pg#default.Client runs |
| 37 | `PG-010` | [packages/executor/src/pg.conformance.test.ts:40](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L40) | A condition decides whether pg#default.Client runs |
| 38 | `PG-010` | [packages/executor/src/pg.conformance.test.ts:92](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L92) | A condition decides whether pg#default.Client runs |
| 39 | `PG-010` | [packages/executor/src/pg.conformance.test.ts:94](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L94) | A condition decides whether pg#default.Client runs |
| 40 | `PG-010` | [packages/executor/src/pg.conformance.test.ts:102](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L102) | A condition decides whether pg#default.Client runs |
| 41 | `PG-010` | [packages/executor/src/pg.conformance.test.ts:131](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L131) | A condition decides whether pg#default.Client runs |
| 42 | `PG-010` | [packages/executor/src/pg.conformance.test.ts:182](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L182) | A condition decides whether pg#default.Client runs |
| 43 | `PG-010` | [packages/executor/src/pg.conformance.test.ts:197](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L197) | A condition decides whether pg#default.Client runs |
| 44 | `PG-010` | [packages/executor/src/pg.conformance.test.ts:337](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L337) | A condition decides whether pg#default.Client runs |
| 45 | `PG-010` | [packages/executor/src/pg.conformance.test.ts:359](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L359) | A condition decides whether pg#default.Client runs |
| 46 | `PG-011` | [packages/executor/src/app-databases.test.ts:17](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/app-databases.test.ts#L17) | Cannot verify pg#default.Client sslnegotiation |
| 47 | `PG-011` | [packages/executor/src/native-read.test.ts:64](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/native-read.test.ts#L64) | Cannot verify pg#default.Client sslnegotiation |
| 48 | `PG-011` | [packages/executor/src/native-write.test.ts:497](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/native-write.test.ts#L497) | Cannot verify pg#default.Client sslnegotiation |
| 49 | `PG-011` | [packages/executor/src/pg.conformance.test.ts:37](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L37) | A condition decides whether pg#default.Client runs |
| 50 | `PG-011` | [packages/executor/src/pg.conformance.test.ts:177](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L177) | A condition decides whether pg#default.Client runs |
| 51 | `PG-011` | [packages/executor/src/pg.conformance.test.ts:335](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L335) | A condition decides whether pg#default.Client runs |
| 52 | `PG-014` | [packages/executor/src/pg.conformance.test.ts:37](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L37) | A condition decides whether pg#default.Client runs |
| 53 | `PG-014` | [packages/executor/src/pg.conformance.test.ts:177](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L177) | A condition decides whether pg#default.Client runs |
| 54 | `PG-014` | [packages/executor/src/pg.conformance.test.ts:335](https://github.com/Gldywn/gatekeeper/blob/d0a777d440a0d7a39e074e454dd4dac9f2dedc58/packages/executor/src/pg.conformance.test.ts#L335) | A condition decides whether pg#default.Client runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.25.76 | 0 | 0 | 0 | 233 |
| `pg` | 8.23.1 | 0 | 76 | 54 | 11 |
| `vitest` | 4.1.10 | 0 | 0 | 0 | 119 |
| `vite` | 7.3.6 | 0 | 0 | 0 | 2 |
| `astro` | 5.18.2 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **76** | **54** | **366** |

<details>
<summary>Results by rule (29 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 0 | 0 | 1 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 8 | 9 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 8 | 9 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 8 | 9 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 9 | 8 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 17 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 8 | 9 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 6 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 3 | 3 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 5 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 5 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 17 | 0 | 0 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 0 | 1 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 52 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 40 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 25 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 7 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 0 | 1 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 0 | 0 | 1 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 0 | 0 | 6 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 0 | 0 | 6 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 80 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 15 |
| [`ZOD-030`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 1 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 16 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 100 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `astro` 5.18.2 (rules cover 7.x), `vite` 7.3.6 (rules cover 8.x), `vitest` 4.1.10 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **Not checked:** `legacy/beekeeper-plugin/dist/assets/index-CfCx7NAJ.js` (too deeply nested).
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, `@modelcontextprotocol/sdk`, `@tauri-apps/cli`, `@thesvg/icons`, `@types/better-sqlite3`, `@types/node`, `@types/pg`, `@vercel/analytics`, `@vercel/blob`, `@vercel/speed-insights`, `better-sqlite3`, `botid`, `libpg-query`, `node-gyp`, `smol-toml`, `tabulator-tables`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Gldywn/gatekeeper.git
cd gatekeeper
git checkout d0a777d440a0d7a39e074e454dd4dac9f2dedc58
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

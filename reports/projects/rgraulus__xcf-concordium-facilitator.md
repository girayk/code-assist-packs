# rgraulus/xcf-concordium-facilitator

The scan reported no problems. 73 of the 594 checks stayed open.

| | |
|---|---|
| Project | [rgraulus/xcf-concordium-facilitator](https://github.com/rgraulus/xcf-concordium-facilitator), "**XCF Consists of:** - **UFX (Universal Facilitator for x402):** rail-agnostic core that exposes the x402-friendly API, enforces idempotency/expiry, orchestrates policy checks, signs verifiable receip" |
| Commit | [`530b53c`](https://github.com/rgraulus/xcf-concordium-facilitator/tree/530b53c88eb7715beac3cb0afb1c8c277f5535b9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 77 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 594 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 446 | The code follows the rule |
| Open | 73 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 75 | The rule does not concern this place or the installed version |
| **Total** | **594** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [rgraulus__xcf-concordium-facilitator.csv](rgraulus__xcf-concordium-facilitator.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 58 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 15 | It is added in a way that the source does not show completely. |
| **Total** | **73** | |

<details>
<summary>All 73 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PG-001` | [src/tools/ingestPltFromSummaries.ts:91](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/ingestPltFromSummaries.ts#L91) | Unresolved argument of pg#Client |
| 2 | `PG-001` | [src/tools/ingestPltFromTxWebSdk.ts:131](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/ingestPltFromTxWebSdk.ts#L131) | Unresolved argument of pg#Client |
| 3 | `PG-001` | [src/tools/ingestPltFromTxWebSdk.ts:135](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/ingestPltFromTxWebSdk.ts#L135) | Unresolved argument of pg#Client |
| 4 | `PG-002` | [src/http/crpExactMatchAlias.ts:77](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/http/crpExactMatchAlias.ts#L77) | A condition decides whether pg#Pool runs |
| 5 | `PG-002` | [src/store/plt.pg.ts:130](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/store/plt.pg.ts#L130) | A condition decides whether pg#Pool runs |
| 6 | `PG-004` | [src/plt/pltSearch.ts:227](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/plt/pltSearch.ts#L227) | Unresolved condition argument of pg#Client |
| 7 | `PG-004` | [src/tools/applyCrpPltEventsMigration.ts:122](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/applyCrpPltEventsMigration.ts#L122) | Unresolved condition argument of pg#Client |
| 8 | `PG-004` | [src/tools/debugPltCandidates.ts:147](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/debugPltCandidates.ts#L147) | Unresolved condition argument of pg#Client |
| 9 | `PG-004` | [src/tools/debugPltCandidates.ts:152](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/debugPltCandidates.ts#L152) | Unresolved condition argument of pg#Client |
| 10 | `PG-004` | [src/tools/ingestPltFromSummaries.ts:91](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/ingestPltFromSummaries.ts#L91) | Unresolved argument of pg#Client |
| 11 | `PG-004` | [src/tools/ingestPltFromTxWebSdk.ts:131](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/ingestPltFromTxWebSdk.ts#L131) | Unresolved argument of pg#Client |
| 12 | `PG-004` | [src/tools/ingestPltFromTxWebSdk.ts:135](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/ingestPltFromTxWebSdk.ts#L135) | Unresolved argument of pg#Client |
| 13 | `PG-005` | [src/http/crpExactMatchAlias.ts:77](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/http/crpExactMatchAlias.ts#L77) | A condition decides whether pg#Pool runs |
| 14 | `PG-005` | [src/store/plt.pg.ts:130](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/store/plt.pg.ts#L130) | A condition decides whether pg#Pool runs |
| 15 | `PG-006` | [scripts/migrate-002-m3-stream.js:19](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/scripts/migrate-002-m3-stream.js#L19) | Unresolved argument of pg#Pool |
| 16 | `PG-006` | [src/http/crpExactMatchAlias.ts:77](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/http/crpExactMatchAlias.ts#L77) | A condition decides whether pg#Pool runs |
| 17 | `PG-006` | [src/plt/pltSearch.ts:227](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/plt/pltSearch.ts#L227) | Unresolved argument of pg#Client |
| 18 | `PG-006` | [src/routes/crp.plt.ts:172](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/routes/crp.plt.ts#L172) | Unresolved argument of pg#Pool |
| 19 | `PG-006` | [src/store/match.pg.ts:132](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/store/match.pg.ts#L132) | Unresolved argument of pg#Pool |
| 20 | `PG-006` | [src/store/plt.pg.ts:130](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/store/plt.pg.ts#L130) | A condition decides whether pg#Pool runs |
| 21 | `PG-006` | [src/store/plt.pg.ts:276](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/store/plt.pg.ts#L276) | Unresolved argument of pg#Pool |
| 22 | `PG-006` | [src/tools/applyCrpPltEventsMigration.ts:122](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/applyCrpPltEventsMigration.ts#L122) | Unresolved argument of pg#Client |
| 23 | `PG-006` | [src/tools/debugPltCandidates.ts:147](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/debugPltCandidates.ts#L147) | Unresolved argument of pg#Client |
| 24 | `PG-006` | [src/tools/debugPltCandidates.ts:152](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/debugPltCandidates.ts#L152) | Unresolved argument of pg#Client |
| 25 | `PG-006` | [src/tools/ingestPltFromSummaries.ts:91](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/ingestPltFromSummaries.ts#L91) | Unresolved argument of pg#Client |
| 26 | `PG-006` | [src/tools/ingestPltFromTxWebSdk.ts:131](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/ingestPltFromTxWebSdk.ts#L131) | Unresolved argument of pg#Client |
| 27 | `PG-006` | [src/tools/ingestPltFromTxWebSdk.ts:135](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/ingestPltFromTxWebSdk.ts#L135) | Unresolved argument of pg#Client |
| 28 | `PG-008` | [scripts/migrate-002-m3-stream.js:19](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/scripts/migrate-002-m3-stream.js#L19) | Cannot verify pg#Pool text |
| 29 | `PG-008` | [src/http/crpExactMatchAlias.ts:77](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/http/crpExactMatchAlias.ts#L77) | A condition decides whether pg#Pool runs |
| 30 | `PG-008` | [src/plt/pltSearch.ts:227](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/plt/pltSearch.ts#L227) | Cannot verify pg#Client text |
| 31 | `PG-008` | [src/routes/crp.plt.ts:172](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/routes/crp.plt.ts#L172) | Cannot verify pg#Pool text |
| 32 | `PG-008` | [src/store/match.pg.ts:132](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/store/match.pg.ts#L132) | Cannot verify pg#Pool text |
| 33 | `PG-008` | [src/store/plt.pg.ts:130](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/store/plt.pg.ts#L130) | A condition decides whether pg#Pool runs |
| 34 | `PG-008` | [src/store/plt.pg.ts:276](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/store/plt.pg.ts#L276) | Cannot verify pg#Pool text |
| 35 | `PG-008` | [src/tools/applyCrpPltEventsMigration.ts:122](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/applyCrpPltEventsMigration.ts#L122) | Cannot verify pg#Client text |
| 36 | `PG-008` | [src/tools/debugPltCandidates.ts:147](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/debugPltCandidates.ts#L147) | Cannot verify pg#Client text |
| 37 | `PG-008` | [src/tools/debugPltCandidates.ts:152](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/debugPltCandidates.ts#L152) | Cannot verify pg#Client text |
| 38 | `PG-008` | [src/tools/ingestPltFromSummaries.ts:91](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/ingestPltFromSummaries.ts#L91) | Cannot verify pg#Client text |
| 39 | `PG-008` | [src/tools/ingestPltFromTxWebSdk.ts:131](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/ingestPltFromTxWebSdk.ts#L131) | Cannot verify pg#Client text |
| 40 | `PG-008` | [src/tools/ingestPltFromTxWebSdk.ts:135](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/ingestPltFromTxWebSdk.ts#L135) | Cannot verify pg#Client text |
| 41 | `PG-010` | [scripts/migrate-002-m3-stream.js:19](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/scripts/migrate-002-m3-stream.js#L19) | Unresolved condition argument of pg#Pool |
| 42 | `PG-010` | [src/http/crpExactMatchAlias.ts:77](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/http/crpExactMatchAlias.ts#L77) | A condition decides whether pg#Pool runs |
| 43 | `PG-010` | [src/plt/pltSearch.ts:227](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/plt/pltSearch.ts#L227) | Unresolved condition argument of pg#Client |
| 44 | `PG-010` | [src/routes/crp.plt.ts:172](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/routes/crp.plt.ts#L172) | Unresolved condition argument of pg#Pool |
| 45 | `PG-010` | [src/store/match.pg.ts:132](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/store/match.pg.ts#L132) | Unresolved condition argument of pg#Pool |
| 46 | `PG-010` | [src/store/plt.pg.ts:130](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/store/plt.pg.ts#L130) | A condition decides whether pg#Pool runs |
| 47 | `PG-010` | [src/store/plt.pg.ts:276](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/store/plt.pg.ts#L276) | Unresolved condition argument of pg#Pool |
| 48 | `PG-010` | [src/tools/applyCrpPltEventsMigration.ts:122](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/applyCrpPltEventsMigration.ts#L122) | Unresolved condition argument of pg#Client |
| 49 | `PG-010` | [src/tools/debugPltCandidates.ts:147](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/debugPltCandidates.ts#L147) | Unresolved condition argument of pg#Client |
| 50 | `PG-010` | [src/tools/debugPltCandidates.ts:152](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/debugPltCandidates.ts#L152) | Unresolved condition argument of pg#Client |
| 51 | `PG-010` | [src/tools/ingestPltFromSummaries.ts:91](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/ingestPltFromSummaries.ts#L91) | Unresolved argument of pg#Client |
| 52 | `PG-010` | [src/tools/ingestPltFromTxWebSdk.ts:131](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/ingestPltFromTxWebSdk.ts#L131) | Unresolved argument of pg#Client |
| 53 | `PG-010` | [src/tools/ingestPltFromTxWebSdk.ts:135](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/ingestPltFromTxWebSdk.ts#L135) | Unresolved argument of pg#Client |
| 54 | `PG-011` | [src/http/readyz.ts:51](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/http/readyz.ts#L51) | Cannot verify pg#Client sslnegotiation |
| 55 | `PG-011` | [src/plt/pltSearch.ts:220](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/plt/pltSearch.ts#L220) | Cannot verify pg#Client sslnegotiation |
| 56 | `PG-011` | [src/tools/applyCrpPltEventsMigration.ts:40](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/applyCrpPltEventsMigration.ts#L40) | Cannot verify pg#Client sslnegotiation |
| 57 | `PG-011` | [src/tools/debugPltCandidates.ts:99](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/debugPltCandidates.ts#L99) | Cannot verify pg#Client sslnegotiation |
| 58 | `PG-011` | [src/tools/debugPltDb.ts:21](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/debugPltDb.ts#L21) | Cannot verify pg#Client sslnegotiation |
| 59 | `PG-011` | [src/tools/debugTxByHash.ts:65](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/debugTxByHash.ts#L65) | Cannot verify pg#Client sslnegotiation |
| 60 | `PG-011` | [src/tools/debugTxSummary.ts:30](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/debugTxSummary.ts#L30) | Cannot verify pg#Client sslnegotiation |
| 61 | `PG-011` | [src/tools/ingestPltFromSummaries.ts:170](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/ingestPltFromSummaries.ts#L170) | Cannot verify pg#Client sslnegotiation |
| 62 | `PG-011` | [src/tools/ingestPltFromTxWebSdk.ts:153](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/ingestPltFromTxWebSdk.ts#L153) | Cannot verify pg#Client sslnegotiation |
| 63 | `PG-011` | [src/tools/seedPltAssets.ts:47](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/seedPltAssets.ts#L47) | Cannot verify pg#Client sslnegotiation |
| 64 | `PG-011` | [src/worker/pltWorker.ts:26](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/worker/pltWorker.ts#L26) | Cannot verify pg#Client sslnegotiation |
| 65 | `PG-019` | [scripts/migrate-002-m3-stream.js:19](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/scripts/migrate-002-m3-stream.js#L19) | Unresolved argument of pg#Pool |
| 66 | `PG-019` | [src/http/crpExactMatchAlias.ts:77](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/http/crpExactMatchAlias.ts#L77) | A condition decides whether pg#Pool runs |
| 67 | `PG-019` | [src/routes/crp.plt.ts:172](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/routes/crp.plt.ts#L172) | Unresolved argument of pg#Pool |
| 68 | `PG-019` | [src/store/match.pg.ts:132](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/store/match.pg.ts#L132) | Unresolved argument of pg#Pool |
| 69 | `PG-019` | [src/store/plt.pg.ts:130](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/store/plt.pg.ts#L130) | A condition decides whether pg#Pool runs |
| 70 | `PG-019` | [src/store/plt.pg.ts:276](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/store/plt.pg.ts#L276) | Unresolved argument of pg#Pool |
| 71 | `PG-021` | [src/tools/reportCaip2NetworkInventory.ts:83](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/reportCaip2NetworkInventory.ts#L83) | pg#Pool.query may run after the instance was ended |
| 72 | `PG-021` | [src/tools/reportCaip2NetworkInventory.ts:91](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/reportCaip2NetworkInventory.ts#L91) | pg#Pool.query may run after the instance was ended |
| 73 | `PG-022` | [src/tools/reportCaip2NetworkInventory.ts:331](https://github.com/rgraulus/xcf-concordium-facilitator/blob/530b53c88eb7715beac3cb0afb1c8c277f5535b9/src/tools/reportCaip2NetworkInventory.ts#L331) | pg#Pool.end may run after the instance was ended |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.18.0 | 0 | 444 | 73 | 75 |
| `fastify` | 5.7.4 | 0 | 2 | 0 | 0 |
| `jose` | 6.1.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **446** | **73** | **75** |

<details>
<summary>Results by rule (21 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 2 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 34 | 3 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 32 | 2 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 30 | 7 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 32 | 2 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 58 | 13 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 13 | 58 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 68 | 0 | 3 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 58 | 13 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 11 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 2 | 0 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 11 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 11 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 10 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 2 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 5 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 28 | 6 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 34 | 0 | 3 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 34 | 2 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 4 | 1 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `jose` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@concordium/node-sdk`, `@concordium/web-sdk`, `@grpc/grpc-js`, `@protobuf-ts/grpc-transport`, `@protobuf-ts/runtime`, `@protobuf-ts/runtime-rpc`, `@types/jest`, `@types/node`, `@types/node-fetch`, `@types/pg`, `ajv`, `ajv-cli`, `ajv-formats`, `cross-env`, `dotenv`, `fastify-plugin`, `jest`, `ts-jest`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/rgraulus/xcf-concordium-facilitator.git
cd xcf-concordium-facilitator
git checkout 530b53c88eb7715beac3cb0afb1c8c277f5535b9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# GenesysBrainLLD/brain_core

The scan reported 95 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [GenesysBrainLLD/brain_core](https://github.com/GenesysBrainLLD/brain_core), "GenesysBrain — memory and retrieval platform on Postgres + pgvector." |
| Commit | [`0b66593`](https://github.com/GenesysBrainLLD/brain_core/tree/0b66593033fcf98b23cdcd5b68158327ffa4a718) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 1,815 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 391 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 95 | Code Assist found that the code breaks the rule |
| Passed | 121 | The code follows the rule |
| Open | 169 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **391** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [GenesysBrainLLD__brain_core.csv](GenesysBrainLLD__brain_core.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `DRIZZLE-008`, 95 places

| | |
|---|---|
| Rule | `DRIZZLE-008` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.4 |
| Review | Not reviewed |

**Problem.** sql.raw() embeds the string verbatim, so interpolated values bypass parameter binding.

**Fix.** Use sql`...` with bound parameters or sql.placeholder() instead of interpolating values into sql.raw().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 169 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **169** | |

<details>
<summary>All 169 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-005` | [services/core/src/repositories/copiedMaterial.ts:120](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/copiedMaterial.ts#L120) | Unresolved argument of drizzle-orm#sql.join |
| 2 | `DRIZZLE-005` | [services/core/src/repositories/deletions.ts:420](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/deletions.ts#L420) | Unresolved argument of drizzle-orm#sql.join |
| 3 | `DRIZZLE-005` | [services/core/src/repositories/deletions.ts:424](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/deletions.ts#L424) | Unresolved argument of drizzle-orm#sql.join |
| 4 | `DRIZZLE-005` | [services/core/src/repositories/documentChanges.ts:29](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/documentChanges.ts#L29) | Unresolved argument of drizzle-orm#sql.join |
| 5 | `DRIZZLE-005` | [services/core/src/repositories/documentChanges.ts:261](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/documentChanges.ts#L261) | Unresolved argument of drizzle-orm#sql.join |
| 6 | `DRIZZLE-005` | [services/core/src/repositories/documentStages.ts:1292](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/documentStages.ts#L1292) | Unresolved argument of drizzle-orm#sql.join |
| 7 | `DRIZZLE-005` | [services/core/src/repositories/identityList.ts:126](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/identityList.ts#L126) | Unresolved argument of drizzle-orm#sql.join |
| 8 | `DRIZZLE-005` | [services/core/src/repositories/identityList.ts:127](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/identityList.ts#L127) | Unresolved argument of drizzle-orm#sql.join |
| 9 | `DRIZZLE-005` | [services/core/src/repositories/maskedIngest.test.ts:954](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/maskedIngest.test.ts#L954) | Unresolved argument of drizzle-orm#sql.join |
| 10 | `DRIZZLE-005` | [services/core/src/repositories/maskedIngest.ts:861](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/maskedIngest.ts#L861) | Unresolved argument of drizzle-orm#sql.join |
| 11 | `DRIZZLE-005` | [services/core/src/repositories/passageSearch.ts:147](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/passageSearch.ts#L147) | Unresolved argument of drizzle-orm#sql.join |
| 12 | `DRIZZLE-005` | [services/core/src/repositories/passageSearch.ts:161](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/passageSearch.ts#L161) | Unresolved argument of drizzle-orm#sql.join |
| 13 | `DRIZZLE-005` | [services/core/src/repositories/passageSearch.ts:452](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/passageSearch.ts#L452) | Unresolved argument of drizzle-orm#sql.join |
| 14 | `DRIZZLE-005` | [services/core/src/repositories/passageSearch.ts:573](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/passageSearch.ts#L573) | Unresolved argument of drizzle-orm#sql.join |
| 15 | `DRIZZLE-005` | [services/core/src/repositories/personErasureRecord.ts:115](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/personErasureRecord.ts#L115) | Unresolved argument of drizzle-orm#sql.join |
| 16 | `DRIZZLE-005` | [services/core/src/repositories/personErasures.ts:126](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/personErasures.ts#L126) | Unresolved argument of drizzle-orm#sql.join |
| 17 | `DRIZZLE-005` | [services/core/src/repositories/stepAsks.ts:57](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/stepAsks.ts#L57) | Unresolved argument of drizzle-orm#sql.join |
| 18 | `DRIZZLE-005` | [services/core/src/repositories/stepAsks.ts:97](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/stepAsks.ts#L97) | Unresolved argument of drizzle-orm#sql.join |
| 19 | `DRIZZLE-005` | [services/core/src/repositories/storeErasure.ts:98](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeErasure.ts#L98) | Unresolved argument of drizzle-orm#sql.join |
| 20 | `DRIZZLE-005` | [services/core/src/repositories/storeErasure.ts:1243](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeErasure.ts#L1243) | Unresolved argument of drizzle-orm#sql.join |
| 21 | `DRIZZLE-005` | [services/core/src/repositories/storeErasure.ts:2196](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeErasure.ts#L2196) | Unresolved argument of drizzle-orm#sql.join |
| 22 | `DRIZZLE-005` | [services/core/src/repositories/storeReadRule.test.ts:189](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReadRule.test.ts#L189) | Unresolved argument of drizzle-orm#sql.join |
| 23 | `DRIZZLE-005` | [services/core/src/repositories/storeReads.ts:262](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L262) | Unresolved argument of drizzle-orm#sql.join |
| 24 | `DRIZZLE-005` | [services/core/src/repositories/storeReads.ts:262](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L262) | Unresolved argument of drizzle-orm#sql.join |
| 25 | `DRIZZLE-005` | [services/core/src/repositories/storeReads.ts:284](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L284) | Unresolved argument of drizzle-orm#sql.join |
| 26 | `DRIZZLE-005` | [services/core/src/repositories/storeReads.ts:769](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L769) | Unresolved argument of drizzle-orm#sql.join |
| 27 | `DRIZZLE-005` | [services/core/src/repositories/storeReads.ts:1723](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L1723) | Unresolved argument of drizzle-orm#sql.join |
| 28 | `DRIZZLE-005` | [services/core/src/repositories/storeReads.ts:2277](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L2277) | Unresolved argument of drizzle-orm#sql.join |
| 29 | `DRIZZLE-005` | [services/core/src/repositories/storeReads.ts:2813](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L2813) | Unresolved argument of drizzle-orm#sql.join |
| 30 | `DRIZZLE-005` | [services/core/src/repositories/storeReads.ts:2814](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L2814) | Unresolved argument of drizzle-orm#sql.join |
| 31 | `DRIZZLE-005` | [services/core/src/repositories/storeReads.ts:2816](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L2816) | Unresolved argument of drizzle-orm#sql.join |
| 32 | `DRIZZLE-005` | [services/core/src/repositories/storeReads.ts:2875](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L2875) | Unresolved argument of drizzle-orm#sql.join |
| 33 | `DRIZZLE-005` | [services/core/src/repositories/writerRows.ts:221](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/writerRows.ts#L221) | Unresolved argument of drizzle-orm#sql.join |
| 34 | `DRIZZLE-005` | [tools/db/service-role.ts:2225](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/db/service-role.ts#L2225) | Unresolved argument of drizzle-orm#sql.join |
| 35 | `DRIZZLE-008` | [services/core/src/repositories/administration.ts:185](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/administration.ts#L185) | Unresolved argument of drizzle-orm#sql.raw |
| 36 | `DRIZZLE-008` | [services/core/src/repositories/authorizationServer.ts:159](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/authorizationServer.ts#L159) | Unresolved argument of drizzle-orm#sql.raw |
| 37 | `DRIZZLE-008` | [services/core/src/repositories/authorizationServer.ts:229](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/authorizationServer.ts#L229) | Unresolved argument of drizzle-orm#sql.raw |
| 38 | `DRIZZLE-008` | [services/core/src/repositories/authorizationServer.ts:230](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/authorizationServer.ts#L230) | Unresolved argument of drizzle-orm#sql.raw |
| 39 | `DRIZZLE-008` | [services/core/src/repositories/authorizationServer.ts:256](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/authorizationServer.ts#L256) | Unresolved argument of drizzle-orm#sql.raw |
| 40 | `DRIZZLE-008` | [services/core/src/repositories/authorizationServer.ts:262](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/authorizationServer.ts#L262) | Unresolved argument of drizzle-orm#sql.raw |
| 41 | `DRIZZLE-008` | [services/core/src/repositories/authorizationServer.ts:273](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/authorizationServer.ts#L273) | Unresolved argument of drizzle-orm#sql.raw |
| 42 | `DRIZZLE-008` | [services/core/src/repositories/authorizationServer.ts:343](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/authorizationServer.ts#L343) | Unresolved argument of drizzle-orm#sql.raw |
| 43 | `DRIZZLE-008` | [services/core/src/repositories/documentChanges.ts:281](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/documentChanges.ts#L281) | Unresolved argument of drizzle-orm#sql.raw |
| 44 | `DRIZZLE-008` | [services/core/src/repositories/documentStages.ts:938](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/documentStages.ts#L938) | Unresolved argument of drizzle-orm#sql.raw |
| 45 | `DRIZZLE-008` | [services/core/src/repositories/logoutEpoch.ts:34](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/logoutEpoch.ts#L34) | Unresolved argument of drizzle-orm#sql.raw |
| 46 | `DRIZZLE-008` | [services/core/src/repositories/maskedIngest.test.ts:955](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/maskedIngest.test.ts#L955) | Unresolved argument of drizzle-orm#sql.raw |
| 47 | `DRIZZLE-008` | [services/core/src/repositories/maskedIngest.ts:159](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/maskedIngest.ts#L159) | Unresolved argument of drizzle-orm#sql.raw |
| 48 | `DRIZZLE-008` | [services/core/src/repositories/maskedIngest.ts:456](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/maskedIngest.ts#L456) | Unresolved argument of drizzle-orm#sql.raw |
| 49 | `DRIZZLE-008` | [services/core/src/repositories/maskedIngest.ts:483](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/maskedIngest.ts#L483) | Unresolved argument of drizzle-orm#sql.raw |
| 50 | `DRIZZLE-008` | [services/core/src/repositories/maskedIngest.ts:713](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/maskedIngest.ts#L713) | Unresolved argument of drizzle-orm#sql.raw |
| 51 | `DRIZZLE-008` | [services/core/src/repositories/maskedIngest.ts:861](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/maskedIngest.ts#L861) | Unresolved argument of drizzle-orm#sql.raw |
| 52 | `DRIZZLE-008` | [services/core/src/repositories/maskedIngest.ts:934](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/maskedIngest.ts#L934) | Unresolved argument of drizzle-orm#sql.raw |
| 53 | `DRIZZLE-008` | [services/core/src/repositories/maskedIngest.ts:935](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/maskedIngest.ts#L935) | Unresolved argument of drizzle-orm#sql.raw |
| 54 | `DRIZZLE-008` | [services/core/src/repositories/maskedIngest.ts:935](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/maskedIngest.ts#L935) | Unresolved argument of drizzle-orm#sql.raw |
| 55 | `DRIZZLE-008` | [services/core/src/repositories/passageSearch.test.ts:291](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/passageSearch.test.ts#L291) | Unresolved argument of drizzle-orm#sql.raw |
| 56 | `DRIZZLE-008` | [services/core/src/repositories/passageSearch.test.ts:481](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/passageSearch.test.ts#L481) | Unresolved argument of drizzle-orm#sql.raw |
| 57 | `DRIZZLE-008` | [services/core/src/repositories/passageSearch.ts:89](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/passageSearch.ts#L89) | Unresolved argument of drizzle-orm#sql.raw |
| 58 | `DRIZZLE-008` | [services/core/src/repositories/passageSearch.ts:124](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/passageSearch.ts#L124) | Unresolved argument of drizzle-orm#sql.raw |
| 59 | `DRIZZLE-008` | [services/core/src/repositories/passageSearch.ts:143](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/passageSearch.ts#L143) | Unresolved argument of drizzle-orm#sql.raw |
| 60 | `DRIZZLE-008` | [services/core/src/repositories/people.ts:74](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/people.ts#L74) | Unresolved argument of drizzle-orm#sql.raw |
| 61 | `DRIZZLE-008` | [services/core/src/repositories/personRequests.ts:93](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/personRequests.ts#L93) | Unresolved argument of drizzle-orm#sql.raw |
| 62 | `DRIZZLE-008` | [services/core/src/repositories/personRequests.ts:93](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/personRequests.ts#L93) | Unresolved argument of drizzle-orm#sql.raw |
| 63 | `DRIZZLE-008` | [services/core/src/repositories/projects.ts:113](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/projects.ts#L113) | Unresolved argument of drizzle-orm#sql.raw |
| 64 | `DRIZZLE-008` | [services/core/src/repositories/projects.ts:113](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/projects.ts#L113) | Unresolved argument of drizzle-orm#sql.raw |
| 65 | `DRIZZLE-008` | [services/core/src/repositories/projects.ts:113](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/projects.ts#L113) | Unresolved argument of drizzle-orm#sql.raw |
| 66 | `DRIZZLE-008` | [services/core/src/repositories/projects.ts:113](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/projects.ts#L113) | Unresolved argument of drizzle-orm#sql.raw |
| 67 | `DRIZZLE-008` | [services/core/src/repositories/sealedIngestFacts.ts:212](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/sealedIngestFacts.ts#L212) | Unresolved argument of drizzle-orm#sql.raw |
| 68 | `DRIZZLE-008` | [services/core/src/repositories/sealedIngestFacts.ts:213](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/sealedIngestFacts.ts#L213) | Unresolved argument of drizzle-orm#sql.raw |
| 69 | `DRIZZLE-008` | [services/core/src/repositories/sealedIngestFacts.ts:213](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/sealedIngestFacts.ts#L213) | Unresolved argument of drizzle-orm#sql.raw |
| 70 | `DRIZZLE-008` | [services/core/src/repositories/sealedIngestFacts.ts:249](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/sealedIngestFacts.ts#L249) | Unresolved argument of drizzle-orm#sql.raw |
| 71 | `DRIZZLE-008` | [services/core/src/repositories/sealedIngestFacts.ts:257](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/sealedIngestFacts.ts#L257) | Unresolved argument of drizzle-orm#sql.raw |
| 72 | `DRIZZLE-008` | [services/core/src/repositories/sealedIngestFacts.ts:257](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/sealedIngestFacts.ts#L257) | Unresolved argument of drizzle-orm#sql.raw |
| 73 | `DRIZZLE-008` | [services/core/src/repositories/storeErasure.ts:385](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeErasure.ts#L385) | Unresolved argument of drizzle-orm#sql.raw |
| 74 | `DRIZZLE-008` | [services/core/src/repositories/storeErasure.ts:578](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeErasure.ts#L578) | Unresolved argument of drizzle-orm#sql.raw |
| 75 | `DRIZZLE-008` | [services/core/src/repositories/storeErasure.ts:2197](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeErasure.ts#L2197) | Unresolved argument of drizzle-orm#sql.raw |
| 76 | `DRIZZLE-008` | [services/core/src/repositories/storeReads.ts:261](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L261) | Unresolved argument of drizzle-orm#sql.raw |
| 77 | `DRIZZLE-008` | [services/core/src/repositories/storeReads.ts:262](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L262) | Unresolved argument of drizzle-orm#sql.raw |
| 78 | `DRIZZLE-008` | [services/core/src/repositories/storeReads.ts:904](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L904) | Unresolved argument of drizzle-orm#sql.raw |
| 79 | `DRIZZLE-008` | [services/core/src/repositories/storeReads.ts:1252](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L1252) | Unresolved argument of drizzle-orm#sql.raw |
| 80 | `DRIZZLE-008` | [services/core/src/repositories/storeReads.ts:1253](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L1253) | Unresolved argument of drizzle-orm#sql.raw |
| 81 | `DRIZZLE-008` | [services/core/src/repositories/storeReads.ts:1565](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L1565) | Unresolved argument of drizzle-orm#sql.raw |
| 82 | `DRIZZLE-008` | [services/core/src/repositories/storeReads.ts:1731](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L1731) | Unresolved argument of drizzle-orm#sql.raw |
| 83 | `DRIZZLE-008` | [services/core/src/repositories/storeReads.ts:1737](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L1737) | Unresolved argument of drizzle-orm#sql.raw |
| 84 | `DRIZZLE-008` | [services/core/src/repositories/storeReads.ts:1741](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L1741) | Unresolved argument of drizzle-orm#sql.raw |
| 85 | `DRIZZLE-008` | [services/core/src/repositories/storeReads.ts:1752](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L1752) | Unresolved argument of drizzle-orm#sql.raw |
| 86 | `DRIZZLE-008` | [services/core/src/repositories/storeReads.ts:1759](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L1759) | Unresolved argument of drizzle-orm#sql.raw |
| 87 | `DRIZZLE-008` | [services/core/src/repositories/storeReads.ts:1837](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L1837) | Unresolved argument of drizzle-orm#sql.raw |
| 88 | `DRIZZLE-008` | [services/core/src/repositories/storeReads.ts:1837](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L1837) | Unresolved argument of drizzle-orm#sql.raw |
| 89 | `DRIZZLE-008` | [services/core/src/repositories/storeReads.ts:1845](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L1845) | Unresolved argument of drizzle-orm#sql.raw |
| 90 | `DRIZZLE-008` | [services/core/src/repositories/storeReads.ts:2452](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L2452) | Unresolved argument of drizzle-orm#sql.raw |
| 91 | `DRIZZLE-008` | [services/core/src/repositories/storeReads.ts:2852](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L2852) | Unresolved argument of drizzle-orm#sql.raw |
| 92 | `DRIZZLE-008` | [services/core/src/repositories/storeReads.ts:2853](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L2853) | Unresolved argument of drizzle-orm#sql.raw |
| 93 | `DRIZZLE-008` | [services/core/src/repositories/storeReads.ts:2854](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L2854) | Unresolved argument of drizzle-orm#sql.raw |
| 94 | `DRIZZLE-008` | [services/core/src/repositories/storeReads.ts:2940](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/storeReads.ts#L2940) | Unresolved argument of drizzle-orm#sql.raw |
| 95 | `DRIZZLE-008` | [services/core/src/repositories/transactionLevel.test.ts:66](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/transactionLevel.test.ts#L66) | Unresolved argument of drizzle-orm#sql.raw |
| 96 | `DRIZZLE-008` | [services/core/src/repositories/transactionLevel.test.ts:183](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/repositories/transactionLevel.test.ts#L183) | Unresolved argument of drizzle-orm#sql.raw |
| 97 | `DRIZZLE-008` | [services/core/src/schema/clear-vocabulary.ts:63](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/clear-vocabulary.ts#L63) | Unresolved argument of drizzle-orm#sql.raw |
| 98 | `DRIZZLE-008` | [services/core/src/schema/clear-vocabulary.ts:64](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/clear-vocabulary.ts#L64) | Unresolved argument of drizzle-orm#sql.raw |
| 99 | `DRIZZLE-008` | [services/core/src/schema/clear-vocabulary.ts:65](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/clear-vocabulary.ts#L65) | Unresolved argument of drizzle-orm#sql.raw |
| 100 | `DRIZZLE-008` | [services/core/src/schema/columns.ts:283](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/columns.ts#L283) | Unresolved argument of drizzle-orm#sql.raw |
| 101 | `DRIZZLE-008` | [services/core/src/schema/conversations.ts:41](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/conversations.ts#L41) | Unresolved argument of drizzle-orm#sql.raw |
| 102 | `DRIZZLE-008` | [services/core/src/schema/conversations.ts:118](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/conversations.ts#L118) | Unresolved argument of drizzle-orm#sql.raw |
| 103 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:84](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L84) | Unresolved argument of drizzle-orm#sql.raw |
| 104 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:262](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L262) | Unresolved argument of drizzle-orm#sql.raw |
| 105 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:262](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L262) | Unresolved argument of drizzle-orm#sql.raw |
| 106 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:317](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L317) | Unresolved argument of drizzle-orm#sql.raw |
| 107 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:469](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L469) | Unresolved argument of drizzle-orm#sql.raw |
| 108 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:470](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L470) | Unresolved argument of drizzle-orm#sql.raw |
| 109 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:503](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L503) | Unresolved argument of drizzle-orm#sql.raw |
| 110 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:781](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L781) | Unresolved argument of drizzle-orm#sql.raw |
| 111 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:781](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L781) | Unresolved argument of drizzle-orm#sql.raw |
| 112 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:781](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L781) | Unresolved argument of drizzle-orm#sql.raw |
| 113 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:781](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L781) | Unresolved argument of drizzle-orm#sql.raw |
| 114 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:808](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L808) | Unresolved argument of drizzle-orm#sql.raw |
| 115 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:808](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L808) | Unresolved argument of drizzle-orm#sql.raw |
| 116 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:808](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L808) | Unresolved argument of drizzle-orm#sql.raw |
| 117 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:847](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L847) | Unresolved argument of drizzle-orm#sql.raw |
| 118 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:906](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L906) | Unresolved argument of drizzle-orm#sql.raw |
| 119 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:914](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L914) | Unresolved argument of drizzle-orm#sql.raw |
| 120 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:964](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L964) | Unresolved argument of drizzle-orm#sql.raw |
| 121 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:964](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L964) | Unresolved argument of drizzle-orm#sql.raw |
| 122 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:964](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L964) | Unresolved argument of drizzle-orm#sql.raw |
| 123 | `DRIZZLE-008` | [services/core/src/schema/core-hierarchy.ts:964](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/core-hierarchy.ts#L964) | Unresolved argument of drizzle-orm#sql.raw |
| 124 | `DRIZZLE-008` | [services/core/src/schema/deletion-audits.ts:29](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/deletion-audits.ts#L29) | Unresolved argument of drizzle-orm#sql.raw |
| 125 | `DRIZZLE-008` | [services/core/src/schema/identity-access.ts:165](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/identity-access.ts#L165) | Unresolved argument of drizzle-orm#sql.raw |
| 126 | `DRIZZLE-008` | [services/core/src/schema/identity-access.ts:166](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/identity-access.ts#L166) | Unresolved argument of drizzle-orm#sql.raw |
| 127 | `DRIZZLE-008` | [services/core/src/schema/identity-access.ts:167](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/identity-access.ts#L167) | Unresolved argument of drizzle-orm#sql.raw |
| 128 | `DRIZZLE-008` | [services/core/src/schema/identity-access.ts:630](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/identity-access.ts#L630) | Unresolved argument of drizzle-orm#sql.raw |
| 129 | `DRIZZLE-008` | [services/core/src/schema/identity-access.ts:714](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/identity-access.ts#L714) | Unresolved argument of drizzle-orm#sql.raw |
| 130 | `DRIZZLE-008` | [services/core/src/schema/ingest-queue.ts:128](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/ingest-queue.ts#L128) | Unresolved argument of drizzle-orm#sql.raw |
| 131 | `DRIZZLE-008` | [services/core/src/schema/listColumns.test.ts:76](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/listColumns.test.ts#L76) | Unresolved argument of drizzle-orm#sql.raw |
| 132 | `DRIZZLE-008` | [services/core/src/schema/masking-registry.ts:77](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/masking-registry.ts#L77) | Unresolved argument of drizzle-orm#sql.raw |
| 133 | `DRIZZLE-008` | [services/core/src/schema/release-audits.ts:50](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/release-audits.ts#L50) | Unresolved argument of drizzle-orm#sql.raw |
| 134 | `DRIZZLE-008` | [services/core/src/schema/release-audits.ts:52](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/services/core/src/schema/release-audits.ts#L52) | Unresolved argument of drizzle-orm#sql.raw |
| 135 | `DRIZZLE-008` | [tools/db/oracle-cases.ts:45](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/db/oracle-cases.ts#L45) | Unresolved argument of drizzle-orm#sql.raw |
| 136 | `DRIZZLE-008` | [tools/db/oracle-cases.ts:45](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/db/oracle-cases.ts#L45) | Unresolved argument of drizzle-orm#sql.raw |
| 137 | `DRIZZLE-008` | [tools/db/oracle-cases.ts:46](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/db/oracle-cases.ts#L46) | Unresolved argument of drizzle-orm#sql.raw |
| 138 | `DRIZZLE-008` | [tools/db/oracle-cases.ts:46](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/db/oracle-cases.ts#L46) | Unresolved argument of drizzle-orm#sql.raw |
| 139 | `DRIZZLE-008` | [tools/db/oracle-cases.ts:47](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/db/oracle-cases.ts#L47) | Unresolved argument of drizzle-orm#sql.raw |
| 140 | `DRIZZLE-008` | [tools/db/oracle-cases.ts:47](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/db/oracle-cases.ts#L47) | Unresolved argument of drizzle-orm#sql.raw |
| 141 | `DRIZZLE-008` | [tools/db/oracle.test.ts:70](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/db/oracle.test.ts#L70) | Unresolved argument of drizzle-orm#sql.raw |
| 142 | `DRIZZLE-008` | [tools/db/oracle.test.ts:89](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/db/oracle.test.ts#L89) | Unresolved argument of drizzle-orm#sql.raw |
| 143 | `DRIZZLE-008` | [tools/db/oracle.test.ts:97](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/db/oracle.test.ts#L97) | Unresolved argument of drizzle-orm#sql.raw |
| 144 | `DRIZZLE-008` | [tools/ddl/check.test.ts:259](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/ddl/check.test.ts#L259) | Unresolved argument of drizzle-orm#sql.raw |
| 145 | `DRIZZLE-008` | [tools/ddl/render.test.ts:304](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/ddl/render.test.ts#L304) | Unresolved argument of drizzle-orm#sql.raw |
| 146 | `DRIZZLE-008` | [tools/ddl/render.test.ts:431](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/ddl/render.test.ts#L431) | Unresolved argument of drizzle-orm#sql.raw |
| 147 | `DRIZZLE-008` | [tools/ddl/render.test.ts:434](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/ddl/render.test.ts#L434) | Unresolved argument of drizzle-orm#sql.raw |
| 148 | `DRIZZLE-008` | [tools/ddl/render.test.ts:441](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/ddl/render.test.ts#L441) | Unresolved argument of drizzle-orm#sql.raw |
| 149 | `DRIZZLE-008` | [tools/ddl/render.test.ts:450](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/ddl/render.test.ts#L450) | Unresolved argument of drizzle-orm#sql.raw |
| 150 | `DRIZZLE-008` | [tools/ddl/render.test.ts:452](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/ddl/render.test.ts#L452) | Unresolved argument of drizzle-orm#sql.raw |
| 151 | `DRIZZLE-008` | [tools/ddl/render.test.ts:463](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/ddl/render.test.ts#L463) | Unresolved argument of drizzle-orm#sql.raw |
| 152 | `DRIZZLE-008` | [tools/ddl/render.test.ts:479](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/ddl/render.test.ts#L479) | Unresolved argument of drizzle-orm#sql.raw |
| 153 | `DRIZZLE-008` | [tools/ddl/render.test.ts:564](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/ddl/render.test.ts#L564) | Unresolved argument of drizzle-orm#sql.raw |
| 154 | `DRIZZLE-008` | [tools/ddl/render.test.ts:567](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/ddl/render.test.ts#L567) | Unresolved argument of drizzle-orm#sql.raw |
| 155 | `JOSE-002` | [packages/auth-server/src/jwks.ts:101](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/packages/auth-server/src/jwks.ts#L101) | Unresolved argument of jose#importJWK |
| 156 | `JOSE-002` | [tools/client/joseInterop.test.ts:60](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/client/joseInterop.test.ts#L60) | Unresolved argument of jose#importJWK |
| 157 | `JOSE-002` | [tools/client/joseInterop.test.ts:121](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/client/joseInterop.test.ts#L121) | Unresolved argument of jose#importJWK |
| 158 | `JOSE-004` | [tools/client/joseInterop.test.ts:112](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/client/joseInterop.test.ts#L112) | Unresolved argument of jose#CompactEncrypt |
| 159 | `JOSE-004` | [tools/client/joseInterop.test.ts:132](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/client/joseInterop.test.ts#L132) | Unresolved argument of jose#CompactEncrypt |
| 160 | `JOSE-004` | [tools/custody/backupInterop.test.ts:55](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/custody/backupInterop.test.ts#L55) | Unresolved argument of jose#CompactEncrypt |
| 161 | `JOSE-004` | [tools/custody/backupInterop.test.ts:71](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/custody/backupInterop.test.ts#L71) | Unresolved argument of jose#CompactEncrypt |
| 162 | `JOSE-004` | [tools/custody/backupInterop.test.ts:82](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/custody/backupInterop.test.ts#L82) | Unresolved argument of jose#CompactEncrypt |
| 163 | `JOSE-004` | [tools/custody/backupInterop.test.ts:84](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/custody/backupInterop.test.ts#L84) | Unresolved argument of jose#CompactEncrypt |
| 164 | `JOSE-004` | [tools/custody/backupInterop.test.ts:86](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/custody/backupInterop.test.ts#L86) | Unresolved argument of jose#CompactEncrypt |
| 165 | `JOSE-004` | [tools/custody/backupInterop.test.ts:91](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/custody/backupInterop.test.ts#L91) | Unresolved argument of jose#CompactEncrypt |
| 166 | `JOSE-004` | [tools/custody/backupInterop.test.ts:93](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/custody/backupInterop.test.ts#L93) | Unresolved argument of jose#CompactEncrypt |
| 167 | `JOSE-004` | [tools/custody/envelopeInterop.test.ts:28](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/custody/envelopeInterop.test.ts#L28) | Unresolved argument of jose#CompactEncrypt |
| 168 | `JOSE-004` | [tools/custody/envelopeInterop.test.ts:55](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/tools/custody/envelopeInterop.test.ts#L55) | Unresolved argument of jose#CompactEncrypt |
| 169 | `JOSE-010` | [packages/auth-server/src/jwks.ts:101](https://github.com/GenesysBrainLLD/brain_core/blob/0b66593033fcf98b23cdcd5b68158327ffa4a718/packages/auth-server/src/jwks.ts#L101) | Cannot verify jose#importJWK alg |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 0.45.4 | 95 | 94 | 154 | 0 |
| `jose` | 6.2.12 | 0 | 27 | 15 | 6 |
| `zod` | 4.6.7 | 0 | 0 | 0 | 0 |
| **Total** | | **95** | **121** | **169** | **6** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 1 | 34 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 95 | 84 | 120 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-015`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 7 | 0 | 0 |
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 4 | 3 | 0 |
| [`JOSE-004`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwe/flattened/encrypt.ts#L41-L44) | 0 | 0 | 11 | 0 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 1 | 6 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 23 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 6 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/node`, `dependency-cruiser`, `oidc-client-ts`, `postgres`, `ts-morph`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/GenesysBrainLLD/brain_core.git
cd brain_core
git checkout 0b66593033fcf98b23cdcd5b68158327ffa4a718
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

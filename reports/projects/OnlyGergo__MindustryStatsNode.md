# OnlyGergo/MindustryStatsNode

The scan reported no problems. 103 of the 733 checks stayed open.

| | |
|---|---|
| Project | [OnlyGergo/MindustryStatsNode](https://github.com/OnlyGergo/MindustryStatsNode) |
| Commit | [`a8b12db`](https://github.com/OnlyGergo/MindustryStatsNode/tree/a8b12db06e24dce37a908f48c2770589590194a6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-24 |
| Source files | 260 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 733 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 529 | The code follows the rule |
| Open | 103 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 101 | The rule does not concern this place or the installed version |
| **Total** | **733** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [OnlyGergo__MindustryStatsNode.csv](OnlyGergo__MindustryStatsNode.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 79 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 24 | It is added in a way that the source does not show completely. |
| **Total** | **103** | |

<details>
<summary>All 103 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ELYSIA-003` | [backend/src/api/routes/auth.ts:73](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/api/routes/auth.ts#L73) | Unresolved argument of elysia/utils#signCookie |
| 2 | `SEQUELIZE-002` | [backend/src/repositories/GlobalStatsRepository.ts:345](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/GlobalStatsRepository.ts#L345) | Unresolved argument of sequelize#Sequelize |
| 3 | `SEQUELIZE-002` | [backend/src/repositories/GlobalStatsRepository.ts:424](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/GlobalStatsRepository.ts#L424) | Unresolved argument of sequelize#Sequelize |
| 4 | `SEQUELIZE-002` | [backend/src/repositories/ServerListRepository.ts:16](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/ServerListRepository.ts#L16) | Unresolved argument of sequelize#Sequelize |
| 5 | `SEQUELIZE-002` | [backend/src/repositories/StatsRepository.ts:259](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/StatsRepository.ts#L259) | Unresolved argument of sequelize#Sequelize |
| 6 | `SEQUELIZE-002` | [backend/src/repositories/StatsRepository.ts:277](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/StatsRepository.ts#L277) | Unresolved argument of sequelize#Sequelize |
| 7 | `SEQUELIZE-002` | [backend/src/repositories/StatsRepository.ts:300](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/StatsRepository.ts#L300) | Unresolved argument of sequelize#Sequelize |
| 8 | `SEQUELIZE-002` | [backend/src/repositories/StatsRepository.ts:383](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/StatsRepository.ts#L383) | Unresolved argument of sequelize#Sequelize |
| 9 | `SEQUELIZE-002` | [backend/src/repositories/StatsRepository.ts:416](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/StatsRepository.ts#L416) | A condition decides whether sequelize#Sequelize runs |
| 10 | `SEQUELIZE-002` | [backend/src/repositories/adminHubRepository.ts:88](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/adminHubRepository.ts#L88) | Unresolved argument of sequelize#Sequelize |
| 11 | `SEQUELIZE-002` | [backend/src/repositories/adminHubRepository.ts:103](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/adminHubRepository.ts#L103) | Unresolved argument of sequelize#Sequelize |
| 12 | `SEQUELIZE-002` | [backend/src/repositories/adminHubRepository.ts:112](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/adminHubRepository.ts#L112) | Unresolved argument of sequelize#Sequelize |
| 13 | `SEQUELIZE-002` | [backend/src/repositories/adminMergeRepository.ts:109](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/adminMergeRepository.ts#L109) | Unresolved argument of sequelize#Sequelize |
| 14 | `SEQUELIZE-002` | [backend/src/repositories/adminMergeRepository.ts:184](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/adminMergeRepository.ts#L184) | Unresolved argument of sequelize#Sequelize |
| 15 | `SEQUELIZE-002` | [backend/src/repositories/customisationReadRepository.ts:85](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/customisationReadRepository.ts#L85) | Unresolved argument of sequelize#Sequelize |
| 16 | `SEQUELIZE-002` | [backend/src/repositories/customisationReadRepository.ts:108](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/customisationReadRepository.ts#L108) | Unresolved argument of sequelize#Sequelize |
| 17 | `SEQUELIZE-002` | [backend/src/repositories/reviewReadRepository.ts:104](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/reviewReadRepository.ts#L104) | Unresolved argument of sequelize#Sequelize |
| 18 | `SEQUELIZE-002` | [backend/src/repositories/reviewReadRepository.ts:136](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/reviewReadRepository.ts#L136) | A condition decides whether sequelize#Sequelize runs |
| 19 | `SEQUELIZE-002` | [backend/src/repositories/serverRepository.ts:68](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/serverRepository.ts#L68) | Unresolved argument of sequelize#Sequelize |
| 20 | `SEQUELIZE-002` | [backend/src/repositories/user/customisationRepository.ts:148](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/customisationRepository.ts#L148) | A condition decides whether sequelize#Sequelize runs |
| 21 | `SEQUELIZE-002` | [backend/src/repositories/user/customisationRepository.ts:160](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/customisationRepository.ts#L160) | A condition decides whether sequelize#Sequelize runs |
| 22 | `SEQUELIZE-002` | [backend/src/repositories/user/customisationRepository.ts:164](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/customisationRepository.ts#L164) | A condition decides whether sequelize#Sequelize runs |
| 23 | `SEQUELIZE-002` | [backend/src/repositories/user/customisationRepository.ts:176](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/customisationRepository.ts#L176) | A condition decides whether sequelize#Sequelize runs |
| 24 | `SEQUELIZE-002` | [backend/src/repositories/user/moderationRepository.ts:118](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/moderationRepository.ts#L118) | Unresolved argument of sequelize#Sequelize |
| 25 | `SEQUELIZE-002` | [backend/src/repositories/user/moderationRepository.ts:224](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/moderationRepository.ts#L224) | Unresolved argument of sequelize#Sequelize |
| 26 | `SEQUELIZE-002` | [backend/src/repositories/user/moderationRepository.ts:265](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/moderationRepository.ts#L265) | Unresolved argument of sequelize#Sequelize |
| 27 | `SEQUELIZE-002` | [backend/src/repositories/user/ownerRepository.ts:24](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/ownerRepository.ts#L24) | Unresolved argument of sequelize#Sequelize |
| 28 | `SEQUELIZE-002` | [backend/src/repositories/user/ownerRepository.ts:44](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/ownerRepository.ts#L44) | Unresolved argument of sequelize#Sequelize |
| 29 | `SEQUELIZE-002` | [backend/src/repositories/user/reviewRepository.ts:107](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/reviewRepository.ts#L107) | A condition decides whether sequelize#Sequelize runs |
| 30 | `SEQUELIZE-002` | [backend/src/repositories/user/reviewRepository.ts:130](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/reviewRepository.ts#L130) | A condition decides whether sequelize#Sequelize runs |
| 31 | `SEQUELIZE-002` | [backend/src/repositories/user/reviewRepository.ts:140](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/reviewRepository.ts#L140) | Unresolved argument of sequelize#Sequelize |
| 32 | `SEQUELIZE-002` | [backend/src/repositories/user/reviewRepository.ts:162](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/reviewRepository.ts#L162) | Unresolved argument of sequelize#Sequelize |
| 33 | `SEQUELIZE-002` | [backend/src/repositories/wrappedRepository.ts:50](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/wrappedRepository.ts#L50) | Unresolved argument of sequelize#Sequelize |
| 34 | `SEQUELIZE-002` | [backend/src/repositories/wrappedRepository.ts:65](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/wrappedRepository.ts#L65) | Unresolved argument of sequelize#Sequelize |
| 35 | `SEQUELIZE-005` | [backend/src/config/database.ts:24](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/config/database.ts#L24) | Cannot verify sequelize#Sequelize operatorsAliases |
| 36 | `SEQUELIZE-005` | [backend/src/config/userDatabase.ts:36](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/config/userDatabase.ts#L36) | Cannot verify sequelize#Sequelize operatorsAliases |
| 37 | `SEQUELIZE-007` | [backend/src/repositories/GlobalStatsRepository.ts:345](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/GlobalStatsRepository.ts#L345) | Cannot verify sequelize#Sequelize bind |
| 38 | `SEQUELIZE-007` | [backend/src/repositories/GlobalStatsRepository.ts:424](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/GlobalStatsRepository.ts#L424) | Cannot verify sequelize#Sequelize bind |
| 39 | `SEQUELIZE-007` | [backend/src/repositories/StatsRepository.ts:259](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/StatsRepository.ts#L259) | Cannot verify sequelize#Sequelize bind |
| 40 | `SEQUELIZE-007` | [backend/src/repositories/StatsRepository.ts:277](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/StatsRepository.ts#L277) | Cannot verify sequelize#Sequelize bind |
| 41 | `SEQUELIZE-007` | [backend/src/repositories/StatsRepository.ts:300](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/StatsRepository.ts#L300) | Cannot verify sequelize#Sequelize bind |
| 42 | `SEQUELIZE-007` | [backend/src/repositories/StatsRepository.ts:416](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/StatsRepository.ts#L416) | A condition decides whether sequelize#Sequelize runs |
| 43 | `SEQUELIZE-007` | [backend/src/repositories/leaderboardRepository.ts:112](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/leaderboardRepository.ts#L112) | Cannot verify sequelize#Sequelize bind |
| 44 | `SEQUELIZE-007` | [backend/src/repositories/leaderboardRepository.ts:383](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/leaderboardRepository.ts#L383) | Cannot verify sequelize#Sequelize bind |
| 45 | `SEQUELIZE-007` | [backend/src/repositories/reviewReadRepository.ts:136](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/reviewReadRepository.ts#L136) | A condition decides whether sequelize#Sequelize runs |
| 46 | `SEQUELIZE-007` | [backend/src/repositories/user/customisationRepository.ts:148](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/customisationRepository.ts#L148) | A condition decides whether sequelize#Sequelize runs |
| 47 | `SEQUELIZE-007` | [backend/src/repositories/user/customisationRepository.ts:160](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/customisationRepository.ts#L160) | A condition decides whether sequelize#Sequelize runs |
| 48 | `SEQUELIZE-007` | [backend/src/repositories/user/customisationRepository.ts:164](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/customisationRepository.ts#L164) | A condition decides whether sequelize#Sequelize runs |
| 49 | `SEQUELIZE-007` | [backend/src/repositories/user/customisationRepository.ts:176](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/customisationRepository.ts#L176) | A condition decides whether sequelize#Sequelize runs |
| 50 | `SEQUELIZE-007` | [backend/src/repositories/user/moderationRepository.ts:118](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/moderationRepository.ts#L118) | Cannot verify sequelize#Sequelize bind |
| 51 | `SEQUELIZE-007` | [backend/src/repositories/user/moderationRepository.ts:224](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/moderationRepository.ts#L224) | Cannot verify sequelize#Sequelize bind |
| 52 | `SEQUELIZE-007` | [backend/src/repositories/user/ownerRepository.ts:24](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/ownerRepository.ts#L24) | Cannot verify sequelize#Sequelize bind |
| 53 | `SEQUELIZE-007` | [backend/src/repositories/user/reviewRepository.ts:107](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/reviewRepository.ts#L107) | A condition decides whether sequelize#Sequelize runs |
| 54 | `SEQUELIZE-007` | [backend/src/repositories/user/reviewRepository.ts:130](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/reviewRepository.ts#L130) | A condition decides whether sequelize#Sequelize runs |
| 55 | `SEQUELIZE-008` | [backend/src/repositories/GlobalStatsRepository.ts:345](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/GlobalStatsRepository.ts#L345) | Cannot verify sequelize#Sequelize replacements |
| 56 | `SEQUELIZE-008` | [backend/src/repositories/GlobalStatsRepository.ts:424](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/GlobalStatsRepository.ts#L424) | Cannot verify sequelize#Sequelize replacements |
| 57 | `SEQUELIZE-008` | [backend/src/repositories/ServerListRepository.ts:16](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/ServerListRepository.ts#L16) | Cannot verify sequelize#Sequelize replacements |
| 58 | `SEQUELIZE-008` | [backend/src/repositories/StatsRepository.ts:259](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/StatsRepository.ts#L259) | Cannot verify sequelize#Sequelize replacements |
| 59 | `SEQUELIZE-008` | [backend/src/repositories/StatsRepository.ts:277](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/StatsRepository.ts#L277) | Cannot verify sequelize#Sequelize replacements |
| 60 | `SEQUELIZE-008` | [backend/src/repositories/StatsRepository.ts:300](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/StatsRepository.ts#L300) | Cannot verify sequelize#Sequelize replacements |
| 61 | `SEQUELIZE-008` | [backend/src/repositories/StatsRepository.ts:383](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/StatsRepository.ts#L383) | Cannot verify sequelize#Sequelize replacements |
| 62 | `SEQUELIZE-008` | [backend/src/repositories/StatsRepository.ts:416](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/StatsRepository.ts#L416) | A condition decides whether sequelize#Sequelize runs |
| 63 | `SEQUELIZE-008` | [backend/src/repositories/adminHubRepository.ts:88](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/adminHubRepository.ts#L88) | Cannot verify sequelize#Sequelize replacements |
| 64 | `SEQUELIZE-008` | [backend/src/repositories/adminHubRepository.ts:103](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/adminHubRepository.ts#L103) | Cannot verify sequelize#Sequelize replacements |
| 65 | `SEQUELIZE-008` | [backend/src/repositories/adminHubRepository.ts:112](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/adminHubRepository.ts#L112) | Cannot verify sequelize#Sequelize replacements |
| 66 | `SEQUELIZE-008` | [backend/src/repositories/adminMergeRepository.ts:109](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/adminMergeRepository.ts#L109) | Cannot verify sequelize#Sequelize replacements |
| 67 | `SEQUELIZE-008` | [backend/src/repositories/adminMergeRepository.ts:184](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/adminMergeRepository.ts#L184) | Cannot verify sequelize#Sequelize replacements |
| 68 | `SEQUELIZE-008` | [backend/src/repositories/customisationReadRepository.ts:85](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/customisationReadRepository.ts#L85) | Cannot verify sequelize#Sequelize replacements |
| 69 | `SEQUELIZE-008` | [backend/src/repositories/customisationReadRepository.ts:108](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/customisationReadRepository.ts#L108) | Cannot verify sequelize#Sequelize replacements |
| 70 | `SEQUELIZE-008` | [backend/src/repositories/customisationReadRepository.ts:120](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/customisationReadRepository.ts#L120) | Cannot verify sequelize#Sequelize replacements |
| 71 | `SEQUELIZE-008` | [backend/src/repositories/leaderboardRepository.ts:112](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/leaderboardRepository.ts#L112) | Cannot verify sequelize#Sequelize replacements |
| 72 | `SEQUELIZE-008` | [backend/src/repositories/leaderboardRepository.ts:301](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/leaderboardRepository.ts#L301) | Cannot verify sequelize#Sequelize replacements |
| 73 | `SEQUELIZE-008` | [backend/src/repositories/leaderboardRepository.ts:334](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/leaderboardRepository.ts#L334) | Cannot verify sequelize#Sequelize replacements |
| 74 | `SEQUELIZE-008` | [backend/src/repositories/leaderboardRepository.ts:510](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/leaderboardRepository.ts#L510) | Cannot verify sequelize#Sequelize replacements |
| 75 | `SEQUELIZE-008` | [backend/src/repositories/networkAnalyticsRepository.ts:132](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/networkAnalyticsRepository.ts#L132) | Cannot verify sequelize#Sequelize replacements |
| 76 | `SEQUELIZE-008` | [backend/src/repositories/reviewReadRepository.ts:38](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/reviewReadRepository.ts#L38) | Cannot verify sequelize#Sequelize replacements |
| 77 | `SEQUELIZE-008` | [backend/src/repositories/reviewReadRepository.ts:104](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/reviewReadRepository.ts#L104) | Cannot verify sequelize#Sequelize replacements |
| 78 | `SEQUELIZE-008` | [backend/src/repositories/reviewReadRepository.ts:136](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/reviewReadRepository.ts#L136) | A condition decides whether sequelize#Sequelize runs |
| 79 | `SEQUELIZE-008` | [backend/src/repositories/serverRepository.ts:68](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/serverRepository.ts#L68) | Cannot verify sequelize#Sequelize replacements |
| 80 | `SEQUELIZE-008` | [backend/src/repositories/user/customisationRepository.ts:60](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/customisationRepository.ts#L60) | Cannot verify sequelize#Sequelize replacements |
| 81 | `SEQUELIZE-008` | [backend/src/repositories/user/customisationRepository.ts:148](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/customisationRepository.ts#L148) | A condition decides whether sequelize#Sequelize runs |
| 82 | `SEQUELIZE-008` | [backend/src/repositories/user/customisationRepository.ts:160](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/customisationRepository.ts#L160) | A condition decides whether sequelize#Sequelize runs |
| 83 | `SEQUELIZE-008` | [backend/src/repositories/user/customisationRepository.ts:164](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/customisationRepository.ts#L164) | A condition decides whether sequelize#Sequelize runs |
| 84 | `SEQUELIZE-008` | [backend/src/repositories/user/customisationRepository.ts:176](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/customisationRepository.ts#L176) | A condition decides whether sequelize#Sequelize runs |
| 85 | `SEQUELIZE-008` | [backend/src/repositories/user/moderationRepository.ts:118](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/moderationRepository.ts#L118) | Cannot verify sequelize#Sequelize replacements |
| 86 | `SEQUELIZE-008` | [backend/src/repositories/user/moderationRepository.ts:224](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/moderationRepository.ts#L224) | Cannot verify sequelize#Sequelize replacements |
| 87 | `SEQUELIZE-008` | [backend/src/repositories/user/moderationRepository.ts:265](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/moderationRepository.ts#L265) | Cannot verify sequelize#Sequelize replacements |
| 88 | `SEQUELIZE-008` | [backend/src/repositories/user/ownerRepository.ts:24](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/ownerRepository.ts#L24) | Cannot verify sequelize#Sequelize replacements |
| 89 | `SEQUELIZE-008` | [backend/src/repositories/user/ownerRepository.ts:44](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/ownerRepository.ts#L44) | Cannot verify sequelize#Sequelize replacements |
| 90 | `SEQUELIZE-008` | [backend/src/repositories/user/reviewRepository.ts:107](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/reviewRepository.ts#L107) | A condition decides whether sequelize#Sequelize runs |
| 91 | `SEQUELIZE-008` | [backend/src/repositories/user/reviewRepository.ts:130](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/reviewRepository.ts#L130) | A condition decides whether sequelize#Sequelize runs |
| 92 | `SEQUELIZE-008` | [backend/src/repositories/user/reviewRepository.ts:140](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/reviewRepository.ts#L140) | Cannot verify sequelize#Sequelize replacements |
| 93 | `SEQUELIZE-008` | [backend/src/repositories/user/reviewRepository.ts:162](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/user/reviewRepository.ts#L162) | Cannot verify sequelize#Sequelize replacements |
| 94 | `SEQUELIZE-008` | [backend/src/repositories/wrappedRepository.ts:50](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/wrappedRepository.ts#L50) | Cannot verify sequelize#Sequelize replacements |
| 95 | `SEQUELIZE-008` | [backend/src/repositories/wrappedRepository.ts:65](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/wrappedRepository.ts#L65) | Cannot verify sequelize#Sequelize replacements |
| 96 | `SEQUELIZE-008` | [backend/src/repositories/wrappedRepository.ts:84](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/repositories/wrappedRepository.ts#L84) | Cannot verify sequelize#Sequelize replacements |
| 97 | `SEQUELIZE-009` | [backend/src/config/database.ts:24](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/config/database.ts#L24) | Cannot verify sequelize#Sequelize dialect |
| 98 | `SEQUELIZE-009` | [backend/src/config/userDatabase.ts:36](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/config/userDatabase.ts#L36) | Cannot verify sequelize#Sequelize dialect |
| 99 | `SEQUELIZE-010` | [backend/src/config/database.ts:24](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/config/database.ts#L24) | Cannot verify sequelize#Sequelize timezone |
| 100 | `SEQUELIZE-010` | [backend/src/config/userDatabase.ts:36](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/backend/src/config/userDatabase.ts#L36) | Cannot verify sequelize#Sequelize timezone |
| 101 | `TQ-ROUTER-004` | [frontend/src/router.tsx:20](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/frontend/src/router.tsx#L20) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 102 | `TQ-ROUTER-005` | [frontend/src/entry-client.tsx:12](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/frontend/src/entry-client.tsx#L12) | Cannot verify @tanstack/react-router#RouterProvider router |
| 103 | `TQ-ROUTER-014` | [frontend/src/routes/\_browse.tsx:28](https://github.com/OnlyGergo/MindustryStatsNode/blob/a8b12db06e24dce37a908f48c2770589590194a6/frontend/src/routes/_browse.tsx#L28) | Unresolved argument of @tanstack/react-router#retainSearchParams |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `sequelize` | 6.37.8 | 0 | 270 | 99 | 75 |
| `react` | 19.3.0 | 0 | 194 | 0 | 0 |
| `@tanstack/react-router` | 1.170.39 | 0 | 34 | 3 | 0 |
| `elysia` | 1.4.30 | 0 | 0 | 1 | 24 |
| `zod` | 4.6.5 | 0 | 25 | 0 | 0 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 4 | 0 | 2 |
| `react-dom` | 19.3.0 | 0 | 2 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **529** | **103** | **101** |

<details>
<summary>Results by rule (37 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ELYSIA-003`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L704-L710) | 0 | 0 | 1 | 0 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 24 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 5 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 49 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 31 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 104 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-002`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L605-L619) | 0 | 75 | 33 | 0 |
| [`SEQUELIZE-003`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L535-L540) | 0 | 108 | 0 | 0 |
| [`SEQUELIZE-004`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1178-L1189) | 0 | 6 | 0 | 0 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 2 | 0 |
| [`SEQUELIZE-007`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L607-L609) | 0 | 81 | 18 | 9 |
| [`SEQUELIZE-008`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L585-L591) | 0 | 0 | 42 | 66 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 2 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-006`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/getRouteApiFunction.md#L8-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-014`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/retainSearchParamsFunction.md#L8-L11) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-015`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/stripSearchParamsFunction.md#L8-L14) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 28 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 23 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `pg`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@elysia/cors`, `@elysia/eden`, `@elysia/static`, `@eslint/js`, `@tailwindcss/vite`, `@tanstack/history`, `@tanstack/react-start`, `@tanstack/react-start-plugin`, `@tanstack/router-core`, `@types/bun`, `@types/pg`, `@types/react`, `@types/react-dom`, `arctic`, `bun-types`, `bytebuffer`, `dotenv`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `ip3country`, `p-queue`, `pg-hstore`, `seroval`, `tsx`, `typescript`, `typescript-eslint`, `uplot`, `vite-plugin-pwa`, `vite-plugin-svgr`, `winston`, `winston-daily-rotate-file`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/OnlyGergo/MindustryStatsNode.git
cd MindustryStatsNode
git checkout a8b12db06e24dce37a908f48c2770589590194a6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

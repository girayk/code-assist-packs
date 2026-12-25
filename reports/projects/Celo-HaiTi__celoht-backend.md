# Celo-HaiTi/celoht-backend

The scan reported no problems. 82 of the 915 checks stayed open.

| | |
|---|---|
| Project | [Celo-HaiTi/celoht-backend](https://github.com/Celo-HaiTi/celoht-backend), "Official CeloHT application backend: API, wallet authentication, authorization, admin workflows." |
| Commit | [`3abb4d1`](https://github.com/Celo-HaiTi/celoht-backend/tree/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 124 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 915 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 235 | The code follows the rule |
| Open | 82 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 598 | The rule does not concern this place or the installed version |
| **Total** | **915** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Celo-HaiTi__celoht-backend.csv](Celo-HaiTi__celoht-backend.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 40 | Another function builds it. |
| The call cannot be followed | 40 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **82** | |

<details>
<summary>All 82 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-HANDLER-001` | [adminCatalog.ts:44](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/adminCatalog.ts#L44) | Unresolved result for GET |
| 2 | `NEXT-HANDLER-001` | [adminCatalog.ts:58](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/adminCatalog.ts#L58) | Unresolved result for PATCH |
| 3 | `NEXT-HANDLER-001` | [adminCatalog.ts:81](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/adminCatalog.ts#L81) | Unresolved result for POST |
| 4 | `NEXT-HANDLER-001` | [adminCatalog.ts:102](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/adminCatalog.ts#L102) | Unresolved result for GET |
| 5 | `NEXT-HANDLER-001` | [adminCatalog.ts:116](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/adminCatalog.ts#L116) | Unresolved result for PATCH |
| 6 | `NEXT-HANDLER-001` | [adminCatalog.ts:139](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/adminCatalog.ts#L139) | Unresolved result for POST |
| 7 | `NEXT-HANDLER-001` | [adminUsers.ts:15](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/adminUsers.ts#L15) | Unresolved result for GET |
| 8 | `NEXT-HANDLER-001` | [adminUsers.ts:30](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/adminUsers.ts#L30) | Unresolved result for PATCH |
| 9 | `NEXT-HANDLER-001` | [app/api/v1/route.ts:4](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/route.ts#L4) | Unresolved result for GET |
| 10 | `NEXT-HANDLER-001` | [app/route.ts:4](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/route.ts#L4) | Unresolved result for GET |
| 11 | `NEXT-HANDLER-001` | [reforestationAgentEvidence.ts:8](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/reforestationAgentEvidence.ts#L8) | Unresolved result for GET |
| 12 | `NEXT-HANDLER-001` | [reforestationContributions.ts:57](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/reforestationContributions.ts#L57) | Unresolved result for GET |
| 13 | `NEXT-HANDLER-001` | [reforestationContributions.ts:96](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/reforestationContributions.ts#L96) | Unresolved result for POST |
| 14 | `NEXT-HANDLER-001` | [route (1).ts:17](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%281%29.ts#L17) | Unresolved result for GET |
| 15 | `NEXT-HANDLER-001` | [route (1).ts:33](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%281%29.ts#L33) | Unresolved result for POST |
| 16 | `NEXT-HANDLER-001` | [route (10).ts:18](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%2810%29.ts#L18) | Unresolved result for POST |
| 17 | `NEXT-HANDLER-001` | [route (11).ts:20](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%2811%29.ts#L20) | Unresolved result for GET |
| 18 | `NEXT-HANDLER-001` | [route (12).ts:13](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%2812%29.ts#L13) | Unresolved result for GET |
| 19 | `NEXT-HANDLER-001` | [route (12).ts:34](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%2812%29.ts#L34) | Unresolved result for PATCH |
| 20 | `NEXT-HANDLER-001` | [route (13).ts:8](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%2813%29.ts#L8) | Unresolved result for GET |
| 21 | `NEXT-HANDLER-001` | [route (13).ts:21](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%2813%29.ts#L21) | Unresolved result for POST |
| 22 | `NEXT-HANDLER-001` | [route (14).ts:10](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%2814%29.ts#L10) | Unresolved result for GET |
| 23 | `NEXT-HANDLER-001` | [route (15).ts:7](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%2815%29.ts#L7) | Unresolved result for GET |
| 24 | `NEXT-HANDLER-001` | [route (15).ts:24](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%2815%29.ts#L24) | Unresolved result for POST |
| 25 | `NEXT-HANDLER-001` | [route (16).ts:8](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%2816%29.ts#L8) | Unresolved result for GET |
| 26 | `NEXT-HANDLER-001` | [route (17).ts:39](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%2817%29.ts#L39) | Unresolved result for GET |
| 27 | `NEXT-HANDLER-001` | [route (18).ts:7](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%2818%29.ts#L7) | Unresolved result for GET |
| 28 | `NEXT-HANDLER-001` | [route (2).ts:10](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%282%29.ts#L10) | Unresolved result for GET |
| 29 | `NEXT-HANDLER-001` | [route (3).ts:11](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%283%29.ts#L11) | Unresolved result for GET |
| 30 | `NEXT-HANDLER-001` | [route (3).ts:48](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%283%29.ts#L48) | Unresolved result for POST |
| 31 | `NEXT-HANDLER-001` | [route (4).ts:11](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%284%29.ts#L11) | Unresolved result for GET |
| 32 | `NEXT-HANDLER-001` | [route (4).ts:51](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%284%29.ts#L51) | Unresolved result for POST |
| 33 | `NEXT-HANDLER-001` | [route (5).ts:9](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%285%29.ts#L9) | Unresolved result for GET |
| 34 | `NEXT-HANDLER-001` | [route (5).ts:25](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%285%29.ts#L25) | Unresolved result for POST |
| 35 | `NEXT-HANDLER-001` | [route (6).ts:14](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%286%29.ts#L14) | Unresolved result for GET |
| 36 | `NEXT-HANDLER-001` | [route (6).ts:38](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%286%29.ts#L38) | Unresolved result for POST |
| 37 | `NEXT-HANDLER-001` | [route (7).ts:14](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%287%29.ts#L14) | Unresolved result for GET |
| 38 | `NEXT-HANDLER-001` | [route (8).ts:6](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%288%29.ts#L6) | Unresolved result for POST |
| 39 | `NEXT-HANDLER-001` | [route (9).ts:8](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route%20%289%29.ts#L8) | Unresolved result for POST |
| 40 | `NEXT-HANDLER-001` | [route.ts:13](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/route.ts#L13) | Unresolved result for GET |
| 41 | `NEXT-ISR-001` | [app/api/v1/admin/agents/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/admin/agents/route.ts#L1) | Unsupported invocation path |
| 42 | `NEXT-ISR-001` | [app/api/v1/admin/agents/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/admin/agents/route.ts#L1) | Unsupported invocation path |
| 43 | `NEXT-ISR-001` | [app/api/v1/admin/audit-logs/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/admin/audit-logs/route.ts#L1) | Unsupported invocation path |
| 44 | `NEXT-ISR-001` | [app/api/v1/admin/courses/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/admin/courses/route.ts#L1) | Unsupported invocation path |
| 45 | `NEXT-ISR-001` | [app/api/v1/admin/courses/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/admin/courses/route.ts#L1) | Unsupported invocation path |
| 46 | `NEXT-ISR-001` | [app/api/v1/admin/courses/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/admin/courses/route.ts#L1) | Unsupported invocation path |
| 47 | `NEXT-ISR-001` | [app/api/v1/admin/evidence/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/admin/evidence/route.ts#L1) | Unsupported invocation path |
| 48 | `NEXT-ISR-001` | [app/api/v1/admin/evidence/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/admin/evidence/route.ts#L1) | Unsupported invocation path |
| 49 | `NEXT-ISR-001` | [app/api/v1/admin/kyc/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/admin/kyc/route.ts#L1) | Unsupported invocation path |
| 50 | `NEXT-ISR-001` | [app/api/v1/admin/kyc/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/admin/kyc/route.ts#L1) | Unsupported invocation path |
| 51 | `NEXT-ISR-001` | [app/api/v1/admin/projects/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/admin/projects/route.ts#L1) | Unsupported invocation path |
| 52 | `NEXT-ISR-001` | [app/api/v1/admin/projects/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/admin/projects/route.ts#L1) | Unsupported invocation path |
| 53 | `NEXT-ISR-001` | [app/api/v1/admin/projects/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/admin/projects/route.ts#L1) | Unsupported invocation path |
| 54 | `NEXT-ISR-001` | [app/api/v1/admin/users/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/admin/users/route.ts#L1) | Unsupported invocation path |
| 55 | `NEXT-ISR-001` | [app/api/v1/admin/users/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/admin/users/route.ts#L1) | Unsupported invocation path |
| 56 | `NEXT-ISR-001` | [app/api/v1/agents/kyc/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/agents/kyc/route.ts#L1) | Unsupported invocation path |
| 57 | `NEXT-ISR-001` | [app/api/v1/agents/kyc/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/agents/kyc/route.ts#L1) | Unsupported invocation path |
| 58 | `NEXT-ISR-001` | [app/api/v1/agents/reforestation/evidence/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/agents/reforestation/evidence/route.ts#L1) | Unsupported invocation path |
| 59 | `NEXT-ISR-001` | [app/api/v1/agents/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/agents/route.ts#L1) | Unsupported invocation path |
| 60 | `NEXT-ISR-001` | [app/api/v1/agents/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/agents/route.ts#L1) | Unsupported invocation path |
| 61 | `NEXT-ISR-001` | [app/api/v1/auth/logout/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/auth/logout/route.ts#L1) | Unsupported invocation path |
| 62 | `NEXT-ISR-001` | [app/api/v1/auth/nonce/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/auth/nonce/route.ts#L1) | Unsupported invocation path |
| 63 | `NEXT-ISR-001` | [app/api/v1/auth/session/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/auth/session/route.ts#L1) | Unsupported invocation path |
| 64 | `NEXT-ISR-001` | [app/api/v1/auth/verify/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/auth/verify/route.ts#L1) | Unsupported invocation path |
| 65 | `NEXT-ISR-001` | [app/api/v1/certificates/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/certificates/route.ts#L1) | Unsupported invocation path |
| 66 | `NEXT-ISR-001` | [app/api/v1/courses/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/courses/route.ts#L1) | Unsupported invocation path |
| 67 | `NEXT-ISR-001` | [app/api/v1/governance/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/governance/route.ts#L1) | Unsupported invocation path |
| 68 | `NEXT-ISR-001` | [app/api/v1/health/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/health/route.ts#L1) | Unsupported invocation path |
| 69 | `NEXT-ISR-001` | [app/api/v1/profile/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/profile/route.ts#L1) | Unsupported invocation path |
| 70 | `NEXT-ISR-001` | [app/api/v1/profile/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/profile/route.ts#L1) | Unsupported invocation path |
| 71 | `NEXT-ISR-001` | [app/api/v1/progress/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/progress/route.ts#L1) | Unsupported invocation path |
| 72 | `NEXT-ISR-001` | [app/api/v1/progress/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/progress/route.ts#L1) | Unsupported invocation path |
| 73 | `NEXT-ISR-001` | [app/api/v1/reforestation/contributions/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/reforestation/contributions/route.ts#L1) | Unsupported invocation path |
| 74 | `NEXT-ISR-001` | [app/api/v1/reforestation/contributions/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/reforestation/contributions/route.ts#L1) | Unsupported invocation path |
| 75 | `NEXT-ISR-001` | [app/api/v1/reforestation/evidence/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/reforestation/evidence/route.ts#L1) | Unsupported invocation path |
| 76 | `NEXT-ISR-001` | [app/api/v1/reforestation/evidence/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/reforestation/evidence/route.ts#L1) | Unresolved invocation target |
| 77 | `NEXT-ISR-001` | [app/api/v1/reforestation/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/reforestation/route.ts#L1) | Unsupported invocation path |
| 78 | `NEXT-ISR-001` | [app/api/v1/route.ts:3](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/route.ts#L3) | Unresolved invocation target |
| 79 | `NEXT-ISR-001` | [app/api/v1/transactions/route.ts:1](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/api/v1/transactions/route.ts#L1) | Unsupported invocation path |
| 80 | `NEXT-ISR-001` | [app/route.ts:3](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/app/route.ts#L3) | Unresolved invocation target |
| 81 | `SUPABASE-002` | [server.ts:22](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/server.ts#L22) | Unresolved argument of @supabase/supabase-js#createClient |
| 82 | `SUPABASE-003` | [server.ts:22](https://github.com/Celo-HaiTi/celoht-backend/blob/3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3/server.ts#L22) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.1 | 0 | 141 | 80 | 503 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 94 |
| `zod` | 4.6.7 | 0 | 72 | 0 | 0 |
| `react` | 19.2.4 | 0 | 20 | 0 | 0 |
| `@supabase/supabase-js` | 2.115.0 | 0 | 2 | 2 | 0 |
| `vite` | 6.4.5 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **235** | **82** | **598** |

<details>
<summary>Results by rule (48 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 203 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 29 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 203 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 6 | 0 | 6 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 0 | 3 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 3 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 40 | 0 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 40 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 3 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 6 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 86 | 0 | 3 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 40 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 32 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 5 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 8 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 10 | 0 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 5 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 30 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 20 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 37 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 18 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 8 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 43 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 6.4.5 (rules cover 8.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 8 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/node`, `@types/react`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `eslint`, `eslint-config-next`, `typescript`, `viem`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Celo-HaiTi/celoht-backend.git
cd celoht-backend
git checkout 3abb4d1e177a1a3ae3fd6762a6fecde17078f7d3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

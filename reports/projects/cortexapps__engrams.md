# cortexapps/engrams

The scan reported no problems. 107 of the 6,116 checks stayed open.

| | |
|---|---|
| Project | [cortexapps/engrams](https://github.com/cortexapps/engrams) |
| Commit | [`342a2ab`](https://github.com/cortexapps/engrams/tree/342a2abf0cbc5408ce29a1985b669c2e7bf9b165) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,230 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6,116 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 5,721 | The code follows the rule |
| Open | 107 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 288 | The rule does not concern this place or the installed version |
| **Total** | **6,116** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cortexapps__engrams.csv.gz](cortexapps__engrams.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 93 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 14 | It is added in a way that the source does not show completely. |
| **Total** | **107** | |

<details>
<summary>All 107 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [orchestrator/src/\_\_tests\_\_/config-cookie-prefix.test.ts:20](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/__tests__/config-cookie-prefix.test.ts#L20) | Cannot verify better-auth#betterAuth secret |
| 2 | `BETTER-AUTH-004` | [orchestrator/src/\_\_tests\_\_/config-cookie-prefix.test.ts:55](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/__tests__/config-cookie-prefix.test.ts#L55) | Cannot verify better-auth#betterAuth secret |
| 3 | `BETTER-AUTH-004` | [orchestrator/src/auth/better-auth.ts:123](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/auth/better-auth.ts#L123) | Cannot verify better-auth#betterAuth secret |
| 4 | `DRIZZLE-005` | [orchestrator/src/db/dbos-sweep.ts:11](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/db/dbos-sweep.ts#L11) | Unresolved argument of drizzle-orm#sql.join |
| 5 | `DRIZZLE-005` | [orchestrator/src/db/retention.ts:108](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/db/retention.ts#L108) | Unresolved argument of drizzle-orm#sql.join |
| 6 | `DRIZZLE-005` | [orchestrator/src/db/specs.ts:136](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/db/specs.ts#L136) | Unresolved argument of drizzle-orm#sql.join |
| 7 | `DRIZZLE-008` | [orchestrator/src/db/reviews.ts:557](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/db/reviews.ts#L557) | Unresolved argument of drizzle-orm#sql.raw |
| 8 | `DRIZZLE-008` | [orchestrator/src/db/reviews.ts:558](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/db/reviews.ts#L558) | Unresolved argument of drizzle-orm#sql.raw |
| 9 | `DRIZZLE-008` | [orchestrator/src/db/reviews.ts:560](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/db/reviews.ts#L560) | Unresolved argument of drizzle-orm#sql.raw |
| 10 | `DRIZZLE-008` | [orchestrator/src/db/reviews.ts:561](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/db/reviews.ts#L561) | Unresolved argument of drizzle-orm#sql.raw |
| 11 | `DRIZZLE-008` | [orchestrator/src/db/reviews.ts:562](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/db/reviews.ts#L562) | Unresolved argument of drizzle-orm#sql.raw |
| 12 | `DRIZZLE-008` | [orchestrator/src/db/reviews.ts:563](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/db/reviews.ts#L563) | Unresolved argument of drizzle-orm#sql.raw |
| 13 | `DRIZZLE-008` | [orchestrator/src/db/reviews.ts:564](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/db/reviews.ts#L564) | Unresolved argument of drizzle-orm#sql.raw |
| 14 | `DRIZZLE-008` | [orchestrator/src/db/reviews.ts:578](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/db/reviews.ts#L578) | Unresolved argument of drizzle-orm#sql.raw |
| 15 | `DRIZZLE-008` | [orchestrator/src/db/reviews.ts:581](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/db/reviews.ts#L581) | Unresolved argument of drizzle-orm#sql.raw |
| 16 | `PINO-001` | [orchestrator/src/log.ts:36](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/log.ts#L36) | A condition decides whether pino#default runs |
| 17 | `PINO-001` | [orchestrator/src/log.ts:40](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/log.ts#L40) | A condition decides whether pino#default runs |
| 18 | `PINO-002` | [orchestrator/src/log.ts:36](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/log.ts#L36) | A condition decides whether pino#default runs |
| 19 | `PINO-002` | [orchestrator/src/log.ts:40](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/log.ts#L40) | A condition decides whether pino#default runs |
| 20 | `PINO-003` | [orchestrator/src/log.ts:36](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/log.ts#L36) | A condition decides whether pino#default runs |
| 21 | `PINO-003` | [orchestrator/src/log.ts:40](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/log.ts#L40) | A condition decides whether pino#default runs |
| 22 | `PINO-007` | [orchestrator/src/log.ts:36](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/log.ts#L36) | A condition decides whether pino#default runs |
| 23 | `PINO-007` | [orchestrator/src/log.ts:40](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/log.ts#L40) | A condition decides whether pino#default runs |
| 24 | `PINO-009` | [orchestrator/src/log.ts:36](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/log.ts#L36) | A condition decides whether pino#default runs |
| 25 | `PINO-009` | [orchestrator/src/log.ts:40](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/log.ts#L40) | A condition decides whether pino#default runs |
| 26 | `PINO-010` | [orchestrator/src/log.ts:36](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/log.ts#L36) | A condition decides whether pino#default runs |
| 27 | `PINO-010` | [orchestrator/src/log.ts:40](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/log.ts#L40) | A condition decides whether pino#default runs |
| 28 | `PINO-011` | [orchestrator/src/log.ts:36](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/log.ts#L36) | A condition decides whether pino#default runs |
| 29 | `PINO-011` | [orchestrator/src/log.ts:40](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/orchestrator/src/log.ts#L40) | A condition decides whether pino#default runs |
| 30 | `RHF-001` | [web/src/components/ui/form.tsx:38](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller render |
| 31 | `RHF-010` | [web/src/components/settings/ImagesPanel.tsx:483](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/components/settings/ImagesPanel.tsx#L483) | Cannot verify react-hook-form#Controller name |
| 32 | `RHF-010` | [web/src/components/settings/ImagesPanel.tsx:497](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/components/settings/ImagesPanel.tsx#L497) | Cannot verify react-hook-form#Controller name |
| 33 | `RHF-010` | [web/src/components/settings/ImagesPanel.tsx:512](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/components/settings/ImagesPanel.tsx#L512) | Cannot verify react-hook-form#Controller name |
| 34 | `RHF-010` | [web/src/components/settings/ImagesPanel.tsx:565](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/components/settings/ImagesPanel.tsx#L565) | Cannot verify react-hook-form#Controller name |
| 35 | `RHF-010` | [web/src/components/settings/ImagesPanel.tsx:579](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/components/settings/ImagesPanel.tsx#L579) | Cannot verify react-hook-form#Controller name |
| 36 | `RHF-010` | [web/src/components/ui/form.tsx:38](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller name |
| 37 | `RHF-012` | [web/src/pages/settings/SessionProfileEditor.tsx:184](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/pages/settings/SessionProfileEditor.tsx#L184) | Cannot verify react-hook-form#useController name |
| 38 | `TLR-001` | [web/src/test-utils.tsx:208](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/test-utils.tsx#L208) | Unresolved condition argument of @testing-library/react#render |
| 39 | `TLR-005` | [web/src/test-utils.tsx:208](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/test-utils.tsx#L208) | Cannot verify @testing-library/react#render onUncaughtError |
| 40 | `TLR-007` | [web/src/test-utils.tsx:208](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/test-utils.tsx#L208) | Cannot verify @testing-library/react#render legacyRoot |
| 41 | `TLR-014` | [web/src/test-utils.tsx:208](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/test-utils.tsx#L208) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 42 | `TQ-QUERY-006` | [web/src/hooks/useApps.ts:58](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/hooks/useApps.ts#L58) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 43 | `TQ-QUERY-006` | [web/src/hooks/useCredentials.ts:68](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/hooks/useCredentials.ts#L68) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 44 | `TQ-QUERY-006` | [web/src/hooks/useHarnessEnv.ts:39](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/hooks/useHarnessEnv.ts#L39) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 45 | `TQ-QUERY-006` | [web/src/hooks/useSpecPublish.ts:55](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/hooks/useSpecPublish.ts#L55) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 46 | `TQ-QUERY-006` | [web/src/hooks/useSpecTicketSync.ts:52](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/hooks/useSpecTicketSync.ts#L52) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 47 | `TQ-QUERY-006` | [web/src/hooks/useSpecTickets.ts:63](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/hooks/useSpecTickets.ts#L63) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 48 | `TQ-QUERY-007` | [web/src/hooks/useAutomationRuns.ts:56](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/hooks/useAutomationRuns.ts#L56) | Cannot verify @tanstack/react-query#useQueries queries |
| 49 | `TQ-QUERY-007` | [web/src/hooks/useInstances.ts:44](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/hooks/useInstances.ts#L44) | Cannot verify @tanstack/react-query#useQueries queries |
| 50 | `TQ-QUERY-007` | [web/src/hooks/useInstances.ts:87](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/hooks/useInstances.ts#L87) | Cannot verify @tanstack/react-query#useQueries queries |
| 51 | `TQ-QUERY-012` | [web/src/components/artifacts/ArtifactViewer.tsx:43](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/components/artifacts/ArtifactViewer.tsx#L43) | Cannot verify @tanstack/react-query#useQuery enabled |
| 52 | `TQ-QUERY-012` | [web/src/components/composer/AccessSummary.tsx:10](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/components/composer/AccessSummary.tsx#L10) | Cannot verify @tanstack/react-query#useQuery enabled |
| 53 | `TQ-QUERY-012` | [web/src/components/composer/AccessSummary.tsx:88](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/components/composer/AccessSummary.tsx#L88) | Cannot verify @tanstack/react-query#useQuery enabled |
| 54 | `TQ-QUERY-012` | [web/src/components/integrations/McpAccount.tsx:210](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/components/integrations/McpAccount.tsx#L210) | Cannot verify @tanstack/react-query#useQuery enabled |
| 55 | `TQ-QUERY-012` | [web/src/hooks/useApps.ts:98](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/hooks/useApps.ts#L98) | Cannot verify @tanstack/react-query#useQuery enabled |
| 56 | `TQ-QUERY-012` | [web/src/hooks/useCredentials.ts:68](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/hooks/useCredentials.ts#L68) | Cannot verify @tanstack/react-query#useQuery enabled |
| 57 | `TQ-QUERY-012` | [web/src/hooks/useCredentials.ts:90](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/hooks/useCredentials.ts#L90) | Cannot verify @tanstack/react-query#useQuery enabled |
| 58 | `TQ-QUERY-012` | [web/src/hooks/useHarnessEnv.ts:39](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/hooks/useHarnessEnv.ts#L39) | Cannot verify @tanstack/react-query#useQuery enabled |
| 59 | `TQ-QUERY-012` | [web/src/hooks/useSpecDecisions.ts:28](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/hooks/useSpecDecisions.ts#L28) | Cannot verify @tanstack/react-query#useQuery enabled |
| 60 | `TQ-QUERY-012` | [web/src/hooks/useSpecMessages.ts:68](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/hooks/useSpecMessages.ts#L68) | Cannot verify @tanstack/react-query#useQuery enabled |
| 61 | `TQ-QUERY-012` | [web/src/hooks/useSpecRead.ts:68](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/hooks/useSpecRead.ts#L68) | Cannot verify @tanstack/react-query#useQuery enabled |
| 62 | `TQ-QUERY-012` | [web/src/hooks/useSpecRead.ts:146](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/hooks/useSpecRead.ts#L146) | Cannot verify @tanstack/react-query#useQuery enabled |
| 63 | `TQ-QUERY-012` | [web/src/hooks/useSpecRead.ts:164](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/hooks/useSpecRead.ts#L164) | Cannot verify @tanstack/react-query#useQuery enabled |
| 64 | `TQ-QUERY-012` | [web/src/hooks/useSpecTickets.ts:63](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/hooks/useSpecTickets.ts#L63) | Cannot verify @tanstack/react-query#useQuery enabled |
| 65 | `TQ-QUERY-012` | [web/src/hooks/useTasks.ts:250](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/hooks/useTasks.ts#L250) | Cannot verify @tanstack/react-query#useQuery enabled |
| 66 | `TQ-QUERY-013` | [web/src/components/integrations/MachineAccount.test.tsx:33](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/components/integrations/MachineAccount.test.tsx#L33) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 67 | `TQ-QUERY-013` | [web/src/components/integrations/McpSetup.test.tsx:28](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/components/integrations/McpSetup.test.tsx#L28) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 68 | `TQ-QUERY-013` | [web/src/pages/Login.test.tsx:73](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/pages/Login.test.tsx#L73) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 69 | `TQ-QUERY-013` | [web/src/pages/Login.test.tsx:86](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/pages/Login.test.tsx#L86) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 70 | `TQ-QUERY-013` | [web/src/pages/Login.test.tsx:108](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/pages/Login.test.tsx#L108) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 71 | `TQ-QUERY-013` | [web/src/pages/Login.test.tsx:123](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/pages/Login.test.tsx#L123) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 72 | `TQ-QUERY-013` | [web/src/pages/Login.test.tsx:137](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/pages/Login.test.tsx#L137) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 73 | `TQ-QUERY-013` | [web/src/pages/Login.test.tsx:148](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/pages/Login.test.tsx#L148) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 74 | `TQ-QUERY-013` | [web/src/pages/Login.test.tsx:160](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/pages/Login.test.tsx#L160) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 75 | `TQ-QUERY-013` | [web/src/pages/Login.test.tsx:174](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/pages/Login.test.tsx#L174) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 76 | `TQ-QUERY-013` | [web/src/pages/Login.test.tsx:186](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/pages/Login.test.tsx#L186) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 77 | `TQ-QUERY-013` | [web/src/pages/Login.test.tsx:199](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/pages/Login.test.tsx#L199) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 78 | `TQ-QUERY-013` | [web/src/pages/Login.test.tsx:215](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/pages/Login.test.tsx#L215) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 79 | `TQ-QUERY-013` | [web/src/pages/Login.test.tsx:234](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/pages/Login.test.tsx#L234) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 80 | `TQ-QUERY-013` | [web/src/pages/settings/SessionProfileEditor.test.tsx:8](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/pages/settings/SessionProfileEditor.test.tsx#L8) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 81 | `TQ-QUERY-013` | [web/src/router.test.tsx:109](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/router.test.tsx#L109) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 82 | `TQ-ROUTER-001` | [web/src/router.tsx:343](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/router.tsx#L343) | Unresolved argument of @tanstack/react-router#createRoute |
| 83 | `TQ-ROUTER-001` | [web/src/router.tsx:458](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/router.tsx#L458) | Unresolved argument of @tanstack/react-router#createRoute |
| 84 | `TQ-ROUTER-004` | [web/src/router.test.tsx:88](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/router.test.tsx#L88) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 85 | `TQ-ROUTER-004` | [web/src/router.tsx:833](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/router.tsx#L833) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 86 | `TQ-ROUTER-004` | [web/src/test-utils.tsx:201](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/test-utils.tsx#L201) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 87 | `TQ-ROUTER-005` | [web/src/App.tsx:27](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/App.tsx#L27) | Cannot verify @tanstack/react-router#RouterProvider router |
| 88 | `TQ-ROUTER-005` | [web/src/router.test.tsx:110](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/router.test.tsx#L110) | Cannot verify @tanstack/react-router#RouterProvider router |
| 89 | `TQ-ROUTER-005` | [web/src/router.test.tsx:120](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/router.test.tsx#L120) | Cannot verify @tanstack/react-router#RouterProvider router |
| 90 | `TQ-ROUTER-005` | [web/src/router.test.tsx:164](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/router.test.tsx#L164) | Cannot verify @tanstack/react-router#RouterProvider router |
| 91 | `TQ-ROUTER-005` | [web/src/router.test.tsx:170](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/router.test.tsx#L170) | Cannot verify @tanstack/react-router#RouterProvider router |
| 92 | `TQ-ROUTER-005` | [web/src/router.test.tsx:175](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/router.test.tsx#L175) | Cannot verify @tanstack/react-router#RouterProvider router |
| 93 | `TQ-ROUTER-005` | [web/src/router.test.tsx:183](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/router.test.tsx#L183) | Cannot verify @tanstack/react-router#RouterProvider router |
| 94 | `TQ-ROUTER-005` | [web/src/router.test.tsx:189](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/router.test.tsx#L189) | Cannot verify @tanstack/react-router#RouterProvider router |
| 95 | `TQ-ROUTER-005` | [web/src/router.test.tsx:249](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/router.test.tsx#L249) | Cannot verify @tanstack/react-router#RouterProvider router |
| 96 | `TQ-ROUTER-005` | [web/src/router.test.tsx:260](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/router.test.tsx#L260) | Cannot verify @tanstack/react-router#RouterProvider router |
| 97 | `TQ-ROUTER-005` | [web/src/test-utils.tsx:208](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/test-utils.tsx#L208) | Cannot verify @tanstack/react-router#RouterProvider router |
| 98 | `TQ-ROUTER-017` | [web/src/pages/settings/SessionProfileEditor.tsx:1172](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/pages/settings/SessionProfileEditor.tsx#L1172) | Cannot verify @tanstack/react-router#Link preload |
| 99 | `VITEST-002` | [web/src/components/OverviewPane.test.tsx:15](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/components/OverviewPane.test.tsx#L15) | Unresolved argument of vitest#afterEach |
| 100 | `VITEST-002` | [web/src/components/TaskTreeNavigation.test.tsx:25](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/components/TaskTreeNavigation.test.tsx#L25) | Unresolved argument of vitest#afterEach |
| 101 | `VITEST-002` | [web/src/components/WorkDock.test.tsx:7](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/components/WorkDock.test.tsx#L7) | Unresolved argument of vitest#afterEach |
| 102 | `VITEST-002` | [web/src/components/assistant-ui/markdown-text.test.tsx:19](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/components/assistant-ui/markdown-text.test.tsx#L19) | Unresolved argument of vitest#afterEach |
| 103 | `VITEST-002` | [web/src/components/integrations/OrgSecretCombobox.test.tsx:15](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/components/integrations/OrgSecretCombobox.test.tsx#L15) | Unresolved argument of vitest#afterEach |
| 104 | `VITEST-002` | [web/src/components/session-thread/FileChangePart.test.tsx:12](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/components/session-thread/FileChangePart.test.tsx#L12) | Unresolved argument of vitest#afterEach |
| 105 | `VITEST-002` | [web/src/components/session-thread/SessionThread.test.tsx:17](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/components/session-thread/SessionThread.test.tsx#L17) | Unresolved argument of vitest#afterEach |
| 106 | `VITEST-002` | [web/src/pages/SessionDetail.test.tsx:190](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/pages/SessionDetail.test.tsx#L190) | Unresolved argument of vitest#afterEach |
| 107 | `VITEST-002` | [web/src/pages/sessions/DeleteSessionButton.test.tsx:31](https://github.com/cortexapps/engrams/blob/342a2abf0cbc5408ce29a1985b669c2e7bf9b165/web/src/pages/sessions/DeleteSessionButton.test.tsx#L31) | Unresolved argument of vitest#afterEach |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 1,465 | 4 | 248 |
| `@testing-library/user-event` | 14.6.15 | 0 | 1,631 | 0 | 0 |
| `zod` | 4.4.3, 4.6.7 | 0 | 825 | 0 | 0 |
| `react` | 19.3.1 | 0 | 454 | 0 | 0 |
| `@tanstack/react-router` | 1.171.0 | 0 | 426 | 17 | 0 |
| `vitest` | 5.1.2 | 0 | 353 | 9 | 0 |
| `@tanstack/react-query` | 5.108.7 | 0 | 265 | 40 | 0 |
| `react-hook-form` | 7.93.0 | 0 | 155 | 8 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 85 | 12 | 0 |
| `pino` | 10.3.1 | 0 | 28 | 14 | 35 |
| `better-auth` | 1.6.16, 1.7.30 | 0 | 5 | 3 | 4 |
| `pg` | 8.21.0 | 0 | 8 | 0 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 5 | 0 | 1 |
| `astro` | 7.5.2 | 0 | 5 | 0 | 0 |
| `zustand` | 5.1.0 | 0 | 4 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 3 | 0 | 0 |
| `ai` | 7.0.51 | 0 | 2 | 0 | 0 |
| `playwright` | 1.66.0 | 0 | 2 | 0 | 0 |
| `@tanstack/react-table` | 9.3.1 | 0 | 0 | 0 | 0 |
| `hono` | 4.12.25 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **5,721** | **107** | **288** |

<details>
<summary>Results by rule (131 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 1 | 0 | 0 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 1 | 0 | 0 |
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 2 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 4 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 3 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 4 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 72 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 3 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 9 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 10 | 0 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 1 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 1 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 1 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 2 | 0 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 9 | 2 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 2 | 9 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 1 | 2 | 8 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 2 | 9 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 2 | 9 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 9 | 2 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 9 | 2 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 8 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 15 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 4 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 95 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 91 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 231 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 3 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 50 | 1 | 0 |
| [`RHF-002`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 1 | 0 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 2 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 11 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 11 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 11 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 11 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 11 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 45 | 6 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 2 | 0 | 0 |
| [`RHF-012`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 0 | 1 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 234 | 1 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 25 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 234 | 1 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 25 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 234 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 11 | 0 | 14 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 227 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 447 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 3 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 234 | 1 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 25 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 61 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 3 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 58 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 3 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 393 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 282 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 87 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 2 | 0 | 0 |
| [`TLUE-016`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L34-L55) | 0 | 4 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 12 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 87 | 0 | 0 |
| [`TLUE-025`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L37) | 0 | 4 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 130 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 130 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 87 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 284 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 54 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 19 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 15 | 6 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 6 | 15 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 11 | 16 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 21 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 54 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 21 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 21 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 19 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 21 | 0 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 64 | 2 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 66 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 66 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 3 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 11 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 18 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 66 | 0 | 0 |
| [`TQ-ROUTER-013`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/lazyRouteComponent.tsx#L16-L35) | 0 | 40 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 78 | 1 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 19 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 15 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 80 | 9 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 73 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 171 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 14 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 17 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 7 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 7 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 7 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 208 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 50 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 72 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 454 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.12.25 (rules cover 5.x).
- **No matching code.** The rules for `@tanstack/react-table`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 88 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@assistant-ui/react`, `@assistant-ui/react-markdown`, `@astrojs/check`, `@astrojs/starlight`, `@better-auth/api-key`, `@bufbuild/protobuf`, `@casl/ability`, `@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/lang-javascript`, `@codemirror/language`, `@codemirror/lint`, `@codemirror/state`, `@codemirror/view`, `@connectrpc/connect`, `@connectrpc/connect-node`, `@connectrpc/connect-query`, `@connectrpc/connect-web`, `@dbos-inc/dbos-sdk`, `@fontsource-variable/jetbrains-mono`, `@fontsource-variable/saira`, `@hono/node-server`, `@hookform/resolvers`, `@jitl/quickjs-singlefile-mjs-release-sync`, `@lezer/highlight`, `@noble/hashes`, `@novnc/novnc`, `@openrouter/ai-sdk-provider`, `@pierre/diffs`, `@react-hook/window-size`, `@slack/bolt`, `@slack/types`, `@slack/web-api`, `@tailwindcss/vite`, `@tanstack/react-virtual`, `@terrastruct/d2`, `@testing-library/dom`, `@tiptap/core`, `@tiptap/extension-collaboration`, `@tiptap/extension-collaboration-caret`, `@tiptap/pm`, `@tiptap/react`, `@types/bun`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/ws`, `class-variance-authority`, `clsx`, `cmdk`, `croner`, `diff`, `drizzle-kit`, `flint-chart`, `framer-motion`, `ghostty-web`, `jsdom`, `lib0`, `liquidjs`, `lucide-react`, `mermaid`, `next-themes`, `oxfmt`, `oxlint`, `pino-pretty`, `prosemirror-model`, `prosemirror-transform`, `quickjs-emscripten-core`, `radix-ui`, `react-hotkeys-hook`, `react-markdown`, `react-resizable-panels`, `remark-gfm`, `sharp`, `shiki`, `sonner`, `starlight-links-validator`, `tailwind-merge`, `tw-animate-css`, `tw-shimmer`, `typescript`, `vega-embed`, `ws`, `y-prosemirror`, `y-protocols`, `y-websocket`, `yjs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cortexapps/engrams.git
cd engrams
git checkout 342a2abf0cbc5408ce29a1985b669c2e7bf9b165
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

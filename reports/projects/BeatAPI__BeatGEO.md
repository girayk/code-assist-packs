# BeatAPI/BeatGEO

The scan reported no problems. 84 of the 1,683 checks stayed open.

| | |
|---|---|
| Project | [BeatAPI/BeatGEO](https://github.com/BeatAPI/BeatGEO) |
| Commit | [`e6dfa4e`](https://github.com/BeatAPI/BeatGEO/tree/e6dfa4e71097d1a7a2a401463ddf10b49480b541) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 779 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,683 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,548 | The code follows the rule |
| Open | 84 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 51 | The rule does not concern this place or the installed version |
| **Total** | **1,683** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [BeatAPI__BeatGEO.csv](BeatAPI__BeatGEO.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 72 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 12 | It is added in a way that the source does not show completely. |
| **Total** | **84** | |

<details>
<summary>All 84 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [packages/lib/src/auth/client-registration.test.ts:45](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/packages/lib/src/auth/client-registration.test.ts#L45) | Cannot verify better-auth#betterAuth secret |
| 2 | `BETTER-AUTH-004` | [packages/lib/src/auth/server.ts:89](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/packages/lib/src/auth/server.ts#L89) | Cannot verify better-auth#betterAuth secret |
| 3 | `BETTER-AUTH-005` | [packages/lib/src/auth/client-registration.test.ts:45](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/packages/lib/src/auth/client-registration.test.ts#L45) | Cannot verify better-auth#betterAuth secrets |
| 4 | `DRIZZLE-005` | [apps/web/src/lib/expedite-prompts.ts:26](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/lib/expedite-prompts.ts#L26) | Unresolved argument of drizzle-orm#sql.join |
| 5 | `DRIZZLE-005` | [apps/web/src/lib/postgres-read.ts:120](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/lib/postgres-read.ts#L120) | Unresolved argument of drizzle-orm#sql.join |
| 6 | `DRIZZLE-005` | [apps/web/src/lib/postgres-read.ts:165](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/lib/postgres-read.ts#L165) | Unresolved argument of drizzle-orm#sql.join |
| 7 | `DRIZZLE-005` | [apps/web/src/lib/postgres-read.ts:290](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/lib/postgres-read.ts#L290) | A condition decides whether drizzle-orm#sql.join runs |
| 8 | `DRIZZLE-005` | [apps/web/src/lib/postgres-read.ts:306](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/lib/postgres-read.ts#L306) | Unresolved argument of drizzle-orm#sql.join |
| 9 | `DRIZZLE-005` | [apps/worker/src/jobs/schedule-maintenance.ts:127](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/worker/src/jobs/schedule-maintenance.ts#L127) | Unresolved argument of drizzle-orm#sql.join |
| 10 | `DRIZZLE-008` | [apps/web/src/lib/postgres-read.ts:139](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/lib/postgres-read.ts#L139) | A condition decides whether drizzle-orm#sql.raw runs |
| 11 | `DRIZZLE-008` | [apps/web/src/server/\_\_tests\_\_/agent-workflow.integration.test.ts:76](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/server/__tests__/agent-workflow.integration.test.ts#L76) | Unresolved argument of drizzle-orm#sql.raw |
| 12 | `DRIZZLE-008` | [apps/web/src/server/\_\_tests\_\_/monitoring-loop.integration.test.ts:54](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/server/__tests__/monitoring-loop.integration.test.ts#L54) | Unresolved argument of drizzle-orm#sql.raw |
| 13 | `JOSE-004` | [packages/lib/src/secrets/crypto.test.ts:55](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/packages/lib/src/secrets/crypto.test.ts#L55) | Unresolved argument of jose#CompactEncrypt |
| 14 | `JOSE-004` | [packages/lib/src/secrets/crypto.ts:61](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/packages/lib/src/secrets/crypto.ts#L61) | Unresolved argument of jose#CompactEncrypt |
| 15 | `PG-011` | [e2e/scheduling/verify-scheduling.ts:16](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/e2e/scheduling/verify-scheduling.ts#L16) | Cannot verify pg#default.Client sslnegotiation |
| 16 | `PG-011` | [e2e/seed.ts:157](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/e2e/seed.ts#L157) | Cannot verify pg#default.Client sslnegotiation |
| 17 | `PG-011` | [e2e/session.ts:28](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/e2e/session.ts#L28) | Cannot verify pg#default.Client sslnegotiation |
| 18 | `PG-011` | [e2e/tests/local/search-analysis.spec.ts:9](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/e2e/tests/local/search-analysis.spec.ts#L9) | Cannot verify pg#default.Client sslnegotiation |
| 19 | `PG-011` | [e2e/tests/worker.spec.ts:39](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/e2e/tests/worker.spec.ts#L39) | Cannot verify pg#default.Client sslnegotiation |
| 20 | `PGBOSS-001` | [apps/worker/src/boss.ts:7](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/worker/src/boss.ts#L7) | Unresolved argument of pg-boss#PgBoss |
| 21 | `REACT-013` | [apps/web/src/hooks/use-public-hash.ts:20](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-public-hash.ts#L20) | Unresolved argument of react#useSyncExternalStore |
| 22 | `REACT-DOM-003` | [apps/web/src/hooks/use-chart-export.tsx:62](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-chart-export.tsx#L62) | A condition decides whether react-dom#createPortal runs |
| 23 | `RHF-001` | [packages/ui/src/components/form.tsx:40](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/packages/ui/src/components/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 24 | `RHF-010` | [packages/ui/src/components/form.tsx:40](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/packages/ui/src/components/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 25 | `TQ-QUERY-001` | [apps/web/src/components/not-found-page.tsx:13](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/not-found-page.tsx#L13) | Unresolved argument of @tanstack/react-query#useQuery |
| 26 | `TQ-QUERY-002` | [apps/web/.storybook/preview.tsx:17](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/.storybook/preview.tsx#L17) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 27 | `TQ-QUERY-006` | [apps/web/src/components/ai-platform-reports.tsx:22](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/ai-platform-reports.tsx#L22) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 28 | `TQ-QUERY-006` | [apps/web/src/components/ai-report-connections.tsx:15](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/ai-report-connections.tsx#L15) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 29 | `TQ-QUERY-006` | [apps/web/src/components/monitoring-loop.tsx:250](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/monitoring-loop.tsx#L250) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 30 | `TQ-QUERY-006` | [apps/web/src/components/not-found-page.tsx:13](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/not-found-page.tsx#L13) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 31 | `TQ-QUERY-006` | [apps/web/src/components/site-audit.tsx:35](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/site-audit.tsx#L35) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 32 | `TQ-QUERY-006` | [apps/web/src/components/traffic-sources.tsx:63](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/traffic-sources.tsx#L63) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 33 | `TQ-QUERY-006` | [apps/web/src/components/workspace-control.tsx:13](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/workspace-control.tsx#L13) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 34 | `TQ-QUERY-006` | [apps/web/src/hooks/use-brands.tsx:39](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-brands.tsx#L39) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 35 | `TQ-QUERY-006` | [apps/web/src/hooks/use-brands.tsx:67](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-brands.tsx#L67) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 36 | `TQ-QUERY-006` | [apps/web/src/hooks/use-dashboard-summary.tsx:14](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-dashboard-summary.tsx#L14) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 37 | `TQ-QUERY-006` | [apps/web/src/hooks/use-opportunities.tsx:16](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-opportunities.tsx#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 38 | `TQ-QUERY-006` | [apps/web/src/hooks/use-prompt-runs-only.tsx:19](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-prompt-runs-only.tsx#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 39 | `TQ-QUERY-006` | [apps/web/src/hooks/use-prompt-stats.tsx:13](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-prompt-stats.tsx#L13) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 40 | `TQ-QUERY-006` | [apps/web/src/hooks/use-prompts-summary.tsx:21](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-prompts-summary.tsx#L21) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 41 | `TQ-QUERY-006` | [apps/web/src/hooks/use-query-fanout.tsx:23](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-query-fanout.tsx#L23) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 42 | `TQ-QUERY-006` | [apps/web/src/hooks/use-responses.tsx:23](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-responses.tsx#L23) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 43 | `TQ-QUERY-006` | [apps/web/src/hooks/use-share-of-voice.tsx:21](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-share-of-voice.tsx#L21) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 44 | `TQ-QUERY-012` | [apps/web/src/components/first-collection-status.tsx:11](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/first-collection-status.tsx#L11) | Cannot verify @tanstack/react-query#useQuery enabled |
| 45 | `TQ-QUERY-012` | [apps/web/src/components/not-found-page.tsx:13](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/not-found-page.tsx#L13) | Cannot verify @tanstack/react-query#useQuery enabled |
| 46 | `TQ-QUERY-012` | [apps/web/src/components/prompt-wizard.tsx:98](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/prompt-wizard.tsx#L98) | Cannot verify @tanstack/react-query#useQuery enabled |
| 47 | `TQ-QUERY-012` | [apps/web/src/components/search-analysis-panel.tsx:358](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/search-analysis-panel.tsx#L358) | Cannot verify @tanstack/react-query#useQuery enabled |
| 48 | `TQ-QUERY-012` | [apps/web/src/components/traffic-sources.tsx:64](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/traffic-sources.tsx#L64) | Cannot verify @tanstack/react-query#useQuery enabled |
| 49 | `TQ-QUERY-012` | [apps/web/src/components/traffic-sources.tsx:71](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/traffic-sources.tsx#L71) | Cannot verify @tanstack/react-query#useQuery enabled |
| 50 | `TQ-QUERY-012` | [apps/web/src/hooks/use-batch-chart-data.tsx:18](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-batch-chart-data.tsx#L18) | Cannot verify @tanstack/react-query#useQuery enabled |
| 51 | `TQ-QUERY-012` | [apps/web/src/hooks/use-brands.tsx:39](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-brands.tsx#L39) | Cannot verify @tanstack/react-query#useQuery enabled |
| 52 | `TQ-QUERY-012` | [apps/web/src/hooks/use-brands.tsx:67](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-brands.tsx#L67) | Cannot verify @tanstack/react-query#useQuery enabled |
| 53 | `TQ-QUERY-012` | [apps/web/src/hooks/use-dashboard-summary.tsx:14](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-dashboard-summary.tsx#L14) | Cannot verify @tanstack/react-query#useQuery enabled |
| 54 | `TQ-QUERY-012` | [apps/web/src/hooks/use-filtered-visibility.tsx:18](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-filtered-visibility.tsx#L18) | Cannot verify @tanstack/react-query#useQuery enabled |
| 55 | `TQ-QUERY-012` | [apps/web/src/hooks/use-opportunities.tsx:16](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-opportunities.tsx#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 56 | `TQ-QUERY-012` | [apps/web/src/hooks/use-polled-brand-job.ts:51](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-polled-brand-job.ts#L51) | Cannot verify @tanstack/react-query#useQuery enabled |
| 57 | `TQ-QUERY-012` | [apps/web/src/hooks/use-prompt-runs-only.tsx:19](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-prompt-runs-only.tsx#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 58 | `TQ-QUERY-012` | [apps/web/src/hooks/use-prompt-stats.tsx:13](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-prompt-stats.tsx#L13) | Cannot verify @tanstack/react-query#useQuery enabled |
| 59 | `TQ-QUERY-012` | [apps/web/src/hooks/use-prompts-summary.tsx:21](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-prompts-summary.tsx#L21) | Cannot verify @tanstack/react-query#useQuery enabled |
| 60 | `TQ-QUERY-012` | [apps/web/src/hooks/use-query-fanout.tsx:23](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-query-fanout.tsx#L23) | Cannot verify @tanstack/react-query#useQuery enabled |
| 61 | `TQ-QUERY-012` | [apps/web/src/hooks/use-responses.tsx:23](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-responses.tsx#L23) | Cannot verify @tanstack/react-query#useQuery enabled |
| 62 | `TQ-QUERY-012` | [apps/web/src/hooks/use-share-of-voice.tsx:21](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/hooks/use-share-of-voice.tsx#L21) | Cannot verify @tanstack/react-query#useQuery enabled |
| 63 | `TQ-QUERY-013` | [apps/web/src/integrations/tanstack-query/root-provider.tsx:6](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/integrations/tanstack-query/root-provider.tsx#L6) | A condition decides whether @tanstack/react-query#QueryClient runs |
| 64 | `TQ-QUERY-013` | [apps/web/src/integrations/tanstack-query/root-provider.tsx:7](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/integrations/tanstack-query/root-provider.tsx#L7) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 65 | `TQ-QUERY-014` | [apps/web/src/components/not-found-page.tsx:13](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/not-found-page.tsx#L13) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 66 | `TQ-QUERY-015` | [apps/web/src/components/not-found-page.tsx:13](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/not-found-page.tsx#L13) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 67 | `TQ-QUERY-016` | [apps/web/src/components/not-found-page.tsx:13](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/not-found-page.tsx#L13) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 68 | `TQ-QUERY-017` | [apps/web/src/components/not-found-page.tsx:13](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/not-found-page.tsx#L13) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 69 | `TQ-QUERY-019` | [apps/web/src/components/not-found-page.tsx:13](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/not-found-page.tsx#L13) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 70 | `TQ-ROUTER-004` | [apps/web/src/router.tsx:15](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/router.tsx#L15) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 71 | `TQ-ROUTER-008` | [apps/web/src/routes/\_authed.tsx:26](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/routes/_authed.tsx#L26) | A condition decides whether @tanstack/react-router#redirect runs |
| 72 | `TQ-ROUTER-008` | [apps/web/src/routes/\_authed/app/index.tsx:9](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/routes/_authed/app/index.tsx#L9) | A condition decides whether @tanstack/react-router#redirect runs |
| 73 | `TQ-ROUTER-008` | [apps/web/src/routes/\_authed/app/org/$org.tsx:14](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/routes/_authed/app/org/%24org.tsx#L14) | A condition decides whether @tanstack/react-router#redirect runs |
| 74 | `TQ-ROUTER-008` | [apps/web/src/routes/\_authed/app/org/$org/brand/$brand.tsx:65](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/routes/_authed/app/org/%24org/brand/%24brand.tsx#L65) | A condition decides whether @tanstack/react-router#redirect runs |
| 75 | `TQ-ROUTER-008` | [apps/web/src/routes/\_authed/setup.tsx:23](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/routes/_authed/setup.tsx#L23) | A condition decides whether @tanstack/react-router#redirect runs |
| 76 | `TQ-ROUTER-009` | [apps/web/src/routes/\_authed/app/org/$org.tsx:10](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/routes/_authed/app/org/%24org.tsx#L10) | A condition decides whether @tanstack/react-router#notFound runs |
| 77 | `TQ-ROUTER-009` | [apps/web/src/routes/\_authed/app/org/$org/brand/$brand.tsx:74](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/routes/_authed/app/org/%24org/brand/%24brand.tsx#L74) | A condition decides whether @tanstack/react-router#notFound runs |
| 78 | `TQ-ROUTER-009` | [apps/web/src/routes/\_authed/reports/render/$reportId.tsx:89](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/routes/_authed/reports/render/%24reportId.tsx#L89) | A condition decides whether @tanstack/react-router#notFound runs |
| 79 | `TQ-ROUTER-017` | [apps/web/src/components/app-sidebar.tsx:294](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/app-sidebar.tsx#L294) | Cannot verify @tanstack/react-router#Link preload |
| 80 | `TQ-ROUTER-017` | [apps/web/src/components/app-sidebar.tsx:303](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/app-sidebar.tsx#L303) | Cannot verify @tanstack/react-router#Link preload |
| 81 | `TQ-ROUTER-017` | [apps/web/src/components/nav-main.tsx:65](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/nav-main.tsx#L65) | Cannot verify @tanstack/react-router#Link preload |
| 82 | `TQ-ROUTER-017` | [apps/web/src/components/organization-directory.tsx:29](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/organization-directory.tsx#L29) | Cannot verify @tanstack/react-router#Link preload |
| 83 | `TQ-ROUTER-017` | [apps/web/src/components/organization-directory.tsx:43](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/components/organization-directory.tsx#L43) | Cannot verify @tanstack/react-router#Link preload |
| 84 | `TQ-ROUTER-017` | [apps/web/src/routes/\_authed/app/org/$org/settings/brands.tsx:28](https://github.com/BeatAPI/BeatGEO/blob/e6dfa4e71097d1a7a2a401463ddf10b49480b541/apps/web/src/routes/_authed/app/org/%24org/settings/brands.tsx#L28) | Cannot verify @tanstack/react-router#Link preload |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.5 | 0 | 504 | 0 | 3 |
| `@tanstack/react-query` | 5.104.1 | 0 | 266 | 45 | 0 |
| `pg` | 8.23.1 | 0 | 232 | 5 | 42 |
| `vitest` | 5.0.3 | 0 | 207 | 0 | 0 |
| `react` | 19.3.0 | 0 | 184 | 1 | 0 |
| `@tanstack/react-router` | 1.170.41 | 0 | 70 | 15 | 0 |
| `drizzle-orm` | 0.45.3 | 0 | 65 | 9 | 0 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 8 | 0 | 4 |
| `better-auth` | 1.7.7 | 0 | 4 | 3 | 2 |
| `pg-boss` | 12.36.0 | 0 | 7 | 1 | 0 |
| `jose` | 6.2.12 | 0 | 1 | 2 | 0 |
| `react-hook-form` | 7.89.0 | 0 | 0 | 2 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 1 | 0 |
| `playwright` | 1.63.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,548** | **84** | **51** |

<details>
<summary>Results by rule (75 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 3 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 2 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 1 | 2 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 33 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 12 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 6 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 3 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 5 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 11 | 0 | 0 |
| [`JOSE-004`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwe/flattened/encrypt.ts#L41-L44) | 0 | 0 | 2 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 37 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 37 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 37 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 0 | 37 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 37 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 37 | 0 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 5 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 5 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 5 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 5 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 37 | 0 | 0 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 4 | 1 | 0 |
| [`PGBOSS-002`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L12-L18) | 0 | 1 | 0 | 0 |
| [`PGBOSS-007`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L149-L157) | 0 | 1 | 0 | 0 |
| [`PGBOSS-008`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 8 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 24 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 46 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 98 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 45 | 1 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 18 | 17 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 16 | 19 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 3 | 2 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 34 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 45 | 1 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 34 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 34 | 1 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 34 | 1 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 10 | 5 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 4 | 3 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 39 | 6 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 14 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 6 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 73 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 28 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 97 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 3 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 119 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 16 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 58 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 309 | 0 | 3 |

</details>

## Not covered

- **No matching code.** The rules for `playwright`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 71 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@beatapi/beat-browser`, `@better-auth/api-key`, `@better-auth/cimd`, `@better-auth/core`, `@better-auth/mcp`, `@better-auth/oauth-provider`, `@biomejs/biome`, `@changesets/cli`, `@fontsource/geist-mono`, `@fontsource/geist-sans`, `@fontsource/inter`, `@fontsource/titan-one`, `@hookform/resolvers`, `@modelcontextprotocol/sdk`, `@mozilla/readability`, `@playwright/test`, `@redocly/cli`, `@scalar/api-reference-react`, `@storybook/addon-vitest`, `@storybook/react`, `@storybook/react-vite`, `@tabler/icons-react`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@takumi-rs/core`, `@takumi-rs/helpers`, `@tanstack/devtools-vite`, `@tanstack/react-devtools`, `@tanstack/react-query-devtools`, `@tanstack/react-router-ssr-query`, `@tanstack/react-start`, `@tanstack/react-virtual`, `@types/archiver`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@usebruno/cli`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `ajv`, `ajv-formats`, `archiver`, `auth`, `class-variance-authority`, `clsx`, `cmdk`, `commander`, `drizzle-kit`, `embedded-postgres`, `html2canvas-pro`, `knip`, `linkedom`, `lucide-react`, `nitro`, `png-to-ico`, `react-day-picker`, `react-icons`, `react-markdown`, `recharts`, `remark-gfm`, `rolldown`, `storybook`, `tailwind-merge`, `tslib`, `tsx`, `turbo`, `tw-animate-css`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/BeatAPI/BeatGEO.git
cd BeatGEO
git checkout e6dfa4e71097d1a7a2a401463ddf10b49480b541
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

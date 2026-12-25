# antoinersx/clawhost

The scan reported no problems. 44 of the 898 checks stayed open.

| | |
|---|---|
| Project | [antoinersx/clawhost](https://github.com/antoinersx/clawhost) |
| Commit | [`83adb0b`](https://github.com/antoinersx/clawhost/tree/83adb0ba3ba5797020efce06b01ee6f3a5ede138) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,040 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 898 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 468 | The code follows the rule |
| Open | 44 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 386 | The rule does not concern this place or the installed version |
| **Total** | **898** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [antoinersx__clawhost.csv](antoinersx__clawhost.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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
| 1 | `AWS-S3-004` | [apps/clawhostgo/scripts/publish-r2.ts:108](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/clawhostgo/scripts/publish-r2.ts#L108) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-005` | [apps/clawhostgo/scripts/publish-r2.ts:108](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/clawhostgo/scripts/publish-r2.ts#L108) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 3 | `RESEND-004` | [apps/api/src/services/resend/getResend.ts:6](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/api/src/services/resend/getResend.ts#L6) | Unresolved argument of resend#Resend |
| 4 | `TQ-QUERY-006` | [apps/mobile/src/hooks/useClaws.ts:9](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/mobile/src/hooks/useClaws.ts#L9) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 5 | `TQ-QUERY-006` | [apps/mobile/src/hooks/useProfile.ts:8](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/mobile/src/hooks/useProfile.ts#L8) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 6 | `TQ-QUERY-006` | [apps/web/src/hooks/useAdmin/useAdminStats.ts:6](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/useAdmin/useAdminStats.ts#L6) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 7 | `TQ-QUERY-006` | [apps/web/src/hooks/useAgents/useAdminAgents.ts:6](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/useAgents/useAdminAgents.ts#L6) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 8 | `TQ-QUERY-006` | [apps/web/src/hooks/useAgents/useAgentStars.ts:8](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/useAgents/useAgentStars.ts#L8) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 9 | `TQ-QUERY-006` | [apps/web/src/hooks/useAgents/useAgents.ts:6](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/useAgents/useAgents.ts#L6) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 10 | `TQ-QUERY-006` | [apps/web/src/hooks/useGitHubStars/useGitHubStars.ts:37](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/useGitHubStars/useGitHubStars.ts#L37) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 11 | `TQ-QUERY-006` | [apps/web/src/hooks/usePlans/useLocations.ts:6](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/usePlans/useLocations.ts#L6) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 12 | `TQ-QUERY-006` | [apps/web/src/hooks/usePlans/usePlanAvailability.ts:6](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/usePlans/usePlanAvailability.ts#L6) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 13 | `TQ-QUERY-006` | [apps/web/src/hooks/usePlans/useVolumePricing.ts:6](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/usePlans/useVolumePricing.ts#L6) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 14 | `TQ-QUERY-006` | [apps/web/src/hooks/useSSHKeys/useSSHKeys.ts:6](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/useSSHKeys/useSSHKeys.ts#L6) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 15 | `TQ-QUERY-006` | [apps/web/src/hooks/useUser/useProfile.ts:8](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/useUser/useProfile.ts#L8) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 16 | `TQ-QUERY-006` | [apps/web/src/hooks/useUser/useUserStats.ts:6](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/useUser/useUserStats.ts#L6) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 17 | `TQ-QUERY-012` | [apps/mobile/src/hooks/useBillingHistory.ts:7](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/mobile/src/hooks/useBillingHistory.ts#L7) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 18 | `TQ-QUERY-012` | [apps/mobile/src/hooks/useClaw.ts:7](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/mobile/src/hooks/useClaw.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 19 | `TQ-QUERY-012` | [apps/mobile/src/hooks/useClaws.ts:9](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/mobile/src/hooks/useClaws.ts#L9) | Cannot verify @tanstack/react-query#useQuery enabled |
| 20 | `TQ-QUERY-012` | [apps/mobile/src/hooks/useCredentials.ts:5](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/mobile/src/hooks/useCredentials.ts#L5) | Cannot verify @tanstack/react-query#useQuery enabled |
| 21 | `TQ-QUERY-012` | [apps/mobile/src/hooks/useDiagnostics.ts:7](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/mobile/src/hooks/useDiagnostics.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 22 | `TQ-QUERY-012` | [apps/mobile/src/hooks/useDiagnostics.ts:12](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/mobile/src/hooks/useDiagnostics.ts#L12) | Cannot verify @tanstack/react-query#useQuery enabled |
| 23 | `TQ-QUERY-012` | [apps/mobile/src/hooks/useFile.ts:9](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/mobile/src/hooks/useFile.ts#L9) | Cannot verify @tanstack/react-query#useQuery enabled |
| 24 | `TQ-QUERY-012` | [apps/mobile/src/hooks/useFiles.ts:7](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/mobile/src/hooks/useFiles.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 25 | `TQ-QUERY-012` | [apps/mobile/src/hooks/useLocations.ts:7](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/mobile/src/hooks/useLocations.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 26 | `TQ-QUERY-012` | [apps/mobile/src/hooks/usePlanAvailability.ts:7](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/mobile/src/hooks/usePlanAvailability.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 27 | `TQ-QUERY-012` | [apps/mobile/src/hooks/useProfile.ts:8](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/mobile/src/hooks/useProfile.ts#L8) | Cannot verify @tanstack/react-query#useQuery enabled |
| 28 | `TQ-QUERY-012` | [apps/mobile/src/hooks/useSSHKeys.ts:7](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/mobile/src/hooks/useSSHKeys.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 29 | `TQ-QUERY-012` | [apps/mobile/src/hooks/useUserStats.ts:7](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/mobile/src/hooks/useUserStats.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 30 | `TQ-QUERY-012` | [apps/mobile/src/hooks/useVersions.ts:7](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/mobile/src/hooks/useVersions.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 31 | `TQ-QUERY-012` | [apps/mobile/src/hooks/useVolumePricing.ts:7](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/mobile/src/hooks/useVolumePricing.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 32 | `TQ-QUERY-012` | [apps/web/src/components/dashboard/AgentDetailPanel.tsx:148](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/components/dashboard/AgentDetailPanel.tsx#L148) | Cannot verify @tanstack/react-query#useQuery enabled |
| 33 | `TQ-QUERY-012` | [apps/web/src/components/dashboard/AgentVersionsContent.tsx:83](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/components/dashboard/AgentVersionsContent.tsx#L83) | Cannot verify @tanstack/react-query#useQuery enabled |
| 34 | `TQ-QUERY-012` | [apps/web/src/hooks/useAdmin/useAdminUserDetail.ts:6](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/useAdmin/useAdminUserDetail.ts#L6) | Cannot verify @tanstack/react-query#useQuery enabled |
| 35 | `TQ-QUERY-012` | [apps/web/src/hooks/useAgents/useAdminAgents.ts:6](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/useAgents/useAdminAgents.ts#L6) | Cannot verify @tanstack/react-query#useQuery enabled |
| 36 | `TQ-QUERY-012` | [apps/web/src/hooks/useAgents/useAgentBilling.ts:6](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/useAgents/useAgentBilling.ts#L6) | Cannot verify @tanstack/react-query#useQuery enabled |
| 37 | `TQ-QUERY-012` | [apps/web/src/hooks/useAgents/useAgentDiagnostics.ts:9](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/useAgents/useAgentDiagnostics.ts#L9) | Cannot verify @tanstack/react-query#useQuery enabled |
| 38 | `TQ-QUERY-012` | [apps/web/src/hooks/useAgents/useAgentFile.ts:6](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/useAgents/useAgentFile.ts#L6) | Cannot verify @tanstack/react-query#useQuery enabled |
| 39 | `TQ-QUERY-012` | [apps/web/src/hooks/useAgents/useAgentFiles.ts:6](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/useAgents/useAgentFiles.ts#L6) | Cannot verify @tanstack/react-query#useQuery enabled |
| 40 | `TQ-QUERY-012` | [apps/web/src/hooks/useAgents/useAgentLogs.ts:9](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/useAgents/useAgentLogs.ts#L9) | Cannot verify @tanstack/react-query#useQuery enabled |
| 41 | `TQ-QUERY-012` | [apps/web/src/hooks/useAgents/useAgentMetrics.ts:9](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/useAgents/useAgentMetrics.ts#L9) | Cannot verify @tanstack/react-query#useQuery enabled |
| 42 | `TQ-QUERY-012` | [apps/web/src/hooks/useAgents/useAgentOverview.ts:9](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/useAgents/useAgentOverview.ts#L9) | Cannot verify @tanstack/react-query#useQuery enabled |
| 43 | `TQ-QUERY-012` | [apps/web/src/hooks/useAgents/useAgentVersion.ts:9](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/useAgents/useAgentVersion.ts#L9) | Cannot verify @tanstack/react-query#useQuery enabled |
| 44 | `TQ-QUERY-012` | [apps/web/src/hooks/useUser/useProfile.ts:8](https://github.com/antoinersx/clawhost/blob/83adb0ba3ba5797020efce06b01ee6f3a5ede138/apps/web/src/hooks/useUser/useProfile.ts#L8) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.100.1 | 0 | 417 | 41 | 0 |
| `react` | 18.3.1, 19.1.0 | 0 | 35 | 0 | 342 |
| `drizzle-orm` | 0.44.7 | 0 | 0 | 0 | 21 |
| `zustand` | 5.0.12 | 0 | 14 | 0 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 12 |
| `@aws-sdk/client-s3` | 3.1039.0 | 0 | 2 | 2 | 1 |
| `openai` | 6.34.0 | 0 | 0 | 0 | 4 |
| `vite` | 5.4.21 | 0 | 0 | 0 | 4 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 2 |
| `resend` | 6.12.2 | 0 | 0 | 1 | 0 |
| `hono` | 4.12.15 | 0 | 0 | 0 | 0 |
| `react-router` | 6.30.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **468** | **44** | **386** |

<details>
<summary>Results by rule (43 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 1 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 1 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 1 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 10 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 0 | 3 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 0 | 8 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 1 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 1 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 2 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 3 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 0 | 26 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 21 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 10 | 0 | 83 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 24 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 24 | 0 | 183 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 0 | 1 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 2 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 79 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 34 | 13 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 9 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 19 | 28 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 47 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 79 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 47 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 47 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 47 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 0 | 2 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 7 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 7 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `drizzle-orm` 0.44.7 (rules cover 0.x), `hono` 4.12.15 (rules cover 5.x), `openai` 6.34.0 (rules cover 7.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `react-router` 6.30.3 (rules cover 8.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 5.4.21 (rules cover 8.x), `vitest` 3.2.4 (rules cover 5.x).
- **No rule pack.** 107 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@codemirror/language`, `@codemirror/language-data`, `@codemirror/state`, `@codemirror/view`, `@electron-forge/cli`, `@electron-forge/maker-deb`, `@electron-forge/maker-dmg`, `@electron-forge/maker-squirrel`, `@electron-forge/maker-zip`, `@electron-forge/plugin-vite`, `@electron-forge/shared-types`, `@emoji-mart/data`, `@emoji-mart/react`, `@eslint/js`, `@lezer/common`, `@lezer/highlight`, `@lezer/lr`, `@mdx-js/rollup`, `@phosphor-icons/react`, `@polar-sh/sdk`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-tooltip`, `@react-email/components`, `@react-native-async-storage/async-storage`, `@react-navigation/bottom-tabs`, `@react-navigation/native`, `@react-navigation/native-stack`, `@remix-run/router`, `@resvg/resvg-js`, `@tailwindcss/typography`, `@tanstack/query-core`, `@testing-library/jest-dom`, `@types/bun`, `@types/canvas-confetti`, `@types/node`, `@types/node-forge`, `@types/react`, `@types/react-dom`, `@types/ssh2`, `@uiw/codemirror-themes`, `@uiw/react-codemirror`, `@xterm/addon-fit`, `@xterm/xterm`, `autoprefixer`, `babel-plugin-module-resolver`, `canvas-confetti`, `class-variance-authority`, `cloudflare`, `clsx`, `drizzle-kit`, `electron`, `eslint`, `eslint-config-prettier`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `expo`, `expo-auth-session`, `expo-blur`, `expo-clipboard`, `expo-crypto`, `expo-font`, `expo-linear-gradient`, `expo-status-bar`, `expo-web-browser`, `firebase`, `firebase-admin`, `framer-motion`, `globals`, `gray-matter`, `happy-dom`, `husky`, `knip`, `node-forge`, `node-pty`, `phosphor-react-native`, `postcss`, `postgres`, `prettier`, `prettier-plugin-tailwindcss`, `react-email`, `react-native`, `react-native-safe-area-context`, `react-native-screens`, `react-native-svg`, `react-router-dom`, `recharts`, `remark-frontmatter`, `remark-gfm`, `remark-mdx-frontmatter`, `satori`, `ssh2`, `tailwind-merge`, `tailwindcss-animate`, `tar`, `turbo`, `typescript`, `typescript-eslint`, `update-electron-app`, `vite-plugin-compression`, `wawoff2`, `web-vitals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/antoinersx/clawhost.git
cd clawhost
git checkout 83adb0ba3ba5797020efce06b01ee6f3a5ede138
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

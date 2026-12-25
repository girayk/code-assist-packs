# RhysSullivan/nextjs-mobile-app-template

The scan reported no problems. 78 of the 646 checks stayed open.

| | |
|---|---|
| Project | [RhysSullivan/nextjs-mobile-app-template](https://github.com/RhysSullivan/nextjs-mobile-app-template) |
| Commit | [`4364205`](https://github.com/RhysSullivan/nextjs-mobile-app-template/tree/43642058009a334ee130c4288a4c992ea88bd074) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 68 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 646 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 207 | The code follows the rule |
| Open | 78 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 361 | The rule does not concern this place or the installed version |
| **Total** | **646** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [RhysSullivan__nextjs-mobile-app-template.csv](RhysSullivan__nextjs-mobile-app-template.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 66 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 4 | Another function builds it. |
| The call cannot be followed | 4 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **78** | |

<details>
<summary>All 78 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/components/export/ExportScreen.tsx:46](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/components/export/ExportScreen.tsx#L46) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [src/components/goals/GoalsScreen.tsx:88](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/components/goals/GoalsScreen.tsx#L88) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [src/components/goals/GoalsScreen.tsx:89](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/components/goals/GoalsScreen.tsx#L89) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [src/components/goals/GoalsScreen.tsx:230](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/components/goals/GoalsScreen.tsx#L230) | Unresolved argument of date-fns#format |
| 5 | `DATEFNS-008` | [src/components/goals/GoalsScreen.tsx:231](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/components/goals/GoalsScreen.tsx#L231) | Unresolved argument of date-fns#format |
| 6 | `DATEFNS-008` | [src/components/history/HistoryScreen.tsx:77](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/components/history/HistoryScreen.tsx#L77) | Unresolved argument of date-fns#format |
| 7 | `DATEFNS-008` | [src/components/history/HistoryScreen.tsx:77](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/components/history/HistoryScreen.tsx#L77) | Unresolved argument of date-fns#format |
| 8 | `DATEFNS-008` | [src/components/shared/WhenPicker.tsx:32](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/components/shared/WhenPicker.tsx#L32) | A condition decides whether date-fns#format runs |
| 9 | `DATEFNS-008` | [src/components/shared/WhenPicker.tsx:33](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/components/shared/WhenPicker.tsx#L33) | A condition decides whether date-fns#format runs |
| 10 | `DATEFNS-008` | [src/components/today/TodayScreen.tsx:78](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/components/today/TodayScreen.tsx#L78) | Unresolved argument of date-fns#format |
| 11 | `DATEFNS-008` | [src/components/today/TodayScreen.tsx:79](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/components/today/TodayScreen.tsx#L79) | Unresolved argument of date-fns#format |
| 12 | `DATEFNS-008` | [src/lib/analytics.ts:44](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/lib/analytics.ts#L44) | A condition decides whether date-fns#format runs |
| 13 | `DATEFNS-009` | [src/lib/analytics.ts:42](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/lib/analytics.ts#L42) | A condition decides whether date-fns#parseISO runs |
| 14 | `DATEFNS-012` | [src/lib/analytics.ts:131](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/lib/analytics.ts#L131) | Cannot verify date-fns#eachDayOfInterval start, end |
| 15 | `NEXT-HANDLER-001` | [src/app/rpc/\[\[...rest\]\]/route.ts:13](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/app/rpc/%5B%5B...rest%5D%5D/route.ts#L13) | Unresolved result flow for DELETE |
| 16 | `NEXT-HANDLER-001` | [src/app/rpc/\[\[...rest\]\]/route.ts:13](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/app/rpc/%5B%5B...rest%5D%5D/route.ts#L13) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [src/app/rpc/\[\[...rest\]\]/route.ts:13](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/app/rpc/%5B%5B...rest%5D%5D/route.ts#L13) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [src/app/rpc/\[\[...rest\]\]/route.ts:13](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/app/rpc/%5B%5B...rest%5D%5D/route.ts#L13) | Unresolved result flow for PUT |
| 19 | `NEXT-ISR-001` | [src/app/rpc/\[\[...rest\]\]/route.ts:22](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/app/rpc/%5B%5B...rest%5D%5D/route.ts#L22) | Unresolved invocation target |
| 20 | `NEXT-ISR-001` | [src/app/rpc/\[\[...rest\]\]/route.ts:23](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/app/rpc/%5B%5B...rest%5D%5D/route.ts#L23) | Unresolved invocation target |
| 21 | `NEXT-ISR-001` | [src/app/rpc/\[\[...rest\]\]/route.ts:24](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/app/rpc/%5B%5B...rest%5D%5D/route.ts#L24) | Unresolved invocation target |
| 22 | `NEXT-ISR-001` | [src/app/rpc/\[\[...rest\]\]/route.ts:25](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/app/rpc/%5B%5B...rest%5D%5D/route.ts#L25) | Unresolved invocation target |
| 23 | `TQ-QUERY-001` | [src/hooks/useEvents.ts:14](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useEvents.ts#L14) | Unresolved argument of @tanstack/react-query#useQuery |
| 24 | `TQ-QUERY-001` | [src/hooks/useEvents.ts:18](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useEvents.ts#L18) | Unresolved argument of @tanstack/react-query#useQuery |
| 25 | `TQ-QUERY-001` | [src/hooks/useGoals.ts:13](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useGoals.ts#L13) | Unresolved argument of @tanstack/react-query#useQuery |
| 26 | `TQ-QUERY-002` | [src/app/providers.tsx:33](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/app/providers.tsx#L33) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 27 | `TQ-QUERY-006` | [src/hooks/useEvents.ts:14](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useEvents.ts#L14) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 28 | `TQ-QUERY-006` | [src/hooks/useEvents.ts:18](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useEvents.ts#L18) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 29 | `TQ-QUERY-006` | [src/hooks/useGoals.ts:13](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useGoals.ts#L13) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 30 | `TQ-QUERY-006` | [src/hooks/useProfile.ts:11](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useProfile.ts#L11) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 31 | `TQ-QUERY-006` | [src/hooks/useSchedule.ts:11](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useSchedule.ts#L11) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 32 | `TQ-QUERY-006` | [src/hooks/useTemplates.ts:13](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useTemplates.ts#L13) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 33 | `TQ-QUERY-012` | [src/hooks/useEvents.ts:14](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useEvents.ts#L14) | Cannot verify @tanstack/react-query#useQuery enabled |
| 34 | `TQ-QUERY-012` | [src/hooks/useEvents.ts:18](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useEvents.ts#L18) | Cannot verify @tanstack/react-query#useQuery enabled |
| 35 | `TQ-QUERY-012` | [src/hooks/useGoals.ts:13](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useGoals.ts#L13) | Cannot verify @tanstack/react-query#useQuery enabled |
| 36 | `TQ-QUERY-012` | [src/hooks/useProfile.ts:11](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useProfile.ts#L11) | Cannot verify @tanstack/react-query#useQuery enabled |
| 37 | `TQ-QUERY-012` | [src/hooks/useSchedule.ts:11](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useSchedule.ts#L11) | Cannot verify @tanstack/react-query#useQuery enabled |
| 38 | `TQ-QUERY-012` | [src/hooks/useTemplates.ts:13](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useTemplates.ts#L13) | Cannot verify @tanstack/react-query#useQuery enabled |
| 39 | `TQ-QUERY-014` | [src/hooks/useEvents.ts:14](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useEvents.ts#L14) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 40 | `TQ-QUERY-014` | [src/hooks/useEvents.ts:18](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useEvents.ts#L18) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 41 | `TQ-QUERY-014` | [src/hooks/useGoals.ts:13](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useGoals.ts#L13) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 42 | `TQ-QUERY-014` | [src/hooks/useProfile.ts:11](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useProfile.ts#L11) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 43 | `TQ-QUERY-014` | [src/hooks/useSchedule.ts:11](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useSchedule.ts#L11) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 44 | `TQ-QUERY-014` | [src/hooks/useTemplates.ts:13](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useTemplates.ts#L13) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 45 | `TQ-QUERY-015` | [src/hooks/useEvents.ts:14](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useEvents.ts#L14) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 46 | `TQ-QUERY-015` | [src/hooks/useEvents.ts:18](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useEvents.ts#L18) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 47 | `TQ-QUERY-015` | [src/hooks/useEvents.ts:26](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useEvents.ts#L26) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 48 | `TQ-QUERY-015` | [src/hooks/useEvents.ts:31](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useEvents.ts#L31) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 49 | `TQ-QUERY-015` | [src/hooks/useGoals.ts:13](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useGoals.ts#L13) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 50 | `TQ-QUERY-015` | [src/hooks/useGoals.ts:17](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useGoals.ts#L17) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 51 | `TQ-QUERY-015` | [src/hooks/useGoals.ts:24](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useGoals.ts#L24) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 52 | `TQ-QUERY-015` | [src/hooks/useGoals.ts:31](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useGoals.ts#L31) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 53 | `TQ-QUERY-015` | [src/hooks/useProfile.ts:11](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useProfile.ts#L11) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 54 | `TQ-QUERY-015` | [src/hooks/useProfile.ts:16](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useProfile.ts#L16) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 55 | `TQ-QUERY-015` | [src/hooks/useSchedule.ts:11](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useSchedule.ts#L11) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 56 | `TQ-QUERY-015` | [src/hooks/useSchedule.ts:16](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useSchedule.ts#L16) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 57 | `TQ-QUERY-015` | [src/hooks/useSchedule.ts:23](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useSchedule.ts#L23) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 58 | `TQ-QUERY-015` | [src/hooks/useTemplates.ts:13](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useTemplates.ts#L13) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 59 | `TQ-QUERY-015` | [src/hooks/useTemplates.ts:18](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useTemplates.ts#L18) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 60 | `TQ-QUERY-015` | [src/hooks/useTemplates.ts:25](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useTemplates.ts#L25) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 61 | `TQ-QUERY-016` | [src/hooks/useEvents.ts:14](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useEvents.ts#L14) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 62 | `TQ-QUERY-016` | [src/hooks/useEvents.ts:18](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useEvents.ts#L18) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 63 | `TQ-QUERY-016` | [src/hooks/useGoals.ts:13](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useGoals.ts#L13) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 64 | `TQ-QUERY-016` | [src/hooks/useProfile.ts:11](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useProfile.ts#L11) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 65 | `TQ-QUERY-016` | [src/hooks/useSchedule.ts:11](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useSchedule.ts#L11) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 66 | `TQ-QUERY-016` | [src/hooks/useTemplates.ts:13](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useTemplates.ts#L13) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 67 | `TQ-QUERY-017` | [src/hooks/useEvents.ts:14](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useEvents.ts#L14) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 68 | `TQ-QUERY-017` | [src/hooks/useEvents.ts:18](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useEvents.ts#L18) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 69 | `TQ-QUERY-017` | [src/hooks/useGoals.ts:13](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useGoals.ts#L13) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 70 | `TQ-QUERY-017` | [src/hooks/useProfile.ts:11](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useProfile.ts#L11) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 71 | `TQ-QUERY-017` | [src/hooks/useSchedule.ts:11](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useSchedule.ts#L11) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 72 | `TQ-QUERY-017` | [src/hooks/useTemplates.ts:13](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useTemplates.ts#L13) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 73 | `TQ-QUERY-019` | [src/hooks/useEvents.ts:14](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useEvents.ts#L14) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 74 | `TQ-QUERY-019` | [src/hooks/useEvents.ts:18](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useEvents.ts#L18) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 75 | `TQ-QUERY-019` | [src/hooks/useGoals.ts:13](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useGoals.ts#L13) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 76 | `TQ-QUERY-019` | [src/hooks/useProfile.ts:11](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useProfile.ts#L11) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 77 | `TQ-QUERY-019` | [src/hooks/useSchedule.ts:11](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useSchedule.ts#L11) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 78 | `TQ-QUERY-019` | [src/hooks/useTemplates.ts:13](https://github.com/RhysSullivan/nextjs-mobile-app-template/blob/43642058009a334ee130c4288a4c992ea88bd074/src/hooks/useTemplates.ts#L13) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.6 | 0 | 58 | 8 | 361 |
| `@tanstack/react-query` | 5.90.21 | 0 | 15 | 56 | 0 |
| `zod` | 4.3.6 | 0 | 64 | 0 | 0 |
| `react` | 19.2.3 | 0 | 52 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 18 | 14 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **207** | **78** | **361** |

<details>
<summary>Results by rule (48 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 17 | 12 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 1 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 1 | 0 | 0 |
| [`DATEFNS-012`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/eachDayOfInterval/index.ts#L60-L89) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 159 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 9 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 159 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 6 | 0 | 12 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 6 | 0 | 3 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 8 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 4 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 4 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 2 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 9 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 11 | 0 | 3 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 4 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 10 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 5 | 0 | 3 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 36 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 13 | 3 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 6 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 6 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 6 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 16 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 6 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 6 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 6 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 13 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 5 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 40 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@orpc/client`, `@orpc/server`, `@orpc/tanstack-query`, `@tailwindcss/postcss`, `@types/better-sqlite3`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/uuid`, `better-sqlite3`, `class-variance-authority`, `clsx`, `eslint`, `eslint-config-next`, `lucide-react`, `shadcn`, `tailwind-merge`, `tw-animate-css`, `typescript`, `uuid`, `web-haptics`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/RhysSullivan/nextjs-mobile-app-template.git
cd nextjs-mobile-app-template
git checkout 43642058009a334ee130c4288a4c992ea88bd074
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

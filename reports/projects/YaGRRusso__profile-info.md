# YaGRRusso/profile-info

The scan reported no problems. 107 of the 1,813 checks stayed open.

| | |
|---|---|
| Project | [YaGRRusso/profile-info](https://github.com/YaGRRusso/profile-info) |
| Commit | [`62a8f58`](https://github.com/YaGRRusso/profile-info/tree/62a8f584299a99eb07c78f4cf3200d13ba56b148) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 611 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,813 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 660 | The code follows the rule |
| Open | 107 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,046 | The rule does not concern this place or the installed version |
| **Total** | **1,813** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [YaGRRusso__profile-info.csv](YaGRRusso__profile-info.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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
| 1 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:43](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/api/src/app.module.ts#L43) | Unresolved numeric registration |
| 2 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:43](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/api/src/app.module.ts#L43) | Unresolved numeric registration |
| 3 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:43](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/api/src/app.module.ts#L43) | Unresolved numeric registration |
| 4 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:43](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/api/src/app.module.ts#L43) | Unresolved numeric registration |
| 5 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:43](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/api/src/app.module.ts#L43) | Unresolved numeric registration |
| 6 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:43](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/api/src/app.module.ts#L43) | Unresolved numeric registration |
| 7 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:43](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/api/src/app.module.ts#L43) | Unresolved numeric registration |
| 8 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:43](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/api/src/app.module.ts#L43) | Unresolved numeric registration |
| 9 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:43](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/api/src/app.module.ts#L43) | Unresolved numeric registration |
| 10 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:43](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/api/src/app.module.ts#L43) | Unresolved numeric registration |
| 11 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:43](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/api/src/app.module.ts#L43) | Unresolved numeric registration |
| 12 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:43](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/api/src/app.module.ts#L43) | Unresolved numeric registration |
| 13 | `REACT-013` | [apps/admin/src/hooks/custom/use-media-query.ts:18](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/custom/use-media-query.ts#L18) | Unresolved argument of react#useSyncExternalStore |
| 14 | `REACT-014` | [apps/admin/src/hooks/custom/use-media-query.ts:18](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/custom/use-media-query.ts#L18) | Unresolved argument of react#useSyncExternalStore |
| 15 | `REACT-DOM-001` | [apps/admin/src/main.tsx:69](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/main.tsx#L69) | A condition decides whether react-dom/client#default.createRoot runs |
| 16 | `TQ-FORM-016` | [apps/admin/src/forms/organization.tsx:243](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/forms/organization.tsx#L243) | A condition decides whether @tanstack/react-form#useForm runs |
| 17 | `TQ-QUERY-002` | [apps/admin/src/main.tsx:72](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/main.tsx#L72) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 18 | `TQ-QUERY-006` | [apps/admin/src/hooks/queries/api-tokens.ts:60](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/api-tokens.ts#L60) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 19 | `TQ-QUERY-006` | [apps/admin/src/hooks/queries/auth.ts:50](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/auth.ts#L50) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 20 | `TQ-QUERY-006` | [apps/admin/src/hooks/queries/courses.ts:84](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/courses.ts#L84) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 21 | `TQ-QUERY-006` | [apps/admin/src/hooks/queries/educations.ts:88](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/educations.ts#L88) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 22 | `TQ-QUERY-006` | [apps/admin/src/hooks/queries/experiences.ts:85](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/experiences.ts#L85) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 23 | `TQ-QUERY-006` | [apps/admin/src/hooks/queries/organizations.ts:114](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/organizations.ts#L114) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 24 | `TQ-QUERY-006` | [apps/admin/src/hooks/queries/organizations.ts:143](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/organizations.ts#L143) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 25 | `TQ-QUERY-006` | [apps/admin/src/hooks/queries/projects.ts:80](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/projects.ts#L80) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 26 | `TQ-QUERY-006` | [apps/admin/src/hooks/queries/skills.ts:104](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/skills.ts#L104) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 27 | `TQ-QUERY-006` | [apps/admin/src/hooks/queries/skills.ts:127](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/skills.ts#L127) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 28 | `TQ-QUERY-006` | [apps/admin/src/hooks/queries/users.ts:59](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/users.ts#L59) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 29 | `TQ-QUERY-008` | [apps/admin/src/hooks/queries/api-tokens.ts:60](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/api-tokens.ts#L60) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 30 | `TQ-QUERY-008` | [apps/admin/src/hooks/queries/courses.ts:84](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/courses.ts#L84) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 31 | `TQ-QUERY-008` | [apps/admin/src/hooks/queries/educations.ts:88](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/educations.ts#L88) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 32 | `TQ-QUERY-008` | [apps/admin/src/hooks/queries/experiences.ts:85](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/experiences.ts#L85) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 33 | `TQ-QUERY-008` | [apps/admin/src/hooks/queries/organizations.ts:114](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/organizations.ts#L114) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 34 | `TQ-QUERY-008` | [apps/admin/src/hooks/queries/organizations.ts:143](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/organizations.ts#L143) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 35 | `TQ-QUERY-008` | [apps/admin/src/hooks/queries/projects.ts:80](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/projects.ts#L80) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 36 | `TQ-QUERY-008` | [apps/admin/src/hooks/queries/skills.ts:104](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/skills.ts#L104) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 37 | `TQ-QUERY-008` | [apps/admin/src/hooks/queries/skills.ts:127](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/skills.ts#L127) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 38 | `TQ-QUERY-008` | [apps/admin/src/hooks/queries/users.ts:59](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/users.ts#L59) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 39 | `TQ-QUERY-012` | [apps/admin/src/hooks/queries/api-tokens.ts:60](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/api-tokens.ts#L60) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 40 | `TQ-QUERY-012` | [apps/admin/src/hooks/queries/auth.ts:50](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/auth.ts#L50) | Cannot verify @tanstack/react-query#useQuery enabled |
| 41 | `TQ-QUERY-012` | [apps/admin/src/hooks/queries/courses.ts:84](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/courses.ts#L84) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 42 | `TQ-QUERY-012` | [apps/admin/src/hooks/queries/educations.ts:88](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/educations.ts#L88) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 43 | `TQ-QUERY-012` | [apps/admin/src/hooks/queries/experiences.ts:85](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/experiences.ts#L85) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 44 | `TQ-QUERY-012` | [apps/admin/src/hooks/queries/organizations.ts:114](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/organizations.ts#L114) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 45 | `TQ-QUERY-012` | [apps/admin/src/hooks/queries/organizations.ts:143](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/organizations.ts#L143) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 46 | `TQ-QUERY-012` | [apps/admin/src/hooks/queries/projects.ts:80](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/projects.ts#L80) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 47 | `TQ-QUERY-012` | [apps/admin/src/hooks/queries/skills.ts:104](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/skills.ts#L104) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 48 | `TQ-QUERY-012` | [apps/admin/src/hooks/queries/skills.ts:127](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/skills.ts#L127) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 49 | `TQ-QUERY-012` | [apps/admin/src/hooks/queries/users.ts:59](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/users.ts#L59) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 50 | `TQ-QUERY-014` | [apps/admin/src/hooks/queries/api-tokens.ts:60](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/api-tokens.ts#L60) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 51 | `TQ-QUERY-014` | [apps/admin/src/hooks/queries/auth.ts:50](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/auth.ts#L50) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 52 | `TQ-QUERY-014` | [apps/admin/src/hooks/queries/courses.ts:84](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/courses.ts#L84) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 53 | `TQ-QUERY-014` | [apps/admin/src/hooks/queries/educations.ts:88](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/educations.ts#L88) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 54 | `TQ-QUERY-014` | [apps/admin/src/hooks/queries/experiences.ts:85](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/experiences.ts#L85) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 55 | `TQ-QUERY-014` | [apps/admin/src/hooks/queries/organizations.ts:114](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/organizations.ts#L114) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 56 | `TQ-QUERY-014` | [apps/admin/src/hooks/queries/organizations.ts:143](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/organizations.ts#L143) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 57 | `TQ-QUERY-014` | [apps/admin/src/hooks/queries/projects.ts:80](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/projects.ts#L80) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 58 | `TQ-QUERY-014` | [apps/admin/src/hooks/queries/skills.ts:104](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/skills.ts#L104) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 59 | `TQ-QUERY-014` | [apps/admin/src/hooks/queries/skills.ts:127](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/skills.ts#L127) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 60 | `TQ-QUERY-014` | [apps/admin/src/hooks/queries/users.ts:59](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/users.ts#L59) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 61 | `TQ-QUERY-015` | [apps/admin/src/hooks/queries/api-tokens.ts:60](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/api-tokens.ts#L60) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 62 | `TQ-QUERY-015` | [apps/admin/src/hooks/queries/auth.ts:50](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/auth.ts#L50) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 63 | `TQ-QUERY-015` | [apps/admin/src/hooks/queries/courses.ts:84](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/courses.ts#L84) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 64 | `TQ-QUERY-015` | [apps/admin/src/hooks/queries/educations.ts:88](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/educations.ts#L88) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 65 | `TQ-QUERY-015` | [apps/admin/src/hooks/queries/experiences.ts:85](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/experiences.ts#L85) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 66 | `TQ-QUERY-015` | [apps/admin/src/hooks/queries/organizations.ts:114](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/organizations.ts#L114) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 67 | `TQ-QUERY-015` | [apps/admin/src/hooks/queries/organizations.ts:143](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/organizations.ts#L143) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 68 | `TQ-QUERY-015` | [apps/admin/src/hooks/queries/projects.ts:80](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/projects.ts#L80) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 69 | `TQ-QUERY-015` | [apps/admin/src/hooks/queries/skills.ts:104](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/skills.ts#L104) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 70 | `TQ-QUERY-015` | [apps/admin/src/hooks/queries/skills.ts:127](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/skills.ts#L127) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 71 | `TQ-QUERY-015` | [apps/admin/src/hooks/queries/users.ts:59](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/users.ts#L59) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 72 | `TQ-QUERY-016` | [apps/admin/src/hooks/queries/api-tokens.ts:60](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/api-tokens.ts#L60) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 73 | `TQ-QUERY-016` | [apps/admin/src/hooks/queries/auth.ts:50](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/auth.ts#L50) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 74 | `TQ-QUERY-016` | [apps/admin/src/hooks/queries/courses.ts:84](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/courses.ts#L84) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 75 | `TQ-QUERY-016` | [apps/admin/src/hooks/queries/educations.ts:88](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/educations.ts#L88) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 76 | `TQ-QUERY-016` | [apps/admin/src/hooks/queries/experiences.ts:85](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/experiences.ts#L85) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 77 | `TQ-QUERY-016` | [apps/admin/src/hooks/queries/organizations.ts:114](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/organizations.ts#L114) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 78 | `TQ-QUERY-016` | [apps/admin/src/hooks/queries/organizations.ts:143](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/organizations.ts#L143) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 79 | `TQ-QUERY-016` | [apps/admin/src/hooks/queries/projects.ts:80](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/projects.ts#L80) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 80 | `TQ-QUERY-016` | [apps/admin/src/hooks/queries/skills.ts:104](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/skills.ts#L104) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 81 | `TQ-QUERY-016` | [apps/admin/src/hooks/queries/skills.ts:127](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/skills.ts#L127) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 82 | `TQ-QUERY-016` | [apps/admin/src/hooks/queries/users.ts:59](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/users.ts#L59) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 83 | `TQ-QUERY-017` | [apps/admin/src/hooks/queries/api-tokens.ts:60](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/api-tokens.ts#L60) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 84 | `TQ-QUERY-017` | [apps/admin/src/hooks/queries/auth.ts:50](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/auth.ts#L50) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 85 | `TQ-QUERY-017` | [apps/admin/src/hooks/queries/courses.ts:84](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/courses.ts#L84) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 86 | `TQ-QUERY-017` | [apps/admin/src/hooks/queries/educations.ts:88](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/educations.ts#L88) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 87 | `TQ-QUERY-017` | [apps/admin/src/hooks/queries/experiences.ts:85](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/experiences.ts#L85) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 88 | `TQ-QUERY-017` | [apps/admin/src/hooks/queries/organizations.ts:114](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/organizations.ts#L114) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 89 | `TQ-QUERY-017` | [apps/admin/src/hooks/queries/organizations.ts:143](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/organizations.ts#L143) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 90 | `TQ-QUERY-017` | [apps/admin/src/hooks/queries/projects.ts:80](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/projects.ts#L80) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 91 | `TQ-QUERY-017` | [apps/admin/src/hooks/queries/skills.ts:104](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/skills.ts#L104) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 92 | `TQ-QUERY-017` | [apps/admin/src/hooks/queries/skills.ts:127](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/skills.ts#L127) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 93 | `TQ-QUERY-017` | [apps/admin/src/hooks/queries/users.ts:59](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/users.ts#L59) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 94 | `TQ-QUERY-019` | [apps/admin/src/hooks/queries/api-tokens.ts:60](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/api-tokens.ts#L60) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 95 | `TQ-QUERY-019` | [apps/admin/src/hooks/queries/auth.ts:50](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/auth.ts#L50) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 96 | `TQ-QUERY-019` | [apps/admin/src/hooks/queries/courses.ts:84](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/courses.ts#L84) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 97 | `TQ-QUERY-019` | [apps/admin/src/hooks/queries/educations.ts:88](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/educations.ts#L88) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 98 | `TQ-QUERY-019` | [apps/admin/src/hooks/queries/experiences.ts:85](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/experiences.ts#L85) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 99 | `TQ-QUERY-019` | [apps/admin/src/hooks/queries/organizations.ts:114](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/organizations.ts#L114) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 100 | `TQ-QUERY-019` | [apps/admin/src/hooks/queries/organizations.ts:143](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/organizations.ts#L143) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 101 | `TQ-QUERY-019` | [apps/admin/src/hooks/queries/projects.ts:80](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/projects.ts#L80) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 102 | `TQ-QUERY-019` | [apps/admin/src/hooks/queries/skills.ts:104](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/skills.ts#L104) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 103 | `TQ-QUERY-019` | [apps/admin/src/hooks/queries/skills.ts:127](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/skills.ts#L127) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 104 | `TQ-QUERY-019` | [apps/admin/src/hooks/queries/users.ts:59](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/hooks/queries/users.ts#L59) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 105 | `TQ-ROUTER-004` | [apps/admin/src/main.tsx:47](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/main.tsx#L47) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 106 | `TQ-ROUTER-005` | [apps/admin/src/main.tsx:75](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/main.tsx#L75) | Cannot verify @tanstack/react-router#RouterProvider router |
| 107 | `TQ-ROUTER-017` | [apps/admin/src/routes/\_authenticated/-components/menu-link.tsx:12](https://github.com/YaGRRusso/profile-info/blob/62a8f584299a99eb07c78f4cf3200d13ba56b148/apps/admin/src/routes/_authenticated/-components/menu-link.tsx#L12) | Cannot verify @tanstack/react-router#Link preload |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 11.1.28 | 0 | 0 | 0 | 713 |
| `@tanstack/react-query` | 5.101.4 | 0 | 143 | 88 | 0 |
| `zod` | 4.4.3 | 0 | 229 | 0 | 0 |
| `react` | 19.2.8 | 0 | 146 | 2 | 0 |
| `react-i18next` | 17.0.11 | 0 | 0 | 0 | 132 |
| `supertest` | 7.2.2 | 0 | 64 | 0 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 57 |
| `@tanstack/react-form` | 1.33.2 | 0 | 50 | 1 | 0 |
| `@nestjs/mongoose` | 11.0.4 | 0 | 0 | 0 | 40 |
| `@nestjs/graphql` | 13.4.2 | 0 | 0 | 0 | 35 |
| `@nestjs/testing` | 11.1.28 | 0 | 0 | 0 | 29 |
| `@nestjs/event-emitter` | 3.1.0 | 0 | 0 | 0 | 17 |
| `@nestjs/throttler` | 6.5.0 | 0 | 3 | 12 | 0 |
| `@tanstack/react-router` | 1.170.18 | 0 | 9 | 3 | 0 |
| `@vitejs/plugin-react` | 6.0.4 | 0 | 5 | 0 | 2 |
| `zustand` | 5.0.14 | 0 | 7 | 0 | 0 |
| `@nestjs/config` | 4.0.4 | 0 | 0 | 0 | 6 |
| `@nestjs/cache-manager` | 3.1.3 | 0 | 0 | 0 | 4 |
| `@nestjs/jwt` | 11.0.2 | 0 | 0 | 0 | 4 |
| `@nestjs/passport` | 11.0.5 | 0 | 0 | 0 | 2 |
| `i18next` | 26.3.6 | 0 | 0 | 0 | 2 |
| `@apollo/server` | 5.5.1 | 0 | 0 | 0 | 1 |
| `@nestjs/cli` | 11.0.24 | 0 | 0 | 0 | 1 |
| `graphql` | 16.14.2 | 0 | 0 | 0 | 1 |
| `mongoose` | 9.8.0 | 0 | 1 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 1 | 0 |
| `resend` | 6.18.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.1.5 | 0 | 1 | 0 | 0 |
| `@nestjs/terminus` | 11.1.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **660** | **107** | **1,046** |

<details>
<summary>Results by rule (110 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 0 | 0 | 1 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 0 | 0 | 1 |
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 1 | 0 | 0 |
| [`NEST-CACHE-001`](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/interceptors/cache.interceptor.ts#L77-L110) | 0 | 0 | 0 | 4 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 2 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 2 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 2 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 4 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 113 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 113 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 0 | 0 | 17 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 2 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 2 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 0 | 2 |
| [`NEST-GQL-001`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/register-enum-type.factory.ts#L50-L66) | 0 | 0 | 0 | 16 |
| [`NEST-GQL-004`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115) | 0 | 0 | 0 | 18 |
| [`NEST-GQL-006`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L129-L148) | 0 | 0 | 0 | 1 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 72 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 72 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 72 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 72 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 72 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 73 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 4 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 21 |
| [`NEST-MONGOOSE-001`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L87) | 0 | 0 | 0 | 8 |
| [`NEST-MONGOOSE-002`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44) | 0 | 0 | 0 | 8 |
| [`NEST-MONGOOSE-004`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose-core.module.ts#L105-L111) | 0 | 0 | 0 | 2 |
| [`NEST-MONGOOSE-005`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14) | 0 | 0 | 0 | 8 |
| [`NEST-MONGOOSE-006`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/factories/definitions.factory.ts#L18-L23) | 0 | 0 | 0 | 14 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 0 | 2 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 8 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 0 | 2 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 0 | 2 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 0 | 2 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 0 | 2 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 0 | 4 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 25 |
| [`NEST-THROTTLE-001`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.guard.ts#L328-L349) | 0 | 0 | 12 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 1 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 12 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 39 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 94 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 131 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 9 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 28 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 9 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 17 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 19 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 19 | 0 | 0 |
| [`TQ-FORM-016`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/types.ts#L162-L175) | 0 | 12 | 1 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 72 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 11 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 0 | 10 | 0 |
| [`TQ-QUERY-010`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L23-L26) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 11 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 11 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 61 | 11 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 11 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 11 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 11 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 5 | 1 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 8 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 48 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 0 | 0 | 1 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 6 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 43 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 19 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 26 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 135 | 0 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.1 (rules cover 6.x), `@nestjs/cache-manager` 3.1.3 (rules cover 12.x), `@nestjs/cli` 11.0.24 (rules cover 12.x), `@nestjs/config` 4.0.4 (rules cover 12.x), `@nestjs/core` 11.1.28 (rules cover 12.x), `@nestjs/event-emitter` 3.1.0 (rules cover 12.x), `@nestjs/graphql` 13.4.2 (rules cover 14.x), `@nestjs/jwt` 11.0.2 (rules cover 12.x), `@nestjs/mongoose` 11.0.4 (rules cover 12.x), `@nestjs/passport` 11.0.5 (rules cover 12.x), `@nestjs/terminus` 11.1.1 (rules cover 12.x), `@nestjs/testing` 11.1.28 (rules cover 12.x), `@tanstack/react-table` 8.21.3 (rules cover 9.x), `graphql` 16.14.2 (rules cover 17.x), `i18next` 26.3.6 (rules cover 27.x), `react-i18next` 17.0.11 (rules cover 18.x).
- **No matching code.** The rules for `rxjs`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 72 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@0no-co/graphqlsp`, `@as-integrations/express5`, `@biomejs/biome`, `@dnd-kit/react`, `@faker-js/faker`, `@graphql-codegen/cli`, `@graphql-codegen/schema-ast`, `@graphql-codegen/typed-document-node`, `@graphql-codegen/typescript`, `@graphql-codegen/typescript-operations`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@openrouter/sdk`, `@parcel/watcher`, `@phosphor-icons/react`, `@radix-ui/react-popover`, `@sentry/nestjs`, `@tailwindcss/vite`, `@tanstack/router-plugin`, `@tavily/core`, `@types/express`, `@types/jest`, `@types/lodash`, `@types/mime-types`, `@types/morgan`, `@types/node`, `@types/passport-jwt`, `@types/pdfkit`, `@types/react`, `@types/react-dom`, `@types/supertest`, `bcryptjs`, `cache-manager`, `cacheable`, `chalk`, `class-transformer`, `class-validator`, `clsx`, `concurrently`, `daisyui`, `dataloader`, `dayjs`, `globals`, `husky`, `i18next-browser-languagedetector`, `jest`, `lint-staged`, `lodash`, `mime-types`, `mongodb-memory-server`, `morgan`, `nestjs-i18n`, `nuqs`, `p-limit`, `passport-headerapikey`, `passport-jwt`, `pdfkit`, `prettier`, `react-json-view-lite`, `recharts`, `reflect-metadata`, `sonner`, `source-map-support`, `tailwind-merge`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `ultracite`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/YaGRRusso/profile-info.git
cd profile-info
git checkout 62a8f584299a99eb07c78f4cf3200d13ba56b148
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

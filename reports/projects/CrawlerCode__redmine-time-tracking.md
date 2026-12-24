# CrawlerCode/redmine-time-tracking

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [CrawlerCode/redmine-time-tracking](https://github.com/CrawlerCode/redmine-time-tracking), "Start-stop timer for Redmine" |
| Commit | [`28d7641`](https://github.com/CrawlerCode/redmine-time-tracking/tree/28d76414df9124ab730748b82af66e54e3ead3da) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 178 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 409 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 253 | The code follows the rule |
| Open | 153 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **409** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CrawlerCode__redmine-time-tracking.csv](CrawlerCode__redmine-time-tracking.csv).

## Findings

### 1. Warning: `TQ-FORM-014`, 1 place

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.29.1 |
| Review | Not reviewed |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>The place</summary>

- [src/routes/settings.tsx:302](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/routes/settings.tsx#L302)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 153 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **153** | |

<details>
<summary>All 153 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/components/time-entry/TimeEntryWeekOverview.tsx:63](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/components/time-entry/TimeEntryWeekOverview.tsx#L63) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-009` | [src/components/issue/IssueInfoTooltip.tsx:66](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/components/issue/IssueInfoTooltip.tsx#L66) | Unresolved argument of date-fns#parseISO |
| 3 | `DATEFNS-009` | [src/components/issue/IssueInfoTooltip.tsx:72](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/components/issue/IssueInfoTooltip.tsx#L72) | Unresolved argument of date-fns#parseISO |
| 4 | `DATEFNS-009` | [src/components/issue/VersionTooltip.tsx:29](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/components/issue/VersionTooltip.tsx#L29) | Unresolved argument of date-fns#parseISO |
| 5 | `DATEFNS-009` | [src/components/issue/VersionTooltip.tsx:42](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/components/issue/VersionTooltip.tsx#L42) | Unresolved argument of date-fns#parseISO |
| 6 | `DATEFNS-009` | [src/components/issue/form/IssueForm.tsx:105](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/components/issue/form/IssueForm.tsx#L105) | Unresolved argument of date-fns#parseISO |
| 7 | `DATEFNS-009` | [src/components/issue/form/IssueForm.tsx:106](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/components/issue/form/IssueForm.tsx#L106) | Unresolved argument of date-fns#parseISO |
| 8 | `DATEFNS-009` | [src/components/time-entry/EditTimeEntryModal.tsx:60](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/components/time-entry/EditTimeEntryModal.tsx#L60) | Unresolved argument of date-fns#parseISO |
| 9 | `DATEFNS-009` | [src/routes/time.tsx:27](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/routes/time.tsx#L27) | Unresolved argument of date-fns#parseISO |
| 10 | `DATEFNS-010` | [src/components/time-entry/TimeEntryWeekOverview.tsx:31](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/components/time-entry/TimeEntryWeekOverview.tsx#L31) | Unresolved argument of date-fns#addDays |
| 11 | `REACT-022` | [src/components/form/HoursField.tsx:59](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/components/form/HoursField.tsx#L59) | Unresolved argument of react#useEffectEvent |
| 12 | `REACT-022` | [src/components/general/SidebarScrollspy.tsx:84](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/components/general/SidebarScrollspy.tsx#L84) | Unresolved argument of react#useEffectEvent |
| 13 | `REACT-022` | [src/components/timer/timer/TimerNameField.tsx:13](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/components/timer/timer/TimerNameField.tsx#L13) | Unresolved argument of react#useEffectEvent |
| 14 | `TQ-FORM-006` | [src/hooks/useAppForm.ts:17](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/hooks/useAppForm.ts#L17) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 15 | `TQ-QUERY-001` | [src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts:9](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts#L9) | Unresolved argument of @tanstack/react-query#useQuery |
| 16 | `TQ-QUERY-001` | [src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts:10](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts#L10) | Unresolved argument of @tanstack/react-query#useQuery |
| 17 | `TQ-QUERY-001` | [src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts:9](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts#L9) | Unresolved argument of @tanstack/react-query#useQuery |
| 18 | `TQ-QUERY-001` | [src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts:10](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts#L10) | Unresolved argument of @tanstack/react-query#useQuery |
| 19 | `TQ-QUERY-001` | [src/hooks/useStorage.ts:42](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/hooks/useStorage.ts#L42) | Unresolved argument of @tanstack/react-query#useQuery |
| 20 | `TQ-QUERY-003` | [src/hooks/useStorage.ts:73](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/hooks/useStorage.ts#L73) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 21 | `TQ-QUERY-006` | [src/api/redmine/hooks/useRedmineCurrentUser.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineCurrentUser.ts#L8) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 22 | `TQ-QUERY-006` | [src/api/redmine/hooks/useRedmineIssue.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssue.ts#L8) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 23 | `TQ-QUERY-006` | [src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts:12](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts#L12) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 24 | `TQ-QUERY-006` | [src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts:19](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 25 | `TQ-QUERY-006` | [src/api/redmine/hooks/useRedmineIssuePriorities.ts:17](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssuePriorities.ts#L17) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 26 | `TQ-QUERY-006` | [src/api/redmine/hooks/useRedmineIssueStatuses.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueStatuses.ts#L8) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 27 | `TQ-QUERY-006` | [src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts:28](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts#L28) | Cannot verify @tanstack/react-query#infiniteQueryOptions queryKey |
| 28 | `TQ-QUERY-006` | [src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts:56](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts#L56) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 29 | `TQ-QUERY-006` | [src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts:104](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts#L104) | Cannot verify @tanstack/react-query#useSuspenseInfiniteQuery queryKey |
| 30 | `TQ-QUERY-006` | [src/api/redmine/hooks/useRedmineProject.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProject.ts#L8) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 31 | `TQ-QUERY-006` | [src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts:9](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts#L9) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 32 | `TQ-QUERY-006` | [src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts:10](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts#L10) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 33 | `TQ-QUERY-006` | [src/api/redmine/hooks/useRedmineProjectMembers.ts:26](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectMembers.ts#L26) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 34 | `TQ-QUERY-006` | [src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts:9](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts#L9) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 35 | `TQ-QUERY-006` | [src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts:10](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts#L10) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 36 | `TQ-QUERY-006` | [src/api/redmine/hooks/useRedmineProjectVersions.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectVersions.ts#L8) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 37 | `TQ-QUERY-006` | [src/hooks/useStorage.ts:42](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/hooks/useStorage.ts#L42) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 38 | `TQ-QUERY-006` | [src/hooks/useStorage.ts:73](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/hooks/useStorage.ts#L73) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 39 | `TQ-QUERY-007` | [src/api/redmine/hooks/useRedmineIssuePriorities.ts:39](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssuePriorities.ts#L39) | Cannot verify @tanstack/react-query#useSuspenseQueries queries |
| 40 | `TQ-QUERY-007` | [src/api/redmine/hooks/useRedmineMultipleProjectVersions.ts:18](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineMultipleProjectVersions.ts#L18) | Cannot verify @tanstack/react-query#useSuspenseQueries queries |
| 41 | `TQ-QUERY-008` | [src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts:28](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts#L28) | Cannot verify @tanstack/react-query#infiniteQueryOptions getNextPageParam |
| 42 | `TQ-QUERY-008` | [src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts:56](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts#L56) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 43 | `TQ-QUERY-008` | [src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts:104](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts#L104) | Cannot verify @tanstack/react-query#useSuspenseInfiniteQuery getNextPageParam |
| 44 | `TQ-QUERY-012` | [src/api/redmine/hooks/useRedmineCurrentUser.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineCurrentUser.ts#L8) | Cannot verify @tanstack/react-query#useQuery enabled |
| 45 | `TQ-QUERY-012` | [src/api/redmine/hooks/useRedmineIssue.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssue.ts#L8) | Cannot verify @tanstack/react-query#useQuery enabled |
| 46 | `TQ-QUERY-012` | [src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts:12](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts#L12) | Cannot verify @tanstack/react-query#useQuery enabled |
| 47 | `TQ-QUERY-012` | [src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts:19](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 48 | `TQ-QUERY-012` | [src/api/redmine/hooks/useRedmineIssuePriorities.ts:17](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssuePriorities.ts#L17) | Cannot verify @tanstack/react-query#useQuery enabled |
| 49 | `TQ-QUERY-012` | [src/api/redmine/hooks/useRedmineIssueStatuses.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueStatuses.ts#L8) | Cannot verify @tanstack/react-query#useQuery enabled |
| 50 | `TQ-QUERY-012` | [src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts:56](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts#L56) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 51 | `TQ-QUERY-012` | [src/api/redmine/hooks/useRedmineProject.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProject.ts#L8) | Cannot verify @tanstack/react-query#useQuery enabled |
| 52 | `TQ-QUERY-012` | [src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts:9](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts#L9) | Cannot verify @tanstack/react-query#useQuery enabled |
| 53 | `TQ-QUERY-012` | [src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts:10](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts#L10) | Cannot verify @tanstack/react-query#useQuery enabled |
| 54 | `TQ-QUERY-012` | [src/api/redmine/hooks/useRedmineProjectMembers.ts:26](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectMembers.ts#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 55 | `TQ-QUERY-012` | [src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts:9](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts#L9) | Cannot verify @tanstack/react-query#useQuery enabled |
| 56 | `TQ-QUERY-012` | [src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts:10](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts#L10) | Cannot verify @tanstack/react-query#useQuery enabled |
| 57 | `TQ-QUERY-012` | [src/api/redmine/hooks/useRedmineProjectVersions.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectVersions.ts#L8) | Cannot verify @tanstack/react-query#useQuery enabled |
| 58 | `TQ-QUERY-012` | [src/hooks/useStorage.ts:42](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/hooks/useStorage.ts#L42) | Cannot verify @tanstack/react-query#useQuery enabled |
| 59 | `TQ-QUERY-014` | [src/api/redmine/hooks/useRedmineCurrentUser.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineCurrentUser.ts#L8) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 60 | `TQ-QUERY-014` | [src/api/redmine/hooks/useRedmineIssue.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssue.ts#L8) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 61 | `TQ-QUERY-014` | [src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts:12](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts#L12) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 62 | `TQ-QUERY-014` | [src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts:19](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts#L19) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 63 | `TQ-QUERY-014` | [src/api/redmine/hooks/useRedmineIssuePriorities.ts:17](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssuePriorities.ts#L17) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 64 | `TQ-QUERY-014` | [src/api/redmine/hooks/useRedmineIssueStatuses.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueStatuses.ts#L8) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 65 | `TQ-QUERY-014` | [src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts:28](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts#L28) | Cannot verify @tanstack/react-query#infiniteQueryOptions onSuccess, onError, onSettled |
| 66 | `TQ-QUERY-014` | [src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts:56](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts#L56) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 67 | `TQ-QUERY-014` | [src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts:104](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts#L104) | Cannot verify @tanstack/react-query#useSuspenseInfiniteQuery onSuccess, onError, onSettled |
| 68 | `TQ-QUERY-014` | [src/api/redmine/hooks/useRedmineProject.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProject.ts#L8) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 69 | `TQ-QUERY-014` | [src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts:9](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts#L9) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 70 | `TQ-QUERY-014` | [src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts:10](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts#L10) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 71 | `TQ-QUERY-014` | [src/api/redmine/hooks/useRedmineProjectMembers.ts:26](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectMembers.ts#L26) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 72 | `TQ-QUERY-014` | [src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts:9](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts#L9) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 73 | `TQ-QUERY-014` | [src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts:10](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts#L10) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 74 | `TQ-QUERY-014` | [src/api/redmine/hooks/useRedmineProjectVersions.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectVersions.ts#L8) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 75 | `TQ-QUERY-014` | [src/hooks/useStorage.ts:42](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/hooks/useStorage.ts#L42) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 76 | `TQ-QUERY-014` | [src/hooks/useStorage.ts:73](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/hooks/useStorage.ts#L73) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 77 | `TQ-QUERY-015` | [src/api/redmine/hooks/useRedmineCurrentUser.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineCurrentUser.ts#L8) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 78 | `TQ-QUERY-015` | [src/api/redmine/hooks/useRedmineIssue.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssue.ts#L8) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 79 | `TQ-QUERY-015` | [src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts:12](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts#L12) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 80 | `TQ-QUERY-015` | [src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts:19](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts#L19) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 81 | `TQ-QUERY-015` | [src/api/redmine/hooks/useRedmineIssuePriorities.ts:17](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssuePriorities.ts#L17) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 82 | `TQ-QUERY-015` | [src/api/redmine/hooks/useRedmineIssueStatuses.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueStatuses.ts#L8) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 83 | `TQ-QUERY-015` | [src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts:56](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts#L56) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 84 | `TQ-QUERY-015` | [src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts:104](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts#L104) | Cannot verify @tanstack/react-query#useSuspenseInfiniteQuery useErrorBoundary |
| 85 | `TQ-QUERY-015` | [src/api/redmine/hooks/useRedmineProject.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProject.ts#L8) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 86 | `TQ-QUERY-015` | [src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts:9](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts#L9) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 87 | `TQ-QUERY-015` | [src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts:10](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts#L10) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 88 | `TQ-QUERY-015` | [src/api/redmine/hooks/useRedmineProjectMembers.ts:26](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectMembers.ts#L26) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 89 | `TQ-QUERY-015` | [src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts:9](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts#L9) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 90 | `TQ-QUERY-015` | [src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts:10](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts#L10) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 91 | `TQ-QUERY-015` | [src/api/redmine/hooks/useRedmineProjectVersions.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectVersions.ts#L8) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 92 | `TQ-QUERY-015` | [src/hooks/useStorage.ts:42](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/hooks/useStorage.ts#L42) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 93 | `TQ-QUERY-015` | [src/hooks/useStorage.ts:73](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/hooks/useStorage.ts#L73) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 94 | `TQ-QUERY-016` | [src/api/redmine/hooks/useRedmineCurrentUser.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineCurrentUser.ts#L8) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 95 | `TQ-QUERY-016` | [src/api/redmine/hooks/useRedmineIssue.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssue.ts#L8) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 96 | `TQ-QUERY-016` | [src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts:12](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts#L12) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 97 | `TQ-QUERY-016` | [src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts:19](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts#L19) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 98 | `TQ-QUERY-016` | [src/api/redmine/hooks/useRedmineIssuePriorities.ts:17](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssuePriorities.ts#L17) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 99 | `TQ-QUERY-016` | [src/api/redmine/hooks/useRedmineIssueStatuses.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueStatuses.ts#L8) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 100 | `TQ-QUERY-016` | [src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts:28](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts#L28) | Cannot verify @tanstack/react-query#infiniteQueryOptions cacheTime |
| 101 | `TQ-QUERY-016` | [src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts:56](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts#L56) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 102 | `TQ-QUERY-016` | [src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts:104](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts#L104) | Cannot verify @tanstack/react-query#useSuspenseInfiniteQuery cacheTime |
| 103 | `TQ-QUERY-016` | [src/api/redmine/hooks/useRedmineProject.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProject.ts#L8) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 104 | `TQ-QUERY-016` | [src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts:9](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts#L9) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 105 | `TQ-QUERY-016` | [src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts:10](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts#L10) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 106 | `TQ-QUERY-016` | [src/api/redmine/hooks/useRedmineProjectMembers.ts:26](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectMembers.ts#L26) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 107 | `TQ-QUERY-016` | [src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts:9](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts#L9) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 108 | `TQ-QUERY-016` | [src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts:10](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts#L10) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 109 | `TQ-QUERY-016` | [src/api/redmine/hooks/useRedmineProjectVersions.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectVersions.ts#L8) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 110 | `TQ-QUERY-016` | [src/hooks/useStorage.ts:42](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/hooks/useStorage.ts#L42) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 111 | `TQ-QUERY-016` | [src/hooks/useStorage.ts:73](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/hooks/useStorage.ts#L73) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 112 | `TQ-QUERY-017` | [src/api/redmine/hooks/useRedmineCurrentUser.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineCurrentUser.ts#L8) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 113 | `TQ-QUERY-017` | [src/api/redmine/hooks/useRedmineIssue.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssue.ts#L8) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 114 | `TQ-QUERY-017` | [src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts:12](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts#L12) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 115 | `TQ-QUERY-017` | [src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts:19](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts#L19) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 116 | `TQ-QUERY-017` | [src/api/redmine/hooks/useRedmineIssuePriorities.ts:17](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssuePriorities.ts#L17) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 117 | `TQ-QUERY-017` | [src/api/redmine/hooks/useRedmineIssueStatuses.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueStatuses.ts#L8) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 118 | `TQ-QUERY-017` | [src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts:28](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts#L28) | Cannot verify @tanstack/react-query#infiniteQueryOptions keepPreviousData |
| 119 | `TQ-QUERY-017` | [src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts:56](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts#L56) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 120 | `TQ-QUERY-017` | [src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts:104](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts#L104) | Cannot verify @tanstack/react-query#useSuspenseInfiniteQuery keepPreviousData |
| 121 | `TQ-QUERY-017` | [src/api/redmine/hooks/useRedmineProject.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProject.ts#L8) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 122 | `TQ-QUERY-017` | [src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts:9](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts#L9) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 123 | `TQ-QUERY-017` | [src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts:10](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts#L10) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 124 | `TQ-QUERY-017` | [src/api/redmine/hooks/useRedmineProjectMembers.ts:26](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectMembers.ts#L26) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 125 | `TQ-QUERY-017` | [src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts:9](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts#L9) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 126 | `TQ-QUERY-017` | [src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts:10](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts#L10) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 127 | `TQ-QUERY-017` | [src/api/redmine/hooks/useRedmineProjectVersions.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectVersions.ts#L8) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 128 | `TQ-QUERY-017` | [src/hooks/useStorage.ts:42](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/hooks/useStorage.ts#L42) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 129 | `TQ-QUERY-017` | [src/hooks/useStorage.ts:73](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/hooks/useStorage.ts#L73) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 130 | `TQ-QUERY-019` | [src/api/redmine/hooks/useRedmineCurrentUser.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineCurrentUser.ts#L8) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 131 | `TQ-QUERY-019` | [src/api/redmine/hooks/useRedmineIssue.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssue.ts#L8) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 132 | `TQ-QUERY-019` | [src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts:12](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts#L12) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 133 | `TQ-QUERY-019` | [src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts:19](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueAllowedStatuses.ts#L19) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 134 | `TQ-QUERY-019` | [src/api/redmine/hooks/useRedmineIssuePriorities.ts:17](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssuePriorities.ts#L17) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 135 | `TQ-QUERY-019` | [src/api/redmine/hooks/useRedmineIssueStatuses.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineIssueStatuses.ts#L8) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 136 | `TQ-QUERY-019` | [src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts:28](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts#L28) | Cannot verify @tanstack/react-query#infiniteQueryOptions isDataEqual |
| 137 | `TQ-QUERY-019` | [src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts:56](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedminePaginatedInfiniteQuery.ts#L56) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 138 | `TQ-QUERY-019` | [src/api/redmine/hooks/useRedmineProject.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProject.ts#L8) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 139 | `TQ-QUERY-019` | [src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts:9](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts#L9) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 140 | `TQ-QUERY-019` | [src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts:10](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectIssueTrackers.ts#L10) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 141 | `TQ-QUERY-019` | [src/api/redmine/hooks/useRedmineProjectMembers.ts:26](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectMembers.ts#L26) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 142 | `TQ-QUERY-019` | [src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts:9](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts#L9) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 143 | `TQ-QUERY-019` | [src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts:10](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectTimeEntryActivities.ts#L10) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 144 | `TQ-QUERY-019` | [src/api/redmine/hooks/useRedmineProjectVersions.ts:8](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/api/redmine/hooks/useRedmineProjectVersions.ts#L8) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 145 | `TQ-QUERY-019` | [src/hooks/useStorage.ts:42](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/hooks/useStorage.ts#L42) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 146 | `TQ-ROUTER-004` | [src/main.tsx:27](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/main.tsx#L27) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 147 | `TQ-ROUTER-005` | [src/main.tsx:52](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/main.tsx#L52) | Cannot verify @tanstack/react-router#RouterProvider router |
| 148 | `ZOD-056` | [src/components/issue/AddIssueNotesModal.tsx:15](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/components/issue/AddIssueNotesModal.tsx#L15) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 149 | `ZOD-056` | [src/components/time-entry/CreateTimeEntryModal.tsx:38](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/components/time-entry/CreateTimeEntryModal.tsx#L38) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 150 | `ZOD-056` | [src/components/time-entry/CreateTimeEntryModal.tsx:42](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/components/time-entry/CreateTimeEntryModal.tsx#L42) | Cannot verify zod#z.date errorMap, invalid_type_error, required_error |
| 151 | `ZOD-056` | [src/components/time-entry/EditTimeEntryModal.tsx:26](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/components/time-entry/EditTimeEntryModal.tsx#L26) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 152 | `ZOD-056` | [src/components/time-entry/EditTimeEntryModal.tsx:30](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/components/time-entry/EditTimeEntryModal.tsx#L30) | Cannot verify zod#z.date errorMap, invalid_type_error, required_error |
| 153 | `ZOD-056` | [src/provider/SettingsProvider.tsx:12](https://github.com/CrawlerCode/redmine-time-tracking/blob/28d76414df9124ab730748b82af66e54e3ead3da/src/provider/SettingsProvider.tsx#L12) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.100.9 | 0 | 103 | 131 | 0 |
| `react` | 19.2.6 | 0 | 77 | 3 | 0 |
| `zod` | 4.4.3 | 0 | 57 | 6 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 10 | 0 |
| `@tanstack/react-router` | 1.169.2 | 0 | 4 | 2 | 0 |
| `@vitejs/plugin-react` | 6.0.1 | 0 | 5 | 0 | 1 |
| `@tanstack/react-form` | 1.29.1 | 1 | 2 | 1 | 0 |
| `axios` | 1.16.0 | 0 | 2 | 0 | 1 |
| `react-dom` | 19.2.6 | 0 | 3 | 0 | 0 |
| `tailwindcss` | 4.2.4 | 0 | 0 | 0 | 0 |
| `vite` | 8.0.11 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **253** | **153** | **2** |

<details>
<summary>Results by rule (48 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 1 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 8 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 8 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 21 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 9 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 32 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 6 | 3 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 1 | 0 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 17 | 5 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 12 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 12 | 18 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 1 | 2 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 15 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 18 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 7 | 17 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 18 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 18 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 16 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 11 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 39 | 6 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 54 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@eslint/js`, `@formatjs/cli`, `@mantine/hooks`, `@playwright/test`, `@rolldown/plugin-babel`, `@semantic-release/changelog`, `@semantic-release/git`, `@tailwindcss/vite`, `@tanstack/eslint-plugin-query`, `@tanstack/eslint-plugin-router`, `@tanstack/query-async-storage-persister`, `@tanstack/react-query-devtools`, `@tanstack/react-query-persist-client`, `@tanstack/router-plugin`, `@types/chrome`, `@types/node`, `@types/qs`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `babel-plugin-react-compiler`, `class-variance-authority`, `clsx`, `conventional-changelog-conventionalcommits`, `country-flag-icons`, `cross-env`, `deepmerge`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-tailwindcss`, `globals`, `lucide-react`, `prettier`, `prettier-plugin-tailwindcss`, `qs`, `react-day-picker`, `react-intl`, `semantic-release`, `shadcn`, `sharp`, `sonner`, `stylelint`, `stylelint-config-standard`, `stylelint-config-tailwindcss`, `tailwind-merge`, `tw-animate-css`, `typescript`, `typescript-eslint`, `wxt`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CrawlerCode/redmine-time-tracking.git
cd redmine-time-tracking
git checkout 28d76414df9124ab730748b82af66e54e3ead3da
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

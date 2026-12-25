# Frezzaroukos/anabasis

The scan reported no problems. 189 of the 2,372 checks stayed open.

| | |
|---|---|
| Project | [Frezzaroukos/anabasis](https://github.com/Frezzaroukos/anabasis) |
| Commit | [`fc368e3`](https://github.com/Frezzaroukos/anabasis/tree/fc368e339d0004f3dc1a721cae895d16b265bcd2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 580 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,372 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,478 | The code follows the rule |
| Open | 189 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 705 | The rule does not concern this place or the installed version |
| **Total** | **2,372** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Frezzaroukos__anabasis.csv](Frezzaroukos__anabasis.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 133 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 56 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **189** | |

<details>
<summary>All 189 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `I18NEXT-003` | [src/features/workout/components/AddExerciseSheet.test.tsx:33](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/AddExerciseSheet.test.tsx#L33) | A condition decides whether i18next#default.addResourceBundle runs |
| 2 | `I18NEXT-012` | [src/app/layouts/AppShell.test.tsx:42](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/app/layouts/AppShell.test.tsx#L42) | A condition decides whether i18next#default.init runs |
| 3 | `I18NEXT-012` | [src/components/CommandMenu.test.tsx:12](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/components/CommandMenu.test.tsx#L12) | A condition decides whether i18next#default.init runs |
| 4 | `I18NEXT-012` | [src/components/PRBodyNote.test.tsx:15](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/components/PRBodyNote.test.tsx#L15) | A condition decides whether i18next#default.init runs |
| 5 | `I18NEXT-012` | [src/components/layout/NavBar.test.tsx:12](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/components/layout/NavBar.test.tsx#L12) | A condition decides whether i18next#default.init runs |
| 6 | `I18NEXT-012` | [src/features/activities/ActivitiesPage.test.tsx:17](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/activities/ActivitiesPage.test.tsx#L17) | A condition decides whether i18next#default.init runs |
| 7 | `I18NEXT-012` | [src/features/admin/AdminPage.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/admin/AdminPage.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 8 | `I18NEXT-012` | [src/features/dashboard/components/GoalsCard.test.tsx:20](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/dashboard/components/GoalsCard.test.tsx#L20) | A condition decides whether i18next#default.init runs |
| 9 | `I18NEXT-012` | [src/features/dashboard/components/RecentPRsCard.test.tsx:36](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/dashboard/components/RecentPRsCard.test.tsx#L36) | A condition decides whether i18next#default.init runs |
| 10 | `I18NEXT-012` | [src/features/dashboard/components/ScheduledTodayCard.test.tsx:15](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/dashboard/components/ScheduledTodayCard.test.tsx#L15) | A condition decides whether i18next#default.init runs |
| 11 | `I18NEXT-012` | [src/features/dashboard/components/WeeklyVolumeCard.test.tsx:13](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/dashboard/components/WeeklyVolumeCard.test.tsx#L13) | A condition decides whether i18next#default.init runs |
| 12 | `I18NEXT-012` | [src/features/exercises/components/DuplicateSuggestions.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/exercises/components/DuplicateSuggestions.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 13 | `I18NEXT-012` | [src/features/goals/components/GoalFormSheet.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/goals/components/GoalFormSheet.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 14 | `I18NEXT-012` | [src/features/goals/components/GoalRow.test.tsx:22](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/goals/components/GoalRow.test.tsx#L22) | A condition decides whether i18next#default.init runs |
| 15 | `I18NEXT-012` | [src/features/goals/goalTitle.test.ts:15](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/goals/goalTitle.test.ts#L15) | A condition decides whether i18next#default.init runs |
| 16 | `I18NEXT-012` | [src/features/history/HistoryFilters.test.tsx:22](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/HistoryFilters.test.tsx#L22) | A condition decides whether i18next#default.init runs |
| 17 | `I18NEXT-012` | [src/features/history/HistoryPage.test.tsx:14](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/HistoryPage.test.tsx#L14) | A condition decides whether i18next#default.init runs |
| 18 | `I18NEXT-012` | [src/features/history/WorkoutDetailPage.test.tsx:24](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/WorkoutDetailPage.test.tsx#L24) | A condition decides whether i18next#default.init runs |
| 19 | `I18NEXT-012` | [src/features/history/components/EditWorkoutSheet.test.tsx:21](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/components/EditWorkoutSheet.test.tsx#L21) | A condition decides whether i18next#default.init runs |
| 20 | `I18NEXT-012` | [src/features/progress/ProgressPage.test.tsx:20](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/progress/ProgressPage.test.tsx#L20) | A condition decides whether i18next#default.init runs |
| 21 | `I18NEXT-012` | [src/features/progress/analytics/TrainingAnalytics.test.tsx:12](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/progress/analytics/TrainingAnalytics.test.tsx#L12) | A condition decides whether i18next#default.init runs |
| 22 | `I18NEXT-012` | [src/features/settings/SettingsPage.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/settings/SettingsPage.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 23 | `I18NEXT-012` | [src/features/settings/pages/DataSettingsPage.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/settings/pages/DataSettingsPage.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 24 | `I18NEXT-012` | [src/features/settings/pages/TrainingSettingsPage.test.tsx:13](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/settings/pages/TrainingSettingsPage.test.tsx#L13) | A condition decides whether i18next#default.init runs |
| 25 | `I18NEXT-012` | [src/features/skills/components/StepFormSheet.test.tsx:11](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/skills/components/StepFormSheet.test.tsx#L11) | A condition decides whether i18next#default.init runs |
| 26 | `I18NEXT-012` | [src/features/workout/components/ActivityLogForm.test.tsx:14](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/ActivityLogForm.test.tsx#L14) | A condition decides whether i18next#default.init runs |
| 27 | `I18NEXT-012` | [src/features/workout/components/AddExerciseSheet.test.tsx:27](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/AddExerciseSheet.test.tsx#L27) | A condition decides whether i18next#default.init runs |
| 28 | `I18NEXT-012` | [src/features/workout/components/ExerciseCard.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/ExerciseCard.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 29 | `I18NEXT-012` | [src/features/workout/components/QuickPasteWorkoutSheet.test.tsx:26](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/QuickPasteWorkoutSheet.test.tsx#L26) | A condition decides whether i18next#default.init runs |
| 30 | `I18NEXT-012` | [src/features/workout/components/RestTimerBar.enabled.test.tsx:13](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/RestTimerBar.enabled.test.tsx#L13) | A condition decides whether i18next#default.init runs |
| 31 | `I18NEXT-012` | [src/features/workout/components/RestTimerBar.test.tsx:21](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/RestTimerBar.test.tsx#L21) | A condition decides whether i18next#default.init runs |
| 32 | `I18NEXT-012` | [src/features/workout/components/SetRow.test.tsx:14](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/SetRow.test.tsx#L14) | A condition decides whether i18next#default.init runs |
| 33 | `I18NEXT-012` | [src/lib/activityName.test.ts:13](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/lib/activityName.test.ts#L13) | A condition decides whether i18next#default.init runs |
| 34 | `I18NEXT-012` | [src/lib/skillText.test.ts:12](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/lib/skillText.test.ts#L12) | A condition decides whether i18next#default.init runs |
| 35 | `I18NEXT-013` | [src/app/layouts/AppShell.test.tsx:42](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/app/layouts/AppShell.test.tsx#L42) | A condition decides whether i18next#default.init runs |
| 36 | `I18NEXT-013` | [src/components/CommandMenu.test.tsx:12](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/components/CommandMenu.test.tsx#L12) | A condition decides whether i18next#default.init runs |
| 37 | `I18NEXT-013` | [src/components/PRBodyNote.test.tsx:15](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/components/PRBodyNote.test.tsx#L15) | A condition decides whether i18next#default.init runs |
| 38 | `I18NEXT-013` | [src/components/layout/NavBar.test.tsx:12](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/components/layout/NavBar.test.tsx#L12) | A condition decides whether i18next#default.init runs |
| 39 | `I18NEXT-013` | [src/features/activities/ActivitiesPage.test.tsx:17](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/activities/ActivitiesPage.test.tsx#L17) | A condition decides whether i18next#default.init runs |
| 40 | `I18NEXT-013` | [src/features/admin/AdminPage.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/admin/AdminPage.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 41 | `I18NEXT-013` | [src/features/dashboard/components/GoalsCard.test.tsx:20](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/dashboard/components/GoalsCard.test.tsx#L20) | A condition decides whether i18next#default.init runs |
| 42 | `I18NEXT-013` | [src/features/dashboard/components/RecentPRsCard.test.tsx:36](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/dashboard/components/RecentPRsCard.test.tsx#L36) | A condition decides whether i18next#default.init runs |
| 43 | `I18NEXT-013` | [src/features/dashboard/components/ScheduledTodayCard.test.tsx:15](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/dashboard/components/ScheduledTodayCard.test.tsx#L15) | A condition decides whether i18next#default.init runs |
| 44 | `I18NEXT-013` | [src/features/dashboard/components/WeeklyVolumeCard.test.tsx:13](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/dashboard/components/WeeklyVolumeCard.test.tsx#L13) | A condition decides whether i18next#default.init runs |
| 45 | `I18NEXT-013` | [src/features/exercises/components/DuplicateSuggestions.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/exercises/components/DuplicateSuggestions.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 46 | `I18NEXT-013` | [src/features/goals/components/GoalFormSheet.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/goals/components/GoalFormSheet.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 47 | `I18NEXT-013` | [src/features/goals/components/GoalRow.test.tsx:22](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/goals/components/GoalRow.test.tsx#L22) | A condition decides whether i18next#default.init runs |
| 48 | `I18NEXT-013` | [src/features/goals/goalTitle.test.ts:15](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/goals/goalTitle.test.ts#L15) | A condition decides whether i18next#default.init runs |
| 49 | `I18NEXT-013` | [src/features/history/HistoryFilters.test.tsx:22](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/HistoryFilters.test.tsx#L22) | A condition decides whether i18next#default.init runs |
| 50 | `I18NEXT-013` | [src/features/history/HistoryPage.test.tsx:14](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/HistoryPage.test.tsx#L14) | A condition decides whether i18next#default.init runs |
| 51 | `I18NEXT-013` | [src/features/history/WorkoutDetailPage.test.tsx:24](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/WorkoutDetailPage.test.tsx#L24) | A condition decides whether i18next#default.init runs |
| 52 | `I18NEXT-013` | [src/features/history/components/EditWorkoutSheet.test.tsx:21](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/components/EditWorkoutSheet.test.tsx#L21) | A condition decides whether i18next#default.init runs |
| 53 | `I18NEXT-013` | [src/features/progress/ProgressPage.test.tsx:20](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/progress/ProgressPage.test.tsx#L20) | A condition decides whether i18next#default.init runs |
| 54 | `I18NEXT-013` | [src/features/progress/analytics/TrainingAnalytics.test.tsx:12](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/progress/analytics/TrainingAnalytics.test.tsx#L12) | A condition decides whether i18next#default.init runs |
| 55 | `I18NEXT-013` | [src/features/settings/SettingsPage.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/settings/SettingsPage.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 56 | `I18NEXT-013` | [src/features/settings/pages/DataSettingsPage.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/settings/pages/DataSettingsPage.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 57 | `I18NEXT-013` | [src/features/settings/pages/TrainingSettingsPage.test.tsx:13](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/settings/pages/TrainingSettingsPage.test.tsx#L13) | A condition decides whether i18next#default.init runs |
| 58 | `I18NEXT-013` | [src/features/skills/components/StepFormSheet.test.tsx:11](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/skills/components/StepFormSheet.test.tsx#L11) | A condition decides whether i18next#default.init runs |
| 59 | `I18NEXT-013` | [src/features/workout/components/ActivityLogForm.test.tsx:14](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/ActivityLogForm.test.tsx#L14) | A condition decides whether i18next#default.init runs |
| 60 | `I18NEXT-013` | [src/features/workout/components/AddExerciseSheet.test.tsx:27](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/AddExerciseSheet.test.tsx#L27) | A condition decides whether i18next#default.init runs |
| 61 | `I18NEXT-013` | [src/features/workout/components/ExerciseCard.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/ExerciseCard.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 62 | `I18NEXT-013` | [src/features/workout/components/QuickPasteWorkoutSheet.test.tsx:26](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/QuickPasteWorkoutSheet.test.tsx#L26) | A condition decides whether i18next#default.init runs |
| 63 | `I18NEXT-013` | [src/features/workout/components/RestTimerBar.enabled.test.tsx:13](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/RestTimerBar.enabled.test.tsx#L13) | A condition decides whether i18next#default.init runs |
| 64 | `I18NEXT-013` | [src/features/workout/components/RestTimerBar.test.tsx:21](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/RestTimerBar.test.tsx#L21) | A condition decides whether i18next#default.init runs |
| 65 | `I18NEXT-013` | [src/features/workout/components/SetRow.test.tsx:14](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/SetRow.test.tsx#L14) | A condition decides whether i18next#default.init runs |
| 66 | `I18NEXT-013` | [src/lib/activityName.test.ts:13](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/lib/activityName.test.ts#L13) | A condition decides whether i18next#default.init runs |
| 67 | `I18NEXT-013` | [src/lib/skillText.test.ts:12](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/lib/skillText.test.ts#L12) | A condition decides whether i18next#default.init runs |
| 68 | `I18NEXT-014` | [src/app/layouts/AppShell.test.tsx:42](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/app/layouts/AppShell.test.tsx#L42) | A condition decides whether i18next#default.init runs |
| 69 | `I18NEXT-014` | [src/components/CommandMenu.test.tsx:12](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/components/CommandMenu.test.tsx#L12) | A condition decides whether i18next#default.init runs |
| 70 | `I18NEXT-014` | [src/components/PRBodyNote.test.tsx:15](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/components/PRBodyNote.test.tsx#L15) | A condition decides whether i18next#default.init runs |
| 71 | `I18NEXT-014` | [src/components/layout/NavBar.test.tsx:12](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/components/layout/NavBar.test.tsx#L12) | A condition decides whether i18next#default.init runs |
| 72 | `I18NEXT-014` | [src/features/activities/ActivitiesPage.test.tsx:17](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/activities/ActivitiesPage.test.tsx#L17) | A condition decides whether i18next#default.init runs |
| 73 | `I18NEXT-014` | [src/features/admin/AdminPage.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/admin/AdminPage.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 74 | `I18NEXT-014` | [src/features/dashboard/components/GoalsCard.test.tsx:20](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/dashboard/components/GoalsCard.test.tsx#L20) | A condition decides whether i18next#default.init runs |
| 75 | `I18NEXT-014` | [src/features/dashboard/components/RecentPRsCard.test.tsx:36](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/dashboard/components/RecentPRsCard.test.tsx#L36) | A condition decides whether i18next#default.init runs |
| 76 | `I18NEXT-014` | [src/features/dashboard/components/ScheduledTodayCard.test.tsx:15](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/dashboard/components/ScheduledTodayCard.test.tsx#L15) | A condition decides whether i18next#default.init runs |
| 77 | `I18NEXT-014` | [src/features/dashboard/components/WeeklyVolumeCard.test.tsx:13](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/dashboard/components/WeeklyVolumeCard.test.tsx#L13) | A condition decides whether i18next#default.init runs |
| 78 | `I18NEXT-014` | [src/features/exercises/components/DuplicateSuggestions.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/exercises/components/DuplicateSuggestions.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 79 | `I18NEXT-014` | [src/features/goals/components/GoalFormSheet.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/goals/components/GoalFormSheet.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 80 | `I18NEXT-014` | [src/features/goals/components/GoalRow.test.tsx:22](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/goals/components/GoalRow.test.tsx#L22) | A condition decides whether i18next#default.init runs |
| 81 | `I18NEXT-014` | [src/features/goals/goalTitle.test.ts:15](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/goals/goalTitle.test.ts#L15) | A condition decides whether i18next#default.init runs |
| 82 | `I18NEXT-014` | [src/features/history/HistoryFilters.test.tsx:22](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/HistoryFilters.test.tsx#L22) | A condition decides whether i18next#default.init runs |
| 83 | `I18NEXT-014` | [src/features/history/HistoryPage.test.tsx:14](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/HistoryPage.test.tsx#L14) | A condition decides whether i18next#default.init runs |
| 84 | `I18NEXT-014` | [src/features/history/WorkoutDetailPage.test.tsx:24](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/WorkoutDetailPage.test.tsx#L24) | A condition decides whether i18next#default.init runs |
| 85 | `I18NEXT-014` | [src/features/history/components/EditWorkoutSheet.test.tsx:21](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/components/EditWorkoutSheet.test.tsx#L21) | A condition decides whether i18next#default.init runs |
| 86 | `I18NEXT-014` | [src/features/progress/ProgressPage.test.tsx:20](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/progress/ProgressPage.test.tsx#L20) | A condition decides whether i18next#default.init runs |
| 87 | `I18NEXT-014` | [src/features/progress/analytics/TrainingAnalytics.test.tsx:12](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/progress/analytics/TrainingAnalytics.test.tsx#L12) | A condition decides whether i18next#default.init runs |
| 88 | `I18NEXT-014` | [src/features/settings/SettingsPage.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/settings/SettingsPage.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 89 | `I18NEXT-014` | [src/features/settings/pages/DataSettingsPage.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/settings/pages/DataSettingsPage.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 90 | `I18NEXT-014` | [src/features/settings/pages/TrainingSettingsPage.test.tsx:13](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/settings/pages/TrainingSettingsPage.test.tsx#L13) | A condition decides whether i18next#default.init runs |
| 91 | `I18NEXT-014` | [src/features/skills/components/StepFormSheet.test.tsx:11](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/skills/components/StepFormSheet.test.tsx#L11) | A condition decides whether i18next#default.init runs |
| 92 | `I18NEXT-014` | [src/features/workout/components/ActivityLogForm.test.tsx:14](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/ActivityLogForm.test.tsx#L14) | A condition decides whether i18next#default.init runs |
| 93 | `I18NEXT-014` | [src/features/workout/components/AddExerciseSheet.test.tsx:27](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/AddExerciseSheet.test.tsx#L27) | A condition decides whether i18next#default.init runs |
| 94 | `I18NEXT-014` | [src/features/workout/components/ExerciseCard.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/ExerciseCard.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 95 | `I18NEXT-014` | [src/features/workout/components/QuickPasteWorkoutSheet.test.tsx:26](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/QuickPasteWorkoutSheet.test.tsx#L26) | A condition decides whether i18next#default.init runs |
| 96 | `I18NEXT-014` | [src/features/workout/components/RestTimerBar.enabled.test.tsx:13](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/RestTimerBar.enabled.test.tsx#L13) | A condition decides whether i18next#default.init runs |
| 97 | `I18NEXT-014` | [src/features/workout/components/RestTimerBar.test.tsx:21](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/RestTimerBar.test.tsx#L21) | A condition decides whether i18next#default.init runs |
| 98 | `I18NEXT-014` | [src/features/workout/components/SetRow.test.tsx:14](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/SetRow.test.tsx#L14) | A condition decides whether i18next#default.init runs |
| 99 | `I18NEXT-014` | [src/lib/activityName.test.ts:13](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/lib/activityName.test.ts#L13) | A condition decides whether i18next#default.init runs |
| 100 | `I18NEXT-014` | [src/lib/skillText.test.ts:12](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/lib/skillText.test.ts#L12) | A condition decides whether i18next#default.init runs |
| 101 | `REACT-I18NEXT-001` | [src/app/layouts/AppShell.test.tsx:53](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/app/layouts/AppShell.test.tsx#L53) | Cannot verify react-i18next#I18nextProvider i18n |
| 102 | `REACT-I18NEXT-001` | [src/app/layouts/AppShell.test.tsx:75](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/app/layouts/AppShell.test.tsx#L75) | Cannot verify react-i18next#I18nextProvider i18n |
| 103 | `REACT-I18NEXT-001` | [src/components/CommandMenu.test.tsx:48](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/components/CommandMenu.test.tsx#L48) | Cannot verify react-i18next#I18nextProvider i18n |
| 104 | `REACT-I18NEXT-001` | [src/components/PRBodyNote.test.tsx:33](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/components/PRBodyNote.test.tsx#L33) | Cannot verify react-i18next#I18nextProvider i18n |
| 105 | `REACT-I18NEXT-001` | [src/components/PRBodyNote.test.tsx:42](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/components/PRBodyNote.test.tsx#L42) | Cannot verify react-i18next#I18nextProvider i18n |
| 106 | `REACT-I18NEXT-001` | [src/components/layout/NavBar.test.tsx:26](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/components/layout/NavBar.test.tsx#L26) | Cannot verify react-i18next#I18nextProvider i18n |
| 107 | `REACT-I18NEXT-001` | [src/components/layout/OfflineBanner.test.tsx:27](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/components/layout/OfflineBanner.test.tsx#L27) | Cannot verify react-i18next#I18nextProvider i18n |
| 108 | `REACT-I18NEXT-001` | [src/features/activities/ActivitiesPage.test.tsx:41](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/activities/ActivitiesPage.test.tsx#L41) | Cannot verify react-i18next#I18nextProvider i18n |
| 109 | `REACT-I18NEXT-001` | [src/features/admin/AdminPage.test.tsx:107](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/admin/AdminPage.test.tsx#L107) | Cannot verify react-i18next#I18nextProvider i18n |
| 110 | `REACT-I18NEXT-001` | [src/features/calendar/CalendarPage.test.tsx:61](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/calendar/CalendarPage.test.tsx#L61) | Cannot verify react-i18next#I18nextProvider i18n |
| 111 | `REACT-I18NEXT-001` | [src/features/dashboard/components/GoalsCard.test.tsx:60](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/dashboard/components/GoalsCard.test.tsx#L60) | Cannot verify react-i18next#I18nextProvider i18n |
| 112 | `REACT-I18NEXT-001` | [src/features/dashboard/components/RecentPRsCard.test.tsx:51](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/dashboard/components/RecentPRsCard.test.tsx#L51) | Cannot verify react-i18next#I18nextProvider i18n |
| 113 | `REACT-I18NEXT-001` | [src/features/dashboard/components/ScheduledTodayCard.test.tsx:35](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/dashboard/components/ScheduledTodayCard.test.tsx#L35) | Cannot verify react-i18next#I18nextProvider i18n |
| 114 | `REACT-I18NEXT-001` | [src/features/dashboard/components/WeeklyVolumeCard.test.tsx:46](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/dashboard/components/WeeklyVolumeCard.test.tsx#L46) | Cannot verify react-i18next#I18nextProvider i18n |
| 115 | `REACT-I18NEXT-001` | [src/features/exercises/ExerciseDetailPage.test.tsx:24](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/exercises/ExerciseDetailPage.test.tsx#L24) | Cannot verify react-i18next#I18nextProvider i18n |
| 116 | `REACT-I18NEXT-001` | [src/features/exercises/ExercisesPage.test.tsx:20](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/exercises/ExercisesPage.test.tsx#L20) | Cannot verify react-i18next#I18nextProvider i18n |
| 117 | `REACT-I18NEXT-001` | [src/features/exercises/components/DuplicateSuggestions.test.tsx:38](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/exercises/components/DuplicateSuggestions.test.tsx#L38) | Cannot verify react-i18next#I18nextProvider i18n |
| 118 | `REACT-I18NEXT-001` | [src/features/exercises/components/DuplicateSuggestions.test.tsx:54](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/exercises/components/DuplicateSuggestions.test.tsx#L54) | Cannot verify react-i18next#I18nextProvider i18n |
| 119 | `REACT-I18NEXT-001` | [src/features/goals/GoalsPage.test.tsx:29](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/goals/GoalsPage.test.tsx#L29) | Cannot verify react-i18next#I18nextProvider i18n |
| 120 | `REACT-I18NEXT-001` | [src/features/goals/components/GoalFormSheet.test.tsx:58](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/goals/components/GoalFormSheet.test.tsx#L58) | Cannot verify react-i18next#I18nextProvider i18n |
| 121 | `REACT-I18NEXT-001` | [src/features/goals/components/GoalRow.test.tsx:86](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/goals/components/GoalRow.test.tsx#L86) | Cannot verify react-i18next#I18nextProvider i18n |
| 122 | `REACT-I18NEXT-001` | [src/features/guide/GuidePage.test.tsx:36](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/guide/GuidePage.test.tsx#L36) | Cannot verify react-i18next#I18nextProvider i18n |
| 123 | `REACT-I18NEXT-001` | [src/features/history/HistoryFilters.test.tsx:51](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/HistoryFilters.test.tsx#L51) | Cannot verify react-i18next#I18nextProvider i18n |
| 124 | `REACT-I18NEXT-001` | [src/features/history/HistoryPage.test.tsx:77](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/HistoryPage.test.tsx#L77) | Cannot verify react-i18next#I18nextProvider i18n |
| 125 | `REACT-I18NEXT-001` | [src/features/history/WorkoutDetailPage.test.tsx:45](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/WorkoutDetailPage.test.tsx#L45) | Cannot verify react-i18next#I18nextProvider i18n |
| 126 | `REACT-I18NEXT-001` | [src/features/history/components/EditWorkoutSheet.test.tsx:48](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/components/EditWorkoutSheet.test.tsx#L48) | Cannot verify react-i18next#I18nextProvider i18n |
| 127 | `REACT-I18NEXT-001` | [src/features/history/components/EditWorkoutSheet.test.tsx:147](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/components/EditWorkoutSheet.test.tsx#L147) | Cannot verify react-i18next#I18nextProvider i18n |
| 128 | `REACT-I18NEXT-001` | [src/features/import/ImportPage.test.tsx:35](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/import/ImportPage.test.tsx#L35) | Cannot verify react-i18next#I18nextProvider i18n |
| 129 | `REACT-I18NEXT-001` | [src/features/legal/LegalPage.test.tsx:46](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/legal/LegalPage.test.tsx#L46) | Cannot verify react-i18next#I18nextProvider i18n |
| 130 | `REACT-I18NEXT-001` | [src/features/programs/ProgramDetailPage.test.tsx:127](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/programs/ProgramDetailPage.test.tsx#L127) | Cannot verify react-i18next#I18nextProvider i18n |
| 131 | `REACT-I18NEXT-001` | [src/features/programs/ProgramsPage.test.tsx:78](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/programs/ProgramsPage.test.tsx#L78) | Cannot verify react-i18next#I18nextProvider i18n |
| 132 | `REACT-I18NEXT-001` | [src/features/progress/ProgressPage.test.tsx:38](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/progress/ProgressPage.test.tsx#L38) | Cannot verify react-i18next#I18nextProvider i18n |
| 133 | `REACT-I18NEXT-001` | [src/features/progress/analytics/TrainingAnalytics.test.tsx:20](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/progress/analytics/TrainingAnalytics.test.tsx#L20) | Cannot verify react-i18next#I18nextProvider i18n |
| 134 | `REACT-I18NEXT-001` | [src/features/settings/SettingsPage.test.tsx:28](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/settings/SettingsPage.test.tsx#L28) | Cannot verify react-i18next#I18nextProvider i18n |
| 135 | `REACT-I18NEXT-001` | [src/features/settings/pages/DataSettingsPage.test.tsx:36](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/settings/pages/DataSettingsPage.test.tsx#L36) | Cannot verify react-i18next#I18nextProvider i18n |
| 136 | `REACT-I18NEXT-001` | [src/features/settings/pages/TrainingSettingsPage.test.tsx:32](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/settings/pages/TrainingSettingsPage.test.tsx#L32) | Cannot verify react-i18next#I18nextProvider i18n |
| 137 | `REACT-I18NEXT-001` | [src/features/skills/SkillDetailPage.test.tsx:33](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/skills/SkillDetailPage.test.tsx#L33) | Cannot verify react-i18next#I18nextProvider i18n |
| 138 | `REACT-I18NEXT-001` | [src/features/skills/SkillsPage.test.tsx:27](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/skills/SkillsPage.test.tsx#L27) | Cannot verify react-i18next#I18nextProvider i18n |
| 139 | `REACT-I18NEXT-001` | [src/features/skills/components/StepFormSheet.test.tsx:38](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/skills/components/StepFormSheet.test.tsx#L38) | Cannot verify react-i18next#I18nextProvider i18n |
| 140 | `REACT-I18NEXT-001` | [src/features/support/SupportPages.test.tsx:21](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/support/SupportPages.test.tsx#L21) | Cannot verify react-i18next#I18nextProvider i18n |
| 141 | `REACT-I18NEXT-001` | [src/features/workout/components/ActiveWorkoutView.test.tsx:43](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/ActiveWorkoutView.test.tsx#L43) | Cannot verify react-i18next#I18nextProvider i18n |
| 142 | `REACT-I18NEXT-001` | [src/features/workout/components/ActivityLogForm.test.tsx:22](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/ActivityLogForm.test.tsx#L22) | Cannot verify react-i18next#I18nextProvider i18n |
| 143 | `REACT-I18NEXT-001` | [src/features/workout/components/AddExerciseSheet.test.tsx:43](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/AddExerciseSheet.test.tsx#L43) | Cannot verify react-i18next#I18nextProvider i18n |
| 144 | `REACT-I18NEXT-001` | [src/features/workout/components/AddSetInline.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/AddSetInline.test.tsx#L18) | Cannot verify react-i18next#I18nextProvider i18n |
| 145 | `REACT-I18NEXT-001` | [src/features/workout/components/ExerciseCard.test.tsx:34](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/ExerciseCard.test.tsx#L34) | Cannot verify react-i18next#I18nextProvider i18n |
| 146 | `REACT-I18NEXT-001` | [src/features/workout/components/QuickPasteWorkoutSheet.test.tsx:41](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/QuickPasteWorkoutSheet.test.tsx#L41) | Cannot verify react-i18next#I18nextProvider i18n |
| 147 | `REACT-I18NEXT-001` | [src/features/workout/components/RestTimerBar.enabled.test.tsx:34](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/RestTimerBar.enabled.test.tsx#L34) | Cannot verify react-i18next#I18nextProvider i18n |
| 148 | `REACT-I18NEXT-001` | [src/features/workout/components/RestTimerBar.test.tsx:29](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/RestTimerBar.test.tsx#L29) | Cannot verify react-i18next#I18nextProvider i18n |
| 149 | `REACT-I18NEXT-001` | [src/features/workout/components/SetRow.test.tsx:32](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/SetRow.test.tsx#L32) | Cannot verify react-i18next#I18nextProvider i18n |
| 150 | `REACT-I18NEXT-001` | [src/test/render.tsx:25](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/test/render.tsx#L25) | Cannot verify react-i18next#I18nextProvider i18n |
| 151 | `REACT-I18NEXT-005` | [src/app/layouts/AppShell.test.tsx:42](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/app/layouts/AppShell.test.tsx#L42) | A condition decides whether i18next#default.init runs |
| 152 | `REACT-I18NEXT-005` | [src/components/CommandMenu.test.tsx:12](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/components/CommandMenu.test.tsx#L12) | A condition decides whether i18next#default.init runs |
| 153 | `REACT-I18NEXT-005` | [src/components/PRBodyNote.test.tsx:15](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/components/PRBodyNote.test.tsx#L15) | A condition decides whether i18next#default.init runs |
| 154 | `REACT-I18NEXT-005` | [src/components/layout/NavBar.test.tsx:12](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/components/layout/NavBar.test.tsx#L12) | A condition decides whether i18next#default.init runs |
| 155 | `REACT-I18NEXT-005` | [src/features/activities/ActivitiesPage.test.tsx:17](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/activities/ActivitiesPage.test.tsx#L17) | A condition decides whether i18next#default.init runs |
| 156 | `REACT-I18NEXT-005` | [src/features/admin/AdminPage.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/admin/AdminPage.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 157 | `REACT-I18NEXT-005` | [src/features/dashboard/components/GoalsCard.test.tsx:20](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/dashboard/components/GoalsCard.test.tsx#L20) | A condition decides whether i18next#default.init runs |
| 158 | `REACT-I18NEXT-005` | [src/features/dashboard/components/RecentPRsCard.test.tsx:36](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/dashboard/components/RecentPRsCard.test.tsx#L36) | A condition decides whether i18next#default.init runs |
| 159 | `REACT-I18NEXT-005` | [src/features/dashboard/components/ScheduledTodayCard.test.tsx:15](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/dashboard/components/ScheduledTodayCard.test.tsx#L15) | A condition decides whether i18next#default.init runs |
| 160 | `REACT-I18NEXT-005` | [src/features/dashboard/components/WeeklyVolumeCard.test.tsx:13](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/dashboard/components/WeeklyVolumeCard.test.tsx#L13) | A condition decides whether i18next#default.init runs |
| 161 | `REACT-I18NEXT-005` | [src/features/exercises/components/DuplicateSuggestions.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/exercises/components/DuplicateSuggestions.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 162 | `REACT-I18NEXT-005` | [src/features/goals/components/GoalFormSheet.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/goals/components/GoalFormSheet.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 163 | `REACT-I18NEXT-005` | [src/features/goals/components/GoalRow.test.tsx:22](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/goals/components/GoalRow.test.tsx#L22) | A condition decides whether i18next#default.init runs |
| 164 | `REACT-I18NEXT-005` | [src/features/goals/goalTitle.test.ts:15](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/goals/goalTitle.test.ts#L15) | A condition decides whether i18next#default.init runs |
| 165 | `REACT-I18NEXT-005` | [src/features/history/HistoryFilters.test.tsx:22](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/HistoryFilters.test.tsx#L22) | A condition decides whether i18next#default.init runs |
| 166 | `REACT-I18NEXT-005` | [src/features/history/HistoryPage.test.tsx:14](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/HistoryPage.test.tsx#L14) | A condition decides whether i18next#default.init runs |
| 167 | `REACT-I18NEXT-005` | [src/features/history/WorkoutDetailPage.test.tsx:24](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/WorkoutDetailPage.test.tsx#L24) | A condition decides whether i18next#default.init runs |
| 168 | `REACT-I18NEXT-005` | [src/features/history/components/EditWorkoutSheet.test.tsx:21](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/history/components/EditWorkoutSheet.test.tsx#L21) | A condition decides whether i18next#default.init runs |
| 169 | `REACT-I18NEXT-005` | [src/features/progress/ProgressPage.test.tsx:20](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/progress/ProgressPage.test.tsx#L20) | A condition decides whether i18next#default.init runs |
| 170 | `REACT-I18NEXT-005` | [src/features/progress/analytics/TrainingAnalytics.test.tsx:12](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/progress/analytics/TrainingAnalytics.test.tsx#L12) | A condition decides whether i18next#default.init runs |
| 171 | `REACT-I18NEXT-005` | [src/features/settings/SettingsPage.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/settings/SettingsPage.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 172 | `REACT-I18NEXT-005` | [src/features/settings/pages/DataSettingsPage.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/settings/pages/DataSettingsPage.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 173 | `REACT-I18NEXT-005` | [src/features/settings/pages/TrainingSettingsPage.test.tsx:13](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/settings/pages/TrainingSettingsPage.test.tsx#L13) | A condition decides whether i18next#default.init runs |
| 174 | `REACT-I18NEXT-005` | [src/features/skills/components/StepFormSheet.test.tsx:11](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/skills/components/StepFormSheet.test.tsx#L11) | A condition decides whether i18next#default.init runs |
| 175 | `REACT-I18NEXT-005` | [src/features/workout/components/ActivityLogForm.test.tsx:14](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/ActivityLogForm.test.tsx#L14) | A condition decides whether i18next#default.init runs |
| 176 | `REACT-I18NEXT-005` | [src/features/workout/components/AddExerciseSheet.test.tsx:27](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/AddExerciseSheet.test.tsx#L27) | A condition decides whether i18next#default.init runs |
| 177 | `REACT-I18NEXT-005` | [src/features/workout/components/ExerciseCard.test.tsx:18](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/ExerciseCard.test.tsx#L18) | A condition decides whether i18next#default.init runs |
| 178 | `REACT-I18NEXT-005` | [src/features/workout/components/QuickPasteWorkoutSheet.test.tsx:26](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/QuickPasteWorkoutSheet.test.tsx#L26) | A condition decides whether i18next#default.init runs |
| 179 | `REACT-I18NEXT-005` | [src/features/workout/components/RestTimerBar.enabled.test.tsx:13](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/RestTimerBar.enabled.test.tsx#L13) | A condition decides whether i18next#default.init runs |
| 180 | `REACT-I18NEXT-005` | [src/features/workout/components/RestTimerBar.test.tsx:21](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/RestTimerBar.test.tsx#L21) | A condition decides whether i18next#default.init runs |
| 181 | `REACT-I18NEXT-005` | [src/features/workout/components/SetRow.test.tsx:14](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/features/workout/components/SetRow.test.tsx#L14) | A condition decides whether i18next#default.init runs |
| 182 | `REACT-I18NEXT-005` | [src/lib/activityName.test.ts:13](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/lib/activityName.test.ts#L13) | A condition decides whether i18next#default.init runs |
| 183 | `REACT-I18NEXT-005` | [src/lib/skillText.test.ts:12](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/src/lib/skillText.test.ts#L12) | A condition decides whether i18next#default.init runs |
| 184 | `VITE-REACT-002` | [vite.landing.ts:22](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/vite.landing.ts#L22) | Cannot verify @vitejs/plugin-react#default babel |
| 185 | `VITE-REACT-003` | [vite.landing.ts:22](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/vite.landing.ts#L22) | Cannot verify @vitejs/plugin-react#default fastRefresh, jsxPure |
| 186 | `VITE-REACT-004` | [vite.landing.ts:22](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/vite.landing.ts#L22) | Cannot verify @vitejs/plugin-react#default disableOxcRecommendation |
| 187 | `VITE-REACT-005` | [vite.landing.ts:22](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/vite.landing.ts#L22) | Cannot verify @vitejs/plugin-react#default compiler.logDiagnostics |
| 188 | `VITE-REACT-006` | [vite.landing.ts:22](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/vite.landing.ts#L22) | Cannot verify @vitejs/plugin-react#default compiler |
| 189 | `VITE-REACT-007` | [vite.landing.ts:22](https://github.com/Frezzaroukos/anabasis/blob/fc368e339d0004f3dc1a721cae895d16b265bcd2/vite.landing.ts#L22) | Cannot verify @vitejs/plugin-react#default jsxImportSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.2 | 0 | 1,159 | 0 | 0 |
| `react` | 18.3.1 | 0 | 0 | 0 | 360 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 338 |
| `react-i18next` | 18.0.4 | 0 | 216 | 83 | 0 |
| `i18next` | 27.2.16 | 0 | 96 | 100 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 5 | 6 | 1 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 6 |
| `playwright` | 1.62.1 | 0 | 2 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,478** | **189** | **705** |

<details>
<summary>Results by rule (47 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`I18NEXT-003`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L105-L113) | 0 | 4 | 1 | 0 |
| [`I18NEXT-007`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L297-L304) | 0 | 47 | 0 | 0 |
| [`I18NEXT-012`](https://www.i18next.com/misc/migration-guide.md) | 0 | 14 | 33 | 0 |
| [`I18NEXT-013`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/CHANGELOG.md#L140-L142) | 0 | 14 | 33 | 0 |
| [`I18NEXT-014`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L194-L200) | 0 | 14 | 33 | 0 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 1 | 0 | 0 |
| [`I18NEXT-016`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/EventEmitter.js#L17-L24) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 4 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 0 | 20 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 6 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 0 | 0 | 1 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 0 | 4 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 0 | 4 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 92 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 62 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 167 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 0 | 0 | 1 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 0 | 4 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 50 | 0 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 4 | 0 | 0 |
| [`REACT-I18NEXT-005`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 14 | 33 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 198 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 187 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 15 | 0 | 0 |
| [`TLR-003`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/config.js#L17-L24) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 187 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 15 | 0 | 0 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 264 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 286 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 187 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 15 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 1 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 1 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 1 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 1 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 1 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 1 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 84 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 221 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 5 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 20 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 8 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 35 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@radix-ui/react-slot`, `@tailwindcss/postcss`, `@tanstack/react-virtual`, `@tauri-apps/cli`, `@testing-library/dom`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/uuid`, `class-variance-authority`, `clsx`, `dexie`, `dexie-react-hooks`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `fake-indexeddb`, `globals`, `i18next-browser-languagedetector`, `jsdom`, `lucide-react`, `postcss`, `qrcode.react`, `react-router-dom`, `recharts`, `tailwind-merge`, `tailwindcss-animate`, `typescript`, `typescript-eslint`, `uqr`, `uuid`, `vite-plugin-pwa`, `workbox-build`, `workbox-window`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Frezzaroukos/anabasis.git
cd anabasis
git checkout fc368e339d0004f3dc1a721cae895d16b265bcd2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

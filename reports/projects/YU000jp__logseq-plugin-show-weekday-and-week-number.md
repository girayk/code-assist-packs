# YU000jp/logseq-plugin-show-weekday-and-week-number

The scan reported no problems. 58 of the 113 checks stayed open.

| | |
|---|---|
| Project | [YU000jp/logseq-plugin-show-weekday-and-week-number](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number), "Enhance journal functions of Logseq (Beside Journal Title and 2 Lines Calendar etc...)" |
| Commit | [`7fead73`](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/tree/7fead73c5eb9db9b322028a1b37fb3b58c6db082) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 51 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 113 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 49 | The code follows the rule |
| Open | 58 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **113** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [YU000jp__logseq-plugin-show-weekday-and-week-number.csv](YU000jp__logseq-plugin-show-weekday-and-week-number.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 58 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **58** | |

<details>
<summary>All 58 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/components/MonthlyCalendar.tsx:78](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/MonthlyCalendar.tsx#L78) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [src/components/MonthlyCalendar.tsx:79](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/MonthlyCalendar.tsx#L79) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [src/components/MonthlyCalendar.tsx:105](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/MonthlyCalendar.tsx#L105) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [src/components/MonthlyCalendar.tsx:151](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/MonthlyCalendar.tsx#L151) | Unresolved argument of date-fns#format |
| 5 | `DATEFNS-008` | [src/components/MonthlyCalendar.tsx:178](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/MonthlyCalendar.tsx#L178) | Unresolved argument of date-fns#format |
| 6 | `DATEFNS-008` | [src/components/MonthlyCalendar.tsx:309](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/MonthlyCalendar.tsx#L309) | Unresolved argument of date-fns#format |
| 7 | `DATEFNS-008` | [src/components/MonthlyCalendar.tsx:309](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/MonthlyCalendar.tsx#L309) | Unresolved argument of date-fns#format |
| 8 | `DATEFNS-008` | [src/components/MonthlyCalendar.tsx:310](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/MonthlyCalendar.tsx#L310) | Unresolved argument of date-fns#format |
| 9 | `DATEFNS-008` | [src/components/MonthlyCalendar.tsx:310](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/MonthlyCalendar.tsx#L310) | Unresolved argument of date-fns#format |
| 10 | `DATEFNS-008` | [src/components/MonthlyCalendar.tsx:393](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/MonthlyCalendar.tsx#L393) | Unresolved argument of date-fns#format |
| 11 | `DATEFNS-008` | [src/components/MonthlyCalendar.tsx:619](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/MonthlyCalendar.tsx#L619) | Unresolved argument of date-fns#format |
| 12 | `DATEFNS-008` | [src/components/MonthlyCalendar.tsx:797](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/MonthlyCalendar.tsx#L797) | Unresolved argument of date-fns#format |
| 13 | `DATEFNS-008` | [src/components/TwoLineCalendar.tsx:179](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/TwoLineCalendar.tsx#L179) | Unresolved argument of date-fns#format |
| 14 | `DATEFNS-008` | [src/components/TwoLineCalendar.tsx:228](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/TwoLineCalendar.tsx#L228) | Unresolved argument of date-fns#format |
| 15 | `DATEFNS-008` | [src/components/TwoLineCalendar.tsx:274](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/TwoLineCalendar.tsx#L274) | Unresolved argument of date-fns#format |
| 16 | `DATEFNS-008` | [src/components/TwoLineCalendar.tsx:334](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/TwoLineCalendar.tsx#L334) | Unresolved argument of date-fns#format |
| 17 | `DATEFNS-008` | [src/components/TwoLineCalendar.tsx:351](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/TwoLineCalendar.tsx#L351) | Unresolved argument of date-fns#format |
| 18 | `DATEFNS-008` | [src/components/TwoLineCalendar.tsx:395](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/TwoLineCalendar.tsx#L395) | Unresolved argument of date-fns#format |
| 19 | `DATEFNS-008` | [src/dailyJournalDetails.ts:110](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/dailyJournalDetails.ts#L110) | Unresolved argument of date-fns#format |
| 20 | `DATEFNS-008` | [src/dailyJournalDetails.ts:119](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/dailyJournalDetails.ts#L119) | Unresolved argument of date-fns#format |
| 21 | `DATEFNS-008` | [src/dailyJournalDetails.ts:187](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/dailyJournalDetails.ts#L187) | Unresolved argument of date-fns#format |
| 22 | `DATEFNS-008` | [src/hooks/useCalendarData.ts:52](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/hooks/useCalendarData.ts#L52) | Unresolved argument of date-fns#format |
| 23 | `DATEFNS-008` | [src/journals/nav.ts:215](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/journals/nav.ts#L215) | Unresolved argument of date-fns#format |
| 24 | `DATEFNS-008` | [src/journals/nav.ts:221](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/journals/nav.ts#L221) | Unresolved argument of date-fns#format |
| 25 | `DATEFNS-008` | [src/journals/nav.ts:241](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/journals/nav.ts#L241) | Unresolved argument of date-fns#format |
| 26 | `DATEFNS-008` | [src/journals/weeklyJournal.ts:149](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/journals/weeklyJournal.ts#L149) | Unresolved argument of date-fns#format |
| 27 | `DATEFNS-008` | [src/journals/weeklyJournal.ts:150](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/journals/weeklyJournal.ts#L150) | Unresolved argument of date-fns#format |
| 28 | `DATEFNS-008` | [src/journals/weeklyJournal.ts:165](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/journals/weeklyJournal.ts#L165) | Unresolved argument of date-fns#format |
| 29 | `DATEFNS-008` | [src/journals/weeklyJournal.ts:220](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/journals/weeklyJournal.ts#L220) | Unresolved argument of date-fns#format |
| 30 | `DATEFNS-008` | [src/journals/weeklyJournal.ts:221](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/journals/weeklyJournal.ts#L221) | Unresolved argument of date-fns#format |
| 31 | `DATEFNS-008` | [src/lib/lib.ts:174](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/lib/lib.ts#L174) | Unresolved argument of date-fns#format |
| 32 | `DATEFNS-008` | [src/lib/lib.ts:175](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/lib/lib.ts#L175) | Unresolved argument of date-fns#format |
| 33 | `DATEFNS-008` | [src/lib/lib.ts:179](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/lib/lib.ts#L179) | Unresolved argument of date-fns#format |
| 34 | `DATEFNS-008` | [src/lib/lib.ts:180](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/lib/lib.ts#L180) | Unresolved argument of date-fns#format |
| 35 | `DATEFNS-008` | [src/lib/lib.ts:206](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/lib/lib.ts#L206) | Unresolved argument of date-fns#format |
| 36 | `DATEFNS-008` | [src/lib/lib.ts:206](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/lib/lib.ts#L206) | Unresolved argument of date-fns#format |
| 37 | `DATEFNS-008` | [src/lib/lib.ts:207](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/lib/lib.ts#L207) | Unresolved argument of date-fns#format |
| 38 | `DATEFNS-008` | [src/lib/lib.ts:207](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/lib/lib.ts#L207) | Unresolved argument of date-fns#format |
| 39 | `DATEFNS-008` | [src/shortcutItems.ts:95](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/shortcutItems.ts#L95) | Unresolved argument of date-fns#format |
| 40 | `DATEFNS-008` | [src/shortcutItems.ts:109](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/shortcutItems.ts#L109) | Unresolved argument of date-fns#format |
| 41 | `DATEFNS-008` | [src/shortcutItems.ts:116](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/shortcutItems.ts#L116) | Unresolved argument of date-fns#format |
| 42 | `DATEFNS-008` | [src/shortcutItems.ts:127](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/shortcutItems.ts#L127) | Unresolved argument of date-fns#format |
| 43 | `DATEFNS-008` | [src/shortcutItems.ts:133](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/shortcutItems.ts#L133) | Unresolved argument of date-fns#format |
| 44 | `DATEFNS-010` | [src/calendar/boundaries.ts:114](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/calendar/boundaries.ts#L114) | Unresolved argument of date-fns#addDays |
| 45 | `DATEFNS-010` | [src/components/MonthlyCalendar.tsx:882](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/MonthlyCalendar.tsx#L882) | Unresolved argument of date-fns#addDays |
| 46 | `DATEFNS-010` | [src/components/TwoLineCalendar.tsx:84](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/TwoLineCalendar.tsx#L84) | Unresolved argument of date-fns#addDays |
| 47 | `DATEFNS-010` | [src/hooks/useCalendarData.ts:51](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/hooks/useCalendarData.ts#L51) | Unresolved argument of date-fns#addDays |
| 48 | `DATEFNS-010` | [src/journals/weeklyJournal.ts:56](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/journals/weeklyJournal.ts#L56) | Unresolved argument of date-fns#addDays |
| 49 | `DATEFNS-010` | [src/lib/lib.ts:153](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/lib/lib.ts#L153) | Unresolved argument of date-fns#addDays |
| 50 | `DATEFNS-010` | [src/lib/lib.ts:157](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/lib/lib.ts#L157) | Unresolved argument of date-fns#addDays |
| 51 | `DATEFNS-011` | [src/components/JournalPreview.tsx:69](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/JournalPreview.tsx#L69) | Unresolved argument of date-fns#parse |
| 52 | `DATEFNS-012` | [src/components/MonthlyCalendar.tsx:74](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/components/MonthlyCalendar.tsx#L74) | Cannot verify date-fns#eachDayOfInterval start, end |
| 53 | `DATEFNS-012` | [src/journals/nav.ts:240](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/journals/nav.ts#L240) | Cannot verify date-fns#eachDayOfInterval start, end |
| 54 | `DATEFNS-012` | [src/journals/weeklyJournal.ts:163](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/journals/weeklyJournal.ts#L163) | Cannot verify date-fns#eachDayOfInterval start, end |
| 55 | `REACT-001` | [src/calendar/left-calendar.ts:103](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/calendar/left-calendar.ts#L103) | Unresolved argument of react#default.createElement |
| 56 | `REACT-001` | [src/calendar/left-calendar.ts:108](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/calendar/left-calendar.ts#L108) | Unresolved argument of react#default.createElement |
| 57 | `REACT-001` | [src/calendar/left-calendar.ts:161](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/calendar/left-calendar.ts#L161) | Unresolved argument of react#default.createElement |
| 58 | `REACT-DOM-001` | [src/calendar/left-calendar.ts:105](https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number/blob/7fead73c5eb9db9b322028a1b37fb3b58c6db082/src/calendar/left-calendar.ts#L105) | Unresolved argument of react-dom/client#createRoot |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `date-fns` | 4.1.0 | 0 | 13 | 54 | 0 |
| `react` | 19.2.3 | 0 | 35 | 3 | 0 |
| `@vitejs/plugin-react` | 5.1.2 | 0 | 0 | 0 | 6 |
| `react-dom` | 19.2.3 | 0 | 1 | 1 | 0 |
| `vite` | 7.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **49** | **58** | **6** |

<details>
<summary>Results by rule (15 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 10 | 43 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 3 | 7 | 0 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 0 | 1 | 0 |
| [`DATEFNS-012`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/eachDayOfInterval/index.ts#L60-L89) | 0 | 0 | 3 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 3 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 21 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.1.2 (rules cover 6.x), `vite` 7.3.0 (rules cover 8.x).
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@logseq/libs`, `@semantic-release/changelog`, `@semantic-release/exec`, `@semantic-release/git`, `@types/node`, `@types/react`, `@types/react-dom`, `conventional-changelog-conventionalcommits`, `cz-conventional-changelog`, `date-holidays`, `jest`, `logseq-l10n`, `lunar-typescript`, `semantic-release`, `ts-jest`, `typescript`, `vite-plugin-logseq`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/YU000jp/logseq-plugin-show-weekday-and-week-number.git
cd logseq-plugin-show-weekday-and-week-number
git checkout 7fead73c5eb9db9b322028a1b37fb3b58c6db082
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

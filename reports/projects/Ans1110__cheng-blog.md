# Ans1110/cheng-blog

The scan reported no problems. 75 of the 2,151 checks stayed open.

| | |
|---|---|
| Project | [Ans1110/cheng-blog](https://github.com/Ans1110/cheng-blog) |
| Commit | [`7d8783d`](https://github.com/Ans1110/cheng-blog/tree/7d8783d011ad36bd39314aa003dd220192df6129) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 205 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,151 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,051 | The code follows the rule |
| Open | 75 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,025 | The rule does not concern this place or the installed version |
| **Total** | **2,151** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Ans1110__cheng-blog.csv](Ans1110__cheng-blog.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 47 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 17 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 11 | Another function builds it. |
| **Total** | **75** | |

<details>
<summary>All 75 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [app/(public)/record/kpop/board/page.tsx:149](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/app/%28public%29/record/kpop/board/page.tsx#L149) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [app/admin/board/page.tsx:91](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/app/admin/board/page.tsx#L91) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [app/admin/daily/page.tsx:93](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/app/admin/daily/page.tsx#L93) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [app/admin/posts/page.tsx:106](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/app/admin/posts/page.tsx#L106) | Unresolved argument of date-fns#format |
| 5 | `DATEFNS-008` | [app/admin/projects/page.tsx:124](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/app/admin/projects/page.tsx#L124) | Unresolved argument of date-fns#format |
| 6 | `DATEFNS-008` | [components/admin/CreatedAtField.tsx:9](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/admin/CreatedAtField.tsx#L9) | A condition decides whether date-fns#format runs |
| 7 | `DATEFNS-008` | [components/admin/NoteEditor.tsx:471](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/admin/NoteEditor.tsx#L471) | A condition decides whether date-fns#format runs |
| 8 | `DATEFNS-008` | [components/admin/NotesPanel.tsx:195](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/admin/NotesPanel.tsx#L195) | A condition decides whether date-fns#format runs |
| 9 | `DATEFNS-008` | [components/admin/RecentItemsList.tsx:64](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/admin/RecentItemsList.tsx#L64) | Unresolved argument of date-fns#format |
| 10 | `DATEFNS-008` | [components/notes/NotesPageClient.tsx:262](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/notes/NotesPageClient.tsx#L262) | Unresolved argument of date-fns#format |
| 11 | `DATEFNS-008` | [components/record/DailyPostCard.tsx:43](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/record/DailyPostCard.tsx#L43) | Unresolved argument of date-fns#format |
| 12 | `DATEFNS-008` | [components/record/DailyPostModal.tsx:74](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/record/DailyPostModal.tsx#L74) | A condition decides whether date-fns#format runs |
| 13 | `DATEFNS-008` | [components/record/board/Constellation.tsx:285](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/record/board/Constellation.tsx#L285) | Unresolved argument of date-fns#format |
| 14 | `DATEFNS-008` | [components/record/board/Constellation.tsx:294](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/record/board/Constellation.tsx#L294) | Unresolved argument of date-fns#format |
| 15 | `DATEFNS-008` | [components/record/film/FilmModal.tsx:42](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/record/film/FilmModal.tsx#L42) | A condition decides whether date-fns#format runs |
| 16 | `DATEFNS-008` | [components/record/ive/PlacementFields.tsx:102](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/record/ive/PlacementFields.tsx#L102) | A condition decides whether date-fns#format runs |
| 17 | `DATEFNS-008` | [components/ui/date-picker.tsx:54](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/ui/date-picker.tsx#L54) | A condition decides whether date-fns#format runs |
| 18 | `DATEFNS-008` | [components/ui/date-picker.tsx:98](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/ui/date-picker.tsx#L98) | A condition decides whether date-fns#format runs |
| 19 | `DATEFNS-008` | [components/ui/date-picker.tsx:99](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/ui/date-picker.tsx#L99) | A condition decides whether date-fns#format runs |
| 20 | `DATEFNS-008` | [components/ui/date-picker.tsx:109](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/ui/date-picker.tsx#L109) | A condition decides whether date-fns#format runs |
| 21 | `DATEFNS-008` | [components/ui/date-picker.tsx:121](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/ui/date-picker.tsx#L121) | A condition decides whether date-fns#format runs |
| 22 | `DATEFNS-008` | [components/ui/date-picker.tsx:134](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/ui/date-picker.tsx#L134) | A condition decides whether date-fns#format runs |
| 23 | `DATEFNS-011` | [components/ui/date-picker.tsx:17](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/ui/date-picker.tsx#L17) | A condition decides whether date-fns#parse runs |
| 24 | `DRIZZLE-011` | [db/index.ts:20](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/db/index.ts#L20) | Cannot verify drizzle-orm/mysql2#drizzle mode |
| 25 | `DRIZZLE-016` | [api/board.ts:127](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/api/board.ts#L127) | A condition decides whether drizzle-orm/mysql2#drizzle runs |
| 26 | `DRIZZLE-016` | [api/learning.ts:113](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/api/learning.ts#L113) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 27 | `DRIZZLE-016` | [api/notes.ts:245](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/api/notes.ts#L245) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 28 | `DRIZZLE-016` | [api/post.ts:218](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/api/post.ts#L218) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 29 | `DRIZZLE-016` | [api/project.ts:206](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/api/project.ts#L206) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 30 | `DRIZZLE-018` | [api/auth.ts:61](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/api/auth.ts#L61) | A condition decides whether drizzle-orm/mysql2#drizzle runs |
| 31 | `DRIZZLE-018` | [api/daily.ts:59](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/api/daily.ts#L59) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 32 | `NEXT-HANDLER-001` | [app/api/\[...path\]/route.ts:6](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/app/api/%5B...path%5D/route.ts#L6) | Unresolved entry GET |
| 33 | `NEXT-HANDLER-001` | [app/api/\[...path\]/route.ts:7](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/app/api/%5B...path%5D/route.ts#L7) | Unresolved entry POST |
| 34 | `NEXT-HANDLER-001` | [app/api/\[...path\]/route.ts:8](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/app/api/%5B...path%5D/route.ts#L8) | Unresolved entry PUT |
| 35 | `NEXT-HANDLER-001` | [app/api/\[...path\]/route.ts:9](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/app/api/%5B...path%5D/route.ts#L9) | Unresolved entry DELETE |
| 36 | `NEXT-HANDLER-001` | [app/api/\[...path\]/route.ts:10](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/app/api/%5B...path%5D/route.ts#L10) | Unresolved entry PATCH |
| 37 | `NEXT-IMAGE-001` | [components/ui/image.tsx:36](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/ui/image.tsx#L36) | Cannot verify next/image#default width, height |
| 38 | `NEXT-ISR-001` | [app/api/\[...path\]/route.ts:6](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/app/api/%5B...path%5D/route.ts#L6) | Unresolved entry GET |
| 39 | `NEXT-ISR-001` | [app/api/\[...path\]/route.ts:7](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/app/api/%5B...path%5D/route.ts#L7) | Unresolved entry POST |
| 40 | `NEXT-ISR-001` | [app/api/\[...path\]/route.ts:8](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/app/api/%5B...path%5D/route.ts#L8) | Unresolved entry PUT |
| 41 | `NEXT-ISR-001` | [app/api/\[...path\]/route.ts:9](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/app/api/%5B...path%5D/route.ts#L9) | Unresolved entry DELETE |
| 42 | `NEXT-ISR-001` | [app/api/\[...path\]/route.ts:10](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/app/api/%5B...path%5D/route.ts#L10) | Unresolved entry PATCH |
| 43 | `NEXT-LINK-001` | [app/(public)/record/kpop/page.tsx:108](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/app/%28public%29/record/kpop/page.tsx#L108) | Cannot verify next/link#default href, as |
| 44 | `NEXT-LINK-001` | [app/(public)/record/page.tsx:187](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/app/%28public%29/record/page.tsx#L187) | Cannot verify next/link#default href, as |
| 45 | `NEXT-LINK-001` | [app/admin/projects/page.tsx:108](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/app/admin/projects/page.tsx#L108) | Cannot verify next/link#default href, as |
| 46 | `NEXT-LINK-001` | [app/admin/projects/page.tsx:115](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/app/admin/projects/page.tsx#L115) | Cannot verify next/link#default href, as |
| 47 | `NEXT-LINK-001` | [components/admin/AdminLayoutClient.tsx:124](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/admin/AdminLayoutClient.tsx#L124) | Cannot verify next/link#default href, as |
| 48 | `NEXT-LINK-001` | [components/dream/ArticleShell.tsx:39](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/dream/ArticleShell.tsx#L39) | Cannot verify next/link#default href, as |
| 49 | `NEXT-LINK-001` | [components/layout/Footer.tsx:42](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/layout/Footer.tsx#L42) | Cannot verify next/link#default href, as |
| 50 | `NEXT-LINK-001` | [components/layout/Header.tsx:94](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/layout/Header.tsx#L94) | Cannot verify next/link#default href, as |
| 51 | `NEXT-LINK-001` | [components/layout/Header.tsx:107](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/layout/Header.tsx#L107) | Cannot verify next/link#default href, as |
| 52 | `NEXT-LINK-001` | [components/layout/Header.tsx:158](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/layout/Header.tsx#L158) | Cannot verify next/link#default href, as |
| 53 | `NEXT-LINK-001` | [components/layout/Header.tsx:211](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/layout/Header.tsx#L211) | Cannot verify next/link#default href, as |
| 54 | `NEXT-LINK-001` | [components/record/ive/ArchiveSection.tsx:339](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/record/ive/ArchiveSection.tsx#L339) | Cannot verify next/link#default href, as |
| 55 | `NEXT-LINK-001` | [components/record/ive/ArchiveSection.tsx:370](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/record/ive/ArchiveSection.tsx#L370) | Cannot verify next/link#default href, as |
| 56 | `NEXT-LINK-001` | [components/record/ive/Specials.tsx:34](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/record/ive/Specials.tsx#L34) | Cannot verify next/link#default href, as |
| 57 | `NEXT-LINK-001` | [components/ui/project-card.tsx:68](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/ui/project-card.tsx#L68) | Cannot verify next/link#default href, as |
| 58 | `NEXT-LINK-001` | [components/ui/section-header.tsx:35](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/ui/section-header.tsx#L35) | Cannot verify next/link#default href, as |
| 59 | `NEXT-RENDER-001` | [app/(public)/record/kpop/archive/chant/\[slug\]/page.tsx:13](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/app/%28public%29/record/kpop/archive/chant/%5Bslug%5D/page.tsx#L13) | Unresolved return for generateStaticParams |
| 60 | `REACT-DOM-003` | [components/layout/Header.tsx:262](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/layout/Header.tsx#L262) | A condition decides whether react-dom#createPortal runs |
| 61 | `RHF-010` | [components/ui/controlled-input.tsx:31](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/ui/controlled-input.tsx#L31) | Cannot verify react-hook-form#Controller name |
| 62 | `RHF-010` | [components/ui/controlled-select.tsx:47](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/ui/controlled-select.tsx#L47) | Cannot verify react-hook-form#Controller name |
| 63 | `RHF-010` | [components/ui/controlled-switch.tsx:24](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/ui/controlled-switch.tsx#L24) | Cannot verify react-hook-form#Controller name |
| 64 | `RHF-010` | [components/ui/controlled-textarea.tsx:30](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/components/ui/controlled-textarea.tsx#L30) | Cannot verify react-hook-form#Controller name |
| 65 | `TQ-QUERY-006` | [hooks/useAdminAuth.ts:45](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/hooks/useAdminAuth.ts#L45) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 66 | `TQ-QUERY-006` | [hooks/useBoard.ts:61](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/hooks/useBoard.ts#L61) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 67 | `TQ-QUERY-006` | [hooks/useIve.ts:89](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/hooks/useIve.ts#L89) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 68 | `TQ-QUERY-006` | [hooks/useIve.ts:119](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/hooks/useIve.ts#L119) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 69 | `TQ-QUERY-012` | [hooks/useCategories.ts:98](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/hooks/useCategories.ts#L98) | Cannot verify @tanstack/react-query#useQuery enabled |
| 70 | `TQ-QUERY-012` | [hooks/useDaily.ts:35](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/hooks/useDaily.ts#L35) | Cannot verify @tanstack/react-query#useQuery enabled |
| 71 | `TQ-QUERY-012` | [hooks/useFilms.ts:35](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/hooks/useFilms.ts#L35) | Cannot verify @tanstack/react-query#useQuery enabled |
| 72 | `TQ-QUERY-012` | [hooks/useLearning.ts:92](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/hooks/useLearning.ts#L92) | Cannot verify @tanstack/react-query#useQuery enabled |
| 73 | `TQ-QUERY-012` | [hooks/useNotes.ts:92](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/hooks/useNotes.ts#L92) | Cannot verify @tanstack/react-query#useQuery enabled |
| 74 | `TQ-QUERY-012` | [hooks/usePosts.ts:102](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/hooks/usePosts.ts#L102) | Cannot verify @tanstack/react-query#useQuery enabled |
| 75 | `TQ-QUERY-012` | [hooks/useProjects.ts:94](https://github.com/Ans1110/cheng-blog/blob/7d8783d011ad36bd39314aa003dd220192df6129/hooks/useProjects.ts#L94) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.0 | 0 | 271 | 28 | 1,024 |
| `@tanstack/react-query` | 5.90.12 | 0 | 255 | 11 | 0 |
| `drizzle-orm` | 0.45.1 | 0 | 212 | 8 | 0 |
| `zod` | 4.2.1 | 0 | 138 | 0 | 0 |
| `react` | 19.2.3 | 0 | 131 | 0 | 0 |
| `react-hook-form` | 7.69.0 | 0 | 34 | 4 | 0 |
| `date-fns` | 4.1.0 | 0 | 6 | 23 | 0 |
| `mysql2` | 3.16.0 | 0 | 2 | 0 | 0 |
| `zustand` | 5.0.9 | 0 | 2 | 0 | 0 |
| `hono` | 4.11.1 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.2.3 | 0 | 0 | 1 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,051** | **75** | **1,025** |

<details>
<summary>Results by rule (73 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 6 | 22 | 0 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 14 | 0 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 172 | 0 | 0 |
| [`DRIZZLE-016`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 4 | 5 | 0 |
| [`DRIZZLE-017`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/db.ts#L480-L488) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 11 | 2 | 0 |
| [`DRIZZLE-021`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/query-builders/insert.ts#L273-L279) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-023`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-024`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 3 | 0 | 0 |
| [`HONO-016`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/cookie.ts#L261-L267) | 0 | 0 | 0 | 1 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 1 | 0 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 420 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 41 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 420 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 74 | 0 | 12 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 6 | 0 | 37 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 29 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 5 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 5 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 43 | 16 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 43 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 32 | 0 | 37 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 5 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 44 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 41 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 25 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 38 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 64 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 4 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 6 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 6 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 6 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 6 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 6 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 4 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 62 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 19 | 4 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 16 | 7 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 23 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 62 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 23 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 23 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 23 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 27 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 7 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 11 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 93 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.11.1 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@types/bcryptjs`, `@types/node`, `@types/react`, `@types/react-dom`, `babel-plugin-react-compiler`, `bcryptjs`, `class-variance-authority`, `cloudinary`, `clsx`, `drizzle-kit`, `eslint`, `eslint-config-next`, `framer-motion`, `highlight.js`, `lucide-react`, `next-themes`, `pdfjs-dist`, `react-day-picker`, `react-markdown`, `rehype-highlight`, `remark-gfm`, `sonner`, `tailwind-merge`, `tailwind-scrollbar`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Ans1110/cheng-blog.git
cd cheng-blog
git checkout 7d8783d011ad36bd39314aa003dd220192df6129
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

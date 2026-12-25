# Cereal38/rhova

The scan reported no problems. 109 of the 548 checks stayed open.

| | |
|---|---|
| Project | [Cereal38/rhova](https://github.com/Cereal38/rhova) |
| Commit | [`5499ec9`](https://github.com/Cereal38/rhova/tree/5499ec94ae99f8a36192918c6284e0300df3ac8d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 97 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 548 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 60 | The code follows the rule |
| Open | 109 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 379 | The rule does not concern this place or the installed version |
| **Total** | **548** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Cereal38__rhova.csv](Cereal38__rhova.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 53 | Usually a project-wide gap, listed below, keeps these checks open. |
| A configuration value cannot be read | 23 | For example, a function builds the configuration. |
| The rendered output cannot be read | 18 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **109** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.ts:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/next.config.ts#L1))

<details>
<summary>All 109 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-APP-001` | [app/contact/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/contact/page.tsx#L1) | - |
| 2 | `NEXT-APP-001` | [app/create/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/create/page.tsx#L1) | - |
| 3 | `NEXT-APP-001` | [app/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/page.tsx#L1) | - |
| 4 | `NEXT-APP-001` | [app/quiz/\[roomCode\]/host/question/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/host/question/page.tsx#L1) | - |
| 5 | `NEXT-APP-001` | [app/quiz/\[roomCode\]/host/waiting-room/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/host/waiting-room/page.tsx#L1) | - |
| 6 | `NEXT-APP-001` | [app/quiz/\[roomCode\]/player/question/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/player/question/page.tsx#L1) | - |
| 7 | `NEXT-APP-001` | [app/quiz/\[roomCode\]/player/waiting-room/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/player/waiting-room/page.tsx#L1) | - |
| 8 | `NEXT-APP-001` | [app/start/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/start/page.tsx#L1) | - |
| 9 | `NEXT-CLIENT-001` | [app/quiz/\[roomCode\]/host/question/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/host/question/page.tsx#L1) | - |
| 10 | `NEXT-CLIENT-001` | [app/quiz/\[roomCode\]/host/question/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/host/question/page.tsx#L1) | - |
| 11 | `NEXT-CLIENT-001` | [app/quiz/\[roomCode\]/player/question/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/player/question/page.tsx#L1) | - |
| 12 | `NEXT-CLIENT-001` | [app/quiz/\[roomCode\]/player/question/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/player/question/page.tsx#L1) | - |
| 13 | `NEXT-CLIENT-001` | [app/quiz/\[roomCode\]/player/waiting-room/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/player/waiting-room/page.tsx#L1) | - |
| 14 | `NEXT-CLIENT-001` | [app/quiz/\[roomCode\]/player/waiting-room/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/player/waiting-room/page.tsx#L1) | - |
| 15 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 16 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/next.config.ts#L1) | Unresolved configuration field distDir |
| 17 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/next.config.ts#L1) | Unresolved configuration field basePath |
| 18 | `NEXT-EXPORT-001` | [next.config.ts:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/next.config.ts#L1) | Unresolved configuration combination |
| 19 | `NEXT-FETCH-001` | [app/contact/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/contact/layout.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-FETCH-001` | [app/contact/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/contact/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-FETCH-001` | [app/create/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/create/layout.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-FETCH-001` | [app/create/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/create/page.tsx#L1) | - |
| 23 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/layout.tsx#L1) | - |
| 24 | `NEXT-FETCH-001` | [app/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/page.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXT-FETCH-001` | [app/quiz/\[roomCode\]/host/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/host/layout.tsx#L1) | - |
| 26 | `NEXT-FETCH-001` | [app/quiz/\[roomCode\]/host/question/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/host/question/layout.tsx#L1) | Unresolved nested view calls |
| 27 | `NEXT-FETCH-001` | [app/quiz/\[roomCode\]/host/waiting-room/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/host/waiting-room/page.tsx#L1) | Unresolved nested view calls |
| 28 | `NEXT-FETCH-001` | [app/quiz/\[roomCode\]/player/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/player/layout.tsx#L1) | - |
| 29 | `NEXT-FETCH-001` | [app/quiz/\[roomCode\]/player/question/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/player/question/layout.tsx#L1) | - |
| 30 | `NEXT-FETCH-001` | [app/start/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/start/layout.tsx#L1) | Unresolved nested view calls |
| 31 | `NEXT-FETCH-001` | [app/start/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/start/page.tsx#L1) | Unresolved nested view calls |
| 32 | `NEXT-GROUP-001` | [app/contact/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/contact/page.tsx#L1) | - |
| 33 | `NEXT-GROUP-001` | [app/create/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/create/page.tsx#L1) | - |
| 34 | `NEXT-GROUP-001` | [app/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/page.tsx#L1) | - |
| 35 | `NEXT-GROUP-001` | [app/start/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/start/page.tsx#L1) | - |
| 36 | `NEXT-LAYOUT-001` | [app/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/layout.tsx#L1) | - |
| 37 | `NEXT-LINK-001` | [components/topbar.tsx:26](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/components/topbar.tsx#L26) | Cannot verify next/link#default href, as |
| 38 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/next.config.ts#L1) | Unresolved configuration combination |
| 39 | `NEXT-META-001` | [app/contact/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/contact/layout.tsx#L1) | - |
| 40 | `NEXT-META-001` | [app/contact/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/contact/page.tsx#L1) | - |
| 41 | `NEXT-META-001` | [app/create/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/create/layout.tsx#L1) | - |
| 42 | `NEXT-META-001` | [app/create/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/create/page.tsx#L1) | - |
| 43 | `NEXT-META-001` | [app/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/layout.tsx#L1) | - |
| 44 | `NEXT-META-001` | [app/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/page.tsx#L1) | - |
| 45 | `NEXT-META-001` | [app/quiz/\[roomCode\]/host/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/host/layout.tsx#L1) | - |
| 46 | `NEXT-META-001` | [app/quiz/\[roomCode\]/host/question/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/host/question/layout.tsx#L1) | - |
| 47 | `NEXT-META-001` | [app/quiz/\[roomCode\]/host/question/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/host/question/page.tsx#L1) | - |
| 48 | `NEXT-META-001` | [app/quiz/\[roomCode\]/host/waiting-room/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/host/waiting-room/page.tsx#L1) | - |
| 49 | `NEXT-META-001` | [app/quiz/\[roomCode\]/player/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/player/layout.tsx#L1) | - |
| 50 | `NEXT-META-001` | [app/quiz/\[roomCode\]/player/question/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/player/question/layout.tsx#L1) | - |
| 51 | `NEXT-META-001` | [app/quiz/\[roomCode\]/player/question/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/player/question/page.tsx#L1) | - |
| 52 | `NEXT-META-001` | [app/quiz/\[roomCode\]/player/waiting-room/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/player/waiting-room/page.tsx#L1) | - |
| 53 | `NEXT-META-001` | [app/start/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/start/layout.tsx#L1) | - |
| 54 | `NEXT-META-001` | [app/start/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/start/page.tsx#L1) | - |
| 55 | `NEXT-RSC-001` | [app/contact/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/contact/layout.tsx#L1) | Unresolved nested view calls |
| 56 | `NEXT-RSC-001` | [app/contact/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/contact/page.tsx#L1) | Unresolved nested view calls |
| 57 | `NEXT-RSC-001` | [app/create/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/create/layout.tsx#L1) | Unresolved nested view calls |
| 58 | `NEXT-RSC-001` | [app/create/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/create/page.tsx#L1) | - |
| 59 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/layout.tsx#L1) | - |
| 60 | `NEXT-RSC-001` | [app/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/page.tsx#L1) | Unresolved nested view calls |
| 61 | `NEXT-RSC-001` | [app/quiz/\[roomCode\]/host/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/host/layout.tsx#L1) | - |
| 62 | `NEXT-RSC-001` | [app/quiz/\[roomCode\]/host/question/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/host/question/layout.tsx#L1) | Unresolved nested view calls |
| 63 | `NEXT-RSC-001` | [app/quiz/\[roomCode\]/host/waiting-room/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/host/waiting-room/page.tsx#L1) | Unresolved nested view calls |
| 64 | `NEXT-RSC-001` | [app/quiz/\[roomCode\]/not-found.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/not-found.tsx#L1) | - |
| 65 | `NEXT-RSC-001` | [app/quiz/\[roomCode\]/player/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/player/layout.tsx#L1) | - |
| 66 | `NEXT-RSC-001` | [app/quiz/\[roomCode\]/player/question/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/player/question/layout.tsx#L1) | - |
| 67 | `NEXT-RSC-001` | [app/start/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/start/layout.tsx#L1) | Unresolved nested view calls |
| 68 | `NEXT-RSC-001` | [app/start/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/start/page.tsx#L1) | Unresolved nested view calls |
| 69 | `NEXT-RSC-001` | [components/clickable-logo.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/components/clickable-logo.tsx#L1) | - |
| 70 | `NEXT-RSC-001` | [components/gradient-background.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/components/gradient-background.tsx#L1) | - |
| 71 | `NEXT-RSC-001` | [components/topbar.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/components/topbar.tsx#L1) | - |
| 72 | `NEXT-RSC-001` | [components/ui/button.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/components/ui/button.tsx#L1) | - |
| 73 | `NEXT-RSC-001` | [components/ui/card.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/components/ui/card.tsx#L1) | - |
| 74 | `NEXT-RSC-001` | [lib/routes.ts:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/lib/routes.ts#L1) | - |
| 75 | `NEXT-RSC-001` | [lib/utils.ts:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/lib/utils.ts#L1) | - |
| 76 | `NEXT-RUNTIME-002` | [app/contact/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/contact/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 77 | `NEXT-RUNTIME-002` | [app/contact/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/contact/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 78 | `NEXT-RUNTIME-002` | [app/create/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/create/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 79 | `NEXT-RUNTIME-002` | [app/create/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/create/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 80 | `NEXT-RUNTIME-002` | [app/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 81 | `NEXT-RUNTIME-002` | [app/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 82 | `NEXT-RUNTIME-002` | [app/quiz/\[roomCode\]/host/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/host/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 83 | `NEXT-RUNTIME-002` | [app/quiz/\[roomCode\]/host/question/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/host/question/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 84 | `NEXT-RUNTIME-002` | [app/quiz/\[roomCode\]/host/question/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/host/question/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 85 | `NEXT-RUNTIME-002` | [app/quiz/\[roomCode\]/host/waiting-room/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/host/waiting-room/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 86 | `NEXT-RUNTIME-002` | [app/quiz/\[roomCode\]/player/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/player/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 87 | `NEXT-RUNTIME-002` | [app/quiz/\[roomCode\]/player/question/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/player/question/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 88 | `NEXT-RUNTIME-002` | [app/quiz/\[roomCode\]/player/question/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/player/question/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 89 | `NEXT-RUNTIME-002` | [app/quiz/\[roomCode\]/player/waiting-room/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/player/waiting-room/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 90 | `NEXT-RUNTIME-002` | [app/start/layout.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/start/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 91 | `NEXT-RUNTIME-002` | [app/start/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/start/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 92 | `NEXT-SCRIPT-001` | [app/quiz/\[roomCode\]/host/question/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/host/question/page.tsx#L1) | Unsupported view flow |
| 93 | `NEXT-SCRIPT-001` | [app/quiz/\[roomCode\]/player/question/page.tsx:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/app/quiz/%5BroomCode%5D/player/question/page.tsx#L1) | Unsupported view flow |
| 94 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/next.config.ts#L1) | Unresolved configuration field target |
| 95 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 96 | `RHF-001` | [components/ui/form.tsx:40](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 97 | `RHF-010` | [components/ui/form.tsx:40](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 98 | `SOCKETIO-001` | [server.ts:188](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/server.ts#L188) | Unresolved argument of socket.io#Server |
| 99 | `SOCKETIO-001` | [server.ts:216](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/server.ts#L216) | Unresolved argument of socket.io#Server |
| 100 | `SOCKETIO-001` | [server.ts:272](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/server.ts#L272) | A condition decides whether socket.io#Server runs |
| 101 | `SOCKETIO-001` | [server.ts:305](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/server.ts#L305) | Unresolved argument of socket.io#Server |
| 102 | `SOCKETIO-001` | [server.ts:314](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/server.ts#L314) | Unresolved argument of socket.io#Server |
| 103 | `SOCKETIO-001` | [server.ts:325](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/server.ts#L325) | A condition decides whether socket.io#Server runs |
| 104 | `SOCKETIO-001` | [server.ts:379](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/server.ts#L379) | A condition decides whether socket.io#Server runs |
| 105 | `SOCKETIO-001` | [server.ts:409](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/server.ts#L409) | A condition decides whether socket.io#Server runs |
| 106 | `SOCKETIO-001` | [server.ts:429](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/server.ts#L429) | A condition decides whether socket.io#Server runs |
| 107 | `SOCKETIO-001` | [server.ts:433](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/server.ts#L433) | A condition decides whether socket.io#Server runs |
| 108 | `SOCKETIO-001` | [server.ts:467](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/server.ts#L467) | Unresolved argument of socket.io#Server |
| 109 | `SOCKETIO-004` | [server.ts:44](https://github.com/Cereal38/rhova/blob/5499ec94ae99f8a36192918c6284e0300df3ac8d/server.ts#L44) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.6 | 0 | 15 | 95 | 379 |
| `react` | 19.2.3 | 0 | 35 | 0 | 0 |
| `socket.io` | 4.8.3 | 0 | 0 | 12 | 0 |
| `zod` | 4.3.6 | 0 | 10 | 0 | 0 |
| `react-hook-form` | 7.72.1 | 0 | 0 | 2 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **60** | **109** | **379** |

<details>
<summary>Results by rule (36 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 166 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 8 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 166 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 6 | 26 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 13 | 3 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 4 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 1 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 14 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 16 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 21 | 3 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 16 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 2 | 13 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 14 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 11 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 5 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@tailwindcss/postcss`, `@types/canvas-confetti`, `@types/node`, `@types/react`, `@types/react-dom`, `canvas-confetti`, `class-variance-authority`, `clsx`, `eslint`, `eslint-config-next`, `lucide-react`, `next-intl`, `qrcode.react`, `radix-ui`, `shadcn`, `socket.io-client`, `tailwind-merge`, `tsup`, `tsx`, `tw-animate-css`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Cereal38/rhova.git
cd rhova
git checkout 5499ec94ae99f8a36192918c6284e0300df3ac8d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# codewpurpose/new_cwp

The scan reported no problems. 160 of the 3,639 checks stayed open.

| | |
|---|---|
| Project | [codewpurpose/new_cwp](https://github.com/codewpurpose/new_cwp), "The CodeWithPurpose website and interactive learning platform" |
| Commit | [`d005445`](https://github.com/codewpurpose/new_cwp/tree/d005445aef5a46788cc805d13fbd4f30ae8c30ec) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 618 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,639 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 801 | The code follows the rule |
| Open | 160 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,678 | The rule does not concern this place or the installed version |
| **Total** | **3,639** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [codewpurpose__new_cwp.csv.gz](codewpurpose__new_cwp.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The code may not run | 64 | It depends on a condition that the source does not settle. |
| The rendered output cannot be read | 64 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 19 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 11 | Another function builds it. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **160** | |

<details>
<summary>All 160 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [src/components/KoalaMascot.tsx:149](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/KoalaMascot.tsx#L149) | Conditional module reachability |
| 2 | `NEXT-ACTION-001` | [src/components/newsletter/NewsletterPopup.tsx:21](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/newsletter/NewsletterPopup.tsx#L21) | Conditional module reachability |
| 3 | `NEXT-ACTION-001` | [src/components/playground/CodeEditor.tsx:20](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/CodeEditor.tsx#L20) | Conditional module reachability |
| 4 | `NEXT-ACTION-001` | [src/components/playground/InlineRunner.tsx:19](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/InlineRunner.tsx#L19) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [src/components/playground/MLBuilder.tsx:96](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/MLBuilder.tsx#L96) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [src/components/playground/OutputConsole.tsx:11](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/OutputConsole.tsx#L11) | Conditional module reachability |
| 7 | `NEXT-ACTION-001` | [src/components/playground/OutputConsole.tsx:17](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/OutputConsole.tsx#L17) | Conditional module reachability |
| 8 | `NEXT-ACTION-001` | [src/components/playground/OutputConsole.tsx:52](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/OutputConsole.tsx#L52) | Conditional module reachability |
| 9 | `NEXT-ACTION-001` | [src/components/playground/OutputConsole.tsx:143](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/OutputConsole.tsx#L143) | Conditional module reachability |
| 10 | `NEXT-ACTION-001` | [src/components/playground/Playground.tsx:161](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/Playground.tsx#L161) | Conditional module reachability |
| 11 | `NEXT-ACTION-001` | [src/components/playground/examples.ts:16](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/examples.ts#L16) | Conditional module reachability |
| 12 | `NEXT-ACTION-001` | [src/components/playground/examples.ts:169](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/examples.ts#L169) | Conditional module reachability |
| 13 | `NEXT-ACTION-001` | [src/components/playground/examples.ts:171](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/examples.ts#L171) | Conditional module reachability |
| 14 | `NEXT-ACTION-001` | [src/components/playground/ml-pipeline.ts:39](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L39) | Conditional module reachability |
| 15 | `NEXT-ACTION-001` | [src/components/playground/ml-pipeline.ts:84](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L84) | Conditional module reachability |
| 16 | `NEXT-ACTION-001` | [src/components/playground/ml-pipeline.ts:86](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L86) | Conditional module reachability |
| 17 | `NEXT-ACTION-001` | [src/components/playground/ml-pipeline.ts:97](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L97) | Conditional module reachability |
| 18 | `NEXT-ACTION-001` | [src/components/playground/ml-pipeline.ts:104](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L104) | Conditional module reachability |
| 19 | `NEXT-ACTION-001` | [src/components/playground/ml-pipeline.ts:105](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L105) | Conditional module reachability |
| 20 | `NEXT-ACTION-001` | [src/components/playground/ml-pipeline.ts:106](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L106) | Conditional module reachability |
| 21 | `NEXT-ACTION-001` | [src/components/playground/ml-pipeline.ts:109](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L109) | Conditional module reachability |
| 22 | `NEXT-ACTION-001` | [src/components/playground/ml-pipeline.ts:114](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L114) | Conditional module reachability |
| 23 | `NEXT-ACTION-001` | [src/components/playground/ml-pipeline.ts:120](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L120) | Conditional module reachability |
| 24 | `NEXT-ACTION-001` | [src/components/playground/ml-pipeline.ts:308](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L308) | Conditional module reachability |
| 25 | `NEXT-ACTION-001` | [src/components/playground/ml-pipeline.ts:348](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L348) | Conditional module reachability |
| 26 | `NEXT-ACTION-001` | [src/components/playground/ml-pipeline.ts:455](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L455) | Conditional module reachability |
| 27 | `NEXT-ACTION-001` | [src/components/webplay/WebPlaygroundFull.tsx:58](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/webplay/WebPlaygroundFull.tsx#L58) | Conditional module reachability |
| 28 | `NEXT-ACTION-001` | [src/components/webplay/starters.ts:10](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/webplay/starters.ts#L10) | Conditional module reachability |
| 29 | `NEXT-ACTION-001` | [src/components/webplay/starters.ts:269](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/webplay/starters.ts#L269) | Conditional module reachability |
| 30 | `NEXT-ACTION-001` | [src/components/webplay/starters.ts:271](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/webplay/starters.ts#L271) | Conditional module reachability |
| 31 | `NEXT-ACTION-001` | [src/lib/supabase/with-clerk.tsx:13](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/lib/supabase/with-clerk.tsx#L13) | Conditional module reachability |
| 32 | `NEXT-ACTION-001` | [src/lib/supabase/with-clerk.tsx:28](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/lib/supabase/with-clerk.tsx#L28) | Conditional module reachability |
| 33 | `NEXT-CACHE-001` | [src/components/KoalaMascot.tsx:149](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/KoalaMascot.tsx#L149) | Conditional module reachability |
| 34 | `NEXT-CACHE-001` | [src/components/newsletter/NewsletterPopup.tsx:21](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/newsletter/NewsletterPopup.tsx#L21) | Conditional module reachability |
| 35 | `NEXT-CACHE-001` | [src/components/playground/CodeEditor.tsx:20](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/CodeEditor.tsx#L20) | Conditional module reachability |
| 36 | `NEXT-CACHE-001` | [src/components/playground/InlineRunner.tsx:19](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/InlineRunner.tsx#L19) | Conditional module reachability |
| 37 | `NEXT-CACHE-001` | [src/components/playground/MLBuilder.tsx:96](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/MLBuilder.tsx#L96) | Conditional module reachability |
| 38 | `NEXT-CACHE-001` | [src/components/playground/OutputConsole.tsx:11](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/OutputConsole.tsx#L11) | Conditional module reachability |
| 39 | `NEXT-CACHE-001` | [src/components/playground/OutputConsole.tsx:17](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/OutputConsole.tsx#L17) | Conditional module reachability |
| 40 | `NEXT-CACHE-001` | [src/components/playground/OutputConsole.tsx:52](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/OutputConsole.tsx#L52) | Conditional module reachability |
| 41 | `NEXT-CACHE-001` | [src/components/playground/OutputConsole.tsx:143](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/OutputConsole.tsx#L143) | Conditional module reachability |
| 42 | `NEXT-CACHE-001` | [src/components/playground/Playground.tsx:161](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/Playground.tsx#L161) | Conditional module reachability |
| 43 | `NEXT-CACHE-001` | [src/components/playground/examples.ts:16](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/examples.ts#L16) | Conditional module reachability |
| 44 | `NEXT-CACHE-001` | [src/components/playground/examples.ts:169](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/examples.ts#L169) | Conditional module reachability |
| 45 | `NEXT-CACHE-001` | [src/components/playground/examples.ts:171](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/examples.ts#L171) | Conditional module reachability |
| 46 | `NEXT-CACHE-001` | [src/components/playground/ml-pipeline.ts:39](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L39) | Conditional module reachability |
| 47 | `NEXT-CACHE-001` | [src/components/playground/ml-pipeline.ts:84](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L84) | Conditional module reachability |
| 48 | `NEXT-CACHE-001` | [src/components/playground/ml-pipeline.ts:86](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L86) | Conditional module reachability |
| 49 | `NEXT-CACHE-001` | [src/components/playground/ml-pipeline.ts:97](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L97) | Conditional module reachability |
| 50 | `NEXT-CACHE-001` | [src/components/playground/ml-pipeline.ts:104](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L104) | Conditional module reachability |
| 51 | `NEXT-CACHE-001` | [src/components/playground/ml-pipeline.ts:105](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L105) | Conditional module reachability |
| 52 | `NEXT-CACHE-001` | [src/components/playground/ml-pipeline.ts:106](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L106) | Conditional module reachability |
| 53 | `NEXT-CACHE-001` | [src/components/playground/ml-pipeline.ts:109](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L109) | Conditional module reachability |
| 54 | `NEXT-CACHE-001` | [src/components/playground/ml-pipeline.ts:114](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L114) | Conditional module reachability |
| 55 | `NEXT-CACHE-001` | [src/components/playground/ml-pipeline.ts:120](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L120) | Conditional module reachability |
| 56 | `NEXT-CACHE-001` | [src/components/playground/ml-pipeline.ts:308](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L308) | Conditional module reachability |
| 57 | `NEXT-CACHE-001` | [src/components/playground/ml-pipeline.ts:348](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L348) | Conditional module reachability |
| 58 | `NEXT-CACHE-001` | [src/components/playground/ml-pipeline.ts:455](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/playground/ml-pipeline.ts#L455) | Conditional module reachability |
| 59 | `NEXT-CACHE-001` | [src/components/webplay/WebPlaygroundFull.tsx:58](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/webplay/WebPlaygroundFull.tsx#L58) | Conditional module reachability |
| 60 | `NEXT-CACHE-001` | [src/components/webplay/starters.ts:10](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/webplay/starters.ts#L10) | Conditional module reachability |
| 61 | `NEXT-CACHE-001` | [src/components/webplay/starters.ts:269](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/webplay/starters.ts#L269) | Conditional module reachability |
| 62 | `NEXT-CACHE-001` | [src/components/webplay/starters.ts:271](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/webplay/starters.ts#L271) | Conditional module reachability |
| 63 | `NEXT-CACHE-001` | [src/lib/supabase/with-clerk.tsx:13](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/lib/supabase/with-clerk.tsx#L13) | Conditional module reachability |
| 64 | `NEXT-CACHE-001` | [src/lib/supabase/with-clerk.tsx:28](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/lib/supabase/with-clerk.tsx#L28) | Conditional module reachability |
| 65 | `NEXT-FETCH-001` | [src/app/about/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/about/page.tsx#L1) | Unresolved nested view calls |
| 66 | `NEXT-FETCH-001` | [src/app/blog/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/blog/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 67 | `NEXT-FETCH-001` | [src/app/chapters/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/chapters/page.tsx#L1) | Unresolved nested view calls |
| 68 | `NEXT-FETCH-001` | [src/app/courses/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/courses/page.tsx#L1) | Unresolved nested view calls |
| 69 | `NEXT-FETCH-001` | [src/app/donate/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/donate/page.tsx#L1) | Unresolved nested view calls |
| 70 | `NEXT-FETCH-001` | [src/app/hackathon/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/hackathon/page.tsx#L1) | Unresolved nested view calls |
| 71 | `NEXT-FETCH-001` | [src/app/impact/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/impact/page.tsx#L1) | Unresolved nested view calls |
| 72 | `NEXT-FETCH-001` | [src/app/join/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/join/page.tsx#L1) | Unresolved nested view calls |
| 73 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 74 | `NEXT-FETCH-001` | [src/app/learn/computer-vision/(chapters)/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/computer-vision/%28chapters%29/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 75 | `NEXT-FETCH-001` | [src/app/learn/computer-vision/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/computer-vision/page.tsx#L1) | Unresolved nested view calls |
| 76 | `NEXT-FETCH-001` | [src/app/learn/financial-literacy/(chapters)/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/financial-literacy/%28chapters%29/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 77 | `NEXT-FETCH-001` | [src/app/learn/financial-literacy/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/financial-literacy/page.tsx#L1) | Unresolved nested view calls |
| 78 | `NEXT-FETCH-001` | [src/app/learn/github/(chapters)/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/github/%28chapters%29/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 79 | `NEXT-FETCH-001` | [src/app/learn/github/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/github/page.tsx#L1) | Unresolved nested view calls |
| 80 | `NEXT-FETCH-001` | [src/app/learn/health-in-tech/(chapters)/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/health-in-tech/%28chapters%29/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 81 | `NEXT-FETCH-001` | [src/app/learn/health-in-tech/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/health-in-tech/page.tsx#L1) | Unresolved nested view calls |
| 82 | `NEXT-FETCH-001` | [src/app/learn/html-css/(chapters)/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/html-css/%28chapters%29/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 83 | `NEXT-FETCH-001` | [src/app/learn/html-css/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/html-css/page.tsx#L1) | Unresolved nested view calls |
| 84 | `NEXT-FETCH-001` | [src/app/learn/ml/(chapters)/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/ml/%28chapters%29/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 85 | `NEXT-FETCH-001` | [src/app/learn/ml/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/ml/page.tsx#L1) | Unresolved nested view calls |
| 86 | `NEXT-FETCH-001` | [src/app/learn/python/(chapters)/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/python/%28chapters%29/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 87 | `NEXT-FETCH-001` | [src/app/learn/python/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/python/page.tsx#L1) | Unresolved nested view calls |
| 88 | `NEXT-FETCH-001` | [src/app/learn/roblox/(chapters)/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/roblox/%28chapters%29/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 89 | `NEXT-FETCH-001` | [src/app/learn/roblox/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/roblox/page.tsx#L1) | Unresolved nested view calls |
| 90 | `NEXT-FETCH-001` | [src/app/learn/vibecoding/(chapters)/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/vibecoding/%28chapters%29/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 91 | `NEXT-FETCH-001` | [src/app/learn/vibecoding/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/vibecoding/page.tsx#L1) | Unresolved nested view calls |
| 92 | `NEXT-FETCH-001` | [src/app/playground/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/playground/page.tsx#L1) | Unresolved nested view calls |
| 93 | `NEXT-FETCH-001` | [src/app/playground/web/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/playground/web/page.tsx#L1) | Unresolved nested view calls |
| 94 | `NEXT-FETCH-001` | [src/app/projects/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/projects/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 95 | `NEXT-FETCH-001` | [src/app/projects/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/projects/page.tsx#L1) | Unresolved nested view calls |
| 96 | `NEXT-FETCH-001` | [src/app/resources/ai-coding/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/resources/ai-coding/page.tsx#L1) | Unresolved nested view calls |
| 97 | `NEXT-HANDLER-001` | [src/app/api/account-welcome/route.ts:48](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/api/account-welcome/route.ts#L48) | Unresolved result flow for POST |
| 98 | `NEXT-HANDLER-001` | [src/app/api/subscribe/route.ts:78](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/api/subscribe/route.ts#L78) | Unresolved result flow for POST |
| 99 | `NEXT-IMAGE-001` | [src/components/KodaGreeting.tsx:106](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/KodaGreeting.tsx#L106) | Cannot verify next/image#default width, height |
| 100 | `NEXT-IMAGE-001` | [src/components/TeamCard.tsx:102](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/TeamCard.tsx#L102) | Cannot verify next/image#default width, height |
| 101 | `NEXT-IMAGE-001` | [src/components/TeamCard.tsx:256](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/TeamCard.tsx#L256) | Cannot verify next/image#default width, height |
| 102 | `NEXT-ISR-001` | [src/app/api/account-welcome/route.ts:48](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/api/account-welcome/route.ts#L48) | Unresolved invocation target |
| 103 | `NEXT-ISR-001` | [src/app/api/subscribe/route.ts:78](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/api/subscribe/route.ts#L78) | Unresolved invocation target |
| 104 | `NEXT-LINK-001` | [src/app/resources/ai-coding/page.tsx:117](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/resources/ai-coding/page.tsx#L117) | Cannot verify next/link#default href, as |
| 105 | `NEXT-LINK-001` | [src/components/courses/CourseEntry.tsx:192](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/courses/CourseEntry.tsx#L192) | Cannot verify next/link#default href, as |
| 106 | `NEXT-LINK-001` | [src/components/learn/cards/CtaBand.tsx:44](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/learn/cards/CtaBand.tsx#L44) | Cannot verify next/link#default href, as |
| 107 | `NEXT-LINK-001` | [src/components/learn/cards/LessonCard.tsx:25](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/learn/cards/LessonCard.tsx#L25) | Cannot verify next/link#default href, as |
| 108 | `NEXT-LINK-001` | [src/components/learn/shell/LearnChapterHeader.tsx:23](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/learn/shell/LearnChapterHeader.tsx#L23) | Cannot verify next/link#default href, as |
| 109 | `NEXT-LINK-001` | [src/components/learn/shell/LessonQuiz.tsx:410](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/learn/shell/LessonQuiz.tsx#L410) | Cannot verify next/link#default href, as |
| 110 | `NEXT-LINK-001` | [src/components/learn/shell/LessonQuiz.tsx:458](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/learn/shell/LessonQuiz.tsx#L458) | Cannot verify next/link#default href, as |
| 111 | `NEXT-LINK-001` | [src/components/learn/space/CourseSwitcher.tsx:57](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/learn/space/CourseSwitcher.tsx#L57) | Cannot verify next/link#default href, as |
| 112 | `NEXT-RENDER-001` | [src/app/learn/computer-vision/(chapters)/\[slug\]/page.tsx:66](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/computer-vision/%28chapters%29/%5Bslug%5D/page.tsx#L66) | Unresolved return for generateStaticParams |
| 113 | `NEXT-RENDER-001` | [src/app/learn/financial-literacy/(chapters)/\[slug\]/page.tsx:70](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/financial-literacy/%28chapters%29/%5Bslug%5D/page.tsx#L70) | Unresolved return for generateStaticParams |
| 114 | `NEXT-RENDER-001` | [src/app/learn/github/(chapters)/\[slug\]/page.tsx:64](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/github/%28chapters%29/%5Bslug%5D/page.tsx#L64) | Unresolved return for generateStaticParams |
| 115 | `NEXT-RENDER-001` | [src/app/learn/health-in-tech/(chapters)/\[slug\]/page.tsx:70](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/health-in-tech/%28chapters%29/%5Bslug%5D/page.tsx#L70) | Unresolved return for generateStaticParams |
| 116 | `NEXT-RENDER-001` | [src/app/learn/html-css/(chapters)/\[slug\]/page.tsx:70](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/html-css/%28chapters%29/%5Bslug%5D/page.tsx#L70) | Unresolved return for generateStaticParams |
| 117 | `NEXT-RENDER-001` | [src/app/learn/ml/(chapters)/\[slug\]/page.tsx:66](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/ml/%28chapters%29/%5Bslug%5D/page.tsx#L66) | Unresolved return for generateStaticParams |
| 118 | `NEXT-RENDER-001` | [src/app/learn/python/(chapters)/\[slug\]/page.tsx:84](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/python/%28chapters%29/%5Bslug%5D/page.tsx#L84) | Unresolved return for generateStaticParams |
| 119 | `NEXT-RENDER-001` | [src/app/learn/roblox/(chapters)/\[slug\]/page.tsx:50](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/roblox/%28chapters%29/%5Bslug%5D/page.tsx#L50) | Unresolved return for generateStaticParams |
| 120 | `NEXT-RENDER-001` | [src/app/learn/vibecoding/(chapters)/\[slug\]/page.tsx:80](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/vibecoding/%28chapters%29/%5Bslug%5D/page.tsx#L80) | Unresolved return for generateStaticParams |
| 121 | `NEXT-RSC-001` | [src/app/about/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/about/page.tsx#L1) | Unresolved nested view calls |
| 122 | `NEXT-RSC-001` | [src/app/blog/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/blog/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 123 | `NEXT-RSC-001` | [src/app/chapters/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/chapters/page.tsx#L1) | Unresolved nested view calls |
| 124 | `NEXT-RSC-001` | [src/app/courses/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/courses/page.tsx#L1) | Unresolved nested view calls |
| 125 | `NEXT-RSC-001` | [src/app/donate/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/donate/page.tsx#L1) | Unresolved nested view calls |
| 126 | `NEXT-RSC-001` | [src/app/hackathon/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/hackathon/page.tsx#L1) | Unresolved nested view calls |
| 127 | `NEXT-RSC-001` | [src/app/impact/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/impact/page.tsx#L1) | Unresolved nested view calls |
| 128 | `NEXT-RSC-001` | [src/app/join/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/join/page.tsx#L1) | Unresolved nested view calls |
| 129 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 130 | `NEXT-RSC-001` | [src/app/learn/computer-vision/(chapters)/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/computer-vision/%28chapters%29/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 131 | `NEXT-RSC-001` | [src/app/learn/computer-vision/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/computer-vision/page.tsx#L1) | Unresolved nested view calls |
| 132 | `NEXT-RSC-001` | [src/app/learn/financial-literacy/(chapters)/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/financial-literacy/%28chapters%29/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 133 | `NEXT-RSC-001` | [src/app/learn/financial-literacy/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/financial-literacy/page.tsx#L1) | Unresolved nested view calls |
| 134 | `NEXT-RSC-001` | [src/app/learn/github/(chapters)/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/github/%28chapters%29/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 135 | `NEXT-RSC-001` | [src/app/learn/github/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/github/page.tsx#L1) | Unresolved nested view calls |
| 136 | `NEXT-RSC-001` | [src/app/learn/health-in-tech/(chapters)/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/health-in-tech/%28chapters%29/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 137 | `NEXT-RSC-001` | [src/app/learn/health-in-tech/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/health-in-tech/page.tsx#L1) | Unresolved nested view calls |
| 138 | `NEXT-RSC-001` | [src/app/learn/html-css/(chapters)/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/html-css/%28chapters%29/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 139 | `NEXT-RSC-001` | [src/app/learn/html-css/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/html-css/page.tsx#L1) | Unresolved nested view calls |
| 140 | `NEXT-RSC-001` | [src/app/learn/ml/(chapters)/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/ml/%28chapters%29/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 141 | `NEXT-RSC-001` | [src/app/learn/ml/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/ml/page.tsx#L1) | Unresolved nested view calls |
| 142 | `NEXT-RSC-001` | [src/app/learn/python/(chapters)/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/python/%28chapters%29/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 143 | `NEXT-RSC-001` | [src/app/learn/python/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/python/page.tsx#L1) | Unresolved nested view calls |
| 144 | `NEXT-RSC-001` | [src/app/learn/roblox/(chapters)/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/roblox/%28chapters%29/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 145 | `NEXT-RSC-001` | [src/app/learn/roblox/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/roblox/page.tsx#L1) | Unresolved nested view calls |
| 146 | `NEXT-RSC-001` | [src/app/learn/vibecoding/(chapters)/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/vibecoding/%28chapters%29/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 147 | `NEXT-RSC-001` | [src/app/learn/vibecoding/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/learn/vibecoding/page.tsx#L1) | Unresolved nested view calls |
| 148 | `NEXT-RSC-001` | [src/app/playground/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/playground/page.tsx#L1) | Unresolved nested view calls |
| 149 | `NEXT-RSC-001` | [src/app/playground/web/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/playground/web/page.tsx#L1) | Unresolved nested view calls |
| 150 | `NEXT-RSC-001` | [src/app/projects/\[slug\]/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/projects/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 151 | `NEXT-RSC-001` | [src/app/projects/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/projects/page.tsx#L1) | Unresolved nested view calls |
| 152 | `NEXT-RSC-001` | [src/app/resources/ai-coding/page.tsx:1](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/app/resources/ai-coding/page.tsx#L1) | Unresolved nested view calls |
| 153 | `REACT-014` | [src/components/learn/reader/useTrackProgress.ts:29](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/components/learn/reader/useTrackProgress.ts#L29) | Unresolved argument of react#useSyncExternalStore |
| 154 | `RESEND-004` | [src/lib/email/resend.ts:42](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/lib/email/resend.ts#L42) | Unresolved argument of resend#Resend |
| 155 | `SUPABASE-002` | [src/lib/supabase/client.ts:25](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/lib/supabase/client.ts#L25) | Unresolved argument of @supabase/supabase-js#createClient |
| 156 | `SUPABASE-002` | [src/lib/supabase/server.ts:41](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/lib/supabase/server.ts#L41) | Unresolved argument of @supabase/supabase-js#createClient |
| 157 | `SUPABASE-002` | [src/lib/supabase/with-clerk.tsx:18](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/lib/supabase/with-clerk.tsx#L18) | Unresolved argument of @supabase/supabase-js#createClient |
| 158 | `SUPABASE-003` | [src/lib/supabase/client.ts:25](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/lib/supabase/client.ts#L25) | Unresolved argument of @supabase/supabase-js#createClient |
| 159 | `SUPABASE-003` | [src/lib/supabase/server.ts:41](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/lib/supabase/server.ts#L41) | Unresolved argument of @supabase/supabase-js#createClient |
| 160 | `SUPABASE-003` | [src/lib/supabase/with-clerk.tsx:18](https://github.com/codewpurpose/new_cwp/blob/d005445aef5a46788cc805d13fbd4f30ae8c30ec/src/lib/supabase/with-clerk.tsx#L18) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.4 | 0 | 527 | 152 | 2,678 |
| `react` | 19.2.4 | 0 | 265 | 1 | 0 |
| `@supabase/supabase-js` | 2.116.0 | 0 | 4 | 6 | 0 |
| `@clerk/nextjs` | 7.9.2 | 0 | 3 | 0 | 0 |
| `resend` | 6.27.0 | 0 | 1 | 1 | 0 |
| `react-dom` | 19.2.4 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **801** | **160** | **2,678** |

<details>
<summary>Results by rule (45 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CLERK-NEXT-001`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`CLERK-NEXT-006`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/auth.ts#L74-L81) | 0 | 1 | 0 | 0 |
| [`CLERK-NEXT-009`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/currentUser.ts#L33-L46) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 32 | 1,240 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 38 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 32 | 1,240 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 92 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 14 | 32 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 25 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 2 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 3 | 3 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 2 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 40 | 8 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 46 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REDIRECT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L91-L108) | 0 | 8 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 2 | 9 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 350 | 32 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 48 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 45 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 4 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 3 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 58 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 61 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 136 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 3 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 3 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@radix-ui/colors`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `clsx`, `eslint`, `eslint-config-next`, `lucide-react`, `motion`, `shadcn`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/codewpurpose/new_cwp.git
cd new_cwp
git checkout d005445aef5a46788cc805d13fbd4f30ae8c30ec
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

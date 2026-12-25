# compute-toys/compute.toys

The scan reported no problems. 114 of the 576 checks stayed open.

| | |
|---|---|
| Project | [compute-toys/compute.toys](https://github.com/compute-toys/compute.toys) |
| Commit | [`6c62642`](https://github.com/compute-toys/compute.toys/tree/6c62642b145a48147fa195cdfe560b16f28c5908) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 96 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 576 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 117 | The code follows the rule |
| Open | 114 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 345 | The rule does not concern this place or the installed version |
| **Total** | **576** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [compute-toys__compute.toys.csv](compute-toys__compute.toys.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 60 | Usually a project-wide gap, listed below, keeps these checks open. |
| The code may not run | 28 | It depends on a condition that the source does not settle. |
| The rendered output cannot be read | 10 | It comes from other components or from a condition. |
| A configuration value cannot be read | 6 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 4 | Another function builds it. |
| **Total** | **114** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/next.config.ts#L1))

<details>
<summary>All 114 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [app/login/actions.ts:8](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/login/actions.ts#L8) | - |
| 2 | `NEXT-ACTION-001` | [app/login/actions.ts:29](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/login/actions.ts#L29) | - |
| 3 | `NEXT-ACTION-001` | [app/login/actions.ts:50](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/login/actions.ts#L50) | - |
| 4 | `NEXT-ACTION-001` | [components/timer.tsx:10](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/components/timer.tsx#L10) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [components/wgputoycontroller.tsx:791](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/components/wgputoycontroller.tsx#L791) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [lib/engine/bind.ts:253](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/engine/bind.ts#L253) | Conditional module reachability |
| 7 | `NEXT-ACTION-001` | [lib/engine/blit.ts:78](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/engine/blit.ts#L78) | Conditional module reachability |
| 8 | `NEXT-ACTION-001` | [lib/engine/blit.ts:86](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/engine/blit.ts#L86) | Conditional module reachability |
| 9 | `NEXT-ACTION-001` | [lib/engine/bufferio.ts:5](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/engine/bufferio.ts#L5) | Conditional module reachability |
| 10 | `NEXT-ACTION-001` | [lib/engine/hdr.ts:3](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/engine/hdr.ts#L3) | Conditional module reachability |
| 11 | `NEXT-ACTION-001` | [lib/engine/image.ts:31](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/engine/image.ts#L31) | Conditional module reachability |
| 12 | `NEXT-ACTION-001` | [lib/engine/index.ts:37](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/engine/index.ts#L37) | Conditional module reachability |
| 13 | `NEXT-ACTION-001` | [lib/engine/preprocessor.ts:22](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/engine/preprocessor.ts#L22) | Conditional module reachability |
| 14 | `NEXT-ACTION-001` | [lib/engine/preprocessor.ts:44](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/engine/preprocessor.ts#L44) | Conditional module reachability |
| 15 | `NEXT-ACTION-001` | [lib/engine/profiler.ts:125](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/engine/profiler.ts#L125) | Conditional module reachability |
| 16 | `NEXT-ACTION-001` | [lib/engine/utils.ts:8](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/engine/utils.ts#L8) | Conditional module reachability |
| 17 | `NEXT-ACTION-001` | [lib/engine/utils.ts:30](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/engine/utils.ts#L30) | Conditional module reachability |
| 18 | `NEXT-ACTION-001` | [lib/engine/utils.ts:44](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/engine/utils.ts#L44) | Conditional module reachability |
| 19 | `NEXT-ACTION-001` | [lib/engine/utils.ts:75](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/engine/utils.ts#L75) | Conditional module reachability |
| 20 | `NEXT-ACTION-001` | [lib/engine/utils.ts:82](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/engine/utils.ts#L82) | Conditional module reachability |
| 21 | `NEXT-ACTION-001` | [lib/grammars/slang.ts:3](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/grammars/slang.ts#L3) | Conditional module reachability |
| 22 | `NEXT-ACTION-001` | [lib/grammars/slang.ts:32](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/grammars/slang.ts#L32) | Conditional module reachability |
| 23 | `NEXT-ACTION-001` | [lib/grammars/wgsl.ts:6](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/grammars/wgsl.ts#L6) | Conditional module reachability |
| 24 | `NEXT-ACTION-001` | [lib/grammars/wgsl.ts:28](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/grammars/wgsl.ts#L28) | Conditional module reachability |
| 25 | `NEXT-ACTION-001` | [lib/slang/binding-parser.ts:155](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/slang/binding-parser.ts#L155) | Conditional module reachability |
| 26 | `NEXT-ACTION-001` | [lib/slang/compiler.ts:169](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/slang/compiler.ts#L169) | Conditional module reachability |
| 27 | `NEXT-ACTION-001` | [lib/slang/compiler.ts:179](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/slang/compiler.ts#L179) | Conditional module reachability |
| 28 | `NEXT-ACTION-001` | [lib/slang/glue.ts:10](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/slang/glue.ts#L10) | Conditional module reachability |
| 29 | `NEXT-ACTION-001` | [lib/slang/language-server.ts:11](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/slang/language-server.ts#L11) | Conditional module reachability |
| 30 | `NEXT-ACTION-001` | [lib/slang/language-server.ts:208](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/slang/language-server.ts#L208) | Conditional module reachability |
| 31 | `NEXT-ACTION-001` | [lib/util/debounce.ts:9](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/util/debounce.ts#L9) | Conditional module reachability |
| 32 | `NEXT-APP-001` | [app/auth/confirm/route.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/auth/confirm/route.ts#L1) | - |
| 33 | `NEXT-APP-001` | [app/embed/\[id\]/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/embed/%5Bid%5D/page.tsx#L1) | - |
| 34 | `NEXT-APP-001` | [app/error/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/error/page.tsx#L1) | - |
| 35 | `NEXT-APP-001` | [app/list/\[page\]/json/route.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/list/%5Bpage%5D/json/route.ts#L1) | - |
| 36 | `NEXT-APP-001` | [app/list/\[page\]/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/list/%5Bpage%5D/page.tsx#L1) | - |
| 37 | `NEXT-APP-001` | [app/login/otp/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/login/otp/page.tsx#L1) | - |
| 38 | `NEXT-APP-001` | [app/login/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/login/page.tsx#L1) | - |
| 39 | `NEXT-APP-001` | [app/new/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/new/page.tsx#L1) | - |
| 40 | `NEXT-APP-001` | [app/private/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/private/page.tsx#L1) | - |
| 41 | `NEXT-APP-001` | [app/search/\[query\]/\[page\]/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/search/%5Bquery%5D/%5Bpage%5D/page.tsx#L1) | - |
| 42 | `NEXT-APP-001` | [app/userid/\[id\]/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/userid/%5Bid%5D/page.tsx#L1) | - |
| 43 | `NEXT-APP-001` | [app/view/\[id\]/json/route.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/view/%5Bid%5D/json/route.ts#L1) | - |
| 44 | `NEXT-APP-001` | [app/view/\[id\]/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/view/%5Bid%5D/page.tsx#L1) | - |
| 45 | `NEXT-APP-001` | [app/view/\[id\]/wgsl/route.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/view/%5Bid%5D/wgsl/route.ts#L1) | - |
| 46 | `NEXT-CLIENT-001` | [app/error/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/error/page.tsx#L1) | - |
| 47 | `NEXT-CLIENT-001` | [app/error/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/error/page.tsx#L1) | - |
| 48 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 49 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/next.config.ts#L1) | Unresolved configuration field distDir |
| 50 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/next.config.ts#L1) | Unresolved configuration field basePath |
| 51 | `NEXT-FETCH-001` | [app/embed/\[id\]/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/embed/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 52 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/layout.tsx#L1) | Unresolved nested view calls |
| 53 | `NEXT-FETCH-001` | [app/list/\[page\]/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/list/%5Bpage%5D/page.tsx#L1) | Unresolved nested view calls |
| 54 | `NEXT-FETCH-001` | [app/login/otp/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/login/otp/page.tsx#L1) | - |
| 55 | `NEXT-FETCH-001` | [app/login/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/login/page.tsx#L1) | - |
| 56 | `NEXT-FETCH-001` | [app/new/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/new/page.tsx#L1) | - |
| 57 | `NEXT-FETCH-001` | [app/private/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/private/page.tsx#L1) | - |
| 58 | `NEXT-FETCH-001` | [app/search/\[query\]/\[page\]/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/search/%5Bquery%5D/%5Bpage%5D/page.tsx#L1) | Unresolved nested view calls |
| 59 | `NEXT-FETCH-001` | [app/userid/\[id\]/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/userid/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 60 | `NEXT-FETCH-001` | [app/view/\[id\]/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/view/%5Bid%5D/page.tsx#L1) | - |
| 61 | `NEXT-GROUP-001` | [app/error/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/error/page.tsx#L1) | - |
| 62 | `NEXT-GROUP-001` | [app/login/otp/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/login/otp/page.tsx#L1) | - |
| 63 | `NEXT-GROUP-001` | [app/login/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/login/page.tsx#L1) | - |
| 64 | `NEXT-GROUP-001` | [app/new/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/new/page.tsx#L1) | - |
| 65 | `NEXT-GROUP-001` | [app/private/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/private/page.tsx#L1) | - |
| 66 | `NEXT-HANDLER-001` | [app/auth/confirm/route.ts:6](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/auth/confirm/route.ts#L6) | Unresolved result flow for GET |
| 67 | `NEXT-HANDLER-001` | [app/list/\[page\]/json/route.ts:6](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/list/%5Bpage%5D/json/route.ts#L6) | Unresolved result flow for GET |
| 68 | `NEXT-HANDLER-001` | [app/view/\[id\]/json/route.ts:6](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/view/%5Bid%5D/json/route.ts#L6) | Unresolved result flow for GET |
| 69 | `NEXT-HANDLER-001` | [app/view/\[id\]/wgsl/route.ts:5](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/view/%5Bid%5D/wgsl/route.ts#L5) | Unresolved result flow for GET |
| 70 | `NEXT-IMAGE-001` | [components/editor/texturepicker.tsx:48](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/components/editor/texturepicker.tsx#L48) | Cannot verify next/image#default width, height |
| 71 | `NEXT-IMAGE-001` | [components/editor/texturepicker.tsx:152](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/components/editor/texturepicker.tsx#L152) | Cannot verify next/image#default width, height |
| 72 | `NEXT-IMAGE-001` | [components/global/avatar.tsx:35](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/components/global/avatar.tsx#L35) | Cannot verify next/image#default width, height |
| 73 | `NEXT-IMAGE-001` | [components/profileshaders.tsx:228](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/components/profileshaders.tsx#L228) | Cannot verify next/image#default width, height |
| 74 | `NEXT-IMAGE-001` | [components/shaderlist.tsx:47](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/components/shaderlist.tsx#L47) | Cannot verify next/image#default width, height |
| 75 | `NEXT-LAYOUT-001` | [app/layout.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/layout.tsx#L1) | - |
| 76 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/next.config.ts#L1) | Unresolved configuration combination |
| 77 | `NEXT-META-001` | [app/embed/\[id\]/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/embed/%5Bid%5D/page.tsx#L1) | - |
| 78 | `NEXT-META-001` | [app/error/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/error/page.tsx#L1) | - |
| 79 | `NEXT-META-001` | [app/layout.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/layout.tsx#L1) | - |
| 80 | `NEXT-META-001` | [app/list/\[page\]/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/list/%5Bpage%5D/page.tsx#L1) | - |
| 81 | `NEXT-META-001` | [app/login/otp/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/login/otp/page.tsx#L1) | - |
| 82 | `NEXT-META-001` | [app/login/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/login/page.tsx#L1) | - |
| 83 | `NEXT-META-001` | [app/new/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/new/page.tsx#L1) | - |
| 84 | `NEXT-META-001` | [app/private/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/private/page.tsx#L1) | - |
| 85 | `NEXT-META-001` | [app/search/\[query\]/\[page\]/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/search/%5Bquery%5D/%5Bpage%5D/page.tsx#L1) | - |
| 86 | `NEXT-META-001` | [app/userid/\[id\]/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/userid/%5Bid%5D/page.tsx#L1) | - |
| 87 | `NEXT-META-001` | [app/view/\[id\]/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/view/%5Bid%5D/page.tsx#L1) | - |
| 88 | `NEXT-RSC-001` | [app/auth/confirm/route.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/auth/confirm/route.ts#L1) | - |
| 89 | `NEXT-RSC-001` | [app/embed/\[id\]/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/embed/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 90 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/layout.tsx#L1) | Unresolved nested view calls |
| 91 | `NEXT-RSC-001` | [app/list/\[page\]/json/route.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/list/%5Bpage%5D/json/route.ts#L1) | - |
| 92 | `NEXT-RSC-001` | [app/list/\[page\]/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/list/%5Bpage%5D/page.tsx#L1) | Unresolved nested view calls |
| 93 | `NEXT-RSC-001` | [app/login/actions.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/login/actions.ts#L1) | - |
| 94 | `NEXT-RSC-001` | [app/login/otp/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/login/otp/page.tsx#L1) | - |
| 95 | `NEXT-RSC-001` | [app/login/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/login/page.tsx#L1) | - |
| 96 | `NEXT-RSC-001` | [app/new/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/new/page.tsx#L1) | - |
| 97 | `NEXT-RSC-001` | [app/not-found.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/not-found.tsx#L1) | - |
| 98 | `NEXT-RSC-001` | [app/private/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/private/page.tsx#L1) | - |
| 99 | `NEXT-RSC-001` | [app/search/\[query\]/\[page\]/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/search/%5Bquery%5D/%5Bpage%5D/page.tsx#L1) | Unresolved nested view calls |
| 100 | `NEXT-RSC-001` | [app/userid/\[id\]/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/userid/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 101 | `NEXT-RSC-001` | [app/view/\[id\]/json/route.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/view/%5Bid%5D/json/route.ts#L1) | - |
| 102 | `NEXT-RSC-001` | [app/view/\[id\]/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/view/%5Bid%5D/page.tsx#L1) | - |
| 103 | `NEXT-RSC-001` | [app/view/\[id\]/wgsl/route.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/view/%5Bid%5D/wgsl/route.ts#L1) | - |
| 104 | `NEXT-RSC-001` | [components/footer.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/components/footer.tsx#L1) | - |
| 105 | `NEXT-RSC-001` | [lib/list.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/list.ts#L1) | - |
| 106 | `NEXT-RSC-001` | [lib/supabase/middleware.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/supabase/middleware.ts#L1) | - |
| 107 | `NEXT-RSC-001` | [lib/supabase/server.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/supabase/server.ts#L1) | - |
| 108 | `NEXT-RSC-001` | [lib/util/urlutils.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/util/urlutils.ts#L1) | - |
| 109 | `NEXT-RSC-001` | [lib/view/server.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/lib/view/server.tsx#L1) | - |
| 110 | `NEXT-RSC-001` | [middleware.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/middleware.ts#L1) | - |
| 111 | `NEXT-SCRIPT-001` | [app/error/page.tsx:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/app/error/page.tsx#L1) | - |
| 112 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/next.config.ts#L1) | Unresolved configuration field target |
| 113 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 114 | `REACT-016` | [components/wgputoycontroller.tsx:349](https://github.com/compute-toys/compute.toys/blob/6c62642b145a48147fa195cdfe560b16f28c5908/components/wgputoycontroller.tsx#L349) | Unresolved argument of react#useEffect |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.8 | 0 | 27 | 113 | 345 |
| `react` | 19.1.1 | 0 | 89 | 1 | 0 |
| `@supabase/supabase-js` | 2.76.1 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.1.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **117** | **114** | **345** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 31 | 128 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 14 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 159 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 2 | 20 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 10 | 1 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 5 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 4 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 5 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 4 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 27 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 11 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 23 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 4 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 15 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 9 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 35 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 51 | 0 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 46 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@emotion/react`, `@emotion/styled`, `@fontsource/lobster`, `@fortawesome/fontawesome-svg-core`, `@fortawesome/free-brands-svg-icons`, `@fortawesome/react-fontawesome`, `@giscus/react`, `@monaco-editor/react`, `@mui/icons-material`, `@mui/lab`, `@mui/material`, `@mui/utils`, `@opennextjs/cloudflare`, `@react-hook/resize-observer`, `@supabase/ssr`, `@types/emscripten`, `@types/memoizee`, `@types/node`, `@types/react`, `@webgpu/types`, `async-mutex`, `depcheck`, `dotenv`, `esbuild`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-n`, `eslint-plugin-prettier`, `firacode`, `jotai`, `jotai-game`, `memoizee`, `monaco-editor`, `next-navigation-guard`, `next-plausible`, `prettier`, `prettier-plugin-organize-imports`, `react-draggable`, `sharp`, `supabase`, `typescript`, `use-animation-frame`, `uuid`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/compute-toys/compute.toys.git
cd compute.toys
git checkout 6c62642b145a48147fa195cdfe560b16f28c5908
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

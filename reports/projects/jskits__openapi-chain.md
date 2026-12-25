# jskits/openapi-chain

The scan reported no problems. 89 of the 265 checks stayed open.

| | |
|---|---|
| Project | [jskits/openapi-chain](https://github.com/jskits/openapi-chain) |
| Commit | [`4212636`](https://github.com/jskits/openapi-chain/tree/42126365d104cab8156e827a8bd9fb0a1ba10d26) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 188 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 265 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 42 | The code follows the rule |
| Open | 89 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 134 | The rule does not concern this place or the installed version |
| **Total** | **265** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [jskits__openapi-chain.csv](jskits__openapi-chain.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 31 | Usually a project-wide gap, listed below, keeps these checks open. |
| A value cannot be read with certainty | 21 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 18 | For example, a function builds the configuration. |
| The rendered output cannot be read | 8 | It comes from other components or from a condition. |
| An export or result cannot be read | 6 | Another function builds it. |
| The call cannot be followed | 5 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **89** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([website/next.config.mjs:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/next.config.mjs#L1))

<details>
<summary>All 89 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-APP-001` | [website/app/(home)/page.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/%28home%29/page.tsx#L1) | - |
| 2 | `NEXT-APP-001` | [website/app/api/search/route.ts:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/api/search/route.ts#L1) | - |
| 3 | `NEXT-APP-001` | [website/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 4 | `NEXT-APP-001` | [website/app/llms-full.txt/route.ts:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/llms-full.txt/route.ts#L1) | - |
| 5 | `NEXT-APP-001` | [website/app/llms.mdx/docs/\[\[...slug\]\]/route.ts:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/llms.mdx/docs/%5B%5B...slug%5D%5D/route.ts#L1) | - |
| 6 | `NEXT-APP-001` | [website/app/llms.txt/route.ts:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/llms.txt/route.ts#L1) | - |
| 7 | `NEXT-APP-001` | [website/app/og/docs/\[...slug\]/route.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/og/docs/%5B...slug%5D/route.tsx#L1) | - |
| 8 | `NEXT-APP-001` | [website/app/opengraph-image.png/route.ts:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/opengraph-image.png/route.ts#L1) | - |
| 9 | `NEXT-CONFIG-001` | [website/next.config.mjs:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/next.config.mjs#L1) | Unresolved configuration field pageExtensions |
| 10 | `NEXT-CONFIG-002` | [website/next.config.mjs:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/next.config.mjs#L1) | Unresolved configuration field distDir |
| 11 | `NEXT-CONFIG-003` | [website/next.config.mjs:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/next.config.mjs#L1) | Unresolved configuration field basePath |
| 12 | `NEXT-EXPORT-001` | [website/next.config.mjs:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/next.config.mjs#L1) | Unresolved configuration combination |
| 13 | `NEXT-FETCH-001` | [website/app/(home)/layout.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/%28home%29/layout.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [website/app/(home)/page.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/%28home%29/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [website/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-FETCH-001` | [website/app/docs/layout.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/docs/layout.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-FETCH-001` | [website/app/layout.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/layout.tsx#L1) | - |
| 18 | `NEXT-GROUP-001` | [website/app/(home)/page.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/%28home%29/page.tsx#L1) | - |
| 19 | `NEXT-HANDLER-001` | [website/app/api/search/route.ts:8](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/api/search/route.ts#L8) | Unresolved entry GET |
| 20 | `NEXT-HANDLER-001` | [website/app/llms-full.txt/route.ts:7](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/llms-full.txt/route.ts#L7) | - |
| 21 | `NEXT-HANDLER-001` | [website/app/llms.mdx/docs/\[\[...slug\]\]/route.ts:8](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/llms.mdx/docs/%5B%5B...slug%5D%5D/route.ts#L8) | Unresolved result flow for GET |
| 22 | `NEXT-HANDLER-001` | [website/app/llms.txt/route.ts:8](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/llms.txt/route.ts#L8) | Unresolved result flow for GET |
| 23 | `NEXT-HANDLER-001` | [website/app/og/docs/\[...slug\]/route.tsx:15](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/og/docs/%5B...slug%5D/route.tsx#L15) | Unresolved result flow for GET |
| 24 | `NEXT-HANDLER-001` | [website/app/opengraph-image.png/route.ts:9](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/opengraph-image.png/route.ts#L9) | - |
| 25 | `NEXT-IMAGE-001` | [website/app/(home)/page.tsx:68](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/%28home%29/page.tsx#L68) | Cannot verify next/image#default width, height |
| 26 | `NEXT-IMAGE-001` | [website/lib/layout.shared.tsx:11](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/lib/layout.shared.tsx#L11) | Cannot verify next/image#default width, height |
| 27 | `NEXT-ISR-001` | [website/app/api/search/route.ts:8](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/api/search/route.ts#L8) | Unresolved entry GET |
| 28 | `NEXT-ISR-001` | [website/app/llms-full.txt/route.ts:6](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/llms-full.txt/route.ts#L6) | Unsupported invocation expression |
| 29 | `NEXT-ISR-001` | [website/app/llms.mdx/docs/\[\[...slug\]\]/route.ts:8](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/llms.mdx/docs/%5B%5B...slug%5D%5D/route.ts#L8) | Unresolved invocation target |
| 30 | `NEXT-ISR-001` | [website/app/llms.txt/route.ts:8](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/llms.txt/route.ts#L8) | Unresolved invocation target |
| 31 | `NEXT-ISR-001` | [website/app/og/docs/\[...slug\]/route.tsx:15](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/og/docs/%5B...slug%5D/route.tsx#L15) | Unresolved invocation target |
| 32 | `NEXT-ISR-001` | [website/app/opengraph-image.png/route.ts:8](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/opengraph-image.png/route.ts#L8) | Unsupported invocation expression |
| 33 | `NEXT-LAYOUT-001` | [website/app/layout.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/layout.tsx#L1) | - |
| 34 | `NEXT-LOCALE-001` | [website/next.config.mjs:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/next.config.mjs#L1) | Unresolved configuration combination |
| 35 | `NEXT-META-001` | [website/app/(home)/layout.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/%28home%29/layout.tsx#L1) | - |
| 36 | `NEXT-META-001` | [website/app/(home)/page.tsx:10](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/%28home%29/page.tsx#L10) | - |
| 37 | `NEXT-META-001` | [website/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 38 | `NEXT-META-001` | [website/app/docs/layout.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/docs/layout.tsx#L1) | - |
| 39 | `NEXT-META-001` | [website/app/layout.tsx:13](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/layout.tsx#L13) | - |
| 40 | `NEXT-RENDER-001` | [website/app/docs/\[\[...slug\]\]/page.tsx:52](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/docs/%5B%5B...slug%5D%5D/page.tsx#L52) | Unresolved return for generateStaticParams |
| 41 | `NEXT-RSC-001` | [website/app/(home)/layout.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/%28home%29/layout.tsx#L1) | Unresolved nested view calls |
| 42 | `NEXT-RSC-001` | [website/app/(home)/page.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/%28home%29/page.tsx#L1) | Unresolved nested view calls |
| 43 | `NEXT-RSC-001` | [website/app/api/search/route.ts:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/api/search/route.ts#L1) | - |
| 44 | `NEXT-RSC-001` | [website/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 45 | `NEXT-RSC-001` | [website/app/docs/layout.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/docs/layout.tsx#L1) | Unresolved nested view calls |
| 46 | `NEXT-RSC-001` | [website/app/layout.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/layout.tsx#L1) | - |
| 47 | `NEXT-RSC-001` | [website/app/llms-full.txt/route.ts:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/llms-full.txt/route.ts#L1) | - |
| 48 | `NEXT-RSC-001` | [website/app/llms.mdx/docs/\[\[...slug\]\]/route.ts:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/llms.mdx/docs/%5B%5B...slug%5D%5D/route.ts#L1) | - |
| 49 | `NEXT-RSC-001` | [website/app/llms.txt/route.ts:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/llms.txt/route.ts#L1) | - |
| 50 | `NEXT-RSC-001` | [website/app/manifest.ts:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/manifest.ts#L1) | - |
| 51 | `NEXT-RSC-001` | [website/app/og/docs/\[...slug\]/route.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/og/docs/%5B...slug%5D/route.tsx#L1) | - |
| 52 | `NEXT-RSC-001` | [website/app/opengraph-image.png/route.ts:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/opengraph-image.png/route.ts#L1) | - |
| 53 | `NEXT-RSC-001` | [website/components/mdx.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/components/mdx.tsx#L1) | - |
| 54 | `NEXT-RSC-001` | [website/lib/layout.shared.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/lib/layout.shared.tsx#L1) | - |
| 55 | `NEXT-RSC-001` | [website/lib/llms.ts:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/lib/llms.ts#L1) | - |
| 56 | `NEXT-RSC-001` | [website/lib/shared.ts:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/lib/shared.ts#L1) | - |
| 57 | `NEXT-RSC-001` | [website/lib/source.ts:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/lib/source.ts#L1) | - |
| 58 | `NEXT-RUNTIME-002` | [website/app/(home)/layout.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/%28home%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 59 | `NEXT-RUNTIME-002` | [website/app/(home)/page.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/%28home%29/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 60 | `NEXT-RUNTIME-002` | [website/app/api/search/route.ts:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/api/search/route.ts#L1) | Unresolved configuration field cacheComponents |
| 61 | `NEXT-RUNTIME-002` | [website/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 62 | `NEXT-RUNTIME-002` | [website/app/docs/layout.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/docs/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 63 | `NEXT-RUNTIME-002` | [website/app/layout.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 64 | `NEXT-RUNTIME-002` | [website/app/llms-full.txt/route.ts:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/llms-full.txt/route.ts#L1) | Unresolved configuration field cacheComponents |
| 65 | `NEXT-RUNTIME-002` | [website/app/llms.mdx/docs/\[\[...slug\]\]/route.ts:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/llms.mdx/docs/%5B%5B...slug%5D%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 66 | `NEXT-RUNTIME-002` | [website/app/llms.txt/route.ts:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/llms.txt/route.ts#L1) | Unresolved configuration field cacheComponents |
| 67 | `NEXT-RUNTIME-002` | [website/app/og/docs/\[...slug\]/route.tsx:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/og/docs/%5B...slug%5D/route.tsx#L1) | Unresolved configuration field cacheComponents |
| 68 | `NEXT-RUNTIME-002` | [website/app/opengraph-image.png/route.ts:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/app/opengraph-image.png/route.ts#L1) | Unresolved configuration field cacheComponents |
| 69 | `NEXT-TARGET-001` | [website/next.config.mjs:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/next.config.mjs#L1) | Unresolved configuration field target |
| 70 | `NEXT-WORKSPACE-001` | [website/next.config.mjs:1](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/website/next.config.mjs#L1) | Unresolved configuration field transpilePackages |
| 71 | `OPENAPI-FETCH-005` | [scripts/benchmark-runtime.mjs:22](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/scripts/benchmark-runtime.mjs#L22) | Cannot verify openapi-fetch#default fetch |
| 72 | `OPENAPI-FETCH-005` | [test/openapi-fetch-adapter.test.ts:52](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/test/openapi-fetch-adapter.test.ts#L52) | Cannot verify openapi-fetch#default fetch |
| 73 | `OPENAPI-FETCH-006` | [scripts/benchmark-runtime.mjs:22](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/scripts/benchmark-runtime.mjs#L22) | Cannot verify openapi-fetch#default bodySerializer |
| 74 | `OPENAPI-FETCH-006` | [test/openapi-fetch-adapter.test.ts:52](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/test/openapi-fetch-adapter.test.ts#L52) | Cannot verify openapi-fetch#default bodySerializer |
| 75 | `OPENAPI-FETCH-007` | [scripts/benchmark-runtime.mjs:22](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/scripts/benchmark-runtime.mjs#L22) | Cannot verify openapi-fetch#default querySerializer |
| 76 | `OPENAPI-FETCH-007` | [test/openapi-fetch-adapter.test.ts:52](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/test/openapi-fetch-adapter.test.ts#L52) | Cannot verify openapi-fetch#default querySerializer |
| 77 | `OPENAPI-FETCH-008` | [scripts/benchmark-runtime.mjs:22](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/scripts/benchmark-runtime.mjs#L22) | Unresolved argument of openapi-fetch#default |
| 78 | `TQ-QUERY-005` | [examples/integrations/tanstack.ts:9](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/examples/integrations/tanstack.ts#L9) | Unresolved argument of @tanstack/react-query#queryOptions |
| 79 | `TQ-QUERY-005` | [scripts/fixtures/query-consumer.ts:24](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/scripts/fixtures/query-consumer.ts#L24) | Unresolved argument of @tanstack/react-query#queryOptions |
| 80 | `TQ-QUERY-006` | [examples/integrations/tanstack.ts:9](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/examples/integrations/tanstack.ts#L9) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 81 | `TQ-QUERY-006` | [scripts/fixtures/query-consumer.ts:24](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/scripts/fixtures/query-consumer.ts#L24) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 82 | `TQ-QUERY-014` | [examples/integrations/tanstack.ts:9](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/examples/integrations/tanstack.ts#L9) | Cannot verify @tanstack/react-query#queryOptions onSuccess, onError, onSettled |
| 83 | `TQ-QUERY-014` | [scripts/fixtures/query-consumer.ts:24](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/scripts/fixtures/query-consumer.ts#L24) | Cannot verify @tanstack/react-query#queryOptions onSuccess, onError, onSettled |
| 84 | `TQ-QUERY-016` | [examples/integrations/tanstack.ts:9](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/examples/integrations/tanstack.ts#L9) | Cannot verify @tanstack/react-query#queryOptions cacheTime |
| 85 | `TQ-QUERY-016` | [scripts/fixtures/query-consumer.ts:24](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/scripts/fixtures/query-consumer.ts#L24) | Cannot verify @tanstack/react-query#queryOptions cacheTime |
| 86 | `TQ-QUERY-017` | [examples/integrations/tanstack.ts:9](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/examples/integrations/tanstack.ts#L9) | Cannot verify @tanstack/react-query#queryOptions keepPreviousData |
| 87 | `TQ-QUERY-017` | [scripts/fixtures/query-consumer.ts:24](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/scripts/fixtures/query-consumer.ts#L24) | Cannot verify @tanstack/react-query#queryOptions keepPreviousData |
| 88 | `TQ-QUERY-019` | [examples/integrations/tanstack.ts:9](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/examples/integrations/tanstack.ts#L9) | Cannot verify @tanstack/react-query#queryOptions isDataEqual |
| 89 | `TQ-QUERY-019` | [scripts/fixtures/query-consumer.ts:24](https://github.com/jskits/openapi-chain/blob/42126365d104cab8156e827a8bd9fb0a1ba10d26/scripts/fixtures/query-consumer.ts#L24) | Cannot verify @tanstack/react-query#queryOptions isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.6 | 0 | 4 | 70 | 130 |
| `@tanstack/react-query` | 5.103.2 | 0 | 7 | 12 | 0 |
| `openapi-fetch` | 0.17.0 | 0 | 7 | 7 | 4 |
| `vitest` | 5.0.1 | 0 | 13 | 0 | 0 |
| `playwright` | 1.63.0 | 0 | 6 | 0 | 0 |
| `react` | 19.3.0 | 0 | 3 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 1 | 0 | 0 |
| `zod` | 4.6.5 | 0 | 1 | 0 | 0 |
| `axios` | 1.20.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **42** | **89** | **134** |

<details>
<summary>Results by rule (46 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 55 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 8 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 55 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 10 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 5 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 1 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 6 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 2 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 6 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 3 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 5 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 17 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 6 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 11 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 4 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-001`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L386-L388) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 2 | 2 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 2 | 2 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 2 | 2 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 3 | 1 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 2 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 3 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 7 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 2 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 11 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `axios`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 42 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@changesets/cli`, `@commitlint/cli`, `@commitlint/config-conventional`, `@tailwindcss/postcss`, `@types/mdx`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `commitizen`, `cross-spawn`, `cz-conventional-changelog`, `feature-fetch`, `fumadocs-core`, `fumadocs-mdx`, `fumadocs-ui`, `github-slugger`, `husky`, `jsdom`, `lint-staged`, `lucide-react`, `mdast-util-from-markdown`, `mdast-util-gfm`, `mdast-util-to-string`, `micromark-extension-gfm`, `msw`, `openapi-typescript`, `openapi-typescript-fetch`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `postcss`, `publint`, `superagent`, `swr`, `tsdown`, `turbo`, `typescript`, `typescript7`, `unist-util-visit`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/jskits/openapi-chain.git
cd openapi-chain
git checkout 42126365d104cab8156e827a8bd9fb0a1ba10d26
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

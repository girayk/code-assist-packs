# 10up/sanity-ignite

The scan reported no problems. 124 of the 599 checks stayed open.

| | |
|---|---|
| Project | [10up/sanity-ignite](https://github.com/10up/sanity-ignite) |
| Commit | [`7e1d58f`](https://github.com/10up/sanity-ignite/tree/7e1d58f74234c1adc6598ca07b98ddce68fa4d11) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 117 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 599 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 18 | The code follows the rule |
| Open | 124 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 457 | The rule does not concern this place or the installed version |
| **Total** | **599** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [10up__sanity-ignite.csv](10up__sanity-ignite.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 81 | Usually a project-wide gap, listed below, keeps these checks open. |
| A value cannot be read with certainty | 17 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 9 | Another function builds it. |
| The rendered output cannot be read | 8 | It comes from other components or from a condition. |
| A configuration value cannot be read | 6 | For example, a function builds the configuration. |
| The code may not run | 2 | It depends on a condition that the source does not settle. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **124** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/next.config.ts#L1))

<details>
<summary>All 124 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [src/actions/disableDraftMode.ts:5](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/actions/disableDraftMode.ts#L5) | Conditional module reachability |
| 2 | `NEXT-ACTION-001` | [src/actions/subscribeAction.ts:12](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/actions/subscribeAction.ts#L12) | - |
| 3 | `NEXT-ACTION-001` | [src/components/modules/DraftModeToast.tsx:9](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/modules/DraftModeToast.tsx#L9) | Conditional module reachability |
| 4 | `NEXT-APP-001` | [src/app/(frontend)/\[slug\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/%5Bslug%5D/page.tsx#L1) | - |
| 5 | `NEXT-APP-001` | [src/app/(frontend)/author/\[personSlug\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/author/%5BpersonSlug%5D/page.tsx#L1) | - |
| 6 | `NEXT-APP-001` | [src/app/(frontend)/author/\[personSlug\]/page/\[page\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/author/%5BpersonSlug%5D/page/%5Bpage%5D/page.tsx#L1) | - |
| 7 | `NEXT-APP-001` | [src/app/(frontend)/blog/\[slug\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/blog/%5Bslug%5D/page.tsx#L1) | - |
| 8 | `NEXT-APP-001` | [src/app/(frontend)/blog/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/blog/page.tsx#L1) | - |
| 9 | `NEXT-APP-001` | [src/app/(frontend)/blog/page/\[page\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/blog/page/%5Bpage%5D/page.tsx#L1) | - |
| 10 | `NEXT-APP-001` | [src/app/(frontend)/category/\[categorySlug\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/category/%5BcategorySlug%5D/page.tsx#L1) | - |
| 11 | `NEXT-APP-001` | [src/app/(frontend)/category/\[categorySlug\]/page/\[page\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/category/%5BcategorySlug%5D/page/%5Bpage%5D/page.tsx#L1) | - |
| 12 | `NEXT-APP-001` | [src/app/(frontend)/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/page.tsx#L1) | - |
| 13 | `NEXT-APP-001` | [src/app/api/draft-mode/enable/route.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/api/draft-mode/enable/route.ts#L1) | - |
| 14 | `NEXT-APP-001` | [src/app/studio/\[\[...tool\]\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/studio/%5B%5B...tool%5D%5D/page.tsx#L1) | - |
| 15 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 16 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/next.config.ts#L1) | Unresolved configuration field distDir |
| 17 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/next.config.ts#L1) | Unresolved configuration field basePath |
| 18 | `NEXT-FETCH-001` | [src/app/(frontend)/\[slug\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/%5Bslug%5D/page.tsx#L1) | - |
| 19 | `NEXT-FETCH-001` | [src/app/(frontend)/author/\[personSlug\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/author/%5BpersonSlug%5D/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-FETCH-001` | [src/app/(frontend)/author/\[personSlug\]/page/\[page\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/author/%5BpersonSlug%5D/page/%5Bpage%5D/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-FETCH-001` | [src/app/(frontend)/blog/\[slug\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/blog/%5Bslug%5D/page.tsx#L1) | - |
| 22 | `NEXT-FETCH-001` | [src/app/(frontend)/blog/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/blog/page.tsx#L1) | - |
| 23 | `NEXT-FETCH-001` | [src/app/(frontend)/blog/page/\[page\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/blog/page/%5Bpage%5D/page.tsx#L1) | - |
| 24 | `NEXT-FETCH-001` | [src/app/(frontend)/category/\[categorySlug\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/category/%5BcategorySlug%5D/page.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXT-FETCH-001` | [src/app/(frontend)/category/\[categorySlug\]/page/\[page\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/category/%5BcategorySlug%5D/page/%5Bpage%5D/page.tsx#L1) | Unresolved nested view calls |
| 26 | `NEXT-FETCH-001` | [src/app/(frontend)/layout.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/layout.tsx#L1) | - |
| 27 | `NEXT-FETCH-001` | [src/app/(frontend)/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/page.tsx#L1) | - |
| 28 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/layout.tsx#L1) | - |
| 29 | `NEXT-FETCH-001` | [src/app/studio/\[\[...tool\]\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/studio/%5B%5B...tool%5D%5D/page.tsx#L1) | - |
| 30 | `NEXT-FETCH-001` | [src/app/studio/layout.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/studio/layout.tsx#L1) | - |
| 31 | `NEXT-GROUP-001` | [src/app/(frontend)/blog/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/blog/page.tsx#L1) | - |
| 32 | `NEXT-GROUP-001` | [src/app/(frontend)/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/page.tsx#L1) | - |
| 33 | `NEXT-HANDLER-001` | [src/app/api/draft-mode/enable/route.ts:11](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/api/draft-mode/enable/route.ts#L11) | Unresolved entry GET |
| 34 | `NEXT-IMAGE-001` | [src/components/modules/PortableText.tsx:178](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/modules/PortableText.tsx#L178) | Cannot verify next/image#default width, height |
| 35 | `NEXT-LAYOUT-001` | [src/app/layout.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/layout.tsx#L1) | Opaque document markup |
| 36 | `NEXT-LINK-001` | [src/components/layout/NavBar.tsx:44](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/layout/NavBar.tsx#L44) | Cannot verify next/link#default href, as |
| 37 | `NEXT-LINK-001` | [src/components/layout/NavBar.tsx:64](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/layout/NavBar.tsx#L64) | Cannot verify next/link#default href, as |
| 38 | `NEXT-LINK-001` | [src/components/layout/NavBar.tsx:129](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/layout/NavBar.tsx#L129) | Cannot verify next/link#default href, as |
| 39 | `NEXT-LINK-001` | [src/components/layout/NavBar.tsx:145](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/layout/NavBar.tsx#L145) | Cannot verify next/link#default href, as |
| 40 | `NEXT-LINK-001` | [src/components/modules/Link.tsx:16](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/modules/Link.tsx#L16) | Cannot verify next/link#default href, as |
| 41 | `NEXT-LINK-001` | [src/components/modules/PostCard.tsx:41](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/modules/PostCard.tsx#L41) | Cannot verify next/link#default href, as |
| 42 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/next.config.ts#L1) | Unresolved configuration combination |
| 43 | `NEXT-META-001` | [src/app/(frontend)/\[slug\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/%5Bslug%5D/page.tsx#L1) | - |
| 44 | `NEXT-META-001` | [src/app/(frontend)/author/\[personSlug\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/author/%5BpersonSlug%5D/page.tsx#L1) | - |
| 45 | `NEXT-META-001` | [src/app/(frontend)/author/\[personSlug\]/page/\[page\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/author/%5BpersonSlug%5D/page/%5Bpage%5D/page.tsx#L1) | - |
| 46 | `NEXT-META-001` | [src/app/(frontend)/blog/\[slug\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/blog/%5Bslug%5D/page.tsx#L1) | - |
| 47 | `NEXT-META-001` | [src/app/(frontend)/blog/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/blog/page.tsx#L1) | - |
| 48 | `NEXT-META-001` | [src/app/(frontend)/blog/page/\[page\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/blog/page/%5Bpage%5D/page.tsx#L1) | - |
| 49 | `NEXT-META-001` | [src/app/(frontend)/category/\[categorySlug\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/category/%5BcategorySlug%5D/page.tsx#L1) | - |
| 50 | `NEXT-META-001` | [src/app/(frontend)/category/\[categorySlug\]/page/\[page\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/category/%5BcategorySlug%5D/page/%5Bpage%5D/page.tsx#L1) | - |
| 51 | `NEXT-META-001` | [src/app/(frontend)/layout.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/layout.tsx#L1) | - |
| 52 | `NEXT-META-001` | [src/app/(frontend)/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/page.tsx#L1) | - |
| 53 | `NEXT-META-001` | [src/app/layout.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/layout.tsx#L1) | - |
| 54 | `NEXT-META-001` | [src/app/studio/\[\[...tool\]\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/studio/%5B%5B...tool%5D%5D/page.tsx#L1) | Unresolved export relation NEXT-META-001 |
| 55 | `NEXT-META-001` | [src/app/studio/layout.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/studio/layout.tsx#L1) | - |
| 56 | `NEXT-RENDER-001` | [src/app/(frontend)/author/\[personSlug\]/page.tsx:57](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/author/%5BpersonSlug%5D/page.tsx#L57) | Unresolved return for generateStaticParams |
| 57 | `NEXT-RENDER-001` | [src/app/(frontend)/author/\[personSlug\]/page/\[page\]/page.tsx:66](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/author/%5BpersonSlug%5D/page/%5Bpage%5D/page.tsx#L66) | Unresolved return for generateStaticParams |
| 58 | `NEXT-RENDER-001` | [src/app/(frontend)/blog/\[slug\]/page.tsx:41](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/blog/%5Bslug%5D/page.tsx#L41) | Unresolved return for generateStaticParams |
| 59 | `NEXT-RENDER-001` | [src/app/(frontend)/blog/page/\[page\]/page.tsx:67](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/blog/page/%5Bpage%5D/page.tsx#L67) | Unresolved return for generateStaticParams |
| 60 | `NEXT-RENDER-001` | [src/app/(frontend)/category/\[categorySlug\]/page.tsx:56](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/category/%5BcategorySlug%5D/page.tsx#L56) | Unresolved return for generateStaticParams |
| 61 | `NEXT-RENDER-001` | [src/app/(frontend)/category/\[categorySlug\]/page/\[page\]/page.tsx:65](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/category/%5BcategorySlug%5D/page/%5Bpage%5D/page.tsx#L65) | Unresolved return for generateStaticParams |
| 62 | `NEXT-RENDER-001` | [src/app/studio/\[\[...tool\]\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/studio/%5B%5B...tool%5D%5D/page.tsx#L1) | Unresolved flow exports |
| 63 | `NEXT-RSC-001` | [src/app/(frontend)/\[slug\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/%5Bslug%5D/page.tsx#L1) | - |
| 64 | `NEXT-RSC-001` | [src/app/(frontend)/author/\[personSlug\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/author/%5BpersonSlug%5D/page.tsx#L1) | Unresolved nested view calls |
| 65 | `NEXT-RSC-001` | [src/app/(frontend)/author/\[personSlug\]/page/\[page\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/author/%5BpersonSlug%5D/page/%5Bpage%5D/page.tsx#L1) | Unresolved nested view calls |
| 66 | `NEXT-RSC-001` | [src/app/(frontend)/blog/\[slug\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/blog/%5Bslug%5D/page.tsx#L1) | - |
| 67 | `NEXT-RSC-001` | [src/app/(frontend)/blog/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/blog/page.tsx#L1) | - |
| 68 | `NEXT-RSC-001` | [src/app/(frontend)/blog/page/\[page\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/blog/page/%5Bpage%5D/page.tsx#L1) | - |
| 69 | `NEXT-RSC-001` | [src/app/(frontend)/category/\[categorySlug\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/category/%5BcategorySlug%5D/page.tsx#L1) | Unresolved nested view calls |
| 70 | `NEXT-RSC-001` | [src/app/(frontend)/category/\[categorySlug\]/page/\[page\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/category/%5BcategorySlug%5D/page/%5Bpage%5D/page.tsx#L1) | Unresolved nested view calls |
| 71 | `NEXT-RSC-001` | [src/app/(frontend)/layout.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/layout.tsx#L1) | - |
| 72 | `NEXT-RSC-001` | [src/app/(frontend)/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/%28frontend%29/page.tsx#L1) | - |
| 73 | `NEXT-RSC-001` | [src/app/api/draft-mode/enable/route.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/api/draft-mode/enable/route.ts#L1) | - |
| 74 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/layout.tsx#L1) | - |
| 75 | `NEXT-RSC-001` | [src/app/sitemap.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/sitemap.ts#L1) | - |
| 76 | `NEXT-RSC-001` | [src/app/studio/\[\[...tool\]\]/page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/studio/%5B%5B...tool%5D%5D/page.tsx#L1) | - |
| 77 | `NEXT-RSC-001` | [src/app/studio/layout.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/app/studio/layout.tsx#L1) | - |
| 78 | `NEXT-RSC-001` | [src/components/icons/Logo.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/icons/Logo.tsx#L1) | - |
| 79 | `NEXT-RSC-001` | [src/components/layout/Alert.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/layout/Alert.tsx#L1) | - |
| 80 | `NEXT-RSC-001` | [src/components/layout/Footer.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/layout/Footer.tsx#L1) | - |
| 81 | `NEXT-RSC-001` | [src/components/layout/Header.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/layout/Header.tsx#L1) | - |
| 82 | `NEXT-RSC-001` | [src/components/layout/Main.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/layout/Main.tsx#L1) | - |
| 83 | `NEXT-RSC-001` | [src/components/modules/ArchivePagination.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/modules/ArchivePagination.tsx#L1) | - |
| 84 | `NEXT-RSC-001` | [src/components/modules/Byline.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/modules/Byline.tsx#L1) | - |
| 85 | `NEXT-RSC-001` | [src/components/modules/CoverImage.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/modules/CoverImage.tsx#L1) | - |
| 86 | `NEXT-RSC-001` | [src/components/modules/Link.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/modules/Link.tsx#L1) | - |
| 87 | `NEXT-RSC-001` | [src/components/modules/PortableText.tsx:11](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/modules/PortableText.tsx#L11) | - |
| 88 | `NEXT-RSC-001` | [src/components/modules/PostCard.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/modules/PostCard.tsx#L1) | - |
| 89 | `NEXT-RSC-001` | [src/components/templates/Page.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/templates/Page.tsx#L1) | - |
| 90 | `NEXT-RSC-001` | [src/components/templates/PersonArchiveByline.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/templates/PersonArchiveByline.tsx#L1) | - |
| 91 | `NEXT-RSC-001` | [src/components/templates/Post.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/templates/Post.tsx#L1) | - |
| 92 | `NEXT-RSC-001` | [src/components/templates/PostRiver.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/templates/PostRiver.tsx#L1) | - |
| 93 | `NEXT-RSC-001` | [src/components/ui/Badge.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/ui/Badge.tsx#L1) | - |
| 94 | `NEXT-RSC-001` | [src/components/ui/Button.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/ui/Button.tsx#L1) | - |
| 95 | `NEXT-RSC-001` | [src/components/ui/Date.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/ui/Date.tsx#L1) | - |
| 96 | `NEXT-RSC-001` | [src/components/ui/Pagination.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/ui/Pagination.tsx#L1) | - |
| 97 | `NEXT-RSC-001` | [src/components/ui/ReadTime.tsx:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/components/ui/ReadTime.tsx#L1) | - |
| 98 | `NEXT-RSC-001` | [src/env/clientEnv.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/env/clientEnv.ts#L1) | - |
| 99 | `NEXT-RSC-001` | [src/env/serverEnv.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/env/serverEnv.ts#L1) | - |
| 100 | `NEXT-RSC-001` | [src/lib/constants.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/lib/constants.ts#L1) | - |
| 101 | `NEXT-RSC-001` | [src/lib/links.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/lib/links.ts#L1) | - |
| 102 | `NEXT-RSC-001` | [src/lib/pagination.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/lib/pagination.ts#L1) | - |
| 103 | `NEXT-RSC-001` | [src/lib/sanity/client/client.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/lib/sanity/client/client.ts#L1) | - |
| 104 | `NEXT-RSC-001` | [src/lib/sanity/client/live.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/lib/sanity/client/live.ts#L1) | - |
| 105 | `NEXT-RSC-001` | [src/lib/sanity/client/seo.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/lib/sanity/client/seo.ts#L1) | - |
| 106 | `NEXT-RSC-001` | [src/lib/sanity/client/utils.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/lib/sanity/client/utils.ts#L1) | - |
| 107 | `NEXT-RSC-001` | [src/lib/sanity/queries/fragments/fragments.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/lib/sanity/queries/fragments/fragments.ts#L1) | - |
| 108 | `NEXT-RSC-001` | [src/lib/sanity/queries/queries.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/lib/sanity/queries/queries.ts#L1) | - |
| 109 | `NEXT-RSC-001` | [src/lib/utils.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/lib/utils.ts#L1) | - |
| 110 | `NEXT-RSC-001` | [src/utils/createEnv.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/utils/createEnv.ts#L1) | - |
| 111 | `NEXT-RSC-001` | [src/utils/getBaseUrl.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/utils/getBaseUrl.ts#L1) | - |
| 112 | `NEXT-RSC-001` | [src/utils/strings.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/utils/strings.ts#L1) | - |
| 113 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/next.config.ts#L1) | Unresolved configuration field target |
| 114 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 115 | `VALIBOT-006` | [src/actions/subscribeAction.ts:17](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/actions/subscribeAction.ts#L17) | Cannot verify valibot#parse ~run |
| 116 | `VALIBOT-006` | [src/utils/createEnv.ts:20](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/utils/createEnv.ts#L20) | Cannot verify valibot#parse ~run |
| 117 | `VALIBOT-007` | [src/actions/subscribeAction.ts:6](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/actions/subscribeAction.ts#L6) | Cannot verify valibot#pipe ~run |
| 118 | `VALIBOT-007` | [src/env/serverEnv.ts:7](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/env/serverEnv.ts#L7) | Cannot verify valibot#pipe ~run |
| 119 | `VALIBOT-007` | [src/env/serverEnv.ts:8](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/env/serverEnv.ts#L8) | Cannot verify valibot#pipe ~run |
| 120 | `VALIBOT-008` | [src/actions/subscribeAction.ts:6](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/actions/subscribeAction.ts#L6) | Unresolved argument of valibot#pipe |
| 121 | `VALIBOT-008` | [src/env/serverEnv.ts:7](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/env/serverEnv.ts#L7) | Unresolved argument of valibot#pipe |
| 122 | `VALIBOT-008` | [src/env/serverEnv.ts:8](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/env/serverEnv.ts#L8) | Unresolved argument of valibot#pipe |
| 123 | `VALIBOT-013` | [src/env/serverEnv.ts:10](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/env/serverEnv.ts#L10) | Unresolved argument of valibot#transform |
| 124 | `VALIBOT-016` | [src/utils/createEnv.ts:19](https://github.com/10up/sanity-ignite/blob/7e1d58f74234c1adc6598ca07b98ddce68fa4d11/src/utils/createEnv.ts#L19) | Unresolved argument of valibot#object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.2.8 | 0 | 11 | 114 | 447 |
| `valibot` | 1.0.0 | 0 | 1 | 10 | 0 |
| `@vitejs/plugin-react` | 4.3.4 | 0 | 0 | 0 | 7 |
| `react` | 19.0.0 | 0 | 5 | 0 | 0 |
| `vitest` | 3.0.9 | 0 | 0 | 0 | 3 |
| `@testing-library/react` | 16.2.0 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.0.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.0.17 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **18** | **124** | **457** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 3 | 194 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 11 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 197 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 26 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 13 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 2 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 1 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 1 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 11 | 6 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 13 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 7 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 50 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 1 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 14 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 12 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 2 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 2 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 3 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 3 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 1 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 0 | 1 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 2 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.3.4 (rules cover 6.x), `vitest` 3.0.9 (rules cover 5.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 36 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@next/bundle-analyzer`, `@radix-ui/react-dialog`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-slot`, `@sanity/assist`, `@sanity/icons`, `@sanity/image-url`, `@sanity/react-loader`, `@sanity/vision`, `@tailwindcss/postcss`, `@testing-library/dom`, `@types/chokidar`, `@types/node`, `@types/react`, `@types/react-dom`, `chokidar`, `class-variance-authority`, `clsx`, `groq`, `husky`, `jsdom`, `lint-staged`, `lucide-react`, `next-sanity`, `npm-run-all`, `postcss`, `sanity`, `server-only`, `sonner`, `styled-components`, `tailwind-merge`, `tailwindcss-animate`, `tsx`, `typescript`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/10up/sanity-ignite.git
cd sanity-ignite
git checkout 7e1d58f74234c1adc6598ca07b98ddce68fa4d11
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

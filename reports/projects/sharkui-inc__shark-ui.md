# sharkui-inc/shark-ui

The scan reported no problems. 197 of the 4,872 checks stayed open.

| | |
|---|---|
| Project | [sharkui-inc/shark-ui](https://github.com/sharkui-inc/shark-ui), "shadcn/ui-style components built on Ark UI." |
| Commit | [`d43c3c2`](https://github.com/sharkui-inc/shark-ui/tree/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,369 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4,872 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 492 | The code follows the rule |
| Open | 197 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4,183 | The rule does not concern this place or the installed version |
| **Total** | **4,872** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [sharkui-inc__shark-ui.csv.gz](sharkui-inc__shark-ui.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 89 | Usually a project-wide gap, listed below, keeps these checks open. |
| A value cannot be read with certainty | 74 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 18 | For example, a function builds the configuration. |
| The rendered output cannot be read | 10 | It comes from other components or from a condition. |
| An export or result cannot be read | 4 | Another function builds it. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **197** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/next.config.ts#L1))

<details>
<summary>All 197 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-APP-001` | [app/(app)/(home)/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/%28home%29/page.tsx#L1) | - |
| 2 | `NEXT-APP-001` | [app/(app)/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 3 | `NEXT-APP-001` | [app/(app)/docs/changelog/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/docs/changelog/page.tsx#L1) | - |
| 4 | `NEXT-APP-001` | [app/(app)/themes/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/themes/page.tsx#L1) | - |
| 5 | `NEXT-APP-001` | [app/(llms)/llms.txt/route.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28llms%29/llms.txt/route.ts#L1) | - |
| 6 | `NEXT-APP-001` | [app/rss.xml/route.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/rss.xml/route.ts#L1) | - |
| 7 | `NEXT-APP-001` | [app/view/\[type\]/\[category\]/\[file\]/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/view/%5Btype%5D/%5Bcategory%5D/%5Bfile%5D/page.tsx#L1) | - |
| 8 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 9 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/next.config.ts#L1) | Unresolved configuration field distDir |
| 10 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/next.config.ts#L1) | Unresolved configuration field basePath |
| 11 | `NEXT-EXPORT-001` | [next.config.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/next.config.ts#L1) | Unresolved configuration combination |
| 12 | `NEXT-FETCH-001` | [app/(app)/(home)/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/%28home%29/page.tsx#L1) | - |
| 13 | `NEXT-FETCH-001` | [app/(app)/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [app/(app)/docs/changelog/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/docs/changelog/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [app/(app)/docs/layout.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/docs/layout.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-FETCH-001` | [app/(app)/layout.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/layout.tsx#L1) | - |
| 17 | `NEXT-FETCH-001` | [app/(app)/themes/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/themes/page.tsx#L1) | - |
| 18 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/layout.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-FETCH-001` | [app/view/\[type\]/\[category\]/\[file\]/layout.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/view/%5Btype%5D/%5Bcategory%5D/%5Bfile%5D/layout.tsx#L1) | - |
| 20 | `NEXT-FETCH-001` | [app/view/\[type\]/\[category\]/\[file\]/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/view/%5Btype%5D/%5Bcategory%5D/%5Bfile%5D/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-GROUP-001` | [app/(app)/(home)/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/%28home%29/page.tsx#L1) | - |
| 22 | `NEXT-GROUP-001` | [app/(app)/docs/changelog/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/docs/changelog/page.tsx#L1) | - |
| 23 | `NEXT-GROUP-001` | [app/(app)/themes/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/themes/page.tsx#L1) | - |
| 24 | `NEXT-HANDLER-001` | [app/(llms)/llms.txt/route.ts:6](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28llms%29/llms.txt/route.ts#L6) | Unresolved result flow for GET |
| 25 | `NEXT-HANDLER-001` | [app/rss.xml/route.ts:9](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/rss.xml/route.ts#L9) | Unresolved result flow for GET |
| 26 | `NEXT-ISR-001` | [app/(llms)/llms.txt/route.ts:6](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28llms%29/llms.txt/route.ts#L6) | Unresolved invocation target |
| 27 | `NEXT-ISR-001` | [app/rss.xml/route.ts:9](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/rss.xml/route.ts#L9) | Unresolved invocation target |
| 28 | `NEXT-LAYOUT-001` | [app/layout.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/layout.tsx#L1) | - |
| 29 | `NEXT-LINK-001` | [app/(app)/\_templates/\_components/template-card.tsx:29](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/_templates/_components/template-card.tsx#L29) | Cannot verify next/link#default href, as |
| 30 | `NEXT-LINK-001` | [app/(app)/\_templates/\_components/template-card.tsx:37](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/_templates/_components/template-card.tsx#L37) | Cannot verify next/link#default href, as |
| 31 | `NEXT-LINK-001` | [app/(app)/docs/\[\[...slug\]\]/page.tsx:149](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/docs/%5B%5B...slug%5D%5D/page.tsx#L149) | Cannot verify next/link#default href, as |
| 32 | `NEXT-LINK-001` | [app/(app)/docs/\[\[...slug\]\]/page.tsx:173](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/docs/%5B%5B...slug%5D%5D/page.tsx#L173) | Cannot verify next/link#default href, as |
| 33 | `NEXT-LINK-001` | [app/(app)/docs/changelog/page.tsx:103](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/docs/changelog/page.tsx#L103) | Cannot verify next/link#default href, as |
| 34 | `NEXT-LINK-001` | [components/component-resizer.tsx:93](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/component-resizer.tsx#L93) | Cannot verify next/link#default href, as |
| 35 | `NEXT-LINK-001` | [components/layout/footer.tsx:73](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/layout/footer.tsx#L73) | Cannot verify next/link#default href, as |
| 36 | `NEXT-LINK-001` | [components/layout/footer.tsx:90](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/layout/footer.tsx#L90) | Cannot verify next/link#default href, as |
| 37 | `NEXT-LINK-001` | [components/mdx-components/components-list.tsx:217](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/mdx-components/components-list.tsx#L217) | Cannot verify next/link#default href, as |
| 38 | `NEXT-LINK-001` | [components/nav-link.tsx:17](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/nav-link.tsx#L17) | Cannot verify next/link#default href, as |
| 39 | `NEXT-LINK-001` | [mdx-components.tsx:153](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/mdx-components.tsx#L153) | Cannot verify next/link#default href, as |
| 40 | `NEXT-LINK-001` | [registry/react/templates/ai/page.tsx:67](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/templates/ai/page.tsx#L67) | Cannot verify next/link#default href, as |
| 41 | `NEXT-LINK-001` | [registry/react/templates/dashboard/default.tsx:95](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/templates/dashboard/default.tsx#L95) | Cannot verify next/link#default href, as |
| 42 | `NEXT-LINK-001` | [registry/react/templates/dashboard/default.tsx:109](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/templates/dashboard/default.tsx#L109) | Cannot verify next/link#default href, as |
| 43 | `NEXT-LINK-001` | [registry/react/templates/email/default.tsx:115](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/templates/email/default.tsx#L115) | Cannot verify next/link#default href, as |
| 44 | `NEXT-LINK-001` | [registry/react/templates/podcast/default.tsx:93](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/templates/podcast/default.tsx#L93) | Cannot verify next/link#default href, as |
| 45 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/next.config.ts#L1) | Unresolved configuration combination |
| 46 | `NEXT-META-001` | [app/(app)/(home)/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/%28home%29/page.tsx#L1) | - |
| 47 | `NEXT-META-001` | [app/(app)/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 48 | `NEXT-META-001` | [app/(app)/docs/changelog/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/docs/changelog/page.tsx#L1) | - |
| 49 | `NEXT-META-001` | [app/(app)/docs/layout.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/docs/layout.tsx#L1) | - |
| 50 | `NEXT-META-001` | [app/(app)/layout.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/layout.tsx#L1) | - |
| 51 | `NEXT-META-001` | [app/(app)/themes/page.tsx:9](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/themes/page.tsx#L9) | - |
| 52 | `NEXT-META-001` | [app/layout.tsx:14](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/layout.tsx#L14) | - |
| 53 | `NEXT-META-001` | [app/view/\[type\]/\[category\]/\[file\]/layout.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/view/%5Btype%5D/%5Bcategory%5D/%5Bfile%5D/layout.tsx#L1) | - |
| 54 | `NEXT-META-001` | [app/view/\[type\]/\[category\]/\[file\]/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/view/%5Btype%5D/%5Bcategory%5D/%5Bfile%5D/page.tsx#L1) | - |
| 55 | `NEXT-RENDER-001` | [app/(app)/docs/\[\[...slug\]\]/page.tsx:26](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/docs/%5B%5B...slug%5D%5D/page.tsx#L26) | Unresolved return for generateStaticParams |
| 56 | `NEXT-RENDER-001` | [app/view/\[type\]/\[category\]/\[file\]/page.tsx:17](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/view/%5Btype%5D/%5Bcategory%5D/%5Bfile%5D/page.tsx#L17) | Unresolved return for generateStaticParams |
| 57 | `NEXT-RSC-001` | [app/(app)/(home)/\_components/components-examples.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/%28home%29/_components/components-examples.tsx#L1) | - |
| 58 | `NEXT-RSC-001` | [app/(app)/(home)/\_components/footer.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/%28home%29/_components/footer.tsx#L1) | - |
| 59 | `NEXT-RSC-001` | [app/(app)/(home)/\_components/hero.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/%28home%29/_components/hero.tsx#L1) | - |
| 60 | `NEXT-RSC-001` | [app/(app)/(home)/\_components/supports.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/%28home%29/_components/supports.tsx#L1) | - |
| 61 | `NEXT-RSC-001` | [app/(app)/(home)/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/%28home%29/page.tsx#L1) | - |
| 62 | `NEXT-RSC-001` | [app/(app)/\_templates/\_data/mock-templates.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/_templates/_data/mock-templates.ts#L1) | - |
| 63 | `NEXT-RSC-001` | [app/(app)/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 64 | `NEXT-RSC-001` | [app/(app)/docs/changelog/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/docs/changelog/page.tsx#L1) | Unresolved nested view calls |
| 65 | `NEXT-RSC-001` | [app/(app)/docs/layout.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/docs/layout.tsx#L1) | Unresolved nested view calls |
| 66 | `NEXT-RSC-001` | [app/(app)/layout.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/layout.tsx#L1) | - |
| 67 | `NEXT-RSC-001` | [app/(app)/themes/\_components/cards/cards.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/themes/_components/cards/cards.tsx#L1) | - |
| 68 | `NEXT-RSC-001` | [app/(app)/themes/\_components/theme-selector/theme-selector.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/themes/_components/theme-selector/theme-selector.tsx#L1) | - |
| 69 | `NEXT-RSC-001` | [app/(app)/themes/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/themes/page.tsx#L1) | - |
| 70 | `NEXT-RSC-001` | [app/(llms)/llms.txt/route.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28llms%29/llms.txt/route.ts#L1) | - |
| 71 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/layout.tsx#L1) | Unresolved nested view calls |
| 72 | `NEXT-RSC-001` | [app/not-found.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/not-found.tsx#L1) | - |
| 73 | `NEXT-RSC-001` | [app/providers.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/providers.tsx#L1) | - |
| 74 | `NEXT-RSC-001` | [app/robots.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/robots.ts#L1) | - |
| 75 | `NEXT-RSC-001` | [app/rss.xml/route.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/rss.xml/route.ts#L1) | - |
| 76 | `NEXT-RSC-001` | [app/sitemap.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/sitemap.ts#L1) | - |
| 77 | `NEXT-RSC-001` | [app/view/\[type\]/\[category\]/\[file\]/layout.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/view/%5Btype%5D/%5Bcategory%5D/%5Bfile%5D/layout.tsx#L1) | - |
| 78 | `NEXT-RSC-001` | [app/view/\[type\]/\[category\]/\[file\]/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/view/%5Btype%5D/%5Bcategory%5D/%5Bfile%5D/page.tsx#L1) | Unresolved nested view calls |
| 79 | `NEXT-RSC-001` | [components/code-block.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/code-block.tsx#L1) | - |
| 80 | `NEXT-RSC-001` | [components/component-preview-tabs.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/component-preview-tabs.tsx#L1) | - |
| 81 | `NEXT-RSC-001` | [components/component-preview.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/component-preview.tsx#L1) | - |
| 82 | `NEXT-RSC-001` | [components/component-source.tsx:4](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/component-source.tsx#L4) | - |
| 83 | `NEXT-RSC-001` | [components/copy-button.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/copy-button.tsx#L1) | - |
| 84 | `NEXT-RSC-001` | [components/debug/media-query.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/debug/media-query.tsx#L1) | - |
| 85 | `NEXT-RSC-001` | [components/examples/avatar-group-empty-example.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/examples/avatar-group-empty-example.tsx#L1) | - |
| 86 | `NEXT-RSC-001` | [components/examples/button-example.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/examples/button-example.tsx#L1) | - |
| 87 | `NEXT-RSC-001` | [components/examples/calendar-range-card-example.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/examples/calendar-range-card-example.tsx#L1) | - |
| 88 | `NEXT-RSC-001` | [components/examples/calendar-range-example.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/examples/calendar-range-example.tsx#L1) | - |
| 89 | `NEXT-RSC-001` | [components/examples/form-controls-example.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/examples/form-controls-example.tsx#L1) | - |
| 90 | `NEXT-RSC-001` | [components/examples/input-otp-example.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/examples/input-otp-example.tsx#L1) | - |
| 91 | `NEXT-RSC-001` | [components/examples/item-example.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/examples/item-example.tsx#L1) | - |
| 92 | `NEXT-RSC-001` | [components/examples/login-form-example.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/examples/login-form-example.tsx#L1) | - |
| 93 | `NEXT-RSC-001` | [components/examples/tabs-example.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/examples/tabs-example.tsx#L1) | - |
| 94 | `NEXT-RSC-001` | [components/icons/apple.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/icons/apple.tsx#L1) | - |
| 95 | `NEXT-RSC-001` | [components/icons/chat-gpt.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/icons/chat-gpt.tsx#L1) | - |
| 96 | `NEXT-RSC-001` | [components/icons/claude.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/icons/claude.tsx#L1) | - |
| 97 | `NEXT-RSC-001` | [components/icons/github.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/icons/github.tsx#L1) | - |
| 98 | `NEXT-RSC-001` | [components/icons/google.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/icons/google.tsx#L1) | - |
| 99 | `NEXT-RSC-001` | [components/icons/markdown.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/icons/markdown.tsx#L1) | - |
| 100 | `NEXT-RSC-001` | [components/icons/react.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/icons/react.tsx#L1) | - |
| 101 | `NEXT-RSC-001` | [components/icons/shark.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/icons/shark.tsx#L1) | - |
| 102 | `NEXT-RSC-001` | [components/icons/solid.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/icons/solid.tsx#L1) | - |
| 103 | `NEXT-RSC-001` | [components/icons/svelte.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/icons/svelte.tsx#L1) | - |
| 104 | `NEXT-RSC-001` | [components/icons/typescript.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/icons/typescript.tsx#L1) | - |
| 105 | `NEXT-RSC-001` | [components/icons/vue.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/icons/vue.tsx#L1) | - |
| 106 | `NEXT-RSC-001` | [components/layout/docs-copy-page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/layout/docs-copy-page.tsx#L1) | - |
| 107 | `NEXT-RSC-001` | [components/layout/header/header.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/layout/header/header.tsx#L1) | - |
| 108 | `NEXT-RSC-001` | [components/preview-iframe.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/components/preview-iframe.tsx#L1) | - |
| 109 | `NEXT-RSC-001` | [config/constants.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/config/constants.ts#L1) | - |
| 110 | `NEXT-RSC-001` | [config/features.ts:6](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/config/features.ts#L6) | - |
| 111 | `NEXT-RSC-001` | [config/navigation.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/config/navigation.ts#L1) | - |
| 112 | `NEXT-RSC-001` | [config/site.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/config/site.ts#L1) | - |
| 113 | `NEXT-RSC-001` | [lib/changelog.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/lib/changelog.ts#L1) | - |
| 114 | `NEXT-RSC-001` | [lib/fonts.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/lib/fonts.ts#L1) | - |
| 115 | `NEXT-RSC-001` | [lib/fumadocs.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/lib/fumadocs.ts#L1) | - |
| 116 | `NEXT-RSC-001` | [lib/highlight-code.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/lib/highlight-code.ts#L1) | - |
| 117 | `NEXT-RSC-001` | [lib/llms.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/lib/llms.ts#L1) | - |
| 118 | `NEXT-RSC-001` | [lib/metadata.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/lib/metadata.ts#L1) | - |
| 119 | `NEXT-RSC-001` | [lib/registry.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/lib/registry.ts#L1) | - |
| 120 | `NEXT-RSC-001` | [lib/url.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/lib/url.ts#L1) | - |
| 121 | `NEXT-RSC-001` | [lib/utils.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/lib/utils.ts#L1) | - |
| 122 | `NEXT-RSC-001` | [mdx-components.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/mdx-components.tsx#L1) | - |
| 123 | `NEXT-RSC-001` | [registry/react/components/button.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/components/button.tsx#L1) | - |
| 124 | `NEXT-RSC-001` | [registry/react/components/card.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/components/card.tsx#L1) | - |
| 125 | `NEXT-RSC-001` | [utils/file-extension.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/utils/file-extension.tsx#L1) | - |
| 126 | `NEXT-RSC-001` | [utils/formatter.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/utils/formatter.ts#L1) | - |
| 127 | `NEXT-RUNTIME-002` | [app/(app)/(home)/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/%28home%29/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 128 | `NEXT-RUNTIME-002` | [app/(app)/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 129 | `NEXT-RUNTIME-002` | [app/(app)/docs/changelog/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/docs/changelog/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 130 | `NEXT-RUNTIME-002` | [app/(app)/docs/layout.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/docs/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 131 | `NEXT-RUNTIME-002` | [app/(app)/layout.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 132 | `NEXT-RUNTIME-002` | [app/(app)/themes/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28app%29/themes/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 133 | `NEXT-RUNTIME-002` | [app/(llms)/llms.txt/route.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/%28llms%29/llms.txt/route.ts#L1) | Unresolved configuration field cacheComponents |
| 134 | `NEXT-RUNTIME-002` | [app/layout.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 135 | `NEXT-RUNTIME-002` | [app/rss.xml/route.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/rss.xml/route.ts#L1) | Unresolved configuration field cacheComponents |
| 136 | `NEXT-RUNTIME-002` | [app/view/\[type\]/\[category\]/\[file\]/layout.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/view/%5Btype%5D/%5Bcategory%5D/%5Bfile%5D/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 137 | `NEXT-RUNTIME-002` | [app/view/\[type\]/\[category\]/\[file\]/page.tsx:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/app/view/%5Btype%5D/%5Bcategory%5D/%5Bfile%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 138 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/next.config.ts#L1) | Unresolved configuration field target |
| 139 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 140 | `REACT-002` | [registry/react/components/rating.tsx:66](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/components/rating.tsx#L66) | Unresolved argument of react#default.cloneElement |
| 141 | `REACT-002` | [registry/react/components/rating.tsx:73](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/components/rating.tsx#L73) | Unresolved argument of react#default.cloneElement |
| 142 | `RHF-010` | [registry/react/examples/form/rhf/example-array-emails.tsx:106](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/rhf/example-array-emails.tsx#L106) | Cannot verify react-hook-form#Controller name |
| 143 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-array-emails.tsx:42](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-array-emails.tsx#L42) | Cannot verify valibot#pipe ~run |
| 144 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-array-emails.tsx:46](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-array-emails.tsx#L46) | Cannot verify valibot#pipe ~run |
| 145 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-autocomplete.tsx:39](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-autocomplete.tsx#L39) | Cannot verify valibot#pipe ~run |
| 146 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-checkbox.tsx:35](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-checkbox.tsx#L35) | Cannot verify valibot#pipe ~run |
| 147 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-combobox.tsx:38](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-combobox.tsx#L38) | Cannot verify valibot#pipe ~run |
| 148 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-complex.tsx:49](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-complex.tsx#L49) | Cannot verify valibot#pipe ~run |
| 149 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-complex.tsx:54](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-complex.tsx#L54) | Cannot verify valibot#pipe ~run |
| 150 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-demo.tsx:35](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-demo.tsx#L35) | Cannot verify valibot#pipe ~run |
| 151 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-demo.tsx:40](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-demo.tsx#L40) | Cannot verify valibot#pipe ~run |
| 152 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-file-upload.tsx:36](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-file-upload.tsx#L36) | Cannot verify valibot#pipe ~run |
| 153 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-input-otp.tsx:31](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-input-otp.tsx#L31) | Cannot verify valibot#pipe ~run |
| 154 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-input.tsx:31](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-input.tsx#L31) | Cannot verify valibot#pipe ~run |
| 155 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-native-select.tsx:45](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-native-select.tsx#L45) | Cannot verify valibot#pipe ~run |
| 156 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-number-input.tsx:38](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-number-input.tsx#L38) | Cannot verify valibot#pipe ~run |
| 157 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-radio-group.tsx:37](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-radio-group.tsx#L37) | Cannot verify valibot#pipe ~run |
| 158 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-rating.tsx:31](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-rating.tsx#L31) | Cannot verify valibot#pipe ~run |
| 159 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-schema-bug-report.ts:4](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-schema-bug-report.ts#L4) | Cannot verify valibot#pipe ~run |
| 160 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-schema-bug-report.ts:9](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-schema-bug-report.ts#L9) | Cannot verify valibot#pipe ~run |
| 161 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-select.tsx:39](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-select.tsx#L39) | Cannot verify valibot#pipe ~run |
| 162 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-slider.tsx:34](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-slider.tsx#L34) | Cannot verify valibot#pipe ~run |
| 163 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-switch.tsx:32](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-switch.tsx#L32) | Cannot verify valibot#pipe ~run |
| 164 | `VALIBOT-007` | [registry/react/examples/form/formisch/example-textarea.tsx:31](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-textarea.tsx#L31) | Cannot verify valibot#pipe ~run |
| 165 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-array-emails.tsx:42](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-array-emails.tsx#L42) | Unresolved argument of valibot#pipe |
| 166 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-array-emails.tsx:46](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-array-emails.tsx#L46) | Unresolved argument of valibot#pipe |
| 167 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-autocomplete.tsx:39](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-autocomplete.tsx#L39) | Unresolved argument of valibot#pipe |
| 168 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-checkbox.tsx:35](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-checkbox.tsx#L35) | Unresolved argument of valibot#pipe |
| 169 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-combobox.tsx:38](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-combobox.tsx#L38) | Unresolved argument of valibot#pipe |
| 170 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-complex.tsx:49](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-complex.tsx#L49) | Unresolved argument of valibot#pipe |
| 171 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-complex.tsx:54](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-complex.tsx#L54) | Unresolved argument of valibot#pipe |
| 172 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-demo.tsx:35](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-demo.tsx#L35) | Unresolved argument of valibot#pipe |
| 173 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-demo.tsx:40](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-demo.tsx#L40) | Unresolved argument of valibot#pipe |
| 174 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-file-upload.tsx:36](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-file-upload.tsx#L36) | Unresolved argument of valibot#pipe |
| 175 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-input-otp.tsx:31](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-input-otp.tsx#L31) | Unresolved argument of valibot#pipe |
| 176 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-input.tsx:31](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-input.tsx#L31) | Unresolved argument of valibot#pipe |
| 177 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-native-select.tsx:45](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-native-select.tsx#L45) | Unresolved argument of valibot#pipe |
| 178 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-number-input.tsx:38](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-number-input.tsx#L38) | Unresolved argument of valibot#pipe |
| 179 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-radio-group.tsx:37](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-radio-group.tsx#L37) | Unresolved argument of valibot#pipe |
| 180 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-rating.tsx:31](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-rating.tsx#L31) | Unresolved argument of valibot#pipe |
| 181 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-schema-bug-report.ts:4](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-schema-bug-report.ts#L4) | Unresolved argument of valibot#pipe |
| 182 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-schema-bug-report.ts:9](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-schema-bug-report.ts#L9) | Unresolved argument of valibot#pipe |
| 183 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-select.tsx:39](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-select.tsx#L39) | Unresolved argument of valibot#pipe |
| 184 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-slider.tsx:34](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-slider.tsx#L34) | Unresolved argument of valibot#pipe |
| 185 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-switch.tsx:32](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-switch.tsx#L32) | Unresolved argument of valibot#pipe |
| 186 | `VALIBOT-008` | [registry/react/examples/form/formisch/example-textarea.tsx:31](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-textarea.tsx#L31) | Unresolved argument of valibot#pipe |
| 187 | `VALIBOT-009` | [registry/react/examples/form/formisch/example-input.tsx:35](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-input.tsx#L35) | Unresolved argument of valibot#regex |
| 188 | `VALIBOT-015` | [registry/react/examples/form/formisch/example-array-emails.tsx:43](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-array-emails.tsx#L43) | Cannot verify valibot#array ~run |
| 189 | `VALIBOT-015` | [registry/react/examples/form/formisch/example-autocomplete.tsx:40](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-autocomplete.tsx#L40) | Cannot verify valibot#array ~run |
| 190 | `VALIBOT-015` | [registry/react/examples/form/formisch/example-checkbox.tsx:36](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-checkbox.tsx#L36) | Cannot verify valibot#array ~run |
| 191 | `VALIBOT-015` | [registry/react/examples/form/formisch/example-combobox.tsx:39](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-combobox.tsx#L39) | Cannot verify valibot#array ~run |
| 192 | `VALIBOT-015` | [registry/react/examples/form/formisch/example-complex.tsx:50](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-complex.tsx#L50) | Cannot verify valibot#array ~run |
| 193 | `VALIBOT-015` | [registry/react/examples/form/formisch/example-complex.tsx:55](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-complex.tsx#L55) | Cannot verify valibot#array ~run |
| 194 | `VALIBOT-015` | [registry/react/examples/form/formisch/example-file-upload.tsx:37](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-file-upload.tsx#L37) | Cannot verify valibot#array ~run |
| 195 | `VALIBOT-015` | [registry/react/examples/form/formisch/example-input-otp.tsx:32](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-input-otp.tsx#L32) | Cannot verify valibot#array ~run |
| 196 | `VALIBOT-015` | [registry/react/examples/form/formisch/example-select.tsx:40](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-select.tsx#L40) | Cannot verify valibot#array ~run |
| 197 | `VALIBOT-015` | [registry/react/examples/form/formisch/example-slider.tsx:35](https://github.com/sharkui-inc/shark-ui/blob/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0/registry/react/examples/form/formisch/example-slider.tsx#L35) | Cannot verify valibot#array ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.7 | 0 | 40 | 139 | 4,175 |
| `react-hook-form` | 7.78.0 | 0 | 138 | 1 | 0 |
| `zod` | 4.4.3 | 0 | 124 | 0 | 2 |
| `valibot` | 1.4.1 | 0 | 62 | 55 | 0 |
| `react` | 19.2.7 | 0 | 91 | 2 | 0 |
| `@tanstack/react-form` | 1.33.0 | 0 | 36 | 0 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 6 |
| `date-fns` | 4.4.0 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.7 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **492** | **197** | **4,183** |

<details>
<summary>Results by rule (62 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 2,071 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 7 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 2 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 2,071 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 18 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 9 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 3 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 2 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 2 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 39 | 16 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 9 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 2 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 70 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 11 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 8 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 2 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 10 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 17 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 18 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 45 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 23 | 0 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 1 | 0 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 18 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 18 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 18 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 18 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 18 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 22 | 1 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 18 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 18 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 4 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 0 | 0 | 1 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 22 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 22 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 1 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 27 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 1 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 13 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 10 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 21 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 41 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 27 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 50 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 38 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ark-ui/react`, `@biomejs/biome`, `@formisch/react`, `@hookform/resolvers`, `@shikijs/langs`, `@shikijs/themes`, `@shikijs/transformers`, `@tailwindcss/postcss`, `@takumi-rs/core`, `@tanstack/zod-form-adapter`, `@teispace/next-themes`, `@types/mdx`, `@types/node`, `@types/react`, `@types/react-dom`, `@vercel/analytics`, `@vercel/speed-insights`, `clsx`, `front-matter`, `fumadocs-core`, `fumadocs-mdx`, `fumadocs-ui`, `jotai`, `lint-staged`, `lru-cache`, `lucide-react`, `postcss`, `recharts`, `rehype-pretty-code`, `rimraf`, `shiki`, `tailwind-merge`, `tailwind-variants`, `takumi-js`, `tsx`, `tw-animate-css`, `typescript`, `ultracite`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sharkui-inc/shark-ui.git
cd shark-ui
git checkout d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

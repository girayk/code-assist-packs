# buildnbuzz/buzzform

The scan reported 2 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [buildnbuzz/buzzform](https://github.com/buildnbuzz/buzzform) |
| Commit | [`dd172be`](https://github.com/buildnbuzz/buzzform/tree/dd172be2b241df4d50f3a77e81c8239ef0819105) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 547 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,474 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 777 | The code follows the rule |
| Open | 140 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,555 | The rule does not concern this place or the installed version |
| **Total** | **2,474** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [buildnbuzz__buzzform.csv](buildnbuzz__buzzform.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TQ-FORM-014`, 2 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.32.0 |
| Review | Not reviewed |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>All 2 places</summary>

- [packages/form-react/src/contexts/hooks/use-nested-error-count.ts:91](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/packages/form-react/src/contexts/hooks/use-nested-error-count.ts#L91)
- [packages/form-react/src/use-watch.ts:16](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/packages/form-react/src/use-watch.ts#L16)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 75 | Usually a project-wide gap, listed below, keeps these checks open. |
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 18 | Another function builds it. |
| The code may not run | 12 | It depends on a condition that the source does not settle. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| **Total** | **140** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([apps/web/next.config.mjs:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/next.config.mjs#L1))
- No verified release binding for react-hook-form (missing lock evidence for react-hook-form)
- No verified release binding for @supabase/supabase-js (missing lock evidence for @supabase/supabase-js)
- No verified release binding for zod (missing lock evidence for zod)
- No verified release binding for zustand (missing lock evidence for zustand)

<details>
<summary>All 140 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [apps/web/registry/base/fields/date.tsx:112](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/base/fields/date.tsx#L112) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [apps/web/registry/base/fields/date.tsx:127](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/base/fields/date.tsx#L127) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [apps/web/registry/base/fields/date.tsx:262](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/base/fields/date.tsx#L262) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [apps/web/registry/base/fields/date.tsx:266](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/base/fields/date.tsx#L266) | Unresolved argument of date-fns#format |
| 5 | `DATEFNS-008` | [apps/web/registry/base/fields/date.tsx:276](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/base/fields/date.tsx#L276) | Unresolved argument of date-fns#format |
| 6 | `DATEFNS-008` | [apps/web/registry/base/fields/date.tsx:290](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/base/fields/date.tsx#L290) | Unresolved argument of date-fns#format |
| 7 | `DATEFNS-008` | [apps/web/registry/base/fields/date.tsx:291](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/base/fields/date.tsx#L291) | Unresolved argument of date-fns#format |
| 8 | `DATEFNS-008` | [apps/web/registry/shadcn/fields/date.tsx:163](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/shadcn/fields/date.tsx#L163) | Unresolved argument of date-fns#format |
| 9 | `DATEFNS-008` | [apps/web/registry/shadcn/fields/date.tsx:172](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/shadcn/fields/date.tsx#L172) | Unresolved argument of date-fns#format |
| 10 | `DATEFNS-008` | [apps/web/registry/shadcn/fields/date.tsx:248](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/shadcn/fields/date.tsx#L248) | Unresolved argument of date-fns#format |
| 11 | `DATEFNS-008` | [apps/web/registry/shadcn/fields/date.tsx:252](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/shadcn/fields/date.tsx#L252) | Unresolved argument of date-fns#format |
| 12 | `DATEFNS-008` | [apps/web/registry/shadcn/fields/date.tsx:257](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/shadcn/fields/date.tsx#L257) | Unresolved argument of date-fns#format |
| 13 | `DATEFNS-008` | [apps/web/registry/shadcn/fields/date.tsx:263](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/shadcn/fields/date.tsx#L263) | Unresolved argument of date-fns#format |
| 14 | `DATEFNS-008` | [apps/web/registry/shadcn/fields/date.tsx:264](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/shadcn/fields/date.tsx#L264) | Unresolved argument of date-fns#format |
| 15 | `NEXT-ACTION-001` | [apps/web/app/(builder)/lib/actions.ts:5](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/%28builder%29/lib/actions.ts#L5) | - |
| 16 | `NEXT-ACTION-001` | [apps/web/registry/icons/create-icon-loader.tsx:22](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/icons/create-icon-loader.tsx#L22) | Conditional module reachability |
| 17 | `NEXT-ACTION-001` | [apps/web/registry/icons/hugeicons.ts:3](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/icons/hugeicons.ts#L3) | Conditional module reachability |
| 18 | `NEXT-ACTION-001` | [apps/web/registry/icons/lucide.ts:3](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/icons/lucide.ts#L3) | Conditional module reachability |
| 19 | `NEXT-ACTION-001` | [apps/web/registry/icons/phosphor.ts:3](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/icons/phosphor.ts#L3) | Conditional module reachability |
| 20 | `NEXT-ACTION-001` | [apps/web/registry/icons/remixicon.ts:3](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/icons/remixicon.ts#L3) | Conditional module reachability |
| 21 | `NEXT-ACTION-001` | [apps/web/registry/icons/tabler.ts:3](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/icons/tabler.ts#L3) | Conditional module reachability |
| 22 | `NEXT-APP-001` | [apps/web/app/(builder)/(pages)/builder/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/%28builder%29/%28pages%29/builder/page.tsx#L1) | - |
| 23 | `NEXT-APP-001` | [apps/web/app/api/search/route.ts:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/api/search/route.ts#L1) | - |
| 24 | `NEXT-APP-001` | [apps/web/app/builder/v2/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/builder/v2/page.tsx#L1) | - |
| 25 | `NEXT-APP-001` | [apps/web/app/cookies/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/cookies/page.tsx#L1) | - |
| 26 | `NEXT-APP-001` | [apps/web/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 27 | `NEXT-APP-001` | [apps/web/app/examples/\[slug\]/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/examples/%5Bslug%5D/page.tsx#L1) | - |
| 28 | `NEXT-APP-001` | [apps/web/app/examples/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/examples/page.tsx#L1) | - |
| 29 | `NEXT-APP-001` | [apps/web/app/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/page.tsx#L1) | - |
| 30 | `NEXT-APP-001` | [apps/web/app/privacy/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/privacy/page.tsx#L1) | - |
| 31 | `NEXT-APP-001` | [apps/web/app/terms/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/terms/page.tsx#L1) | - |
| 32 | `NEXT-CACHE-001` | [apps/web/registry/icons/create-icon-loader.tsx:22](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/icons/create-icon-loader.tsx#L22) | Conditional module reachability |
| 33 | `NEXT-CACHE-001` | [apps/web/registry/icons/hugeicons.ts:3](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/icons/hugeicons.ts#L3) | Conditional module reachability |
| 34 | `NEXT-CACHE-001` | [apps/web/registry/icons/lucide.ts:3](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/icons/lucide.ts#L3) | Conditional module reachability |
| 35 | `NEXT-CACHE-001` | [apps/web/registry/icons/phosphor.ts:3](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/icons/phosphor.ts#L3) | Conditional module reachability |
| 36 | `NEXT-CACHE-001` | [apps/web/registry/icons/remixicon.ts:3](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/icons/remixicon.ts#L3) | Conditional module reachability |
| 37 | `NEXT-CACHE-001` | [apps/web/registry/icons/tabler.ts:3](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/icons/tabler.ts#L3) | Conditional module reachability |
| 38 | `NEXT-CONFIG-001` | [apps/web/next.config.mjs:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/next.config.mjs#L1) | Unresolved configuration field pageExtensions |
| 39 | `NEXT-CONFIG-002` | [apps/web/next.config.mjs:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/next.config.mjs#L1) | Unresolved configuration field distDir |
| 40 | `NEXT-CONFIG-003` | [apps/web/next.config.mjs:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/next.config.mjs#L1) | Unresolved configuration field basePath |
| 41 | `NEXT-EXPORT-001` | [apps/web/next.config.mjs:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/next.config.mjs#L1) | Unresolved configuration combination |
| 42 | `NEXT-FETCH-001` | [apps/web/app/(builder)/(pages)/builder/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/%28builder%29/%28pages%29/builder/page.tsx#L1) | - |
| 43 | `NEXT-FETCH-001` | [apps/web/app/(builder)/(pages)/layout.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/%28builder%29/%28pages%29/layout.tsx#L1) | - |
| 44 | `NEXT-FETCH-001` | [apps/web/app/builder/v2/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/builder/v2/page.tsx#L1) | - |
| 45 | `NEXT-FETCH-001` | [apps/web/app/cookies/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/cookies/page.tsx#L1) | - |
| 46 | `NEXT-FETCH-001` | [apps/web/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 47 | `NEXT-FETCH-001` | [apps/web/app/docs/layout.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/docs/layout.tsx#L1) | Unresolved nested view calls |
| 48 | `NEXT-FETCH-001` | [apps/web/app/examples/\[slug\]/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/examples/%5Bslug%5D/page.tsx#L1) | - |
| 49 | `NEXT-FETCH-001` | [apps/web/app/examples/layout.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/examples/layout.tsx#L1) | - |
| 50 | `NEXT-FETCH-001` | [apps/web/app/examples/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/examples/page.tsx#L1) | - |
| 51 | `NEXT-FETCH-001` | [apps/web/app/layout.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/layout.tsx#L1) | - |
| 52 | `NEXT-FETCH-001` | [apps/web/app/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/page.tsx#L1) | - |
| 53 | `NEXT-FETCH-001` | [apps/web/app/privacy/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/privacy/page.tsx#L1) | - |
| 54 | `NEXT-FETCH-001` | [apps/web/app/terms/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/terms/page.tsx#L1) | - |
| 55 | `NEXT-GROUP-001` | [apps/web/app/(builder)/(pages)/builder/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/%28builder%29/%28pages%29/builder/page.tsx#L1) | - |
| 56 | `NEXT-GROUP-001` | [apps/web/app/builder/v2/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/builder/v2/page.tsx#L1) | - |
| 57 | `NEXT-GROUP-001` | [apps/web/app/cookies/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/cookies/page.tsx#L1) | - |
| 58 | `NEXT-GROUP-001` | [apps/web/app/examples/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/examples/page.tsx#L1) | - |
| 59 | `NEXT-GROUP-001` | [apps/web/app/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/page.tsx#L1) | - |
| 60 | `NEXT-GROUP-001` | [apps/web/app/privacy/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/privacy/page.tsx#L1) | - |
| 61 | `NEXT-GROUP-001` | [apps/web/app/terms/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/terms/page.tsx#L1) | - |
| 62 | `NEXT-HANDLER-001` | [apps/web/app/api/search/route.ts:4](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/api/search/route.ts#L4) | Unresolved entry GET |
| 63 | `NEXT-ISR-001` | [apps/web/app/api/search/route.ts:4](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/api/search/route.ts#L4) | Unresolved entry GET |
| 64 | `NEXT-LAYOUT-001` | [apps/web/app/layout.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/layout.tsx#L1) | - |
| 65 | `NEXT-LINK-001` | [apps/web/components/landing/mobile-nav.tsx:54](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/components/landing/mobile-nav.tsx#L54) | Cannot verify next/link#default href, as |
| 66 | `NEXT-LINK-001` | [apps/web/components/landing/site-footer.tsx:37](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/components/landing/site-footer.tsx#L37) | Cannot verify next/link#default href, as |
| 67 | `NEXT-LINK-001` | [apps/web/components/landing/site-header.tsx:31](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/components/landing/site-header.tsx#L31) | Cannot verify next/link#default href, as |
| 68 | `NEXT-LOCALE-001` | [apps/web/next.config.mjs:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/next.config.mjs#L1) | Unresolved configuration combination |
| 69 | `NEXT-META-001` | [apps/web/app/(builder)/(pages)/builder/page.tsx:5](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/%28builder%29/%28pages%29/builder/page.tsx#L5) | - |
| 70 | `NEXT-META-001` | [apps/web/app/(builder)/(pages)/layout.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/%28builder%29/%28pages%29/layout.tsx#L1) | - |
| 71 | `NEXT-META-001` | [apps/web/app/builder/v2/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/builder/v2/page.tsx#L1) | - |
| 72 | `NEXT-META-001` | [apps/web/app/cookies/page.tsx:6](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/cookies/page.tsx#L6) | - |
| 73 | `NEXT-META-001` | [apps/web/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 74 | `NEXT-META-001` | [apps/web/app/docs/layout.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/docs/layout.tsx#L1) | - |
| 75 | `NEXT-META-001` | [apps/web/app/examples/\[slug\]/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/examples/%5Bslug%5D/page.tsx#L1) | - |
| 76 | `NEXT-META-001` | [apps/web/app/examples/layout.tsx:6](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/examples/layout.tsx#L6) | - |
| 77 | `NEXT-META-001` | [apps/web/app/examples/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/examples/page.tsx#L1) | - |
| 78 | `NEXT-META-001` | [apps/web/app/layout.tsx:22](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/layout.tsx#L22) | - |
| 79 | `NEXT-META-001` | [apps/web/app/page.tsx:9](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/page.tsx#L9) | - |
| 80 | `NEXT-META-001` | [apps/web/app/privacy/page.tsx:6](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/privacy/page.tsx#L6) | - |
| 81 | `NEXT-META-001` | [apps/web/app/terms/page.tsx:6](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/terms/page.tsx#L6) | - |
| 82 | `NEXT-RENDER-001` | [apps/web/app/docs/\[\[...slug\]\]/page.tsx:43](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/docs/%5B%5B...slug%5D%5D/page.tsx#L43) | Unresolved return for generateStaticParams |
| 83 | `NEXT-RENDER-001` | [apps/web/app/examples/\[slug\]/page.tsx:14](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/examples/%5Bslug%5D/page.tsx#L14) | Unresolved return for generateStaticParams |
| 84 | `NEXT-RSC-001` | [apps/web/.source/server.ts:2](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/.source/server.ts#L2) | - |
| 85 | `NEXT-RSC-001` | [apps/web/app/(builder)/(pages)/builder/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/%28builder%29/%28pages%29/builder/page.tsx#L1) | - |
| 86 | `NEXT-RSC-001` | [apps/web/app/(builder)/(pages)/layout.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/%28builder%29/%28pages%29/layout.tsx#L1) | - |
| 87 | `NEXT-RSC-001` | [apps/web/app/api/search/route.ts:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/api/search/route.ts#L1) | - |
| 88 | `NEXT-RSC-001` | [apps/web/app/builder/v2/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/builder/v2/page.tsx#L1) | - |
| 89 | `NEXT-RSC-001` | [apps/web/app/cookies/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/cookies/page.tsx#L1) | - |
| 90 | `NEXT-RSC-001` | [apps/web/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 91 | `NEXT-RSC-001` | [apps/web/app/docs/layout.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/docs/layout.tsx#L1) | Unresolved nested view calls |
| 92 | `NEXT-RSC-001` | [apps/web/app/examples/\[slug\]/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/examples/%5Bslug%5D/page.tsx#L1) | - |
| 93 | `NEXT-RSC-001` | [apps/web/app/examples/layout.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/examples/layout.tsx#L1) | - |
| 94 | `NEXT-RSC-001` | [apps/web/app/examples/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/examples/page.tsx#L1) | - |
| 95 | `NEXT-RSC-001` | [apps/web/app/layout.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/layout.tsx#L1) | - |
| 96 | `NEXT-RSC-001` | [apps/web/app/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/page.tsx#L1) | - |
| 97 | `NEXT-RSC-001` | [apps/web/app/privacy/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/privacy/page.tsx#L1) | - |
| 98 | `NEXT-RSC-001` | [apps/web/app/robots.ts:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/robots.ts#L1) | - |
| 99 | `NEXT-RSC-001` | [apps/web/app/sitemap.ts:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/sitemap.ts#L1) | - |
| 100 | `NEXT-RSC-001` | [apps/web/app/terms/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/terms/page.tsx#L1) | - |
| 101 | `NEXT-RSC-001` | [apps/web/components/landing/builder-cta-section.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/components/landing/builder-cta-section.tsx#L1) | - |
| 102 | `NEXT-RSC-001` | [apps/web/components/landing/features-section.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/components/landing/features-section.tsx#L1) | - |
| 103 | `NEXT-RSC-001` | [apps/web/components/landing/hero-section.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/components/landing/hero-section.tsx#L1) | - |
| 104 | `NEXT-RSC-001` | [apps/web/components/landing/site-footer.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/components/landing/site-footer.tsx#L1) | - |
| 105 | `NEXT-RSC-001` | [apps/web/components/landing/site-header.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/components/landing/site-header.tsx#L1) | - |
| 106 | `NEXT-RSC-001` | [apps/web/components/landing/usage-section.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/components/landing/usage-section.tsx#L1) | - |
| 107 | `NEXT-RSC-001` | [apps/web/components/mdx-components.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/components/mdx-components.tsx#L1) | - |
| 108 | `NEXT-RSC-001` | [apps/web/components/ui/badge.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/components/ui/badge.tsx#L1) | - |
| 109 | `NEXT-RSC-001` | [apps/web/components/ui/button.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/components/ui/button.tsx#L1) | - |
| 110 | `NEXT-RSC-001` | [apps/web/components/ui/card.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/components/ui/card.tsx#L1) | - |
| 111 | `NEXT-RSC-001` | [apps/web/lib/constants.ts:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/lib/constants.ts#L1) | - |
| 112 | `NEXT-RSC-001` | [apps/web/lib/examples.server.ts:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/lib/examples.server.ts#L1) | - |
| 113 | `NEXT-RSC-001` | [apps/web/lib/examples.ts:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/lib/examples.ts#L1) | - |
| 114 | `NEXT-RSC-001` | [apps/web/lib/layout.shared.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/lib/layout.shared.tsx#L1) | - |
| 115 | `NEXT-RSC-001` | [apps/web/lib/source.ts:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/lib/source.ts#L1) | - |
| 116 | `NEXT-RSC-001` | [apps/web/lib/utils.ts:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/lib/utils.ts#L1) | - |
| 117 | `NEXT-RUNTIME-002` | [apps/web/app/(builder)/(pages)/builder/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/%28builder%29/%28pages%29/builder/page.tsx#L1) | Unresolved file contract |
| 118 | `NEXT-RUNTIME-002` | [apps/web/app/(builder)/(pages)/layout.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/%28builder%29/%28pages%29/layout.tsx#L1) | Unresolved file contract |
| 119 | `NEXT-RUNTIME-002` | [apps/web/app/api/search/route.ts:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/api/search/route.ts#L1) | Unresolved file contract |
| 120 | `NEXT-RUNTIME-002` | [apps/web/app/builder/v2/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/builder/v2/page.tsx#L1) | Unresolved file contract |
| 121 | `NEXT-RUNTIME-002` | [apps/web/app/cookies/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/cookies/page.tsx#L1) | Unresolved file contract |
| 122 | `NEXT-RUNTIME-002` | [apps/web/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved file contract |
| 123 | `NEXT-RUNTIME-002` | [apps/web/app/docs/layout.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/docs/layout.tsx#L1) | Unresolved file contract |
| 124 | `NEXT-RUNTIME-002` | [apps/web/app/examples/\[slug\]/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/examples/%5Bslug%5D/page.tsx#L1) | Unresolved file contract |
| 125 | `NEXT-RUNTIME-002` | [apps/web/app/examples/layout.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/examples/layout.tsx#L1) | Unresolved file contract |
| 126 | `NEXT-RUNTIME-002` | [apps/web/app/examples/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/examples/page.tsx#L1) | Unresolved file contract |
| 127 | `NEXT-RUNTIME-002` | [apps/web/app/layout.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/layout.tsx#L1) | Unresolved file contract |
| 128 | `NEXT-RUNTIME-002` | [apps/web/app/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/page.tsx#L1) | Unresolved file contract |
| 129 | `NEXT-RUNTIME-002` | [apps/web/app/privacy/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/privacy/page.tsx#L1) | Unresolved file contract |
| 130 | `NEXT-RUNTIME-002` | [apps/web/app/terms/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/terms/page.tsx#L1) | Unresolved file contract |
| 131 | `NEXT-SCRIPT-001` | [apps/web/app/examples/page.tsx:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/app/examples/page.tsx#L1) | - |
| 132 | `NEXT-TARGET-001` | [apps/web/next.config.mjs:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/next.config.mjs#L1) | Unresolved configuration field target |
| 133 | `NEXT-WORKSPACE-001` | [apps/web/next.config.mjs:1](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/next.config.mjs#L1) | Unresolved configuration field transpilePackages |
| 134 | `REACT-001` | [apps/web/registry/base/fields/render.tsx:336](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/apps/web/registry/base/fields/render.tsx#L336) | Unresolved argument of react#createElement |
| 135 | `RHF-005` | [packages/buzzform/src/adapters/rhf.ts:109](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/packages/buzzform/src/adapters/rhf.ts#L109) | Cannot verify react-hook-form#useForm mode |
| 136 | `RHF-006` | [packages/buzzform/src/adapters/rhf.ts:109](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/packages/buzzform/src/adapters/rhf.ts#L109) | Cannot verify react-hook-form#useForm reValidateMode |
| 137 | `RHF-007` | [packages/buzzform/src/adapters/rhf.ts:109](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/packages/buzzform/src/adapters/rhf.ts#L109) | Cannot verify react-hook-form#useForm criteriaMode |
| 138 | `RHF-009` | [packages/buzzform/src/adapters/rhf.ts:109](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/packages/buzzform/src/adapters/rhf.ts#L109) | Cannot verify react-hook-form#useForm disabled, shouldFocusError, shouldUnregister, shouldUseNativeValidation, progressive |
| 139 | `TQ-FORM-009` | [packages/form-react/src/use-form.ts:115](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/packages/form-react/src/use-form.ts#L115) | Cannot verify @tanstack/react-form#useForm defaultValues, onSubmitMeta, formId, defaultState, asyncAlways, asyncDebounceMs, canSubmitWhenInvalid, validators, va |
| 140 | `ZOD-027` | [packages/buzzform/src/schema/fields-to-schema.ts:130](https://github.com/buildnbuzz/buzzform/blob/dd172be2b241df4d50f3a77e81c8239ef0819105/packages/buzzform/src/schema/fields-to-schema.ts#L130) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.1 | 0 | 33 | 119 | 1,491 |
| `@testing-library/react` | 16.3.2 | 0 | 318 | 0 | 38 |
| `react` | 19.2.3 | 0 | 339 | 1 | 0 |
| `zod` | 4.3.4 | 0 | 71 | 1 | 0 |
| `vitest` | 4.1.0 | 0 | 0 | 0 | 26 |
| `date-fns` | 4.1.0 | 0 | 5 | 14 | 0 |
| `zustand` | 5.0.10 | 0 | 9 | 0 | 0 |
| `react-hook-form` | 7.69.0 | 0 | 1 | 4 | 0 |
| `@tanstack/react-form` | 1.32.0 | 2 | 1 | 1 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **777** | **140** | **1,555** |

<details>
<summary>Results by rule (76 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 14 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 2 | 0 | 0 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 2 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 7 | 720 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 10 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 6 | 721 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 26 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 13 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 7 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 1 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 11 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 1 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 32 | 3 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 13 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 2 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 33 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 1 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 14 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 11 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 21 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 5 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 9 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 63 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 73 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 162 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 0 | 1 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 0 | 1 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 0 | 1 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 1 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 0 | 1 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 31 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 53 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 31 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 53 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 31 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 46 | 0 | 7 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 20 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 31 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 53 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 2 | 0 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 15 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 7 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 3 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 4 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 3 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 10 | 1 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 14 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 31 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-005`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L26-L37) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.0 (rules cover 5.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@supabase/supabase-js`, `react-hook-form`, `zod`, `zustand`, so their rules did not run.
- **No rule pack.** 66 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@changesets/changelog-github`, `@changesets/cli`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@eslint/js`, `@hugeicons/core-free-icons`, `@hugeicons/react`, `@next/eslint-plugin-next`, `@next/third-parties`, `@phosphor-icons/react`, `@remixicon/react`, `@supabase/ssr`, `@tabler/icons-react`, `@tailwindcss/postcss`, `@tanstack/form-core`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/mdx`, `@types/node`, `@types/react`, `@types/react-dom`, `@vercel/analytics`, `babel-plugin-react-compiler`, `chokidar`, `class-variance-authority`, `clsx`, `cmdk`, `concurrently`, `embla-carousel-react`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-only-warn`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-turbo`, `fumadocs-core`, `fumadocs-mdx`, `fumadocs-typescript`, `fumadocs-ui`, `globals`, `husky`, `immer`, `input-otp`, `jsdom`, `lint-staged`, `lucide-react`, `nanoid`, `next-themes`, `prettier`, `react-day-picker`, `react-resizable-panels`, `recharts`, `shadcn`, `sonner`, `tailwind-merge`, `tsup`, `tsx`, `turbo`, `tw-animate-css`, `typescript`, `typescript-eslint`, `vaul`, `zundo`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/buildnbuzz/buzzform.git
cd buzzform
git checkout dd172be2b241df4d50f3a77e81c8239ef0819105
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

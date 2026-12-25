# eigenweltlabs/legaloss

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [eigenweltlabs/legaloss](https://github.com/eigenweltlabs/legaloss) |
| Commit | [`fa0ba46`](https://github.com/eigenweltlabs/legaloss/tree/fa0ba4699561b214e39963d0467a56bee51e9364) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 102 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,222 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 565 | The code follows the rule |
| Open | 66 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 590 | The rule does not concern this place or the installed version |
| **Total** | **1,222** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [eigenweltlabs__legaloss.csv](eigenweltlabs__legaloss.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `CLERK-NEXT-005`, 1 place

| | |
|---|---|
| Rule | `CLERK-NEXT-005` ([source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/routeMatcher.ts#L26-L42)) |
| Severity | Warning |
| Library | `@clerk/nextjs` 7.5.22 |
| Review | Confirmed by reading the code |

**Problem.** createRouteMatcher() is deprecated since 7.5.14: it emits a deprecation warning and middleware-based path matching can diverge from how Next.js routes requests.

**Fix.** Move the auth check into each page, layout, Route Handler or Server Action that accesses protected data.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 37 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 8 | Another function builds it. |
| The call cannot be followed | 8 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| **Total** | **66** | |

<details>
<summary>All 66 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-006` | [lib/projects.ts:554](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/lib/projects.ts#L554) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 2 | `DRIZZLE-006` | [lib/projects.ts:589](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/lib/projects.ts#L589) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 3 | `DRIZZLE-018` | [app/actions.ts:193](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/actions.ts#L193) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 4 | `DRIZZLE-018` | [app/actions.ts:232](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/actions.ts#L232) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 5 | `DRIZZLE-018` | [app/actions.ts:837](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/actions.ts#L837) | Unresolved argument of drizzle-orm/better-sqlite3#drizzle |
| 6 | `DRIZZLE-018` | [app/api/admin/index-repos/route.ts:207](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/api/admin/index-repos/route.ts#L207) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 7 | `DRIZZLE-018` | [scripts/seed-projects.ts:108](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/scripts/seed-projects.ts#L108) | Unresolved argument of drizzle-orm/better-sqlite3#drizzle |
| 8 | `DRIZZLE-022` | [lib/projects.ts:533](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/lib/projects.ts#L533) | Cannot verify drizzle-orm/better-sqlite3#drizzle set |
| 9 | `NEXT-FETCH-001` | [app/admin/claims/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/admin/claims/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [app/admin/layout.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/admin/layout.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [app/admin/stars/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/admin/stars/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [app/categories/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/categories/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [app/codeberg/\[owner\]/\[repo\]/claim/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/codeberg/%5Bowner%5D/%5Brepo%5D/claim/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [app/codeberg/\[owner\]/\[repo\]/edit/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/codeberg/%5Bowner%5D/%5Brepo%5D/edit/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [app/codeberg/\[owner\]/\[repo\]/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/codeberg/%5Bowner%5D/%5Brepo%5D/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-FETCH-001` | [app/hf/\[type\]/\[owner\]/\[repo\]/claim/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/hf/%5Btype%5D/%5Bowner%5D/%5Brepo%5D/claim/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-FETCH-001` | [app/hf/\[type\]/\[owner\]/\[repo\]/edit/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/hf/%5Btype%5D/%5Bowner%5D/%5Brepo%5D/edit/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-FETCH-001` | [app/hf/\[type\]/\[owner\]/\[repo\]/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/hf/%5Btype%5D/%5Bowner%5D/%5Brepo%5D/page.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/layout.tsx#L1) | Unsupported view flow |
| 20 | `NEXT-FETCH-001` | [app/my-projects/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/my-projects/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-FETCH-001` | [app/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/page.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-FETCH-001` | [app/projects/\[owner\]/\[repo\]/claim/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/projects/%5Bowner%5D/%5Brepo%5D/claim/page.tsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-FETCH-001` | [app/projects/\[owner\]/\[repo\]/edit/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/projects/%5Bowner%5D/%5Brepo%5D/edit/page.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-FETCH-001` | [app/projects/\[owner\]/\[repo\]/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/projects/%5Bowner%5D/%5Brepo%5D/page.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXT-FETCH-001` | [app/projects/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/projects/page.tsx#L1) | Unsupported view flow |
| 26 | `NEXT-HANDLER-001` | [app/api/admin/claims/route.ts:76](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/api/admin/claims/route.ts#L76) | Unresolved result flow for POST |
| 27 | `NEXT-HANDLER-001` | [app/api/admin/claims/route.ts:163](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/api/admin/claims/route.ts#L163) | Unresolved result flow for DELETE |
| 28 | `NEXT-HANDLER-001` | [app/api/admin/index-repos/route.ts:63](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/api/admin/index-repos/route.ts#L63) | Unresolved result flow for DELETE |
| 29 | `NEXT-HANDLER-001` | [app/api/admin/index-repos/route.ts:109](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/api/admin/index-repos/route.ts#L109) | Unresolved result flow for POST |
| 30 | `NEXT-HANDLER-001` | [app/api/admin/newsletter/route.ts:18](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/api/admin/newsletter/route.ts#L18) | Unresolved result flow for POST |
| 31 | `NEXT-HANDLER-001` | [app/api/admin/normalize-licenses/route.ts:22](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/api/admin/normalize-licenses/route.ts#L22) | Unresolved result flow for POST |
| 32 | `NEXT-HANDLER-001` | [app/api/clerk/webhook/route.ts:15](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/api/clerk/webhook/route.ts#L15) | Unresolved result flow for POST |
| 33 | `NEXT-HANDLER-001` | [app/api/subscribe/route.ts:13](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/api/subscribe/route.ts#L13) | Unresolved result flow for POST |
| 34 | `NEXT-ISR-001` | [app/api/admin/claims/route.ts:76](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/api/admin/claims/route.ts#L76) | Unresolved invocation target |
| 35 | `NEXT-ISR-001` | [app/api/admin/claims/route.ts:163](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/api/admin/claims/route.ts#L163) | Unresolved invocation target |
| 36 | `NEXT-ISR-001` | [app/api/admin/index-repos/route.ts:63](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/api/admin/index-repos/route.ts#L63) | Unresolved invocation target |
| 37 | `NEXT-ISR-001` | [app/api/admin/index-repos/route.ts:109](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/api/admin/index-repos/route.ts#L109) | Unresolved invocation target |
| 38 | `NEXT-ISR-001` | [app/api/admin/newsletter/route.ts:18](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/api/admin/newsletter/route.ts#L18) | Unsupported invocation expression |
| 39 | `NEXT-ISR-001` | [app/api/admin/normalize-licenses/route.ts:22](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/api/admin/normalize-licenses/route.ts#L22) | Unresolved invocation target |
| 40 | `NEXT-ISR-001` | [app/api/clerk/webhook/route.ts:15](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/api/clerk/webhook/route.ts#L15) | Unsupported invocation path |
| 41 | `NEXT-ISR-001` | [app/api/subscribe/route.ts:13](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/api/subscribe/route.ts#L13) | Unresolved invocation target |
| 42 | `NEXT-LAYOUT-001` | [app/layout.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/layout.tsx#L1) | Unsupported view flow |
| 43 | `NEXT-LINK-001` | [components/admin-claims.tsx:461](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/components/admin-claims.tsx#L461) | Cannot verify next/link#default href, as |
| 44 | `NEXT-LINK-001` | [components/admin-tabs.tsx:16](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/components/admin-tabs.tsx#L16) | Cannot verify next/link#default href, as |
| 45 | `NEXT-LINK-001` | [components/site-header.tsx:53](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/components/site-header.tsx#L53) | Cannot verify next/link#default href, as |
| 46 | `NEXT-LINK-001` | [components/site-header.tsx:139](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/components/site-header.tsx#L139) | Cannot verify next/link#default href, as |
| 47 | `NEXT-LINK-001` | [components/submit-form.tsx:89](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/components/submit-form.tsx#L89) | Cannot verify next/link#default href, as |
| 48 | `NEXT-RSC-001` | [app/admin/claims/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/admin/claims/page.tsx#L1) | Unresolved nested view calls |
| 49 | `NEXT-RSC-001` | [app/admin/layout.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/admin/layout.tsx#L1) | Unresolved nested view calls |
| 50 | `NEXT-RSC-001` | [app/admin/stars/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/admin/stars/page.tsx#L1) | Unresolved nested view calls |
| 51 | `NEXT-RSC-001` | [app/categories/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/categories/page.tsx#L1) | Unresolved nested view calls |
| 52 | `NEXT-RSC-001` | [app/codeberg/\[owner\]/\[repo\]/claim/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/codeberg/%5Bowner%5D/%5Brepo%5D/claim/page.tsx#L1) | Unresolved nested view calls |
| 53 | `NEXT-RSC-001` | [app/codeberg/\[owner\]/\[repo\]/edit/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/codeberg/%5Bowner%5D/%5Brepo%5D/edit/page.tsx#L1) | Unresolved nested view calls |
| 54 | `NEXT-RSC-001` | [app/codeberg/\[owner\]/\[repo\]/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/codeberg/%5Bowner%5D/%5Brepo%5D/page.tsx#L1) | Unresolved nested view calls |
| 55 | `NEXT-RSC-001` | [app/hf/\[type\]/\[owner\]/\[repo\]/claim/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/hf/%5Btype%5D/%5Bowner%5D/%5Brepo%5D/claim/page.tsx#L1) | Unresolved nested view calls |
| 56 | `NEXT-RSC-001` | [app/hf/\[type\]/\[owner\]/\[repo\]/edit/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/hf/%5Btype%5D/%5Bowner%5D/%5Brepo%5D/edit/page.tsx#L1) | Unresolved nested view calls |
| 57 | `NEXT-RSC-001` | [app/hf/\[type\]/\[owner\]/\[repo\]/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/hf/%5Btype%5D/%5Bowner%5D/%5Brepo%5D/page.tsx#L1) | Unresolved nested view calls |
| 58 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/layout.tsx#L1) | Unsupported view flow |
| 59 | `NEXT-RSC-001` | [app/my-projects/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/my-projects/page.tsx#L1) | Unresolved nested view calls |
| 60 | `NEXT-RSC-001` | [app/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/page.tsx#L1) | Unresolved nested view calls |
| 61 | `NEXT-RSC-001` | [app/projects/\[owner\]/\[repo\]/claim/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/projects/%5Bowner%5D/%5Brepo%5D/claim/page.tsx#L1) | Unresolved nested view calls |
| 62 | `NEXT-RSC-001` | [app/projects/\[owner\]/\[repo\]/edit/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/projects/%5Bowner%5D/%5Brepo%5D/edit/page.tsx#L1) | Unresolved nested view calls |
| 63 | `NEXT-RSC-001` | [app/projects/\[owner\]/\[repo\]/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/projects/%5Bowner%5D/%5Brepo%5D/page.tsx#L1) | Unresolved nested view calls |
| 64 | `NEXT-RSC-001` | [app/projects/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/projects/page.tsx#L1) | Unsupported view flow |
| 65 | `NEXT-SCRIPT-001` | [app/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/page.tsx#L1) | Unsupported view flow |
| 66 | `NEXT-SCRIPT-001` | [app/projects/page.tsx:1](https://github.com/eigenweltlabs/legaloss/blob/fa0ba4699561b214e39963d0467a56bee51e9364/app/projects/page.tsx#L1) | Unsupported view flow |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.11 | 0 | 204 | 58 | 590 |
| `drizzle-orm` | 0.45.2 | 0 | 250 | 8 | 0 |
| `zod` | 4.4.3 | 0 | 53 | 0 | 0 |
| `react` | 19.2.4 | 0 | 34 | 0 | 0 |
| `@clerk/nextjs` | 7.5.22 | 1 | 24 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **565** | **66** | **590** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CLERK-NEXT-005`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/routeMatcher.ts#L26-L42) | 1 | 0 | 0 | 0 |
| [`CLERK-NEXT-006`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/auth.ts#L74-L81) | 0 | 14 | 0 | 0 |
| [`CLERK-NEXT-008`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/clerkClient.ts#L13-L36) | 0 | 7 | 0 | 0 |
| [`CLERK-NEXT-009`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/currentUser.ts#L33-L46) | 0 | 2 | 0 | 0 |
| [`CLERK-NEXT-010`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/webhooks.ts#L50-L57) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 12 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 11 | 2 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 204 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 17 | 5 | 0 |
| [`DRIZZLE-022`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/query-builders/insert.ts#L348-L366) | 0 | 6 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 18 | 0 | 227 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 29 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 245 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 50 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 8 | 17 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 11 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 8 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 8 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 60 | 5 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 25 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 49 | 17 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 8 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 31 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 2 | 21 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 5 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 11 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 16 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 15 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 7 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 31 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@clerk/types`, `@tiptap/extension-image`, `@tiptap/react`, `@tiptap/starter-kit`, `@types/better-sqlite3`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/sanitize-html`, `better-sqlite3`, `drizzle-kit`, `eslint`, `eslint-config-next`, `posthog-js`, `sanitize-html`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/eigenweltlabs/legaloss.git
cd legaloss
git checkout fa0ba4699561b214e39963d0467a56bee51e9364
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

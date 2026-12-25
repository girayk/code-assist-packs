# FellipeCastro/iron-ai

The scan reported no problems. 256 of the 2,645 checks stayed open.

| | |
|---|---|
| Project | [FellipeCastro/iron-ai](https://github.com/FellipeCastro/iron-ai) |
| Commit | [`822f871`](https://github.com/FellipeCastro/iron-ai/tree/822f8712f75ffca4a33edc13e496fc3cb408d006) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 309 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,645 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 403 | The code follows the rule |
| Open | 256 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,986 | The rule does not concern this place or the installed version |
| **Total** | **2,645** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [FellipeCastro__iron-ai.csv](FellipeCastro__iron-ai.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 168 | Usually a project-wide gap, listed below, keeps these checks open. |
| A configuration value cannot be read | 31 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 23 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 17 | It comes from other components or from a condition. |
| An export or result cannot be read | 7 | Another function builds it. |
| The call cannot be followed | 7 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **256** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/next.config.ts#L1))
- No verified release binding for @clerk/nextjs (missing lock evidence for @clerk/nextjs)
- No verified release binding for next (missing lock evidence for next)
- No verified release binding for react (missing lock evidence for react)
- No verified release binding for react-dom (missing lock evidence for react-dom)

<details>
<summary>All 256 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-005` | [lib/services/workout/log.ts:21](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/services/workout/log.ts#L21) | A condition decides whether drizzle-orm#sql.join runs |
| 2 | `DRIZZLE-005` | [lib/services/workout/log.ts:148](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/services/workout/log.ts#L148) | A condition decides whether drizzle-orm#sql.join runs |
| 3 | `DRIZZLE-005` | [lib/services/workout/logging.ts:70](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/services/workout/logging.ts#L70) | Unresolved argument of drizzle-orm#sql.join |
| 4 | `DRIZZLE-005` | [lib/services/workout/rewrite.ts:76](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/services/workout/rewrite.ts#L76) | A condition decides whether drizzle-orm#sql.join runs |
| 5 | `DRIZZLE-009` | [db/seed/index.ts:20](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/db/seed/index.ts#L20) | Cannot verify drizzle-orm/neon-http#drizzle target, set |
| 6 | `DRIZZLE-009` | [lib/limits/ai-budget.ts:187](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/limits/ai-budget.ts#L187) | Cannot verify drizzle-orm/neon-http#drizzle target, set |
| 7 | `DRIZZLE-018` | [lib/services/messages.ts:13](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/services/messages.ts#L13) | Unresolved argument of drizzle-orm/neon-http#drizzle |
| 8 | `NEXT-ACTION-001` | [app/(app)/actions.ts:82](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/actions.ts#L82) | - |
| 9 | `NEXT-ACTION-001` | [app/(app)/actions.ts:150](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/actions.ts#L150) | - |
| 10 | `NEXT-ACTION-001` | [app/(app)/actions.ts:166](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/actions.ts#L166) | - |
| 11 | `NEXT-ACTION-001` | [app/(app)/actions.ts:180](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/actions.ts#L180) | - |
| 12 | `NEXT-ACTION-001` | [app/(app)/actions.ts:195](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/actions.ts#L195) | - |
| 13 | `NEXT-ACTION-001` | [app/(app)/actions.ts:217](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/actions.ts#L217) | - |
| 14 | `NEXT-ACTION-001` | [app/(app)/actions.ts:238](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/actions.ts#L238) | - |
| 15 | `NEXT-ACTION-001` | [app/(app)/actions.ts:259](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/actions.ts#L259) | - |
| 16 | `NEXT-ACTION-001` | [app/(app)/actions.ts:282](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/actions.ts#L282) | - |
| 17 | `NEXT-ACTION-001` | [app/(app)/actions.ts:298](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/actions.ts#L298) | - |
| 18 | `NEXT-ACTION-001` | [app/(app)/actions.ts:320](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/actions.ts#L320) | - |
| 19 | `NEXT-ACTION-001` | [app/(app)/actions.ts:352](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/actions.ts#L352) | - |
| 20 | `NEXT-ACTION-001` | [app/(app)/actions.ts:369](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/actions.ts#L369) | - |
| 21 | `NEXT-APP-001` | [app/(app)/dashboard/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/dashboard/page.tsx#L1) | - |
| 22 | `NEXT-APP-001` | [app/(app)/exercises/\[id\]/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/exercises/%5Bid%5D/page.tsx#L1) | - |
| 23 | `NEXT-APP-001` | [app/(app)/exercises/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/exercises/page.tsx#L1) | - |
| 24 | `NEXT-APP-001` | [app/(app)/history/\[id\]/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/history/%5Bid%5D/page.tsx#L1) | - |
| 25 | `NEXT-APP-001` | [app/(app)/history/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/history/page.tsx#L1) | - |
| 26 | `NEXT-APP-001` | [app/(app)/routine/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/routine/page.tsx#L1) | - |
| 27 | `NEXT-APP-001` | [app/(app)/settings/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/settings/page.tsx#L1) | - |
| 28 | `NEXT-APP-001` | [app/(auth)/sign-in/\[\[...sign-in\]\]/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28auth%29/sign-in/%5B%5B...sign-in%5D%5D/page.tsx#L1) | - |
| 29 | `NEXT-APP-001` | [app/(auth)/sign-up/\[\[...sign-up\]\]/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28auth%29/sign-up/%5B%5B...sign-up%5D%5D/page.tsx#L1) | - |
| 30 | `NEXT-APP-001` | [app/(legal)/privacidade/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28legal%29/privacidade/page.tsx#L1) | - |
| 31 | `NEXT-APP-001` | [app/(legal)/termos/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28legal%29/termos/page.tsx#L1) | - |
| 32 | `NEXT-APP-001` | [app/api/email/unsubscribe/route.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/email/unsubscribe/route.ts#L1) | - |
| 33 | `NEXT-APP-001` | [app/api/health/route.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/health/route.ts#L1) | - |
| 34 | `NEXT-APP-001` | [app/api/telegram/webhook/route.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/telegram/webhook/route.ts#L1) | - |
| 35 | `NEXT-APP-001` | [app/api/webhooks/clerk/route.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/webhooks/clerk/route.ts#L1) | - |
| 36 | `NEXT-APP-001` | [app/api/webhooks/stripe/route.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/webhooks/stripe/route.ts#L1) | - |
| 37 | `NEXT-APP-001` | [app/assinar/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/assinar/page.tsx#L1) | - |
| 38 | `NEXT-APP-001` | [app/assinar/sucesso/route.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/assinar/sucesso/route.ts#L1) | - |
| 39 | `NEXT-APP-001` | [app/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/page.tsx#L1) | - |
| 40 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 41 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/next.config.ts#L1) | Unresolved configuration field distDir |
| 42 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/next.config.ts#L1) | Unresolved configuration field basePath |
| 43 | `NEXT-EXPORT-001` | [next.config.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/next.config.ts#L1) | Unresolved configuration combination |
| 44 | `NEXT-FETCH-001` | [app/(app)/dashboard/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 45 | `NEXT-FETCH-001` | [app/(app)/exercises/\[id\]/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/exercises/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 46 | `NEXT-FETCH-001` | [app/(app)/exercises/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/exercises/page.tsx#L1) | - |
| 47 | `NEXT-FETCH-001` | [app/(app)/history/\[id\]/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/history/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 48 | `NEXT-FETCH-001` | [app/(app)/history/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/history/page.tsx#L1) | Unsupported view flow |
| 49 | `NEXT-FETCH-001` | [app/(app)/layout.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/layout.tsx#L1) | - |
| 50 | `NEXT-FETCH-001` | [app/(app)/routine/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/routine/page.tsx#L1) | Unresolved nested view calls |
| 51 | `NEXT-FETCH-001` | [app/(app)/settings/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/settings/page.tsx#L1) | Unresolved nested view calls |
| 52 | `NEXT-FETCH-001` | [app/(auth)/layout.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28auth%29/layout.tsx#L1) | Unresolved nested view calls |
| 53 | `NEXT-FETCH-001` | [app/(auth)/sign-in/\[\[...sign-in\]\]/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28auth%29/sign-in/%5B%5B...sign-in%5D%5D/page.tsx#L1) | - |
| 54 | `NEXT-FETCH-001` | [app/(auth)/sign-up/\[\[...sign-up\]\]/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28auth%29/sign-up/%5B%5B...sign-up%5D%5D/page.tsx#L1) | - |
| 55 | `NEXT-FETCH-001` | [app/(legal)/layout.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28legal%29/layout.tsx#L1) | - |
| 56 | `NEXT-FETCH-001` | [app/(legal)/privacidade/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28legal%29/privacidade/page.tsx#L1) | - |
| 57 | `NEXT-FETCH-001` | [app/(legal)/termos/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28legal%29/termos/page.tsx#L1) | - |
| 58 | `NEXT-FETCH-001` | [app/assinar/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/assinar/page.tsx#L1) | - |
| 59 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/layout.tsx#L1) | - |
| 60 | `NEXT-FETCH-001` | [app/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/page.tsx#L1) | Unresolved nested view calls |
| 61 | `NEXT-FILE-002` | [app/global-error.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/global-error.tsx#L1) | - |
| 62 | `NEXT-GROUP-001` | [app/(app)/dashboard/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/dashboard/page.tsx#L1) | - |
| 63 | `NEXT-GROUP-001` | [app/(app)/exercises/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/exercises/page.tsx#L1) | - |
| 64 | `NEXT-GROUP-001` | [app/(app)/history/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/history/page.tsx#L1) | - |
| 65 | `NEXT-GROUP-001` | [app/(app)/routine/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/routine/page.tsx#L1) | - |
| 66 | `NEXT-GROUP-001` | [app/(app)/settings/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/settings/page.tsx#L1) | - |
| 67 | `NEXT-GROUP-001` | [app/(legal)/privacidade/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28legal%29/privacidade/page.tsx#L1) | - |
| 68 | `NEXT-GROUP-001` | [app/(legal)/termos/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28legal%29/termos/page.tsx#L1) | - |
| 69 | `NEXT-GROUP-001` | [app/assinar/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/assinar/page.tsx#L1) | - |
| 70 | `NEXT-GROUP-001` | [app/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/page.tsx#L1) | - |
| 71 | `NEXT-HANDLER-001` | [app/api/email/unsubscribe/route.ts:33](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/email/unsubscribe/route.ts#L33) | Unresolved result flow for GET |
| 72 | `NEXT-HANDLER-001` | [app/api/email/unsubscribe/route.ts:44](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/email/unsubscribe/route.ts#L44) | Unresolved result flow for POST |
| 73 | `NEXT-HANDLER-001` | [app/api/health/route.ts:11](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/health/route.ts#L11) | Unresolved result flow for GET |
| 74 | `NEXT-HANDLER-001` | [app/api/telegram/webhook/route.ts:32](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/telegram/webhook/route.ts#L32) | Unresolved result flow for POST |
| 75 | `NEXT-HANDLER-001` | [app/api/webhooks/clerk/route.ts:10](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/webhooks/clerk/route.ts#L10) | Unresolved result flow for POST |
| 76 | `NEXT-HANDLER-001` | [app/api/webhooks/stripe/route.ts:15](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/webhooks/stripe/route.ts#L15) | Unresolved result flow for POST |
| 77 | `NEXT-HANDLER-001` | [app/assinar/sucesso/route.ts:13](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/assinar/sucesso/route.ts#L13) | Unresolved result flow for GET |
| 78 | `NEXT-IMAGE-001` | [components/brand/logo.tsx:9](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/components/brand/logo.tsx#L9) | Cannot verify next/image#default width, height |
| 79 | `NEXT-IMAGE-001` | [components/brand/logo.tsx:10](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/components/brand/logo.tsx#L10) | Cannot verify next/image#default width, height |
| 80 | `NEXT-INSTRUMENT-001` | [instrumentation.ts:4](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/instrumentation.ts#L4) | Unresolved configuration field output |
| 81 | `NEXT-ISR-001` | [app/api/email/unsubscribe/route.ts:33](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/email/unsubscribe/route.ts#L33) | Unresolved invocation target |
| 82 | `NEXT-ISR-001` | [app/api/email/unsubscribe/route.ts:44](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/email/unsubscribe/route.ts#L44) | Unresolved invocation target |
| 83 | `NEXT-ISR-001` | [app/api/health/route.ts:11](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/health/route.ts#L11) | Unsupported invocation path |
| 84 | `NEXT-ISR-001` | [app/api/telegram/webhook/route.ts:32](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/telegram/webhook/route.ts#L32) | Unresolved invocation target |
| 85 | `NEXT-ISR-001` | [app/api/webhooks/clerk/route.ts:10](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/webhooks/clerk/route.ts#L10) | Unsupported invocation path |
| 86 | `NEXT-ISR-001` | [app/api/webhooks/stripe/route.ts:15](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/webhooks/stripe/route.ts#L15) | Unresolved invocation target |
| 87 | `NEXT-ISR-001` | [app/assinar/sucesso/route.ts:13](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/assinar/sucesso/route.ts#L13) | Unresolved invocation target |
| 88 | `NEXT-LAYOUT-001` | [app/layout.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/layout.tsx#L1) | - |
| 89 | `NEXT-LINK-001` | [app/(app)/dashboard/page.tsx:39](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/dashboard/page.tsx#L39) | Cannot verify next/link#default href, as |
| 90 | `NEXT-LINK-001` | [app/page.tsx:227](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/page.tsx#L227) | Cannot verify next/link#default href, as |
| 91 | `NEXT-LINK-001` | [app/page.tsx:474](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/page.tsx#L474) | Cannot verify next/link#default href, as |
| 92 | `NEXT-LINK-001` | [components/app/app-nav.tsx:25](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/components/app/app-nav.tsx#L25) | Cannot verify next/link#default href, as |
| 93 | `NEXT-LINK-001` | [components/app/app-nav.tsx:62](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/components/app/app-nav.tsx#L62) | Cannot verify next/link#default href, as |
| 94 | `NEXT-LOADING-001` | [app/(app)/dashboard/loading.tsx:3](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/dashboard/loading.tsx#L3) | - |
| 95 | `NEXT-LOADING-001` | [app/(app)/exercises/\[id\]/loading.tsx:3](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/exercises/%5Bid%5D/loading.tsx#L3) | - |
| 96 | `NEXT-LOADING-001` | [app/(app)/exercises/loading.tsx:3](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/exercises/loading.tsx#L3) | - |
| 97 | `NEXT-LOADING-001` | [app/(app)/history/loading.tsx:3](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/history/loading.tsx#L3) | - |
| 98 | `NEXT-LOADING-001` | [app/(app)/routine/loading.tsx:3](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/routine/loading.tsx#L3) | - |
| 99 | `NEXT-LOADING-001` | [app/(app)/settings/loading.tsx:3](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/settings/loading.tsx#L3) | - |
| 100 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/next.config.ts#L1) | Unresolved configuration combination |
| 101 | `NEXT-META-001` | [app/(app)/dashboard/page.tsx:14](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/dashboard/page.tsx#L14) | - |
| 102 | `NEXT-META-001` | [app/(app)/exercises/\[id\]/page.tsx:13](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/exercises/%5Bid%5D/page.tsx#L13) | - |
| 103 | `NEXT-META-001` | [app/(app)/exercises/page.tsx:8](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/exercises/page.tsx#L8) | - |
| 104 | `NEXT-META-001` | [app/(app)/history/\[id\]/page.tsx:15](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/history/%5Bid%5D/page.tsx#L15) | - |
| 105 | `NEXT-META-001` | [app/(app)/history/page.tsx:14](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/history/page.tsx#L14) | - |
| 106 | `NEXT-META-001` | [app/(app)/layout.tsx:8](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/layout.tsx#L8) | - |
| 107 | `NEXT-META-001` | [app/(app)/routine/page.tsx:11](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/routine/page.tsx#L11) | - |
| 108 | `NEXT-META-001` | [app/(app)/settings/page.tsx:9](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/settings/page.tsx#L9) | - |
| 109 | `NEXT-META-001` | [app/(auth)/layout.tsx:10](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28auth%29/layout.tsx#L10) | - |
| 110 | `NEXT-META-001` | [app/(auth)/sign-in/\[\[...sign-in\]\]/page.tsx:6](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28auth%29/sign-in/%5B%5B...sign-in%5D%5D/page.tsx#L6) | - |
| 111 | `NEXT-META-001` | [app/(auth)/sign-up/\[\[...sign-up\]\]/page.tsx:6](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28auth%29/sign-up/%5B%5B...sign-up%5D%5D/page.tsx#L6) | - |
| 112 | `NEXT-META-001` | [app/(legal)/layout.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28legal%29/layout.tsx#L1) | - |
| 113 | `NEXT-META-001` | [app/(legal)/privacidade/page.tsx:6](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28legal%29/privacidade/page.tsx#L6) | - |
| 114 | `NEXT-META-001` | [app/(legal)/termos/page.tsx:7](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28legal%29/termos/page.tsx#L7) | - |
| 115 | `NEXT-META-001` | [app/assinar/page.tsx:13](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/assinar/page.tsx#L13) | - |
| 116 | `NEXT-META-001` | [app/layout.tsx:27](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/layout.tsx#L27) | - |
| 117 | `NEXT-META-001` | [app/page.tsx:24](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/page.tsx#L24) | - |
| 118 | `NEXT-PROXY-001` | [proxy.ts:5](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/proxy.ts#L5) | - |
| 119 | `NEXT-PROXY-002` | [proxy.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/proxy.ts#L1) | - |
| 120 | `NEXT-RSC-001` | [app/(app)/dashboard/loading.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/dashboard/loading.tsx#L1) | - |
| 121 | `NEXT-RSC-001` | [app/(app)/dashboard/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 122 | `NEXT-RSC-001` | [app/(app)/exercises/\[id\]/loading.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/exercises/%5Bid%5D/loading.tsx#L1) | - |
| 123 | `NEXT-RSC-001` | [app/(app)/exercises/\[id\]/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/exercises/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 124 | `NEXT-RSC-001` | [app/(app)/exercises/loading.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/exercises/loading.tsx#L1) | - |
| 125 | `NEXT-RSC-001` | [app/(app)/exercises/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/exercises/page.tsx#L1) | - |
| 126 | `NEXT-RSC-001` | [app/(app)/history/\[id\]/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/history/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 127 | `NEXT-RSC-001` | [app/(app)/history/loading.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/history/loading.tsx#L1) | - |
| 128 | `NEXT-RSC-001` | [app/(app)/history/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/history/page.tsx#L1) | Unsupported view flow |
| 129 | `NEXT-RSC-001` | [app/(app)/layout.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/layout.tsx#L1) | - |
| 130 | `NEXT-RSC-001` | [app/(app)/routine/loading.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/routine/loading.tsx#L1) | - |
| 131 | `NEXT-RSC-001` | [app/(app)/routine/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/routine/page.tsx#L1) | Unresolved nested view calls |
| 132 | `NEXT-RSC-001` | [app/(app)/settings/loading.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/settings/loading.tsx#L1) | - |
| 133 | `NEXT-RSC-001` | [app/(app)/settings/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/settings/page.tsx#L1) | Unresolved nested view calls |
| 134 | `NEXT-RSC-001` | [app/(auth)/layout.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28auth%29/layout.tsx#L1) | Unresolved nested view calls |
| 135 | `NEXT-RSC-001` | [app/(auth)/sign-in/\[\[...sign-in\]\]/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28auth%29/sign-in/%5B%5B...sign-in%5D%5D/page.tsx#L1) | - |
| 136 | `NEXT-RSC-001` | [app/(auth)/sign-up/\[\[...sign-up\]\]/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28auth%29/sign-up/%5B%5B...sign-up%5D%5D/page.tsx#L1) | - |
| 137 | `NEXT-RSC-001` | [app/(legal)/layout.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28legal%29/layout.tsx#L1) | - |
| 138 | `NEXT-RSC-001` | [app/(legal)/privacidade/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28legal%29/privacidade/page.tsx#L1) | - |
| 139 | `NEXT-RSC-001` | [app/(legal)/termos/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28legal%29/termos/page.tsx#L1) | - |
| 140 | `NEXT-RSC-001` | [app/api/email/unsubscribe/route.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/email/unsubscribe/route.ts#L1) | - |
| 141 | `NEXT-RSC-001` | [app/api/health/route.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/health/route.ts#L1) | - |
| 142 | `NEXT-RSC-001` | [app/api/telegram/webhook/route.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/telegram/webhook/route.ts#L1) | - |
| 143 | `NEXT-RSC-001` | [app/api/webhooks/clerk/route.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/webhooks/clerk/route.ts#L1) | - |
| 144 | `NEXT-RSC-001` | [app/api/webhooks/stripe/route.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/webhooks/stripe/route.ts#L1) | - |
| 145 | `NEXT-RSC-001` | [app/assinar/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/assinar/page.tsx#L1) | - |
| 146 | `NEXT-RSC-001` | [app/assinar/sucesso/route.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/assinar/sucesso/route.ts#L1) | - |
| 147 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/layout.tsx#L1) | - |
| 148 | `NEXT-RSC-001` | [app/not-found.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/not-found.tsx#L1) | - |
| 149 | `NEXT-RSC-001` | [app/opengraph-image.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/opengraph-image.tsx#L1) | - |
| 150 | `NEXT-RSC-001` | [app/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/page.tsx#L1) | Unresolved nested view calls |
| 151 | `NEXT-RSC-001` | [app/robots.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/robots.ts#L1) | - |
| 152 | `NEXT-RSC-001` | [app/sitemap.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/sitemap.ts#L1) | - |
| 153 | `NEXT-RSC-001` | [components/app/icons.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/components/app/icons.tsx#L1) | - |
| 154 | `NEXT-RSC-001` | [components/app/page-skeleton.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/components/app/page-skeleton.tsx#L1) | - |
| 155 | `NEXT-RSC-001` | [components/app/ui.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/components/app/ui.tsx#L1) | - |
| 156 | `NEXT-RSC-001` | [components/brand/chip.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/components/brand/chip.tsx#L1) | - |
| 157 | `NEXT-RSC-001` | [components/brand/header-auth.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/components/brand/header-auth.tsx#L1) | - |
| 158 | `NEXT-RSC-001` | [components/brand/logo.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/components/brand/logo.tsx#L1) | - |
| 159 | `NEXT-RSC-001` | [components/landing/cta-badges.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/components/landing/cta-badges.tsx#L1) | - |
| 160 | `NEXT-RSC-001` | [components/landing/icons.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/components/landing/icons.tsx#L1) | - |
| 161 | `NEXT-RSC-001` | [components/landing/pricing.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/components/landing/pricing.tsx#L1) | - |
| 162 | `NEXT-RSC-001` | [components/legal/legal-page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/components/legal/legal-page.tsx#L1) | - |
| 163 | `NEXT-RSC-001` | [components/ui/badge.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/components/ui/badge.tsx#L1) | - |
| 164 | `NEXT-RSC-001` | [components/ui/button.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/components/ui/button.tsx#L1) | - |
| 165 | `NEXT-RSC-001` | [components/ui/skeleton.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/components/ui/skeleton.tsx#L1) | - |
| 166 | `NEXT-RSC-001` | [db/client.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/db/client.ts#L1) | - |
| 167 | `NEXT-RSC-001` | [db/index.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/db/index.ts#L1) | - |
| 168 | `NEXT-RSC-001` | [db/neon-local.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/db/neon-local.ts#L1) | - |
| 169 | `NEXT-RSC-001` | [db/schema.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/db/schema.ts#L1) | - |
| 170 | `NEXT-RSC-001` | [instrumentation.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/instrumentation.ts#L1) | - |
| 171 | `NEXT-RSC-001` | [lib/ai/pricing.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/ai/pricing.ts#L1) | - |
| 172 | `NEXT-RSC-001` | [lib/clerk-appearance.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/clerk-appearance.ts#L1) | - |
| 173 | `NEXT-RSC-001` | [lib/data/index.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/data/index.ts#L1) | - |
| 174 | `NEXT-RSC-001` | [lib/data/load.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/data/load.ts#L1) | - |
| 175 | `NEXT-RSC-001` | [lib/db-errors.ts:2](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/db-errors.ts#L2) | - |
| 176 | `NEXT-RSC-001` | [lib/email/unsubscribe.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/email/unsubscribe.ts#L1) | - |
| 177 | `NEXT-RSC-001` | [lib/engine/progression.ts:4](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/engine/progression.ts#L4) | - |
| 178 | `NEXT-RSC-001` | [lib/engine/records.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/engine/records.ts#L1) | - |
| 179 | `NEXT-RSC-001` | [lib/engine/reminders.ts:4](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/engine/reminders.ts#L4) | - |
| 180 | `NEXT-RSC-001` | [lib/engine/reports.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/engine/reports.ts#L1) | - |
| 181 | `NEXT-RSC-001` | [lib/engine/rewrite.ts:4](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/engine/rewrite.ts#L4) | - |
| 182 | `NEXT-RSC-001` | [lib/engine/session.ts:4](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/engine/session.ts#L4) | - |
| 183 | `NEXT-RSC-001` | [lib/engine/stagnation.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/engine/stagnation.ts#L1) | - |
| 184 | `NEXT-RSC-001` | [lib/env.ts:3](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/env.ts#L3) | - |
| 185 | `NEXT-RSC-001` | [lib/format.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/format.ts#L1) | - |
| 186 | `NEXT-RSC-001` | [lib/limits/ai-budget.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/limits/ai-budget.ts#L1) | - |
| 187 | `NEXT-RSC-001` | [lib/limits/attempts.ts:2](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/limits/attempts.ts#L2) | - |
| 188 | `NEXT-RSC-001` | [lib/limits/index.ts:2](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/limits/index.ts#L2) | - |
| 189 | `NEXT-RSC-001` | [lib/limits/messages.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/limits/messages.ts#L1) | - |
| 190 | `NEXT-RSC-001` | [lib/pricing.ts:2](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/pricing.ts#L2) | - |
| 191 | `NEXT-RSC-001` | [lib/routes.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/routes.ts#L1) | - |
| 192 | `NEXT-RSC-001` | [lib/routine-rules.ts:4](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/routine-rules.ts#L4) | - |
| 193 | `NEXT-RSC-001` | [lib/sentry.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/sentry.ts#L1) | - |
| 194 | `NEXT-RSC-001` | [lib/services/access.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/services/access.ts#L1) | - |
| 195 | `NEXT-RSC-001` | [lib/services/billing.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/services/billing.ts#L1) | - |
| 196 | `NEXT-RSC-001` | [lib/services/checkout-slot.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/services/checkout-slot.ts#L1) | - |
| 197 | `NEXT-RSC-001` | [lib/services/health.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/services/health.ts#L1) | - |
| 198 | `NEXT-RSC-001` | [lib/services/routine.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/services/routine.ts#L1) | - |
| 199 | `NEXT-RSC-001` | [lib/services/stripe-event-queue.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/services/stripe-event-queue.ts#L1) | - |
| 200 | `NEXT-RSC-001` | [lib/services/trial.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/services/trial.ts#L1) | - |
| 201 | `NEXT-RSC-001` | [lib/services/users.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/services/users.ts#L1) | - |
| 202 | `NEXT-RSC-001` | [lib/services/workout/corrections.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/services/workout/corrections.ts#L1) | - |
| 203 | `NEXT-RSC-001` | [lib/services/workout/index.ts:5](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/services/workout/index.ts#L5) | - |
| 204 | `NEXT-RSC-001` | [lib/services/workout/log.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/services/workout/log.ts#L1) | - |
| 205 | `NEXT-RSC-001` | [lib/services/workout/logging.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/services/workout/logging.ts#L1) | - |
| 206 | `NEXT-RSC-001` | [lib/services/workout/rewrite.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/services/workout/rewrite.ts#L1) | - |
| 207 | `NEXT-RSC-001` | [lib/services/workout/sessions.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/services/workout/sessions.ts#L1) | - |
| 208 | `NEXT-RSC-001` | [lib/services/workout/site-edits.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/services/workout/site-edits.ts#L1) | - |
| 209 | `NEXT-RSC-001` | [lib/stripe-client.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/stripe-client.ts#L1) | - |
| 210 | `NEXT-RSC-001` | [lib/stripe-customer.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/stripe-customer.ts#L1) | - |
| 211 | `NEXT-RSC-001` | [lib/stripe.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/stripe.ts#L1) | - |
| 212 | `NEXT-RSC-001` | [lib/subscription-sync.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/subscription-sync.ts#L1) | - |
| 213 | `NEXT-RSC-001` | [lib/telegram/client.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/telegram/client.ts#L1) | - |
| 214 | `NEXT-RSC-001` | [lib/telegram/render.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/telegram/render.ts#L1) | - |
| 215 | `NEXT-RSC-001` | [lib/theme.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/theme.ts#L1) | - |
| 216 | `NEXT-RSC-001` | [lib/trace.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/trace.ts#L1) | - |
| 217 | `NEXT-RSC-001` | [lib/utils.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/utils.ts#L1) | - |
| 218 | `NEXT-RSC-001` | [proxy.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/proxy.ts#L1) | - |
| 219 | `NEXT-RUNTIME-002` | [app/(app)/dashboard/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/dashboard/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 220 | `NEXT-RUNTIME-002` | [app/(app)/exercises/\[id\]/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/exercises/%5Bid%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 221 | `NEXT-RUNTIME-002` | [app/(app)/exercises/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/exercises/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 222 | `NEXT-RUNTIME-002` | [app/(app)/history/\[id\]/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/history/%5Bid%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 223 | `NEXT-RUNTIME-002` | [app/(app)/history/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/history/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 224 | `NEXT-RUNTIME-002` | [app/(app)/layout.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 225 | `NEXT-RUNTIME-002` | [app/(app)/routine/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/routine/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 226 | `NEXT-RUNTIME-002` | [app/(app)/settings/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/settings/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 227 | `NEXT-RUNTIME-002` | [app/(auth)/layout.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28auth%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 228 | `NEXT-RUNTIME-002` | [app/(auth)/sign-in/\[\[...sign-in\]\]/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28auth%29/sign-in/%5B%5B...sign-in%5D%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 229 | `NEXT-RUNTIME-002` | [app/(auth)/sign-up/\[\[...sign-up\]\]/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28auth%29/sign-up/%5B%5B...sign-up%5D%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 230 | `NEXT-RUNTIME-002` | [app/(legal)/layout.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28legal%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 231 | `NEXT-RUNTIME-002` | [app/(legal)/privacidade/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28legal%29/privacidade/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 232 | `NEXT-RUNTIME-002` | [app/(legal)/termos/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28legal%29/termos/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 233 | `NEXT-RUNTIME-002` | [app/api/email/unsubscribe/route.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/email/unsubscribe/route.ts#L1) | Unresolved configuration field cacheComponents |
| 234 | `NEXT-RUNTIME-002` | [app/api/health/route.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/health/route.ts#L1) | Unresolved configuration field cacheComponents |
| 235 | `NEXT-RUNTIME-002` | [app/api/telegram/webhook/route.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/telegram/webhook/route.ts#L1) | Unresolved configuration field cacheComponents |
| 236 | `NEXT-RUNTIME-002` | [app/api/webhooks/clerk/route.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/webhooks/clerk/route.ts#L1) | Unresolved configuration field cacheComponents |
| 237 | `NEXT-RUNTIME-002` | [app/api/webhooks/stripe/route.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/api/webhooks/stripe/route.ts#L1) | Unresolved configuration field cacheComponents |
| 238 | `NEXT-RUNTIME-002` | [app/assinar/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/assinar/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 239 | `NEXT-RUNTIME-002` | [app/assinar/sucesso/route.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/assinar/sucesso/route.ts#L1) | Unresolved configuration field cacheComponents |
| 240 | `NEXT-RUNTIME-002` | [app/layout.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 241 | `NEXT-RUNTIME-002` | [app/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 242 | `NEXT-SCRIPT-001` | [app/(app)/history/page.tsx:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/app/%28app%29/history/page.tsx#L1) | Unsupported view flow |
| 243 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/next.config.ts#L1) | Unresolved configuration field target |
| 244 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 245 | `OPENAI-002` | [lib/ai/parse-message.ts:19](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/ai/parse-message.ts#L19) | Unresolved argument of openai#default |
| 246 | `OPENAI-002` | [lib/ai/transcribe.ts:18](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/ai/transcribe.ts#L18) | Unresolved argument of openai#default |
| 247 | `OPENAI-003` | [lib/ai/parse-message.ts:19](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/ai/parse-message.ts#L19) | Cannot verify openai#default httpAgent |
| 248 | `OPENAI-003` | [lib/ai/transcribe.ts:18](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/ai/transcribe.ts#L18) | Cannot verify openai#default httpAgent |
| 249 | `SENTRY-NODE-007` | [trigger/init.ts:9](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/trigger/init.ts#L9) | Cannot verify @sentry/node#init sendDefaultPii, skipOpenTelemetrySetup, enableLogs, enableMetrics |
| 250 | `STRIPE-002` | [e2e/accounts.ts:10](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/e2e/accounts.ts#L10) | Unresolved argument of stripe#default |
| 251 | `STRIPE-002` | [lib/stripe-client.ts:9](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/stripe-client.ts#L9) | Unresolved argument of stripe#default |
| 252 | `STRIPE-002` | [tests/stripe-prices.test.ts:38](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/tests/stripe-prices.test.ts#L38) | Unresolved argument of stripe#default |
| 253 | `STRIPE-003` | [lib/stripe-client.ts:9](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/stripe-client.ts#L9) | Unresolved argument of stripe#default |
| 254 | `STRIPE-008` | [lib/stripe-client.ts:9](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/stripe-client.ts#L9) | Unresolved argument of stripe#default |
| 255 | `STRIPE-009` | [lib/stripe-client.ts:9](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/stripe-client.ts#L9) | Cannot verify stripe#default authenticator, apiVersion, typescript, maxNetworkRetries, httpAgent, httpClient, timeout, host, port, protocol, telemetry, emitEven |
| 256 | `STRIPE-010` | [lib/stripe-client.ts:9](https://github.com/FellipeCastro/iron-ai/blob/822f8712f75ffca4a33edc13e496fc3cb408d006/lib/stripe-client.ts#L9) | Cannot verify stripe#default appInfo |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.6 | 0 | 37 | 237 | 1,980 |
| `zod` | 4.6.7 | 0 | 140 | 0 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 88 | 7 | 0 |
| `vitest` | 5.0.5 | 0 | 77 | 0 | 0 |
| `react` | 19.3.0 | 0 | 33 | 0 | 0 |
| `stripe` | 23.0.1 | 0 | 8 | 7 | 6 |
| `@clerk/nextjs` | 7.9.20 | 0 | 15 | 0 | 0 |
| `openai` | 7.43.0 | 0 | 1 | 4 | 0 |
| `@sentry/node` | 11.13.0 | 0 | 3 | 1 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **403** | **256** | **1,986** |

<details>
<summary>Results by rule (79 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CLERK-NEXT-001`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`CLERK-NEXT-006`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/auth.ts#L74-L81) | 0 | 3 | 0 | 0 |
| [`CLERK-NEXT-007`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/auth.ts#L164-L182) | 0 | 8 | 0 | 0 |
| [`CLERK-NEXT-008`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/clerkClient.ts#L13-L36) | 0 | 2 | 0 | 0 |
| [`CLERK-NEXT-010`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/webhooks.ts#L50-L57) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 26 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 9 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 4 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 6 | 0 | 0 |
| [`DRIZZLE-009`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 1 | 2 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 37 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 5 | 1 | 0 |
| [`DRIZZLE-020`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 13 | 951 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 19 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 964 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 34 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 17 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 0 | 1 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 9 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 7 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 2 | 7 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 7 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 36 | 5 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 6 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 17 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 0 | 1 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 99 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 7 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 23 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 15 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 2 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 2 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 9 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 14 | 0 | 0 |
| [`SENTRY-NODE-001`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/node/package.json#L9-L11) | 0 | 1 | 0 | 0 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 0 | 1 | 0 |
| [`SENTRY-NODE-008`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/core/src/exports.ts#L190-L221) | 0 | 2 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 1 | 3 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 3 | 1 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 1 | 3 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 3 | 1 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 1 | 3 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 2 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 34 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 4 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 33 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 3 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 3 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 41 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 6 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 14 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 70 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@clerk/nextjs`, `next`, `react`, `react-dom`, so their rules did not run.
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@clerk/backend`, `@clerk/localizations`, `@clerk/testing`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@neondatabase/serverless`, `@next/env`, `@playwright/test`, `@sentry/core`, `@sentry/nextjs`, `@tailwindcss/turbopack`, `@trigger.dev/build`, `@trigger.dev/sdk`, `@types/node`, `@types/react`, `@types/react-dom`, `@vercel/analytics`, `class-variance-authority`, `clsx`, `cross-env`, `drizzle-kit`, `eslint`, `eslint-config-next`, `lucide-react`, `radix-ui`, `server-only`, `sonner`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/FellipeCastro/iron-ai.git
cd iron-ai
git checkout 822f8712f75ffca4a33edc13e496fc3cb408d006
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

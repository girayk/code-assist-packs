# pandarudra/true-mail

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [pandarudra/true-mail](https://github.com/pandarudra/true-mail) |
| Commit | [`851ca6f`](https://github.com/pandarudra/true-mail/tree/851ca6fdb9eb0d83a634ca5a343845621ed15732) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 266 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,933 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 361 | The code follows the rule |
| Open | 197 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,374 | The rule does not concern this place or the installed version |
| **Total** | **1,933** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [pandarudra__true-mail.csv](pandarudra__true-mail.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `PRISMA-011`, 1 place

| | |
|---|---|
| Rule | `PRISMA-011` ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266)) |
| Severity | Warning, because this version of the library was not reviewed for the rule |
| Library | `@prisma/client` 7.10.0 |
| Review | Confirmed by reading the code |

**Problem.** new PrismaClient() requires exactly one of adapter or accelerateUrl; providing neither or both throws.

**Fix.** Pass a driver adapter, for example new PrismaClient({ adapter }), or an Accelerate URL, new PrismaClient({ accelerateUrl }).

<details>
<summary>The place</summary>

- [web/scripts/seed-demo.ts:12](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/scripts/seed-demo.ts#L12)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 77 | Another function builds it. |
| The call cannot be followed | 73 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 25 | It comes from other components or from a condition. |
| A module or registration cannot be read | 16 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **197** | |

<details>
<summary>All 197 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [web/lib/auth.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/lib/auth.ts#L5) | Cannot verify better-auth#betterAuth secret |
| 2 | `EXPRESS-007` | [mcp/src/index.ts:20](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/mcp/src/index.ts#L20) | A condition decides whether express#default runs |
| 3 | `EXPRESS-007` | [mcp/src/index.ts:25](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/mcp/src/index.ts#L25) | A condition decides whether express#default runs |
| 4 | `NEXT-FETCH-001` | [web/app/(app)/ai/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/ai/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [web/app/(app)/cal/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/cal/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [web/app/(app)/compose/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/compose/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [web/app/(app)/inbox/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/inbox/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [web/app/(app)/layout.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/layout.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [web/app/(app)/onboarding/domain/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/onboarding/domain/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [web/app/(app)/onboarding/mailbox/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/onboarding/mailbox/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [web/app/(app)/overview/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/overview/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [web/app/(app)/promises/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/promises/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [web/app/(app)/settings/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/settings/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [web/app/(app)/tasks/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/tasks/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [web/app/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-HANDLER-001` | [web/app/api/agent/route.ts:21](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/agent/route.ts#L21) | Unresolved result flow for POST |
| 17 | `NEXT-HANDLER-001` | [web/app/api/ai/ask/route.ts:6](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/ai/ask/route.ts#L6) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [web/app/api/ai/chat/route.ts:20](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/ai/chat/route.ts#L20) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [web/app/api/ai/extract-actions/route.ts:9](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/ai/extract-actions/route.ts#L9) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [web/app/api/ai/extract-event/route.ts:10](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/ai/extract-event/route.ts#L10) | Unresolved result flow for POST |
| 21 | `NEXT-HANDLER-001` | [web/app/api/ai/extract-promise/route.ts:7](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/ai/extract-promise/route.ts#L7) | Unresolved result flow for POST |
| 22 | `NEXT-HANDLER-001` | [web/app/api/ai/match-fulfillment/route.ts:7](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/ai/match-fulfillment/route.ts#L7) | Unresolved result flow for POST |
| 23 | `NEXT-HANDLER-001` | [web/app/api/ai/parse-task/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/ai/parse-task/route.ts#L5) | Unresolved result flow for POST |
| 24 | `NEXT-HANDLER-001` | [web/app/api/ai/reply/route.ts:22](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/ai/reply/route.ts#L22) | Unresolved result flow for POST |
| 25 | `NEXT-HANDLER-001` | [web/app/api/ai/summarize/route.ts:6](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/ai/summarize/route.ts#L6) | Unresolved result flow for POST |
| 26 | `NEXT-HANDLER-001` | [web/app/api/auth/\[...all\]/route.ts:4](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry GET |
| 27 | `NEXT-HANDLER-001` | [web/app/api/auth/\[...all\]/route.ts:4](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry POST |
| 28 | `NEXT-HANDLER-001` | [web/app/api/cron/reminders/route.ts:9](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/cron/reminders/route.ts#L9) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [web/app/api/dev/seed/route.ts:15](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/dev/seed/route.ts#L15) | Unresolved result flow for POST |
| 30 | `NEXT-HANDLER-001` | [web/app/api/domains/\[id\]/verify/route.ts:8](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/domains/%5Bid%5D/verify/route.ts#L8) | Unresolved result flow for POST |
| 31 | `NEXT-HANDLER-001` | [web/app/api/domains/route.ts:7](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/domains/route.ts#L7) | Unresolved result flow for GET |
| 32 | `NEXT-HANDLER-001` | [web/app/api/domains/route.ts:16](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/domains/route.ts#L16) | Unresolved result flow for POST |
| 33 | `NEXT-HANDLER-001` | [web/app/api/drafts/route.ts:8](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/drafts/route.ts#L8) | Unresolved result flow for POST |
| 34 | `NEXT-HANDLER-001` | [web/app/api/emails/\[id\]/attachments/\[attachmentId\]/download/route.ts:7](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/emails/%5Bid%5D/attachments/%5BattachmentId%5D/download/route.ts#L7) | Unresolved result flow for GET |
| 35 | `NEXT-HANDLER-001` | [web/app/api/emails/\[id\]/labels/route.ts:7](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/emails/%5Bid%5D/labels/route.ts#L7) | Unresolved result flow for PUT |
| 36 | `NEXT-HANDLER-001` | [web/app/api/emails/\[id\]/route.ts:7](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/emails/%5Bid%5D/route.ts#L7) | Unresolved result flow for GET |
| 37 | `NEXT-HANDLER-001` | [web/app/api/emails/\[id\]/route.ts:23](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/emails/%5Bid%5D/route.ts#L23) | Unresolved result flow for PATCH |
| 38 | `NEXT-HANDLER-001` | [web/app/api/emails/\[id\]/route.ts:95](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/emails/%5Bid%5D/route.ts#L95) | Unresolved result flow for DELETE |
| 39 | `NEXT-HANDLER-001` | [web/app/api/emails/route.ts:12](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/emails/route.ts#L12) | Unresolved result flow for GET |
| 40 | `NEXT-HANDLER-001` | [web/app/api/emails/route.ts:51](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/emails/route.ts#L51) | Unresolved result flow for PATCH |
| 41 | `NEXT-HANDLER-001` | [web/app/api/emails/route.ts:81](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/emails/route.ts#L81) | Unresolved result flow for DELETE |
| 42 | `NEXT-HANDLER-001` | [web/app/api/emails/route.ts:100](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/emails/route.ts#L100) | Unresolved result flow for POST |
| 43 | `NEXT-HANDLER-001` | [web/app/api/emails/search/route.ts:6](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/emails/search/route.ts#L6) | Unresolved result flow for GET |
| 44 | `NEXT-HANDLER-001` | [web/app/api/gmail/callback/route.ts:11](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/gmail/callback/route.ts#L11) | Unresolved result flow for GET |
| 45 | `NEXT-HANDLER-001` | [web/app/api/gmail/connect/route.ts:7](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/gmail/connect/route.ts#L7) | Unresolved result flow for GET |
| 46 | `NEXT-HANDLER-001` | [web/app/api/gmail/disconnect/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/gmail/disconnect/route.ts#L5) | Unresolved result flow for POST |
| 47 | `NEXT-HANDLER-001` | [web/app/api/gmail/status/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/gmail/status/route.ts#L5) | Unresolved result flow for GET |
| 48 | `NEXT-HANDLER-001` | [web/app/api/gmail/sync/route.ts:13](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/gmail/sync/route.ts#L13) | Unresolved result flow for POST |
| 49 | `NEXT-HANDLER-001` | [web/app/api/holiday-location/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/holiday-location/route.ts#L5) | Unresolved result flow for GET |
| 50 | `NEXT-HANDLER-001` | [web/app/api/holiday-location/route.ts:18](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/holiday-location/route.ts#L18) | Unresolved result flow for PATCH |
| 51 | `NEXT-HANDLER-001` | [web/app/api/holidays/countries/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/holidays/countries/route.ts#L5) | Unresolved result flow for GET |
| 52 | `NEXT-HANDLER-001` | [web/app/api/holidays/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/holidays/route.ts#L5) | Unresolved result flow for GET |
| 53 | `NEXT-HANDLER-001` | [web/app/api/labels/\[id\]/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/labels/%5Bid%5D/route.ts#L5) | Unresolved result flow for PATCH |
| 54 | `NEXT-HANDLER-001` | [web/app/api/labels/\[id\]/route.ts:28](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/labels/%5Bid%5D/route.ts#L28) | Unresolved result flow for DELETE |
| 55 | `NEXT-HANDLER-001` | [web/app/api/labels/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/labels/route.ts#L5) | Unresolved result flow for GET |
| 56 | `NEXT-HANDLER-001` | [web/app/api/labels/route.ts:14](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/labels/route.ts#L14) | Unresolved result flow for POST |
| 57 | `NEXT-HANDLER-001` | [web/app/api/mailboxes/\[id\]/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/mailboxes/%5Bid%5D/route.ts#L5) | Unresolved result flow for PATCH |
| 58 | `NEXT-HANDLER-001` | [web/app/api/mailboxes/\[id\]/route.ts:31](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/mailboxes/%5Bid%5D/route.ts#L31) | Unresolved result flow for DELETE |
| 59 | `NEXT-HANDLER-001` | [web/app/api/mailboxes/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/mailboxes/route.ts#L5) | Unresolved result flow for GET |
| 60 | `NEXT-HANDLER-001` | [web/app/api/mailboxes/route.ts:14](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/mailboxes/route.ts#L14) | Unresolved result flow for POST |
| 61 | `NEXT-HANDLER-001` | [web/app/api/oauth/resend/callback/route.ts:16](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/oauth/resend/callback/route.ts#L16) | Unresolved result flow for GET |
| 62 | `NEXT-HANDLER-001` | [web/app/api/oauth/resend/start/route.ts:7](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/oauth/resend/start/route.ts#L7) | Unresolved result flow for GET |
| 63 | `NEXT-HANDLER-001` | [web/app/api/productivity-snapshot/route.ts:11](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/productivity-snapshot/route.ts#L11) | Unresolved result flow for GET |
| 64 | `NEXT-HANDLER-001` | [web/app/api/promises/\[id\]/create-task/route.ts:10](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/promises/%5Bid%5D/create-task/route.ts#L10) | Unresolved result flow for POST |
| 65 | `NEXT-HANDLER-001` | [web/app/api/promises/\[id\]/fulfill/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/promises/%5Bid%5D/fulfill/route.ts#L5) | Unresolved result flow for POST |
| 66 | `NEXT-HANDLER-001` | [web/app/api/promises/\[id\]/route.ts:6](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/promises/%5Bid%5D/route.ts#L6) | Unresolved result flow for GET |
| 67 | `NEXT-HANDLER-001` | [web/app/api/promises/\[id\]/route.ts:19](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/promises/%5Bid%5D/route.ts#L19) | Unresolved result flow for PATCH |
| 68 | `NEXT-HANDLER-001` | [web/app/api/promises/\[id\]/route.ts:40](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/promises/%5Bid%5D/route.ts#L40) | Unresolved result flow for DELETE |
| 69 | `NEXT-HANDLER-001` | [web/app/api/promises/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/promises/route.ts#L5) | Unresolved result flow for GET |
| 70 | `NEXT-HANDLER-001` | [web/app/api/promises/route.ts:16](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/promises/route.ts#L16) | Unresolved result flow for POST |
| 71 | `NEXT-HANDLER-001` | [web/app/api/resend-connection/route.ts:8](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/resend-connection/route.ts#L8) | Unresolved result flow for GET |
| 72 | `NEXT-HANDLER-001` | [web/app/api/settings/timezone/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/settings/timezone/route.ts#L5) | Unresolved result flow for GET |
| 73 | `NEXT-HANDLER-001` | [web/app/api/settings/timezone/route.ts:14](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/settings/timezone/route.ts#L14) | Unresolved result flow for PATCH |
| 74 | `NEXT-HANDLER-001` | [web/app/api/sign-cloudinary-params/route.ts:11](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/sign-cloudinary-params/route.ts#L11) | Unresolved result flow for POST |
| 75 | `NEXT-HANDLER-001` | [web/app/api/task-lists/\[id\]/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/task-lists/%5Bid%5D/route.ts#L5) | Unresolved result flow for PATCH |
| 76 | `NEXT-HANDLER-001` | [web/app/api/task-lists/\[id\]/route.ts:26](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/task-lists/%5Bid%5D/route.ts#L26) | Unresolved result flow for DELETE |
| 77 | `NEXT-HANDLER-001` | [web/app/api/task-lists/route.ts:6](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/task-lists/route.ts#L6) | Unresolved result flow for GET |
| 78 | `NEXT-HANDLER-001` | [web/app/api/task-lists/route.ts:15](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/task-lists/route.ts#L15) | Unresolved result flow for POST |
| 79 | `NEXT-HANDLER-001` | [web/app/api/tasks/\[id\]/route.ts:9](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/tasks/%5Bid%5D/route.ts#L9) | Unresolved result flow for PATCH |
| 80 | `NEXT-HANDLER-001` | [web/app/api/tasks/\[id\]/route.ts:104](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/tasks/%5Bid%5D/route.ts#L104) | Unresolved result flow for DELETE |
| 81 | `NEXT-HANDLER-001` | [web/app/api/tasks/\[id\]/subtasks/\[subtaskId\]/route.ts:10](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/tasks/%5Bid%5D/subtasks/%5BsubtaskId%5D/route.ts#L10) | Unresolved result flow for PATCH |
| 82 | `NEXT-HANDLER-001` | [web/app/api/tasks/\[id\]/subtasks/\[subtaskId\]/route.ts:32](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/tasks/%5Bid%5D/subtasks/%5BsubtaskId%5D/route.ts#L32) | Unresolved result flow for DELETE |
| 83 | `NEXT-HANDLER-001` | [web/app/api/tasks/\[id\]/subtasks/route.ts:6](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/tasks/%5Bid%5D/subtasks/route.ts#L6) | Unresolved result flow for POST |
| 84 | `NEXT-HANDLER-001` | [web/app/api/tasks/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/tasks/route.ts#L5) | Unresolved result flow for GET |
| 85 | `NEXT-HANDLER-001` | [web/app/api/tasks/route.ts:14](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/tasks/route.ts#L14) | Unresolved result flow for POST |
| 86 | `NEXT-HANDLER-001` | [web/app/api/telegram/disconnect/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/telegram/disconnect/route.ts#L5) | Unresolved result flow for POST |
| 87 | `NEXT-HANDLER-001` | [web/app/api/telegram/link-token/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/telegram/link-token/route.ts#L5) | Unresolved result flow for POST |
| 88 | `NEXT-HANDLER-001` | [web/app/api/telegram/status/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/telegram/status/route.ts#L5) | Unresolved result flow for GET |
| 89 | `NEXT-HANDLER-001` | [web/app/api/telegram/webhook/route.ts:11](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/telegram/webhook/route.ts#L11) | Unresolved result flow for POST |
| 90 | `NEXT-HANDLER-001` | [web/app/api/webhooks/resend/\[connectionId\]/route.ts:7](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/webhooks/resend/%5BconnectionId%5D/route.ts#L7) | Unresolved result flow for POST |
| 91 | `NEXT-ISR-001` | [web/app/api/agent/route.ts:21](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/agent/route.ts#L21) | Unresolved invocation target |
| 92 | `NEXT-ISR-001` | [web/app/api/ai/ask/route.ts:6](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/ai/ask/route.ts#L6) | Unresolved invocation target |
| 93 | `NEXT-ISR-001` | [web/app/api/ai/chat/route.ts:20](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/ai/chat/route.ts#L20) | Unresolved invocation target |
| 94 | `NEXT-ISR-001` | [web/app/api/ai/extract-actions/route.ts:9](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/ai/extract-actions/route.ts#L9) | Unresolved invocation target |
| 95 | `NEXT-ISR-001` | [web/app/api/ai/extract-event/route.ts:10](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/ai/extract-event/route.ts#L10) | Unresolved invocation target |
| 96 | `NEXT-ISR-001` | [web/app/api/ai/extract-promise/route.ts:7](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/ai/extract-promise/route.ts#L7) | Unresolved invocation target |
| 97 | `NEXT-ISR-001` | [web/app/api/ai/match-fulfillment/route.ts:7](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/ai/match-fulfillment/route.ts#L7) | Unresolved invocation target |
| 98 | `NEXT-ISR-001` | [web/app/api/ai/parse-task/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/ai/parse-task/route.ts#L5) | Unresolved invocation target |
| 99 | `NEXT-ISR-001` | [web/app/api/ai/reply/route.ts:22](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/ai/reply/route.ts#L22) | Unresolved invocation target |
| 100 | `NEXT-ISR-001` | [web/app/api/ai/summarize/route.ts:6](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/ai/summarize/route.ts#L6) | Unresolved invocation target |
| 101 | `NEXT-ISR-001` | [web/app/api/auth/\[...all\]/route.ts:4](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry GET |
| 102 | `NEXT-ISR-001` | [web/app/api/auth/\[...all\]/route.ts:4](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry POST |
| 103 | `NEXT-ISR-001` | [web/app/api/cron/reminders/route.ts:9](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/cron/reminders/route.ts#L9) | Unresolved invocation target |
| 104 | `NEXT-ISR-001` | [web/app/api/dev/seed/route.ts:15](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/dev/seed/route.ts#L15) | Unresolved invocation target |
| 105 | `NEXT-ISR-001` | [web/app/api/domains/\[id\]/verify/route.ts:8](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/domains/%5Bid%5D/verify/route.ts#L8) | Unresolved invocation target |
| 106 | `NEXT-ISR-001` | [web/app/api/domains/route.ts:7](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/domains/route.ts#L7) | Unresolved invocation target |
| 107 | `NEXT-ISR-001` | [web/app/api/domains/route.ts:16](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/domains/route.ts#L16) | Unresolved invocation target |
| 108 | `NEXT-ISR-001` | [web/app/api/drafts/route.ts:8](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/drafts/route.ts#L8) | Unresolved invocation target |
| 109 | `NEXT-ISR-001` | [web/app/api/emails/\[id\]/attachments/\[attachmentId\]/download/route.ts:7](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/emails/%5Bid%5D/attachments/%5BattachmentId%5D/download/route.ts#L7) | Unresolved invocation target |
| 110 | `NEXT-ISR-001` | [web/app/api/emails/\[id\]/labels/route.ts:7](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/emails/%5Bid%5D/labels/route.ts#L7) | Unresolved invocation target |
| 111 | `NEXT-ISR-001` | [web/app/api/emails/\[id\]/route.ts:7](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/emails/%5Bid%5D/route.ts#L7) | Unresolved invocation target |
| 112 | `NEXT-ISR-001` | [web/app/api/emails/\[id\]/route.ts:23](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/emails/%5Bid%5D/route.ts#L23) | Unresolved invocation target |
| 113 | `NEXT-ISR-001` | [web/app/api/emails/\[id\]/route.ts:95](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/emails/%5Bid%5D/route.ts#L95) | Unresolved invocation target |
| 114 | `NEXT-ISR-001` | [web/app/api/emails/route.ts:12](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/emails/route.ts#L12) | Unresolved invocation target |
| 115 | `NEXT-ISR-001` | [web/app/api/emails/route.ts:51](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/emails/route.ts#L51) | Unresolved invocation target |
| 116 | `NEXT-ISR-001` | [web/app/api/emails/route.ts:81](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/emails/route.ts#L81) | Unresolved invocation target |
| 117 | `NEXT-ISR-001` | [web/app/api/emails/route.ts:100](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/emails/route.ts#L100) | Unresolved invocation target |
| 118 | `NEXT-ISR-001` | [web/app/api/emails/search/route.ts:6](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/emails/search/route.ts#L6) | Unresolved invocation target |
| 119 | `NEXT-ISR-001` | [web/app/api/gmail/callback/route.ts:11](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/gmail/callback/route.ts#L11) | Unresolved invocation target |
| 120 | `NEXT-ISR-001` | [web/app/api/gmail/connect/route.ts:7](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/gmail/connect/route.ts#L7) | Unresolved invocation target |
| 121 | `NEXT-ISR-001` | [web/app/api/gmail/disconnect/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/gmail/disconnect/route.ts#L5) | Unresolved invocation target |
| 122 | `NEXT-ISR-001` | [web/app/api/gmail/status/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/gmail/status/route.ts#L5) | Unresolved invocation target |
| 123 | `NEXT-ISR-001` | [web/app/api/gmail/sync/route.ts:13](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/gmail/sync/route.ts#L13) | Unresolved invocation target |
| 124 | `NEXT-ISR-001` | [web/app/api/holiday-location/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/holiday-location/route.ts#L5) | Unresolved invocation target |
| 125 | `NEXT-ISR-001` | [web/app/api/holiday-location/route.ts:18](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/holiday-location/route.ts#L18) | Unresolved invocation target |
| 126 | `NEXT-ISR-001` | [web/app/api/holidays/countries/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/holidays/countries/route.ts#L5) | Unsupported invocation path |
| 127 | `NEXT-ISR-001` | [web/app/api/holidays/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/holidays/route.ts#L5) | Unresolved invocation target |
| 128 | `NEXT-ISR-001` | [web/app/api/labels/\[id\]/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/labels/%5Bid%5D/route.ts#L5) | Unresolved invocation target |
| 129 | `NEXT-ISR-001` | [web/app/api/labels/\[id\]/route.ts:28](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/labels/%5Bid%5D/route.ts#L28) | Unresolved invocation target |
| 130 | `NEXT-ISR-001` | [web/app/api/labels/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/labels/route.ts#L5) | Unresolved invocation target |
| 131 | `NEXT-ISR-001` | [web/app/api/labels/route.ts:14](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/labels/route.ts#L14) | Unresolved invocation target |
| 132 | `NEXT-ISR-001` | [web/app/api/mailboxes/\[id\]/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/mailboxes/%5Bid%5D/route.ts#L5) | Unresolved invocation target |
| 133 | `NEXT-ISR-001` | [web/app/api/mailboxes/\[id\]/route.ts:31](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/mailboxes/%5Bid%5D/route.ts#L31) | Unresolved invocation target |
| 134 | `NEXT-ISR-001` | [web/app/api/mailboxes/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/mailboxes/route.ts#L5) | Unresolved invocation target |
| 135 | `NEXT-ISR-001` | [web/app/api/mailboxes/route.ts:14](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/mailboxes/route.ts#L14) | Unresolved invocation target |
| 136 | `NEXT-ISR-001` | [web/app/api/oauth/resend/callback/route.ts:16](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/oauth/resend/callback/route.ts#L16) | Unresolved invocation target |
| 137 | `NEXT-ISR-001` | [web/app/api/oauth/resend/start/route.ts:7](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/oauth/resend/start/route.ts#L7) | Unresolved invocation target |
| 138 | `NEXT-ISR-001` | [web/app/api/productivity-snapshot/route.ts:11](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/productivity-snapshot/route.ts#L11) | Unresolved invocation target |
| 139 | `NEXT-ISR-001` | [web/app/api/promises/\[id\]/create-task/route.ts:10](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/promises/%5Bid%5D/create-task/route.ts#L10) | Unresolved invocation target |
| 140 | `NEXT-ISR-001` | [web/app/api/promises/\[id\]/fulfill/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/promises/%5Bid%5D/fulfill/route.ts#L5) | Unresolved invocation target |
| 141 | `NEXT-ISR-001` | [web/app/api/promises/\[id\]/route.ts:6](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/promises/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 142 | `NEXT-ISR-001` | [web/app/api/promises/\[id\]/route.ts:19](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/promises/%5Bid%5D/route.ts#L19) | Unresolved invocation target |
| 143 | `NEXT-ISR-001` | [web/app/api/promises/\[id\]/route.ts:40](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/promises/%5Bid%5D/route.ts#L40) | Unresolved invocation target |
| 144 | `NEXT-ISR-001` | [web/app/api/promises/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/promises/route.ts#L5) | Unresolved invocation target |
| 145 | `NEXT-ISR-001` | [web/app/api/promises/route.ts:16](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/promises/route.ts#L16) | Unresolved invocation target |
| 146 | `NEXT-ISR-001` | [web/app/api/resend-connection/route.ts:8](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/resend-connection/route.ts#L8) | Unresolved invocation target |
| 147 | `NEXT-ISR-001` | [web/app/api/settings/timezone/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/settings/timezone/route.ts#L5) | Unresolved invocation target |
| 148 | `NEXT-ISR-001` | [web/app/api/settings/timezone/route.ts:14](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/settings/timezone/route.ts#L14) | Unresolved invocation target |
| 149 | `NEXT-ISR-001` | [web/app/api/sign-cloudinary-params/route.ts:11](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/sign-cloudinary-params/route.ts#L11) | Unresolved invocation target |
| 150 | `NEXT-ISR-001` | [web/app/api/task-lists/\[id\]/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/task-lists/%5Bid%5D/route.ts#L5) | Unresolved invocation target |
| 151 | `NEXT-ISR-001` | [web/app/api/task-lists/\[id\]/route.ts:26](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/task-lists/%5Bid%5D/route.ts#L26) | Unresolved invocation target |
| 152 | `NEXT-ISR-001` | [web/app/api/task-lists/route.ts:6](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/task-lists/route.ts#L6) | Unresolved invocation target |
| 153 | `NEXT-ISR-001` | [web/app/api/task-lists/route.ts:15](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/task-lists/route.ts#L15) | Unresolved invocation target |
| 154 | `NEXT-ISR-001` | [web/app/api/tasks/\[id\]/route.ts:9](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/tasks/%5Bid%5D/route.ts#L9) | Unresolved invocation target |
| 155 | `NEXT-ISR-001` | [web/app/api/tasks/\[id\]/route.ts:104](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/tasks/%5Bid%5D/route.ts#L104) | Unresolved invocation target |
| 156 | `NEXT-ISR-001` | [web/app/api/tasks/\[id\]/subtasks/\[subtaskId\]/route.ts:10](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/tasks/%5Bid%5D/subtasks/%5BsubtaskId%5D/route.ts#L10) | Unresolved invocation target |
| 157 | `NEXT-ISR-001` | [web/app/api/tasks/\[id\]/subtasks/\[subtaskId\]/route.ts:32](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/tasks/%5Bid%5D/subtasks/%5BsubtaskId%5D/route.ts#L32) | Unresolved invocation target |
| 158 | `NEXT-ISR-001` | [web/app/api/tasks/\[id\]/subtasks/route.ts:6](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/tasks/%5Bid%5D/subtasks/route.ts#L6) | Unresolved invocation target |
| 159 | `NEXT-ISR-001` | [web/app/api/tasks/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/tasks/route.ts#L5) | Unresolved invocation target |
| 160 | `NEXT-ISR-001` | [web/app/api/tasks/route.ts:14](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/tasks/route.ts#L14) | Unresolved invocation target |
| 161 | `NEXT-ISR-001` | [web/app/api/telegram/disconnect/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/telegram/disconnect/route.ts#L5) | Unresolved invocation target |
| 162 | `NEXT-ISR-001` | [web/app/api/telegram/link-token/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/telegram/link-token/route.ts#L5) | Unresolved invocation target |
| 163 | `NEXT-ISR-001` | [web/app/api/telegram/status/route.ts:5](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/telegram/status/route.ts#L5) | Unresolved invocation target |
| 164 | `NEXT-ISR-001` | [web/app/api/telegram/webhook/route.ts:11](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/telegram/webhook/route.ts#L11) | Unresolved invocation target |
| 165 | `NEXT-ISR-001` | [web/app/api/webhooks/resend/\[connectionId\]/route.ts:7](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/webhooks/resend/%5BconnectionId%5D/route.ts#L7) | Unresolved invocation target |
| 166 | `NEXT-RSC-001` | [web/app/(app)/ai/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/ai/page.tsx#L1) | Unresolved nested view calls |
| 167 | `NEXT-RSC-001` | [web/app/(app)/cal/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/cal/page.tsx#L1) | Unresolved nested view calls |
| 168 | `NEXT-RSC-001` | [web/app/(app)/compose/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/compose/page.tsx#L1) | Unresolved nested view calls |
| 169 | `NEXT-RSC-001` | [web/app/(app)/inbox/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/inbox/page.tsx#L1) | Unresolved nested view calls |
| 170 | `NEXT-RSC-001` | [web/app/(app)/layout.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/layout.tsx#L1) | Unresolved nested view calls |
| 171 | `NEXT-RSC-001` | [web/app/(app)/onboarding/domain/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/onboarding/domain/page.tsx#L1) | Unresolved nested view calls |
| 172 | `NEXT-RSC-001` | [web/app/(app)/onboarding/mailbox/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/onboarding/mailbox/page.tsx#L1) | Unresolved nested view calls |
| 173 | `NEXT-RSC-001` | [web/app/(app)/overview/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/overview/page.tsx#L1) | Unresolved nested view calls |
| 174 | `NEXT-RSC-001` | [web/app/(app)/promises/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/promises/page.tsx#L1) | Unresolved nested view calls |
| 175 | `NEXT-RSC-001` | [web/app/(app)/settings/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/settings/page.tsx#L1) | Unresolved nested view calls |
| 176 | `NEXT-RSC-001` | [web/app/(app)/tasks/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/tasks/page.tsx#L1) | Unresolved nested view calls |
| 177 | `NEXT-RSC-001` | [web/app/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/page.tsx#L1) | Unresolved nested view calls |
| 178 | `NEXT-SCRIPT-001` | [web/app/(app)/compose/page.tsx:1](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/%28app%29/compose/page.tsx#L1) | Unsupported view flow |
| 179 | `PG-001` | [web/scripts/cleanup-orphaned-webhooks.mjs:44](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/scripts/cleanup-orphaned-webhooks.mjs#L44) | A condition decides whether pg#Client runs |
| 180 | `PG-004` | [web/scripts/cleanup-orphaned-webhooks.mjs:44](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/scripts/cleanup-orphaned-webhooks.mjs#L44) | A condition decides whether pg#Client runs |
| 181 | `PG-006` | [web/scripts/cleanup-orphaned-webhooks.mjs:44](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/scripts/cleanup-orphaned-webhooks.mjs#L44) | A condition decides whether pg#Client runs |
| 182 | `PG-008` | [web/scripts/cleanup-orphaned-webhooks.mjs:44](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/scripts/cleanup-orphaned-webhooks.mjs#L44) | A condition decides whether pg#Client runs |
| 183 | `PG-010` | [web/scripts/cleanup-orphaned-webhooks.mjs:44](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/scripts/cleanup-orphaned-webhooks.mjs#L44) | A condition decides whether pg#Client runs |
| 184 | `PG-011` | [web/scripts/cleanup-orphaned-webhooks.mjs:21](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/scripts/cleanup-orphaned-webhooks.mjs#L21) | Cannot verify pg#Client sslnegotiation |
| 185 | `PRISMA-001` | [web/app/api/tasks/\[id\]/route.ts:95](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/tasks/%5Bid%5D/route.ts#L95) | A condition decides whether @prisma/client#PrismaClient runs |
| 186 | `PRISMA-011` | [web/lib/db.ts:12](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/lib/db.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 187 | `PRISMA-012` | [web/lib/db.ts:12](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/lib/db.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 188 | `PRISMA-015` | [web/lib/db.ts:12](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/lib/db.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 189 | `PRISMA-016` | [web/lib/db.ts:12](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/lib/db.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 190 | `PRISMA-017` | [web/lib/db.ts:12](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/lib/db.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 191 | `PRISMA-018` | [web/lib/db.ts:12](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/lib/db.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 192 | `PRISMA-019` | [web/lib/db.ts:12](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/lib/db.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 193 | `RESEND-004` | [web/app/api/oauth/resend/callback/route.ts:60](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/oauth/resend/callback/route.ts#L60) | Unresolved argument of resend#Resend |
| 194 | `RESEND-004` | [web/app/api/oauth/resend/callback/route.ts:79](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/app/api/oauth/resend/callback/route.ts#L79) | A condition decides whether resend#Resend runs |
| 195 | `RESEND-004` | [web/lib/resend-client.ts:38](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/lib/resend-client.ts#L38) | Unresolved argument of resend#Resend |
| 196 | `RESEND-004` | [web/lib/resend-client.ts:46](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/lib/resend-client.ts#L46) | Unresolved argument of resend#Resend |
| 197 | `RESEND-004` | [web/scripts/cleanup-orphaned-webhooks.mjs:58](https://github.com/pandarudra/true-mail/blob/851ca6fdb9eb0d83a634ca5a343845621ed15732/web/scripts/cleanup-orphaned-webhooks.mjs#L58) | Unresolved argument of resend#Resend |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.5 | 0 | 234 | 175 | 1,337 |
| `react` | 19.2.8 | 0 | 78 | 0 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 33 |
| `pg` | 8.23.0 | 0 | 11 | 6 | 2 |
| `@prisma/client` | 7.10.0 | 1 | 8 | 8 | 0 |
| `zustand` | 5.0.15 | 0 | 14 | 0 | 0 |
| `express` | 5.2.1 | 0 | 7 | 2 | 1 |
| `vitest` | 5.0.1 | 0 | 7 | 0 | 0 |
| `resend` | 6.28.1 | 0 | 1 | 5 | 0 |
| `better-auth` | 1.7.5 | 0 | 1 | 1 | 1 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **361** | **197** | **1,374** |

<details>
<summary>Results by rule (64 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 1 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 2 | 2 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 4 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 566 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 69 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 566 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 8 | 0 | 26 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 12 | 4 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 15 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 75 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 1 | 0 | 3 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 75 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 17 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 118 | 12 | 4 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 75 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 71 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 1 | 14 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 1 | 1 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 1 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 1 | 1 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 2 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 2 | 1 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 1 | 0 | 1 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 1 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 1 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 1 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 1 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 1 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 1 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 35 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 38 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 1 | 5 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 7 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 5 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 27 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 6 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 6 | 0 | 0 |
| [`ZUSTAND-006`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react/shallow.ts#L4-L12) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@modelcontextprotocol/sdk`, `@phosphor-icons/react`, `@prisma/adapter-pg`, `@tailwindcss/postcss`, `@types/dompurify`, `@types/express`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `cloudinary`, `dompurify`, `dotenv`, `drawably`, `eslint`, `eslint-config-next`, `next-cloudinary`, `prisma`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/pandarudra/true-mail.git
cd true-mail
git checkout 851ca6fdb9eb0d83a634ca5a343845621ed15732
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

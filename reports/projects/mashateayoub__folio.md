# mashateayoub/folio

The scan reported no problems. 118 of the 1,196 checks stayed open.

| | |
|---|---|
| Project | [mashateayoub/folio](https://github.com/mashateayoub/folio) |
| Commit | [`20851a0`](https://github.com/mashateayoub/folio/tree/20851a01e2b17b643810ea6ec2505855eb7318bf) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 138 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,196 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 458 | The code follows the rule |
| Open | 118 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 620 | The rule does not concern this place or the installed version |
| **Total** | **1,196** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mashateayoub__folio.csv](mashateayoub__folio.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 27 | Another function builds it. |
| The call cannot be followed | 27 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 26 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 10 | It comes from other components or from a condition. |
| The code may not run | 4 | It depends on a condition that the source does not settle. |
| **Total** | **118** | |

<details>
<summary>All 118 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [src/server/auth/service.ts:21](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/server/auth/service.ts#L21) | Cannot verify better-auth#betterAuth secret |
| 2 | `DRIZZLE-007` | [src/server/database/client.ts:37](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/server/database/client.ts#L37) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 3 | `DRIZZLE-008` | [scripts/migrate.ts:24](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/scripts/migrate.ts#L24) | Unresolved argument of drizzle-orm#sql.raw |
| 4 | `DRIZZLE-008` | [src/server/invitations/service.ts:119](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/server/invitations/service.ts#L119) | Unresolved argument of drizzle-orm#sql.raw |
| 5 | `NEXT-ACTION-001` | [src/features/editor/components/pdf-preview.tsx:13](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/features/editor/components/pdf-preview.tsx#L13) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [src/features/editor/components/source-editor.tsx:31](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/features/editor/components/source-editor.tsx#L31) | Conditional module reachability |
| 7 | `NEXT-CACHE-001` | [src/features/editor/components/pdf-preview.tsx:13](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/features/editor/components/pdf-preview.tsx#L13) | Conditional module reachability |
| 8 | `NEXT-CACHE-001` | [src/features/editor/components/source-editor.tsx:31](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/features/editor/components/source-editor.tsx#L31) | Conditional module reachability |
| 9 | `NEXT-FETCH-001` | [src/app/invite/\[token\]/page.tsx:1](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/invite/%5Btoken%5D/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [src/app/organizations/\[id\]/billing/page.tsx:1](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/organizations/%5Bid%5D/billing/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [src/app/organizations/\[id\]/page.tsx:1](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/organizations/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [src/app/page.tsx:1](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [src/app/settings/page.tsx:1](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/settings/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:5](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/auth/%5B...all%5D/route.ts#L5) | Unresolved result for GET |
| 15 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:9](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/auth/%5B...all%5D/route.ts#L9) | Unresolved result for POST |
| 16 | `NEXT-HANDLER-001` | [src/app/api/billing/webhook/route.ts:10](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/billing/webhook/route.ts#L10) | Unresolved result for POST |
| 17 | `NEXT-HANDLER-001` | [src/app/api/builds/\[id\]/pdf/route.ts:9](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/builds/%5Bid%5D/pdf/route.ts#L9) | Unresolved result for GET |
| 18 | `NEXT-HANDLER-001` | [src/app/api/compile/route.ts:12](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/compile/route.ts#L12) | Unresolved result for POST |
| 19 | `NEXT-HANDLER-001` | [src/app/api/invitations/\[token\]/route.ts:15](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/invitations/%5Btoken%5D/route.ts#L15) | Unresolved result for GET |
| 20 | `NEXT-HANDLER-001` | [src/app/api/invitations/\[token\]/route.ts:29](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/invitations/%5Btoken%5D/route.ts#L29) | Unresolved result for POST |
| 21 | `NEXT-HANDLER-001` | [src/app/api/organizations/\[id\]/billing/checkout/route.ts:12](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/organizations/%5Bid%5D/billing/checkout/route.ts#L12) | Unresolved result for POST |
| 22 | `NEXT-HANDLER-001` | [src/app/api/organizations/\[id\]/billing/portal/route.ts:12](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/organizations/%5Bid%5D/billing/portal/route.ts#L12) | Unresolved result for POST |
| 23 | `NEXT-HANDLER-001` | [src/app/api/organizations/\[id\]/billing/route.ts:11](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/organizations/%5Bid%5D/billing/route.ts#L11) | Unresolved result for GET |
| 24 | `NEXT-HANDLER-001` | [src/app/api/organizations/\[id\]/billing/sync/route.ts:12](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/organizations/%5Bid%5D/billing/sync/route.ts#L12) | Unresolved result for POST |
| 25 | `NEXT-HANDLER-001` | [src/app/api/organizations/\[id\]/invitations/\[invitationId\]/route.ts:9](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/organizations/%5Bid%5D/invitations/%5BinvitationId%5D/route.ts#L9) | Unresolved result for DELETE |
| 26 | `NEXT-HANDLER-001` | [src/app/api/organizations/\[id\]/invitations/route.ts:9](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/organizations/%5Bid%5D/invitations/route.ts#L9) | Unresolved result for POST |
| 27 | `NEXT-HANDLER-001` | [src/app/api/organizations/\[id\]/members/\[userId\]/route.ts:9](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/organizations/%5Bid%5D/members/%5BuserId%5D/route.ts#L9) | Unresolved result for PATCH |
| 28 | `NEXT-HANDLER-001` | [src/app/api/organizations/\[id\]/route.ts:9](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/organizations/%5Bid%5D/route.ts#L9) | Unresolved result for GET |
| 29 | `NEXT-HANDLER-001` | [src/app/api/organizations/route.ts:6](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/organizations/route.ts#L6) | Unresolved result for GET |
| 30 | `NEXT-HANDLER-001` | [src/app/api/organizations/route.ts:10](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/organizations/route.ts#L10) | Unresolved result for POST |
| 31 | `NEXT-HANDLER-001` | [src/app/api/projects/\[id\]/builds/route.ts:9](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/projects/%5Bid%5D/builds/route.ts#L9) | Unresolved result for GET |
| 32 | `NEXT-HANDLER-001` | [src/app/api/projects/\[id\]/members/route.ts:9](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/projects/%5Bid%5D/members/route.ts#L9) | Unresolved result for GET |
| 33 | `NEXT-HANDLER-001` | [src/app/api/projects/\[id\]/members/route.ts:23](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/projects/%5Bid%5D/members/route.ts#L23) | Unresolved result for PUT |
| 34 | `NEXT-HANDLER-001` | [src/app/api/projects/\[id\]/route.ts:12](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/projects/%5Bid%5D/route.ts#L12) | Unresolved result for GET |
| 35 | `NEXT-HANDLER-001` | [src/app/api/projects/\[id\]/route.ts:23](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/projects/%5Bid%5D/route.ts#L23) | Unresolved result for PUT |
| 36 | `NEXT-HANDLER-001` | [src/app/api/projects/\[id\]/route.ts:39](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/projects/%5Bid%5D/route.ts#L39) | Unresolved result for DELETE |
| 37 | `NEXT-HANDLER-001` | [src/app/api/projects/\[id\]/settings/route.ts:9](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/projects/%5Bid%5D/settings/route.ts#L9) | Unresolved result for PATCH |
| 38 | `NEXT-HANDLER-001` | [src/app/api/projects/import/route.ts:7](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/projects/import/route.ts#L7) | Unresolved result for POST |
| 39 | `NEXT-HANDLER-001` | [src/app/api/projects/route.ts:6](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/projects/route.ts#L6) | Unresolved result for GET |
| 40 | `NEXT-HANDLER-001` | [src/app/api/projects/route.ts:15](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/projects/route.ts#L15) | Unresolved result for POST |
| 41 | `NEXT-ISR-001` | [src/app/api/auth/\[...all\]/route.ts:4](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved invocation target |
| 42 | `NEXT-ISR-001` | [src/app/api/auth/\[...all\]/route.ts:8](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/auth/%5B...all%5D/route.ts#L8) | Unresolved invocation target |
| 43 | `NEXT-ISR-001` | [src/app/api/billing/webhook/route.ts:9](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/billing/webhook/route.ts#L9) | Unsupported invocation path |
| 44 | `NEXT-ISR-001` | [src/app/api/builds/\[id\]/pdf/route.ts:5](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/builds/%5Bid%5D/pdf/route.ts#L5) | Unsupported invocation path |
| 45 | `NEXT-ISR-001` | [src/app/api/compile/route.ts:11](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/compile/route.ts#L11) | Unsupported invocation path |
| 46 | `NEXT-ISR-001` | [src/app/api/invitations/\[token\]/route.ts:11](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/invitations/%5Btoken%5D/route.ts#L11) | Unsupported invocation path |
| 47 | `NEXT-ISR-001` | [src/app/api/invitations/\[token\]/route.ts:25](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/invitations/%5Btoken%5D/route.ts#L25) | Unsupported invocation path |
| 48 | `NEXT-ISR-001` | [src/app/api/organizations/\[id\]/billing/checkout/route.ts:8](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/organizations/%5Bid%5D/billing/checkout/route.ts#L8) | Unsupported invocation path |
| 49 | `NEXT-ISR-001` | [src/app/api/organizations/\[id\]/billing/portal/route.ts:8](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/organizations/%5Bid%5D/billing/portal/route.ts#L8) | Unsupported invocation path |
| 50 | `NEXT-ISR-001` | [src/app/api/organizations/\[id\]/billing/route.ts:7](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/organizations/%5Bid%5D/billing/route.ts#L7) | Unsupported invocation path |
| 51 | `NEXT-ISR-001` | [src/app/api/organizations/\[id\]/billing/sync/route.ts:8](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/organizations/%5Bid%5D/billing/sync/route.ts#L8) | Unsupported invocation path |
| 52 | `NEXT-ISR-001` | [src/app/api/organizations/\[id\]/invitations/\[invitationId\]/route.ts:5](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/organizations/%5Bid%5D/invitations/%5BinvitationId%5D/route.ts#L5) | Unsupported invocation path |
| 53 | `NEXT-ISR-001` | [src/app/api/organizations/\[id\]/invitations/route.ts:5](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/organizations/%5Bid%5D/invitations/route.ts#L5) | Unsupported invocation path |
| 54 | `NEXT-ISR-001` | [src/app/api/organizations/\[id\]/members/\[userId\]/route.ts:5](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/organizations/%5Bid%5D/members/%5BuserId%5D/route.ts#L5) | Unsupported invocation path |
| 55 | `NEXT-ISR-001` | [src/app/api/organizations/\[id\]/route.ts:5](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/organizations/%5Bid%5D/route.ts#L5) | Unsupported invocation path |
| 56 | `NEXT-ISR-001` | [src/app/api/organizations/route.ts:5](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/organizations/route.ts#L5) | Unsupported invocation path |
| 57 | `NEXT-ISR-001` | [src/app/api/organizations/route.ts:9](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/organizations/route.ts#L9) | Unsupported invocation path |
| 58 | `NEXT-ISR-001` | [src/app/api/projects/\[id\]/builds/route.ts:5](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/projects/%5Bid%5D/builds/route.ts#L5) | Unsupported invocation path |
| 59 | `NEXT-ISR-001` | [src/app/api/projects/\[id\]/members/route.ts:5](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/projects/%5Bid%5D/members/route.ts#L5) | Unsupported invocation path |
| 60 | `NEXT-ISR-001` | [src/app/api/projects/\[id\]/members/route.ts:19](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/projects/%5Bid%5D/members/route.ts#L19) | Unsupported invocation path |
| 61 | `NEXT-ISR-001` | [src/app/api/projects/\[id\]/route.ts:11](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/projects/%5Bid%5D/route.ts#L11) | Unsupported invocation path |
| 62 | `NEXT-ISR-001` | [src/app/api/projects/\[id\]/route.ts:22](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/projects/%5Bid%5D/route.ts#L22) | Unsupported invocation path |
| 63 | `NEXT-ISR-001` | [src/app/api/projects/\[id\]/route.ts:38](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/projects/%5Bid%5D/route.ts#L38) | Unsupported invocation path |
| 64 | `NEXT-ISR-001` | [src/app/api/projects/\[id\]/settings/route.ts:5](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/projects/%5Bid%5D/settings/route.ts#L5) | Unsupported invocation path |
| 65 | `NEXT-ISR-001` | [src/app/api/projects/import/route.ts:6](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/projects/import/route.ts#L6) | Unsupported invocation path |
| 66 | `NEXT-ISR-001` | [src/app/api/projects/route.ts:5](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/projects/route.ts#L5) | Unsupported invocation path |
| 67 | `NEXT-ISR-001` | [src/app/api/projects/route.ts:14](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/api/projects/route.ts#L14) | Unsupported invocation path |
| 68 | `NEXT-RSC-001` | [src/app/invite/\[token\]/page.tsx:1](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/invite/%5Btoken%5D/page.tsx#L1) | Unresolved nested view calls |
| 69 | `NEXT-RSC-001` | [src/app/organizations/\[id\]/billing/page.tsx:1](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/organizations/%5Bid%5D/billing/page.tsx#L1) | Unresolved nested view calls |
| 70 | `NEXT-RSC-001` | [src/app/organizations/\[id\]/page.tsx:1](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/organizations/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 71 | `NEXT-RSC-001` | [src/app/page.tsx:1](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/page.tsx#L1) | Unresolved nested view calls |
| 72 | `NEXT-RSC-001` | [src/app/settings/page.tsx:1](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/app/settings/page.tsx#L1) | Unresolved nested view calls |
| 73 | `NODEMAILER-009` | [src/server/mail.ts:7](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/server/mail.ts#L7) | Cannot verify nodemailer#default.createTransport secure |
| 74 | `PG-002` | [tests/billing.stripe.ts:128](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L128) | Unresolved argument of pg#Pool |
| 75 | `PG-002` | [tests/billing.stripe.ts:250](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L250) | Unresolved argument of pg#Pool |
| 76 | `PG-002` | [tests/billing.stripe.ts:362](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L362) | A condition decides whether pg#Pool runs |
| 77 | `PG-002` | [tests/billing.stripe.ts:364](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L364) | A condition decides whether pg#Pool runs |
| 78 | `PG-002` | [tests/browser/workspace.spec.ts:57](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/browser/workspace.spec.ts#L57) | A condition decides whether pg#Pool runs |
| 79 | `PG-002` | [tests/browser/workspace.spec.ts:58](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/browser/workspace.spec.ts#L58) | A condition decides whether pg#Pool runs |
| 80 | `PG-005` | [tests/billing.stripe.ts:128](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L128) | Unresolved argument of pg#Pool |
| 81 | `PG-005` | [tests/billing.stripe.ts:250](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L250) | Unresolved argument of pg#Pool |
| 82 | `PG-005` | [tests/billing.stripe.ts:362](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L362) | A condition decides whether pg#Pool runs |
| 83 | `PG-005` | [tests/billing.stripe.ts:364](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L364) | A condition decides whether pg#Pool runs |
| 84 | `PG-005` | [tests/browser/workspace.spec.ts:57](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/browser/workspace.spec.ts#L57) | A condition decides whether pg#Pool runs |
| 85 | `PG-005` | [tests/browser/workspace.spec.ts:58](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/browser/workspace.spec.ts#L58) | A condition decides whether pg#Pool runs |
| 86 | `PG-006` | [tests/billing.stripe.ts:128](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L128) | Unresolved argument of pg#Pool |
| 87 | `PG-006` | [tests/billing.stripe.ts:250](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L250) | Unresolved argument of pg#Pool |
| 88 | `PG-006` | [tests/billing.stripe.ts:362](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L362) | A condition decides whether pg#Pool runs |
| 89 | `PG-006` | [tests/billing.stripe.ts:364](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L364) | A condition decides whether pg#Pool runs |
| 90 | `PG-006` | [tests/browser/workspace.spec.ts:57](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/browser/workspace.spec.ts#L57) | A condition decides whether pg#Pool runs |
| 91 | `PG-006` | [tests/browser/workspace.spec.ts:58](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/browser/workspace.spec.ts#L58) | A condition decides whether pg#Pool runs |
| 92 | `PG-008` | [tests/billing.stripe.ts:128](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L128) | Cannot verify pg#Pool text |
| 93 | `PG-008` | [tests/billing.stripe.ts:250](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L250) | Cannot verify pg#Pool text |
| 94 | `PG-008` | [tests/billing.stripe.ts:362](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L362) | A condition decides whether pg#Pool runs |
| 95 | `PG-008` | [tests/billing.stripe.ts:364](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L364) | A condition decides whether pg#Pool runs |
| 96 | `PG-008` | [tests/browser/workspace.spec.ts:57](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/browser/workspace.spec.ts#L57) | A condition decides whether pg#Pool runs |
| 97 | `PG-008` | [tests/browser/workspace.spec.ts:58](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/browser/workspace.spec.ts#L58) | A condition decides whether pg#Pool runs |
| 98 | `PG-010` | [tests/billing.stripe.ts:128](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L128) | Unresolved argument of pg#Pool |
| 99 | `PG-010` | [tests/billing.stripe.ts:250](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L250) | Unresolved argument of pg#Pool |
| 100 | `PG-010` | [tests/billing.stripe.ts:362](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L362) | A condition decides whether pg#Pool runs |
| 101 | `PG-010` | [tests/billing.stripe.ts:364](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L364) | A condition decides whether pg#Pool runs |
| 102 | `PG-010` | [tests/browser/workspace.spec.ts:57](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/browser/workspace.spec.ts#L57) | A condition decides whether pg#Pool runs |
| 103 | `PG-010` | [tests/browser/workspace.spec.ts:58](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/browser/workspace.spec.ts#L58) | A condition decides whether pg#Pool runs |
| 104 | `PG-019` | [tests/billing.stripe.ts:128](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L128) | Unresolved argument of pg#Pool |
| 105 | `PG-019` | [tests/billing.stripe.ts:250](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L250) | Unresolved argument of pg#Pool |
| 106 | `PG-019` | [tests/billing.stripe.ts:362](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L362) | A condition decides whether pg#Pool runs |
| 107 | `PG-019` | [tests/billing.stripe.ts:364](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L364) | A condition decides whether pg#Pool runs |
| 108 | `PG-019` | [tests/browser/workspace.spec.ts:57](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/browser/workspace.spec.ts#L57) | A condition decides whether pg#Pool runs |
| 109 | `PG-019` | [tests/browser/workspace.spec.ts:58](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/browser/workspace.spec.ts#L58) | A condition decides whether pg#Pool runs |
| 110 | `STRIPE-002` | [src/server/billing/service.ts:43](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/server/billing/service.ts#L43) | Unresolved argument of stripe#default |
| 111 | `STRIPE-002` | [tests/billing-clock.stripe.ts:33](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing-clock.stripe.ts#L33) | Unresolved argument of stripe#default |
| 112 | `STRIPE-002` | [tests/billing.stripe.ts:60](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/tests/billing.stripe.ts#L60) | Unresolved argument of stripe#default |
| 113 | `STRIPE-011` | [src/server/billing/service.ts:394](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/server/billing/service.ts#L394) | Unresolved argument of stripe#default |
| 114 | `STRIPE-012` | [src/server/billing/service.ts:394](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/server/billing/service.ts#L394) | Unresolved argument of stripe#default |
| 115 | `STRIPE-013` | [src/server/billing/service.ts:394](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/server/billing/service.ts#L394) | Unresolved argument of stripe#default |
| 116 | `ZOD-027` | [src/shared/http/cloud-client.ts:26](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/shared/http/cloud-client.ts#L26) | A condition decides whether zod#z.object runs |
| 117 | `ZOD-056` | [src/server/validation.ts:6](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/server/validation.ts#L6) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 118 | `ZOD-056` | [src/shared/http/cloud-client.ts:26](https://github.com/mashateayoub/folio/blob/20851a01e2b17b643810ea6ec2505855eb7318bf/src/shared/http/cloud-client.ts#L26) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.7 | 0 | 122 | 68 | 596 |
| `pg` | 8.23.1 | 0 | 102 | 36 | 12 |
| `zod` | 4.6.5 | 0 | 132 | 3 | 0 |
| `drizzle-orm` | 0.45.3 | 0 | 50 | 3 | 0 |
| `react` | 19.3.0 | 0 | 35 | 0 | 0 |
| `stripe` | 23.0.0 | 0 | 12 | 6 | 7 |
| `nodemailer` | 10.0.13 | 0 | 4 | 1 | 4 |
| `better-auth` | 1.7.6 | 0 | 1 | 1 | 1 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **458** | **118** | **620** |

<details>
<summary>Results by rule (69 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 17 | 0 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 2 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 31 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 2 | 249 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 30 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 2 | 249 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 22 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 6 | 5 | 0 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 7 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 27 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 27 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 18 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 11 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 47 | 5 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 27 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 31 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 10 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 12 | 6 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 12 | 6 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 12 | 6 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 6 | 12 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 18 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 12 | 6 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 3 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 12 | 6 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 18 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 16 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 19 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 1 | 3 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 4 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 4 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 4 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 1 | 0 | 3 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 1 | 0 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 1 | 0 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 1 | 0 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 35 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 14 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 7 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 75 | 2 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@codemirror/commands`, `@codemirror/language`, `@codemirror/legacy-modes`, `@codemirror/search`, `@codemirror/state`, `@codemirror/view`, `@gsap/react`, `@oxlint/plugins`, `@phosphor-icons/react`, `@playwright/test`, `@tailwindcss/postcss`, `@types/node`, `@types/nodemailer`, `@types/pg`, `@types/react`, `@types/react-dom`, `codemirror`, `eslint`, `eslint-config-next`, `fflate`, `gsap`, `lucide-react`, `mermaid`, `oxlint`, `pdfjs-dist`, `prettier`, `tsx`, `typescript`, `vitepress`, `vitepress-plugin-mermaid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mashateayoub/folio.git
cd folio
git checkout 20851a01e2b17b643810ea6ec2505855eb7318bf
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

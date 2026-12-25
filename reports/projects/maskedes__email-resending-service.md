# maskedes/email-resending-service

The scan reported no problems. 209 of the 1,772 checks stayed open.

| | |
|---|---|
| Project | [maskedes/email-resending-service](https://github.com/maskedes/email-resending-service), "Free email sending service - A Resend-like email API provider" |
| Commit | [`c85da65`](https://github.com/maskedes/email-resending-service/tree/c85da65f8934fa54dd34032f49e25db860acc5ef) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 261 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,772 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 392 | The code follows the rule |
| Open | 209 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,171 | The rule does not concern this place or the installed version |
| **Total** | **1,772** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [maskedes__email-resending-service.csv](maskedes__email-resending-service.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 62 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 53 | Another function builds it. |
| The call cannot be followed | 53 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 41 | It comes from other components or from a condition. |
| **Total** | **209** | |

<details>
<summary>All 209 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [dashboard/app/api-key-auth/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api-key-auth/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-FETCH-001` | [dashboard/app/api-reference/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api-reference/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [dashboard/app/bullmq-queue/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/bullmq-queue/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [dashboard/app/ceo-bio/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/ceo-bio/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [dashboard/app/contacts/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/contacts/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [dashboard/app/delivery-tracking/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/delivery-tracking/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [dashboard/app/documentation/domains/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/documentation/domains/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [dashboard/app/documentation/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/documentation/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [dashboard/app/documentation/webhooks/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/documentation/webhooks/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [dashboard/app/help/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/help/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [dashboard/app/layout.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/layout.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [dashboard/app/overview/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/overview/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [dashboard/app/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [dashboard/app/privacy/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/privacy/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [dashboard/app/rest-api/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/rest-api/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-FETCH-001` | [dashboard/app/self-hosted-setup/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/self-hosted-setup/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-FETCH-001` | [dashboard/app/self-hosted/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/self-hosted/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-FETCH-001` | [dashboard/app/sms/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/sms/page.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-FETCH-001` | [dashboard/app/smtp-relay/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/smtp-relay/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-FETCH-001` | [dashboard/app/support/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/support/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-HANDLER-001` | [dashboard/app/api/account/delete/route.ts:13](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/account/delete/route.ts#L13) | Unresolved result flow for POST |
| 22 | `NEXT-HANDLER-001` | [dashboard/app/api/apikeys/\[id\]/members/route.ts:45](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/apikeys/%5Bid%5D/members/route.ts#L45) | Unresolved result flow for GET |
| 23 | `NEXT-HANDLER-001` | [dashboard/app/api/apikeys/\[id\]/members/route.ts:70](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/apikeys/%5Bid%5D/members/route.ts#L70) | Unresolved result flow for POST |
| 24 | `NEXT-HANDLER-001` | [dashboard/app/api/apikeys/\[id\]/members/route.ts:110](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/apikeys/%5Bid%5D/members/route.ts#L110) | Unresolved result flow for PATCH |
| 25 | `NEXT-HANDLER-001` | [dashboard/app/api/apikeys/\[id\]/members/route.ts:145](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/apikeys/%5Bid%5D/members/route.ts#L145) | Unresolved result flow for DELETE |
| 26 | `NEXT-HANDLER-001` | [dashboard/app/api/apikeys/\[id\]/route.ts:13](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/apikeys/%5Bid%5D/route.ts#L13) | Unresolved result flow for PATCH |
| 27 | `NEXT-HANDLER-001` | [dashboard/app/api/apikeys/\[id\]/route.ts:96](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/apikeys/%5Bid%5D/route.ts#L96) | Unresolved result flow for DELETE |
| 28 | `NEXT-HANDLER-001` | [dashboard/app/api/apikeys/route.ts:17](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/apikeys/route.ts#L17) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [dashboard/app/api/apikeys/route.ts:46](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/apikeys/route.ts#L46) | Unresolved result flow for POST |
| 30 | `NEXT-HANDLER-001` | [dashboard/app/api/auth/me/route.ts:5](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/auth/me/route.ts#L5) | Unresolved result flow for GET |
| 31 | `NEXT-HANDLER-001` | [dashboard/app/api/auth/preferences/route.ts:35](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/auth/preferences/route.ts#L35) | Unresolved result flow for GET |
| 32 | `NEXT-HANDLER-001` | [dashboard/app/api/auth/preferences/route.ts:56](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/auth/preferences/route.ts#L56) | Unresolved result flow for PUT |
| 33 | `NEXT-HANDLER-001` | [dashboard/app/api/auth/profile/route.ts:14](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/auth/profile/route.ts#L14) | Unresolved result flow for PUT |
| 34 | `NEXT-HANDLER-001` | [dashboard/app/api/dashboard/overview/route.ts:6](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/dashboard/overview/route.ts#L6) | Unresolved result flow for GET |
| 35 | `NEXT-HANDLER-001` | [dashboard/app/api/domains/\[id\]/route.ts:10](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/domains/%5Bid%5D/route.ts#L10) | Unresolved result flow for GET |
| 36 | `NEXT-HANDLER-001` | [dashboard/app/api/domains/\[id\]/route.ts:54](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/domains/%5Bid%5D/route.ts#L54) | Unresolved result flow for POST |
| 37 | `NEXT-HANDLER-001` | [dashboard/app/api/domains/\[id\]/route.ts:116](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/domains/%5Bid%5D/route.ts#L116) | Unresolved result flow for DELETE |
| 38 | `NEXT-HANDLER-001` | [dashboard/app/api/domains/events/route.ts:11](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/domains/events/route.ts#L11) | Unresolved result flow for GET |
| 39 | `NEXT-HANDLER-001` | [dashboard/app/api/domains/route.ts:21](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/domains/route.ts#L21) | Unresolved result flow for GET |
| 40 | `NEXT-HANDLER-001` | [dashboard/app/api/domains/route.ts:51](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/domains/route.ts#L51) | Unresolved result flow for POST |
| 41 | `NEXT-HANDLER-001` | [dashboard/app/api/domains/verify-all/route.ts:52](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/domains/verify-all/route.ts#L52) | Unresolved result flow for POST |
| 42 | `NEXT-HANDLER-001` | [dashboard/app/api/emails/route.ts:7](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/emails/route.ts#L7) | Unresolved result flow for GET |
| 43 | `NEXT-HANDLER-001` | [dashboard/app/api/gateway/update/route.ts:5](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/gateway/update/route.ts#L5) | Unresolved result flow for GET |
| 44 | `NEXT-HANDLER-001` | [dashboard/app/api/indexnow/route.ts:16](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/indexnow/route.ts#L16) | Unresolved result flow for POST |
| 45 | `NEXT-HANDLER-001` | [dashboard/app/api/logs/route.ts:5](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/logs/route.ts#L5) | Unresolved result flow for GET |
| 46 | `NEXT-HANDLER-001` | [dashboard/app/api/send/route.ts:8](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/send/route.ts#L8) | Unresolved result flow for POST |
| 47 | `NEXT-HANDLER-001` | [dashboard/app/api/sites-links/links/\[id\]/test-send/route.ts:10](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sites-links/links/%5Bid%5D/test-send/route.ts#L10) | Unresolved result flow for POST |
| 48 | `NEXT-HANDLER-001` | [dashboard/app/api/sites-links/links/route.ts:12](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sites-links/links/route.ts#L12) | Unresolved result flow for GET |
| 49 | `NEXT-HANDLER-001` | [dashboard/app/api/sites-links/links/route.ts:35](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sites-links/links/route.ts#L35) | Unresolved result flow for POST |
| 50 | `NEXT-HANDLER-001` | [dashboard/app/api/sites-links/logs/route.ts:7](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sites-links/logs/route.ts#L7) | Unresolved result flow for GET |
| 51 | `NEXT-HANDLER-001` | [dashboard/app/api/sites-links/route.ts:5](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sites-links/route.ts#L5) | Unresolved result flow for GET |
| 52 | `NEXT-HANDLER-001` | [dashboard/app/api/sites-links/route.ts:16](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sites-links/route.ts#L16) | Unresolved result flow for POST |
| 53 | `NEXT-HANDLER-001` | [dashboard/app/api/sites-links/sites/\[id\]/route.ts:22](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sites-links/sites/%5Bid%5D/route.ts#L22) | Unresolved result flow for PATCH |
| 54 | `NEXT-HANDLER-001` | [dashboard/app/api/sites-links/sites/\[id\]/route.ts:102](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sites-links/sites/%5Bid%5D/route.ts#L102) | Unresolved result flow for DELETE |
| 55 | `NEXT-HANDLER-001` | [dashboard/app/api/sites-links/sites/route.ts:10](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sites-links/sites/route.ts#L10) | Unresolved result flow for GET |
| 56 | `NEXT-HANDLER-001` | [dashboard/app/api/sites-links/sites/route.ts:33](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sites-links/sites/route.ts#L33) | Unresolved result flow for POST |
| 57 | `NEXT-HANDLER-001` | [dashboard/app/api/sms/\[id\]/route.ts:5](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sms/%5Bid%5D/route.ts#L5) | Unresolved result flow for GET |
| 58 | `NEXT-HANDLER-001` | [dashboard/app/api/sms/gateway/route.ts:5](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sms/gateway/route.ts#L5) | Unresolved result flow for GET |
| 59 | `NEXT-HANDLER-001` | [dashboard/app/api/sms/gateway/route.ts:11](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sms/gateway/route.ts#L11) | Unresolved result flow for POST |
| 60 | `NEXT-HANDLER-001` | [dashboard/app/api/sms/route.ts:5](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sms/route.ts#L5) | Unresolved result flow for GET |
| 61 | `NEXT-HANDLER-001` | [dashboard/app/api/sms/route.ts:15](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sms/route.ts#L15) | Unresolved result flow for POST |
| 62 | `NEXT-HANDLER-001` | [dashboard/app/api/templates/\[id\]/route.ts:20](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/templates/%5Bid%5D/route.ts#L20) | Unresolved result flow for PUT |
| 63 | `NEXT-HANDLER-001` | [dashboard/app/api/templates/\[id\]/route.ts:63](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/templates/%5Bid%5D/route.ts#L63) | Unresolved result flow for DELETE |
| 64 | `NEXT-HANDLER-001` | [dashboard/app/api/templates/route.ts:9](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/templates/route.ts#L9) | Unresolved result flow for GET |
| 65 | `NEXT-HANDLER-001` | [dashboard/app/api/templates/route.ts:45](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/templates/route.ts#L45) | Unresolved result flow for POST |
| 66 | `NEXT-HANDLER-001` | [dashboard/app/api/webhooks/\[id\]/deliveries/route.ts:17](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/webhooks/%5Bid%5D/deliveries/route.ts#L17) | Unresolved result flow for GET |
| 67 | `NEXT-HANDLER-001` | [dashboard/app/api/webhooks/\[id\]/route.ts:39](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/webhooks/%5Bid%5D/route.ts#L39) | Unresolved result flow for PATCH |
| 68 | `NEXT-HANDLER-001` | [dashboard/app/api/webhooks/\[id\]/route.ts:85](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/webhooks/%5Bid%5D/route.ts#L85) | Unresolved result flow for DELETE |
| 69 | `NEXT-HANDLER-001` | [dashboard/app/api/webhooks/route.ts:33](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/webhooks/route.ts#L33) | Unresolved result flow for GET |
| 70 | `NEXT-HANDLER-001` | [dashboard/app/api/webhooks/route.ts:68](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/webhooks/route.ts#L68) | Unresolved result flow for POST |
| 71 | `NEXT-HANDLER-001` | [dashboard/app/api/workers/route.ts:8](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/workers/route.ts#L8) | Unresolved result flow for GET |
| 72 | `NEXT-HANDLER-001` | [dashboard/app/auth/callback/route.ts:9](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/auth/callback/route.ts#L9) | Unresolved result flow for GET |
| 73 | `NEXT-HANDLER-001` | [dashboard/app/site/\[domain\]/\[\[...sub\]\]/route.ts:13](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/site/%5Bdomain%5D/%5B%5B...sub%5D%5D/route.ts#L13) | Unresolved result flow for GET |
| 74 | `NEXT-ISR-001` | [dashboard/app/api/account/delete/route.ts:13](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/account/delete/route.ts#L13) | Unresolved invocation target |
| 75 | `NEXT-ISR-001` | [dashboard/app/api/apikeys/\[id\]/members/route.ts:45](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/apikeys/%5Bid%5D/members/route.ts#L45) | Unresolved invocation target |
| 76 | `NEXT-ISR-001` | [dashboard/app/api/apikeys/\[id\]/members/route.ts:70](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/apikeys/%5Bid%5D/members/route.ts#L70) | Unresolved invocation target |
| 77 | `NEXT-ISR-001` | [dashboard/app/api/apikeys/\[id\]/members/route.ts:110](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/apikeys/%5Bid%5D/members/route.ts#L110) | Unresolved invocation target |
| 78 | `NEXT-ISR-001` | [dashboard/app/api/apikeys/\[id\]/members/route.ts:145](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/apikeys/%5Bid%5D/members/route.ts#L145) | Unresolved invocation target |
| 79 | `NEXT-ISR-001` | [dashboard/app/api/apikeys/\[id\]/route.ts:13](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/apikeys/%5Bid%5D/route.ts#L13) | Unresolved invocation target |
| 80 | `NEXT-ISR-001` | [dashboard/app/api/apikeys/\[id\]/route.ts:96](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/apikeys/%5Bid%5D/route.ts#L96) | Unresolved invocation target |
| 81 | `NEXT-ISR-001` | [dashboard/app/api/apikeys/route.ts:17](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/apikeys/route.ts#L17) | Unresolved invocation target |
| 82 | `NEXT-ISR-001` | [dashboard/app/api/apikeys/route.ts:46](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/apikeys/route.ts#L46) | Unsupported invocation path |
| 83 | `NEXT-ISR-001` | [dashboard/app/api/auth/me/route.ts:5](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/auth/me/route.ts#L5) | Unresolved invocation target |
| 84 | `NEXT-ISR-001` | [dashboard/app/api/auth/preferences/route.ts:35](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/auth/preferences/route.ts#L35) | Unresolved invocation target |
| 85 | `NEXT-ISR-001` | [dashboard/app/api/auth/preferences/route.ts:56](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/auth/preferences/route.ts#L56) | Unsupported invocation path |
| 86 | `NEXT-ISR-001` | [dashboard/app/api/auth/profile/route.ts:14](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/auth/profile/route.ts#L14) | Unresolved invocation target |
| 87 | `NEXT-ISR-001` | [dashboard/app/api/dashboard/overview/route.ts:6](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/dashboard/overview/route.ts#L6) | Unsupported invocation path |
| 88 | `NEXT-ISR-001` | [dashboard/app/api/domains/\[id\]/route.ts:10](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/domains/%5Bid%5D/route.ts#L10) | Unresolved invocation target |
| 89 | `NEXT-ISR-001` | [dashboard/app/api/domains/\[id\]/route.ts:54](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/domains/%5Bid%5D/route.ts#L54) | Unresolved invocation target |
| 90 | `NEXT-ISR-001` | [dashboard/app/api/domains/\[id\]/route.ts:116](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/domains/%5Bid%5D/route.ts#L116) | Unresolved invocation target |
| 91 | `NEXT-ISR-001` | [dashboard/app/api/domains/events/route.ts:11](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/domains/events/route.ts#L11) | Unsupported invocation path |
| 92 | `NEXT-ISR-001` | [dashboard/app/api/domains/route.ts:21](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/domains/route.ts#L21) | Unresolved invocation target |
| 93 | `NEXT-ISR-001` | [dashboard/app/api/domains/route.ts:51](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/domains/route.ts#L51) | Unresolved invocation target |
| 94 | `NEXT-ISR-001` | [dashboard/app/api/domains/verify-all/route.ts:52](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/domains/verify-all/route.ts#L52) | Unresolved invocation target |
| 95 | `NEXT-ISR-001` | [dashboard/app/api/emails/route.ts:7](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/emails/route.ts#L7) | Unsupported invocation path |
| 96 | `NEXT-ISR-001` | [dashboard/app/api/gateway/update/route.ts:5](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/gateway/update/route.ts#L5) | Unresolved invocation target |
| 97 | `NEXT-ISR-001` | [dashboard/app/api/indexnow/route.ts:16](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/indexnow/route.ts#L16) | Unresolved invocation target |
| 98 | `NEXT-ISR-001` | [dashboard/app/api/logs/route.ts:5](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/logs/route.ts#L5) | Unsupported invocation path |
| 99 | `NEXT-ISR-001` | [dashboard/app/api/send/route.ts:8](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/send/route.ts#L8) | Unresolved invocation target |
| 100 | `NEXT-ISR-001` | [dashboard/app/api/sites-links/links/\[id\]/test-send/route.ts:10](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sites-links/links/%5Bid%5D/test-send/route.ts#L10) | Unresolved invocation target |
| 101 | `NEXT-ISR-001` | [dashboard/app/api/sites-links/links/route.ts:12](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sites-links/links/route.ts#L12) | Unresolved invocation target |
| 102 | `NEXT-ISR-001` | [dashboard/app/api/sites-links/links/route.ts:35](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sites-links/links/route.ts#L35) | Unresolved invocation target |
| 103 | `NEXT-ISR-001` | [dashboard/app/api/sites-links/logs/route.ts:7](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sites-links/logs/route.ts#L7) | Unresolved invocation target |
| 104 | `NEXT-ISR-001` | [dashboard/app/api/sites-links/route.ts:5](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sites-links/route.ts#L5) | Unresolved invocation target |
| 105 | `NEXT-ISR-001` | [dashboard/app/api/sites-links/route.ts:16](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sites-links/route.ts#L16) | Unresolved invocation target |
| 106 | `NEXT-ISR-001` | [dashboard/app/api/sites-links/sites/\[id\]/route.ts:22](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sites-links/sites/%5Bid%5D/route.ts#L22) | Unresolved invocation target |
| 107 | `NEXT-ISR-001` | [dashboard/app/api/sites-links/sites/\[id\]/route.ts:102](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sites-links/sites/%5Bid%5D/route.ts#L102) | Unresolved invocation target |
| 108 | `NEXT-ISR-001` | [dashboard/app/api/sites-links/sites/route.ts:10](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sites-links/sites/route.ts#L10) | Unresolved invocation target |
| 109 | `NEXT-ISR-001` | [dashboard/app/api/sites-links/sites/route.ts:33](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sites-links/sites/route.ts#L33) | Unresolved invocation target |
| 110 | `NEXT-ISR-001` | [dashboard/app/api/sms/\[id\]/route.ts:5](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sms/%5Bid%5D/route.ts#L5) | Unresolved invocation target |
| 111 | `NEXT-ISR-001` | [dashboard/app/api/sms/gateway/route.ts:5](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sms/gateway/route.ts#L5) | Unresolved invocation target |
| 112 | `NEXT-ISR-001` | [dashboard/app/api/sms/gateway/route.ts:11](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sms/gateway/route.ts#L11) | Unresolved invocation target |
| 113 | `NEXT-ISR-001` | [dashboard/app/api/sms/route.ts:5](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sms/route.ts#L5) | Unresolved invocation target |
| 114 | `NEXT-ISR-001` | [dashboard/app/api/sms/route.ts:15](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/sms/route.ts#L15) | Unresolved invocation target |
| 115 | `NEXT-ISR-001` | [dashboard/app/api/templates/\[id\]/route.ts:20](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/templates/%5Bid%5D/route.ts#L20) | Unresolved invocation target |
| 116 | `NEXT-ISR-001` | [dashboard/app/api/templates/\[id\]/route.ts:63](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/templates/%5Bid%5D/route.ts#L63) | Unresolved invocation target |
| 117 | `NEXT-ISR-001` | [dashboard/app/api/templates/route.ts:9](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/templates/route.ts#L9) | Unresolved invocation target |
| 118 | `NEXT-ISR-001` | [dashboard/app/api/templates/route.ts:45](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/templates/route.ts#L45) | Unresolved invocation target |
| 119 | `NEXT-ISR-001` | [dashboard/app/api/webhooks/\[id\]/deliveries/route.ts:17](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/webhooks/%5Bid%5D/deliveries/route.ts#L17) | Unresolved invocation target |
| 120 | `NEXT-ISR-001` | [dashboard/app/api/webhooks/\[id\]/route.ts:39](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/webhooks/%5Bid%5D/route.ts#L39) | Unresolved invocation target |
| 121 | `NEXT-ISR-001` | [dashboard/app/api/webhooks/\[id\]/route.ts:85](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/webhooks/%5Bid%5D/route.ts#L85) | Unresolved invocation target |
| 122 | `NEXT-ISR-001` | [dashboard/app/api/webhooks/route.ts:33](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/webhooks/route.ts#L33) | Unresolved invocation target |
| 123 | `NEXT-ISR-001` | [dashboard/app/api/webhooks/route.ts:68](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/webhooks/route.ts#L68) | Unresolved invocation target |
| 124 | `NEXT-ISR-001` | [dashboard/app/api/workers/route.ts:8](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api/workers/route.ts#L8) | Unresolved invocation target |
| 125 | `NEXT-ISR-001` | [dashboard/app/auth/callback/route.ts:9](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/auth/callback/route.ts#L9) | Unresolved invocation target |
| 126 | `NEXT-ISR-001` | [dashboard/app/site/\[domain\]/\[\[...sub\]\]/route.ts:13](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/site/%5Bdomain%5D/%5B%5B...sub%5D%5D/route.ts#L13) | Unresolved invocation target |
| 127 | `NEXT-LINK-001` | [dashboard/app/components/Navbar.tsx:223](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/components/Navbar.tsx#L223) | Cannot verify next/link#default href, as |
| 128 | `NEXT-LINK-001` | [dashboard/app/contacts/page.tsx:69](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/contacts/page.tsx#L69) | Cannot verify next/link#default href, as |
| 129 | `NEXT-LINK-001` | [dashboard/app/documentation/page.tsx:84](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/documentation/page.tsx#L84) | Cannot verify next/link#default href, as |
| 130 | `NEXT-LINK-001` | [dashboard/components/Sidebar.tsx:116](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/components/Sidebar.tsx#L116) | Cannot verify next/link#default href, as |
| 131 | `NEXT-RSC-001` | [dashboard/app/api-key-auth/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api-key-auth/page.tsx#L1) | Unresolved nested view calls |
| 132 | `NEXT-RSC-001` | [dashboard/app/api-reference/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/api-reference/page.tsx#L1) | Unresolved nested view calls |
| 133 | `NEXT-RSC-001` | [dashboard/app/bullmq-queue/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/bullmq-queue/page.tsx#L1) | Unresolved nested view calls |
| 134 | `NEXT-RSC-001` | [dashboard/app/ceo-bio/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/ceo-bio/page.tsx#L1) | Unresolved nested view calls |
| 135 | `NEXT-RSC-001` | [dashboard/app/contacts/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/contacts/page.tsx#L1) | Unresolved nested view calls |
| 136 | `NEXT-RSC-001` | [dashboard/app/delivery-tracking/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/delivery-tracking/page.tsx#L1) | Unresolved nested view calls |
| 137 | `NEXT-RSC-001` | [dashboard/app/documentation/domains/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/documentation/domains/page.tsx#L1) | Unresolved nested view calls |
| 138 | `NEXT-RSC-001` | [dashboard/app/documentation/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/documentation/page.tsx#L1) | Unresolved nested view calls |
| 139 | `NEXT-RSC-001` | [dashboard/app/documentation/webhooks/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/documentation/webhooks/page.tsx#L1) | Unresolved nested view calls |
| 140 | `NEXT-RSC-001` | [dashboard/app/help/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/help/page.tsx#L1) | Unresolved nested view calls |
| 141 | `NEXT-RSC-001` | [dashboard/app/layout.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/layout.tsx#L1) | Unresolved nested view calls |
| 142 | `NEXT-RSC-001` | [dashboard/app/overview/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/overview/page.tsx#L1) | Unresolved nested view calls |
| 143 | `NEXT-RSC-001` | [dashboard/app/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/page.tsx#L1) | Unresolved nested view calls |
| 144 | `NEXT-RSC-001` | [dashboard/app/privacy/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/privacy/page.tsx#L1) | Unresolved nested view calls |
| 145 | `NEXT-RSC-001` | [dashboard/app/rest-api/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/rest-api/page.tsx#L1) | Unresolved nested view calls |
| 146 | `NEXT-RSC-001` | [dashboard/app/self-hosted-setup/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/self-hosted-setup/page.tsx#L1) | Unresolved nested view calls |
| 147 | `NEXT-RSC-001` | [dashboard/app/self-hosted/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/self-hosted/page.tsx#L1) | Unresolved nested view calls |
| 148 | `NEXT-RSC-001` | [dashboard/app/sms/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/sms/page.tsx#L1) | Unresolved nested view calls |
| 149 | `NEXT-RSC-001` | [dashboard/app/smtp-relay/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/smtp-relay/page.tsx#L1) | Unresolved nested view calls |
| 150 | `NEXT-RSC-001` | [dashboard/app/support/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/support/page.tsx#L1) | Unresolved nested view calls |
| 151 | `NEXT-SCRIPT-001` | [dashboard/app/overview/settings/page.tsx:1](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/app/overview/settings/page.tsx#L1) | Unsupported view flow |
| 152 | `PG-002` | [src/database/db.ts:62](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L62) | Unresolved argument of pg#Pool |
| 153 | `PG-002` | [src/database/db.ts:177](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L177) | Unresolved argument of pg#Pool |
| 154 | `PG-002` | [src/database/db.ts:185](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L185) | Unresolved argument of pg#Pool |
| 155 | `PG-002` | [src/database/db.ts:188](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L188) | Unresolved argument of pg#Pool |
| 156 | `PG-002` | [src/database/db.ts:191](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L191) | Unresolved argument of pg#Pool |
| 157 | `PG-002` | [src/database/db.ts:194](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L194) | Unresolved argument of pg#Pool |
| 158 | `PG-002` | [src/database/db.ts:197](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L197) | Unresolved argument of pg#Pool |
| 159 | `PG-002` | [src/database/db.ts:200](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L200) | Unresolved argument of pg#Pool |
| 160 | `PG-002` | [src/database/db.ts:205](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L205) | Unresolved argument of pg#Pool |
| 161 | `PG-005` | [src/database/db.ts:62](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L62) | Unresolved argument of pg#Pool |
| 162 | `PG-005` | [src/database/db.ts:177](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L177) | Unresolved argument of pg#Pool |
| 163 | `PG-005` | [src/database/db.ts:185](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L185) | Unresolved argument of pg#Pool |
| 164 | `PG-005` | [src/database/db.ts:188](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L188) | Unresolved argument of pg#Pool |
| 165 | `PG-005` | [src/database/db.ts:191](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L191) | Unresolved argument of pg#Pool |
| 166 | `PG-005` | [src/database/db.ts:194](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L194) | Unresolved argument of pg#Pool |
| 167 | `PG-005` | [src/database/db.ts:197](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L197) | Unresolved argument of pg#Pool |
| 168 | `PG-005` | [src/database/db.ts:200](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L200) | Unresolved argument of pg#Pool |
| 169 | `PG-005` | [src/database/db.ts:205](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L205) | Unresolved argument of pg#Pool |
| 170 | `PG-006` | [src/database/db.ts:62](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L62) | Unresolved argument of pg#Pool |
| 171 | `PG-006` | [src/database/db.ts:177](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L177) | Unresolved argument of pg#Pool |
| 172 | `PG-006` | [src/database/db.ts:185](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L185) | Unresolved argument of pg#Pool |
| 173 | `PG-006` | [src/database/db.ts:188](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L188) | Unresolved argument of pg#Pool |
| 174 | `PG-006` | [src/database/db.ts:191](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L191) | Unresolved argument of pg#Pool |
| 175 | `PG-006` | [src/database/db.ts:194](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L194) | Unresolved argument of pg#Pool |
| 176 | `PG-006` | [src/database/db.ts:197](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L197) | Unresolved argument of pg#Pool |
| 177 | `PG-006` | [src/database/db.ts:200](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L200) | Unresolved argument of pg#Pool |
| 178 | `PG-006` | [src/database/db.ts:205](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L205) | Unresolved argument of pg#Pool |
| 179 | `PG-008` | [src/database/db.ts:62](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L62) | Cannot verify pg#Pool text |
| 180 | `PG-008` | [src/database/db.ts:177](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L177) | Cannot verify pg#Pool text |
| 181 | `PG-008` | [src/database/db.ts:185](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L185) | Cannot verify pg#Pool text |
| 182 | `PG-008` | [src/database/db.ts:188](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L188) | Cannot verify pg#Pool text |
| 183 | `PG-008` | [src/database/db.ts:191](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L191) | Cannot verify pg#Pool text |
| 184 | `PG-008` | [src/database/db.ts:194](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L194) | Cannot verify pg#Pool text |
| 185 | `PG-008` | [src/database/db.ts:197](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L197) | Cannot verify pg#Pool text |
| 186 | `PG-008` | [src/database/db.ts:200](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L200) | Cannot verify pg#Pool text |
| 187 | `PG-008` | [src/database/db.ts:205](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L205) | Cannot verify pg#Pool text |
| 188 | `PG-010` | [src/database/db.ts:62](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L62) | Unresolved argument of pg#Pool |
| 189 | `PG-010` | [src/database/db.ts:177](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L177) | Unresolved argument of pg#Pool |
| 190 | `PG-010` | [src/database/db.ts:185](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L185) | Unresolved argument of pg#Pool |
| 191 | `PG-010` | [src/database/db.ts:188](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L188) | Unresolved argument of pg#Pool |
| 192 | `PG-010` | [src/database/db.ts:191](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L191) | Unresolved argument of pg#Pool |
| 193 | `PG-010` | [src/database/db.ts:194](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L194) | Unresolved argument of pg#Pool |
| 194 | `PG-010` | [src/database/db.ts:197](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L197) | Unresolved argument of pg#Pool |
| 195 | `PG-010` | [src/database/db.ts:200](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L200) | Unresolved argument of pg#Pool |
| 196 | `PG-010` | [src/database/db.ts:205](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L205) | Unresolved argument of pg#Pool |
| 197 | `PG-019` | [src/database/db.ts:62](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L62) | Unresolved argument of pg#Pool |
| 198 | `PG-019` | [src/database/db.ts:177](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L177) | Unresolved argument of pg#Pool |
| 199 | `PG-019` | [src/database/db.ts:185](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L185) | Unresolved argument of pg#Pool |
| 200 | `PG-019` | [src/database/db.ts:188](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L188) | Unresolved argument of pg#Pool |
| 201 | `PG-019` | [src/database/db.ts:191](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L191) | Unresolved argument of pg#Pool |
| 202 | `PG-019` | [src/database/db.ts:194](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L194) | Unresolved argument of pg#Pool |
| 203 | `PG-019` | [src/database/db.ts:197](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L197) | Unresolved argument of pg#Pool |
| 204 | `PG-019` | [src/database/db.ts:200](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L200) | Unresolved argument of pg#Pool |
| 205 | `PG-019` | [src/database/db.ts:205](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/db.ts#L205) | Unresolved argument of pg#Pool |
| 206 | `SUPABASE-002` | [dashboard/lib/supabase/admin.ts:20](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/lib/supabase/admin.ts#L20) | Unresolved argument of @supabase/supabase-js#createClient |
| 207 | `SUPABASE-002` | [src/database/supabase.ts:31](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/supabase.ts#L31) | Unresolved argument of @supabase/supabase-js#createClient |
| 208 | `SUPABASE-003` | [dashboard/lib/supabase/admin.ts:20](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/dashboard/lib/supabase/admin.ts#L20) | Unresolved argument of @supabase/supabase-js#createClient |
| 209 | `SUPABASE-003` | [src/database/supabase.ts:31](https://github.com/maskedes/email-resending-service/blob/c85da65f8934fa54dd34032f49e25db860acc5ef/src/database/supabase.ts#L31) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 14.2.35, 16.5.1 | 0 | 305 | 151 | 945 |
| `express` | 4.22.3 | 0 | 0 | 0 | 192 |
| `react` | 18.3.1, 19.3.1 | 0 | 79 | 0 | 0 |
| `pg` | 8.22.0 | 0 | 0 | 54 | 18 |
| `helmet` | 7.2.0 | 0 | 0 | 0 | 14 |
| `@supabase/supabase-js` | 2.109.0, 2.111.0 | 0 | 2 | 4 | 0 |
| `bullmq` | 6.0.7 | 0 | 6 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 0 | 0 | 2 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 18.3.1, 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19, 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **392** | **209** | **1,171** |

<details>
<summary>Results by rule (64 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 3 | 0 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 3 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 19 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 108 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 6 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 4 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 54 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 1 | 0 | 251 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 68 | 0 | 16 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 2 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 252 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 30 | 0 | 90 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 2 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 8 | 20 | 32 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 33 | 0 | 16 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 53 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 53 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 1 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 58 | 4 | 13 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 43 | 0 | 17 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 1 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 60 | 20 | 36 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 53 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 94 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 57 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 2 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 2 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 9 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 9 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 9 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 9 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 0 | 9 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 9 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 9 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 9 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 30 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 48 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 2 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 2 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.22.3 (rules cover 5.x), `helmet` 7.2.0 (rules cover 9.x), `ioredis` 5.11.1 (rules cover 6.x), `next` 14.2.35 (rules cover 16.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.19 (rules cover 4.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/workers-types`, `@supabase/ssr`, `@tailwindcss/postcss`, `@types/bcryptjs`, `@types/cors`, `@types/express`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/uuid`, `@types/ws`, `autoprefixer`, `bcryptjs`, `chalk`, `commander`, `conf`, `country-codes-list`, `dotenv`, `embedded-postgres`, `express-rate-limit`, `ora`, `postcss`, `redis-memory-server`, `ts-node`, `ts-node-dev`, `typescript`, `uuid`, `wrangler`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/maskedes/email-resending-service.git
cd email-resending-service
git checkout c85da65f8934fa54dd34032f49e25db860acc5ef
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

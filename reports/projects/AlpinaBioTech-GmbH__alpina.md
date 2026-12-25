# AlpinaBioTech-GmbH/alpina

The scan reported no problems. 120 of the 1,769 checks stayed open.

| | |
|---|---|
| Project | [AlpinaBioTech-GmbH/alpina](https://github.com/AlpinaBioTech-GmbH/alpina) |
| Commit | [`073a82a`](https://github.com/AlpinaBioTech-GmbH/alpina/tree/073a82aca21d2db9ac4fbd7b15d7068edcad0058) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 242 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,769 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 433 | The code follows the rule |
| Open | 120 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,216 | The rule does not concern this place or the installed version |
| **Total** | **1,769** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AlpinaBioTech-GmbH__alpina.csv](AlpinaBioTech-GmbH__alpina.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 40 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 34 | It comes from other components or from a condition. |
| An export or result cannot be read | 20 | Another function builds it. |
| The call cannot be followed | 20 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **120** | |

<details>
<summary>All 120 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [src/app/(site)/\[\[...slug\]\]/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/%28site%29/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-FETCH-001` | [src/app/(site)/newsletter/\[slug\]/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/%28site%29/newsletter/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [src/app/(site)/newsletter/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/%28site%29/newsletter/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [src/app/admin/(dashboard)/admins/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/admins/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [src/app/admin/(dashboard)/articles/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/articles/page.tsx#L1) | Unsupported view flow |
| 6 | `NEXT-FETCH-001` | [src/app/admin/(dashboard)/assistant/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/assistant/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [src/app/admin/(dashboard)/conversations/\[id\]/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/conversations/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [src/app/admin/(dashboard)/conversations/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/conversations/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [src/app/admin/(dashboard)/feeds/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/feeds/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [src/app/admin/(dashboard)/library/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/library/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [src/app/admin/(dashboard)/newsletter/\[issueId\]/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/newsletter/%5BissueId%5D/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [src/app/admin/(dashboard)/newsletter/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/newsletter/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [src/app/admin/(dashboard)/newsletter/unsubscribers/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/newsletter/unsubscribers/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [src/app/admin/(dashboard)/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [src/app/admin/(dashboard)/submissions/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/submissions/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-FETCH-001` | [src/app/admin/(dashboard)/visitors/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/visitors/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-HANDLER-001` | [src/app/api/assistant/chat/route.ts:100](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/assistant/chat/route.ts#L100) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [src/app/api/auth/instagram/callback/route.ts:7](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/auth/instagram/callback/route.ts#L7) | Unresolved result flow for GET |
| 19 | `NEXT-HANDLER-001` | [src/app/api/auth/instagram/route.ts:8](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/auth/instagram/route.ts#L8) | Unresolved result flow for GET |
| 20 | `NEXT-HANDLER-001` | [src/app/api/auth/linkedin-member/callback/route.ts:12](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/auth/linkedin-member/callback/route.ts#L12) | Unresolved result flow for GET |
| 21 | `NEXT-HANDLER-001` | [src/app/api/auth/linkedin-member/route.ts:10](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/auth/linkedin-member/route.ts#L10) | Unresolved result flow for GET |
| 22 | `NEXT-HANDLER-001` | [src/app/api/auth/linkedin/callback/route.ts:7](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/auth/linkedin/callback/route.ts#L7) | Unresolved result flow for GET |
| 23 | `NEXT-HANDLER-001` | [src/app/api/auth/linkedin/route.ts:8](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/auth/linkedin/route.ts#L8) | Unresolved result flow for GET |
| 24 | `NEXT-HANDLER-001` | [src/app/api/auth/twitter-member/callback/route.ts:7](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/auth/twitter-member/callback/route.ts#L7) | Unresolved result flow for GET |
| 25 | `NEXT-HANDLER-001` | [src/app/api/auth/twitter-member/route.ts:10](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/auth/twitter-member/route.ts#L10) | Unresolved result flow for GET |
| 26 | `NEXT-HANDLER-001` | [src/app/api/auth/twitter/callback/route.ts:7](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/auth/twitter/callback/route.ts#L7) | Unresolved result flow for GET |
| 27 | `NEXT-HANDLER-001` | [src/app/api/auth/twitter/route.ts:8](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/auth/twitter/route.ts#L8) | Unresolved result flow for GET |
| 28 | `NEXT-HANDLER-001` | [src/app/api/cron/post-social/route.ts:29](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/cron/post-social/route.ts#L29) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [src/app/api/cron/send-newsletter/route.ts:26](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/cron/send-newsletter/route.ts#L26) | Unresolved result flow for GET |
| 30 | `NEXT-HANDLER-001` | [src/app/api/draft/route.ts:10](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/draft/route.ts#L10) | Unresolved result flow for GET |
| 31 | `NEXT-HANDLER-001` | [src/app/api/ig/slide/route.tsx:23](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/ig/slide/route.tsx#L23) | Unresolved result flow for GET |
| 32 | `NEXT-HANDLER-001` | [src/app/api/og/route.tsx:36](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/og/route.tsx#L36) | Unresolved result flow for GET |
| 33 | `NEXT-HANDLER-001` | [src/app/api/revalidate/route.ts:39](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/revalidate/route.ts#L39) | Unresolved result flow for POST |
| 34 | `NEXT-HANDLER-001` | [src/app/api/revalidate/route.ts:52](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/revalidate/route.ts#L52) | Unresolved result for GET |
| 35 | `NEXT-HANDLER-001` | [src/app/api/webhooks/resend/route.ts:38](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/webhooks/resend/route.ts#L38) | Unresolved result flow for POST |
| 36 | `NEXT-HANDLER-001` | [src/app/auth/callback/route.ts:10](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/auth/callback/route.ts#L10) | Unresolved result flow for GET |
| 37 | `NEXT-IMAGE-001` | [src/app/(site)/newsletter/\[slug\]/page.tsx:91](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/%28site%29/newsletter/%5Bslug%5D/page.tsx#L91) | Cannot verify next/image#default width, height |
| 38 | `NEXT-IMAGE-001` | [src/components/site/ArticleVideo.tsx:83](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/site/ArticleVideo.tsx#L83) | Cannot verify next/image#default width, height |
| 39 | `NEXT-IMAGE-001` | [src/components/site/DomainsMenu.tsx:120](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/site/DomainsMenu.tsx#L120) | Cannot verify next/image#default width, height |
| 40 | `NEXT-IMAGE-001` | [src/components/site/NewsList.tsx:137](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/site/NewsList.tsx#L137) | Cannot verify next/image#default width, height |
| 41 | `NEXT-IMAGE-001` | [src/components/site/NewsList.tsx:190](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/site/NewsList.tsx#L190) | Cannot verify next/image#default width, height |
| 42 | `NEXT-IMAGE-001` | [src/components/site/OptimizedImage.tsx:18](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/site/OptimizedImage.tsx#L18) | Cannot verify next/image#default width, height |
| 43 | `NEXT-IMAGE-001` | [src/components/site/SiteHeader.tsx:86](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/site/SiteHeader.tsx#L86) | Cannot verify next/image#default width, height |
| 44 | `NEXT-IMAGE-001` | [src/components/site/SiteHeader.tsx:97](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/site/SiteHeader.tsx#L97) | Cannot verify next/image#default width, height |
| 45 | `NEXT-IMAGE-001` | [src/components/storyblok/NewsArticle.tsx:97](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/storyblok/NewsArticle.tsx#L97) | Cannot verify next/image#default width, height |
| 46 | `NEXT-ISR-001` | [src/app/api/assistant/chat/route.ts:100](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/assistant/chat/route.ts#L100) | Unresolved invocation target |
| 47 | `NEXT-ISR-001` | [src/app/api/auth/instagram/callback/route.ts:7](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/auth/instagram/callback/route.ts#L7) | Unresolved invocation target |
| 48 | `NEXT-ISR-001` | [src/app/api/auth/instagram/route.ts:8](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/auth/instagram/route.ts#L8) | Unresolved invocation target |
| 49 | `NEXT-ISR-001` | [src/app/api/auth/linkedin-member/callback/route.ts:12](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/auth/linkedin-member/callback/route.ts#L12) | Unresolved invocation target |
| 50 | `NEXT-ISR-001` | [src/app/api/auth/linkedin-member/route.ts:10](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/auth/linkedin-member/route.ts#L10) | Unresolved invocation target |
| 51 | `NEXT-ISR-001` | [src/app/api/auth/linkedin/callback/route.ts:7](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/auth/linkedin/callback/route.ts#L7) | Unresolved invocation target |
| 52 | `NEXT-ISR-001` | [src/app/api/auth/linkedin/route.ts:8](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/auth/linkedin/route.ts#L8) | Unresolved invocation target |
| 53 | `NEXT-ISR-001` | [src/app/api/auth/twitter-member/callback/route.ts:7](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/auth/twitter-member/callback/route.ts#L7) | Unresolved invocation target |
| 54 | `NEXT-ISR-001` | [src/app/api/auth/twitter-member/route.ts:10](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/auth/twitter-member/route.ts#L10) | Unresolved invocation target |
| 55 | `NEXT-ISR-001` | [src/app/api/auth/twitter/callback/route.ts:7](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/auth/twitter/callback/route.ts#L7) | Unresolved invocation target |
| 56 | `NEXT-ISR-001` | [src/app/api/auth/twitter/route.ts:8](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/auth/twitter/route.ts#L8) | Unresolved invocation target |
| 57 | `NEXT-ISR-001` | [src/app/api/cron/post-social/route.ts:29](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/cron/post-social/route.ts#L29) | Unresolved invocation target |
| 58 | `NEXT-ISR-001` | [src/app/api/cron/send-newsletter/route.ts:26](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/cron/send-newsletter/route.ts#L26) | Unresolved invocation target |
| 59 | `NEXT-ISR-001` | [src/app/api/draft/route.ts:10](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/draft/route.ts#L10) | Unresolved invocation target |
| 60 | `NEXT-ISR-001` | [src/app/api/ig/slide/route.tsx:23](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/ig/slide/route.tsx#L23) | Unresolved invocation target |
| 61 | `NEXT-ISR-001` | [src/app/api/og/route.tsx:36](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/og/route.tsx#L36) | Unresolved invocation target |
| 62 | `NEXT-ISR-001` | [src/app/api/revalidate/route.ts:39](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/revalidate/route.ts#L39) | Unresolved invocation target |
| 63 | `NEXT-ISR-001` | [src/app/api/revalidate/route.ts:51](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/revalidate/route.ts#L51) | Unresolved invocation target |
| 64 | `NEXT-ISR-001` | [src/app/api/webhooks/resend/route.ts:38](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/api/webhooks/resend/route.ts#L38) | Unresolved invocation target |
| 65 | `NEXT-ISR-001` | [src/app/auth/callback/route.ts:10](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/auth/callback/route.ts#L10) | Unresolved invocation target |
| 66 | `NEXT-LINK-001` | [src/app/(site)/newsletter/\[slug\]/page.tsx:90](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/%28site%29/newsletter/%5Bslug%5D/page.tsx#L90) | Cannot verify next/link#default href, as |
| 67 | `NEXT-LINK-001` | [src/app/(site)/newsletter/\[slug\]/page.tsx:110](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/%28site%29/newsletter/%5Bslug%5D/page.tsx#L110) | Cannot verify next/link#default href, as |
| 68 | `NEXT-LINK-001` | [src/app/(site)/newsletter/\[slug\]/page.tsx:120](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/%28site%29/newsletter/%5Bslug%5D/page.tsx#L120) | Cannot verify next/link#default href, as |
| 69 | `NEXT-LINK-001` | [src/app/admin/(dashboard)/page.tsx:83](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/page.tsx#L83) | Cannot verify next/link#default href, as |
| 70 | `NEXT-LINK-001` | [src/components/admin/AdminNav.tsx:38](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/admin/AdminNav.tsx#L38) | Cannot verify next/link#default href, as |
| 71 | `NEXT-LINK-001` | [src/components/site/DomainsMenu.tsx:112](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/site/DomainsMenu.tsx#L112) | Cannot verify next/link#default href, as |
| 72 | `NEXT-LINK-001` | [src/components/site/HeroSection.tsx:143](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/site/HeroSection.tsx#L143) | Cannot verify next/link#default href, as |
| 73 | `NEXT-LINK-001` | [src/components/site/MobileNav.tsx:84](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/site/MobileNav.tsx#L84) | Cannot verify next/link#default href, as |
| 74 | `NEXT-LINK-001` | [src/components/site/MobileNav.tsx:97](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/site/MobileNav.tsx#L97) | Cannot verify next/link#default href, as |
| 75 | `NEXT-LINK-001` | [src/components/site/MobileNav.tsx:121](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/site/MobileNav.tsx#L121) | Cannot verify next/link#default href, as |
| 76 | `NEXT-LINK-001` | [src/components/site/NewsList.tsx:127](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/site/NewsList.tsx#L127) | Cannot verify next/link#default href, as |
| 77 | `NEXT-LINK-001` | [src/components/site/NewsList.tsx:179](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/site/NewsList.tsx#L179) | Cannot verify next/link#default href, as |
| 78 | `NEXT-LINK-001` | [src/components/site/SiteFooter.tsx:85](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/site/SiteFooter.tsx#L85) | Cannot verify next/link#default href, as |
| 79 | `NEXT-LINK-001` | [src/components/site/SiteFooter.tsx:116](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/site/SiteFooter.tsx#L116) | Cannot verify next/link#default href, as |
| 80 | `NEXT-LINK-001` | [src/components/site/SiteHeader.tsx:127](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/site/SiteHeader.tsx#L127) | Cannot verify next/link#default href, as |
| 81 | `NEXT-LINK-001` | [src/components/site/SiteHeader.tsx:150](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/site/SiteHeader.tsx#L150) | Cannot verify next/link#default href, as |
| 82 | `NEXT-LINK-001` | [src/components/storyblok/CtaBand.tsx:43](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/storyblok/CtaBand.tsx#L43) | Cannot verify next/link#default href, as |
| 83 | `NEXT-RSC-001` | [src/app/(site)/\[\[...slug\]\]/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/%28site%29/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 84 | `NEXT-RSC-001` | [src/app/(site)/newsletter/\[slug\]/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/%28site%29/newsletter/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 85 | `NEXT-RSC-001` | [src/app/(site)/newsletter/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/%28site%29/newsletter/page.tsx#L1) | Unresolved nested view calls |
| 86 | `NEXT-RSC-001` | [src/app/admin/(dashboard)/admins/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/admins/page.tsx#L1) | Unresolved nested view calls |
| 87 | `NEXT-RSC-001` | [src/app/admin/(dashboard)/articles/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/articles/page.tsx#L1) | Unsupported view flow |
| 88 | `NEXT-RSC-001` | [src/app/admin/(dashboard)/assistant/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/assistant/page.tsx#L1) | Unresolved nested view calls |
| 89 | `NEXT-RSC-001` | [src/app/admin/(dashboard)/conversations/\[id\]/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/conversations/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 90 | `NEXT-RSC-001` | [src/app/admin/(dashboard)/conversations/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/conversations/page.tsx#L1) | Unresolved nested view calls |
| 91 | `NEXT-RSC-001` | [src/app/admin/(dashboard)/feeds/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/feeds/page.tsx#L1) | Unresolved nested view calls |
| 92 | `NEXT-RSC-001` | [src/app/admin/(dashboard)/library/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/library/page.tsx#L1) | Unresolved nested view calls |
| 93 | `NEXT-RSC-001` | [src/app/admin/(dashboard)/newsletter/\[issueId\]/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/newsletter/%5BissueId%5D/page.tsx#L1) | Unresolved nested view calls |
| 94 | `NEXT-RSC-001` | [src/app/admin/(dashboard)/newsletter/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/newsletter/page.tsx#L1) | Unresolved nested view calls |
| 95 | `NEXT-RSC-001` | [src/app/admin/(dashboard)/newsletter/unsubscribers/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/newsletter/unsubscribers/page.tsx#L1) | Unresolved nested view calls |
| 96 | `NEXT-RSC-001` | [src/app/admin/(dashboard)/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/page.tsx#L1) | Unresolved nested view calls |
| 97 | `NEXT-RSC-001` | [src/app/admin/(dashboard)/submissions/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/submissions/page.tsx#L1) | Unresolved nested view calls |
| 98 | `NEXT-RSC-001` | [src/app/admin/(dashboard)/visitors/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/visitors/page.tsx#L1) | Unresolved nested view calls |
| 99 | `NEXT-SCRIPT-001` | [src/app/(site)/\[\[...slug\]\]/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/%28site%29/%5B%5B...slug%5D%5D/page.tsx#L1) | Unsupported view flow |
| 100 | `NEXT-SCRIPT-001` | [src/app/admin/(dashboard)/articles/page.tsx:1](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/admin/%28dashboard%29/articles/page.tsx#L1) | Unsupported view flow |
| 101 | `PG-004` | [scripts/migrate.ts:94](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/scripts/migrate.ts#L94) | Unresolved condition argument of pg#Client |
| 102 | `PG-006` | [scripts/migrate.ts:94](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/scripts/migrate.ts#L94) | Unresolved argument of pg#Client |
| 103 | `PG-008` | [scripts/migrate.ts:94](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/scripts/migrate.ts#L94) | Cannot verify pg#Client text |
| 104 | `PG-010` | [scripts/migrate.ts:94](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/scripts/migrate.ts#L94) | Unresolved condition argument of pg#Client |
| 105 | `PG-011` | [scripts/migrate.ts:85](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/scripts/migrate.ts#L85) | Cannot verify pg#Client sslnegotiation |
| 106 | `PG-014` | [scripts/migrate.ts:85](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/scripts/migrate.ts#L85) | Cannot verify pg#Client ssl |
| 107 | `REACT-DOM-003` | [src/components/site/DomainsMenu.tsx:79](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/components/site/DomainsMenu.tsx#L79) | A condition decides whether react-dom#createPortal runs |
| 108 | `RESEND-004` | [scripts/setup-newsletter.ts:20](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/scripts/setup-newsletter.ts#L20) | Unresolved argument of resend#Resend |
| 109 | `RESEND-004` | [src/app/actions/contact.ts:82](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/actions/contact.ts#L82) | A condition decides whether resend#Resend runs |
| 110 | `RESEND-004` | [src/lib/newsletter/resend.ts:12](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/lib/newsletter/resend.ts#L12) | Unresolved argument of resend#Resend |
| 111 | `RESEND-005` | [src/app/actions/contact.ts:88](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/actions/contact.ts#L88) | A condition decides whether resend#Resend runs |
| 112 | `RESEND-005` | [src/app/actions/contact.ts:89](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/app/actions/contact.ts#L89) | A condition decides whether resend#Resend runs |
| 113 | `RESEND-007` | [scripts/setup-newsletter.ts:87](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/scripts/setup-newsletter.ts#L87) | A condition decides whether resend#Resend runs |
| 114 | `RESEND-010` | [scripts/setup-newsletter.ts:80](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/scripts/setup-newsletter.ts#L80) | A condition decides whether resend#Resend runs |
| 115 | `SUPABASE-002` | [scripts/backfill-newsletter-contacts.ts:19](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/scripts/backfill-newsletter-contacts.ts#L19) | Unresolved argument of @supabase/supabase-js#createClient |
| 116 | `SUPABASE-002` | [scripts/sync-kb.ts:95](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/scripts/sync-kb.ts#L95) | Unresolved argument of @supabase/supabase-js#createClient |
| 117 | `SUPABASE-002` | [src/lib/supabase/service.ts:19](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/lib/supabase/service.ts#L19) | Unresolved argument of @supabase/supabase-js#createClient |
| 118 | `SUPABASE-003` | [scripts/backfill-newsletter-contacts.ts:19](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/scripts/backfill-newsletter-contacts.ts#L19) | Unresolved argument of @supabase/supabase-js#createClient |
| 119 | `SUPABASE-003` | [scripts/sync-kb.ts:95](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/scripts/sync-kb.ts#L95) | Unresolved argument of @supabase/supabase-js#createClient |
| 120 | `SUPABASE-003` | [src/lib/supabase/service.ts:19](https://github.com/AlpinaBioTech-GmbH/alpina/blob/073a82aca21d2db9ac4fbd7b15d7068edcad0058/src/lib/supabase/service.ts#L19) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.9 | 0 | 291 | 100 | 1,175 |
| `pg` | 8.22.0 | 0 | 51 | 6 | 9 |
| `react` | 19.2.4 | 0 | 45 | 0 | 0 |
| `zod` | 4.4.3 | 0 | 34 | 0 | 0 |
| `@anthropic-ai/sdk` | 0.105.0 | 0 | 0 | 0 | 32 |
| `@supabase/supabase-js` | 2.108.2 | 0 | 3 | 6 | 0 |
| `resend` | 6.14.0 | 0 | 2 | 7 | 0 |
| `react-hook-form` | 7.80.0 | 0 | 7 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 1 | 0 |
| `tailwindcss` | 4.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **433** | **120** | **1,216** |

<details>
<summary>Results by rule (70 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 0 | 2 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 2 |
| [`ANTHROPIC-003`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7902-L7908) | 0 | 0 | 0 | 7 |
| [`ANTHROPIC-004`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7811-L7827) | 0 | 0 | 0 | 7 |
| [`ANTHROPIC-005`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7830-L7900) | 0 | 0 | 0 | 7 |
| [`ANTHROPIC-006`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L385-L397) | 0 | 0 | 0 | 7 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 41 | 0 | 496 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 40 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 537 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 46 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 7 | 16 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 17 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 20 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 9 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 20 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 36 | 17 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 24 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REVALIDATE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 119 | 16 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 20 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 43 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 2 | 21 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 7 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 6 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 7 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 6 | 1 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 3 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 1 | 3 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 4 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 5 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 7 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 2 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 6 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 13 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 20 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 2 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 3 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 0 | 2 | 0 |
| [`RESEND-007`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contacts/contacts.ts#L133-L167) | 0 | 0 | 1 | 0 |
| [`RESEND-010`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contacts/contacts.ts#L61-L92) | 0 | 0 | 1 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 1 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 1 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 1 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 1 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 1 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 3 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 3 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 7 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 22 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.105.0 (rules cover 1.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 37 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@phosphor-icons/react`, `@storyblok/react`, `@supabase/ssr`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@types/node`, `@types/pg`, `@types/pngjs`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `dotenv`, `eslint`, `eslint-config-next`, `gray-matter`, `hls.js`, `jpeg-js`, `lucide-react`, `mammoth`, `media-chrome`, `next-themes`, `pngjs`, `radix-ui`, `react-markdown`, `remark-gfm`, `shadcn`, `sharp`, `sonner`, `storyblok`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`, `ua-parser-js`, `unpdf`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AlpinaBioTech-GmbH/alpina.git
cd alpina
git checkout 073a82aca21d2db9ac4fbd7b15d7068edcad0058
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# AngelParadaP/ChangeBook

The scan reported no problems. 73 of the 2,102 checks stayed open.

| | |
|---|---|
| Project | [AngelParadaP/ChangeBook](https://github.com/AngelParadaP/ChangeBook) |
| Commit | [`6455a1c`](https://github.com/AngelParadaP/ChangeBook/tree/6455a1ceaccb303c540b74279b17560519942780) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 212 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,102 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,249 | The code follows the rule |
| Open | 73 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 780 | The rule does not concern this place or the installed version |
| **Total** | **2,102** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AngelParadaP__ChangeBook.csv](AngelParadaP__ChangeBook.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 45 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 10 | It comes from other components or from a condition. |
| An export or result cannot be read | 10 | Another function builds it. |
| The code may not run | 6 | It depends on a condition that the source does not settle. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **73** | |

<details>
<summary>All 73 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-015` | [app/(dashboard)/communities/\[id\]/CommunityDetailClient.tsx:768](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/%28dashboard%29/communities/%5Bid%5D/CommunityDetailClient.tsx#L768) | Unresolved argument of date-fns#formatDistanceToNow |
| 2 | `DATEFNS-015` | [app/(dashboard)/communities/\[id\]/posts/\[postId\]/PostDetailClient.tsx:99](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/%28dashboard%29/communities/%5Bid%5D/posts/%5BpostId%5D/PostDetailClient.tsx#L99) | Unresolved argument of date-fns#formatDistanceToNow |
| 3 | `DATEFNS-015` | [app/(dashboard)/communities/\[id\]/posts/\[postId\]/PostDetailClient.tsx:417](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/%28dashboard%29/communities/%5Bid%5D/posts/%5BpostId%5D/PostDetailClient.tsx#L417) | Unresolved argument of date-fns#formatDistanceToNow |
| 4 | `DATEFNS-015` | [components/community/BookRecommendationSidebar.tsx:464](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/components/community/BookRecommendationSidebar.tsx#L464) | Unresolved argument of date-fns#formatDistanceToNow |
| 5 | `DATEFNS-015` | [components/community/PostCard.tsx:109](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/components/community/PostCard.tsx#L109) | Unresolved argument of date-fns#formatDistanceToNow |
| 6 | `DRIZZLE-005` | [server/actions/communities/getRecommendedCommunities.ts:46](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/communities/getRecommendedCommunities.ts#L46) | Unresolved argument of drizzle-orm#sql.join |
| 7 | `DRIZZLE-005` | [server/actions/feed/getCommunityRecommendationLog.ts:56](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/feed/getCommunityRecommendationLog.ts#L56) | Unresolved argument of drizzle-orm#sql.join |
| 8 | `DRIZZLE-006` | [app/api/cron/exchanges/route.ts:154](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/api/cron/exchanges/route.ts#L154) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 9 | `DRIZZLE-006` | [server/actions/admin/adminActions.ts:130](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/admin/adminActions.ts#L130) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 10 | `DRIZZLE-006` | [server/actions/admin/adminActions.ts:135](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/admin/adminActions.ts#L135) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 11 | `DRIZZLE-006` | [server/actions/books/updateBook.ts:89](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/books/updateBook.ts#L89) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 12 | `DRIZZLE-006` | [server/actions/chat/getMessages.ts:53](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/chat/getMessages.ts#L53) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 13 | `DRIZZLE-006` | [server/actions/communities/manageCommunity.ts:115](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/communities/manageCommunity.ts#L115) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 14 | `DRIZZLE-006` | [server/actions/communities/moderation.ts:175](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/communities/moderation.ts#L175) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 15 | `DRIZZLE-006` | [server/actions/communities/togglePostLike.ts:26](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/communities/togglePostLike.ts#L26) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 16 | `DRIZZLE-006` | [server/actions/communities/togglePostLike.ts:37](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/communities/togglePostLike.ts#L37) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 17 | `DRIZZLE-006` | [server/actions/exchanges/updateExchange.ts:162](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/exchanges/updateExchange.ts#L162) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 18 | `DRIZZLE-006` | [server/actions/exchanges/updateExchange.ts:186](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/exchanges/updateExchange.ts#L186) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 19 | `DRIZZLE-006` | [server/actions/exchanges/updateExchange.ts:287](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/exchanges/updateExchange.ts#L287) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 20 | `DRIZZLE-006` | [server/actions/friends/index.ts:83](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/friends/index.ts#L83) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 21 | `DRIZZLE-006` | [server/actions/support/supportActions.ts:165](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/support/supportActions.ts#L165) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 22 | `DRIZZLE-006` | [server/actions/support/supportActions.ts:167](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/support/supportActions.ts#L167) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 23 | `DRIZZLE-006` | [server/actions/user/updateUserProfile.ts:119](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/user/updateUserProfile.ts#L119) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 24 | `DRIZZLE-008` | [server/actions/communities/getRecommendedCommunities.ts:79](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/communities/getRecommendedCommunities.ts#L79) | Unresolved argument of drizzle-orm#sql.raw |
| 25 | `DRIZZLE-008` | [server/actions/communities/getRecommendedCommunities.ts:146](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/communities/getRecommendedCommunities.ts#L146) | Unresolved argument of drizzle-orm#sql.raw |
| 26 | `DRIZZLE-008` | [server/actions/feed/getCommunityRecommendationLog.ts:82](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/feed/getCommunityRecommendationLog.ts#L82) | Unresolved argument of drizzle-orm#sql.raw |
| 27 | `DRIZZLE-008` | [server/actions/feed/getCommunityRecommendationLog.ts:133](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/feed/getCommunityRecommendationLog.ts#L133) | Unresolved argument of drizzle-orm#sql.raw |
| 28 | `DRIZZLE-008` | [server/actions/feed/getPersonalizedFeed.ts:65](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/feed/getPersonalizedFeed.ts#L65) | Unresolved argument of drizzle-orm#sql.raw |
| 29 | `DRIZZLE-008` | [server/actions/feed/getPersonalizedFeed.ts:83](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/feed/getPersonalizedFeed.ts#L83) | Unresolved argument of drizzle-orm#sql.raw |
| 30 | `DRIZZLE-008` | [server/actions/feed/getPersonalizedFeed.ts:154](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/feed/getPersonalizedFeed.ts#L154) | Unresolved argument of drizzle-orm#sql.raw |
| 31 | `DRIZZLE-008` | [server/actions/feed/getRecommendationLog.ts:78](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/feed/getRecommendationLog.ts#L78) | Unresolved argument of drizzle-orm#sql.raw |
| 32 | `DRIZZLE-008` | [server/actions/feed/getRecommendationLog.ts:133](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/feed/getRecommendationLog.ts#L133) | Unresolved argument of drizzle-orm#sql.raw |
| 33 | `DRIZZLE-018` | [app/api/cron/exchanges/route.ts:234](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/api/cron/exchanges/route.ts#L234) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 34 | `DRIZZLE-018` | [app/api/cron/exchanges/route.ts:266](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/api/cron/exchanges/route.ts#L266) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 35 | `DRIZZLE-018` | [server/actions/admin/adminActions.ts:147](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/admin/adminActions.ts#L147) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 36 | `DRIZZLE-018` | [server/actions/communities/togglePostLike.ts:33](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/communities/togglePostLike.ts#L33) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 37 | `DRIZZLE-018` | [server/actions/exchanges/updateExchange.ts:203](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/exchanges/updateExchange.ts#L203) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 38 | `DRIZZLE-018` | [server/actions/friends/index.ts:88](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/server/actions/friends/index.ts#L88) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 39 | `NEXT-ACTION-001` | [lib/pusher-client.ts:9](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/lib/pusher-client.ts#L9) | Conditional module reachability |
| 40 | `NEXT-ACTION-001` | [lib/pusher-client.ts:22](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/lib/pusher-client.ts#L22) | Conditional module reachability |
| 41 | `NEXT-ACTION-001` | [lib/pusher.ts:5](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/lib/pusher.ts#L5) | Conditional module reachability |
| 42 | `NEXT-CACHE-001` | [lib/pusher-client.ts:9](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/lib/pusher-client.ts#L9) | Conditional module reachability |
| 43 | `NEXT-CACHE-001` | [lib/pusher-client.ts:22](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/lib/pusher-client.ts#L22) | Conditional module reachability |
| 44 | `NEXT-CACHE-001` | [lib/pusher.ts:5](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/lib/pusher.ts#L5) | Conditional module reachability |
| 45 | `NEXT-FETCH-001` | [app/(dashboard)/admin/page.tsx:1](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/%28dashboard%29/admin/page.tsx#L1) | Unresolved nested view calls |
| 46 | `NEXT-FETCH-001` | [app/(dashboard)/admin/support/page.tsx:1](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/%28dashboard%29/admin/support/page.tsx#L1) | Unresolved nested view calls |
| 47 | `NEXT-FETCH-001` | [app/(dashboard)/communities/page.tsx:1](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/%28dashboard%29/communities/page.tsx#L1) | Unresolved nested view calls |
| 48 | `NEXT-FETCH-001` | [app/(dashboard)/profile/page.tsx:1](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/%28dashboard%29/profile/page.tsx#L1) | Unresolved nested view calls |
| 49 | `NEXT-FETCH-001` | [app/(dashboard)/support/\[ticketId\]/page.tsx:1](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/%28dashboard%29/support/%5BticketId%5D/page.tsx#L1) | Unresolved nested view calls |
| 50 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:107](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/api/auth/%5B...nextauth%5D/route.ts#L107) | Unresolved entry GET |
| 51 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:107](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/api/auth/%5B...nextauth%5D/route.ts#L107) | Unresolved entry POST |
| 52 | `NEXT-HANDLER-001` | [app/api/cron/exchanges/route.ts:10](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/api/cron/exchanges/route.ts#L10) | Unresolved result flow for GET |
| 53 | `NEXT-HANDLER-001` | [app/api/support/guest-ticket/route.ts:13](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/api/support/guest-ticket/route.ts#L13) | Unresolved result flow for POST |
| 54 | `NEXT-HANDLER-001` | [app/api/uploadthing/route.ts:4](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/api/uploadthing/route.ts#L4) | Unresolved entry GET |
| 55 | `NEXT-HANDLER-001` | [app/api/uploadthing/route.ts:4](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/api/uploadthing/route.ts#L4) | Unresolved entry POST |
| 56 | `NEXT-IMAGE-001` | [components/chat/ChatBubble.tsx:188](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/components/chat/ChatBubble.tsx#L188) | Cannot verify next/image#default width, height |
| 57 | `NEXT-IMAGE-001` | [components/chat/ChatInput.tsx:167](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/components/chat/ChatInput.tsx#L167) | Cannot verify next/image#default width, height |
| 58 | `NEXT-IMAGE-001` | [components/community/PostCard.tsx:103](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/components/community/PostCard.tsx#L103) | Cannot verify next/image#default width, height |
| 59 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:107](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/api/auth/%5B...nextauth%5D/route.ts#L107) | Unresolved entry GET |
| 60 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:107](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/api/auth/%5B...nextauth%5D/route.ts#L107) | Unresolved entry POST |
| 61 | `NEXT-ISR-001` | [app/api/cron/exchanges/route.ts:10](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/api/cron/exchanges/route.ts#L10) | Unsupported invocation path |
| 62 | `NEXT-ISR-001` | [app/api/support/guest-ticket/route.ts:13](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/api/support/guest-ticket/route.ts#L13) | Unsupported invocation path |
| 63 | `NEXT-ISR-001` | [app/api/uploadthing/route.ts:4](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/api/uploadthing/route.ts#L4) | Unresolved entry GET |
| 64 | `NEXT-ISR-001` | [app/api/uploadthing/route.ts:4](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/api/uploadthing/route.ts#L4) | Unresolved entry POST |
| 65 | `NEXT-LINK-001` | [components/layout/Sidebar.tsx:186](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/components/layout/Sidebar.tsx#L186) | Cannot verify next/link#default href, as |
| 66 | `NEXT-RSC-001` | [app/(dashboard)/admin/page.tsx:1](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/%28dashboard%29/admin/page.tsx#L1) | Unresolved nested view calls |
| 67 | `NEXT-RSC-001` | [app/(dashboard)/admin/support/page.tsx:1](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/%28dashboard%29/admin/support/page.tsx#L1) | Unresolved nested view calls |
| 68 | `NEXT-RSC-001` | [app/(dashboard)/communities/page.tsx:1](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/%28dashboard%29/communities/page.tsx#L1) | Unresolved nested view calls |
| 69 | `NEXT-RSC-001` | [app/(dashboard)/profile/page.tsx:1](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/%28dashboard%29/profile/page.tsx#L1) | Unresolved nested view calls |
| 70 | `NEXT-RSC-001` | [app/(dashboard)/support/\[ticketId\]/page.tsx:1](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/%28dashboard%29/support/%5BticketId%5D/page.tsx#L1) | Unresolved nested view calls |
| 71 | `NEXTAUTH-002` | [app/api/auth/\[...nextauth\]/route.ts:106](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/app/api/auth/%5B...nextauth%5D/route.ts#L106) | Cannot verify next-auth#default providers |
| 72 | `NEXTAUTH-003` | [proxy.ts:9](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/proxy.ts#L9) | Cannot verify next-auth/jwt#getToken req |
| 73 | `RESEND-004` | [lib/email.ts:3](https://github.com/AngelParadaP/ChangeBook/blob/6455a1ceaccb303c540b74279b17560519942780/lib/email.ts#L3) | Unresolved argument of resend#Resend |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.4 | 0 | 322 | 32 | 780 |
| `drizzle-orm` | 0.45.2 | 0 | 663 | 33 | 0 |
| `react` | 19.2.3 | 0 | 195 | 0 | 0 |
| `next-auth` | 4.24.14 | 0 | 51 | 2 | 0 |
| `zod` | 4.4.3 | 0 | 13 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 5 | 0 |
| `resend` | 6.12.3 | 0 | 4 | 1 | 0 |
| `react-dom` | 19.2.3 | 0 | 1 | 0 | 0 |
| `pg` | 8.20.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,249** | **73** | **780** |

<details>
<summary>Results by rule (55 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 5 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 25 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 2 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 22 | 16 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 9 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 496 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 34 | 6 | 0 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 0 | 55 | 0 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 28 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 102 | 3 | 245 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 31 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 3 | 347 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 36 | 0 | 26 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 8 | 5 | 18 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 20 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 6 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 3 | 46 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 6 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 43 | 1 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 2 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 31 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REDIRECT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L91-L108) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 44 | 5 | 18 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 6 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 35 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 30 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 1 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 50 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 77 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 8 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 108 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 2 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 10 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `pg`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 29 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@neondatabase/serverless`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@tiptap/extension-link`, `@tiptap/extension-placeholder`, `@tiptap/extension-underline`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/uuid`, `@uploadthing/react`, `bcryptjs`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-config-next`, `lucide-react`, `next-themes`, `pusher`, `pusher-js`, `rope-sequence`, `typescript`, `uploadthing`, `usehooks-ts`, `uuid`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AngelParadaP/ChangeBook.git
cd ChangeBook
git checkout 6455a1ceaccb303c540b74279b17560519942780
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

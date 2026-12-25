# sanidhyy/yt-clone

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [sanidhyy/yt-clone](https://github.com/sanidhyy/yt-clone), "AI-Powered YouTube Clone using Next.js 15 and Mux." |
| Commit | [`11b039a`](https://github.com/sanidhyy/yt-clone/tree/11b039a4cb813096608ba6d0d8e40bc9c38d25b0) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 188 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,780 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 666 | The code follows the rule |
| Open | 155 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 958 | The rule does not concern this place or the installed version |
| **Total** | **1,780** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [sanidhyy__yt-clone.csv](sanidhyy__yt-clone.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `CLERK-NEXT-005`, 1 place

| | |
|---|---|
| Rule | `CLERK-NEXT-005` ([source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/routeMatcher.ts#L26-L42)) |
| Severity | Warning |
| Library | `@clerk/nextjs` 7.9.7 |
| Review | Confirmed by reading the code |

**Problem.** createRouteMatcher() is deprecated since 7.5.14: it emits a deprecation warning and middleware-based path matching can diverge from how Next.js routes requests.

**Fix.** Move the auth check into each page, layout, Route Handler or Server Action that accesses protected data.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 98 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 30 | It comes from other components or from a condition. |
| An export or result cannot be read | 15 | Another function builds it. |
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 3 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **155** | |

<details>
<summary>All 155 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/modules/studio/ui/components/videos-section-row.tsx:85](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/studio/ui/components/videos-section-row.tsx#L85) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-015` | [src/modules/comments/ui/components/comment-item.tsx:88](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/comments/ui/components/comment-item.tsx#L88) | Unresolved argument of date-fns#formatDistanceToNow |
| 3 | `DRIZZLE-006` | [src/app/api/uploadthing/core.ts:35](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/uploadthing/core.ts#L35) | A condition decides whether drizzle-orm/neon-http#drizzle runs |
| 4 | `DRIZZLE-006` | [src/app/api/uploadthing/core.ts:71](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/uploadthing/core.ts#L71) | A condition decides whether drizzle-orm/neon-http#drizzle runs |
| 5 | `DRIZZLE-006` | [src/app/api/videos/webhook/route.ts:34](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/videos/webhook/route.ts#L34) | A condition decides whether drizzle-orm/neon-http#drizzle runs |
| 6 | `DRIZZLE-006` | [src/app/api/videos/workflows/thumbnail/route.ts:54](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/videos/workflows/thumbnail/route.ts#L54) | A condition decides whether drizzle-orm/neon-http#drizzle runs |
| 7 | `DRIZZLE-006` | [src/modules/videos/server/procedures.ts:437](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L437) | A condition decides whether drizzle-orm/neon-http#drizzle runs |
| 8 | `DRIZZLE-009` | [src/app/api/users/webhook/route.ts:34](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/users/webhook/route.ts#L34) | Cannot verify drizzle-orm/neon-http#drizzle target, set |
| 9 | `NEXT-FETCH-001` | [src/app/(home)/feed/subscriptions/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/feed/subscriptions/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [src/app/(home)/feed/trending/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/feed/trending/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [src/app/(home)/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [src/app/(home)/playlists/\[playlistId\]/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/playlists/%5BplaylistId%5D/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [src/app/(home)/playlists/history/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/playlists/history/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [src/app/(home)/playlists/liked/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/playlists/liked/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [src/app/(home)/playlists/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/playlists/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-FETCH-001` | [src/app/(home)/search/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/search/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-FETCH-001` | [src/app/(home)/subscriptions/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/subscriptions/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-FETCH-001` | [src/app/(home)/users/\[userId\]/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/users/%5BuserId%5D/page.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-FETCH-001` | [src/app/(home)/videos/\[videoId\]/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/videos/%5BvideoId%5D/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-FETCH-001` | [src/app/(studio)/studio/ai/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28studio%29/studio/ai/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-FETCH-001` | [src/app/(studio)/studio/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28studio%29/studio/page.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-FETCH-001` | [src/app/(studio)/studio/videos/\[videoId\]/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28studio%29/studio/videos/%5BvideoId%5D/page.tsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-HANDLER-001` | [src/app/(home)/users/current/route.ts:10](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/users/current/route.ts#L10) | Unresolved result flow for GET |
| 25 | `NEXT-HANDLER-001` | [src/app/api/trpc/\[trpc\]/route.ts:9](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/trpc/%5Btrpc%5D/route.ts#L9) | Unresolved result for GET |
| 26 | `NEXT-HANDLER-001` | [src/app/api/trpc/\[trpc\]/route.ts:9](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/trpc/%5Btrpc%5D/route.ts#L9) | Unresolved result for POST |
| 27 | `NEXT-HANDLER-001` | [src/app/api/uploadthing/route.ts:5](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/uploadthing/route.ts#L5) | Unresolved entry GET |
| 28 | `NEXT-HANDLER-001` | [src/app/api/uploadthing/route.ts:5](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/uploadthing/route.ts#L5) | Unresolved entry POST |
| 29 | `NEXT-HANDLER-001` | [src/app/api/users/webhook/route.ts:11](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/users/webhook/route.ts#L11) | Unresolved result flow for POST |
| 30 | `NEXT-HANDLER-001` | [src/app/api/videos/webhook/route.ts:14](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/videos/webhook/route.ts#L14) | Unresolved result flow for POST |
| 31 | `NEXT-HANDLER-001` | [src/app/api/videos/workflows/description/route.ts:16](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/videos/workflows/description/route.ts#L16) | Unresolved entry POST |
| 32 | `NEXT-HANDLER-001` | [src/app/api/videos/workflows/thumbnail/route.ts:17](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/videos/workflows/thumbnail/route.ts#L17) | Unresolved entry POST |
| 33 | `NEXT-HANDLER-001` | [src/app/api/videos/workflows/title/route.ts:16](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/videos/workflows/title/route.ts#L16) | Unresolved entry POST |
| 34 | `NEXT-ISR-001` | [src/app/(home)/users/current/route.ts:10](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/users/current/route.ts#L10) | Unresolved invocation target |
| 35 | `NEXT-ISR-001` | [src/app/api/uploadthing/route.ts:5](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/uploadthing/route.ts#L5) | Unresolved entry GET |
| 36 | `NEXT-ISR-001` | [src/app/api/uploadthing/route.ts:5](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/uploadthing/route.ts#L5) | Unresolved entry POST |
| 37 | `NEXT-ISR-001` | [src/app/api/users/webhook/route.ts:11](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/users/webhook/route.ts#L11) | Unsupported invocation path |
| 38 | `NEXT-ISR-001` | [src/app/api/videos/webhook/route.ts:14](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/videos/webhook/route.ts#L14) | Unresolved invocation target |
| 39 | `NEXT-ISR-001` | [src/app/api/videos/workflows/description/route.ts:16](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/videos/workflows/description/route.ts#L16) | Unresolved entry POST |
| 40 | `NEXT-ISR-001` | [src/app/api/videos/workflows/thumbnail/route.ts:17](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/videos/workflows/thumbnail/route.ts#L17) | Unresolved entry POST |
| 41 | `NEXT-ISR-001` | [src/app/api/videos/workflows/title/route.ts:16](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/api/videos/workflows/title/route.ts#L16) | Unresolved entry POST |
| 42 | `NEXT-LINK-001` | [src/modules/home/ui/components/home-sidebar/main-items.tsx:58](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/home/ui/components/home-sidebar/main-items.tsx#L58) | Cannot verify next/link#default href, as |
| 43 | `NEXT-LINK-001` | [src/modules/home/ui/components/home-sidebar/personal-items.tsx:63](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/home/ui/components/home-sidebar/personal-items.tsx#L63) | Cannot verify next/link#default href, as |
| 44 | `NEXT-RSC-001` | [src/app/(home)/feed/subscriptions/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/feed/subscriptions/page.tsx#L1) | Unresolved nested view calls |
| 45 | `NEXT-RSC-001` | [src/app/(home)/feed/trending/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/feed/trending/page.tsx#L1) | Unresolved nested view calls |
| 46 | `NEXT-RSC-001` | [src/app/(home)/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/page.tsx#L1) | Unresolved nested view calls |
| 47 | `NEXT-RSC-001` | [src/app/(home)/playlists/\[playlistId\]/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/playlists/%5BplaylistId%5D/page.tsx#L1) | Unresolved nested view calls |
| 48 | `NEXT-RSC-001` | [src/app/(home)/playlists/history/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/playlists/history/page.tsx#L1) | Unresolved nested view calls |
| 49 | `NEXT-RSC-001` | [src/app/(home)/playlists/liked/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/playlists/liked/page.tsx#L1) | Unresolved nested view calls |
| 50 | `NEXT-RSC-001` | [src/app/(home)/playlists/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/playlists/page.tsx#L1) | Unresolved nested view calls |
| 51 | `NEXT-RSC-001` | [src/app/(home)/search/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/search/page.tsx#L1) | Unresolved nested view calls |
| 52 | `NEXT-RSC-001` | [src/app/(home)/subscriptions/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/subscriptions/page.tsx#L1) | Unresolved nested view calls |
| 53 | `NEXT-RSC-001` | [src/app/(home)/users/\[userId\]/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/users/%5BuserId%5D/page.tsx#L1) | Unresolved nested view calls |
| 54 | `NEXT-RSC-001` | [src/app/(home)/videos/\[videoId\]/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28home%29/videos/%5BvideoId%5D/page.tsx#L1) | Unresolved nested view calls |
| 55 | `NEXT-RSC-001` | [src/app/(studio)/studio/ai/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28studio%29/studio/ai/page.tsx#L1) | Unresolved nested view calls |
| 56 | `NEXT-RSC-001` | [src/app/(studio)/studio/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28studio%29/studio/page.tsx#L1) | Unresolved nested view calls |
| 57 | `NEXT-RSC-001` | [src/app/(studio)/studio/videos/\[videoId\]/page.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/%28studio%29/studio/videos/%5BvideoId%5D/page.tsx#L1) | Unresolved nested view calls |
| 58 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 59 | `RHF-001` | [src/components/ui/form.tsx:38](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller render |
| 60 | `RHF-010` | [src/components/ui/form.tsx:38](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller name |
| 61 | `TQ-QUERY-002` | [src/trpc/client.tsx:53](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/trpc/client.tsx#L53) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 62 | `TRPC-009` | [src/trpc/init.ts:19](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/trpc/init.ts#L19) | Cannot verify @trpc/server#initTRPC.context transformer |
| 63 | `TRPC-010` | [src/modules/comments/server/procedures.ts:22](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/comments/server/procedures.ts#L22) | A condition decides whether @trpc/server#TRPCError runs |
| 64 | `TRPC-010` | [src/modules/comments/server/procedures.ts:26](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/comments/server/procedures.ts#L26) | A condition decides whether @trpc/server#TRPCError runs |
| 65 | `TRPC-010` | [src/modules/playlists/server/procedures.ts:37](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L37) | A condition decides whether @trpc/server#TRPCError runs |
| 66 | `TRPC-010` | [src/modules/playlists/server/procedures.ts:41](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L41) | A condition decides whether @trpc/server#TRPCError runs |
| 67 | `TRPC-010` | [src/modules/playlists/server/procedures.ts:48](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L48) | A condition decides whether @trpc/server#TRPCError runs |
| 68 | `TRPC-010` | [src/modules/playlists/server/procedures.ts:66](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L66) | A condition decides whether @trpc/server#TRPCError runs |
| 69 | `TRPC-010` | [src/modules/playlists/server/procedures.ts:340](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L340) | A condition decides whether @trpc/server#TRPCError runs |
| 70 | `TRPC-010` | [src/modules/playlists/server/procedures.ts:366](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L366) | A condition decides whether @trpc/server#TRPCError runs |
| 71 | `TRPC-010` | [src/modules/playlists/server/procedures.ts:443](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L443) | A condition decides whether @trpc/server#TRPCError runs |
| 72 | `TRPC-010` | [src/modules/playlists/server/procedures.ts:463](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L463) | A condition decides whether @trpc/server#TRPCError runs |
| 73 | `TRPC-010` | [src/modules/playlists/server/procedures.ts:467](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L467) | A condition decides whether @trpc/server#TRPCError runs |
| 74 | `TRPC-010` | [src/modules/playlists/server/procedures.ts:474](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L474) | A condition decides whether @trpc/server#TRPCError runs |
| 75 | `TRPC-010` | [src/modules/studio/server/procedures.ts:81](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/studio/server/procedures.ts#L81) | A condition decides whether @trpc/server#TRPCError runs |
| 76 | `TRPC-010` | [src/modules/suggestions/server/procedures.ts:29](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/suggestions/server/procedures.ts#L29) | A condition decides whether @trpc/server#TRPCError runs |
| 77 | `TRPC-010` | [src/modules/users/server/procedures.ts:40](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/users/server/procedures.ts#L40) | A condition decides whether @trpc/server#TRPCError runs |
| 78 | `TRPC-010` | [src/modules/videos/server/actions.ts:15](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/actions.ts#L15) | A condition decides whether @trpc/server#TRPCError runs |
| 79 | `TRPC-010` | [src/modules/videos/server/actions.ts:64](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/actions.ts#L64) | A condition decides whether @trpc/server#TRPCError runs |
| 80 | `TRPC-010` | [src/modules/videos/server/procedures.ts:82](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L82) | A condition decides whether @trpc/server#TRPCError runs |
| 81 | `TRPC-010` | [src/modules/videos/server/procedures.ts:104](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L104) | A condition decides whether @trpc/server#TRPCError runs |
| 82 | `TRPC-010` | [src/modules/videos/server/procedures.ts:124](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L124) | A condition decides whether @trpc/server#TRPCError runs |
| 83 | `TRPC-010` | [src/modules/videos/server/procedures.ts:399](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L399) | A condition decides whether @trpc/server#TRPCError runs |
| 84 | `TRPC-010` | [src/modules/videos/server/procedures.ts:414](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L414) | A condition decides whether @trpc/server#TRPCError runs |
| 85 | `TRPC-010` | [src/modules/videos/server/procedures.ts:433](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L433) | A condition decides whether @trpc/server#TRPCError runs |
| 86 | `TRPC-010` | [src/modules/videos/server/procedures.ts:443](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L443) | A condition decides whether @trpc/server#TRPCError runs |
| 87 | `TRPC-010` | [src/modules/videos/server/procedures.ts:449](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L449) | A condition decides whether @trpc/server#TRPCError runs |
| 88 | `TRPC-010` | [src/modules/videos/server/procedures.ts:470](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L470) | A condition decides whether @trpc/server#TRPCError runs |
| 89 | `TRPC-010` | [src/modules/videos/server/procedures.ts:471](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L471) | A condition decides whether @trpc/server#TRPCError runs |
| 90 | `TRPC-010` | [src/modules/videos/server/procedures.ts:487](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L487) | A condition decides whether @trpc/server#TRPCError runs |
| 91 | `TRPC-010` | [src/modules/videos/server/procedures.ts:490](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L490) | A condition decides whether @trpc/server#TRPCError runs |
| 92 | `TRPC-010` | [src/modules/videos/server/procedures.ts:507](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L507) | A condition decides whether @trpc/server#TRPCError runs |
| 93 | `TRPC-010` | [src/trpc/init.ts:37](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/trpc/init.ts#L37) | A condition decides whether @trpc/server#TRPCError runs |
| 94 | `TRPC-011` | [src/modules/comments/server/procedures.ts:22](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/comments/server/procedures.ts#L22) | A condition decides whether @trpc/server#TRPCError runs |
| 95 | `TRPC-011` | [src/modules/comments/server/procedures.ts:26](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/comments/server/procedures.ts#L26) | A condition decides whether @trpc/server#TRPCError runs |
| 96 | `TRPC-011` | [src/modules/playlists/server/procedures.ts:37](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L37) | A condition decides whether @trpc/server#TRPCError runs |
| 97 | `TRPC-011` | [src/modules/playlists/server/procedures.ts:41](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L41) | A condition decides whether @trpc/server#TRPCError runs |
| 98 | `TRPC-011` | [src/modules/playlists/server/procedures.ts:48](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L48) | A condition decides whether @trpc/server#TRPCError runs |
| 99 | `TRPC-011` | [src/modules/playlists/server/procedures.ts:66](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L66) | A condition decides whether @trpc/server#TRPCError runs |
| 100 | `TRPC-011` | [src/modules/playlists/server/procedures.ts:340](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L340) | A condition decides whether @trpc/server#TRPCError runs |
| 101 | `TRPC-011` | [src/modules/playlists/server/procedures.ts:366](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L366) | A condition decides whether @trpc/server#TRPCError runs |
| 102 | `TRPC-011` | [src/modules/playlists/server/procedures.ts:443](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L443) | A condition decides whether @trpc/server#TRPCError runs |
| 103 | `TRPC-011` | [src/modules/playlists/server/procedures.ts:463](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L463) | A condition decides whether @trpc/server#TRPCError runs |
| 104 | `TRPC-011` | [src/modules/playlists/server/procedures.ts:467](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L467) | A condition decides whether @trpc/server#TRPCError runs |
| 105 | `TRPC-011` | [src/modules/playlists/server/procedures.ts:474](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L474) | A condition decides whether @trpc/server#TRPCError runs |
| 106 | `TRPC-011` | [src/modules/studio/server/procedures.ts:81](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/studio/server/procedures.ts#L81) | A condition decides whether @trpc/server#TRPCError runs |
| 107 | `TRPC-011` | [src/modules/suggestions/server/procedures.ts:29](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/suggestions/server/procedures.ts#L29) | A condition decides whether @trpc/server#TRPCError runs |
| 108 | `TRPC-011` | [src/modules/users/server/procedures.ts:40](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/users/server/procedures.ts#L40) | A condition decides whether @trpc/server#TRPCError runs |
| 109 | `TRPC-011` | [src/modules/videos/server/actions.ts:15](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/actions.ts#L15) | A condition decides whether @trpc/server#TRPCError runs |
| 110 | `TRPC-011` | [src/modules/videos/server/actions.ts:64](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/actions.ts#L64) | A condition decides whether @trpc/server#TRPCError runs |
| 111 | `TRPC-011` | [src/modules/videos/server/procedures.ts:82](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L82) | A condition decides whether @trpc/server#TRPCError runs |
| 112 | `TRPC-011` | [src/modules/videos/server/procedures.ts:104](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L104) | A condition decides whether @trpc/server#TRPCError runs |
| 113 | `TRPC-011` | [src/modules/videos/server/procedures.ts:124](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L124) | A condition decides whether @trpc/server#TRPCError runs |
| 114 | `TRPC-011` | [src/modules/videos/server/procedures.ts:399](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L399) | A condition decides whether @trpc/server#TRPCError runs |
| 115 | `TRPC-011` | [src/modules/videos/server/procedures.ts:414](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L414) | A condition decides whether @trpc/server#TRPCError runs |
| 116 | `TRPC-011` | [src/modules/videos/server/procedures.ts:433](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L433) | A condition decides whether @trpc/server#TRPCError runs |
| 117 | `TRPC-011` | [src/modules/videos/server/procedures.ts:443](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L443) | A condition decides whether @trpc/server#TRPCError runs |
| 118 | `TRPC-011` | [src/modules/videos/server/procedures.ts:449](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L449) | A condition decides whether @trpc/server#TRPCError runs |
| 119 | `TRPC-011` | [src/modules/videos/server/procedures.ts:470](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L470) | A condition decides whether @trpc/server#TRPCError runs |
| 120 | `TRPC-011` | [src/modules/videos/server/procedures.ts:471](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L471) | A condition decides whether @trpc/server#TRPCError runs |
| 121 | `TRPC-011` | [src/modules/videos/server/procedures.ts:487](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L487) | A condition decides whether @trpc/server#TRPCError runs |
| 122 | `TRPC-011` | [src/modules/videos/server/procedures.ts:490](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L490) | A condition decides whether @trpc/server#TRPCError runs |
| 123 | `TRPC-011` | [src/modules/videos/server/procedures.ts:507](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L507) | A condition decides whether @trpc/server#TRPCError runs |
| 124 | `TRPC-011` | [src/trpc/init.ts:37](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/trpc/init.ts#L37) | A condition decides whether @trpc/server#TRPCError runs |
| 125 | `TRPC-012` | [src/modules/comments/server/procedures.ts:22](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/comments/server/procedures.ts#L22) | A condition decides whether @trpc/server#TRPCError runs |
| 126 | `TRPC-012` | [src/modules/comments/server/procedures.ts:26](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/comments/server/procedures.ts#L26) | A condition decides whether @trpc/server#TRPCError runs |
| 127 | `TRPC-012` | [src/modules/playlists/server/procedures.ts:37](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L37) | A condition decides whether @trpc/server#TRPCError runs |
| 128 | `TRPC-012` | [src/modules/playlists/server/procedures.ts:41](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L41) | A condition decides whether @trpc/server#TRPCError runs |
| 129 | `TRPC-012` | [src/modules/playlists/server/procedures.ts:48](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L48) | A condition decides whether @trpc/server#TRPCError runs |
| 130 | `TRPC-012` | [src/modules/playlists/server/procedures.ts:66](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L66) | A condition decides whether @trpc/server#TRPCError runs |
| 131 | `TRPC-012` | [src/modules/playlists/server/procedures.ts:340](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L340) | A condition decides whether @trpc/server#TRPCError runs |
| 132 | `TRPC-012` | [src/modules/playlists/server/procedures.ts:366](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L366) | A condition decides whether @trpc/server#TRPCError runs |
| 133 | `TRPC-012` | [src/modules/playlists/server/procedures.ts:443](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L443) | A condition decides whether @trpc/server#TRPCError runs |
| 134 | `TRPC-012` | [src/modules/playlists/server/procedures.ts:463](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L463) | A condition decides whether @trpc/server#TRPCError runs |
| 135 | `TRPC-012` | [src/modules/playlists/server/procedures.ts:467](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L467) | A condition decides whether @trpc/server#TRPCError runs |
| 136 | `TRPC-012` | [src/modules/playlists/server/procedures.ts:474](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/playlists/server/procedures.ts#L474) | A condition decides whether @trpc/server#TRPCError runs |
| 137 | `TRPC-012` | [src/modules/studio/server/procedures.ts:81](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/studio/server/procedures.ts#L81) | A condition decides whether @trpc/server#TRPCError runs |
| 138 | `TRPC-012` | [src/modules/suggestions/server/procedures.ts:29](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/suggestions/server/procedures.ts#L29) | A condition decides whether @trpc/server#TRPCError runs |
| 139 | `TRPC-012` | [src/modules/users/server/procedures.ts:40](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/users/server/procedures.ts#L40) | A condition decides whether @trpc/server#TRPCError runs |
| 140 | `TRPC-012` | [src/modules/videos/server/actions.ts:15](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/actions.ts#L15) | A condition decides whether @trpc/server#TRPCError runs |
| 141 | `TRPC-012` | [src/modules/videos/server/actions.ts:64](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/actions.ts#L64) | A condition decides whether @trpc/server#TRPCError runs |
| 142 | `TRPC-012` | [src/modules/videos/server/procedures.ts:82](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L82) | A condition decides whether @trpc/server#TRPCError runs |
| 143 | `TRPC-012` | [src/modules/videos/server/procedures.ts:104](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L104) | A condition decides whether @trpc/server#TRPCError runs |
| 144 | `TRPC-012` | [src/modules/videos/server/procedures.ts:124](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L124) | A condition decides whether @trpc/server#TRPCError runs |
| 145 | `TRPC-012` | [src/modules/videos/server/procedures.ts:399](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L399) | A condition decides whether @trpc/server#TRPCError runs |
| 146 | `TRPC-012` | [src/modules/videos/server/procedures.ts:414](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L414) | A condition decides whether @trpc/server#TRPCError runs |
| 147 | `TRPC-012` | [src/modules/videos/server/procedures.ts:433](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L433) | A condition decides whether @trpc/server#TRPCError runs |
| 148 | `TRPC-012` | [src/modules/videos/server/procedures.ts:443](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L443) | A condition decides whether @trpc/server#TRPCError runs |
| 149 | `TRPC-012` | [src/modules/videos/server/procedures.ts:449](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L449) | A condition decides whether @trpc/server#TRPCError runs |
| 150 | `TRPC-012` | [src/modules/videos/server/procedures.ts:470](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L470) | A condition decides whether @trpc/server#TRPCError runs |
| 151 | `TRPC-012` | [src/modules/videos/server/procedures.ts:471](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L471) | A condition decides whether @trpc/server#TRPCError runs |
| 152 | `TRPC-012` | [src/modules/videos/server/procedures.ts:487](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L487) | A condition decides whether @trpc/server#TRPCError runs |
| 153 | `TRPC-012` | [src/modules/videos/server/procedures.ts:490](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L490) | A condition decides whether @trpc/server#TRPCError runs |
| 154 | `TRPC-012` | [src/modules/videos/server/procedures.ts:507](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/modules/videos/server/procedures.ts#L507) | A condition decides whether @trpc/server#TRPCError runs |
| 155 | `TRPC-012` | [src/trpc/init.ts:37](https://github.com/sanidhyy/yt-clone/blob/11b039a4cb813096608ba6d0d8e40bc9c38d25b0/src/trpc/init.ts#L37) | A condition decides whether @trpc/server#TRPCError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.5 | 0 | 164 | 50 | 957 |
| `drizzle-orm` | 0.45.4 | 0 | 243 | 6 | 0 |
| `@trpc/server` | 11.18.0 | 0 | 38 | 94 | 0 |
| `zod` | 4.6.7 | 0 | 101 | 0 | 0 |
| `react` | 19.3.1 | 0 | 83 | 0 | 0 |
| `react-hook-form` | 7.89.0 | 0 | 25 | 2 | 0 |
| `@clerk/nextjs` | 7.9.7 | 1 | 5 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 3 | 2 | 0 |
| `@tanstack/react-query` | 5.107.1 | 0 | 2 | 1 | 0 |
| `openai` | 7.27.0 | 0 | 2 | 0 | 1 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **666** | **155** | **958** |

<details>
<summary>Results by rule (67 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CLERK-NEXT-005`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/routeMatcher.ts#L26-L42) | 1 | 0 | 0 | 0 |
| [`CLERK-NEXT-006`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/auth.ts#L74-L81) | 0 | 4 | 0 | 0 |
| [`CLERK-NEXT-010`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/webhooks.ts#L50-L57) | 0 | 1 | 0 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 1 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 2 | 1 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 10 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 10 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 10 | 5 | 0 |
| [`DRIZZLE-009`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 5 | 1 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 190 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 12 | 0 | 0 |
| [`DRIZZLE-020`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 6 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 1 | 0 | 425 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 24 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 426 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 40 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 5 | 15 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 10 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 10 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 2 | 8 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 30 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 20 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 68 | 15 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 10 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 28 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 19 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 0 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 12 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 23 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 42 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 5 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 5 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 5 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 5 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 5 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 12 | 31 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 12 | 31 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 12 | 31 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 51 | 0 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 48 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 51 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/eslint-parser`, `@eslint/compat`, `@eslint/eslintrc`, `@hookform/resolvers`, `@ianvs/prettier-plugin-sort-imports`, `@mux/mux-node`, `@mux/mux-uploader-react`, `@mux/mux-video-react`, `@neondatabase/serverless`, `@radix-ui/react-visually-hidden`, `@t3-oss/env-nextjs`, `@tailwindcss/postcss`, `@trpc/client`, `@trpc/react-query`, `@types/node`, `@types/react`, `@types/react-dom`, `@uploadthing/react`, `@upstash/workflow`, `@vercel/config`, `class-variance-authority`, `client-only`, `clsx`, `cn`, `concurrently`, `dotenv`, `drizzle-kit`, `drizzle-zod`, `embla-carousel-react`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-tailwindcss`, `jiti`, `lucide-react`, `player.style`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `radix-ui`, `react-error-boundary`, `react-hot-toast`, `server-only`, `superjson`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`, `uploadthing`, `vaul`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sanidhyy/yt-clone.git
cd yt-clone
git checkout 11b039a4cb813096608ba6d0d8e40bc9c38d25b0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

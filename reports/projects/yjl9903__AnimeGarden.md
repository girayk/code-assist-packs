# yjl9903/AnimeGarden

The scan reported no problems. 172 of the 668 checks stayed open.

| | |
|---|---|
| Project | [yjl9903/AnimeGarden](https://github.com/yjl9903/AnimeGarden) |
| Commit | [`1ed0a35`](https://github.com/yjl9903/AnimeGarden/tree/1ed0a35f108217ba9b677d692ba60dab3a955d02) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 478 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 668 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 318 | The code follows the rule |
| Open | 172 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 178 | The rule does not concern this place or the installed version |
| **Total** | **668** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [yjl9903__AnimeGarden.csv](yjl9903__AnimeGarden.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 161 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 11 | It is added in a way that the source does not show completely. |
| **Total** | **172** | |

<details>
<summary>All 172 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [apps/server/upload.mjs:49](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/server/upload.mjs#L49) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-005` | [apps/server/upload.mjs:49](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/server/upload.mjs#L49) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 3 | `DRIZZLE-008` | [apps/server/src/subjects/index.ts:262](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/server/src/subjects/index.ts#L262) | Unresolved argument of drizzle-orm#sql.raw |
| 4 | `DRIZZLE-008` | [apps/server/src/subjects/index.ts:263](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/server/src/subjects/index.ts#L263) | Unresolved argument of drizzle-orm#sql.raw |
| 5 | `DRIZZLE-008` | [apps/server/src/subjects/index.ts:264](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/server/src/subjects/index.ts#L264) | Unresolved argument of drizzle-orm#sql.raw |
| 6 | `DRIZZLE-008` | [apps/server/src/subjects/index.ts:265](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/server/src/subjects/index.ts#L265) | Unresolved argument of drizzle-orm#sql.raw |
| 7 | `DRIZZLE-008` | [apps/server/src/subjects/index.ts:266](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/server/src/subjects/index.ts#L266) | Unresolved argument of drizzle-orm#sql.raw |
| 8 | `DRIZZLE-008` | [apps/server/src/subjects/index.ts:269](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/server/src/subjects/index.ts#L269) | Unresolved argument of drizzle-orm#sql.raw |
| 9 | `DRIZZLE-008` | [apps/server/src/subjects/index.ts:270](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/server/src/subjects/index.ts#L270) | Unresolved argument of drizzle-orm#sql.raw |
| 10 | `DRIZZLE-008` | [apps/server/src/subjects/index.ts:271](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/server/src/subjects/index.ts#L271) | Unresolved argument of drizzle-orm#sql.raw |
| 11 | `DRIZZLE-008` | [apps/server/src/subjects/index.ts:272](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/server/src/subjects/index.ts#L272) | Unresolved argument of drizzle-orm#sql.raw |
| 12 | `DRIZZLE-008` | [apps/server/src/subjects/index.ts:273](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/server/src/subjects/index.ts#L273) | Unresolved argument of drizzle-orm#sql.raw |
| 13 | `HONO-017` | [apps/server/src/server/routes/admin/index.ts:43](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/server/src/server/routes/admin/index.ts#L43) | Cannot verify hono/bearer-auth#bearerAuth token, verifyToken |
| 14 | `IOREDIS-009` | [apps/server/src/connect/redis.ts:9](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/server/src/connect/redis.ts#L9) | Cannot verify ioredis#Redis protocol |
| 15 | `IOREDIS-010` | [apps/server/src/connect/redis.ts:9](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/server/src/connect/redis.ts#L9) | Cannot verify ioredis#Redis sentinels |
| 16 | `IOREDIS-016` | [apps/server/src/connect/redis.ts:9](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/server/src/connect/redis.ts#L9) | Cannot verify ioredis#Redis retryStrategy |
| 17 | `IOREDIS-017` | [apps/server/src/connect/redis.ts:9](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/server/src/connect/redis.ts#L9) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 18 | `IOREDIS-019` | [apps/server/src/connect/redis.ts:9](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/server/src/connect/redis.ts#L9) | Cannot verify ioredis#Redis himportFieldsets |
| 19 | `REACT-007` | [apps/web/src/routes/\_\_root.tsx:52](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/__root.tsx#L52) | A condition decides whether react#lazy runs |
| 20 | `REACT-016` | [apps/web/src/hooks/event.ts:12](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/hooks/event.ts#L12) | A condition decides whether react#useEffect runs |
| 21 | `REACT-016` | [apps/web/src/hooks/event.ts:16](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/hooks/event.ts#L16) | A condition decides whether react#useEffect runs |
| 22 | `REACT-016` | [apps/web/src/hooks/focus.ts:11](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/hooks/focus.ts#L11) | A condition decides whether react#useEffect runs |
| 23 | `REACT-016` | [apps/web/src/hooks/scroll.ts:11](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/hooks/scroll.ts#L11) | A condition decides whether react#useLayoutEffect runs |
| 24 | `REACT-018` | [apps/web/src/hooks/event.ts:12](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/hooks/event.ts#L12) | A condition decides whether react#useEffect runs |
| 25 | `REACT-018` | [apps/web/src/hooks/event.ts:16](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/hooks/event.ts#L16) | A condition decides whether react#useEffect runs |
| 26 | `REACT-018` | [apps/web/src/hooks/focus.ts:11](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/hooks/focus.ts#L11) | A condition decides whether react#useEffect runs |
| 27 | `REACT-018` | [apps/web/src/hooks/scroll.ts:11](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/hooks/scroll.ts#L11) | A condition decides whether react#useLayoutEffect runs |
| 28 | `REACT-018` | [apps/web/src/pages/resources.($page)/Filter.tsx:262](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/pages/resources.%28%24page%29/Filter.tsx#L262) | Unresolved argument of react#useCallback |
| 29 | `TQ-QUERY-001` | [apps/web/src/layouts/Header.tsx:62](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Header.tsx#L62) | Unresolved argument of @tanstack/react-query#useQuery |
| 30 | `TQ-QUERY-001` | [apps/web/src/layouts/Sidebar/Sidebar.tsx:83](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Sidebar/Sidebar.tsx#L83) | Unresolved argument of @tanstack/react-query#useQuery |
| 31 | `TQ-QUERY-001` | [apps/web/src/layouts/Sidebar/Sidebar.tsx:133](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Sidebar/Sidebar.tsx#L133) | Unresolved argument of @tanstack/react-query#useMutation |
| 32 | `TQ-QUERY-002` | [plugins/dsh/src/client/components/AnimeGardenPanel.tsx:70](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/plugins/dsh/src/client/components/AnimeGardenPanel.tsx#L70) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 33 | `TQ-QUERY-003` | [apps/web/src/routes/about.tsx:30](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/about.tsx#L30) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 34 | `TQ-QUERY-003` | [apps/web/src/routes/calendar/$season.tsx:66](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/calendar/%24season.tsx#L66) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 35 | `TQ-QUERY-003` | [apps/web/src/routes/calendar/$season.tsx:67](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/calendar/%24season.tsx#L67) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 36 | `TQ-QUERY-003` | [apps/web/src/routes/calendar/$season.tsx:68](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/calendar/%24season.tsx#L68) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 37 | `TQ-QUERY-003` | [apps/web/src/routes/collection/$hash/route.tsx:52](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/collection/%24hash/route.tsx#L52) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 38 | `TQ-QUERY-003` | [apps/web/src/routes/docs/api/route.tsx:30](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/docs/api/route.tsx#L30) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 39 | `TQ-QUERY-003` | [apps/web/src/routes/iframe.tsx:79](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/iframe.tsx#L79) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 40 | `TQ-QUERY-003` | [apps/web/src/routes/index.tsx:77](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/index.tsx#L77) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 41 | `TQ-QUERY-003` | [apps/web/src/routes/index.tsx:78](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/index.tsx#L78) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 42 | `TQ-QUERY-003` | [apps/web/src/routes/resources/$page.tsx:114](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/resources/%24page.tsx#L114) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 43 | `TQ-QUERY-003` | [apps/web/src/routes/subject/$subject/route.tsx:97](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/subject/%24subject/route.tsx#L97) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 44 | `TQ-QUERY-003` | [apps/web/src/routes/subject/$subject/route.tsx:98](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/subject/%24subject/route.tsx#L98) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 45 | `TQ-QUERY-006` | [apps/web/src/layouts/Footer.tsx:25](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Footer.tsx#L25) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 46 | `TQ-QUERY-006` | [apps/web/src/layouts/Header.tsx:62](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Header.tsx#L62) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 47 | `TQ-QUERY-006` | [apps/web/src/layouts/Search/Search.tsx:316](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Search/Search.tsx#L316) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 48 | `TQ-QUERY-006` | [apps/web/src/layouts/Search/Search.tsx:486](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Search/Search.tsx#L486) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 49 | `TQ-QUERY-006` | [apps/web/src/layouts/Sidebar/Sidebar.tsx:83](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Sidebar/Sidebar.tsx#L83) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 50 | `TQ-QUERY-006` | [apps/web/src/routes/about.tsx:30](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/about.tsx#L30) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 51 | `TQ-QUERY-006` | [apps/web/src/routes/calendar/$season.tsx:66](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/calendar/%24season.tsx#L66) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 52 | `TQ-QUERY-006` | [apps/web/src/routes/calendar/$season.tsx:67](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/calendar/%24season.tsx#L67) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 53 | `TQ-QUERY-006` | [apps/web/src/routes/calendar/$season.tsx:68](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/calendar/%24season.tsx#L68) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 54 | `TQ-QUERY-006` | [apps/web/src/routes/collection/$hash/route.tsx:52](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/collection/%24hash/route.tsx#L52) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 55 | `TQ-QUERY-006` | [apps/web/src/routes/docs/api/route.tsx:30](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/docs/api/route.tsx#L30) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 56 | `TQ-QUERY-006` | [apps/web/src/routes/iframe.tsx:79](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/iframe.tsx#L79) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 57 | `TQ-QUERY-006` | [apps/web/src/routes/index.tsx:77](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/index.tsx#L77) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 58 | `TQ-QUERY-006` | [apps/web/src/routes/index.tsx:78](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/index.tsx#L78) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 59 | `TQ-QUERY-006` | [apps/web/src/routes/resources/$page.tsx:114](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/resources/%24page.tsx#L114) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 60 | `TQ-QUERY-006` | [apps/web/src/routes/subject/$subject/route.tsx:97](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/subject/%24subject/route.tsx#L97) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 61 | `TQ-QUERY-006` | [apps/web/src/routes/subject/$subject/route.tsx:98](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/subject/%24subject/route.tsx#L98) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 62 | `TQ-QUERY-007` | [apps/web/src/layouts/Sidebar/Collection.tsx:239](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Sidebar/Collection.tsx#L239) | Cannot verify @tanstack/react-query#useQueries queries |
| 63 | `TQ-QUERY-007` | [apps/web/src/layouts/Sidebar/Collection.tsx:351](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Sidebar/Collection.tsx#L351) | Cannot verify @tanstack/react-query#useQueries queries |
| 64 | `TQ-QUERY-007` | [apps/web/src/pages/resources.($page)/Filter.tsx:96](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/pages/resources.%28%24page%29/Filter.tsx#L96) | Cannot verify @tanstack/react-query#useQueries queries |
| 65 | `TQ-QUERY-012` | [apps/web/src/layouts/Footer.tsx:25](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Footer.tsx#L25) | Cannot verify @tanstack/react-query#useQuery enabled |
| 66 | `TQ-QUERY-012` | [apps/web/src/layouts/Header.tsx:62](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Header.tsx#L62) | Cannot verify @tanstack/react-query#useQuery enabled |
| 67 | `TQ-QUERY-012` | [apps/web/src/layouts/Search/Search.tsx:316](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Search/Search.tsx#L316) | Cannot verify @tanstack/react-query#useQuery enabled |
| 68 | `TQ-QUERY-012` | [apps/web/src/layouts/Search/Search.tsx:486](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Search/Search.tsx#L486) | Cannot verify @tanstack/react-query#useQuery enabled |
| 69 | `TQ-QUERY-012` | [apps/web/src/layouts/Sidebar/Sidebar.tsx:83](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Sidebar/Sidebar.tsx#L83) | Cannot verify @tanstack/react-query#useQuery enabled |
| 70 | `TQ-QUERY-012` | [plugins/dsh/src/client/hooks/useCalendarData.ts:41](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/plugins/dsh/src/client/hooks/useCalendarData.ts#L41) | Cannot verify @tanstack/react-query#useQuery enabled |
| 71 | `TQ-QUERY-012` | [plugins/dsh/src/client/hooks/useCalendarData.ts:49](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/plugins/dsh/src/client/hooks/useCalendarData.ts#L49) | Cannot verify @tanstack/react-query#useQuery enabled |
| 72 | `TQ-QUERY-014` | [apps/web/src/layouts/Footer.tsx:25](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Footer.tsx#L25) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 73 | `TQ-QUERY-014` | [apps/web/src/layouts/Header.tsx:62](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Header.tsx#L62) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 74 | `TQ-QUERY-014` | [apps/web/src/layouts/Search/Search.tsx:316](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Search/Search.tsx#L316) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 75 | `TQ-QUERY-014` | [apps/web/src/layouts/Search/Search.tsx:486](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Search/Search.tsx#L486) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 76 | `TQ-QUERY-014` | [apps/web/src/layouts/Sidebar/Sidebar.tsx:83](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Sidebar/Sidebar.tsx#L83) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 77 | `TQ-QUERY-014` | [apps/web/src/routes/about.tsx:30](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/about.tsx#L30) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 78 | `TQ-QUERY-014` | [apps/web/src/routes/calendar/$season.tsx:66](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/calendar/%24season.tsx#L66) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 79 | `TQ-QUERY-014` | [apps/web/src/routes/calendar/$season.tsx:67](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/calendar/%24season.tsx#L67) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 80 | `TQ-QUERY-014` | [apps/web/src/routes/calendar/$season.tsx:68](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/calendar/%24season.tsx#L68) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 81 | `TQ-QUERY-014` | [apps/web/src/routes/collection/$hash/route.tsx:52](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/collection/%24hash/route.tsx#L52) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 82 | `TQ-QUERY-014` | [apps/web/src/routes/docs/api/route.tsx:30](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/docs/api/route.tsx#L30) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 83 | `TQ-QUERY-014` | [apps/web/src/routes/iframe.tsx:79](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/iframe.tsx#L79) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 84 | `TQ-QUERY-014` | [apps/web/src/routes/index.tsx:77](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/index.tsx#L77) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 85 | `TQ-QUERY-014` | [apps/web/src/routes/index.tsx:78](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/index.tsx#L78) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 86 | `TQ-QUERY-014` | [apps/web/src/routes/resources/$page.tsx:114](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/resources/%24page.tsx#L114) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 87 | `TQ-QUERY-014` | [apps/web/src/routes/subject/$subject/route.tsx:97](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/subject/%24subject/route.tsx#L97) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 88 | `TQ-QUERY-014` | [apps/web/src/routes/subject/$subject/route.tsx:98](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/subject/%24subject/route.tsx#L98) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 89 | `TQ-QUERY-015` | [apps/web/src/layouts/Footer.tsx:25](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Footer.tsx#L25) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 90 | `TQ-QUERY-015` | [apps/web/src/layouts/Header.tsx:62](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Header.tsx#L62) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 91 | `TQ-QUERY-015` | [apps/web/src/layouts/Search/Search.tsx:316](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Search/Search.tsx#L316) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 92 | `TQ-QUERY-015` | [apps/web/src/layouts/Search/Search.tsx:486](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Search/Search.tsx#L486) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 93 | `TQ-QUERY-015` | [apps/web/src/layouts/Sidebar/Sidebar.tsx:83](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Sidebar/Sidebar.tsx#L83) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 94 | `TQ-QUERY-015` | [apps/web/src/layouts/Sidebar/Sidebar.tsx:133](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Sidebar/Sidebar.tsx#L133) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 95 | `TQ-QUERY-015` | [apps/web/src/routes/about.tsx:30](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/about.tsx#L30) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 96 | `TQ-QUERY-015` | [apps/web/src/routes/calendar/$season.tsx:66](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/calendar/%24season.tsx#L66) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 97 | `TQ-QUERY-015` | [apps/web/src/routes/calendar/$season.tsx:67](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/calendar/%24season.tsx#L67) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 98 | `TQ-QUERY-015` | [apps/web/src/routes/calendar/$season.tsx:68](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/calendar/%24season.tsx#L68) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 99 | `TQ-QUERY-015` | [apps/web/src/routes/collection/$hash/route.tsx:52](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/collection/%24hash/route.tsx#L52) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 100 | `TQ-QUERY-015` | [apps/web/src/routes/docs/api/route.tsx:30](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/docs/api/route.tsx#L30) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 101 | `TQ-QUERY-015` | [apps/web/src/routes/iframe.tsx:79](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/iframe.tsx#L79) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 102 | `TQ-QUERY-015` | [apps/web/src/routes/index.tsx:77](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/index.tsx#L77) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 103 | `TQ-QUERY-015` | [apps/web/src/routes/index.tsx:78](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/index.tsx#L78) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 104 | `TQ-QUERY-015` | [apps/web/src/routes/resources/$page.tsx:114](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/resources/%24page.tsx#L114) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 105 | `TQ-QUERY-015` | [apps/web/src/routes/subject/$subject/route.tsx:97](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/subject/%24subject/route.tsx#L97) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 106 | `TQ-QUERY-015` | [apps/web/src/routes/subject/$subject/route.tsx:98](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/subject/%24subject/route.tsx#L98) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 107 | `TQ-QUERY-016` | [apps/web/src/layouts/Footer.tsx:25](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Footer.tsx#L25) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 108 | `TQ-QUERY-016` | [apps/web/src/layouts/Header.tsx:62](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Header.tsx#L62) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 109 | `TQ-QUERY-016` | [apps/web/src/layouts/Search/Search.tsx:316](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Search/Search.tsx#L316) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 110 | `TQ-QUERY-016` | [apps/web/src/layouts/Search/Search.tsx:486](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Search/Search.tsx#L486) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 111 | `TQ-QUERY-016` | [apps/web/src/layouts/Sidebar/Sidebar.tsx:83](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Sidebar/Sidebar.tsx#L83) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 112 | `TQ-QUERY-016` | [apps/web/src/routes/about.tsx:30](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/about.tsx#L30) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 113 | `TQ-QUERY-016` | [apps/web/src/routes/calendar/$season.tsx:66](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/calendar/%24season.tsx#L66) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 114 | `TQ-QUERY-016` | [apps/web/src/routes/calendar/$season.tsx:67](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/calendar/%24season.tsx#L67) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 115 | `TQ-QUERY-016` | [apps/web/src/routes/calendar/$season.tsx:68](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/calendar/%24season.tsx#L68) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 116 | `TQ-QUERY-016` | [apps/web/src/routes/collection/$hash/route.tsx:52](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/collection/%24hash/route.tsx#L52) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 117 | `TQ-QUERY-016` | [apps/web/src/routes/docs/api/route.tsx:30](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/docs/api/route.tsx#L30) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 118 | `TQ-QUERY-016` | [apps/web/src/routes/iframe.tsx:79](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/iframe.tsx#L79) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 119 | `TQ-QUERY-016` | [apps/web/src/routes/index.tsx:77](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/index.tsx#L77) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 120 | `TQ-QUERY-016` | [apps/web/src/routes/index.tsx:78](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/index.tsx#L78) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 121 | `TQ-QUERY-016` | [apps/web/src/routes/resources/$page.tsx:114](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/resources/%24page.tsx#L114) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 122 | `TQ-QUERY-016` | [apps/web/src/routes/subject/$subject/route.tsx:97](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/subject/%24subject/route.tsx#L97) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 123 | `TQ-QUERY-016` | [apps/web/src/routes/subject/$subject/route.tsx:98](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/subject/%24subject/route.tsx#L98) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 124 | `TQ-QUERY-017` | [apps/web/src/layouts/Footer.tsx:25](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Footer.tsx#L25) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 125 | `TQ-QUERY-017` | [apps/web/src/layouts/Header.tsx:62](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Header.tsx#L62) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 126 | `TQ-QUERY-017` | [apps/web/src/layouts/Search/Search.tsx:316](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Search/Search.tsx#L316) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 127 | `TQ-QUERY-017` | [apps/web/src/layouts/Search/Search.tsx:486](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Search/Search.tsx#L486) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 128 | `TQ-QUERY-017` | [apps/web/src/layouts/Sidebar/Sidebar.tsx:83](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Sidebar/Sidebar.tsx#L83) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 129 | `TQ-QUERY-017` | [apps/web/src/routes/about.tsx:30](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/about.tsx#L30) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 130 | `TQ-QUERY-017` | [apps/web/src/routes/calendar/$season.tsx:66](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/calendar/%24season.tsx#L66) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 131 | `TQ-QUERY-017` | [apps/web/src/routes/calendar/$season.tsx:67](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/calendar/%24season.tsx#L67) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 132 | `TQ-QUERY-017` | [apps/web/src/routes/calendar/$season.tsx:68](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/calendar/%24season.tsx#L68) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 133 | `TQ-QUERY-017` | [apps/web/src/routes/collection/$hash/route.tsx:52](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/collection/%24hash/route.tsx#L52) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 134 | `TQ-QUERY-017` | [apps/web/src/routes/docs/api/route.tsx:30](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/docs/api/route.tsx#L30) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 135 | `TQ-QUERY-017` | [apps/web/src/routes/iframe.tsx:79](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/iframe.tsx#L79) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 136 | `TQ-QUERY-017` | [apps/web/src/routes/index.tsx:77](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/index.tsx#L77) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 137 | `TQ-QUERY-017` | [apps/web/src/routes/index.tsx:78](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/index.tsx#L78) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 138 | `TQ-QUERY-017` | [apps/web/src/routes/resources/$page.tsx:114](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/resources/%24page.tsx#L114) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 139 | `TQ-QUERY-017` | [apps/web/src/routes/subject/$subject/route.tsx:97](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/subject/%24subject/route.tsx#L97) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 140 | `TQ-QUERY-017` | [apps/web/src/routes/subject/$subject/route.tsx:98](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/subject/%24subject/route.tsx#L98) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 141 | `TQ-QUERY-019` | [apps/web/src/layouts/Footer.tsx:25](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Footer.tsx#L25) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 142 | `TQ-QUERY-019` | [apps/web/src/layouts/Header.tsx:62](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Header.tsx#L62) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 143 | `TQ-QUERY-019` | [apps/web/src/layouts/Search/Search.tsx:316](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Search/Search.tsx#L316) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 144 | `TQ-QUERY-019` | [apps/web/src/layouts/Search/Search.tsx:486](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Search/Search.tsx#L486) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 145 | `TQ-QUERY-019` | [apps/web/src/layouts/Sidebar/Sidebar.tsx:83](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Sidebar/Sidebar.tsx#L83) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 146 | `TQ-ROUTER-004` | [apps/web/src/router.tsx:17](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/router.tsx#L17) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 147 | `TQ-ROUTER-004` | [apps/web/test/collection-page.test.tsx:68](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/test/collection-page.test.tsx#L68) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 148 | `TQ-ROUTER-004` | [apps/web/test/header-navigation.test.tsx:77](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/test/header-navigation.test.tsx#L77) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 149 | `TQ-ROUTER-004` | [apps/web/test/resources-navigation.test.ts:49](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/test/resources-navigation.test.ts#L49) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 150 | `TQ-ROUTER-005` | [apps/web/test/collection-page.test.tsx:74](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/test/collection-page.test.tsx#L74) | Cannot verify @tanstack/react-router#RouterProvider router |
| 151 | `TQ-ROUTER-005` | [apps/web/test/header-navigation.test.tsx:83](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/test/header-navigation.test.tsx#L83) | Cannot verify @tanstack/react-router#RouterProvider router |
| 152 | `TQ-ROUTER-008` | [apps/web/src/routes/index.tsx:52](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/index.tsx#L52) | A condition decides whether @tanstack/react-router#redirect runs |
| 153 | `TQ-ROUTER-008` | [apps/web/src/routes/subject/$subject/route.tsx:33](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/routes/subject/%24subject/route.tsx#L33) | A condition decides whether @tanstack/react-router#redirect runs |
| 154 | `TQ-ROUTER-017` | [apps/web/src/components/Resources/ResourceDetailLink.tsx:19](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/components/Resources/ResourceDetailLink.tsx#L19) | Cannot verify @tanstack/react-router#Link preload |
| 155 | `TQ-ROUTER-017` | [apps/web/src/components/Resources/pagination.tsx:93](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/components/Resources/pagination.tsx#L93) | Cannot verify @tanstack/react-router#Link preload |
| 156 | `TQ-ROUTER-017` | [apps/web/src/components/Resources/table.tsx:106](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/components/Resources/table.tsx#L106) | Cannot verify @tanstack/react-router#Link preload |
| 157 | `TQ-ROUTER-017` | [apps/web/src/layouts/Header.tsx:73](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Header.tsx#L73) | Cannot verify @tanstack/react-router#Link preload |
| 158 | `TQ-ROUTER-017` | [apps/web/src/layouts/Header.tsx:83](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Header.tsx#L83) | Cannot verify @tanstack/react-router#Link preload |
| 159 | `TQ-ROUTER-017` | [apps/web/src/layouts/Header.tsx:110](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Header.tsx#L110) | Cannot verify @tanstack/react-router#Link preload |
| 160 | `TQ-ROUTER-017` | [apps/web/src/layouts/Header.tsx:207](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Header.tsx#L207) | Cannot verify @tanstack/react-router#Link preload |
| 161 | `TQ-ROUTER-017` | [apps/web/src/layouts/Sidebar/Collection.tsx:136](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Sidebar/Collection.tsx#L136) | Cannot verify @tanstack/react-router#Link preload |
| 162 | `TQ-ROUTER-017` | [apps/web/src/layouts/Sidebar/Collection.tsx:189](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Sidebar/Collection.tsx#L189) | Cannot verify @tanstack/react-router#Link preload |
| 163 | `TQ-ROUTER-017` | [apps/web/src/layouts/Sidebar/Sidebar.tsx:93](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/layouts/Sidebar/Sidebar.tsx#L93) | Cannot verify @tanstack/react-router#Link preload |
| 164 | `TQ-ROUTER-017` | [apps/web/src/pages/\_index/route.tsx:47](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/pages/_index/route.tsx#L47) | Cannot verify @tanstack/react-router#Link preload |
| 165 | `TQ-ROUTER-017` | [apps/web/src/pages/\_index/route.tsx:63](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/pages/_index/route.tsx#L63) | Cannot verify @tanstack/react-router#Link preload |
| 166 | `TQ-ROUTER-017` | [apps/web/src/pages/anime/route.tsx:226](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/pages/anime/route.tsx#L226) | Cannot verify @tanstack/react-router#Link preload |
| 167 | `TQ-ROUTER-017` | [apps/web/src/pages/collection.$hash/route.tsx:36](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/pages/collection.%24hash/route.tsx#L36) | Cannot verify @tanstack/react-router#Link preload |
| 168 | `TQ-ROUTER-017` | [apps/web/src/pages/resources.($page)/Filter.tsx:131](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/pages/resources.%28%24page%29/Filter.tsx#L131) | Cannot verify @tanstack/react-router#Link preload |
| 169 | `TQ-ROUTER-017` | [apps/web/src/pages/subject.$subject.($page)/route.tsx:92](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/pages/subject.%24subject.%28%24page%29/route.tsx#L92) | Cannot verify @tanstack/react-router#Link preload |
| 170 | `TQ-ROUTER-017` | [apps/web/src/pages/subject.$subject.($page)/route.tsx:148](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/pages/subject.%24subject.%28%24page%29/route.tsx#L148) | Cannot verify @tanstack/react-router#Link preload |
| 171 | `TQ-ROUTER-017` | [apps/web/src/pages/subject.$subject.($page)/route.tsx:173](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/pages/subject.%24subject.%28%24page%29/route.tsx#L173) | Cannot verify @tanstack/react-router#Link preload |
| 172 | `TQ-ROUTER-017` | [apps/web/src/pages/subject.$subject.($page)/subject.tsx:44](https://github.com/yjl9903/AnimeGarden/blob/1ed0a35f108217ba9b677d692ba60dab3a955d02/apps/web/src/pages/subject.%24subject.%28%24page%29/subject.tsx#L44) | Cannot verify @tanstack/react-router#Link preload |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.108.9 | 0 | 99 | 117 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 175 |
| `react` | 19.3.1 | 0 | 117 | 10 | 0 |
| `@tanstack/react-router` | 1.171.0 | 0 | 71 | 27 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 13 | 10 | 0 |
| `ioredis` | 6.2.0 | 0 | 1 | 5 | 1 |
| `@aws-sdk/client-s3` | 3.1194.0 | 0 | 3 | 2 | 1 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 5 | 0 | 1 |
| `hono` | 5.0.3 | 0 | 3 | 1 | 0 |
| `react-dom` | 19.3.1 | 0 | 4 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 1 | 0 | 0 |
| `date-fns` | 2.30.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **318** | **172** | **178** |

<details>
<summary>Results by rule (75 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 1 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 1 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 1 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 9 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 10 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 1 | 0 | 0 |
| [`HONO-003`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/validator/validator.ts#L167-L174) | 0 | 1 | 0 | 0 |
| [`HONO-011`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/docs/MIGRATION.md#L153-L153) | 0 | 1 | 0 | 0 |
| [`HONO-017`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/middleware/bearer-auth/index.ts#L85-L87) | 0 | 0 | 1 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 23 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 1 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 23 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 13 | 4 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 10 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 47 | 5 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 3 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 6 | 3 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 0 | 12 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 11 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 14 | 17 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 7 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 14 | 17 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 18 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 14 | 17 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 14 | 17 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 14 | 5 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 8 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 8 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 8 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 4 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 3 | 2 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 4 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 8 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 4 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 23 | 19 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 4 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 3 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 0 | 14 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 0 | 1 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 30 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 12 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 18 |
| [`ZOD-033`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2713-L2719) | 0 | 0 | 0 | 1 |
| [`ZOD-049`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L561-L574) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 94 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `date-fns` 2.30.0 (rules cover 4.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 97 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/workers-types`, `@floating-ui/react`, `@flydotio/dockerfile`, `@formkit/auto-animate`, `@hono/mcp`, `@hono/node-server`, `@hono/zod-validator`, `@iconify-json/ant-design`, `@iconify-json/carbon`, `@iconify-json/devicon`, `@iconify-json/fluent`, `@iconify-json/mage`, `@iconify-json/mdi`, `@iconify-json/mingcute`, `@iconify-json/proicons`, `@iconify-json/simple-icons`, `@iconify-json/solar`, `@modelcontextprotocol/sdk`, `@node-rs/jieba`, `@onekuma/preset.css`, `@onekuma/reset`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-popover`, `@radix-ui/react-scroll-area`, `@radix-ui/react-slot`, `@radix-ui/react-tooltip`, `@svgr/core`, `@svgr/plugin-jsx`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@tanstack/react-router-ssr-query`, `@tanstack/react-start`, `@tanstack/react-store`, `@tanstack/store`, `@total-typescript/ts-reset`, `@types/better-sqlite3`, `@types/fs-extra`, `@types/jsdom`, `@types/node`, `@types/parse-torrent`, `@types/react`, `@types/react-dom`, `@types/swagger-ui-react`, `@vite-pwa/assets-generator`, `autoprefixer`, `bgmd`, `bgmx`, `breadc`, `bumpp`, `cf`, `class-variance-authority`, `clsx`, `cmdk`, `consola`, `croner`, `date-fns-tz`, `drizzle-kit`, `fast-xml-parser`, `fs-extra`, `grammy`, `husky`, `idb`, `isbot`, `jsdom`, `lru-cache`, `lucide-react`, `memofunc`, `ohash`, `parse-torrent`, `postcss`, `postgres`, `prettier`, `rss-parser`, `scule`, `simptrad`, `sitemap`, `sonner`, `style-to-object`, `swagger-ui-react`, `tailwind-merge`, `tailwindcss-animate`, `tsx`, `turbo`, `typescript`, `unbuild`, `undici`, `unocss`, `unocss-preset-animations`, `unocss-preset-flowind`, `unocss-preset-shadcn`, `unplugin-analytics`, `unplugin-icons`, `unplugin-info`, `vite-plugin-inline`, `vite-plugin-pwa`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/yjl9903/AnimeGarden.git
cd AnimeGarden
git checkout 1ed0a35f108217ba9b677d692ba60dab3a955d02
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

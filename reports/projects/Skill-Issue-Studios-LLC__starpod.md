# Skill-Issue-Studios-LLC/starpod

The scan reported no problems. 208 of the 629 checks stayed open.

| | |
|---|---|
| Project | [Skill-Issue-Studios-LLC/starpod](https://github.com/Skill-Issue-Studios-LLC/starpod) |
| Commit | [`3c06180`](https://github.com/Skill-Issue-Studios-LLC/starpod/tree/3c06180019f4d8a05825523aa2c0b924ee873862) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 389 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 629 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 212 | The code follows the rule |
| Open | 208 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 209 | The rule does not concern this place or the installed version |
| **Total** | **629** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Skill-Issue-Studios-LLC__starpod.csv](Skill-Issue-Studios-LLC__starpod.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 205 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **208** | |

<details>
<summary>All 208 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ASTRO-003` | [packages/starpod/src/lib/episode-cues.ts:41](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/episode-cues.ts#L41) | A condition decides whether astro:content#getCollection runs |
| 2 | `ASTRO-003` | [packages/starpod/src/lib/episode-cues.ts:42](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/episode-cues.ts#L42) | A condition decides whether astro:content#getCollection runs |
| 3 | `ASTRO-011` | [packages/starpod/src/lib/remote-image.ts:59](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/remote-image.ts#L59) | Unresolved argument of astro:assets#getImage |
| 4 | `ASTRO-012` | [packages/starpod/src/lib/remote-image.ts:59](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/remote-image.ts#L59) | Cannot verify astro:assets#getImage src |
| 5 | `DRIZZLE-006` | [apps/starpod.dev/src/server/db/store.ts:112](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/db/store.ts#L112) | Unresolved argument of drizzle-orm/libsql#drizzle |
| 6 | `DRIZZLE-006` | [apps/starpod.dev/src/server/db/store.ts:193](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/db/store.ts#L193) | Unresolved argument of drizzle-orm/libsql#drizzle |
| 7 | `DRIZZLE-006` | [apps/starpod.dev/src/server/db/store.ts:343](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/db/store.ts#L343) | Unresolved argument of drizzle-orm/libsql#drizzle |
| 8 | `DRIZZLE-006` | [apps/starpod.dev/src/server/db/store.ts:354](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/db/store.ts#L354) | Unresolved argument of drizzle-orm/libsql#drizzle |
| 9 | `DRIZZLE-006` | [apps/starpod.dev/src/server/db/store.ts:364](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/db/store.ts#L364) | Unresolved argument of drizzle-orm/libsql#drizzle |
| 10 | `DRIZZLE-022` | [apps/starpod.dev/src/server/db/store.ts:96](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/db/store.ts#L96) | Cannot verify drizzle-orm/libsql#drizzle set |
| 11 | `RESEND-004` | [apps/starpod.dev/e2e-staging/helpers.ts:30](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/e2e-staging/helpers.ts#L30) | Unresolved argument of resend#Resend |
| 12 | `RESEND-004` | [apps/starpod.dev/src/server/platform/resend-mailer.ts:13](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/platform/resend-mailer.ts#L13) | Unresolved argument of resend#Resend |
| 13 | `VALIBOT-006` | [apps/starpod.dev/src/pages/api/shows/\[id\]/domains/index.ts:22](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/pages/api/shows/%5Bid%5D/domains/index.ts#L22) | Cannot verify valibot#safeParse ~run |
| 14 | `VALIBOT-006` | [apps/starpod.dev/src/server/db/store.ts:25](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/db/store.ts#L25) | Cannot verify valibot#parse ~run |
| 15 | `VALIBOT-006` | [apps/starpod.dev/src/server/db/store.ts:32](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/db/store.ts#L32) | Cannot verify valibot#parse ~run |
| 16 | `VALIBOT-006` | [apps/starpod.dev/src/server/db/store.ts:35](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/db/store.ts#L35) | A condition decides whether valibot#parse runs |
| 17 | `VALIBOT-006` | [apps/starpod.dev/src/server/db/store.ts:37](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/db/store.ts#L37) | Cannot verify valibot#parse ~run |
| 18 | `VALIBOT-006` | [apps/starpod.dev/src/server/db/store.ts:192](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/db/store.ts#L192) | Cannot verify valibot#parse ~run |
| 19 | `VALIBOT-006` | [apps/starpod.dev/src/server/db/store.ts:224](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/db/store.ts#L224) | Cannot verify valibot#parse ~run |
| 20 | `VALIBOT-006` | [apps/starpod.dev/src/server/db/store.ts:497](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/db/store.ts#L497) | Cannot verify valibot#parse ~run |
| 21 | `VALIBOT-006` | [apps/starpod.dev/src/server/feed.ts:92](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L92) | Cannot verify valibot#parse ~run |
| 22 | `VALIBOT-006` | [apps/starpod.dev/src/server/feed.ts:126](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L126) | Cannot verify valibot#parse ~run |
| 23 | `VALIBOT-006` | [apps/starpod.dev/src/server/feed.ts:174](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L174) | Cannot verify valibot#parse ~run |
| 24 | `VALIBOT-006` | [apps/starpod.dev/src/server/http.ts:44](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/http.ts#L44) | Cannot verify valibot#safeParse ~run |
| 25 | `VALIBOT-006` | [apps/starpod.dev/src/server/model.ts:16](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L16) | Cannot verify valibot#parse ~run |
| 26 | `VALIBOT-006` | [apps/starpod.dev/src/server/platform/doh-dns.ts:22](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/platform/doh-dns.ts#L22) | Cannot verify valibot#safeParse ~run |
| 27 | `VALIBOT-006` | [apps/starpod.dev/src/server/platform/polar-billing.ts:23](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/platform/polar-billing.ts#L23) | Cannot verify valibot#safeParse ~run |
| 28 | `VALIBOT-006` | [apps/starpod.dev/tests/cast.test.ts:196](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/tests/cast.test.ts#L196) | Cannot verify valibot#safeParse ~run |
| 29 | `VALIBOT-006` | [apps/starpod.dev/tests/cast.test.ts:197](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/tests/cast.test.ts#L197) | Cannot verify valibot#safeParse ~run |
| 30 | `VALIBOT-006` | [apps/starpod.dev/tests/cast.test.ts:202](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/tests/cast.test.ts#L202) | Cannot verify valibot#safeParse ~run |
| 31 | `VALIBOT-006` | [packages/starpod/src/cast/file.ts:20](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/cast/file.ts#L20) | Cannot verify valibot#parse ~run |
| 32 | `VALIBOT-006` | [packages/starpod/src/lib/cast-source.ts:30](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/cast-source.ts#L30) | Cannot verify valibot#safeParse ~run |
| 33 | `VALIBOT-006` | [packages/starpod/src/lib/rss.ts:223](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L223) | Cannot verify valibot#parse ~run |
| 34 | `VALIBOT-006` | [packages/starpod/src/utils/config.ts:297](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L297) | Cannot verify valibot#safeParse ~run |
| 35 | `VALIBOT-006` | [scripts/publish-atproto-episodes.ts:117](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/scripts/publish-atproto-episodes.ts#L117) | Cannot verify valibot#parse ~run |
| 36 | `VALIBOT-006` | [tests/unit/publish-atproto.test.ts:28](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/tests/unit/publish-atproto.test.ts#L28) | Cannot verify valibot#parse ~run |
| 37 | `VALIBOT-006` | [tests/unit/publish-atproto.test.ts:37](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/tests/unit/publish-atproto.test.ts#L37) | Cannot verify valibot#parse ~run |
| 38 | `VALIBOT-006` | [tests/unit/publish-atproto.test.ts:43](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/tests/unit/publish-atproto.test.ts#L43) | Cannot verify valibot#parse ~run |
| 39 | `VALIBOT-007` | [apps/starpod.dev/src/pages/api/feed.ts:10](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/pages/api/feed.ts#L10) | Cannot verify valibot#pipe ~run |
| 40 | `VALIBOT-007` | [apps/starpod.dev/src/pages/api/shows/\[id\]/domains/index.ts:16](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/pages/api/shows/%5Bid%5D/domains/index.ts#L16) | Cannot verify valibot#pipe ~run |
| 41 | `VALIBOT-007` | [apps/starpod.dev/src/pages/api/shows/index.ts:11](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/pages/api/shows/index.ts#L11) | Cannot verify valibot#pipe ~run |
| 42 | `VALIBOT-007` | [apps/starpod.dev/src/server/cast.ts:15](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/cast.ts#L15) | Cannot verify valibot#pipe ~run |
| 43 | `VALIBOT-007` | [apps/starpod.dev/src/server/cast.ts:18](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/cast.ts#L18) | Cannot verify valibot#pipe ~run |
| 44 | `VALIBOT-007` | [apps/starpod.dev/src/server/cast.ts:35](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/cast.ts#L35) | Cannot verify valibot#pipe ~run |
| 45 | `VALIBOT-007` | [apps/starpod.dev/src/server/cast.ts:39](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/cast.ts#L39) | Cannot verify valibot#pipe ~run |
| 46 | `VALIBOT-007` | [apps/starpod.dev/src/server/feed.ts:22](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L22) | Cannot verify valibot#pipe ~run |
| 47 | `VALIBOT-007` | [apps/starpod.dev/src/server/feed.ts:26](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L26) | Cannot verify valibot#pipe ~run |
| 48 | `VALIBOT-007` | [apps/starpod.dev/src/server/model.ts:9](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L9) | Cannot verify valibot#pipe ~run |
| 49 | `VALIBOT-007` | [packages/starpod/src/head.ts:101](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/head.ts#L101) | Cannot verify valibot#pipe ~run |
| 50 | `VALIBOT-007` | [packages/starpod/src/lib/rss.ts:169](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L169) | Cannot verify valibot#pipe ~run |
| 51 | `VALIBOT-007` | [packages/starpod/src/lib/rss.ts:190](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L190) | Cannot verify valibot#pipe ~run |
| 52 | `VALIBOT-007` | [packages/starpod/src/lib/rss.ts:200](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L200) | Cannot verify valibot#pipe ~run |
| 53 | `VALIBOT-007` | [packages/starpod/src/utils/config.ts:168](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L168) | Cannot verify valibot#pipe ~run |
| 54 | `VALIBOT-007` | [packages/starpod/src/utils/config.ts:189](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L189) | Cannot verify valibot#pipe ~run |
| 55 | `VALIBOT-007` | [packages/starpod/src/utils/config.ts:192](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L192) | Cannot verify valibot#pipe ~run |
| 56 | `VALIBOT-007` | [packages/starpod/src/utils/config.ts:206](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L206) | Cannot verify valibot#pipe ~run |
| 57 | `VALIBOT-007` | [packages/starpod/src/utils/config.ts:207](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L207) | Cannot verify valibot#pipe ~run |
| 58 | `VALIBOT-007` | [packages/starpod/src/utils/config.ts:214](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L214) | Cannot verify valibot#pipe ~run |
| 59 | `VALIBOT-007` | [packages/starpod/src/utils/config.ts:218](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L218) | Cannot verify valibot#pipe ~run |
| 60 | `VALIBOT-007` | [packages/starpod/src/utils/config.ts:222](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L222) | Cannot verify valibot#pipe ~run |
| 61 | `VALIBOT-008` | [apps/starpod.dev/src/pages/api/feed.ts:10](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/pages/api/feed.ts#L10) | Unresolved argument of valibot#pipe |
| 62 | `VALIBOT-008` | [apps/starpod.dev/src/pages/api/shows/\[id\]/domains/index.ts:16](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/pages/api/shows/%5Bid%5D/domains/index.ts#L16) | Unresolved argument of valibot#pipe |
| 63 | `VALIBOT-008` | [apps/starpod.dev/src/pages/api/shows/index.ts:11](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/pages/api/shows/index.ts#L11) | Unresolved argument of valibot#pipe |
| 64 | `VALIBOT-008` | [apps/starpod.dev/src/server/cast.ts:15](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/cast.ts#L15) | Unresolved argument of valibot#pipe |
| 65 | `VALIBOT-008` | [apps/starpod.dev/src/server/cast.ts:18](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/cast.ts#L18) | Unresolved argument of valibot#pipe |
| 66 | `VALIBOT-008` | [apps/starpod.dev/src/server/cast.ts:35](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/cast.ts#L35) | Unresolved argument of valibot#pipe |
| 67 | `VALIBOT-008` | [apps/starpod.dev/src/server/cast.ts:39](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/cast.ts#L39) | Unresolved argument of valibot#pipe |
| 68 | `VALIBOT-008` | [apps/starpod.dev/src/server/feed.ts:22](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L22) | Unresolved argument of valibot#pipe |
| 69 | `VALIBOT-008` | [apps/starpod.dev/src/server/feed.ts:26](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L26) | Unresolved argument of valibot#pipe |
| 70 | `VALIBOT-008` | [apps/starpod.dev/src/server/model.ts:9](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L9) | Unresolved argument of valibot#pipe |
| 71 | `VALIBOT-008` | [packages/starpod/src/head.ts:101](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/head.ts#L101) | Unresolved argument of valibot#pipe |
| 72 | `VALIBOT-008` | [packages/starpod/src/lib/rss.ts:169](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L169) | Unresolved argument of valibot#pipe |
| 73 | `VALIBOT-008` | [packages/starpod/src/lib/rss.ts:190](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L190) | Unresolved argument of valibot#pipe |
| 74 | `VALIBOT-008` | [packages/starpod/src/lib/rss.ts:200](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L200) | Unresolved argument of valibot#pipe |
| 75 | `VALIBOT-008` | [packages/starpod/src/utils/config.ts:168](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L168) | Unresolved argument of valibot#pipe |
| 76 | `VALIBOT-008` | [packages/starpod/src/utils/config.ts:189](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L189) | Unresolved argument of valibot#pipe |
| 77 | `VALIBOT-008` | [packages/starpod/src/utils/config.ts:192](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L192) | Unresolved argument of valibot#pipe |
| 78 | `VALIBOT-008` | [packages/starpod/src/utils/config.ts:206](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L206) | Unresolved argument of valibot#pipe |
| 79 | `VALIBOT-008` | [packages/starpod/src/utils/config.ts:207](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L207) | Unresolved argument of valibot#pipe |
| 80 | `VALIBOT-008` | [packages/starpod/src/utils/config.ts:214](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L214) | Unresolved argument of valibot#pipe |
| 81 | `VALIBOT-008` | [packages/starpod/src/utils/config.ts:218](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L218) | Unresolved argument of valibot#pipe |
| 82 | `VALIBOT-008` | [packages/starpod/src/utils/config.ts:222](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L222) | Unresolved argument of valibot#pipe |
| 83 | `VALIBOT-015` | [apps/starpod.dev/src/server/cast.ts:21](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/cast.ts#L21) | Cannot verify valibot#nullable ~run |
| 84 | `VALIBOT-015` | [apps/starpod.dev/src/server/cast.ts:22](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/cast.ts#L22) | Cannot verify valibot#optional ~run |
| 85 | `VALIBOT-015` | [apps/starpod.dev/src/server/cast.ts:23](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/cast.ts#L23) | Cannot verify valibot#optional ~run |
| 86 | `VALIBOT-015` | [apps/starpod.dev/src/server/cast.ts:24](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/cast.ts#L24) | Cannot verify valibot#optional ~run |
| 87 | `VALIBOT-015` | [apps/starpod.dev/src/server/cast.ts:26](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/cast.ts#L26) | Cannot verify valibot#optional ~run |
| 88 | `VALIBOT-015` | [apps/starpod.dev/src/server/cast.ts:27](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/cast.ts#L27) | Cannot verify valibot#optional ~run |
| 89 | `VALIBOT-015` | [apps/starpod.dev/src/server/cast.ts:27](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/cast.ts#L27) | Cannot verify valibot#optional ~run |
| 90 | `VALIBOT-015` | [apps/starpod.dev/src/server/cast.ts:30](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/cast.ts#L30) | Cannot verify valibot#record ~run |
| 91 | `VALIBOT-015` | [apps/starpod.dev/src/server/cast.ts:38](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/cast.ts#L38) | Cannot verify valibot#nullable ~run |
| 92 | `VALIBOT-015` | [apps/starpod.dev/src/server/cast.ts:40](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/cast.ts#L40) | Cannot verify valibot#array ~run |
| 93 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:27](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L27) | Cannot verify valibot#optional ~run |
| 94 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:35](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L35) | Cannot verify valibot#optional ~run |
| 95 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:36](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L36) | Cannot verify valibot#optional ~run |
| 96 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:37](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L37) | Cannot verify valibot#optional ~run |
| 97 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:38](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L38) | Cannot verify valibot#optional ~run |
| 98 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:42](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L42) | Cannot verify valibot#optional ~run |
| 99 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:43](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L43) | Cannot verify valibot#optional ~run |
| 100 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:44](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L44) | Cannot verify valibot#optional ~run |
| 101 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:45](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L45) | Cannot verify valibot#optional ~run |
| 102 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:46](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L46) | Cannot verify valibot#optional ~run |
| 103 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:47](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L47) | Cannot verify valibot#optional ~run |
| 104 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:48](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L48) | Cannot verify valibot#array ~run |
| 105 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:48](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L48) | Cannot verify valibot#optional ~run |
| 106 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:48](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L48) | Cannot verify valibot#optional ~run |
| 107 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:51](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L51) | Cannot verify valibot#array ~run |
| 108 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:51](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L51) | Cannot verify valibot#optional ~run |
| 109 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:58](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L58) | Cannot verify valibot#optional ~run |
| 110 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:59](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L59) | Cannot verify valibot#optional ~run |
| 111 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:60](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L60) | Cannot verify valibot#optional ~run |
| 112 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:61](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L61) | Cannot verify valibot#optional ~run |
| 113 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:62](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L62) | Cannot verify valibot#optional ~run |
| 114 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:62](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L62) | Cannot verify valibot#optional ~run |
| 115 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:63](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L63) | Cannot verify valibot#array ~run |
| 116 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:63](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L63) | Cannot verify valibot#optional ~run |
| 117 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:64](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L64) | Cannot verify valibot#array ~run |
| 118 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:64](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L64) | Cannot verify valibot#optional ~run |
| 119 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:151](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L151) | Cannot verify valibot#array ~run |
| 120 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:154](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L154) | Cannot verify valibot#optional ~run |
| 121 | `VALIBOT-015` | [apps/starpod.dev/src/server/feed.ts:155](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/feed.ts#L155) | Cannot verify valibot#optional ~run |
| 122 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:30](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L30) | Cannot verify valibot#array ~run |
| 123 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:31](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L31) | Cannot verify valibot#array ~run |
| 124 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:33](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L33) | Cannot verify valibot#optional ~run |
| 125 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:34](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L34) | Cannot verify valibot#optional ~run |
| 126 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:35](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L35) | Cannot verify valibot#optional ~run |
| 127 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:36](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L36) | Cannot verify valibot#optional ~run |
| 128 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:37](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L37) | Cannot verify valibot#optional ~run |
| 129 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:38](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L38) | Cannot verify valibot#optional ~run |
| 130 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:41](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L41) | Cannot verify valibot#optional ~run |
| 131 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:42](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L42) | Cannot verify valibot#array ~run |
| 132 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:46](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L46) | Cannot verify valibot#optional ~run |
| 133 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:65](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L65) | Cannot verify valibot#optional ~run |
| 134 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:66](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L66) | Cannot verify valibot#optional ~run |
| 135 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:74](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L74) | Cannot verify valibot#optional ~run |
| 136 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:75](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L75) | Cannot verify valibot#optional ~run |
| 137 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:76](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L76) | Cannot verify valibot#array ~run |
| 138 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:79](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L79) | Cannot verify valibot#optional ~run |
| 139 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:89](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L89) | Cannot verify valibot#array ~run |
| 140 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:89](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L89) | Cannot verify valibot#optional ~run |
| 141 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:91](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L91) | Cannot verify valibot#array ~run |
| 142 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:91](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L91) | Cannot verify valibot#optional ~run |
| 143 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:134](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L134) | Cannot verify valibot#optional ~run |
| 144 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:135](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L135) | Cannot verify valibot#optional ~run |
| 145 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:142](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L142) | Cannot verify valibot#optional ~run |
| 146 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:143](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L143) | Cannot verify valibot#optional ~run |
| 147 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:150](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L150) | Cannot verify valibot#optional ~run |
| 148 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:170](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L170) | Cannot verify valibot#array ~run |
| 149 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:175](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L175) | Cannot verify valibot#optional ~run |
| 150 | `VALIBOT-015` | [apps/starpod.dev/src/server/model.ts:181](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/model.ts#L181) | Cannot verify valibot#optional ~run |
| 151 | `VALIBOT-015` | [apps/starpod.dev/src/server/platform/doh-dns.ts:12](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/platform/doh-dns.ts#L12) | Cannot verify valibot#array ~run |
| 152 | `VALIBOT-015` | [apps/starpod.dev/src/server/platform/doh-dns.ts:12](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/platform/doh-dns.ts#L12) | Cannot verify valibot#optional ~run |
| 153 | `VALIBOT-015` | [apps/starpod.dev/src/server/platform/polar-billing.ts:19](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/apps/starpod.dev/src/server/platform/polar-billing.ts#L19) | Cannot verify valibot#optional ~run |
| 154 | `VALIBOT-015` | [packages/starpod/src/cast/index.ts:55](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/cast/index.ts#L55) | Cannot verify valibot#array ~run |
| 155 | `VALIBOT-015` | [packages/starpod/src/cast/index.ts:56](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/cast/index.ts#L56) | Cannot verify valibot#nullable ~run |
| 156 | `VALIBOT-015` | [packages/starpod/src/cast/index.ts:58](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/cast/index.ts#L58) | Cannot verify valibot#array ~run |
| 157 | `VALIBOT-015` | [packages/starpod/src/cast/index.ts:61](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/cast/index.ts#L61) | Cannot verify valibot#array ~run |
| 158 | `VALIBOT-015` | [packages/starpod/src/cast/index.ts:66](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/cast/index.ts#L66) | Cannot verify valibot#nullable ~run |
| 159 | `VALIBOT-015` | [packages/starpod/src/cast/index.ts:69](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/cast/index.ts#L69) | Cannot verify valibot#array ~run |
| 160 | `VALIBOT-015` | [packages/starpod/src/cast/index.ts:74](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/cast/index.ts#L74) | Cannot verify valibot#nullish ~run |
| 161 | `VALIBOT-015` | [packages/starpod/src/head.ts:26](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/head.ts#L26) | Cannot verify valibot#record ~run |
| 162 | `VALIBOT-015` | [packages/starpod/src/head.ts:26](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/head.ts#L26) | Cannot verify valibot#optional ~run |
| 163 | `VALIBOT-015` | [packages/starpod/src/head.ts:27](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/head.ts#L27) | Cannot verify valibot#optional ~run |
| 164 | `VALIBOT-015` | [packages/starpod/src/head.ts:99](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/head.ts#L99) | Cannot verify valibot#optional ~run |
| 165 | `VALIBOT-015` | [packages/starpod/src/head.ts:100](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/head.ts#L100) | Cannot verify valibot#array ~run |
| 166 | `VALIBOT-015` | [packages/starpod/src/lib/rss.ts:131](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L131) | Cannot verify valibot#optional ~run |
| 167 | `VALIBOT-015` | [packages/starpod/src/lib/rss.ts:132](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L132) | Cannot verify valibot#optional ~run |
| 168 | `VALIBOT-015` | [packages/starpod/src/lib/rss.ts:133](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L133) | Cannot verify valibot#optional ~run |
| 169 | `VALIBOT-015` | [packages/starpod/src/lib/rss.ts:188](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L188) | Cannot verify valibot#array ~run |
| 170 | `VALIBOT-015` | [packages/starpod/src/lib/rss.ts:192](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L192) | Cannot verify valibot#optional ~run |
| 171 | `VALIBOT-015` | [packages/starpod/src/lib/rss.ts:193](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L193) | Cannot verify valibot#optional ~run |
| 172 | `VALIBOT-015` | [packages/starpod/src/lib/rss.ts:194](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L194) | Cannot verify valibot#optional ~run |
| 173 | `VALIBOT-015` | [packages/starpod/src/lib/rss.ts:195](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L195) | Cannot verify valibot#optional ~run |
| 174 | `VALIBOT-015` | [packages/starpod/src/lib/rss.ts:196](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L196) | Cannot verify valibot#optional ~run |
| 175 | `VALIBOT-015` | [packages/starpod/src/lib/rss.ts:197](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L197) | Cannot verify valibot#array ~run |
| 176 | `VALIBOT-015` | [packages/starpod/src/lib/rss.ts:199](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L199) | Cannot verify valibot#optional ~run |
| 177 | `VALIBOT-015` | [packages/starpod/src/lib/rss.ts:203](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L203) | Cannot verify valibot#optional ~run |
| 178 | `VALIBOT-015` | [packages/starpod/src/lib/rss.ts:204](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L204) | Cannot verify valibot#optional ~run |
| 179 | `VALIBOT-015` | [packages/starpod/src/lib/rss.ts:205](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L205) | Cannot verify valibot#optional ~run |
| 180 | `VALIBOT-015` | [packages/starpod/src/lib/rss.ts:205](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L205) | Cannot verify valibot#optional ~run |
| 181 | `VALIBOT-015` | [packages/starpod/src/lib/rss.ts:208](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L208) | Cannot verify valibot#array ~run |
| 182 | `VALIBOT-015` | [packages/starpod/src/lib/rss.ts:211](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/lib/rss.ts#L211) | Cannot verify valibot#optional ~run |
| 183 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:191](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L191) | Cannot verify valibot#optional ~run |
| 184 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:200](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L200) | Cannot verify valibot#optional ~run |
| 185 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:201](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L201) | Cannot verify valibot#optional ~run |
| 186 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:202](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L202) | Cannot verify valibot#optional ~run |
| 187 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:208](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L208) | Cannot verify valibot#optional ~run |
| 188 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:223](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L223) | Cannot verify valibot#array ~run |
| 189 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:228](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L228) | Cannot verify valibot#optional ~run |
| 190 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:229](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L229) | Cannot verify valibot#optional ~run |
| 191 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:230](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L230) | Cannot verify valibot#optional ~run |
| 192 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:231](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L231) | Cannot verify valibot#optional ~run |
| 193 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:232](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L232) | Cannot verify valibot#optional ~run |
| 194 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:233](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L233) | Cannot verify valibot#optional ~run |
| 195 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:238](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L238) | Cannot verify valibot#array ~run |
| 196 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:238](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L238) | Cannot verify valibot#optional ~run |
| 197 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:239](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L239) | Cannot verify valibot#optional ~run |
| 198 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:247](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L247) | Cannot verify valibot#optional ~run |
| 199 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:250](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L250) | Cannot verify valibot#optional ~run |
| 200 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:255](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L255) | Cannot verify valibot#optional ~run |
| 201 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:256](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L256) | Cannot verify valibot#record ~run |
| 202 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:263](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L263) | Cannot verify valibot#optional ~run |
| 203 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:266](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L266) | Cannot verify valibot#optional ~run |
| 204 | `VALIBOT-015` | [packages/starpod/src/utils/config.ts:267](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/packages/starpod/src/utils/config.ts#L267) | Cannot verify valibot#array ~run |
| 205 | `VALIBOT-015` | [scripts/publish-atproto-episodes.ts:80](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/scripts/publish-atproto-episodes.ts#L80) | Cannot verify valibot#array ~run |
| 206 | `VALIBOT-015` | [scripts/publish-atproto-episodes.ts:85](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/scripts/publish-atproto-episodes.ts#L85) | Cannot verify valibot#optional ~run |
| 207 | `VALIBOT-015` | [scripts/publish-atproto-episodes.ts:87](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/scripts/publish-atproto-episodes.ts#L87) | Cannot verify valibot#optional ~run |
| 208 | `VALIBOT-015` | [scripts/publish-atproto-episodes.ts:88](https://github.com/Skill-Issue-Studios-LLC/starpod/blob/3c06180019f4d8a05825523aa2c0b924ee873862/scripts/publish-atproto-episodes.ts#L88) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.4.1 | 0 | 94 | 196 | 0 |
| `vitest` | 4.1.7 | 0 | 0 | 0 | 207 |
| `drizzle-orm` | 0.45.2 | 0 | 94 | 6 | 0 |
| `astro` | 7.4.14 | 0 | 15 | 4 | 0 |
| `better-auth` | 1.7.30 | 0 | 4 | 0 | 2 |
| `resend` | 6.44.0 | 0 | 2 | 2 | 0 |
| `react` | 19.2.0 | 0 | 2 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **212** | **208** | **209** |

<details>
<summary>Results by rule (37 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 2 | 0 | 0 |
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 4 | 0 | 0 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 1 | 2 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 3 | 0 | 0 |
| [`ASTRO-009`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/core/middleware/defineMiddleware.ts#L3-L5) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 4 | 0 | 0 |
| [`ASTRO-011`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L65-L75) | 0 | 0 | 1 | 0 |
| [`ASTRO-012`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L76-L85) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 2 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 2 | 0 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 13 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 6 | 5 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 57 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-022`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/query-builders/insert.ts#L348-L366) | 0 | 1 | 1 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 14 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 2 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 1 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 26 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 22 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 22 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 5 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 22 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 9 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 126 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 58 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 91 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 61 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 6 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 44 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.7 (rules cover 5.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `astro`, so their rules did not run.
- **Compiled files.** 30 bundled or binary files were left out.
- **No rule pack.** 55 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/markdown-remark`, `@astrojs/node`, `@astrojs/preact`, `@astrojs/sitemap`, `@astrojs/vercel`, `@bryanguffey/astro-standard-site`, `@eslint/js`, `@fontsource-variable/archivo`, `@fontsource-variable/familjen-grotesk`, `@fontsource-variable/jetbrains-mono`, `@libsql/client`, `@playwright/test`, `@polar-sh/sdk`, `@preact/signals`, `@remotion/cli`, `@tailwindcss/forms`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@testing-library/jest-dom`, `@testing-library/preact`, `@types/html-to-text`, `@types/node`, `@types/react`, `@typescript-eslint/parser`, `@vercel/blob`, `@vercel/sdk`, `@vercel/speed-insights`, `anchored-auto-layout`, `concurrently`, `dotenv`, `drizzle-kit`, `esbuild`, `eslint`, `eslint-plugin-astro`, `fast-xml-parser`, `globals`, `hls.js`, `html-to-text`, `jsdom`, `msw`, `pagefind`, `preact`, `prettier`, `prettier-plugin-astro`, `prettier-plugin-tailwindcss`, `prop-for-that`, `release-plan`, `remotion`, `schema-dts`, `sharp`, `tldts`, `tsx`, `typescript`, `undici`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Skill-Issue-Studios-LLC/starpod.git
cd starpod
git checkout 3c06180019f4d8a05825523aa2c0b924ee873862
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

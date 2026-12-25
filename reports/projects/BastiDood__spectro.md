# BastiDood/spectro

The scan reported no problems. 183 of the 298 checks stayed open.

| | |
|---|---|
| Project | [BastiDood/spectro](https://github.com/BastiDood/spectro) |
| Commit | [`acd2a0f`](https://github.com/BastiDood/spectro/tree/acd2a0f3f13b772e6cd8869238c821fd2ef8080f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 148 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 298 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 115 | The code follows the rule |
| Open | 183 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **298** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [BastiDood__spectro.csv](BastiDood__spectro.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 176 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| **Total** | **183** | |

<details>
<summary>All 183 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-008` | [src/lib/server/database/index.ts:219](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/database/index.ts#L219) | Unresolved argument of drizzle-orm#sql.raw |
| 2 | `DRIZZLE-008` | [src/lib/server/database/index.ts:220](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/database/index.ts#L220) | Unresolved argument of drizzle-orm#sql.raw |
| 3 | `DRIZZLE-008` | [src/lib/server/database/index.ts:221](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/database/index.ts#L221) | Unresolved argument of drizzle-orm#sql.raw |
| 4 | `DRIZZLE-008` | [src/lib/server/database/index.ts:222](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/database/index.ts#L222) | Unresolved argument of drizzle-orm#sql.raw |
| 5 | `DRIZZLE-008` | [src/lib/server/database/index.ts:223](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/database/index.ts#L223) | Unresolved argument of drizzle-orm#sql.raw |
| 6 | `DRIZZLE-008` | [src/lib/server/database/index.ts:224](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/database/index.ts#L224) | Unresolved argument of drizzle-orm#sql.raw |
| 7 | `DRIZZLE-008` | [src/lib/server/database/index.ts:225](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/database/index.ts#L225) | Unresolved argument of drizzle-orm#sql.raw |
| 8 | `DRIZZLE-008` | [src/lib/server/database/index.ts:226](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/database/index.ts#L226) | Unresolved argument of drizzle-orm#sql.raw |
| 9 | `DRIZZLE-008` | [src/lib/server/database/index.ts:227](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/database/index.ts#L227) | Unresolved argument of drizzle-orm#sql.raw |
| 10 | `DRIZZLE-008` | [src/lib/server/inngest/functions/process-channel-setup/index.ts:54](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/inngest/functions/process-channel-setup/index.ts#L54) | Unresolved argument of drizzle-orm#sql.raw |
| 11 | `DRIZZLE-008` | [src/lib/server/inngest/functions/process-channel-setup/index.ts:55](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/inngest/functions/process-channel-setup/index.ts#L55) | Unresolved argument of drizzle-orm#sql.raw |
| 12 | `DRIZZLE-008` | [src/lib/server/inngest/functions/process-channel-setup/index.ts:62](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/inngest/functions/process-channel-setup/index.ts#L62) | Unresolved argument of drizzle-orm#sql.raw |
| 13 | `DRIZZLE-008` | [src/lib/server/inngest/functions/process-channel-setup/index.ts:67](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/inngest/functions/process-channel-setup/index.ts#L67) | Unresolved argument of drizzle-orm#sql.raw |
| 14 | `DRIZZLE-008` | [src/lib/server/inngest/functions/process-channel-setup/index.ts:72](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/inngest/functions/process-channel-setup/index.ts#L72) | Unresolved argument of drizzle-orm#sql.raw |
| 15 | `VALIBOT-006` | [src/lib/server/api/discord.ts:121](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/api/discord.ts#L121) | A condition decides whether valibot#parse runs |
| 16 | `VALIBOT-006` | [src/lib/server/api/discord.ts:126](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/api/discord.ts#L126) | Cannot verify valibot#parse ~run |
| 17 | `VALIBOT-006` | [src/lib/server/api/discord.ts:156](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/api/discord.ts#L156) | A condition decides whether valibot#parse runs |
| 18 | `VALIBOT-006` | [src/lib/server/api/discord.ts:161](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/api/discord.ts#L161) | Cannot verify valibot#parse ~run |
| 19 | `VALIBOT-006` | [src/lib/server/api/discord.ts:189](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/api/discord.ts#L189) | A condition decides whether valibot#parse runs |
| 20 | `VALIBOT-006` | [src/lib/server/api/discord.ts:194](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/api/discord.ts#L194) | Cannot verify valibot#parse ~run |
| 21 | `VALIBOT-006` | [src/lib/server/api/discord.ts:221](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/api/discord.ts#L221) | A condition decides whether valibot#parse runs |
| 22 | `VALIBOT-006` | [src/lib/server/api/discord.ts:227](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/api/discord.ts#L227) | Cannot verify valibot#parse ~run |
| 23 | `VALIBOT-006` | [src/lib/server/api/discord.ts:257](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/api/discord.ts#L257) | A condition decides whether valibot#parse runs |
| 24 | `VALIBOT-006` | [src/lib/server/api/discord.ts:263](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/api/discord.ts#L263) | Cannot verify valibot#parse ~run |
| 25 | `VALIBOT-006` | [src/lib/server/api/discord.ts:293](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/api/discord.ts#L293) | Cannot verify valibot#parse ~run |
| 26 | `VALIBOT-006` | [src/lib/server/inngest/client/logger.ts:32](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/inngest/client/logger.ts#L32) | Cannot verify valibot#parse ~run |
| 27 | `VALIBOT-006` | [src/routes/webhook/discord/event/+server.ts:81](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/routes/webhook/discord/event/%2Bserver.ts#L81) | A condition decides whether valibot#parse runs |
| 28 | `VALIBOT-006` | [src/routes/webhook/discord/interaction/+server.ts:276](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/routes/webhook/discord/interaction/%2Bserver.ts#L276) | A condition decides whether valibot#parse runs |
| 29 | `VALIBOT-007` | [src/env.ts:15](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/env.ts#L15) | Cannot verify valibot#pipe ~run |
| 30 | `VALIBOT-007` | [src/env.ts:25](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/env.ts#L25) | Cannot verify valibot#pipe ~run |
| 31 | `VALIBOT-007` | [src/lib/server/models/discord/embed.ts:40](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L40) | Cannot verify valibot#pipe ~run |
| 32 | `VALIBOT-007` | [src/lib/server/models/discord/embed.ts:41](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L41) | Cannot verify valibot#pipe ~run |
| 33 | `VALIBOT-007` | [src/lib/server/models/discord/embed.ts:50](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L50) | Cannot verify valibot#pipe ~run |
| 34 | `VALIBOT-007` | [src/lib/server/models/discord/embed.ts:51](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L51) | Cannot verify valibot#pipe ~run |
| 35 | `VALIBOT-007` | [src/lib/server/models/discord/embed.ts:96](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L96) | Cannot verify valibot#pipe ~run |
| 36 | `VALIBOT-007` | [src/lib/server/models/discord/errors.ts:36](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/errors.ts#L36) | Cannot verify valibot#pipe ~run |
| 37 | `VALIBOT-007` | [src/lib/server/models/discord/interaction/application-command/chat-input/option/integer/index.ts:11](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/application-command/chat-input/option/integer/index.ts#L11) | Cannot verify valibot#pipe ~run |
| 38 | `VALIBOT-007` | [src/lib/server/models/discord/interaction/guild-member.ts:21](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/guild-member.ts#L21) | Cannot verify valibot#pipe ~run |
| 39 | `VALIBOT-007` | [src/lib/server/models/discord/message/component/modal/index.ts:25](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/modal/index.ts#L25) | Cannot verify valibot#pipe ~run |
| 40 | `VALIBOT-007` | [src/lib/server/models/discord/message/component/select/base.ts:23](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/base.ts#L23) | Cannot verify valibot#pipe ~run |
| 41 | `VALIBOT-007` | [src/lib/server/models/discord/message/component/select/base.ts:25](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/base.ts#L25) | Cannot verify valibot#pipe ~run |
| 42 | `VALIBOT-007` | [src/lib/server/models/discord/message/component/select/channel/index.ts:37](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/channel/index.ts#L37) | Cannot verify valibot#pipe ~run |
| 43 | `VALIBOT-007` | [src/lib/server/models/discord/message/component/select/string/index.ts:45](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/string/index.ts#L45) | Cannot verify valibot#pipe ~run |
| 44 | `VALIBOT-008` | [src/env.ts:15](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/env.ts#L15) | Unresolved argument of valibot#pipe |
| 45 | `VALIBOT-008` | [src/env.ts:25](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/env.ts#L25) | Unresolved argument of valibot#pipe |
| 46 | `VALIBOT-008` | [src/lib/server/models/discord/embed.ts:40](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L40) | Unresolved argument of valibot#pipe |
| 47 | `VALIBOT-008` | [src/lib/server/models/discord/embed.ts:41](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L41) | Unresolved argument of valibot#pipe |
| 48 | `VALIBOT-008` | [src/lib/server/models/discord/embed.ts:50](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L50) | Unresolved argument of valibot#pipe |
| 49 | `VALIBOT-008` | [src/lib/server/models/discord/embed.ts:51](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L51) | Unresolved argument of valibot#pipe |
| 50 | `VALIBOT-008` | [src/lib/server/models/discord/embed.ts:96](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L96) | Unresolved argument of valibot#pipe |
| 51 | `VALIBOT-008` | [src/lib/server/models/discord/errors.ts:36](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/errors.ts#L36) | Unresolved argument of valibot#pipe |
| 52 | `VALIBOT-008` | [src/lib/server/models/discord/interaction/application-command/chat-input/option/integer/index.ts:11](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/application-command/chat-input/option/integer/index.ts#L11) | Unresolved argument of valibot#pipe |
| 53 | `VALIBOT-008` | [src/lib/server/models/discord/interaction/guild-member.ts:21](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/guild-member.ts#L21) | Unresolved argument of valibot#pipe |
| 54 | `VALIBOT-008` | [src/lib/server/models/discord/message/component/modal/index.ts:25](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/modal/index.ts#L25) | Unresolved argument of valibot#pipe |
| 55 | `VALIBOT-008` | [src/lib/server/models/discord/message/component/select/base.ts:23](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/base.ts#L23) | Unresolved argument of valibot#pipe |
| 56 | `VALIBOT-008` | [src/lib/server/models/discord/message/component/select/base.ts:25](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/base.ts#L25) | Unresolved argument of valibot#pipe |
| 57 | `VALIBOT-008` | [src/lib/server/models/discord/message/component/select/channel/index.ts:37](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/channel/index.ts#L37) | Unresolved argument of valibot#pipe |
| 58 | `VALIBOT-008` | [src/lib/server/models/discord/message/component/select/string/index.ts:45](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/string/index.ts#L45) | Unresolved argument of valibot#pipe |
| 59 | `VALIBOT-015` | [src/lib/server/inngest/client/logger.ts:18](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/inngest/client/logger.ts#L18) | Cannot verify valibot#array ~run |
| 60 | `VALIBOT-015` | [src/lib/server/inngest/client/logger.ts:19](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/inngest/client/logger.ts#L19) | Cannot verify valibot#record ~run |
| 61 | `VALIBOT-015` | [src/lib/server/inngest/client/logger.ts:24](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/inngest/client/logger.ts#L24) | Cannot verify valibot#optional ~run |
| 62 | `VALIBOT-015` | [src/lib/server/inngest/functions/process-channel-setup/schema.ts:12](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/inngest/functions/process-channel-setup/schema.ts#L12) | Cannot verify valibot#nullable ~run |
| 63 | `VALIBOT-015` | [src/lib/server/inngest/functions/process-channel-setup/schema.ts:13](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/inngest/functions/process-channel-setup/schema.ts#L13) | Cannot verify valibot#nullable ~run |
| 64 | `VALIBOT-015` | [src/lib/server/inngest/functions/process-channel-setup/schema.ts:14](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/inngest/functions/process-channel-setup/schema.ts#L14) | Cannot verify valibot#nullable ~run |
| 65 | `VALIBOT-015` | [src/lib/server/inngest/functions/process-confession-submission/schema.ts:7](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/inngest/functions/process-confession-submission/schema.ts#L7) | Cannot verify valibot#nullable ~run |
| 66 | `VALIBOT-015` | [src/lib/server/inngest/functions/process-confession-submission/schema.ts:39](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/inngest/functions/process-confession-submission/schema.ts#L39) | Cannot verify valibot#nullable ~run |
| 67 | `VALIBOT-015` | [src/lib/server/inngest/functions/process-confession-submission/schema.ts:45](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/inngest/functions/process-confession-submission/schema.ts#L45) | Cannot verify valibot#nullable ~run |
| 68 | `VALIBOT-015` | [src/lib/server/inngest/functions/process-confession-submission/schema.ts:46](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/inngest/functions/process-confession-submission/schema.ts#L46) | Cannot verify valibot#nullable ~run |
| 69 | `VALIBOT-015` | [src/lib/server/inngest/functions/process-confession-submission/schema.ts:47](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/inngest/functions/process-confession-submission/schema.ts#L47) | Cannot verify valibot#nullable ~run |
| 70 | `VALIBOT-015` | [src/lib/server/models/discord/allowed-mentions.ts:12](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/allowed-mentions.ts#L12) | Cannot verify valibot#array ~run |
| 71 | `VALIBOT-015` | [src/lib/server/models/discord/allowed-mentions.ts:15](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/allowed-mentions.ts#L15) | Cannot verify valibot#array ~run |
| 72 | `VALIBOT-015` | [src/lib/server/models/discord/allowed-mentions.ts:16](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/allowed-mentions.ts#L16) | Cannot verify valibot#array ~run |
| 73 | `VALIBOT-015` | [src/lib/server/models/discord/attachment/index.ts:8](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/attachment/index.ts#L8) | Cannot verify valibot#optional ~run |
| 74 | `VALIBOT-015` | [src/lib/server/models/discord/attachment/index.ts:9](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/attachment/index.ts#L9) | Cannot verify valibot#optional ~run |
| 75 | `VALIBOT-015` | [src/lib/server/models/discord/attachment/index.ts:10](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/attachment/index.ts#L10) | Cannot verify valibot#optional ~run |
| 76 | `VALIBOT-015` | [src/lib/server/models/discord/attachment/index.ts:14](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/attachment/index.ts#L14) | Cannot verify valibot#optional ~run |
| 77 | `VALIBOT-015` | [src/lib/server/models/discord/attachment/index.ts:14](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/attachment/index.ts#L14) | Cannot verify valibot#nullable ~run |
| 78 | `VALIBOT-015` | [src/lib/server/models/discord/attachment/index.ts:15](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/attachment/index.ts#L15) | Cannot verify valibot#optional ~run |
| 79 | `VALIBOT-015` | [src/lib/server/models/discord/attachment/index.ts:15](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/attachment/index.ts#L15) | Cannot verify valibot#nullable ~run |
| 80 | `VALIBOT-015` | [src/lib/server/models/discord/channel.ts:24](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/channel.ts#L24) | Cannot verify valibot#nullish ~run |
| 81 | `VALIBOT-015` | [src/lib/server/models/discord/channel.ts:41](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/channel.ts#L41) | Cannot verify valibot#nullish ~run |
| 82 | `VALIBOT-015` | [src/lib/server/models/discord/channel.ts:42](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/channel.ts#L42) | Cannot verify valibot#optional ~run |
| 83 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:31](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L31) | Cannot verify valibot#optional ~run |
| 84 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:32](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L32) | Cannot verify valibot#optional ~run |
| 85 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:39](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L39) | Cannot verify valibot#optional ~run |
| 86 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:40](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L40) | Cannot verify valibot#optional ~run |
| 87 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:41](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L41) | Cannot verify valibot#optional ~run |
| 88 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:42](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L42) | Cannot verify valibot#optional ~run |
| 89 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:48](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L48) | Cannot verify valibot#optional ~run |
| 90 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:49](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L49) | Cannot verify valibot#optional ~run |
| 91 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:50](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L50) | Cannot verify valibot#optional ~run |
| 92 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:51](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L51) | Cannot verify valibot#optional ~run |
| 93 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:57](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L57) | Cannot verify valibot#optional ~run |
| 94 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:58](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L58) | Cannot verify valibot#optional ~run |
| 95 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:65](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L65) | Cannot verify valibot#optional ~run |
| 96 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:66](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L66) | Cannot verify valibot#optional ~run |
| 97 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:67](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L67) | Cannot verify valibot#optional ~run |
| 98 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:75](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L75) | Cannot verify valibot#optional ~run |
| 99 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:81](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L81) | Cannot verify valibot#optional ~run |
| 100 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:92](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L92) | Cannot verify valibot#optional ~run |
| 101 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:93](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L93) | Cannot verify valibot#optional ~run |
| 102 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:94](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L94) | Cannot verify valibot#optional ~run |
| 103 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:95](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L95) | Cannot verify valibot#optional ~run |
| 104 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:96](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L96) | Cannot verify valibot#optional ~run |
| 105 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:97](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L97) | Cannot verify valibot#optional ~run |
| 106 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:98](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L98) | Cannot verify valibot#optional ~run |
| 107 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:99](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L99) | Cannot verify valibot#optional ~run |
| 108 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:100](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L100) | Cannot verify valibot#optional ~run |
| 109 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:101](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L101) | Cannot verify valibot#optional ~run |
| 110 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:102](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L102) | Cannot verify valibot#optional ~run |
| 111 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:103](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L103) | Cannot verify valibot#array ~run |
| 112 | `VALIBOT-015` | [src/lib/server/models/discord/embed.ts:103](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/embed.ts#L103) | Cannot verify valibot#optional ~run |
| 113 | `VALIBOT-015` | [src/lib/server/models/discord/event/guild.ts:9](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/event/guild.ts#L9) | Cannot verify valibot#nullable ~run |
| 114 | `VALIBOT-015` | [src/lib/server/models/discord/event/guild.ts:10](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/event/guild.ts#L10) | Cannot verify valibot#nullable ~run |
| 115 | `VALIBOT-015` | [src/lib/server/models/discord/event/index.ts:34](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/event/index.ts#L34) | Cannot verify valibot#array ~run |
| 116 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/application-command/base.ts:14](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/application-command/base.ts#L14) | Cannot verify valibot#optional ~run |
| 117 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/application-command/chat-input/index.ts:15](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/application-command/chat-input/index.ts#L15) | Cannot verify valibot#optional ~run |
| 118 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/application-command/chat-input/index.ts:16](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/application-command/chat-input/index.ts#L16) | Cannot verify valibot#array ~run |
| 119 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/application-command/chat-input/index.ts:16](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/application-command/chat-input/index.ts#L16) | Cannot verify valibot#optional ~run |
| 120 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/application-command/chat-input/option/subcommand/index.ts:19](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/application-command/chat-input/option/subcommand/index.ts#L19) | Cannot verify valibot#array ~run |
| 121 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/base.ts:19](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/base.ts#L19) | Cannot verify valibot#optional ~run |
| 122 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/base.ts:20](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/base.ts#L20) | Cannot verify valibot#optional ~run |
| 123 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/base.ts:21](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/base.ts#L21) | Cannot verify valibot#optional ~run |
| 124 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/base.ts:23](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/base.ts#L23) | Cannot verify valibot#optional ~run |
| 125 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/base.ts:24](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/base.ts#L24) | Cannot verify valibot#optional ~run |
| 126 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/guild-member.ts:16](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/guild-member.ts#L16) | Cannot verify valibot#optional ~run |
| 127 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/guild-member.ts:17](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/guild-member.ts#L17) | Cannot verify valibot#nullish ~run |
| 128 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/guild-member.ts:18](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/guild-member.ts#L18) | Cannot verify valibot#nullish ~run |
| 129 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/guild-member.ts:19](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/guild-member.ts#L19) | Cannot verify valibot#array ~run |
| 130 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/guild-member.ts:20](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/guild-member.ts#L20) | Cannot verify valibot#optional ~run |
| 131 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/message-component/snowflake-select/index.ts:18](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/message-component/snowflake-select/index.ts#L18) | Cannot verify valibot#array ~run |
| 132 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/message-component/string-select/index.ts:11](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/message-component/string-select/index.ts#L11) | Cannot verify valibot#array ~run |
| 133 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/modal-submit/index.ts:14](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/modal-submit/index.ts#L14) | Cannot verify valibot#optional ~run |
| 134 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/resolved.ts:10](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/resolved.ts#L10) | Cannot verify valibot#record ~run |
| 135 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/resolved.ts:11](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/resolved.ts#L11) | Cannot verify valibot#record ~run |
| 136 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/resolved.ts:13](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/resolved.ts#L13) | Cannot verify valibot#record ~run |
| 137 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/resolved.ts:14](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/resolved.ts#L14) | Cannot verify valibot#record ~run |
| 138 | `VALIBOT-015` | [src/lib/server/models/discord/interaction/resolved.ts:15](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/resolved.ts#L15) | Cannot verify valibot#record ~run |
| 139 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/emoji.ts:6](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/emoji.ts#L6) | Cannot verify valibot#optional ~run |
| 140 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/emoji.ts:6](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/emoji.ts#L6) | Cannot verify valibot#nullable ~run |
| 141 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/emoji.ts:7](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/emoji.ts#L7) | Cannot verify valibot#nullable ~run |
| 142 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/emoji.ts:8](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/emoji.ts#L8) | Cannot verify valibot#optional ~run |
| 143 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/emoji.ts:9](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/emoji.ts#L9) | Cannot verify valibot#optional ~run |
| 144 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/emoji.ts:10](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/emoji.ts#L10) | Cannot verify valibot#optional ~run |
| 145 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/emoji.ts:11](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/emoji.ts#L11) | Cannot verify valibot#optional ~run |
| 146 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/file-upload/index.ts:16](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/file-upload/index.ts#L16) | Cannot verify valibot#array ~run |
| 147 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/file-upload/index.ts:16](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/file-upload/index.ts#L16) | Cannot verify valibot#optional ~run |
| 148 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/modal/index.ts:25](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/modal/index.ts#L25) | Cannot verify valibot#array ~run |
| 149 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/select/base.ts:21](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/base.ts#L21) | Cannot verify valibot#optional ~run |
| 150 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/select/base.ts:23](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/base.ts#L23) | Cannot verify valibot#optional ~run |
| 151 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/select/base.ts:25](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/base.ts#L25) | Cannot verify valibot#optional ~run |
| 152 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/select/base.ts:27](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/base.ts#L27) | Cannot verify valibot#optional ~run |
| 153 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/select/channel/index.ts:37](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/channel/index.ts#L37) | Cannot verify valibot#array ~run |
| 154 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/select/channel/index.ts:37](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/channel/index.ts#L37) | Cannot verify valibot#optional ~run |
| 155 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/select/channel/index.ts:39](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/channel/index.ts#L39) | Cannot verify valibot#array ~run |
| 156 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/select/channel/index.ts:39](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/channel/index.ts#L39) | Cannot verify valibot#optional ~run |
| 157 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/select/mentionable/index.ts:43](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/mentionable/index.ts#L43) | Cannot verify valibot#array ~run |
| 158 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/select/mentionable/index.ts:43](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/mentionable/index.ts#L43) | Cannot verify valibot#optional ~run |
| 159 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/select/role/index.ts:28](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/role/index.ts#L28) | Cannot verify valibot#array ~run |
| 160 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/select/role/index.ts:28](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/role/index.ts#L28) | Cannot verify valibot#optional ~run |
| 161 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/select/string/index.ts:27](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/string/index.ts#L27) | Cannot verify valibot#optional ~run |
| 162 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/select/string/index.ts:29](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/string/index.ts#L29) | Cannot verify valibot#optional ~run |
| 163 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/select/string/index.ts:31](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/string/index.ts#L31) | Cannot verify valibot#optional ~run |
| 164 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/select/string/index.ts:45](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/string/index.ts#L45) | Cannot verify valibot#array ~run |
| 165 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/select/user/index.ts:28](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/user/index.ts#L28) | Cannot verify valibot#array ~run |
| 166 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/select/user/index.ts:28](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/select/user/index.ts#L28) | Cannot verify valibot#optional ~run |
| 167 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/text-display/index.ts:14](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/text-display/index.ts#L14) | Cannot verify valibot#optional ~run |
| 168 | `VALIBOT-015` | [src/lib/server/models/discord/message/component/text-input/index.ts:17](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/component/text-input/index.ts#L17) | Cannot verify valibot#optional ~run |
| 169 | `VALIBOT-015` | [src/lib/server/models/discord/message/index.ts:18](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/index.ts#L18) | Cannot verify valibot#array ~run |
| 170 | `VALIBOT-015` | [src/lib/server/models/discord/message/index.ts:18](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/index.ts#L18) | Cannot verify valibot#optional ~run |
| 171 | `VALIBOT-015` | [src/lib/server/models/discord/message/index.ts:19](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/index.ts#L19) | Cannot verify valibot#array ~run |
| 172 | `VALIBOT-015` | [src/lib/server/models/discord/message/index.ts:19](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/index.ts#L19) | Cannot verify valibot#optional ~run |
| 173 | `VALIBOT-015` | [src/lib/server/models/discord/message/index.ts:20](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/index.ts#L20) | Cannot verify valibot#optional ~run |
| 174 | `VALIBOT-015` | [src/lib/server/models/discord/message/reference/base.ts:11](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/reference/base.ts#L11) | Cannot verify valibot#optional ~run |
| 175 | `VALIBOT-015` | [src/lib/server/models/discord/message/reference/base.ts:12](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/reference/base.ts#L12) | Cannot verify valibot#optional ~run |
| 176 | `VALIBOT-015` | [src/lib/server/models/discord/message/reference/base.ts:13](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/reference/base.ts#L13) | Cannot verify valibot#optional ~run |
| 177 | `VALIBOT-015` | [src/lib/server/models/discord/message/reference/default/index.ts:12](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/message/reference/default/index.ts#L12) | Cannot verify valibot#optional ~run |
| 178 | `VALIBOT-015` | [src/lib/server/models/discord/user.ts:9](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/user.ts#L9) | Cannot verify valibot#nullable ~run |
| 179 | `VALIBOT-015` | [src/lib/server/models/discord/user.ts:10](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/user.ts#L10) | Cannot verify valibot#nullable ~run |
| 180 | `VALIBOT-017` | [src/lib/server/models/discord/attachment/index.ts:19](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/attachment/index.ts#L19) | Cannot verify valibot#pick ~run |
| 181 | `VALIBOT-017` | [src/lib/server/models/discord/interaction/resolved.ts:8](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/src/lib/server/models/discord/interaction/resolved.ts#L8) | Cannot verify valibot#partial ~run |
| 182 | `VITE-007` | [vite.config.ts:11](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/vite.config.ts#L11) | Unresolved argument of vite#loadEnv |
| 183 | `VITE-007` | [vite.config.ts:21](https://github.com/BastiDood/spectro/blob/acd2a0f3f13b772e6cd8869238c821fd2ef8080f/vite.config.ts#L21) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.6.0 | 0 | 93 | 167 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 7 | 14 | 0 |
| `@sveltejs/kit` | 3.5.2 | 0 | 9 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 3 | 2 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `svelte` | 5.61.0 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **115** | **183** | **0** |

<details>
<summary>Results by rule (19 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 7 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 14 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-001`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/package.json#L197-L199) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-002`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86) | 0 | 8 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 14 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 15 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 15 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 4 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 9 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 3 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 121 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 77 | 0 | 0 |
| [`VALIBOT-017`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/partial/partial.ts#L280-L298) | 0 | 0 | 2 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 2 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 2 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 40 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@bastidood/eslint-plugin-imsort`, `@eslint/css`, `@eslint/js`, `@html-eslint/eslint-plugin`, `@html-eslint/eslint-plugin-svelte`, `@iconify-icons/ic`, `@iconify-icons/simple-icons`, `@iconify/svelte`, `@neondatabase/serverless`, `@noble/ed25519`, `@opentelemetry/api`, `@opentelemetry/api-logs`, `@opentelemetry/exporter-logs-otlp-http`, `@opentelemetry/exporter-trace-otlp-proto`, `@opentelemetry/instrumentation-pg`, `@opentelemetry/sdk-logs`, `@opentelemetry/sdk-trace`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/semantic-conventions`, `@sveltejs/adapter-vercel`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@types/node`, `@types/pg`, `@vercel/otel`, `daisyui`, `dotenv-cli`, `drizzle-kit`, `eslint`, `eslint-config-prettier`, `eslint-plugin-svelte`, `globals`, `inngest`, `prettier`, `prettier-plugin-svelte`, `prettier-plugin-tailwindcss`, `svelte-check`, `tailwind-csstree`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/BastiDood/spectro.git
cd spectro
git checkout acd2a0f3f13b772e6cd8869238c821fd2ef8080f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# Brandon-Allshouse/Discord-Security-Bot

The scan reported no problems. 209 of the 534 checks stayed open.

| | |
|---|---|
| Project | [Brandon-Allshouse/Discord-Security-Bot](https://github.com/Brandon-Allshouse/Discord-Security-Bot) |
| Commit | [`1fce227`](https://github.com/Brandon-Allshouse/Discord-Security-Bot/tree/1fce227c81c9ad093f835c0139fa936fa64aed5d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 128 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 534 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 221 | The code follows the rule |
| Open | 209 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 104 | The rule does not concern this place or the installed version |
| **Total** | **534** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Brandon-Allshouse__Discord-Security-Bot.csv](Brandon-Allshouse__Discord-Security-Bot.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 192 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 17 | It is added in a way that the source does not show completely. |
| **Total** | **209** | |

<details>
<summary>All 209 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [apps/api/src/bot-link.ts:86](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/bot-link.ts#L86) | A condition decides whether bullmq#Queue runs |
| 2 | `BULLMQ-002` | [apps/api/src/index.ts:33](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/index.ts#L33) | Unresolved argument of bullmq#Queue |
| 3 | `BULLMQ-002` | [apps/bot/src/shard.ts:53](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/shard.ts#L53) | Unresolved argument of bullmq#Queue |
| 4 | `BULLMQ-002` | [apps/worker/src/index.ts:31](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/index.ts#L31) | Unresolved argument of bullmq#Queue |
| 5 | `BULLMQ-002` | [apps/worker/src/index.ts:67](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/index.ts#L67) | Unresolved argument of bullmq#Queue |
| 6 | `BULLMQ-002` | [apps/worker/src/jobs.test.ts:259](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L259) | Unresolved argument of bullmq#Queue |
| 7 | `BULLMQ-002` | [apps/worker/src/jobs.test.ts:260](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L260) | Unresolved argument of bullmq#Queue |
| 8 | `BULLMQ-002` | [apps/worker/src/jobs.test.ts:299](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L299) | Unresolved argument of bullmq#Queue |
| 9 | `BULLMQ-002` | [apps/worker/src/jobs.test.ts:418](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L418) | Unresolved argument of bullmq#Queue |
| 10 | `BULLMQ-003` | [apps/api/src/bot-link.test.ts:75](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/bot-link.test.ts#L75) | Unresolved argument of bullmq#Worker |
| 11 | `BULLMQ-003` | [apps/api/src/bot-link.test.ts:95](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/bot-link.test.ts#L95) | Unresolved argument of bullmq#Worker |
| 12 | `BULLMQ-003` | [apps/bot/src/shard.ts:96](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/shard.ts#L96) | Unresolved argument of bullmq#Worker |
| 13 | `BULLMQ-003` | [apps/worker/src/index.ts:72](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/index.ts#L72) | Unresolved argument of bullmq#Worker |
| 14 | `BULLMQ-003` | [apps/worker/src/workers.ts:26](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/workers.ts#L26) | Unresolved argument of bullmq#Worker |
| 15 | `BULLMQ-003` | [apps/worker/src/workers.ts:40](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/workers.ts#L40) | A condition decides whether bullmq#Worker runs |
| 16 | `BULLMQ-004` | [apps/api/src/bot-link.ts:87](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/bot-link.ts#L87) | A condition decides whether bullmq#QueueEvents runs |
| 17 | `BULLMQ-007` | [apps/worker/src/jobs.test.ts:422](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L422) | Cannot verify bullmq#Queue priority |
| 18 | `BULLMQ-013` | [apps/worker/src/index.ts:71](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/index.ts#L71) | Cannot verify bullmq#Queue pattern, every |
| 19 | `FASTIFY-014` | [apps/api/src/app.ts:197](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L197) | Cannot verify fastify#fastify handlerTimeout |
| 20 | `FASTIFY-014` | [apps/api/src/app.ts:199](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L199) | Cannot verify fastify#fastify handlerTimeout |
| 21 | `FASTIFY-014` | [apps/api/src/app.ts:206](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L206) | Cannot verify fastify#fastify handlerTimeout |
| 22 | `FASTIFY-014` | [apps/api/src/app.ts:228](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L228) | Cannot verify fastify#fastify handlerTimeout |
| 23 | `FASTIFY-014` | [apps/api/src/app.ts:235](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L235) | Cannot verify fastify#fastify handlerTimeout |
| 24 | `FASTIFY-014` | [apps/api/src/app.ts:248](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L248) | Cannot verify fastify#fastify handlerTimeout |
| 25 | `FASTIFY-014` | [apps/api/src/app.ts:275](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L275) | Cannot verify fastify#fastify handlerTimeout |
| 26 | `FASTIFY-014` | [apps/api/src/app.ts:293](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L293) | Cannot verify fastify#fastify handlerTimeout |
| 27 | `FASTIFY-014` | [apps/api/src/app.ts:311](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L311) | Cannot verify fastify#fastify handlerTimeout |
| 28 | `FASTIFY-014` | [apps/api/src/app.ts:332](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L332) | Cannot verify fastify#fastify handlerTimeout |
| 29 | `FASTIFY-014` | [apps/api/src/app.ts:379](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L379) | Cannot verify fastify#fastify handlerTimeout |
| 30 | `FASTIFY-014` | [apps/api/src/app.ts:389](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L389) | Cannot verify fastify#fastify handlerTimeout |
| 31 | `FASTIFY-014` | [apps/api/src/app.ts:402](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L402) | Cannot verify fastify#fastify handlerTimeout |
| 32 | `FASTIFY-014` | [apps/dashboard/src/app.ts:195](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L195) | Cannot verify fastify#fastify handlerTimeout |
| 33 | `FASTIFY-014` | [apps/dashboard/src/app.ts:197](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L197) | Cannot verify fastify#fastify handlerTimeout |
| 34 | `FASTIFY-014` | [apps/dashboard/src/app.ts:199](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L199) | Cannot verify fastify#fastify handlerTimeout |
| 35 | `FASTIFY-014` | [apps/dashboard/src/app.ts:204](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L204) | Cannot verify fastify#fastify handlerTimeout |
| 36 | `FASTIFY-014` | [apps/dashboard/src/app.ts:221](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L221) | Cannot verify fastify#fastify handlerTimeout |
| 37 | `FASTIFY-014` | [apps/dashboard/src/app.ts:256](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L256) | Cannot verify fastify#fastify handlerTimeout |
| 38 | `FASTIFY-014` | [apps/dashboard/src/app.ts:263](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L263) | Cannot verify fastify#fastify handlerTimeout |
| 39 | `FASTIFY-014` | [apps/dashboard/src/app.ts:270](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L270) | Cannot verify fastify#fastify handlerTimeout |
| 40 | `FASTIFY-014` | [apps/dashboard/src/app.ts:287](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L287) | Cannot verify fastify#fastify handlerTimeout |
| 41 | `FASTIFY-014` | [apps/dashboard/src/app.ts:294](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L294) | Cannot verify fastify#fastify handlerTimeout |
| 42 | `FASTIFY-014` | [apps/dashboard/src/app.ts:301](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L301) | Cannot verify fastify#fastify handlerTimeout |
| 43 | `FASTIFY-014` | [apps/dashboard/src/app.ts:309](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L309) | Cannot verify fastify#fastify handlerTimeout |
| 44 | `FASTIFY-014` | [apps/dashboard/src/app.ts:322](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L322) | Cannot verify fastify#fastify handlerTimeout |
| 45 | `FASTIFY-014` | [apps/dashboard/src/app.ts:332](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L332) | Cannot verify fastify#fastify handlerTimeout |
| 46 | `FASTIFY-014` | [apps/dashboard/src/app.ts:349](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L349) | Cannot verify fastify#fastify handlerTimeout |
| 47 | `FASTIFY-016` | [apps/api/src/app.ts:197](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L197) | Cannot verify fastify#fastify bodyLimit |
| 48 | `FASTIFY-016` | [apps/api/src/app.ts:199](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L199) | Cannot verify fastify#fastify bodyLimit |
| 49 | `FASTIFY-016` | [apps/api/src/app.ts:206](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L206) | Cannot verify fastify#fastify bodyLimit |
| 50 | `FASTIFY-016` | [apps/api/src/app.ts:228](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L228) | Cannot verify fastify#fastify bodyLimit |
| 51 | `FASTIFY-016` | [apps/api/src/app.ts:235](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L235) | Cannot verify fastify#fastify bodyLimit |
| 52 | `FASTIFY-016` | [apps/api/src/app.ts:248](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L248) | Cannot verify fastify#fastify bodyLimit |
| 53 | `FASTIFY-016` | [apps/api/src/app.ts:275](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L275) | Cannot verify fastify#fastify bodyLimit |
| 54 | `FASTIFY-016` | [apps/api/src/app.ts:293](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L293) | Cannot verify fastify#fastify bodyLimit |
| 55 | `FASTIFY-016` | [apps/api/src/app.ts:311](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L311) | Cannot verify fastify#fastify bodyLimit |
| 56 | `FASTIFY-016` | [apps/api/src/app.ts:332](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L332) | Cannot verify fastify#fastify bodyLimit |
| 57 | `FASTIFY-016` | [apps/api/src/app.ts:379](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L379) | Cannot verify fastify#fastify bodyLimit |
| 58 | `FASTIFY-016` | [apps/api/src/app.ts:389](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L389) | Cannot verify fastify#fastify bodyLimit |
| 59 | `FASTIFY-016` | [apps/api/src/app.ts:402](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L402) | Cannot verify fastify#fastify bodyLimit |
| 60 | `FASTIFY-016` | [apps/dashboard/src/app.ts:195](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L195) | Cannot verify fastify#fastify bodyLimit |
| 61 | `FASTIFY-016` | [apps/dashboard/src/app.ts:197](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L197) | Cannot verify fastify#fastify bodyLimit |
| 62 | `FASTIFY-016` | [apps/dashboard/src/app.ts:199](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L199) | Cannot verify fastify#fastify bodyLimit |
| 63 | `FASTIFY-016` | [apps/dashboard/src/app.ts:204](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L204) | Cannot verify fastify#fastify bodyLimit |
| 64 | `FASTIFY-016` | [apps/dashboard/src/app.ts:221](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L221) | Cannot verify fastify#fastify bodyLimit |
| 65 | `FASTIFY-016` | [apps/dashboard/src/app.ts:256](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L256) | Cannot verify fastify#fastify bodyLimit |
| 66 | `FASTIFY-016` | [apps/dashboard/src/app.ts:263](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L263) | Cannot verify fastify#fastify bodyLimit |
| 67 | `FASTIFY-016` | [apps/dashboard/src/app.ts:270](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L270) | Cannot verify fastify#fastify bodyLimit |
| 68 | `FASTIFY-016` | [apps/dashboard/src/app.ts:287](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L287) | Cannot verify fastify#fastify bodyLimit |
| 69 | `FASTIFY-016` | [apps/dashboard/src/app.ts:294](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L294) | Cannot verify fastify#fastify bodyLimit |
| 70 | `FASTIFY-016` | [apps/dashboard/src/app.ts:301](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L301) | Cannot verify fastify#fastify bodyLimit |
| 71 | `FASTIFY-016` | [apps/dashboard/src/app.ts:309](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L309) | Cannot verify fastify#fastify bodyLimit |
| 72 | `FASTIFY-016` | [apps/dashboard/src/app.ts:322](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L322) | Cannot verify fastify#fastify bodyLimit |
| 73 | `FASTIFY-016` | [apps/dashboard/src/app.ts:332](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L332) | Cannot verify fastify#fastify bodyLimit |
| 74 | `FASTIFY-016` | [apps/dashboard/src/app.ts:349](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L349) | Cannot verify fastify#fastify bodyLimit |
| 75 | `FASTIFY-021` | [apps/api/src/app.ts:197](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L197) | Cannot verify fastify#fastify schema.body |
| 76 | `FASTIFY-021` | [apps/api/src/app.ts:199](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L199) | Cannot verify fastify#fastify schema.body |
| 77 | `FASTIFY-021` | [apps/api/src/app.ts:235](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L235) | Cannot verify fastify#fastify schema.body |
| 78 | `FASTIFY-021` | [apps/api/src/app.ts:248](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L248) | Cannot verify fastify#fastify schema.body |
| 79 | `FASTIFY-021` | [apps/dashboard/src/app.ts:195](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L195) | Cannot verify fastify#fastify schema.body |
| 80 | `FASTIFY-021` | [apps/dashboard/src/app.ts:197](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L197) | Cannot verify fastify#fastify schema.body |
| 81 | `FASTIFY-021` | [apps/dashboard/src/app.ts:199](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L199) | Cannot verify fastify#fastify schema.body |
| 82 | `FASTIFY-021` | [apps/dashboard/src/app.ts:204](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L204) | Cannot verify fastify#fastify schema.body |
| 83 | `FASTIFY-021` | [apps/dashboard/src/app.ts:221](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L221) | Cannot verify fastify#fastify schema.body |
| 84 | `FASTIFY-021` | [apps/dashboard/src/app.ts:263](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L263) | Cannot verify fastify#fastify schema.body |
| 85 | `FASTIFY-021` | [apps/dashboard/src/app.ts:270](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/app.ts#L270) | Cannot verify fastify#fastify schema.body |
| 86 | `IOREDIS-009` | [apps/api/src/bot-link.test.ts:25](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/bot-link.test.ts#L25) | Cannot verify ioredis#Redis protocol |
| 87 | `IOREDIS-009` | [apps/api/src/bot-link.test.ts:32](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/bot-link.test.ts#L32) | Cannot verify ioredis#Redis protocol |
| 88 | `IOREDIS-009` | [apps/api/src/index.ts:22](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/index.ts#L22) | Cannot verify ioredis#Redis protocol |
| 89 | `IOREDIS-009` | [apps/api/src/index.ts:27](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/index.ts#L27) | Cannot verify ioredis#Redis protocol |
| 90 | `IOREDIS-009` | [apps/bot/src/bot.test.ts:95](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/bot.test.ts#L95) | Cannot verify ioredis#Redis protocol |
| 91 | `IOREDIS-009` | [apps/bot/src/index.ts:16](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/index.ts#L16) | Cannot verify ioredis#Redis protocol |
| 92 | `IOREDIS-009` | [apps/bot/src/index.ts:62](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/index.ts#L62) | Cannot verify ioredis#Redis protocol |
| 93 | `IOREDIS-009` | [apps/bot/src/intel.test.ts:22](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/intel.test.ts#L22) | Cannot verify ioredis#Redis protocol |
| 94 | `IOREDIS-009` | [apps/bot/src/shard.ts:43](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/shard.ts#L43) | Cannot verify ioredis#Redis protocol |
| 95 | `IOREDIS-009` | [apps/bot/src/shard.ts:48](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/shard.ts#L48) | Cannot verify ioredis#Redis protocol |
| 96 | `IOREDIS-009` | [apps/bot/src/shard.ts:49](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/shard.ts#L49) | Cannot verify ioredis#Redis protocol |
| 97 | `IOREDIS-009` | [apps/worker/src/index.ts:21](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/index.ts#L21) | Cannot verify ioredis#Redis protocol |
| 98 | `IOREDIS-009` | [apps/worker/src/index.ts:22](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/index.ts#L22) | Cannot verify ioredis#Redis protocol |
| 99 | `IOREDIS-009` | [apps/worker/src/jobs.test.ts:46](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L46) | Cannot verify ioredis#Redis protocol |
| 100 | `IOREDIS-009` | [apps/worker/src/jobs.test.ts:47](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L47) | Cannot verify ioredis#Redis protocol |
| 101 | `IOREDIS-009` | [apps/worker/src/jobs.test.ts:258](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L258) | Cannot verify ioredis#Redis protocol |
| 102 | `IOREDIS-009` | [apps/worker/src/jobs.test.ts:298](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L298) | Cannot verify ioredis#Redis protocol |
| 103 | `IOREDIS-009` | [apps/worker/src/jobs.test.ts:417](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L417) | Cannot verify ioredis#Redis protocol |
| 104 | `IOREDIS-010` | [apps/api/src/bot-link.test.ts:25](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/bot-link.test.ts#L25) | Cannot verify ioredis#Redis sentinels |
| 105 | `IOREDIS-010` | [apps/api/src/bot-link.test.ts:32](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/bot-link.test.ts#L32) | Cannot verify ioredis#Redis sentinels |
| 106 | `IOREDIS-010` | [apps/api/src/index.ts:22](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/index.ts#L22) | Cannot verify ioredis#Redis sentinels |
| 107 | `IOREDIS-010` | [apps/api/src/index.ts:27](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/index.ts#L27) | Cannot verify ioredis#Redis sentinels |
| 108 | `IOREDIS-010` | [apps/bot/src/bot.test.ts:95](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/bot.test.ts#L95) | Cannot verify ioredis#Redis sentinels |
| 109 | `IOREDIS-010` | [apps/bot/src/index.ts:16](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/index.ts#L16) | Cannot verify ioredis#Redis sentinels |
| 110 | `IOREDIS-010` | [apps/bot/src/index.ts:62](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/index.ts#L62) | Cannot verify ioredis#Redis sentinels |
| 111 | `IOREDIS-010` | [apps/bot/src/intel.test.ts:22](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/intel.test.ts#L22) | Cannot verify ioredis#Redis sentinels |
| 112 | `IOREDIS-010` | [apps/bot/src/shard.ts:43](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/shard.ts#L43) | Cannot verify ioredis#Redis sentinels |
| 113 | `IOREDIS-010` | [apps/bot/src/shard.ts:48](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/shard.ts#L48) | Cannot verify ioredis#Redis sentinels |
| 114 | `IOREDIS-010` | [apps/bot/src/shard.ts:49](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/shard.ts#L49) | Cannot verify ioredis#Redis sentinels |
| 115 | `IOREDIS-010` | [apps/worker/src/index.ts:21](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/index.ts#L21) | Cannot verify ioredis#Redis sentinels |
| 116 | `IOREDIS-010` | [apps/worker/src/index.ts:22](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/index.ts#L22) | Cannot verify ioredis#Redis sentinels |
| 117 | `IOREDIS-010` | [apps/worker/src/jobs.test.ts:46](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L46) | Cannot verify ioredis#Redis sentinels |
| 118 | `IOREDIS-010` | [apps/worker/src/jobs.test.ts:47](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L47) | Cannot verify ioredis#Redis sentinels |
| 119 | `IOREDIS-010` | [apps/worker/src/jobs.test.ts:258](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L258) | Cannot verify ioredis#Redis sentinels |
| 120 | `IOREDIS-010` | [apps/worker/src/jobs.test.ts:298](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L298) | Cannot verify ioredis#Redis sentinels |
| 121 | `IOREDIS-010` | [apps/worker/src/jobs.test.ts:417](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L417) | Cannot verify ioredis#Redis sentinels |
| 122 | `IOREDIS-011` | [apps/api/src/bot-link.test.ts:32](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/bot-link.test.ts#L32) | Cannot verify ioredis#Redis name |
| 123 | `IOREDIS-011` | [apps/bot/src/bot.test.ts:95](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/bot.test.ts#L95) | Cannot verify ioredis#Redis name |
| 124 | `IOREDIS-011` | [apps/bot/src/intel.test.ts:22](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/intel.test.ts#L22) | Cannot verify ioredis#Redis name |
| 125 | `IOREDIS-011` | [apps/worker/src/jobs.test.ts:46](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L46) | Cannot verify ioredis#Redis name |
| 126 | `IOREDIS-011` | [apps/worker/src/jobs.test.ts:47](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L47) | Cannot verify ioredis#Redis name |
| 127 | `IOREDIS-016` | [apps/api/src/bot-link.test.ts:25](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/bot-link.test.ts#L25) | Cannot verify ioredis#Redis retryStrategy |
| 128 | `IOREDIS-016` | [apps/api/src/bot-link.test.ts:32](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/bot-link.test.ts#L32) | Cannot verify ioredis#Redis retryStrategy |
| 129 | `IOREDIS-016` | [apps/api/src/index.ts:22](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/index.ts#L22) | Cannot verify ioredis#Redis retryStrategy |
| 130 | `IOREDIS-016` | [apps/api/src/index.ts:27](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/index.ts#L27) | Cannot verify ioredis#Redis retryStrategy |
| 131 | `IOREDIS-016` | [apps/bot/src/bot.test.ts:95](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/bot.test.ts#L95) | Cannot verify ioredis#Redis retryStrategy |
| 132 | `IOREDIS-016` | [apps/bot/src/index.ts:16](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/index.ts#L16) | Cannot verify ioredis#Redis retryStrategy |
| 133 | `IOREDIS-016` | [apps/bot/src/index.ts:62](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/index.ts#L62) | Cannot verify ioredis#Redis retryStrategy |
| 134 | `IOREDIS-016` | [apps/bot/src/intel.test.ts:22](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/intel.test.ts#L22) | Cannot verify ioredis#Redis retryStrategy |
| 135 | `IOREDIS-016` | [apps/bot/src/shard.ts:43](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/shard.ts#L43) | Cannot verify ioredis#Redis retryStrategy |
| 136 | `IOREDIS-016` | [apps/bot/src/shard.ts:48](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/shard.ts#L48) | Cannot verify ioredis#Redis retryStrategy |
| 137 | `IOREDIS-016` | [apps/bot/src/shard.ts:49](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/shard.ts#L49) | Cannot verify ioredis#Redis retryStrategy |
| 138 | `IOREDIS-016` | [apps/worker/src/index.ts:21](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/index.ts#L21) | Cannot verify ioredis#Redis retryStrategy |
| 139 | `IOREDIS-016` | [apps/worker/src/index.ts:22](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/index.ts#L22) | Cannot verify ioredis#Redis retryStrategy |
| 140 | `IOREDIS-016` | [apps/worker/src/jobs.test.ts:46](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L46) | Cannot verify ioredis#Redis retryStrategy |
| 141 | `IOREDIS-016` | [apps/worker/src/jobs.test.ts:47](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L47) | Cannot verify ioredis#Redis retryStrategy |
| 142 | `IOREDIS-016` | [apps/worker/src/jobs.test.ts:258](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L258) | Cannot verify ioredis#Redis retryStrategy |
| 143 | `IOREDIS-016` | [apps/worker/src/jobs.test.ts:298](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L298) | Cannot verify ioredis#Redis retryStrategy |
| 144 | `IOREDIS-016` | [apps/worker/src/jobs.test.ts:417](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L417) | Cannot verify ioredis#Redis retryStrategy |
| 145 | `IOREDIS-017` | [apps/api/src/bot-link.test.ts:25](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/bot-link.test.ts#L25) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 146 | `IOREDIS-017` | [apps/api/src/bot-link.test.ts:32](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/bot-link.test.ts#L32) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 147 | `IOREDIS-017` | [apps/api/src/index.ts:22](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/index.ts#L22) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 148 | `IOREDIS-017` | [apps/api/src/index.ts:27](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/index.ts#L27) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 149 | `IOREDIS-017` | [apps/bot/src/bot.test.ts:95](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/bot.test.ts#L95) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 150 | `IOREDIS-017` | [apps/bot/src/index.ts:16](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/index.ts#L16) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 151 | `IOREDIS-017` | [apps/bot/src/index.ts:62](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/index.ts#L62) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 152 | `IOREDIS-017` | [apps/bot/src/intel.test.ts:22](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/intel.test.ts#L22) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 153 | `IOREDIS-017` | [apps/bot/src/shard.ts:43](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/shard.ts#L43) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 154 | `IOREDIS-017` | [apps/bot/src/shard.ts:48](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/shard.ts#L48) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 155 | `IOREDIS-017` | [apps/bot/src/shard.ts:49](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/shard.ts#L49) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 156 | `IOREDIS-017` | [apps/worker/src/index.ts:21](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/index.ts#L21) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 157 | `IOREDIS-017` | [apps/worker/src/index.ts:22](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/index.ts#L22) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 158 | `IOREDIS-017` | [apps/worker/src/jobs.test.ts:46](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L46) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 159 | `IOREDIS-017` | [apps/worker/src/jobs.test.ts:47](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L47) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 160 | `IOREDIS-017` | [apps/worker/src/jobs.test.ts:258](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L258) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 161 | `IOREDIS-017` | [apps/worker/src/jobs.test.ts:298](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L298) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 162 | `IOREDIS-017` | [apps/worker/src/jobs.test.ts:417](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L417) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 163 | `IOREDIS-019` | [apps/api/src/bot-link.test.ts:25](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/bot-link.test.ts#L25) | Cannot verify ioredis#Redis himportFieldsets |
| 164 | `IOREDIS-019` | [apps/api/src/bot-link.test.ts:32](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/bot-link.test.ts#L32) | Cannot verify ioredis#Redis himportFieldsets |
| 165 | `IOREDIS-019` | [apps/api/src/index.ts:22](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/index.ts#L22) | Cannot verify ioredis#Redis himportFieldsets |
| 166 | `IOREDIS-019` | [apps/api/src/index.ts:27](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/index.ts#L27) | Cannot verify ioredis#Redis himportFieldsets |
| 167 | `IOREDIS-019` | [apps/bot/src/bot.test.ts:95](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/bot.test.ts#L95) | Cannot verify ioredis#Redis himportFieldsets |
| 168 | `IOREDIS-019` | [apps/bot/src/index.ts:16](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/index.ts#L16) | Cannot verify ioredis#Redis himportFieldsets |
| 169 | `IOREDIS-019` | [apps/bot/src/index.ts:62](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/index.ts#L62) | Cannot verify ioredis#Redis himportFieldsets |
| 170 | `IOREDIS-019` | [apps/bot/src/intel.test.ts:22](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/intel.test.ts#L22) | Cannot verify ioredis#Redis himportFieldsets |
| 171 | `IOREDIS-019` | [apps/bot/src/shard.ts:43](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/shard.ts#L43) | Cannot verify ioredis#Redis himportFieldsets |
| 172 | `IOREDIS-019` | [apps/bot/src/shard.ts:48](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/shard.ts#L48) | Cannot verify ioredis#Redis himportFieldsets |
| 173 | `IOREDIS-019` | [apps/bot/src/shard.ts:49](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/shard.ts#L49) | Cannot verify ioredis#Redis himportFieldsets |
| 174 | `IOREDIS-019` | [apps/worker/src/index.ts:21](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/index.ts#L21) | Cannot verify ioredis#Redis himportFieldsets |
| 175 | `IOREDIS-019` | [apps/worker/src/index.ts:22](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/index.ts#L22) | Cannot verify ioredis#Redis himportFieldsets |
| 176 | `IOREDIS-019` | [apps/worker/src/jobs.test.ts:46](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L46) | Cannot verify ioredis#Redis himportFieldsets |
| 177 | `IOREDIS-019` | [apps/worker/src/jobs.test.ts:47](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L47) | Cannot verify ioredis#Redis himportFieldsets |
| 178 | `IOREDIS-019` | [apps/worker/src/jobs.test.ts:258](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L258) | Cannot verify ioredis#Redis himportFieldsets |
| 179 | `IOREDIS-019` | [apps/worker/src/jobs.test.ts:298](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L298) | Cannot verify ioredis#Redis himportFieldsets |
| 180 | `IOREDIS-019` | [apps/worker/src/jobs.test.ts:417](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/jobs.test.ts#L417) | Cannot verify ioredis#Redis himportFieldsets |
| 181 | `PINO-001` | [apps/bot/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/logger.ts#L11) | A condition decides whether pino#pino runs |
| 182 | `PINO-001` | [apps/bot/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/logger.ts#L11) | Cannot verify pino#pino prettyPrint |
| 183 | `PINO-001` | [apps/worker/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/logger.ts#L11) | A condition decides whether pino#pino runs |
| 184 | `PINO-001` | [apps/worker/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/logger.ts#L11) | Cannot verify pino#pino prettyPrint |
| 185 | `PINO-002` | [apps/bot/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/logger.ts#L11) | A condition decides whether pino#pino runs |
| 186 | `PINO-002` | [apps/bot/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/logger.ts#L11) | Cannot verify pino#pino customLevels |
| 187 | `PINO-002` | [apps/worker/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/logger.ts#L11) | A condition decides whether pino#pino runs |
| 188 | `PINO-002` | [apps/worker/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/logger.ts#L11) | Cannot verify pino#pino customLevels |
| 189 | `PINO-003` | [apps/bot/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/logger.ts#L11) | A condition decides whether pino#pino runs |
| 190 | `PINO-003` | [apps/worker/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/logger.ts#L11) | A condition decides whether pino#pino runs |
| 191 | `PINO-007` | [apps/bot/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/logger.ts#L11) | A condition decides whether pino#pino runs |
| 192 | `PINO-007` | [apps/bot/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/logger.ts#L11) | Cannot verify pino#pino transport.targets |
| 193 | `PINO-007` | [apps/worker/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/logger.ts#L11) | A condition decides whether pino#pino runs |
| 194 | `PINO-007` | [apps/worker/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/logger.ts#L11) | Cannot verify pino#pino transport.targets |
| 195 | `PINO-009` | [apps/bot/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/logger.ts#L11) | A condition decides whether pino#pino runs |
| 196 | `PINO-009` | [apps/bot/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/logger.ts#L11) | Cannot verify pino#pino mixin |
| 197 | `PINO-009` | [apps/worker/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/logger.ts#L11) | A condition decides whether pino#pino runs |
| 198 | `PINO-009` | [apps/worker/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/logger.ts#L11) | Cannot verify pino#pino mixin |
| 199 | `PINO-010` | [apps/bot/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/logger.ts#L11) | A condition decides whether pino#pino runs |
| 200 | `PINO-010` | [apps/bot/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/logger.ts#L11) | Cannot verify pino#pino levelComparison |
| 201 | `PINO-010` | [apps/worker/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/logger.ts#L11) | A condition decides whether pino#pino runs |
| 202 | `PINO-010` | [apps/worker/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/logger.ts#L11) | Cannot verify pino#pino levelComparison |
| 203 | `PINO-011` | [apps/api/src/index.ts:15](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/index.ts#L15) | Cannot verify pino#pino redact.paths |
| 204 | `PINO-011` | [apps/bot/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/logger.ts#L11) | A condition decides whether pino#pino runs |
| 205 | `PINO-011` | [apps/bot/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/bot/src/logger.ts#L11) | Cannot verify pino#pino redact.paths |
| 206 | `PINO-011` | [apps/dashboard/src/index.ts:7](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/dashboard/src/index.ts#L7) | Cannot verify pino#pino redact.paths |
| 207 | `PINO-011` | [apps/worker/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/logger.ts#L11) | A condition decides whether pino#pino runs |
| 208 | `PINO-011` | [apps/worker/src/logger.ts:11](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/worker/src/logger.ts#L11) | Cannot verify pino#pino redact.paths |
| 209 | `ZOD-027` | [apps/api/src/app.ts:183](https://github.com/Brandon-Allshouse/Discord-Security-Bot/blob/1fce227c81c9ad093f835c0139fa936fa64aed5d/apps/api/src/app.ts#L183) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.5 | 0 | 185 | 1 | 0 |
| `fastify` | 5.12.5 | 0 | 19 | 67 | 57 |
| `ioredis` | 6.0.0 | 0 | 3 | 95 | 34 |
| `pino` | 10.3.1 | 0 | 4 | 28 | 10 |
| `bullmq` | 6.3.9 | 0 | 4 | 18 | 3 |
| `drizzle-orm` | 0.45.3 | 0 | 5 | 0 | 0 |
| `vitest` | 5.0.2 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **221** | **209** | **104** |

<details>
<summary>Results by rule (48 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 9 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 6 | 0 |
| [`BULLMQ-004`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 1 | 0 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 1 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 1 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 1 | 0 | 0 |
| [`BULLMQ-012`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L137-L141) | 0 | 1 | 0 | 0 |
| [`BULLMQ-013`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L143-L147) | 0 | 0 | 1 | 0 |
| [`BULLMQ-014`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L149-L153) | 0 | 1 | 0 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 1 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 5 | 0 | 0 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 2 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 6 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 6 | 0 | 0 |
| [`FASTIFY-008`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L62-L66) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 2 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 28 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 28 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 28 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 28 | 0 |
| [`FASTIFY-017`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L44-L82) | 0 | 1 | 0 | 0 |
| [`FASTIFY-018`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 0 | 0 | 1 |
| [`FASTIFY-019`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 1 | 0 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 11 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 18 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 18 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 5 | 13 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 3 | 0 | 21 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 18 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 18 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 18 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 2 | 4 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 4 | 2 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 2 | 4 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 4 | 2 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 4 | 2 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 2 | 4 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 6 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 51 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 16 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 23 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 92 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fastify/cookie`, `@fastify/formbody`, `@testcontainers/postgresql`, `@testcontainers/redis`, `@types/node`, `@vitest/coverage-v8`, `discord.js`, `drizzle-kit`, `eslint`, `postgres`, `tldts`, `tsx`, `turbo`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Brandon-Allshouse/Discord-Security-Bot.git
cd Discord-Security-Bot
git checkout 1fce227c81c9ad093f835c0139fa936fa64aed5d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

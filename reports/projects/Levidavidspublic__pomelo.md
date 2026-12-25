# Levidavidspublic/pomelo

The scan reported no problems. 204 of the 2,250 checks stayed open.

| | |
|---|---|
| Project | [Levidavidspublic/pomelo](https://github.com/Levidavidspublic/pomelo), "Your coding agents (Claude Code, Codex, Cursor and more) side by side, on your own computer. No account, nothing hosted." |
| Commit | [`4b3973b`](https://github.com/Levidavidspublic/pomelo/tree/4b3973b4db0f4effc6f804d92126b4174f3976f6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,845 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,250 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2,045 | The code follows the rule |
| Open | 204 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **2,250** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Levidavidspublic__pomelo.csv](Levidavidspublic__pomelo.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 181 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 23 | It is added in a way that the source does not show completely. |
| **Total** | **204** | |

<details>
<summary>All 204 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [src/app.ts:415](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/app.ts#L415) | A condition decides whether ioredis#Redis runs |
| 2 | `IOREDIS-009` | [src/app.ts:416](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/app.ts#L416) | A condition decides whether ioredis#Redis runs |
| 3 | `IOREDIS-009` | [test/agent-import.test.ts:50](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/agent-import.test.ts#L50) | Cannot verify ioredis#Redis protocol |
| 4 | `IOREDIS-009` | [test/always-allow.test.ts:20](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/always-allow.test.ts#L20) | Cannot verify ioredis#Redis protocol |
| 5 | `IOREDIS-009` | [test/always-allow.test.ts:155](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/always-allow.test.ts#L155) | Cannot verify ioredis#Redis protocol |
| 6 | `IOREDIS-009` | [test/approval-rules.test.ts:13](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/approval-rules.test.ts#L13) | Cannot verify ioredis#Redis protocol |
| 7 | `IOREDIS-009` | [test/daily-brief.test.ts:23](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/daily-brief.test.ts#L23) | Cannot verify ioredis#Redis protocol |
| 8 | `IOREDIS-009` | [test/decided.test.ts:19](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/decided.test.ts#L19) | Cannot verify ioredis#Redis protocol |
| 9 | `IOREDIS-009` | [test/folder-lane.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/folder-lane.test.ts#L10) | Cannot verify ioredis#Redis protocol |
| 10 | `IOREDIS-009` | [test/folder-lane.test.ts:44](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/folder-lane.test.ts#L44) | Cannot verify ioredis#Redis protocol |
| 11 | `IOREDIS-009` | [test/goals.test.ts:19](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/goals.test.ts#L19) | Cannot verify ioredis#Redis protocol |
| 12 | `IOREDIS-009` | [test/manual-approval-core.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/manual-approval-core.test.ts#L10) | Cannot verify ioredis#Redis protocol |
| 13 | `IOREDIS-009` | [test/mentions.test.ts:34](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/mentions.test.ts#L34) | Cannot verify ioredis#Redis protocol |
| 14 | `IOREDIS-009` | [test/own-lane.test.ts:19](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/own-lane.test.ts#L19) | Cannot verify ioredis#Redis protocol |
| 15 | `IOREDIS-009` | [test/patches.test.ts:18](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/patches.test.ts#L18) | Cannot verify ioredis#Redis protocol |
| 16 | `IOREDIS-009` | [test/plan-signoff.test.ts:18](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/plan-signoff.test.ts#L18) | Cannot verify ioredis#Redis protocol |
| 17 | `IOREDIS-009` | [test/pr-body.test.ts:67](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-body.test.ts#L67) | Cannot verify ioredis#Redis protocol |
| 18 | `IOREDIS-009` | [test/pr-body.test.ts:173](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-body.test.ts#L173) | Cannot verify ioredis#Redis protocol |
| 19 | `IOREDIS-009` | [test/pr-checks.test.ts:44](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-checks.test.ts#L44) | Cannot verify ioredis#Redis protocol |
| 20 | `IOREDIS-009` | [test/pr-feedback.test.ts:55](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-feedback.test.ts#L55) | Cannot verify ioredis#Redis protocol |
| 21 | `IOREDIS-009` | [test/ready.test.ts:14](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/ready.test.ts#L14) | Cannot verify ioredis#Redis protocol |
| 22 | `IOREDIS-009` | [test/route-learning.test.ts:105](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/route-learning.test.ts#L105) | Cannot verify ioredis#Redis protocol |
| 23 | `IOREDIS-009` | [test/run-control.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/run-control.test.ts#L10) | Cannot verify ioredis#Redis protocol |
| 24 | `IOREDIS-009` | [test/session-bury.test.ts:18](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/session-bury.test.ts#L18) | Cannot verify ioredis#Redis protocol |
| 25 | `IOREDIS-009` | [test/session-cache.test.ts:9](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/session-cache.test.ts#L9) | Cannot verify ioredis#Redis protocol |
| 26 | `IOREDIS-009` | [test/skills-split.test.ts:33](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/skills-split.test.ts#L33) | Cannot verify ioredis#Redis protocol |
| 27 | `IOREDIS-009` | [test/store-hot-cache.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/store-hot-cache.test.ts#L10) | Cannot verify ioredis#Redis protocol |
| 28 | `IOREDIS-009` | [test/store-hot-cache.test.ts:43](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/store-hot-cache.test.ts#L43) | Cannot verify ioredis#Redis protocol |
| 29 | `IOREDIS-009` | [test/store-trim.test.ts:11](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/store-trim.test.ts#L11) | Cannot verify ioredis#Redis protocol |
| 30 | `IOREDIS-009` | [test/tool-usage-retention.test.ts:12](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/tool-usage-retention.test.ts#L12) | Cannot verify ioredis#Redis protocol |
| 31 | `IOREDIS-010` | [src/app.ts:415](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/app.ts#L415) | A condition decides whether ioredis#Redis runs |
| 32 | `IOREDIS-010` | [src/app.ts:416](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/app.ts#L416) | A condition decides whether ioredis#Redis runs |
| 33 | `IOREDIS-010` | [test/agent-import.test.ts:50](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/agent-import.test.ts#L50) | Cannot verify ioredis#Redis sentinels |
| 34 | `IOREDIS-010` | [test/always-allow.test.ts:20](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/always-allow.test.ts#L20) | Cannot verify ioredis#Redis sentinels |
| 35 | `IOREDIS-010` | [test/always-allow.test.ts:155](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/always-allow.test.ts#L155) | Cannot verify ioredis#Redis sentinels |
| 36 | `IOREDIS-010` | [test/approval-rules.test.ts:13](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/approval-rules.test.ts#L13) | Cannot verify ioredis#Redis sentinels |
| 37 | `IOREDIS-010` | [test/daily-brief.test.ts:23](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/daily-brief.test.ts#L23) | Cannot verify ioredis#Redis sentinels |
| 38 | `IOREDIS-010` | [test/decided.test.ts:19](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/decided.test.ts#L19) | Cannot verify ioredis#Redis sentinels |
| 39 | `IOREDIS-010` | [test/folder-lane.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/folder-lane.test.ts#L10) | Cannot verify ioredis#Redis sentinels |
| 40 | `IOREDIS-010` | [test/folder-lane.test.ts:44](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/folder-lane.test.ts#L44) | Cannot verify ioredis#Redis sentinels |
| 41 | `IOREDIS-010` | [test/goals.test.ts:19](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/goals.test.ts#L19) | Cannot verify ioredis#Redis sentinels |
| 42 | `IOREDIS-010` | [test/manual-approval-core.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/manual-approval-core.test.ts#L10) | Cannot verify ioredis#Redis sentinels |
| 43 | `IOREDIS-010` | [test/mentions.test.ts:34](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/mentions.test.ts#L34) | Cannot verify ioredis#Redis sentinels |
| 44 | `IOREDIS-010` | [test/own-lane.test.ts:19](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/own-lane.test.ts#L19) | Cannot verify ioredis#Redis sentinels |
| 45 | `IOREDIS-010` | [test/patches.test.ts:18](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/patches.test.ts#L18) | Cannot verify ioredis#Redis sentinels |
| 46 | `IOREDIS-010` | [test/plan-signoff.test.ts:18](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/plan-signoff.test.ts#L18) | Cannot verify ioredis#Redis sentinels |
| 47 | `IOREDIS-010` | [test/pr-body.test.ts:67](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-body.test.ts#L67) | Cannot verify ioredis#Redis sentinels |
| 48 | `IOREDIS-010` | [test/pr-body.test.ts:173](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-body.test.ts#L173) | Cannot verify ioredis#Redis sentinels |
| 49 | `IOREDIS-010` | [test/pr-checks.test.ts:44](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-checks.test.ts#L44) | Cannot verify ioredis#Redis sentinels |
| 50 | `IOREDIS-010` | [test/pr-feedback.test.ts:55](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-feedback.test.ts#L55) | Cannot verify ioredis#Redis sentinels |
| 51 | `IOREDIS-010` | [test/ready.test.ts:14](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/ready.test.ts#L14) | Cannot verify ioredis#Redis sentinels |
| 52 | `IOREDIS-010` | [test/route-learning.test.ts:105](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/route-learning.test.ts#L105) | Cannot verify ioredis#Redis sentinels |
| 53 | `IOREDIS-010` | [test/run-control.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/run-control.test.ts#L10) | Cannot verify ioredis#Redis sentinels |
| 54 | `IOREDIS-010` | [test/session-bury.test.ts:18](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/session-bury.test.ts#L18) | Cannot verify ioredis#Redis sentinels |
| 55 | `IOREDIS-010` | [test/session-cache.test.ts:9](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/session-cache.test.ts#L9) | Cannot verify ioredis#Redis sentinels |
| 56 | `IOREDIS-010` | [test/skills-split.test.ts:33](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/skills-split.test.ts#L33) | Cannot verify ioredis#Redis sentinels |
| 57 | `IOREDIS-010` | [test/store-hot-cache.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/store-hot-cache.test.ts#L10) | Cannot verify ioredis#Redis sentinels |
| 58 | `IOREDIS-010` | [test/store-hot-cache.test.ts:43](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/store-hot-cache.test.ts#L43) | Cannot verify ioredis#Redis sentinels |
| 59 | `IOREDIS-010` | [test/store-trim.test.ts:11](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/store-trim.test.ts#L11) | Cannot verify ioredis#Redis sentinels |
| 60 | `IOREDIS-010` | [test/tool-usage-retention.test.ts:12](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/tool-usage-retention.test.ts#L12) | Cannot verify ioredis#Redis sentinels |
| 61 | `IOREDIS-011` | [src/app.ts:415](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/app.ts#L415) | A condition decides whether ioredis#Redis runs |
| 62 | `IOREDIS-011` | [src/app.ts:416](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/app.ts#L416) | A condition decides whether ioredis#Redis runs |
| 63 | `IOREDIS-011` | [test/agent-import.test.ts:50](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/agent-import.test.ts#L50) | Cannot verify ioredis#Redis name |
| 64 | `IOREDIS-011` | [test/always-allow.test.ts:20](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/always-allow.test.ts#L20) | Cannot verify ioredis#Redis name |
| 65 | `IOREDIS-011` | [test/always-allow.test.ts:155](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/always-allow.test.ts#L155) | Cannot verify ioredis#Redis name |
| 66 | `IOREDIS-011` | [test/approval-rules.test.ts:13](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/approval-rules.test.ts#L13) | Cannot verify ioredis#Redis name |
| 67 | `IOREDIS-011` | [test/daily-brief.test.ts:23](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/daily-brief.test.ts#L23) | Cannot verify ioredis#Redis name |
| 68 | `IOREDIS-011` | [test/decided.test.ts:19](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/decided.test.ts#L19) | Cannot verify ioredis#Redis name |
| 69 | `IOREDIS-011` | [test/folder-lane.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/folder-lane.test.ts#L10) | Cannot verify ioredis#Redis name |
| 70 | `IOREDIS-011` | [test/folder-lane.test.ts:44](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/folder-lane.test.ts#L44) | Cannot verify ioredis#Redis name |
| 71 | `IOREDIS-011` | [test/goals.test.ts:19](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/goals.test.ts#L19) | Cannot verify ioredis#Redis name |
| 72 | `IOREDIS-011` | [test/manual-approval-core.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/manual-approval-core.test.ts#L10) | Cannot verify ioredis#Redis name |
| 73 | `IOREDIS-011` | [test/mentions.test.ts:34](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/mentions.test.ts#L34) | Cannot verify ioredis#Redis name |
| 74 | `IOREDIS-011` | [test/own-lane.test.ts:19](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/own-lane.test.ts#L19) | Cannot verify ioredis#Redis name |
| 75 | `IOREDIS-011` | [test/patches.test.ts:18](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/patches.test.ts#L18) | Cannot verify ioredis#Redis name |
| 76 | `IOREDIS-011` | [test/plan-signoff.test.ts:18](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/plan-signoff.test.ts#L18) | Cannot verify ioredis#Redis name |
| 77 | `IOREDIS-011` | [test/pr-body.test.ts:67](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-body.test.ts#L67) | Cannot verify ioredis#Redis name |
| 78 | `IOREDIS-011` | [test/pr-body.test.ts:173](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-body.test.ts#L173) | Cannot verify ioredis#Redis name |
| 79 | `IOREDIS-011` | [test/pr-checks.test.ts:44](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-checks.test.ts#L44) | Cannot verify ioredis#Redis name |
| 80 | `IOREDIS-011` | [test/pr-feedback.test.ts:55](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-feedback.test.ts#L55) | Cannot verify ioredis#Redis name |
| 81 | `IOREDIS-011` | [test/ready.test.ts:14](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/ready.test.ts#L14) | Cannot verify ioredis#Redis name |
| 82 | `IOREDIS-011` | [test/run-control.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/run-control.test.ts#L10) | Cannot verify ioredis#Redis name |
| 83 | `IOREDIS-011` | [test/session-bury.test.ts:18](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/session-bury.test.ts#L18) | Cannot verify ioredis#Redis name |
| 84 | `IOREDIS-011` | [test/session-cache.test.ts:9](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/session-cache.test.ts#L9) | Cannot verify ioredis#Redis name |
| 85 | `IOREDIS-011` | [test/skills-split.test.ts:33](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/skills-split.test.ts#L33) | Cannot verify ioredis#Redis name |
| 86 | `IOREDIS-011` | [test/store-hot-cache.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/store-hot-cache.test.ts#L10) | Cannot verify ioredis#Redis name |
| 87 | `IOREDIS-011` | [test/store-hot-cache.test.ts:43](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/store-hot-cache.test.ts#L43) | Cannot verify ioredis#Redis name |
| 88 | `IOREDIS-011` | [test/store-trim.test.ts:11](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/store-trim.test.ts#L11) | Cannot verify ioredis#Redis name |
| 89 | `IOREDIS-011` | [test/tool-usage-retention.test.ts:12](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/tool-usage-retention.test.ts#L12) | Cannot verify ioredis#Redis name |
| 90 | `IOREDIS-016` | [src/app.ts:415](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/app.ts#L415) | A condition decides whether ioredis#Redis runs |
| 91 | `IOREDIS-016` | [src/app.ts:416](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/app.ts#L416) | A condition decides whether ioredis#Redis runs |
| 92 | `IOREDIS-016` | [test/agent-import.test.ts:50](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/agent-import.test.ts#L50) | Cannot verify ioredis#Redis retryStrategy |
| 93 | `IOREDIS-016` | [test/always-allow.test.ts:20](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/always-allow.test.ts#L20) | Cannot verify ioredis#Redis retryStrategy |
| 94 | `IOREDIS-016` | [test/always-allow.test.ts:155](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/always-allow.test.ts#L155) | Cannot verify ioredis#Redis retryStrategy |
| 95 | `IOREDIS-016` | [test/approval-rules.test.ts:13](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/approval-rules.test.ts#L13) | Cannot verify ioredis#Redis retryStrategy |
| 96 | `IOREDIS-016` | [test/daily-brief.test.ts:23](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/daily-brief.test.ts#L23) | Cannot verify ioredis#Redis retryStrategy |
| 97 | `IOREDIS-016` | [test/decided.test.ts:19](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/decided.test.ts#L19) | Cannot verify ioredis#Redis retryStrategy |
| 98 | `IOREDIS-016` | [test/folder-lane.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/folder-lane.test.ts#L10) | Cannot verify ioredis#Redis retryStrategy |
| 99 | `IOREDIS-016` | [test/folder-lane.test.ts:44](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/folder-lane.test.ts#L44) | Cannot verify ioredis#Redis retryStrategy |
| 100 | `IOREDIS-016` | [test/goals.test.ts:19](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/goals.test.ts#L19) | Cannot verify ioredis#Redis retryStrategy |
| 101 | `IOREDIS-016` | [test/manual-approval-core.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/manual-approval-core.test.ts#L10) | Cannot verify ioredis#Redis retryStrategy |
| 102 | `IOREDIS-016` | [test/mentions.test.ts:34](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/mentions.test.ts#L34) | Cannot verify ioredis#Redis retryStrategy |
| 103 | `IOREDIS-016` | [test/own-lane.test.ts:19](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/own-lane.test.ts#L19) | Cannot verify ioredis#Redis retryStrategy |
| 104 | `IOREDIS-016` | [test/patches.test.ts:18](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/patches.test.ts#L18) | Cannot verify ioredis#Redis retryStrategy |
| 105 | `IOREDIS-016` | [test/plan-signoff.test.ts:18](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/plan-signoff.test.ts#L18) | Cannot verify ioredis#Redis retryStrategy |
| 106 | `IOREDIS-016` | [test/pr-body.test.ts:67](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-body.test.ts#L67) | Cannot verify ioredis#Redis retryStrategy |
| 107 | `IOREDIS-016` | [test/pr-body.test.ts:173](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-body.test.ts#L173) | Cannot verify ioredis#Redis retryStrategy |
| 108 | `IOREDIS-016` | [test/pr-checks.test.ts:44](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-checks.test.ts#L44) | Cannot verify ioredis#Redis retryStrategy |
| 109 | `IOREDIS-016` | [test/pr-feedback.test.ts:55](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-feedback.test.ts#L55) | Cannot verify ioredis#Redis retryStrategy |
| 110 | `IOREDIS-016` | [test/ready.test.ts:14](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/ready.test.ts#L14) | Cannot verify ioredis#Redis retryStrategy |
| 111 | `IOREDIS-016` | [test/route-learning.test.ts:105](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/route-learning.test.ts#L105) | Cannot verify ioredis#Redis retryStrategy |
| 112 | `IOREDIS-016` | [test/run-control.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/run-control.test.ts#L10) | Cannot verify ioredis#Redis retryStrategy |
| 113 | `IOREDIS-016` | [test/session-bury.test.ts:18](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/session-bury.test.ts#L18) | Cannot verify ioredis#Redis retryStrategy |
| 114 | `IOREDIS-016` | [test/session-cache.test.ts:9](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/session-cache.test.ts#L9) | Cannot verify ioredis#Redis retryStrategy |
| 115 | `IOREDIS-016` | [test/skills-split.test.ts:33](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/skills-split.test.ts#L33) | Cannot verify ioredis#Redis retryStrategy |
| 116 | `IOREDIS-016` | [test/store-hot-cache.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/store-hot-cache.test.ts#L10) | Cannot verify ioredis#Redis retryStrategy |
| 117 | `IOREDIS-016` | [test/store-hot-cache.test.ts:43](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/store-hot-cache.test.ts#L43) | Cannot verify ioredis#Redis retryStrategy |
| 118 | `IOREDIS-016` | [test/store-trim.test.ts:11](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/store-trim.test.ts#L11) | Cannot verify ioredis#Redis retryStrategy |
| 119 | `IOREDIS-016` | [test/tool-usage-retention.test.ts:12](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/tool-usage-retention.test.ts#L12) | Cannot verify ioredis#Redis retryStrategy |
| 120 | `IOREDIS-017` | [src/app.ts:415](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/app.ts#L415) | A condition decides whether ioredis#Redis runs |
| 121 | `IOREDIS-017` | [src/app.ts:416](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/app.ts#L416) | A condition decides whether ioredis#Redis runs |
| 122 | `IOREDIS-017` | [test/agent-import.test.ts:50](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/agent-import.test.ts#L50) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 123 | `IOREDIS-017` | [test/always-allow.test.ts:20](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/always-allow.test.ts#L20) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 124 | `IOREDIS-017` | [test/always-allow.test.ts:155](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/always-allow.test.ts#L155) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 125 | `IOREDIS-017` | [test/approval-rules.test.ts:13](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/approval-rules.test.ts#L13) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 126 | `IOREDIS-017` | [test/daily-brief.test.ts:23](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/daily-brief.test.ts#L23) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 127 | `IOREDIS-017` | [test/decided.test.ts:19](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/decided.test.ts#L19) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 128 | `IOREDIS-017` | [test/folder-lane.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/folder-lane.test.ts#L10) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 129 | `IOREDIS-017` | [test/folder-lane.test.ts:44](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/folder-lane.test.ts#L44) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 130 | `IOREDIS-017` | [test/goals.test.ts:19](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/goals.test.ts#L19) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 131 | `IOREDIS-017` | [test/manual-approval-core.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/manual-approval-core.test.ts#L10) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 132 | `IOREDIS-017` | [test/mentions.test.ts:34](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/mentions.test.ts#L34) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 133 | `IOREDIS-017` | [test/own-lane.test.ts:19](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/own-lane.test.ts#L19) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 134 | `IOREDIS-017` | [test/patches.test.ts:18](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/patches.test.ts#L18) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 135 | `IOREDIS-017` | [test/plan-signoff.test.ts:18](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/plan-signoff.test.ts#L18) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 136 | `IOREDIS-017` | [test/pr-body.test.ts:67](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-body.test.ts#L67) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 137 | `IOREDIS-017` | [test/pr-body.test.ts:173](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-body.test.ts#L173) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 138 | `IOREDIS-017` | [test/pr-checks.test.ts:44](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-checks.test.ts#L44) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 139 | `IOREDIS-017` | [test/pr-feedback.test.ts:55](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-feedback.test.ts#L55) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 140 | `IOREDIS-017` | [test/ready.test.ts:14](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/ready.test.ts#L14) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 141 | `IOREDIS-017` | [test/route-learning.test.ts:105](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/route-learning.test.ts#L105) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 142 | `IOREDIS-017` | [test/run-control.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/run-control.test.ts#L10) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 143 | `IOREDIS-017` | [test/session-bury.test.ts:18](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/session-bury.test.ts#L18) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 144 | `IOREDIS-017` | [test/session-cache.test.ts:9](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/session-cache.test.ts#L9) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 145 | `IOREDIS-017` | [test/skills-split.test.ts:33](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/skills-split.test.ts#L33) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 146 | `IOREDIS-017` | [test/store-hot-cache.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/store-hot-cache.test.ts#L10) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 147 | `IOREDIS-017` | [test/store-hot-cache.test.ts:43](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/store-hot-cache.test.ts#L43) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 148 | `IOREDIS-017` | [test/store-trim.test.ts:11](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/store-trim.test.ts#L11) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 149 | `IOREDIS-017` | [test/tool-usage-retention.test.ts:12](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/tool-usage-retention.test.ts#L12) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 150 | `IOREDIS-019` | [src/app.ts:415](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/app.ts#L415) | A condition decides whether ioredis#Redis runs |
| 151 | `IOREDIS-019` | [src/app.ts:416](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/app.ts#L416) | A condition decides whether ioredis#Redis runs |
| 152 | `IOREDIS-019` | [test/agent-import.test.ts:50](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/agent-import.test.ts#L50) | Cannot verify ioredis#Redis himportFieldsets |
| 153 | `IOREDIS-019` | [test/always-allow.test.ts:20](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/always-allow.test.ts#L20) | Cannot verify ioredis#Redis himportFieldsets |
| 154 | `IOREDIS-019` | [test/always-allow.test.ts:155](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/always-allow.test.ts#L155) | Cannot verify ioredis#Redis himportFieldsets |
| 155 | `IOREDIS-019` | [test/approval-rules.test.ts:13](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/approval-rules.test.ts#L13) | Cannot verify ioredis#Redis himportFieldsets |
| 156 | `IOREDIS-019` | [test/daily-brief.test.ts:23](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/daily-brief.test.ts#L23) | Cannot verify ioredis#Redis himportFieldsets |
| 157 | `IOREDIS-019` | [test/decided.test.ts:19](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/decided.test.ts#L19) | Cannot verify ioredis#Redis himportFieldsets |
| 158 | `IOREDIS-019` | [test/folder-lane.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/folder-lane.test.ts#L10) | Cannot verify ioredis#Redis himportFieldsets |
| 159 | `IOREDIS-019` | [test/folder-lane.test.ts:44](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/folder-lane.test.ts#L44) | Cannot verify ioredis#Redis himportFieldsets |
| 160 | `IOREDIS-019` | [test/goals.test.ts:19](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/goals.test.ts#L19) | Cannot verify ioredis#Redis himportFieldsets |
| 161 | `IOREDIS-019` | [test/manual-approval-core.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/manual-approval-core.test.ts#L10) | Cannot verify ioredis#Redis himportFieldsets |
| 162 | `IOREDIS-019` | [test/mentions.test.ts:34](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/mentions.test.ts#L34) | Cannot verify ioredis#Redis himportFieldsets |
| 163 | `IOREDIS-019` | [test/own-lane.test.ts:19](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/own-lane.test.ts#L19) | Cannot verify ioredis#Redis himportFieldsets |
| 164 | `IOREDIS-019` | [test/patches.test.ts:18](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/patches.test.ts#L18) | Cannot verify ioredis#Redis himportFieldsets |
| 165 | `IOREDIS-019` | [test/plan-signoff.test.ts:18](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/plan-signoff.test.ts#L18) | Cannot verify ioredis#Redis himportFieldsets |
| 166 | `IOREDIS-019` | [test/pr-body.test.ts:67](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-body.test.ts#L67) | Cannot verify ioredis#Redis himportFieldsets |
| 167 | `IOREDIS-019` | [test/pr-body.test.ts:173](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-body.test.ts#L173) | Cannot verify ioredis#Redis himportFieldsets |
| 168 | `IOREDIS-019` | [test/pr-checks.test.ts:44](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-checks.test.ts#L44) | Cannot verify ioredis#Redis himportFieldsets |
| 169 | `IOREDIS-019` | [test/pr-feedback.test.ts:55](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/pr-feedback.test.ts#L55) | Cannot verify ioredis#Redis himportFieldsets |
| 170 | `IOREDIS-019` | [test/ready.test.ts:14](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/ready.test.ts#L14) | Cannot verify ioredis#Redis himportFieldsets |
| 171 | `IOREDIS-019` | [test/route-learning.test.ts:105](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/route-learning.test.ts#L105) | Cannot verify ioredis#Redis himportFieldsets |
| 172 | `IOREDIS-019` | [test/run-control.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/run-control.test.ts#L10) | Cannot verify ioredis#Redis himportFieldsets |
| 173 | `IOREDIS-019` | [test/session-bury.test.ts:18](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/session-bury.test.ts#L18) | Cannot verify ioredis#Redis himportFieldsets |
| 174 | `IOREDIS-019` | [test/session-cache.test.ts:9](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/session-cache.test.ts#L9) | Cannot verify ioredis#Redis himportFieldsets |
| 175 | `IOREDIS-019` | [test/skills-split.test.ts:33](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/skills-split.test.ts#L33) | Cannot verify ioredis#Redis himportFieldsets |
| 176 | `IOREDIS-019` | [test/store-hot-cache.test.ts:10](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/store-hot-cache.test.ts#L10) | Cannot verify ioredis#Redis himportFieldsets |
| 177 | `IOREDIS-019` | [test/store-hot-cache.test.ts:43](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/store-hot-cache.test.ts#L43) | Cannot verify ioredis#Redis himportFieldsets |
| 178 | `IOREDIS-019` | [test/store-trim.test.ts:11](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/store-trim.test.ts#L11) | Cannot verify ioredis#Redis himportFieldsets |
| 179 | `IOREDIS-019` | [test/tool-usage-retention.test.ts:12](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/test/tool-usage-retention.test.ts#L12) | Cannot verify ioredis#Redis himportFieldsets |
| 180 | `REACT-005` | [src/client/SessionView.tsx:1601](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/SessionView.tsx#L1601) | Unresolved argument of react#useContext |
| 181 | `REACT-013` | [src/client/App.tsx:1279](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/App.tsx#L1279) | Unresolved argument of react#useSyncExternalStore |
| 182 | `REACT-013` | [src/client/App.tsx:1281](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/App.tsx#L1281) | Unresolved argument of react#useSyncExternalStore |
| 183 | `REACT-013` | [src/client/VoiceMic.tsx:59](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/VoiceMic.tsx#L59) | Unresolved argument of react#useSyncExternalStore |
| 184 | `REACT-013` | [src/client/agentFocus.ts:196](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/agentFocus.ts#L196) | Unresolved argument of react#useSyncExternalStore |
| 185 | `REACT-013` | [src/client/prWatch.ts:133](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/prWatch.ts#L133) | Unresolved argument of react#useSyncExternalStore |
| 186 | `REACT-013` | [src/client/useSession.ts:117](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/useSession.ts#L117) | Unresolved argument of react#useSyncExternalStore |
| 187 | `REACT-014` | [src/client/App.tsx:1279](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/App.tsx#L1279) | Unresolved argument of react#useSyncExternalStore |
| 188 | `REACT-014` | [src/client/App.tsx:1281](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/App.tsx#L1281) | Unresolved argument of react#useSyncExternalStore |
| 189 | `REACT-014` | [src/client/agentFocus.ts:196](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/agentFocus.ts#L196) | Unresolved argument of react#useSyncExternalStore |
| 190 | `REACT-014` | [src/client/prWatch.ts:133](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/prWatch.ts#L133) | Unresolved argument of react#useSyncExternalStore |
| 191 | `REACT-016` | [src/client/usage-accounts.tsx:99](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/usage-accounts.tsx#L99) | Unresolved argument of react#useEffect |
| 192 | `REACT-017` | [src/client/WorkRail.tsx:1530](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/WorkRail.tsx#L1530) | Unresolved argument of react#useMemo |
| 193 | `REACT-018` | [src/client/WorkRail.tsx:1530](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/WorkRail.tsx#L1530) | Unresolved argument of react#useMemo |
| 194 | `REACT-DOM-003` | [src/client/Activity.tsx:2456](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/Activity.tsx#L2456) | A condition decides whether react-dom#createPortal runs |
| 195 | `REACT-DOM-003` | [src/client/Activity.tsx:3658](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/Activity.tsx#L3658) | A condition decides whether react-dom#createPortal runs |
| 196 | `REACT-DOM-003` | [src/client/GoalPill.tsx:83](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/GoalPill.tsx#L83) | A condition decides whether react-dom#createPortal runs |
| 197 | `REACT-DOM-003` | [src/client/LiveBlock.tsx:423](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/LiveBlock.tsx#L423) | A condition decides whether react-dom#createPortal runs |
| 198 | `REACT-DOM-003` | [src/client/Overlap.tsx:89](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/Overlap.tsx#L89) | A condition decides whether react-dom#createPortal runs |
| 199 | `REACT-DOM-003` | [src/client/Preview.tsx:1167](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/Preview.tsx#L1167) | A condition decides whether react-dom#createPortal runs |
| 200 | `REACT-DOM-003` | [src/client/SessionView.tsx:1797](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/SessionView.tsx#L1797) | A condition decides whether react-dom#createPortal runs |
| 201 | `REACT-DOM-003` | [src/client/SessionView.tsx:1798](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/SessionView.tsx#L1798) | A condition decides whether react-dom#createPortal runs |
| 202 | `REACT-DOM-003` | [src/client/Workspace.tsx:575](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/Workspace.tsx#L575) | A condition decides whether react-dom#createPortal runs |
| 203 | `REACT-DOM-003` | [src/client/ui.tsx:809](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/ui.tsx#L809) | A condition decides whether react-dom#createPortal runs |
| 204 | `REACT-DOM-003` | [src/client/ui.tsx:1052](https://github.com/Levidavidspublic/pomelo/blob/4b3973b4db0f4effc6f804d92126b4174f3976f6/src/client/ui.tsx#L1052) | A condition decides whether react-dom#createPortal runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 1,984 | 14 | 0 |
| `ioredis` | 6.0.0 | 0 | 38 | 179 | 1 |
| `react-dom` | 19.3.1 | 0 | 22 | 11 | 0 |
| `ai` | 7.0.177 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2,045** | **204** | **1** |

<details>
<summary>Results by rule (20 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 30 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 30 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 29 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 37 | 0 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 30 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 30 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 30 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 60 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 28 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 21 | 1 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 49 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 30 | 6 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 32 | 4 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 684 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 161 | 1 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 919 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 21 | 11 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 40 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/language`, `@codemirror/language-data`, `@codemirror/search`, `@codemirror/state`, `@codemirror/view`, `@homebridge/node-pty-prebuilt-multiarch`, `@lezer/highlight`, `@radix-ui/react-use-controllable-state`, `@tailwindcss/cli`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/ws`, `@xterm/addon-fit`, `@xterm/xterm`, `class-variance-authority`, `clsx`, `cmdk`, `electron`, `electron-builder`, `electron-updater`, `esbuild`, `ioredis-mock`, `jszip`, `lucide-react`, `motion`, `nanoid`, `radix-ui`, `rehype-katex`, `remark-math`, `shiki`, `streamdown`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`, `undici`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Levidavidspublic/pomelo.git
cd pomelo
git checkout 4b3973b4db0f4effc6f804d92126b4174f3976f6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

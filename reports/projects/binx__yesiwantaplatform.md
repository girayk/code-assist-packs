# binx/yesiwantaplatform

The scan reported no problems. 161 of the 1,287 checks stayed open.

| | |
|---|---|
| Project | [binx/yesiwantaplatform](https://github.com/binx/yesiwantaplatform) |
| Commit | [`b1f3114`](https://github.com/binx/yesiwantaplatform/tree/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 176 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,287 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,096 | The code follows the rule |
| Open | 161 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 30 | The rule does not concern this place or the installed version |
| **Total** | **1,287** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [binx__yesiwantaplatform.csv](binx__yesiwantaplatform.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 158 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **161** | |

<details>
<summary>All 161 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [server/app.ts:48](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/app.ts#L48) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [server/app.ts:49](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/app.ts#L49) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [server/app.ts:75](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/app.ts#L75) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [server/app.ts:76](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/app.ts#L76) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [server/app.ts:79](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/app.ts#L79) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [server/app.ts:80](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/app.ts#L80) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [server/app.ts:81](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/app.ts#L81) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [server/app.ts:82](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/app.ts#L82) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [server/app.ts:83](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/app.ts#L83) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-005` | [server/app.ts:89](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/app.ts#L89) | Unresolved condition argument of express#default |
| 11 | `EXPRESS-007` | [server/app.ts:116](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/app.ts#L116) | Unresolved argument of express#default |
| 12 | `EXPRESS-007` | [server/routes/lob-webhook.ts:63](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/lob-webhook.ts#L63) | A condition decides whether express#Router runs |
| 13 | `EXPRESS-007` | [server/routes/lob-webhook.ts:76](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/lob-webhook.ts#L76) | A condition decides whether express#Router runs |
| 14 | `EXPRESS-007` | [server/routes/lob-webhook.ts:83](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/lob-webhook.ts#L83) | A condition decides whether express#Router runs |
| 15 | `EXPRESS-010` | [server/app.ts:28](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/app.ts#L28) | Unresolved argument of express#default |
| 16 | `EXPRESS-011` | [server/app.ts:28](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/app.ts#L28) | Unresolved argument of express#default |
| 17 | `EXPRESS-015` | [server/routes/lob-webhook.ts:67](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/lob-webhook.ts#L67) | Unresolved argument of express#Router |
| 18 | `EXPRESS-015` | [server/routes/lob-webhook.ts:68](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/lob-webhook.ts#L68) | Unresolved argument of express#Router |
| 19 | `EXPRESS-015` | [server/routes/webhook.ts:141](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/webhook.ts#L141) | Unresolved argument of express#Router |
| 20 | `EXPRESS-022` | [server/app.ts:73](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/app.ts#L73) | Unresolved argument of express#default |
| 21 | `EXPRESS-022` | [server/app.ts:114](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/app.ts#L114) | Unresolved argument of express#default |
| 22 | `EXPRESS-022` | [server/routes/account.ts:84](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/account.ts#L84) | Unresolved argument of express#Router |
| 23 | `EXPRESS-022` | [server/routes/account.ts:109](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/account.ts#L109) | Unresolved argument of express#Router |
| 24 | `EXPRESS-022` | [server/routes/account.ts:131](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/account.ts#L131) | Unresolved argument of express#Router |
| 25 | `EXPRESS-022` | [server/routes/account.ts:172](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/account.ts#L172) | Unresolved argument of express#Router |
| 26 | `EXPRESS-022` | [server/routes/account.ts:251](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/account.ts#L251) | Unresolved argument of express#Router |
| 27 | `EXPRESS-022` | [server/routes/account.ts:258](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/account.ts#L258) | Unresolved argument of express#Router |
| 28 | `EXPRESS-022` | [server/routes/account.ts:268](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/account.ts#L268) | Unresolved argument of express#Router |
| 29 | `EXPRESS-022` | [server/routes/account.ts:281](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/account.ts#L281) | Unresolved argument of express#Router |
| 30 | `EXPRESS-022` | [server/routes/admin.ts:68](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/admin.ts#L68) | Unresolved argument of express#Router |
| 31 | `EXPRESS-022` | [server/routes/admin.ts:85](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/admin.ts#L85) | Unresolved argument of express#Router |
| 32 | `EXPRESS-022` | [server/routes/admin.ts:103](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/admin.ts#L103) | Unresolved argument of express#Router |
| 33 | `EXPRESS-022` | [server/routes/admin.ts:131](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/admin.ts#L131) | Unresolved argument of express#Router |
| 34 | `EXPRESS-022` | [server/routes/admin.ts:159](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/admin.ts#L159) | Unresolved argument of express#Router |
| 35 | `EXPRESS-022` | [server/routes/admin.ts:174](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/admin.ts#L174) | Unresolved argument of express#Router |
| 36 | `EXPRESS-022` | [server/routes/admin.ts:228](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/admin.ts#L228) | Unresolved argument of express#Router |
| 37 | `EXPRESS-022` | [server/routes/admin.ts:279](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/admin.ts#L279) | Unresolved argument of express#Router |
| 38 | `EXPRESS-022` | [server/routes/admin.ts:297](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/admin.ts#L297) | Unresolved argument of express#Router |
| 39 | `EXPRESS-022` | [server/routes/admin.ts:344](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/admin.ts#L344) | Unresolved argument of express#Router |
| 40 | `EXPRESS-022` | [server/routes/admin.ts:405](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/admin.ts#L405) | Unresolved argument of express#Router |
| 41 | `EXPRESS-022` | [server/routes/admin.ts:442](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/admin.ts#L442) | Unresolved argument of express#Router |
| 42 | `EXPRESS-022` | [server/routes/admin.ts:450](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/admin.ts#L450) | Unresolved argument of express#Router |
| 43 | `EXPRESS-022` | [server/routes/admin.ts:470](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/admin.ts#L470) | Unresolved argument of express#Router |
| 44 | `EXPRESS-022` | [server/routes/admin.ts:489](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/admin.ts#L489) | Unresolved argument of express#Router |
| 45 | `EXPRESS-022` | [server/routes/admin.ts:511](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/admin.ts#L511) | Unresolved argument of express#Router |
| 46 | `EXPRESS-022` | [server/routes/admin.ts:534](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/admin.ts#L534) | Unresolved argument of express#Router |
| 47 | `EXPRESS-022` | [server/routes/checkout.ts:35](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/checkout.ts#L35) | Unresolved argument of express#Router |
| 48 | `EXPRESS-022` | [server/routes/checkout.ts:151](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/checkout.ts#L151) | Unresolved argument of express#Router |
| 49 | `EXPRESS-022` | [server/routes/checkout.ts:163](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/checkout.ts#L163) | Unresolved argument of express#Router |
| 50 | `EXPRESS-022` | [server/routes/lob-webhook.ts:61](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/lob-webhook.ts#L61) | Unresolved argument of express#Router |
| 51 | `EXPRESS-022` | [server/routes/public.ts:22](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/public.ts#L22) | Unresolved argument of express#Router |
| 52 | `EXPRESS-022` | [server/routes/public.ts:34](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/public.ts#L34) | Unresolved argument of express#Router |
| 53 | `EXPRESS-022` | [server/routes/public.ts:42](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/public.ts#L42) | Unresolved argument of express#Router |
| 54 | `EXPRESS-022` | [server/routes/public.ts:56](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/public.ts#L56) | Unresolved argument of express#Router |
| 55 | `EXPRESS-022` | [server/routes/public.ts:69](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/public.ts#L69) | Unresolved argument of express#Router |
| 56 | `EXPRESS-022` | [server/routes/public.ts:86](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/public.ts#L86) | Unresolved argument of express#Router |
| 57 | `EXPRESS-022` | [server/routes/public.ts:104](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/public.ts#L104) | Unresolved argument of express#Router |
| 58 | `EXPRESS-022` | [server/routes/session.ts:37](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/session.ts#L37) | Unresolved argument of express#Router |
| 59 | `EXPRESS-022` | [server/routes/session.ts:46](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/session.ts#L46) | Unresolved argument of express#Router |
| 60 | `EXPRESS-022` | [server/routes/session.ts:90](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/session.ts#L90) | Unresolved argument of express#Router |
| 61 | `EXPRESS-022` | [server/routes/session.ts:110](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/session.ts#L110) | Unresolved argument of express#Router |
| 62 | `EXPRESS-022` | [server/routes/setup.ts:51](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/setup.ts#L51) | Unresolved argument of express#Router |
| 63 | `EXPRESS-022` | [server/routes/setup.ts:83](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/setup.ts#L83) | Unresolved argument of express#Router |
| 64 | `EXPRESS-022` | [server/routes/site.ts:28](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/site.ts#L28) | Unresolved argument of express#Router |
| 65 | `EXPRESS-022` | [server/routes/site.ts:42](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/site.ts#L42) | Unresolved argument of express#Router |
| 66 | `EXPRESS-022` | [server/routes/studio.ts:78](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/studio.ts#L78) | Unresolved argument of express#Router |
| 67 | `EXPRESS-022` | [server/routes/studio.ts:179](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/studio.ts#L179) | Unresolved argument of express#Router |
| 68 | `EXPRESS-022` | [server/routes/studio.ts:223](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/studio.ts#L223) | Unresolved argument of express#Router |
| 69 | `EXPRESS-022` | [server/routes/studio.ts:224](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/studio.ts#L224) | Unresolved argument of express#Router |
| 70 | `EXPRESS-022` | [server/routes/studio.ts:262](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/studio.ts#L262) | Unresolved argument of express#Router |
| 71 | `EXPRESS-022` | [server/routes/studio.ts:284](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/studio.ts#L284) | Unresolved argument of express#Router |
| 72 | `EXPRESS-022` | [server/routes/studio.ts:366](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/studio.ts#L366) | Unresolved argument of express#Router |
| 73 | `EXPRESS-022` | [server/routes/studio.ts:372](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/studio.ts#L372) | Unresolved argument of express#Router |
| 74 | `EXPRESS-022` | [server/routes/studio.ts:427](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/studio.ts#L427) | Unresolved argument of express#Router |
| 75 | `EXPRESS-022` | [server/routes/webhook.ts:139](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/routes/webhook.ts#L139) | Unresolved argument of express#Router |
| 76 | `MULTER-004` | [server/uploads.ts:29](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/uploads.ts#L29) | Cannot verify multer#default limits.fileSize |
| 77 | `NODEMAILER-002` | [server/email.ts:31](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/email.ts#L31) | Unresolved argument of nodemailer#default.createTransport |
| 78 | `NODEMAILER-003` | [server/email.ts:31](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/email.ts#L31) | Cannot verify nodemailer#default.createTransport SES.ses |
| 79 | `NODEMAILER-004` | [server/email.ts:31](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/email.ts#L31) | Cannot verify nodemailer#default.createTransport SES.sesClient |
| 80 | `NODEMAILER-007` | [server/email.ts:31](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/email.ts#L31) | Cannot verify nodemailer#default.createTransport pool |
| 81 | `NODEMAILER-008` | [server/email.ts:31](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/email.ts#L31) | Cannot verify nodemailer#default.createTransport sendmail, streamTransport, jsonTransport, SES |
| 82 | `NODEMAILER-009` | [server/email.ts:31](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/email.ts#L31) | Cannot verify nodemailer#default.createTransport secure |
| 83 | `NODEMAILER-010` | [server/email.ts:31](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/email.ts#L31) | Cannot verify nodemailer#default.createTransport tls |
| 84 | `SUPERTEST-001` | [server/security.test.ts:147](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L147) | Unresolved argument of supertest#default |
| 85 | `SUPERTEST-001` | [server/security.test.ts:290](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L290) | Unresolved argument of supertest#default |
| 86 | `SUPERTEST-007` | [server/email-test-route.test.ts:27](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/email-test-route.test.ts#L27) | Unresolved argument of supertest#default.agent |
| 87 | `SUPERTEST-007` | [server/lifecycle.test.ts:92](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/lifecycle.test.ts#L92) | Unresolved argument of supertest#default.agent |
| 88 | `SUPERTEST-007` | [server/lifecycle.test.ts:99](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/lifecycle.test.ts#L99) | Unresolved argument of supertest#default.agent |
| 89 | `SUPERTEST-007` | [server/lifecycle.test.ts:216](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/lifecycle.test.ts#L216) | Unresolved argument of supertest#default |
| 90 | `SUPERTEST-007` | [server/lifecycle.test.ts:262](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/lifecycle.test.ts#L262) | Unresolved argument of supertest#default |
| 91 | `SUPERTEST-007` | [server/lifecycle.test.ts:268](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/lifecycle.test.ts#L268) | Unresolved argument of supertest#default |
| 92 | `SUPERTEST-007` | [server/lifecycle.test.ts:271](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/lifecycle.test.ts#L271) | Unresolved argument of supertest#default |
| 93 | `SUPERTEST-007` | [server/lifecycle.test.ts:275](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/lifecycle.test.ts#L275) | Unresolved argument of supertest#default |
| 94 | `SUPERTEST-007` | [server/lifecycle.test.ts:283](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/lifecycle.test.ts#L283) | Unresolved argument of supertest#default |
| 95 | `SUPERTEST-007` | [server/lifecycle.test.ts:284](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/lifecycle.test.ts#L284) | Unresolved argument of supertest#default |
| 96 | `SUPERTEST-007` | [server/lifecycle.test.ts:397](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/lifecycle.test.ts#L397) | Unresolved argument of supertest#default |
| 97 | `SUPERTEST-007` | [server/lifecycle.test.ts:441](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/lifecycle.test.ts#L441) | Unresolved argument of supertest#default |
| 98 | `SUPERTEST-007` | [server/lifecycle.test.ts:443](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/lifecycle.test.ts#L443) | Unresolved argument of supertest#default |
| 99 | `SUPERTEST-007` | [server/lifecycle.test.ts:453](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/lifecycle.test.ts#L453) | Unresolved argument of supertest#default |
| 100 | `SUPERTEST-007` | [server/lifecycle.test.ts:454](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/lifecycle.test.ts#L454) | Unresolved argument of supertest#default |
| 101 | `SUPERTEST-007` | [server/lifecycle.test.ts:459](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/lifecycle.test.ts#L459) | Unresolved argument of supertest#default |
| 102 | `SUPERTEST-007` | [server/lifecycle.test.ts:615](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/lifecycle.test.ts#L615) | Unresolved argument of supertest#default |
| 103 | `SUPERTEST-007` | [server/lifecycle.test.ts:630](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/lifecycle.test.ts#L630) | Unresolved argument of supertest#default |
| 104 | `SUPERTEST-007` | [server/pages.test.ts:12](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/pages.test.ts#L12) | Unresolved argument of supertest#default.agent |
| 105 | `SUPERTEST-007` | [server/pages.test.ts:50](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/pages.test.ts#L50) | Unresolved argument of supertest#default |
| 106 | `SUPERTEST-007` | [server/pages.test.ts:55](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/pages.test.ts#L55) | Unresolved argument of supertest#default |
| 107 | `SUPERTEST-007` | [server/pages.test.ts:58](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/pages.test.ts#L58) | Unresolved argument of supertest#default |
| 108 | `SUPERTEST-007` | [server/pages.test.ts:67](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/pages.test.ts#L67) | Unresolved argument of supertest#default |
| 109 | `SUPERTEST-007` | [server/security.test.ts:40](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L40) | Unresolved argument of supertest#default.agent |
| 110 | `SUPERTEST-007` | [server/security.test.ts:51](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L51) | Unresolved argument of supertest#default.agent |
| 111 | `SUPERTEST-007` | [server/security.test.ts:152](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L152) | Unresolved argument of supertest#default |
| 112 | `SUPERTEST-007` | [server/security.test.ts:156](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L156) | Unresolved argument of supertest#default |
| 113 | `SUPERTEST-007` | [server/security.test.ts:161](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L161) | Unresolved argument of supertest#default |
| 114 | `SUPERTEST-007` | [server/security.test.ts:167](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L167) | Unresolved argument of supertest#default |
| 115 | `SUPERTEST-007` | [server/security.test.ts:168](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L168) | Unresolved argument of supertest#default |
| 116 | `SUPERTEST-007` | [server/security.test.ts:172](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L172) | Unresolved argument of supertest#default |
| 117 | `SUPERTEST-007` | [server/security.test.ts:174](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L174) | Unresolved argument of supertest#default |
| 118 | `SUPERTEST-007` | [server/security.test.ts:175](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L175) | Unresolved argument of supertest#default |
| 119 | `SUPERTEST-007` | [server/security.test.ts:183](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L183) | Unresolved argument of supertest#default |
| 120 | `SUPERTEST-007` | [server/security.test.ts:188](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L188) | Unresolved argument of supertest#default |
| 121 | `SUPERTEST-007` | [server/security.test.ts:221](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L221) | Unresolved argument of supertest#default.agent |
| 122 | `SUPERTEST-007` | [server/security.test.ts:234](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L234) | Unresolved argument of supertest#default.agent |
| 123 | `SUPERTEST-007` | [server/security.test.ts:242](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L242) | Unresolved argument of supertest#default.agent |
| 124 | `SUPERTEST-007` | [server/security.test.ts:275](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L275) | Unresolved argument of supertest#default.agent |
| 125 | `SUPERTEST-007` | [server/security.test.ts:286](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L286) | Unresolved argument of supertest#default |
| 126 | `SUPERTEST-007` | [server/security.test.ts:300](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L300) | Unresolved argument of supertest#default |
| 127 | `SUPERTEST-007` | [server/security.test.ts:469](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L469) | Unresolved argument of supertest#default.agent |
| 128 | `SUPERTEST-007` | [server/security.test.ts:476](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L476) | Unresolved argument of supertest#default.agent |
| 129 | `SUPERTEST-007` | [server/security.test.ts:536](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/security.test.ts#L536) | Unresolved argument of supertest#default |
| 130 | `SUPERTEST-007` | [server/setup.test.ts:31](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/setup.test.ts#L31) | Unresolved argument of supertest#default.agent |
| 131 | `SUPERTEST-007` | [server/setup.test.ts:37](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/setup.test.ts#L37) | Unresolved argument of supertest#default |
| 132 | `SUPERTEST-007` | [server/setup.test.ts:74](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/server/setup.test.ts#L74) | Unresolved argument of supertest#default |
| 133 | `TLR-005` | [src/test-utils.tsx:46](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/test-utils.tsx#L46) | Cannot verify @testing-library/react#render onUncaughtError |
| 134 | `TLR-007` | [src/test-utils.tsx:46](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/test-utils.tsx#L46) | Cannot verify @testing-library/react#render legacyRoot |
| 135 | `TLR-014` | [src/test-utils.tsx:46](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/test-utils.tsx#L46) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 136 | `TQ-QUERY-006` | [src/admin/queries.ts:58](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/admin/queries.ts#L58) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 137 | `TQ-QUERY-006` | [src/admin/queries.ts:99](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/admin/queries.ts#L99) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 138 | `TQ-QUERY-006` | [src/admin/queries.ts:119](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/admin/queries.ts#L119) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 139 | `TQ-QUERY-006` | [src/admin/queries.ts:170](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/admin/queries.ts#L170) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 140 | `TQ-QUERY-006` | [src/admin/queries.ts:230](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/admin/queries.ts#L230) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 141 | `TQ-QUERY-006` | [src/admin/queries.ts:265](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/admin/queries.ts#L265) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 142 | `TQ-QUERY-006` | [src/admin/queries.ts:323](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/admin/queries.ts#L323) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 143 | `TQ-QUERY-006` | [src/admin/queries.ts:331](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/admin/queries.ts#L331) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 144 | `TQ-QUERY-006` | [src/admin/queries.ts:388](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/admin/queries.ts#L388) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 145 | `TQ-QUERY-006` | [src/admin/queries.ts:395](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/admin/queries.ts#L395) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 146 | `TQ-QUERY-006` | [src/lib/account.ts:32](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/lib/account.ts#L32) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 147 | `TQ-QUERY-006` | [src/lib/account.ts:129](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/lib/account.ts#L129) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 148 | `TQ-QUERY-006` | [src/lib/platform.ts:121](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/lib/platform.ts#L121) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 149 | `TQ-QUERY-006` | [src/lib/session.ts:31](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/lib/session.ts#L31) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 150 | `TQ-QUERY-006` | [src/lib/session.ts:40](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/lib/session.ts#L40) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 151 | `TQ-QUERY-006` | [src/lib/useStore.ts:21](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/lib/useStore.ts#L21) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 152 | `TQ-QUERY-012` | [src/admin/queries.ts:230](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/admin/queries.ts#L230) | Cannot verify @tanstack/react-query#useQuery enabled |
| 153 | `TQ-QUERY-012` | [src/admin/queries.ts:323](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/admin/queries.ts#L323) | Cannot verify @tanstack/react-query#useQuery enabled |
| 154 | `TQ-QUERY-012` | [src/lib/account.ts:129](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/lib/account.ts#L129) | Cannot verify @tanstack/react-query#useQuery enabled |
| 155 | `TQ-QUERY-012` | [src/lib/platform.ts:49](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/lib/platform.ts#L49) | Cannot verify @tanstack/react-query#useQuery enabled |
| 156 | `TQ-QUERY-012` | [src/lib/platform.ts:63](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/lib/platform.ts#L63) | Cannot verify @tanstack/react-query#useQuery enabled |
| 157 | `TQ-QUERY-012` | [src/lib/platform.ts:99](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/lib/platform.ts#L99) | Cannot verify @tanstack/react-query#useQuery enabled |
| 158 | `TQ-QUERY-012` | [src/lib/platform.ts:121](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/lib/platform.ts#L121) | Cannot verify @tanstack/react-query#useQuery enabled |
| 159 | `TQ-QUERY-012` | [src/lib/platform.ts:191](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/lib/platform.ts#L191) | Cannot verify @tanstack/react-query#useQuery enabled |
| 160 | `TQ-QUERY-012` | [src/lib/platform.ts:234](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/src/lib/platform.ts#L234) | Cannot verify @tanstack/react-query#useQuery enabled |
| 161 | `VITE-007` | [vite.config.ts:16](https://github.com/binx/yesiwantaplatform/blob/b1f3114e7545ed6116e3f2d3b4b052afb5b8618c/vite.config.ts#L16) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.102.8 | 0 | 312 | 25 | 0 |
| `zod` | 4.5.4 | 0 | 313 | 0 | 0 |
| `supertest` | 7.2.2 | 0 | 242 | 49 | 0 |
| `express` | 5.2.1 | 0 | 81 | 75 | 1 |
| `react` | 19.2.8 | 0 | 76 | 0 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 28 | 0 | 0 |
| `vitest` | 5.0.0 | 0 | 28 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 15 |
| `multer` | 2.3.0 | 0 | 8 | 1 | 0 |
| `nodemailer` | 10.0.1 | 0 | 1 | 7 | 0 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 7 |
| `stripe` | 22.6.1 | 0 | 0 | 0 | 6 |
| `@testing-library/react` | 16.3.3 | 0 | 1 | 3 | 1 |
| `vite` | 8.2.2 | 0 | 2 | 1 | 0 |
| `@testing-library/user-event` | 14.6.7 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 1 | 0 | 0 |
| `zustand` | 5.0.15 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **1,096** | **161** | **30** |

<details>
<summary>Results by rule (103 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 14 | 0 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 14 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 2 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 7 | 10 | 1 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 32 | 4 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 1 | 0 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 1 | 0 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 0 | 3 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 3 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 2 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 34 | 56 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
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
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 29 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 40 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 0 | 0 | 1 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 38 | 2 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 13 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 87 | 0 | 0 |
| [`SUPERTEST-006`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88) | 0 | 24 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 15 | 47 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 64 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 1 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 1 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 78 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 13 | 16 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 19 | 9 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 29 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 79 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 29 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 29 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 28 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 7 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 14 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 2 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 4 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 62 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 22 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 10 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 217 | 0 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `helmet` 8.3.0 (rules cover 9.x), `stripe` 22.6.1 (rules cover 23.x).
- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ant-design/icons`, `@axe-core/playwright`, `@eslint/js`, `@node-rs/argon2`, `@playwright/test`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/better-sqlite3`, `@types/express`, `@types/express-session`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/sanitize-html`, `@types/supertest`, `antd`, `aws4fetch`, `axe-core`, `better-sqlite3`, `concurrently`, `dotenv`, `drizzle-kit`, `embedded-postgres`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `express-rate-limit`, `express-session`, `globals`, `handlebars`, `jsdom`, `marked`, `react-router-dom`, `sanitize-html`, `sharp`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/binx/yesiwantaplatform.git
cd yesiwantaplatform
git checkout b1f3114e7545ed6116e3f2d3b4b052afb5b8618c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

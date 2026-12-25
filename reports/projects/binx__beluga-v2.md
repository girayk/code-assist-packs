# binx/beluga-v2

The scan reported no problems. 224 of the 2,169 checks stayed open.

| | |
|---|---|
| Project | [binx/beluga-v2](https://github.com/binx/beluga-v2) |
| Commit | [`821b7d0`](https://github.com/binx/beluga-v2/tree/821b7d062b8594f8fc1b22f2f958ae408e12bb3e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 286 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,169 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,896 | The code follows the rule |
| Open | 224 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 49 | The rule does not concern this place or the installed version |
| **Total** | **2,169** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [binx__beluga-v2.csv](binx__beluga-v2.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 219 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| No separate reason recorded | 5 | Usually a project-wide gap, listed below, keeps these checks open. |
| **Total** | **224** | |

The scan also recorded these project-wide gaps:

- Syntax error TS1003 ([legacy/App.js:154](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/legacy/App.js#L154))
- Syntax error TS1005 ([legacy/App.js:154](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/legacy/App.js#L154))
- Syntax error TS1382 ([legacy/App.js:154](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/legacy/App.js#L154))
- Syntax error TS1381 ([legacy/App.js:156](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/legacy/App.js#L156))
- Syntax error TS1005 ([legacy/App.js:157](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/legacy/App.js#L157))
- Syntax error TS17008 ([legacy/App.js:85](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/legacy/App.js#L85))

<details>
<summary>All 224 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [server/app.ts:61](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/app.ts#L61) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [server/app.ts:92](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/app.ts#L92) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [server/app.ts:93](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/app.ts#L93) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [server/app.ts:94](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/app.ts#L94) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [server/app.ts:125](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/app.ts#L125) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [server/app.ts:126](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/app.ts#L126) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [server/app.ts:127](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/app.ts#L127) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [server/app.ts:128](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/app.ts#L128) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [server/app.ts:129](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/app.ts#L129) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-005` | [server/app.ts:130](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/app.ts#L130) | Unresolved condition argument of express#default |
| 11 | `EXPRESS-005` | [server/app.ts:135](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/app.ts#L135) | Unresolved condition argument of express#default |
| 12 | `EXPRESS-007` | [server/app.ts:179](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/app.ts#L179) | Unresolved argument of express#default |
| 13 | `EXPRESS-010` | [server/app.ts:34](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/app.ts#L34) | Unresolved argument of express#default |
| 14 | `EXPRESS-011` | [server/app.ts:34](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/app.ts#L34) | Unresolved argument of express#default |
| 15 | `EXPRESS-015` | [server/routes/webhook.ts:201](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/webhook.ts#L201) | Unresolved argument of express#Router |
| 16 | `EXPRESS-022` | [server/app.ts:87](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/app.ts#L87) | Unresolved argument of express#default |
| 17 | `EXPRESS-022` | [server/app.ts:166](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/app.ts#L166) | Unresolved argument of express#default |
| 18 | `EXPRESS-022` | [server/routes/account.ts:91](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/account.ts#L91) | Unresolved argument of express#Router |
| 19 | `EXPRESS-022` | [server/routes/account.ts:120](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/account.ts#L120) | Unresolved argument of express#Router |
| 20 | `EXPRESS-022` | [server/routes/account.ts:144](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/account.ts#L144) | Unresolved argument of express#Router |
| 21 | `EXPRESS-022` | [server/routes/account.ts:192](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/account.ts#L192) | Unresolved argument of express#Router |
| 22 | `EXPRESS-022` | [server/routes/account.ts:223](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/account.ts#L223) | Unresolved argument of express#Router |
| 23 | `EXPRESS-022` | [server/routes/account.ts:233](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/account.ts#L233) | Unresolved argument of express#Router |
| 24 | `EXPRESS-022` | [server/routes/account.ts:241](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/account.ts#L241) | Unresolved argument of express#Router |
| 25 | `EXPRESS-022` | [server/routes/account.ts:285](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/account.ts#L285) | Unresolved argument of express#Router |
| 26 | `EXPRESS-022` | [server/routes/account.ts:298](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/account.ts#L298) | Unresolved argument of express#Router |
| 27 | `EXPRESS-022` | [server/routes/admin.ts:200](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/admin.ts#L200) | Unresolved argument of express#Router |
| 28 | `EXPRESS-022` | [server/routes/admin.ts:231](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/admin.ts#L231) | Unresolved argument of express#Router |
| 29 | `EXPRESS-022` | [server/routes/admin.ts:275](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/admin.ts#L275) | Unresolved argument of express#Router |
| 30 | `EXPRESS-022` | [server/routes/admin.ts:280](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/admin.ts#L280) | Unresolved argument of express#Router |
| 31 | `EXPRESS-022` | [server/routes/admin.ts:303](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/admin.ts#L303) | Unresolved argument of express#Router |
| 32 | `EXPRESS-022` | [server/routes/admin.ts:499](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/admin.ts#L499) | Unresolved argument of express#Router |
| 33 | `EXPRESS-022` | [server/routes/admin.ts:617](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/admin.ts#L617) | Unresolved argument of express#Router |
| 34 | `EXPRESS-022` | [server/routes/admin.ts:699](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/admin.ts#L699) | Unresolved argument of express#Router |
| 35 | `EXPRESS-022` | [server/routes/admin.ts:764](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/admin.ts#L764) | Unresolved argument of express#Router |
| 36 | `EXPRESS-022` | [server/routes/admin.ts:855](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/admin.ts#L855) | Unresolved argument of express#Router |
| 37 | `EXPRESS-022` | [server/routes/admin.ts:930](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/admin.ts#L930) | Unresolved argument of express#Router |
| 38 | `EXPRESS-022` | [server/routes/admin.ts:985](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/admin.ts#L985) | Unresolved argument of express#Router |
| 39 | `EXPRESS-022` | [server/routes/admin.ts:1046](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/admin.ts#L1046) | Unresolved argument of express#Router |
| 40 | `EXPRESS-022` | [server/routes/admin.ts:1148](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/admin.ts#L1148) | Unresolved argument of express#Router |
| 41 | `EXPRESS-022` | [server/routes/admin.ts:1294](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/admin.ts#L1294) | Unresolved argument of express#Router |
| 42 | `EXPRESS-022` | [server/routes/admin.ts:1369](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/admin.ts#L1369) | Unresolved argument of express#Router |
| 43 | `EXPRESS-022` | [server/routes/admin.ts:1403](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/admin.ts#L1403) | Unresolved argument of express#Router |
| 44 | `EXPRESS-022` | [server/routes/admin.ts:1503](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/admin.ts#L1503) | Unresolved argument of express#Router |
| 45 | `EXPRESS-022` | [server/routes/checkout.ts:31](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/checkout.ts#L31) | Unresolved argument of express#Router |
| 46 | `EXPRESS-022` | [server/routes/checkout.ts:256](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/checkout.ts#L256) | Unresolved argument of express#Router |
| 47 | `EXPRESS-022` | [server/routes/public.ts:22](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/public.ts#L22) | Unresolved argument of express#Router |
| 48 | `EXPRESS-022` | [server/routes/public.ts:35](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/public.ts#L35) | Unresolved argument of express#Router |
| 49 | `EXPRESS-022` | [server/routes/public.ts:40](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/public.ts#L40) | Unresolved argument of express#Router |
| 50 | `EXPRESS-022` | [server/routes/public.ts:58](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/public.ts#L58) | Unresolved argument of express#Router |
| 51 | `EXPRESS-022` | [server/routes/public.ts:67](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/public.ts#L67) | Unresolved argument of express#Router |
| 52 | `EXPRESS-022` | [server/routes/public.ts:78](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/public.ts#L78) | Unresolved argument of express#Router |
| 53 | `EXPRESS-022` | [server/routes/session.ts:41](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/session.ts#L41) | Unresolved argument of express#Router |
| 54 | `EXPRESS-022` | [server/routes/session.ts:50](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/session.ts#L50) | Unresolved argument of express#Router |
| 55 | `EXPRESS-022` | [server/routes/session.ts:93](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/session.ts#L93) | Unresolved argument of express#Router |
| 56 | `EXPRESS-022` | [server/routes/session.ts:131](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/session.ts#L131) | Unresolved argument of express#Router |
| 57 | `EXPRESS-022` | [server/routes/session.ts:151](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/session.ts#L151) | Unresolved argument of express#Router |
| 58 | `EXPRESS-022` | [server/routes/setup.ts:80](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/setup.ts#L80) | Unresolved argument of express#Router |
| 59 | `EXPRESS-022` | [server/routes/setup.ts:119](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/setup.ts#L119) | Unresolved argument of express#Router |
| 60 | `EXPRESS-022` | [server/routes/shipping.ts:114](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/shipping.ts#L114) | Unresolved argument of express#Router |
| 61 | `EXPRESS-022` | [server/routes/site.ts:46](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/site.ts#L46) | Unresolved argument of express#Router |
| 62 | `EXPRESS-022` | [server/routes/site.ts:73](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/site.ts#L73) | Unresolved argument of express#Router |
| 63 | `EXPRESS-022` | [server/routes/storefront.ts:28](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/storefront.ts#L28) | Unresolved argument of express#Router |
| 64 | `EXPRESS-022` | [server/routes/webhook.ts:196](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/routes/webhook.ts#L196) | Unresolved argument of express#Router |
| 65 | `MULTER-004` | [server/uploads.ts:36](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/uploads.ts#L36) | Cannot verify multer#default limits.fileSize |
| 66 | `NODEMAILER-002` | [server/email.ts:35](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/email.ts#L35) | Unresolved argument of nodemailer#default.createTransport |
| 67 | `NODEMAILER-003` | [server/email.ts:35](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/email.ts#L35) | Cannot verify nodemailer#default.createTransport SES.ses |
| 68 | `NODEMAILER-004` | [server/email.ts:35](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/email.ts#L35) | Cannot verify nodemailer#default.createTransport SES.sesClient |
| 69 | `NODEMAILER-007` | [server/email.ts:35](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/email.ts#L35) | Cannot verify nodemailer#default.createTransport pool |
| 70 | `NODEMAILER-008` | [server/email.ts:35](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/email.ts#L35) | Cannot verify nodemailer#default.createTransport sendmail, streamTransport, jsonTransport, SES |
| 71 | `NODEMAILER-009` | [server/email.ts:35](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/email.ts#L35) | Cannot verify nodemailer#default.createTransport secure |
| 72 | `NODEMAILER-010` | [server/email.ts:35](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/email.ts#L35) | Cannot verify nodemailer#default.createTransport tls |
| 73 | `REACT-016` | [legacy/App.js:40](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/legacy/App.js#L40) | - |
| 74 | `REACT-018` | [legacy/App.js:40](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/legacy/App.js#L40) | - |
| 75 | `REACT-DOM-004` | [legacy/App.test.js:7](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/legacy/App.test.js#L7) | - |
| 76 | `REACT-DOM-004` | [legacy/index.js:12](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/legacy/index.js#L12) | - |
| 77 | `REACT-DOM-006` | [legacy/App.test.js:8](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/legacy/App.test.js#L8) | - |
| 78 | `SUPERTEST-001` | [server/security.test.ts:177](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L177) | Unresolved argument of supertest#default |
| 79 | `SUPERTEST-001` | [server/security.test.ts:336](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L336) | Unresolved argument of supertest#default |
| 80 | `SUPERTEST-007` | [server/admin-password-reset.test.ts:29](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/admin-password-reset.test.ts#L29) | Unresolved argument of supertest#default.agent |
| 81 | `SUPERTEST-007` | [server/assets-dir.test.ts:47](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/assets-dir.test.ts#L47) | Unresolved argument of supertest#default.agent |
| 82 | `SUPERTEST-007` | [server/assets-dir.test.ts:89](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/assets-dir.test.ts#L89) | Unresolved argument of supertest#default |
| 83 | `SUPERTEST-007` | [server/cart-recovery.test.ts:30](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/cart-recovery.test.ts#L30) | Unresolved argument of supertest#default.agent |
| 84 | `SUPERTEST-007` | [server/catalogue-csv.test.ts:23](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/catalogue-csv.test.ts#L23) | Unresolved argument of supertest#default.agent |
| 85 | `SUPERTEST-007` | [server/collections.test.ts:27](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/collections.test.ts#L27) | Unresolved argument of supertest#default.agent |
| 86 | `SUPERTEST-007` | [server/collections.test.ts:94](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/collections.test.ts#L94) | Unresolved argument of supertest#default |
| 87 | `SUPERTEST-007` | [server/collections.test.ts:126](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/collections.test.ts#L126) | Unresolved argument of supertest#default |
| 88 | `SUPERTEST-007` | [server/collections.test.ts:173](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/collections.test.ts#L173) | Unresolved argument of supertest#default |
| 89 | `SUPERTEST-007` | [server/collections.test.ts:205](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/collections.test.ts#L205) | Unresolved argument of supertest#default |
| 90 | `SUPERTEST-007` | [server/collections.test.ts:242](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/collections.test.ts#L242) | Unresolved argument of supertest#default |
| 91 | `SUPERTEST-007` | [server/collections.test.ts:266](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/collections.test.ts#L266) | Unresolved argument of supertest#default |
| 92 | `SUPERTEST-007` | [server/customers.test.ts:36](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/customers.test.ts#L36) | Unresolved argument of supertest#default.agent |
| 93 | `SUPERTEST-007` | [server/customers.test.ts:77](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/customers.test.ts#L77) | Unresolved argument of supertest#default |
| 94 | `SUPERTEST-007` | [server/customers.test.ts:83](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/customers.test.ts#L83) | Unresolved argument of supertest#default |
| 95 | `SUPERTEST-007` | [server/customers.test.ts:84](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/customers.test.ts#L84) | Unresolved argument of supertest#default |
| 96 | `SUPERTEST-007` | [server/customers.test.ts:85](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/customers.test.ts#L85) | Unresolved argument of supertest#default |
| 97 | `SUPERTEST-007` | [server/customers.test.ts:274](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/customers.test.ts#L274) | Unresolved argument of supertest#default |
| 98 | `SUPERTEST-007` | [server/email-rate-limit.test.ts:30](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/email-rate-limit.test.ts#L30) | Unresolved argument of supertest#default.agent |
| 99 | `SUPERTEST-007` | [server/email-test-route.test.ts:39](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/email-test-route.test.ts#L39) | Unresolved argument of supertest#default.agent |
| 100 | `SUPERTEST-007` | [server/export.test.ts:19](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/export.test.ts#L19) | Unresolved argument of supertest#default.agent |
| 101 | `SUPERTEST-007` | [server/export.test.ts:92](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/export.test.ts#L92) | Unresolved argument of supertest#default.agent |
| 102 | `SUPERTEST-007` | [server/export.test.ts:102](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/export.test.ts#L102) | Unresolved argument of supertest#default.agent |
| 103 | `SUPERTEST-007` | [server/export.test.ts:118](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/export.test.ts#L118) | Unresolved argument of supertest#default.agent |
| 104 | `SUPERTEST-007` | [server/export.test.ts:133](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/export.test.ts#L133) | Unresolved argument of supertest#default.agent |
| 105 | `SUPERTEST-007` | [server/export.test.ts:149](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/export.test.ts#L149) | Unresolved argument of supertest#default.agent |
| 106 | `SUPERTEST-007` | [server/export.test.ts:157](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/export.test.ts#L157) | Unresolved argument of supertest#default.agent |
| 107 | `SUPERTEST-007` | [server/export.test.ts:172](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/export.test.ts#L172) | Unresolved argument of supertest#default.agent |
| 108 | `SUPERTEST-007` | [server/export.test.ts:177](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/export.test.ts#L177) | Unresolved argument of supertest#default.agent |
| 109 | `SUPERTEST-007` | [server/export.test.ts:188](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/export.test.ts#L188) | Unresolved argument of supertest#default.agent |
| 110 | `SUPERTEST-007` | [server/export.test.ts:191](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/export.test.ts#L191) | Unresolved argument of supertest#default.agent |
| 111 | `SUPERTEST-007` | [server/fonts.test.ts:109](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/fonts.test.ts#L109) | Unresolved argument of supertest#default.agent |
| 112 | `SUPERTEST-007` | [server/fonts.test.ts:139](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/fonts.test.ts#L139) | Unresolved argument of supertest#default |
| 113 | `SUPERTEST-007` | [server/fonts.test.ts:154](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/fonts.test.ts#L154) | Unresolved argument of supertest#default |
| 114 | `SUPERTEST-007` | [server/fonts.test.ts:173](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/fonts.test.ts#L173) | Unresolved argument of supertest#default |
| 115 | `SUPERTEST-007` | [server/fonts.test.ts:196](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/fonts.test.ts#L196) | Unresolved argument of supertest#default |
| 116 | `SUPERTEST-007` | [server/fonts.test.ts:211](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/fonts.test.ts#L211) | Unresolved argument of supertest#default |
| 117 | `SUPERTEST-007` | [server/image-store.test.ts:83](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/image-store.test.ts#L83) | Unresolved argument of supertest#default.agent |
| 118 | `SUPERTEST-007` | [server/image-store.test.ts:185](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/image-store.test.ts#L185) | Unresolved argument of supertest#default |
| 119 | `SUPERTEST-007` | [server/image-store.test.ts:193](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/image-store.test.ts#L193) | Unresolved argument of supertest#default |
| 120 | `SUPERTEST-007` | [server/image-store.test.ts:198](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/image-store.test.ts#L198) | Unresolved argument of supertest#default |
| 121 | `SUPERTEST-007` | [server/image-store.test.ts:199](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/image-store.test.ts#L199) | Unresolved argument of supertest#default |
| 122 | `SUPERTEST-007` | [server/image-store.test.ts:203](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/image-store.test.ts#L203) | Unresolved argument of supertest#default |
| 123 | `SUPERTEST-007` | [server/pages.test.ts:30](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/pages.test.ts#L30) | Unresolved argument of supertest#default.agent |
| 124 | `SUPERTEST-007` | [server/pages.test.ts:149](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/pages.test.ts#L149) | Unresolved argument of supertest#default |
| 125 | `SUPERTEST-007` | [server/pages.test.ts:158](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/pages.test.ts#L158) | Unresolved argument of supertest#default |
| 126 | `SUPERTEST-007` | [server/pages.test.ts:162](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/pages.test.ts#L162) | Unresolved argument of supertest#default |
| 127 | `SUPERTEST-007` | [server/pages.test.ts:175](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/pages.test.ts#L175) | Unresolved argument of supertest#default |
| 128 | `SUPERTEST-007` | [server/pages.test.ts:177](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/pages.test.ts#L177) | Unresolved argument of supertest#default |
| 129 | `SUPERTEST-007` | [server/product-options.test.ts:31](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/product-options.test.ts#L31) | Unresolved argument of supertest#default.agent |
| 130 | `SUPERTEST-007` | [server/refund.test.ts:83](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/refund.test.ts#L83) | Unresolved argument of supertest#default.agent |
| 131 | `SUPERTEST-007` | [server/security.test.ts:35](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L35) | Unresolved argument of supertest#default.agent |
| 132 | `SUPERTEST-007` | [server/security.test.ts:51](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L51) | Unresolved argument of supertest#default.agent |
| 133 | `SUPERTEST-007` | [server/security.test.ts:182](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L182) | Unresolved argument of supertest#default |
| 134 | `SUPERTEST-007` | [server/security.test.ts:187](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L187) | Unresolved argument of supertest#default |
| 135 | `SUPERTEST-007` | [server/security.test.ts:192](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L192) | Unresolved argument of supertest#default |
| 136 | `SUPERTEST-007` | [server/security.test.ts:197](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L197) | Unresolved argument of supertest#default |
| 137 | `SUPERTEST-007` | [server/security.test.ts:198](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L198) | Unresolved argument of supertest#default |
| 138 | `SUPERTEST-007` | [server/security.test.ts:211](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L211) | Unresolved argument of supertest#default |
| 139 | `SUPERTEST-007` | [server/security.test.ts:255](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L255) | Unresolved argument of supertest#default.agent |
| 140 | `SUPERTEST-007` | [server/security.test.ts:270](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L270) | Unresolved argument of supertest#default.agent |
| 141 | `SUPERTEST-007` | [server/security.test.ts:281](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L281) | Unresolved argument of supertest#default.agent |
| 142 | `SUPERTEST-007` | [server/security.test.ts:319](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L319) | Unresolved argument of supertest#default.agent |
| 143 | `SUPERTEST-007` | [server/security.test.ts:330](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L330) | Unresolved argument of supertest#default |
| 144 | `SUPERTEST-007` | [server/security.test.ts:357](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L357) | Unresolved argument of supertest#default |
| 145 | `SUPERTEST-007` | [server/security.test.ts:400](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L400) | Unresolved argument of supertest#default.agent |
| 146 | `SUPERTEST-007` | [server/security.test.ts:613](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L613) | Unresolved argument of supertest#default |
| 147 | `SUPERTEST-007` | [server/security.test.ts:615](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L615) | Unresolved argument of supertest#default |
| 148 | `SUPERTEST-007` | [server/security.test.ts:621](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L621) | Unresolved argument of supertest#default |
| 149 | `SUPERTEST-007` | [server/security.test.ts:626](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L626) | Unresolved argument of supertest#default |
| 150 | `SUPERTEST-007` | [server/security.test.ts:675](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L675) | Unresolved argument of supertest#default |
| 151 | `SUPERTEST-007` | [server/security.test.ts:681](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L681) | Unresolved argument of supertest#default |
| 152 | `SUPERTEST-007` | [server/security.test.ts:695](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L695) | Unresolved argument of supertest#default.agent |
| 153 | `SUPERTEST-007` | [server/security.test.ts:701](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L701) | Unresolved argument of supertest#default.agent |
| 154 | `SUPERTEST-007` | [server/security.test.ts:704](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L704) | Unresolved argument of supertest#default.agent |
| 155 | `SUPERTEST-007` | [server/security.test.ts:719](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L719) | Unresolved argument of supertest#default.agent |
| 156 | `SUPERTEST-007` | [server/security.test.ts:721](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L721) | Unresolved argument of supertest#default.agent |
| 157 | `SUPERTEST-007` | [server/security.test.ts:726](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L726) | Unresolved argument of supertest#default.agent |
| 158 | `SUPERTEST-007` | [server/security.test.ts:728](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L728) | Unresolved argument of supertest#default.agent |
| 159 | `SUPERTEST-007` | [server/security.test.ts:737](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L737) | Unresolved argument of supertest#default.agent |
| 160 | `SUPERTEST-007` | [server/security.test.ts:766](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/security.test.ts#L766) | Unresolved argument of supertest#default.agent |
| 161 | `SUPERTEST-007` | [server/seo.test.ts:398](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/seo.test.ts#L398) | Unresolved argument of supertest#default |
| 162 | `SUPERTEST-007` | [server/seo.test.ts:408](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/seo.test.ts#L408) | Unresolved argument of supertest#default |
| 163 | `SUPERTEST-007` | [server/setup-token.test.ts:51](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/setup-token.test.ts#L51) | Unresolved argument of supertest#default.agent |
| 164 | `SUPERTEST-007` | [server/setup-token.test.ts:57](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/setup-token.test.ts#L57) | Unresolved argument of supertest#default |
| 165 | `SUPERTEST-007` | [server/setup-token.test.ts:103](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/setup-token.test.ts#L103) | Unresolved argument of supertest#default |
| 166 | `SUPERTEST-007` | [server/setup.test.ts:46](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/setup.test.ts#L46) | Unresolved argument of supertest#default.agent |
| 167 | `SUPERTEST-007` | [server/setup.test.ts:52](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/setup.test.ts#L52) | Unresolved argument of supertest#default |
| 168 | `SUPERTEST-007` | [server/setup.test.ts:63](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/setup.test.ts#L63) | Unresolved argument of supertest#default |
| 169 | `SUPERTEST-007` | [server/setup.test.ts:69](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/setup.test.ts#L69) | Unresolved argument of supertest#default |
| 170 | `SUPERTEST-007` | [server/setup.test.ts:104](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/setup.test.ts#L104) | Unresolved argument of supertest#default |
| 171 | `SUPERTEST-007` | [server/setup.test.ts:150](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/setup.test.ts#L150) | Unresolved argument of supertest#default |
| 172 | `SUPERTEST-007` | [server/setup.test.ts:174](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/setup.test.ts#L174) | Unresolved argument of supertest#default |
| 173 | `SUPERTEST-007` | [server/shipping.test.ts:54](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/shipping.test.ts#L54) | Unresolved argument of supertest#default.agent |
| 174 | `SUPERTEST-007` | [server/shipping.test.ts:106](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/shipping.test.ts#L106) | Unresolved argument of supertest#default |
| 175 | `SUPERTEST-007` | [server/shipping.test.ts:179](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/shipping.test.ts#L179) | Unresolved argument of supertest#default |
| 176 | `SUPERTEST-007` | [server/shipping.test.ts:326](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/shipping.test.ts#L326) | Unresolved argument of supertest#default |
| 177 | `SUPERTEST-007` | [server/staff.test.ts:19](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/staff.test.ts#L19) | Unresolved argument of supertest#default.agent |
| 178 | `SUPERTEST-007` | [server/staff.test.ts:104](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/staff.test.ts#L104) | Unresolved argument of supertest#default.agent |
| 179 | `SUPERTEST-007` | [server/staff.test.ts:129](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/staff.test.ts#L129) | Unresolved argument of supertest#default.agent |
| 180 | `SUPERTEST-007` | [server/staff.test.ts:137](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/staff.test.ts#L137) | Unresolved argument of supertest#default.agent |
| 181 | `SUPERTEST-007` | [server/staff.test.ts:146](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/staff.test.ts#L146) | Unresolved argument of supertest#default.agent |
| 182 | `SUPERTEST-007` | [server/staff.test.ts:164](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/staff.test.ts#L164) | Unresolved argument of supertest#default.agent |
| 183 | `SUPERTEST-007` | [server/staff.test.ts:180](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/staff.test.ts#L180) | Unresolved argument of supertest#default.agent |
| 184 | `SUPERTEST-007` | [server/staff.test.ts:196](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/staff.test.ts#L196) | Unresolved argument of supertest#default.agent |
| 185 | `SUPERTEST-007` | [server/staff.test.ts:204](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/staff.test.ts#L204) | Unresolved argument of supertest#default.agent |
| 186 | `SUPERTEST-007` | [server/staff.test.ts:219](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/staff.test.ts#L219) | Unresolved argument of supertest#default.agent |
| 187 | `SUPERTEST-007` | [server/staff.test.ts:245](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/staff.test.ts#L245) | Unresolved argument of supertest#default.agent |
| 188 | `SUPERTEST-007` | [server/staff.test.ts:259](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/staff.test.ts#L259) | Unresolved argument of supertest#default.agent |
| 189 | `SUPERTEST-007` | [server/staff.test.ts:287](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/staff.test.ts#L287) | Unresolved argument of supertest#default.agent |
| 190 | `SUPERTEST-007` | [server/staff.test.ts:312](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/staff.test.ts#L312) | Unresolved argument of supertest#default.agent |
| 191 | `SUPERTEST-007` | [server/staff.test.ts:326](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/staff.test.ts#L326) | Unresolved argument of supertest#default.agent |
| 192 | `SUPERTEST-007` | [server/staff.test.ts:333](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/staff.test.ts#L333) | Unresolved argument of supertest#default.agent |
| 193 | `SUPERTEST-007` | [server/webhook-delivery.test.ts:485](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/webhook-delivery.test.ts#L485) | Unresolved argument of supertest#default.agent |
| 194 | `SUPERTEST-007` | [server/webhooks.test.ts:20](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/server/webhooks.test.ts#L20) | Unresolved argument of supertest#default.agent |
| 195 | `TLR-005` | [src/test-utils.tsx:46](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/test-utils.tsx#L46) | Cannot verify @testing-library/react#render onUncaughtError |
| 196 | `TLR-007` | [src/test-utils.tsx:46](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/test-utils.tsx#L46) | Cannot verify @testing-library/react#render legacyRoot |
| 197 | `TLR-014` | [src/test-utils.tsx:46](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/test-utils.tsx#L46) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 198 | `TQ-QUERY-006` | [src/admin/queries.ts:96](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/admin/queries.ts#L96) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 199 | `TQ-QUERY-006` | [src/admin/queries.ts:103](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/admin/queries.ts#L103) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 200 | `TQ-QUERY-006` | [src/admin/queries.ts:297](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/admin/queries.ts#L297) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 201 | `TQ-QUERY-006` | [src/admin/queries.ts:364](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/admin/queries.ts#L364) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 202 | `TQ-QUERY-006` | [src/admin/queries.ts:410](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/admin/queries.ts#L410) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 203 | `TQ-QUERY-006` | [src/admin/queries.ts:438](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/admin/queries.ts#L438) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 204 | `TQ-QUERY-006` | [src/admin/queries.ts:461](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/admin/queries.ts#L461) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 205 | `TQ-QUERY-006` | [src/admin/queries.ts:531](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/admin/queries.ts#L531) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 206 | `TQ-QUERY-006` | [src/admin/queries.ts:551](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/admin/queries.ts#L551) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 207 | `TQ-QUERY-006` | [src/admin/queries.ts:567](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/admin/queries.ts#L567) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 208 | `TQ-QUERY-006` | [src/admin/queries.ts:586](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/admin/queries.ts#L586) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 209 | `TQ-QUERY-006` | [src/admin/queries.ts:677](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/admin/queries.ts#L677) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 210 | `TQ-QUERY-006` | [src/admin/queries.ts:685](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/admin/queries.ts#L685) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 211 | `TQ-QUERY-006` | [src/lib/account.ts:35](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/lib/account.ts#L35) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 212 | `TQ-QUERY-006` | [src/lib/account.ts:116](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/lib/account.ts#L116) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 213 | `TQ-QUERY-006` | [src/lib/account.ts:132](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/lib/account.ts#L132) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 214 | `TQ-QUERY-006` | [src/lib/session.ts:31](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/lib/session.ts#L31) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 215 | `TQ-QUERY-006` | [src/lib/session.ts:40](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/lib/session.ts#L40) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 216 | `TQ-QUERY-006` | [src/lib/useStore.ts:21](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/lib/useStore.ts#L21) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 217 | `TQ-QUERY-012` | [src/admin/queries.ts:103](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/admin/queries.ts#L103) | Cannot verify @tanstack/react-query#useQuery enabled |
| 218 | `TQ-QUERY-012` | [src/admin/queries.ts:567](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/admin/queries.ts#L567) | Cannot verify @tanstack/react-query#useQuery enabled |
| 219 | `TQ-QUERY-012` | [src/admin/queries.ts:685](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/admin/queries.ts#L685) | Cannot verify @tanstack/react-query#useQuery enabled |
| 220 | `TQ-QUERY-012` | [src/lib/account.ts:116](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/lib/account.ts#L116) | Cannot verify @tanstack/react-query#useQuery enabled |
| 221 | `TQ-QUERY-012` | [src/lib/account.ts:124](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/lib/account.ts#L124) | Cannot verify @tanstack/react-query#useQuery enabled |
| 222 | `TQ-QUERY-012` | [src/lib/account.ts:132](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/lib/account.ts#L132) | Cannot verify @tanstack/react-query#useQuery enabled |
| 223 | `TQ-QUERY-012` | [src/pages/CartPage.tsx:105](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/pages/CartPage.tsx#L105) | Cannot verify @tanstack/react-query#useQuery enabled |
| 224 | `TQ-QUERY-012` | [src/pages/ConfirmPage.tsx:42](https://github.com/binx/beluga-v2/blob/821b7d062b8594f8fc1b22f2f958ae408e12bb3e/src/pages/ConfirmPage.tsx#L42) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 785 | 117 | 0 |
| `zod` | 4.5.4 | 0 | 367 | 0 | 0 |
| `@tanstack/react-query` | 5.102.8 | 0 | 281 | 27 | 0 |
| `react` | 19.2.8 | 0 | 193 | 2 | 0 |
| `express` | 5.2.1 | 0 | 118 | 64 | 2 |
| `vitest` | 5.0.0 | 0 | 75 | 0 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 48 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 29 |
| `multer` | 2.3.0 | 0 | 16 | 1 | 0 |
| `nodemailer` | 10.0.1 | 0 | 5 | 7 | 3 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 7 |
| `stripe` | 22.6.1 | 0 | 0 | 0 | 7 |
| `@testing-library/react` | 16.3.3 | 0 | 1 | 3 | 1 |
| `react-dom` | 19.2.8 | 0 | 1 | 3 | 0 |
| `zustand` | 5.0.15 | 0 | 3 | 0 | 0 |
| `@testing-library/user-event` | 14.6.7 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.2.2 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **1,896** | **224** | **49** |

<details>
<summary>Results by rule (106 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 24 | 0 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 24 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 3 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 8 | 11 | 1 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 53 | 1 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 1 | 0 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 1 | 0 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 2 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 49 | 49 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 2 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 2 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 2 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 2 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 2 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 2 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 2 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 2 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 2 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 2 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 2 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 2 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 2 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 2 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 2 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 2 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 2 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 84 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 9 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 100 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-004`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315) | 0 | 0 | 2 | 0 |
| [`REACT-DOM-006`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315) | 0 | 0 | 1 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 0 | 0 | 1 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 97 | 2 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 43 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 268 | 0 | 0 |
| [`SUPERTEST-006`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88) | 0 | 97 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 79 | 115 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 200 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 1 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 1 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 82 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 4 | 19 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 14 | 8 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 23 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 83 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 23 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 23 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 22 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 12 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 56 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 5 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 3 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 70 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 15 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 33 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 244 | 0 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |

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
git clone https://github.com/binx/beluga-v2.git
cd beluga-v2
git checkout 821b7d062b8594f8fc1b22f2f958ae408e12bb3e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

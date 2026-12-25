# OmeluLabs/npc-innovation-hub-bn

The scan reported no problems. 190 of the 2,090 checks stayed open.

| | |
|---|---|
| Project | [OmeluLabs/npc-innovation-hub-bn](https://github.com/OmeluLabs/npc-innovation-hub-bn), "NPC Innovation Hub branding System API" |
| Commit | [`e90d985`](https://github.com/OmeluLabs/npc-innovation-hub-bn/tree/e90d9856780fe6a61fb66522829e73f11921be8e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 189 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,090 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,809 | The code follows the rule |
| Open | 190 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 91 | The rule does not concern this place or the installed version |
| **Total** | **2,090** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [OmeluLabs__npc-innovation-hub-bn.csv](OmeluLabs__npc-innovation-hub-bn.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 176 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 14 | It is added in a way that the source does not show completely. |
| **Total** | **190** | |

<details>
<summary>All 190 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [\_\_tests\_\_/admin.alumnus.test.ts:20](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.alumnus.test.ts#L20) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [\_\_tests\_\_/admin.applicationAccept.test.ts:26](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.applicationAccept.test.ts#L26) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [\_\_tests\_\_/admin.applicationReview.test.ts:18](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.applicationReview.test.ts#L18) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [\_\_tests\_\_/admin.contactMessages.test.ts:14](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.contactMessages.test.ts#L14) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [\_\_tests\_\_/admin.event.test.ts:26](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.event.test.ts#L26) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [\_\_tests\_\_/admin.heroMedia.test.ts:35](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.heroMedia.test.ts#L35) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [\_\_tests\_\_/admin.heroMembers.test.ts:20](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.heroMembers.test.ts#L20) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [\_\_tests\_\_/admin.hireInquiry.updateMassAssignment.test.ts:27](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.hireInquiry.updateMassAssignment.test.ts#L27) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [\_\_tests\_\_/admin.hubVideo.test.ts:20](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.hubVideo.test.ts#L20) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-005` | [\_\_tests\_\_/admin.memberAlumniStatus.test.ts:16](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.memberAlumniStatus.test.ts#L16) | Unresolved condition argument of express#default |
| 11 | `EXPRESS-005` | [\_\_tests\_\_/admin.usersList.memberId.test.ts:28](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.usersList.memberId.test.ts#L28) | Unresolved condition argument of express#default |
| 12 | `EXPRESS-005` | [\_\_tests\_\_/alumni.public.test.ts:18](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/alumni.public.test.ts#L18) | Unresolved condition argument of express#default |
| 13 | `EXPRESS-005` | [\_\_tests\_\_/application.submission.test.ts:15](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/application.submission.test.ts#L15) | Unresolved condition argument of express#default |
| 14 | `EXPRESS-005` | [\_\_tests\_\_/assistant.controller.test.ts:29](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/assistant.controller.test.ts#L29) | Unresolved condition argument of express#default |
| 15 | `EXPRESS-005` | [\_\_tests\_\_/assistant.rateLimit.test.ts:20](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/assistant.rateLimit.test.ts#L20) | Unresolved condition argument of express#default |
| 16 | `EXPRESS-005` | [\_\_tests\_\_/contact.public.test.ts:17](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/contact.public.test.ts#L17) | Unresolved condition argument of express#default |
| 17 | `EXPRESS-005` | [\_\_tests\_\_/heroMedia.public.test.ts:14](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/heroMedia.public.test.ts#L14) | Unresolved condition argument of express#default |
| 18 | `EXPRESS-005` | [\_\_tests\_\_/heroMembers.public.test.ts:16](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/heroMembers.public.test.ts#L16) | Unresolved condition argument of express#default |
| 19 | `EXPRESS-005` | [\_\_tests\_\_/hubVideo.public.test.ts:15](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/hubVideo.public.test.ts#L15) | Unresolved condition argument of express#default |
| 20 | `EXPRESS-005` | [\_\_tests\_\_/member.categorized-skills.test.ts:20](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/member.categorized-skills.test.ts#L20) | Unresolved condition argument of express#default |
| 21 | `EXPRESS-005` | [\_\_tests\_\_/member.contacts-instagram.test.ts:20](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/member.contacts-instagram.test.ts#L20) | Unresolved condition argument of express#default |
| 22 | `EXPRESS-005` | [\_\_tests\_\_/member.contacts-portfolio.test.ts:20](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/member.contacts-portfolio.test.ts#L20) | Unresolved condition argument of express#default |
| 23 | `EXPRESS-005` | [\_\_tests\_\_/member.education-detail.test.ts:20](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/member.education-detail.test.ts#L20) | Unresolved condition argument of express#default |
| 24 | `EXPRESS-005` | [\_\_tests\_\_/member.hashtags.test.ts:20](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/member.hashtags.test.ts#L20) | Unresolved condition argument of express#default |
| 25 | `EXPRESS-005` | [\_\_tests\_\_/member.profile-authorization.test.ts:23](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/member.profile-authorization.test.ts#L23) | Unresolved condition argument of express#default |
| 26 | `EXPRESS-005` | [\_\_tests\_\_/member.profile-fields.test.ts:24](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/member.profile-fields.test.ts#L24) | Unresolved condition argument of express#default |
| 27 | `EXPRESS-005` | [\_\_tests\_\_/member.public.test.ts:22](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/member.public.test.ts#L22) | Unresolved condition argument of express#default |
| 28 | `EXPRESS-005` | [\_\_tests\_\_/member.resume-field.test.ts:21](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/member.resume-field.test.ts#L21) | Unresolved condition argument of express#default |
| 29 | `EXPRESS-005` | [\_\_tests\_\_/member.role-specialization.test.ts:22](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/member.role-specialization.test.ts#L22) | Unresolved condition argument of express#default |
| 30 | `EXPRESS-005` | [\_\_tests\_\_/project.public.test.ts:16](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/project.public.test.ts#L16) | Unresolved condition argument of express#default |
| 31 | `EXPRESS-005` | [\_\_tests\_\_/rbac.route-hardening.test.ts:36](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/rbac.route-hardening.test.ts#L36) | Unresolved condition argument of express#default |
| 32 | `EXPRESS-005` | [\_\_tests\_\_/rbac.route-hardening.test.ts:37](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/rbac.route-hardening.test.ts#L37) | Unresolved condition argument of express#default |
| 33 | `EXPRESS-005` | [\_\_tests\_\_/user.loginPasswordExpiry.test.ts:29](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/user.loginPasswordExpiry.test.ts#L29) | Unresolved condition argument of express#default |
| 34 | `EXPRESS-005` | [\_\_tests\_\_/user.password-reset-security.test.ts:39](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/user.password-reset-security.test.ts#L39) | Unresolved condition argument of express#default |
| 35 | `EXPRESS-005` | [\_\_tests\_\_/user.profile-upload-security.test.ts:36](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/user.profile-upload-security.test.ts#L36) | Unresolved condition argument of express#default |
| 36 | `EXPRESS-005` | [\_\_tests\_\_/user.signup-role.test.ts:30](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/user.signup-role.test.ts#L30) | Unresolved condition argument of express#default |
| 37 | `EXPRESS-005` | [src/index-alternative.ts:20](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/index-alternative.ts#L20) | Unresolved condition argument of express#default |
| 38 | `EXPRESS-005` | [src/server.ts:96](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L96) | Unresolved condition argument of express#default |
| 39 | `EXPRESS-005` | [src/server.ts:109](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L109) | Unresolved condition argument of express#default |
| 40 | `EXPRESS-005` | [src/server.ts:111](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L111) | Unresolved condition argument of express#default |
| 41 | `EXPRESS-005` | [src/server.ts:112](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L112) | Unresolved condition argument of express#default |
| 42 | `EXPRESS-005` | [src/server.ts:113](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L113) | Unresolved condition argument of express#default |
| 43 | `EXPRESS-005` | [src/server.ts:114](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L114) | Unresolved condition argument of express#default |
| 44 | `EXPRESS-005` | [src/server.ts:115](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L115) | Unresolved condition argument of express#default |
| 45 | `EXPRESS-005` | [src/server.ts:116](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L116) | Unresolved condition argument of express#default |
| 46 | `EXPRESS-005` | [src/server.ts:117](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L117) | Unresolved condition argument of express#default |
| 47 | `EXPRESS-005` | [src/server.ts:121](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L121) | Unresolved condition argument of express#default |
| 48 | `EXPRESS-005` | [src/server.ts:122](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L122) | Unresolved condition argument of express#default |
| 49 | `EXPRESS-005` | [src/server.ts:123](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L123) | Unresolved condition argument of express#default |
| 50 | `EXPRESS-005` | [src/server.ts:125](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L125) | Unresolved condition argument of express#default |
| 51 | `EXPRESS-005` | [src/server.ts:126](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L126) | Unresolved condition argument of express#default |
| 52 | `EXPRESS-005` | [src/server.ts:127](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L127) | Unresolved condition argument of express#default |
| 53 | `EXPRESS-005` | [src/server.ts:128](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L128) | Unresolved condition argument of express#default |
| 54 | `EXPRESS-005` | [src/server.ts:129](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L129) | Unresolved condition argument of express#default |
| 55 | `EXPRESS-005` | [src/server.ts:130](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L130) | Unresolved condition argument of express#default |
| 56 | `EXPRESS-005` | [src/server.ts:131](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L131) | Unresolved condition argument of express#default |
| 57 | `EXPRESS-005` | [src/server.ts:134](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L134) | Unresolved condition argument of express#default |
| 58 | `EXPRESS-005` | [src/server.ts:135](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L135) | Unresolved condition argument of express#default |
| 59 | `EXPRESS-005` | [src/server.ts:136](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L136) | Unresolved condition argument of express#default |
| 60 | `EXPRESS-005` | [src/server.ts:137](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L137) | Unresolved condition argument of express#default |
| 61 | `EXPRESS-005` | [src/server.ts:138](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L138) | Unresolved condition argument of express#default |
| 62 | `EXPRESS-005` | [src/server.ts:139](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L139) | Unresolved condition argument of express#default |
| 63 | `EXPRESS-005` | [src/server.ts:140](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L140) | Unresolved condition argument of express#default |
| 64 | `EXPRESS-005` | [src/server.ts:145](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L145) | Unresolved condition argument of express#default |
| 65 | `EXPRESS-005` | [src/server.ts:148](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L148) | Unresolved condition argument of express#default |
| 66 | `EXPRESS-007` | [\_\_tests\_\_/assistant.rateLimit.test.ts:21](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/assistant.rateLimit.test.ts#L21) | Unresolved argument of express#default |
| 67 | `EXPRESS-007` | [\_\_tests\_\_/rateLimit.middleware.test.ts:13](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/rateLimit.middleware.test.ts#L13) | Unresolved argument of express#default |
| 68 | `EXPRESS-007` | [\_\_tests\_\_/server.error-handling.test.ts:33](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/server.error-handling.test.ts#L33) | Unresolved argument of express#default |
| 69 | `EXPRESS-007` | [src/server.ts:152](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L152) | Unresolved argument of express#default |
| 70 | `EXPRESS-007` | [src/server.ts:160](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/server.ts#L160) | Unresolved argument of express#default |
| 71 | `EXPRESS-022` | [\_\_tests\_\_/rateLimit.middleware.test.ts:12](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/rateLimit.middleware.test.ts#L12) | Unresolved argument of express#default |
| 72 | `EXPRESS-022` | [src/routes/admin/alumnus.routes.ts:52](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/admin/alumnus.routes.ts#L52) | Unresolved argument of express#default.Router |
| 73 | `EXPRESS-022` | [src/routes/admin/alumnus.routes.ts:54](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/admin/alumnus.routes.ts#L54) | Unresolved argument of express#default.Router |
| 74 | `EXPRESS-022` | [src/routes/admin/heroMedia.routes.ts:76](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/admin/heroMedia.routes.ts#L76) | Unresolved argument of express#default.Router |
| 75 | `EXPRESS-022` | [src/routes/admin/hubVideo.routes.ts:55](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/admin/hubVideo.routes.ts#L55) | Unresolved argument of express#default.Router |
| 76 | `EXPRESS-022` | [src/routes/application.routes.ts:41](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/application.routes.ts#L41) | Unresolved argument of express#default.Router |
| 77 | `EXPRESS-022` | [src/routes/contact.routes.ts:13](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/contact.routes.ts#L13) | Unresolved argument of express#default.Router |
| 78 | `EXPRESS-022` | [src/routes/task.routes.ts:17](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/task.routes.ts#L17) | Unresolved argument of express#Router |
| 79 | `EXPRESS-022` | [src/routes/task.routes.ts:18](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/task.routes.ts#L18) | Unresolved argument of express#Router |
| 80 | `EXPRESS-022` | [src/routes/task.routes.ts:19](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/task.routes.ts#L19) | Unresolved argument of express#Router |
| 81 | `EXPRESS-022` | [src/routes/task.routes.ts:20](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/task.routes.ts#L20) | Unresolved argument of express#Router |
| 82 | `EXPRESS-022` | [src/routes/task.routes.ts:21](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/task.routes.ts#L21) | Unresolved argument of express#Router |
| 83 | `EXPRESS-022` | [src/routes/task.routes.ts:22](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/task.routes.ts#L22) | Unresolved argument of express#Router |
| 84 | `EXPRESS-022` | [src/routes/user.route.ts:37](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/user.route.ts#L37) | Unresolved argument of express#default.Router |
| 85 | `EXPRESS-022` | [src/routes/user.route.ts:50](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/user.route.ts#L50) | Unresolved argument of express#default.Router |
| 86 | `EXPRESS-022` | [src/routes/user.route.ts:74](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/user.route.ts#L74) | Unresolved argument of express#default.Router |
| 87 | `EXPRESS-022` | [src/routes/user.route.ts:75](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/user.route.ts#L75) | Unresolved argument of express#default.Router |
| 88 | `EXPRESS-022` | [src/routes/user.route.ts:79](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/user.route.ts#L79) | Unresolved argument of express#default.Router |
| 89 | `EXPRESS-022` | [src/routes/user.route.ts:83](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/user.route.ts#L83) | Unresolved argument of express#default.Router |
| 90 | `JWT-002` | [\_\_tests\_\_/admin.alumnus.test.ts:25](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.alumnus.test.ts#L25) | Unresolved argument of jsonwebtoken#default.sign |
| 91 | `JWT-002` | [\_\_tests\_\_/admin.alumnus.test.ts:31](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.alumnus.test.ts#L31) | Unresolved argument of jsonwebtoken#default.sign |
| 92 | `JWT-002` | [\_\_tests\_\_/admin.applicationAccept.test.ts:31](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.applicationAccept.test.ts#L31) | Unresolved argument of jsonwebtoken#default.sign |
| 93 | `JWT-002` | [\_\_tests\_\_/admin.applicationAccept.test.ts:37](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.applicationAccept.test.ts#L37) | Unresolved argument of jsonwebtoken#default.sign |
| 94 | `JWT-002` | [\_\_tests\_\_/admin.applicationReview.test.ts:23](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.applicationReview.test.ts#L23) | Unresolved argument of jsonwebtoken#default.sign |
| 95 | `JWT-002` | [\_\_tests\_\_/admin.applicationReview.test.ts:29](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.applicationReview.test.ts#L29) | Unresolved argument of jsonwebtoken#default.sign |
| 96 | `JWT-002` | [\_\_tests\_\_/admin.contactMessages.test.ts:19](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.contactMessages.test.ts#L19) | Unresolved argument of jsonwebtoken#default.sign |
| 97 | `JWT-002` | [\_\_tests\_\_/admin.contactMessages.test.ts:25](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.contactMessages.test.ts#L25) | Unresolved argument of jsonwebtoken#default.sign |
| 98 | `JWT-002` | [\_\_tests\_\_/admin.event.test.ts:31](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.event.test.ts#L31) | Unresolved argument of jsonwebtoken#default.sign |
| 99 | `JWT-002` | [\_\_tests\_\_/admin.heroMedia.test.ts:40](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.heroMedia.test.ts#L40) | Unresolved argument of jsonwebtoken#default.sign |
| 100 | `JWT-002` | [\_\_tests\_\_/admin.heroMedia.test.ts:46](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.heroMedia.test.ts#L46) | Unresolved argument of jsonwebtoken#default.sign |
| 101 | `JWT-002` | [\_\_tests\_\_/admin.heroMembers.test.ts:25](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.heroMembers.test.ts#L25) | Unresolved argument of jsonwebtoken#default.sign |
| 102 | `JWT-002` | [\_\_tests\_\_/admin.heroMembers.test.ts:31](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.heroMembers.test.ts#L31) | Unresolved argument of jsonwebtoken#default.sign |
| 103 | `JWT-002` | [\_\_tests\_\_/admin.hireInquiry.updateMassAssignment.test.ts:32](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.hireInquiry.updateMassAssignment.test.ts#L32) | Unresolved argument of jsonwebtoken#default.sign |
| 104 | `JWT-002` | [\_\_tests\_\_/admin.hubVideo.test.ts:25](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.hubVideo.test.ts#L25) | Unresolved argument of jsonwebtoken#default.sign |
| 105 | `JWT-002` | [\_\_tests\_\_/admin.hubVideo.test.ts:31](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.hubVideo.test.ts#L31) | Unresolved argument of jsonwebtoken#default.sign |
| 106 | `JWT-002` | [\_\_tests\_\_/admin.memberAlumniStatus.test.ts:21](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.memberAlumniStatus.test.ts#L21) | Unresolved argument of jsonwebtoken#default.sign |
| 107 | `JWT-002` | [\_\_tests\_\_/admin.memberAlumniStatus.test.ts:27](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.memberAlumniStatus.test.ts#L27) | Unresolved argument of jsonwebtoken#default.sign |
| 108 | `JWT-002` | [\_\_tests\_\_/admin.usersList.memberId.test.ts:33](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.usersList.memberId.test.ts#L33) | Unresolved argument of jsonwebtoken#default.sign |
| 109 | `JWT-002` | [\_\_tests\_\_/admin.usersList.memberId.test.ts:39](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/admin.usersList.memberId.test.ts#L39) | Unresolved argument of jsonwebtoken#default.sign |
| 110 | `JWT-002` | [\_\_tests\_\_/assistant.attachUserIfPresent.test.ts:44](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/assistant.attachUserIfPresent.test.ts#L44) | Unresolved argument of jsonwebtoken#default.sign |
| 111 | `JWT-002` | [\_\_tests\_\_/assistant.attachUserIfPresent.test.ts:69](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/assistant.attachUserIfPresent.test.ts#L69) | Unresolved argument of jsonwebtoken#default.sign |
| 112 | `JWT-002` | [\_\_tests\_\_/assistant.attachUserIfPresent.test.ts:107](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/assistant.attachUserIfPresent.test.ts#L107) | Unresolved argument of jsonwebtoken#default.sign |
| 113 | `JWT-002` | [\_\_tests\_\_/assistant.controller.test.ts:51](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/assistant.controller.test.ts#L51) | Unresolved argument of jsonwebtoken#default.sign |
| 114 | `JWT-002` | [\_\_tests\_\_/assistant.rateLimit.test.ts:27](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/assistant.rateLimit.test.ts#L27) | Unresolved argument of jsonwebtoken#default.sign |
| 115 | `JWT-002` | [\_\_tests\_\_/member.categorized-skills.test.ts:25](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/member.categorized-skills.test.ts#L25) | Unresolved argument of jsonwebtoken#default.sign |
| 116 | `JWT-002` | [\_\_tests\_\_/member.contacts-instagram.test.ts:25](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/member.contacts-instagram.test.ts#L25) | Unresolved argument of jsonwebtoken#default.sign |
| 117 | `JWT-002` | [\_\_tests\_\_/member.contacts-portfolio.test.ts:25](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/member.contacts-portfolio.test.ts#L25) | Unresolved argument of jsonwebtoken#default.sign |
| 118 | `JWT-002` | [\_\_tests\_\_/member.education-detail.test.ts:25](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/member.education-detail.test.ts#L25) | Unresolved argument of jsonwebtoken#default.sign |
| 119 | `JWT-002` | [\_\_tests\_\_/member.hashtags.test.ts:25](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/member.hashtags.test.ts#L25) | Unresolved argument of jsonwebtoken#default.sign |
| 120 | `JWT-002` | [\_\_tests\_\_/member.profile-authorization.test.ts:28](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/member.profile-authorization.test.ts#L28) | Unresolved argument of jsonwebtoken#default.sign |
| 121 | `JWT-002` | [\_\_tests\_\_/member.profile-fields.test.ts:29](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/member.profile-fields.test.ts#L29) | Unresolved argument of jsonwebtoken#default.sign |
| 122 | `JWT-002` | [\_\_tests\_\_/member.resume-field.test.ts:26](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/member.resume-field.test.ts#L26) | Unresolved argument of jsonwebtoken#default.sign |
| 123 | `JWT-002` | [\_\_tests\_\_/member.role-specialization.test.ts:27](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/member.role-specialization.test.ts#L27) | Unresolved argument of jsonwebtoken#default.sign |
| 124 | `JWT-002` | [\_\_tests\_\_/rbac.route-hardening.test.ts:30](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/__tests__/rbac.route-hardening.test.ts#L30) | Unresolved argument of jsonwebtoken#default.sign |
| 125 | `JWT-002` | [src/utils/tokenGenerator.utils.ts:42](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/tokenGenerator.utils.ts#L42) | Unresolved argument of jsonwebtoken#default.sign |
| 126 | `JWT-002` | [src/utils/tokenGenerator.utils.ts:62](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/tokenGenerator.utils.ts#L62) | Unresolved argument of jsonwebtoken#default.sign |
| 127 | `JWT-003` | [src/middlewares/auth.middleware.ts:53](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/middlewares/auth.middleware.ts#L53) | Unresolved argument of jsonwebtoken#default.verify |
| 128 | `JWT-003` | [src/middlewares/auth.middleware.ts:105](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/middlewares/auth.middleware.ts#L105) | Unresolved argument of jsonwebtoken#default.verify |
| 129 | `JWT-003` | [src/middlewares/verifyToken.middleware.ts:46](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/middlewares/verifyToken.middleware.ts#L46) | Unresolved argument of jsonwebtoken#default.verify |
| 130 | `JWT-003` | [src/socketio.ts:70](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/socketio.ts#L70) | Unresolved argument of jsonwebtoken#default.verify |
| 131 | `JWT-003` | [src/utils/tokenGenerator.utils.ts:74](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/tokenGenerator.utils.ts#L74) | Unresolved argument of jsonwebtoken#default.verify |
| 132 | `JWT-003` | [src/utils/tokenGenerator.utils.ts:86](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/tokenGenerator.utils.ts#L86) | Unresolved argument of jsonwebtoken#default.verify |
| 133 | `JWT-003` | [src/utils/tokenGenerator.utils.ts:98](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/tokenGenerator.utils.ts#L98) | Unresolved argument of jsonwebtoken#default.verify |
| 134 | `JWT-004` | [src/middlewares/auth.middleware.ts:53](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/middlewares/auth.middleware.ts#L53) | Unresolved argument of jsonwebtoken#default.verify |
| 135 | `JWT-004` | [src/middlewares/auth.middleware.ts:105](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/middlewares/auth.middleware.ts#L105) | Unresolved argument of jsonwebtoken#default.verify |
| 136 | `JWT-004` | [src/middlewares/verifyToken.middleware.ts:46](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/middlewares/verifyToken.middleware.ts#L46) | Unresolved argument of jsonwebtoken#default.verify |
| 137 | `JWT-004` | [src/socketio.ts:70](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/socketio.ts#L70) | Unresolved argument of jsonwebtoken#default.verify |
| 138 | `JWT-004` | [src/utils/tokenGenerator.utils.ts:74](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/tokenGenerator.utils.ts#L74) | Unresolved argument of jsonwebtoken#default.verify |
| 139 | `JWT-004` | [src/utils/tokenGenerator.utils.ts:86](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/tokenGenerator.utils.ts#L86) | Unresolved argument of jsonwebtoken#default.verify |
| 140 | `JWT-004` | [src/utils/tokenGenerator.utils.ts:98](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/tokenGenerator.utils.ts#L98) | Unresolved argument of jsonwebtoken#default.verify |
| 141 | `JWT-009` | [src/middlewares/auth.middleware.ts:53](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/middlewares/auth.middleware.ts#L53) | Cannot verify jsonwebtoken#default.verify algorithms |
| 142 | `JWT-009` | [src/middlewares/auth.middleware.ts:105](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/middlewares/auth.middleware.ts#L105) | Cannot verify jsonwebtoken#default.verify algorithms |
| 143 | `JWT-010` | [src/middlewares/auth.middleware.ts:53](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/middlewares/auth.middleware.ts#L53) | Cannot verify jsonwebtoken#default.verify nonce |
| 144 | `JWT-010` | [src/middlewares/auth.middleware.ts:105](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/middlewares/auth.middleware.ts#L105) | Cannot verify jsonwebtoken#default.verify nonce |
| 145 | `JWT-013` | [src/middlewares/auth.middleware.ts:53](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/middlewares/auth.middleware.ts#L53) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 146 | `JWT-013` | [src/middlewares/auth.middleware.ts:105](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/middlewares/auth.middleware.ts#L105) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 147 | `JWT-014` | [src/middlewares/auth.middleware.ts:53](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/middlewares/auth.middleware.ts#L53) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 148 | `JWT-014` | [src/middlewares/auth.middleware.ts:105](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/middlewares/auth.middleware.ts#L105) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 149 | `JWT-016` | [src/middlewares/auth.middleware.ts:53](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/middlewares/auth.middleware.ts#L53) | Cannot verify jsonwebtoken#default.verify algorithms |
| 150 | `JWT-016` | [src/middlewares/auth.middleware.ts:105](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/middlewares/auth.middleware.ts#L105) | Cannot verify jsonwebtoken#default.verify algorithms |
| 151 | `JWT-017` | [src/middlewares/auth.middleware.ts:53](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/middlewares/auth.middleware.ts#L53) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |
| 152 | `JWT-017` | [src/middlewares/auth.middleware.ts:105](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/middlewares/auth.middleware.ts#L105) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |
| 153 | `MULTER-004` | [src/routes/admin/alumnus.routes.ts:27](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/admin/alumnus.routes.ts#L27) | Cannot verify multer#default limits.fileSize |
| 154 | `MULTER-004` | [src/routes/admin/heroMedia.routes.ts:49](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/admin/heroMedia.routes.ts#L49) | Cannot verify multer#default limits.fileSize |
| 155 | `MULTER-004` | [src/routes/admin/hubVideo.routes.ts:29](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/admin/hubVideo.routes.ts#L29) | Cannot verify multer#default limits.fileSize |
| 156 | `MULTER-004` | [src/routes/application.routes.ts:34](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/application.routes.ts#L34) | Cannot verify multer#default limits.fileSize |
| 157 | `MULTER-004` | [src/routes/blog.routes.ts:28](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/blog.routes.ts#L28) | Cannot verify multer#default limits.fileSize |
| 158 | `MULTER-004` | [src/routes/event.routes.ts:64](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/event.routes.ts#L64) | Cannot verify multer#default limits.fileSize |
| 159 | `MULTER-004` | [src/routes/member.route.ts:37](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/member.route.ts#L37) | Cannot verify multer#default limits.fileSize |
| 160 | `MULTER-004` | [src/routes/project.routes.ts:36](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/project.routes.ts#L36) | Cannot verify multer#default limits.fileSize |
| 161 | `MULTER-004` | [src/routes/resource.routes.ts:40](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/resource.routes.ts#L40) | Cannot verify multer#default limits.fileSize |
| 162 | `MULTER-004` | [src/utils/multerConfig.ts:41](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/multerConfig.ts#L41) | Cannot verify multer#default limits.fileSize |
| 163 | `MULTER-009` | [src/routes/admin/alumnus.routes.ts:27](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/admin/alumnus.routes.ts#L27) | Cannot verify multer#default fileFilter |
| 164 | `MULTER-009` | [src/routes/admin/heroMedia.routes.ts:49](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/admin/heroMedia.routes.ts#L49) | Cannot verify multer#default fileFilter |
| 165 | `MULTER-009` | [src/routes/admin/hubVideo.routes.ts:29](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/admin/hubVideo.routes.ts#L29) | Cannot verify multer#default fileFilter |
| 166 | `MULTER-009` | [src/routes/application.routes.ts:34](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/application.routes.ts#L34) | Cannot verify multer#default fileFilter |
| 167 | `MULTER-009` | [src/routes/blog.routes.ts:28](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/blog.routes.ts#L28) | Cannot verify multer#default fileFilter |
| 168 | `MULTER-009` | [src/routes/event.routes.ts:64](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/event.routes.ts#L64) | Cannot verify multer#default fileFilter |
| 169 | `MULTER-009` | [src/routes/member.route.ts:37](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/member.route.ts#L37) | Cannot verify multer#default fileFilter |
| 170 | `MULTER-009` | [src/routes/project.routes.ts:36](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/project.routes.ts#L36) | Cannot verify multer#default fileFilter |
| 171 | `MULTER-009` | [src/routes/resource.routes.ts:40](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/routes/resource.routes.ts#L40) | Cannot verify multer#default fileFilter |
| 172 | `MULTER-009` | [src/utils/multerConfig.ts:41](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/multerConfig.ts#L41) | Cannot verify multer#default fileFilter |
| 173 | `NODEMAILER-002` | [src/utils/email.utils.ts:37](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/email.utils.ts#L37) | A condition decides whether nodemailer#default.createTransport runs |
| 174 | `NODEMAILER-002` | [src/utils/email.utils.ts:59](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/email.utils.ts#L59) | A condition decides whether nodemailer#default.createTransport runs |
| 175 | `NODEMAILER-003` | [src/utils/email.utils.ts:37](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/email.utils.ts#L37) | A condition decides whether nodemailer#default.createTransport runs |
| 176 | `NODEMAILER-003` | [src/utils/email.utils.ts:59](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/email.utils.ts#L59) | A condition decides whether nodemailer#default.createTransport runs |
| 177 | `NODEMAILER-004` | [src/utils/email.utils.ts:37](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/email.utils.ts#L37) | A condition decides whether nodemailer#default.createTransport runs |
| 178 | `NODEMAILER-004` | [src/utils/email.utils.ts:59](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/email.utils.ts#L59) | A condition decides whether nodemailer#default.createTransport runs |
| 179 | `NODEMAILER-007` | [src/utils/email.utils.ts:37](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/email.utils.ts#L37) | A condition decides whether nodemailer#default.createTransport runs |
| 180 | `NODEMAILER-007` | [src/utils/email.utils.ts:59](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/email.utils.ts#L59) | A condition decides whether nodemailer#default.createTransport runs |
| 181 | `NODEMAILER-008` | [src/utils/email.utils.ts:37](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/email.utils.ts#L37) | A condition decides whether nodemailer#default.createTransport runs |
| 182 | `NODEMAILER-008` | [src/utils/email.utils.ts:59](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/email.utils.ts#L59) | A condition decides whether nodemailer#default.createTransport runs |
| 183 | `NODEMAILER-009` | [src/utils/email.utils.ts:37](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/email.utils.ts#L37) | A condition decides whether nodemailer#default.createTransport runs |
| 184 | `NODEMAILER-009` | [src/utils/email.utils.ts:59](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/email.utils.ts#L59) | A condition decides whether nodemailer#default.createTransport runs |
| 185 | `NODEMAILER-010` | [src/utils/email.utils.ts:37](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/email.utils.ts#L37) | A condition decides whether nodemailer#default.createTransport runs |
| 186 | `NODEMAILER-010` | [src/utils/email.utils.ts:59](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/utils/email.utils.ts#L59) | A condition decides whether nodemailer#default.createTransport runs |
| 187 | `SEQUELIZE-005` | [src/config/database.ts:37](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/config/database.ts#L37) | Cannot verify sequelize#Sequelize operatorsAliases |
| 188 | `SEQUELIZE-009` | [src/config/database.ts:37](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/config/database.ts#L37) | Cannot verify sequelize#Sequelize dialect |
| 189 | `SEQUELIZE-010` | [src/config/database.ts:37](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/config/database.ts#L37) | Cannot verify sequelize#Sequelize timezone |
| 190 | `SOCKETIO-004` | [src/socketio.ts:41](https://github.com/OmeluLabs/npc-innovation-hub-bn/blob/e90d9856780fe6a61fb66522829e73f11921be8e/src/socketio.ts#L41) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.1.1 | 0 | 1,275 | 0 | 0 |
| `jsonwebtoken` | 9.0.2 | 0 | 276 | 63 | 29 |
| `express` | 5.1.0 | 0 | 177 | 89 | 38 |
| `multer` | 2.3.0 | 0 | 60 | 20 | 0 |
| `nodemailer` | 10.0.0 | 0 | 5 | 14 | 4 |
| `sequelize` | 6.37.8 | 0 | 15 | 3 | 5 |
| `helmet` | 8.1.0 | 0 | 0 | 0 | 14 |
| `cors` | 2.8.5 | 0 | 1 | 0 | 1 |
| `socket.io` | 4.8.1 | 0 | 0 | 1 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.16.3 | 0 | 0 | 0 | 0 |
| `zod` | 3.25.67 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,809** | **190** | **91** |

<details>
<summary>Results by rule (68 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 44 | 65 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 5 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 37 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 2 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 128 | 19 | 0 |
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
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 39 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 2 | 37 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 7 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 7 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 39 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 39 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 38 | 0 | 1 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 5 | 2 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 2 | 5 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 38 | 0 | 1 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 38 | 0 | 1 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 2 | 5 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 2 | 5 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 38 | 0 | 1 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 2 | 5 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 2 | 5 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 10 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 10 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 10 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 10 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 10 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 10 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 10 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 0 | 10 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 2 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 2 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 2 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 2 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 2 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 2 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 2 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-002`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L605-L619) | 0 | 4 | 0 | 0 |
| [`SEQUELIZE-003`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L535-L540) | 0 | 4 | 0 | 0 |
| [`SEQUELIZE-004`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1178-L1189) | 0 | 4 | 0 | 0 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-007`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L607-L609) | 0 | 3 | 0 | 1 |
| [`SEQUELIZE-008`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L585-L591) | 0 | 0 | 0 | 4 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 309 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 657 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 309 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.1.0 (rules cover 9.x), `zod` 3.25.67 (rules cover 4.x).
- **No matching code.** The rules for `passport`, `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 50 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@sendgrid/mail`, `@types/bcrypt`, `@types/body-parser`, `@types/cors`, `@types/express`, `@types/express-session`, `@types/jest`, `@types/joi`, `@types/jsonwebtoken`, `@types/morgan`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/passport`, `@types/sequelize`, `@types/supertest`, `@types/swagger-jsdoc`, `@types/swagger-ui-express`, `@types/uuid`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `bcrypt`, `body-parser`, `cloudinary`, `compression`, `dotenv`, `eslint`, `eslint-config-prettier`, `express-rate-limit`, `express-session`, `file-type`, `google-auth-library`, `husky`, `jest`, `joi`, `lint-staged`, `morgan`, `nodemon`, `passport-google-oauth20`, `pg-hstore`, `prettier`, `sequelize-cli`, `socket.io-client`, `swagger-jsdoc`, `swagger-ui-express`, `ts-jest`, `ts-node`, `ts-node-dev`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/OmeluLabs/npc-innovation-hub-bn.git
cd npc-innovation-hub-bn
git checkout e90d9856780fe6a61fb66522829e73f11921be8e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

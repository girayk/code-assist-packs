# Logan2234/loomkeep

The scan reported no problems. 234 of the 9,396 checks stayed open.

| | |
|---|---|
| Project | [Logan2234/loomkeep](https://github.com/Logan2234/loomkeep), "Personal tracker for everything you watch, play, read and listen to — series, movies, anime, games, books and albums, with more on the way — hosted or self-hosted, open-core." |
| Commit | [`e879160`](https://github.com/Logan2234/loomkeep/tree/e879160f6d80868fcbefe3c94f05f293c9ccd8f2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2,431 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 9,396 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 9,128 | The code follows the rule |
| Open | 234 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 34 | The rule does not concern this place or the installed version |
| **Total** | **9,396** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Logan2234__loomkeep.csv.gz](Logan2234__loomkeep.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 177 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 41 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 15 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **234** | |

<details>
<summary>All 234 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [apps/api/src/admin/backup-upload-parser.spec.ts:18](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/admin/backup-upload-parser.spec.ts#L18) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [apps/api/src/admin/backup-upload-parser.spec.ts:19](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/admin/backup-upload-parser.spec.ts#L19) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-016` | [apps/api/src/admin/backup-upload-parser.spec.ts:18](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/admin/backup-upload-parser.spec.ts#L18) | Cannot verify fastify#default bodyLimit |
| 4 | `FASTIFY-016` | [apps/api/src/admin/backup-upload-parser.spec.ts:19](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/admin/backup-upload-parser.spec.ts#L19) | Cannot verify fastify#default bodyLimit |
| 5 | `NEST-ASYNC-CONTEXT-001` | [apps/api/src/common/request-context.ts:36](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/common/request-context.ts#L36) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 6 | `NEST-ASYNC-CONTEXT-001` | [apps/api/src/common/request-context.ts:59](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/common/request-context.ts#L59) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 7 | `NEST-DI-002` | [apps/api/src/main.ts:127](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/main.ts#L127) | Unresolved lookup lifetime |
| 8 | `NEST-DI-003` | [apps/api/src/main.ts:127](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/main.ts#L127) | Unresolved lookup lifetime |
| 9 | `NEST-DI-006` | [apps/api/src/account/inactive-account.service.ts:61](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/account/inactive-account.service.ts#L61) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [apps/api/src/admin/admin-social-stats.service.ts:42](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/admin/admin-social-stats.service.ts#L42) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [apps/api/src/admin/admin.service.ts:68](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/admin/admin.service.ts#L68) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [apps/api/src/admin/backup.service.ts:76](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/admin/backup.service.ts#L76) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [apps/api/src/admin/instance-ping.service.ts:23](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/admin/instance-ping.service.ts#L23) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [apps/api/src/admin/instance-survey.service.ts:31](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/admin/instance-survey.service.ts#L31) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [apps/api/src/admin/public-stats.guard.ts:19](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/admin/public-stats.guard.ts#L19) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [apps/api/src/admin/self-host-survey.service.ts:24](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/admin/self-host-survey.service.ts#L24) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [apps/api/src/admin/update-check.service.ts:70](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/admin/update-check.service.ts#L70) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [apps/api/src/auth/auth.service.ts:130](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/auth.service.ts#L130) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [apps/api/src/auth/auth.service.ts:131](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/auth.service.ts#L131) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [apps/api/src/auth/auth.service.ts:141](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/auth.service.ts#L141) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [apps/api/src/auth/guards/admin.guard.ts:36](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/guards/admin.guard.ts#L36) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [apps/api/src/auth/guards/jwt-auth.guard.ts:42](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/guards/jwt-auth.guard.ts#L42) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [apps/api/src/auth/guards/jwt-auth.guard.ts:43](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/guards/jwt-auth.guard.ts#L43) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [apps/api/src/auth/guards/jwt-auth.guard.ts:44](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/guards/jwt-auth.guard.ts#L44) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [apps/api/src/auth/guards/jwt-auth.guard.ts:45](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/guards/jwt-auth.guard.ts#L45) | Unresolved registration path declaration:apps/api/src/prisma/prisma.service.ts#PrismaService |
| 26 | `NEST-DI-006` | [apps/api/src/auth/guards/jwt-auth.guard.ts:46](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/guards/jwt-auth.guard.ts#L46) | Unresolved registration path declaration:apps/api/src/auth/session-cache.service.ts#SessionCacheService |
| 27 | `NEST-DI-006` | [apps/api/src/auth/guards/jwt-auth.guard.ts:47](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/guards/jwt-auth.guard.ts#L47) | Unresolved registration path declaration:apps/api/src/api-keys/api-key-auth.service.ts#ApiKeyAuthService |
| 28 | `NEST-DI-006` | [apps/api/src/auth/invitation.service.ts:87](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/invitation.service.ts#L87) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [apps/api/src/auth/mfa.service.ts:37](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/mfa.service.ts#L37) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [apps/api/src/auth/mfa.service.ts:39](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/mfa.service.ts#L39) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [apps/api/src/auth/turnstile.service.ts:22](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/turnstile.service.ts#L22) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [apps/api/src/auth/turnstile.service.ts:22](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/turnstile.service.ts#L22) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [apps/api/src/auth/webauthn.service.ts:83](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/webauthn.service.ts#L83) | Unsupported or implicit key |
| 34 | `NEST-DI-006` | [apps/api/src/books/book-item.service.ts:51](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/books/book-item.service.ts#L51) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [apps/api/src/books/book-library.service.ts:204](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/books/book-library.service.ts#L204) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [apps/api/src/books/book-milestones.service.ts:19](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/books/book-milestones.service.ts#L19) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [apps/api/src/books/book-reading.service.ts:21](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/books/book-reading.service.ts#L21) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [apps/api/src/books/book-session.service.ts:67](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/books/book-session.service.ts#L67) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [apps/api/src/chat/app-badge.service.ts:20](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/chat/app-badge.service.ts#L20) | Unsupported or implicit key |
| 40 | `NEST-DI-006` | [apps/api/src/comments/comment-notifier.service.ts:27](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/comments/comment-notifier.service.ts#L27) | Unsupported or implicit key |
| 41 | `NEST-DI-006` | [apps/api/src/comments/comment.service.ts:73](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/comments/comment.service.ts#L73) | Unsupported or implicit key |
| 42 | `NEST-DI-006` | [apps/api/src/common/all-exceptions.filter.ts:58](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/common/all-exceptions.filter.ts#L58) | Unsupported or implicit key |
| 43 | `NEST-DI-006` | [apps/api/src/common/all-exceptions.filter.ts:59](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/common/all-exceptions.filter.ts#L59) | Unsupported or implicit key |
| 44 | `NEST-DI-006` | [apps/api/src/common/request-origin.guard.ts:26](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/common/request-origin.guard.ts#L26) | Unsupported or implicit key |
| 45 | `NEST-DI-006` | [apps/api/src/config/instance-contact.controller.ts:11](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/config/instance-contact.controller.ts#L11) | Unsupported or implicit key |
| 46 | `NEST-DI-006` | [apps/api/src/config/public-config.controller.ts:29](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/config/public-config.controller.ts#L29) | Unsupported or implicit key |
| 47 | `NEST-DI-006` | [apps/api/src/ee/calendar/calendar-feed.service.ts:71](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/ee/calendar/calendar-feed.service.ts#L71) | Unsupported or implicit key |
| 48 | `NEST-DI-006` | [apps/api/src/ee/licensing/license.service.ts:24](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/ee/licensing/license.service.ts#L24) | Unsupported or implicit key |
| 49 | `NEST-DI-006` | [apps/api/src/ee/social/activity-feed.service.ts:125](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/ee/social/activity-feed.service.ts#L125) | Unsupported or implicit key |
| 50 | `NEST-DI-006` | [apps/api/src/events/events.gateway.ts:142](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/events/events.gateway.ts#L142) | Unsupported or implicit key |
| 51 | `NEST-DI-006` | [apps/api/src/events/events.gateway.ts:143](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/events/events.gateway.ts#L143) | Unsupported or implicit key |
| 52 | `NEST-DI-006` | [apps/api/src/feature-flags/feature-flags.service.ts:23](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/feature-flags/feature-flags.service.ts#L23) | Unsupported or implicit key |
| 53 | `NEST-DI-006` | [apps/api/src/games/game-item.service.ts:58](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/games/game-item.service.ts#L58) | Unsupported or implicit key |
| 54 | `NEST-DI-006` | [apps/api/src/games/game-library.service.ts:194](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/games/game-library.service.ts#L194) | Unsupported or implicit key |
| 55 | `NEST-DI-006` | [apps/api/src/games/game-session.service.ts:49](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/games/game-session.service.ts#L49) | Unsupported or implicit key |
| 56 | `NEST-DI-006` | [apps/api/src/games/playthrough.service.ts:20](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/games/playthrough.service.ts#L20) | Unsupported or implicit key |
| 57 | `NEST-DI-006` | [apps/api/src/games/providers/igdb.provider.ts:187](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/games/providers/igdb.provider.ts#L187) | Unsupported or implicit key |
| 58 | `NEST-DI-006` | [apps/api/src/gamification/achievements/achievement.service.ts:46](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/gamification/achievements/achievement.service.ts#L46) | Unsupported or implicit key |
| 59 | `NEST-DI-006` | [apps/api/src/gamification/onboarding/onboarding.service.ts:36](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/gamification/onboarding/onboarding.service.ts#L36) | Unsupported or implicit key |
| 60 | `NEST-DI-006` | [apps/api/src/gamification/xp-history.service.ts:50](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/gamification/xp-history.service.ts#L50) | Unsupported or implicit key |
| 61 | `NEST-DI-006` | [apps/api/src/gamification/xp.service.ts:44](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/gamification/xp.service.ts#L44) | Unsupported or implicit key |
| 62 | `NEST-DI-006` | [apps/api/src/health/health.controller.ts:14](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/health/health.controller.ts#L14) | Unsupported or implicit key |
| 63 | `NEST-DI-006` | [apps/api/src/health/health.controller.ts:15](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/health/health.controller.ts#L15) | Unsupported or implicit key |
| 64 | `NEST-DI-006` | [apps/api/src/import/import-job.service.ts:117](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/import/import-job.service.ts#L117) | Unsupported or implicit key |
| 65 | `NEST-DI-006` | [apps/api/src/import/sources/simkl/simkl.source.ts:45](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/import/sources/simkl/simkl.source.ts#L45) | Unsupported or implicit key |
| 66 | `NEST-DI-006` | [apps/api/src/import/sources/steam/steam.source.ts:65](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/import/sources/steam/steam.source.ts#L65) | Unsupported or implicit key |
| 67 | `NEST-DI-006` | [apps/api/src/instance-settings/instance-settings.service.ts:39](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/instance-settings/instance-settings.service.ts#L39) | Unsupported or implicit key |
| 68 | `NEST-DI-006` | [apps/api/src/jobs/job-run.service.ts:40](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/jobs/job-run.service.ts#L40) | Unsupported or implicit key |
| 69 | `NEST-DI-006` | [apps/api/src/links/link-resolver.service.ts:58](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/links/link-resolver.service.ts#L58) | Unsupported or implicit key |
| 70 | `NEST-DI-006` | [apps/api/src/lists/list-access.service.ts:18](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/lists/list-access.service.ts#L18) | Unsupported or implicit key |
| 71 | `NEST-DI-006` | [apps/api/src/lists/list.service.ts:60](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/lists/list.service.ts#L60) | Unsupported or implicit key |
| 72 | `NEST-DI-006` | [apps/api/src/media/media-episodes.service.ts:62](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/media/media-episodes.service.ts#L62) | Unsupported or implicit key |
| 73 | `NEST-DI-006` | [apps/api/src/media/media-item.service.ts:103](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/media/media-item.service.ts#L103) | Unsupported or implicit key |
| 74 | `NEST-DI-006` | [apps/api/src/media/media-library.service.ts:107](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/media/media-library.service.ts#L107) | Unsupported or implicit key |
| 75 | `NEST-DI-006` | [apps/api/src/media/media-progress.service.ts:53](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/media/media-progress.service.ts#L53) | Unsupported or implicit key |
| 76 | `NEST-DI-006` | [apps/api/src/media/media-watch-batch.service.ts:31](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/media/media-watch-batch.service.ts#L31) | Unsupported or implicit key |
| 77 | `NEST-DI-006` | [apps/api/src/media/omdb.service.ts:29](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/media/omdb.service.ts#L29) | Unsupported or implicit key |
| 78 | `NEST-DI-006` | [apps/api/src/media/providers/tmdb.provider.ts:135](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/media/providers/tmdb.provider.ts#L135) | Unsupported or implicit key |
| 79 | `NEST-DI-006` | [apps/api/src/metrics/metrics.guard.ts:22](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/metrics/metrics.guard.ts#L22) | Unsupported or implicit key |
| 80 | `NEST-DI-006` | [apps/api/src/music/music-item.service.ts:97](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/music-item.service.ts#L97) | Unsupported or implicit key |
| 81 | `NEST-DI-006` | [apps/api/src/music/music-library.service.ts:177](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/music-library.service.ts#L177) | Unsupported or implicit key |
| 82 | `NEST-DI-006` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:66](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L66) | Unsupported or implicit key |
| 83 | `NEST-DI-006` | [apps/api/src/music/relisten.service.ts:23](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/relisten.service.ts#L23) | Unsupported or implicit key |
| 84 | `NEST-DI-006` | [apps/api/src/native-app/adult-image-keys.service.ts:13](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/native-app/adult-image-keys.service.ts#L13) | Unresolved registration path declaration:apps/api/src/prisma/prisma.service.ts#PrismaService |
| 85 | `NEST-DI-006` | [apps/api/src/native-app/native-app-adult-images.interceptor.ts:22](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/native-app/native-app-adult-images.interceptor.ts#L22) | Unresolved registration path declaration:apps/api/src/native-app/adult-image-keys.service.ts#AdultImageKeysService |
| 86 | `NEST-DI-006` | [apps/api/src/newsletter/quackback-webhook.guard.ts:24](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/newsletter/quackback-webhook.guard.ts#L24) | Unsupported or implicit key |
| 87 | `NEST-DI-006` | [apps/api/src/notifications/release-scan.service.ts:75](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/notifications/release-scan.service.ts#L75) | Unsupported or implicit key |
| 88 | `NEST-DI-006` | [apps/api/src/public-api/v1/controllers/account.controller.ts:116](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/public-api/v1/controllers/account.controller.ts#L116) | Unsupported or implicit key |
| 89 | `NEST-DI-006` | [apps/api/src/public-api/v1/controllers/account.controller.ts:206](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/public-api/v1/controllers/account.controller.ts#L206) | Unsupported or implicit key |
| 90 | `NEST-DI-006` | [apps/api/src/public-api/v1/history-v1.service.ts:105](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/public-api/v1/history-v1.service.ts#L105) | Unsupported or implicit key |
| 91 | `NEST-DI-006` | [apps/api/src/public-api/v1/library-v1.service.ts:81](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/public-api/v1/library-v1.service.ts#L81) | Unsupported or implicit key |
| 92 | `NEST-DI-006` | [apps/api/src/public-api/v1/lists-v1.service.ts:24](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/public-api/v1/lists-v1.service.ts#L24) | Unsupported or implicit key |
| 93 | `NEST-DI-006` | [apps/api/src/quota/provider-http.service.ts:93](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/quota/provider-http.service.ts#L93) | Unsupported or implicit key |
| 94 | `NEST-DI-006` | [apps/api/src/reviews/review.service.ts:89](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/reviews/review.service.ts#L89) | Unsupported or implicit key |
| 95 | `NEST-DI-006` | [apps/api/src/social/invitation-follow.listener.ts:15](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/social/invitation-follow.listener.ts#L15) | Unsupported or implicit key |
| 96 | `NEST-DI-006` | [apps/api/src/social/profile.service.ts:53](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/social/profile.service.ts#L53) | Unsupported or implicit key |
| 97 | `NEST-DI-006` | [apps/api/src/stats/home-stats.controller.ts:28](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/stats/home-stats.controller.ts#L28) | Unsupported or implicit key |
| 98 | `NEST-DI-006` | [apps/api/src/users/account-data-overview.service.ts:50](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/users/account-data-overview.service.ts#L50) | Unsupported or implicit key |
| 99 | `NEST-DI-006` | [apps/api/src/users/domain-gate.service.ts:25](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/users/domain-gate.service.ts#L25) | Unsupported or implicit key |
| 100 | `NEST-DI-006` | [apps/api/src/users/users.service.ts:88](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/users/users.service.ts#L88) | Unsupported or implicit key |
| 101 | `NEST-DI-009` | [apps/api/src/auth/guards/jwt-auth.guard.ts:42](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/guards/jwt-auth.guard.ts#L42) | Unsupported or implicit key |
| 102 | `NEST-DI-009` | [apps/api/src/auth/guards/jwt-auth.guard.ts:43](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/guards/jwt-auth.guard.ts#L43) | Unsupported or implicit key |
| 103 | `NEST-DI-009` | [apps/api/src/auth/guards/jwt-auth.guard.ts:44](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/guards/jwt-auth.guard.ts#L44) | Unsupported or implicit key |
| 104 | `NEST-DI-009` | [apps/api/src/common/all-exceptions.filter.ts:58](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/common/all-exceptions.filter.ts#L58) | Unsupported or implicit key |
| 105 | `NEST-DI-009` | [apps/api/src/common/all-exceptions.filter.ts:59](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/common/all-exceptions.filter.ts#L59) | Unsupported or implicit key |
| 106 | `NEST-DI-009` | [apps/api/src/common/request-origin.guard.ts:26](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/common/request-origin.guard.ts#L26) | Unsupported or implicit key |
| 107 | `NEST-GLOBAL-001` | [apps/api/src/app.module.ts:130](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L130) | Unresolved shared registration |
| 108 | `NEST-GLOBAL-002` | [apps/api/src/app.module.ts:130](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L130) | Unresolved shared registration |
| 109 | `NEST-GLOBAL-003` | [apps/api/src/app.module.ts:130](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L130) | Unresolved shared registration |
| 110 | `NEST-JWT-001` | [apps/api/src/auth/auth.service.ts:1295](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/auth.service.ts#L1295) | Unresolved payload or options |
| 111 | `NEST-JWT-001` | [apps/api/src/auth/auth.service.ts:1305](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/auth.service.ts#L1305) | Unresolved payload or options |
| 112 | `NEST-JWT-006` | [apps/api/src/auth/auth.module.ts:27](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/auth.module.ts#L27) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 113 | `NEST-MOD-001` | [apps/api/src/app.module.ts:67](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L67) | Unresolved import marker |
| 114 | `NEST-MOD-001` | [apps/api/src/app.module.ts:72](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L72) | Unresolved import marker |
| 115 | `NEST-MOD-001` | [apps/api/src/app.module.ts:73](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L73) | Unresolved import marker |
| 116 | `NEST-MOD-001` | [apps/api/src/app.module.ts:76](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L76) | Unresolved import marker |
| 117 | `NEST-MOD-001` | [apps/api/src/app.module.ts:80](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L80) | Unresolved import marker |
| 118 | `NEST-MOD-001` | [apps/api/src/auth/auth.module.ts:27](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/auth.module.ts#L27) | Unresolved import marker |
| 119 | `NEST-MOD-001` | [apps/api/src/health/health.module.ts:7](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/health/health.module.ts#L7) | Unresolved import marker |
| 120 | `NEST-MOD-002` | [apps/api/src/app.module.ts:67](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L67) | Unresolved import marker |
| 121 | `NEST-MOD-002` | [apps/api/src/app.module.ts:72](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L72) | Unresolved import marker |
| 122 | `NEST-MOD-002` | [apps/api/src/app.module.ts:73](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L73) | Unresolved import marker |
| 123 | `NEST-MOD-002` | [apps/api/src/app.module.ts:76](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L76) | Unresolved import marker |
| 124 | `NEST-MOD-002` | [apps/api/src/app.module.ts:80](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L80) | Unresolved import marker |
| 125 | `NEST-MOD-002` | [apps/api/src/auth/auth.module.ts:27](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/auth.module.ts#L27) | Unresolved import marker |
| 126 | `NEST-MOD-002` | [apps/api/src/health/health.module.ts:7](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/health/health.module.ts#L7) | Unresolved import marker |
| 127 | `NEST-MOD-003` | [apps/api/src/app.module.ts:67](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L67) | Unresolved import marker |
| 128 | `NEST-MOD-003` | [apps/api/src/app.module.ts:72](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L72) | Unresolved import marker |
| 129 | `NEST-MOD-003` | [apps/api/src/app.module.ts:73](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L73) | Unresolved import marker |
| 130 | `NEST-MOD-003` | [apps/api/src/app.module.ts:76](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L76) | Unresolved import marker |
| 131 | `NEST-MOD-003` | [apps/api/src/app.module.ts:80](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L80) | Unresolved import marker |
| 132 | `NEST-MOD-003` | [apps/api/src/auth/auth.module.ts:27](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/auth.module.ts#L27) | Unresolved import marker |
| 133 | `NEST-MOD-003` | [apps/api/src/health/health.module.ts:7](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/health/health.module.ts#L7) | Unresolved import marker |
| 134 | `NEST-MOD-004` | [apps/api/src/app.module.ts:67](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L67) | Unresolved collection entry |
| 135 | `NEST-MOD-004` | [apps/api/src/app.module.ts:72](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L72) | Unresolved collection entry |
| 136 | `NEST-MOD-004` | [apps/api/src/app.module.ts:73](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L73) | Unresolved collection entry |
| 137 | `NEST-MOD-004` | [apps/api/src/app.module.ts:76](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L76) | Unresolved collection entry |
| 138 | `NEST-MOD-004` | [apps/api/src/app.module.ts:80](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L80) | Unresolved collection entry |
| 139 | `NEST-MOD-004` | [apps/api/src/auth/auth.module.ts:27](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/auth.module.ts#L27) | Unresolved collection entry |
| 140 | `NEST-MOD-004` | [apps/api/src/health/health.module.ts:7](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/health/health.module.ts#L7) | Unresolved collection entry |
| 141 | `NEST-MOD-005` | [apps/api/src/app.module.ts:67](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L67) | Unresolved collection entry |
| 142 | `NEST-MOD-005` | [apps/api/src/app.module.ts:72](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L72) | Unresolved collection entry |
| 143 | `NEST-MOD-005` | [apps/api/src/app.module.ts:73](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L73) | Unresolved collection entry |
| 144 | `NEST-MOD-005` | [apps/api/src/app.module.ts:76](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L76) | Unresolved collection entry |
| 145 | `NEST-MOD-005` | [apps/api/src/app.module.ts:80](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L80) | Unresolved collection entry |
| 146 | `NEST-MOD-005` | [apps/api/src/auth/auth.module.ts:27](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/auth.module.ts#L27) | Unresolved collection entry |
| 147 | `NEST-MOD-005` | [apps/api/src/health/health.module.ts:7](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/health/health.module.ts#L7) | Unresolved collection entry |
| 148 | `NEST-PIPE-002` | [apps/api/src/main.ts:147](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/main.ts#L147) | Unresolved callable member transform |
| 149 | `NEST-PIPE-003` | [apps/api/src/admin/admin-users.controller.ts:310](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/admin/admin-users.controller.ts#L310) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 150 | `NEST-PIPE-003` | [apps/api/src/starter/starter.controller.ts:40](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/starter/starter.controller.ts#L40) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 151 | `NEST-PIPE-003` | [apps/api/src/starter/starter.controller.ts:51](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/starter/starter.controller.ts#L51) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 152 | `NEST-PRV-001` | [apps/api/src/app.module.ts:130](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/app.module.ts#L130) | Unresolved registration strategy |
| 153 | `NEST-REFLECTOR-001` | [apps/api/src/auth/guards/jwt-auth.guard.ts:60](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/guards/jwt-auth.guard.ts#L60) | Unresolved argument of @nestjs/core#Reflector |
| 154 | `NEST-REFLECTOR-001` | [apps/api/src/auth/guards/jwt-auth.guard.ts:137](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/guards/jwt-auth.guard.ts#L137) | Unresolved argument of @nestjs/core#Reflector |
| 155 | `NEST-REFLECTOR-001` | [apps/api/src/users/domain-gate.guard.ts:36](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/users/domain-gate.guard.ts#L36) | Unresolved argument of @nestjs/core#Reflector |
| 156 | `NEST-REFLECTOR-002` | [apps/api/src/auth/recent-auth.guard.ts:41](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/auth/recent-auth.guard.ts#L41) | Unresolved argument of @nestjs/core#Reflector |
| 157 | `NEST-WS-006` | [apps/api/src/events/events.gateway.ts:244](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/events/events.gateway.ts#L244) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 158 | `NEST-WS-006` | [apps/api/src/events/events.gateway.ts:266](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/events/events.gateway.ts#L266) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 159 | `NEST-WS-006` | [apps/api/src/events/events.gateway.ts:280](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/events/events.gateway.ts#L280) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 160 | `NEST-WS-006` | [apps/api/src/events/events.gateway.ts:290](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/events/events.gateway.ts#L290) | Unresolved argument of @nestjs/websockets#SubscribeMessage |
| 161 | `NODEMAILER-002` | [apps/api/src/mail/mail.service.ts:366](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/mail/mail.service.ts#L366) | A condition decides whether nodemailer#default.createTransport runs |
| 162 | `NODEMAILER-003` | [apps/api/src/mail/mail.service.ts:143](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/mail/mail.service.ts#L143) | Cannot verify nodemailer#default.createTransport SES.ses |
| 163 | `NODEMAILER-003` | [apps/api/src/mail/mail.service.ts:366](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/mail/mail.service.ts#L366) | A condition decides whether nodemailer#default.createTransport runs |
| 164 | `NODEMAILER-004` | [apps/api/src/mail/mail.service.ts:143](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/mail/mail.service.ts#L143) | Cannot verify nodemailer#default.createTransport SES.sesClient |
| 165 | `NODEMAILER-004` | [apps/api/src/mail/mail.service.ts:366](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/mail/mail.service.ts#L366) | A condition decides whether nodemailer#default.createTransport runs |
| 166 | `NODEMAILER-007` | [apps/api/src/mail/mail.service.ts:143](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/mail/mail.service.ts#L143) | Cannot verify nodemailer#default.createTransport pool |
| 167 | `NODEMAILER-007` | [apps/api/src/mail/mail.service.ts:366](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/mail/mail.service.ts#L366) | A condition decides whether nodemailer#default.createTransport runs |
| 168 | `NODEMAILER-008` | [apps/api/src/mail/mail.service.ts:143](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/mail/mail.service.ts#L143) | Cannot verify nodemailer#default.createTransport sendmail, streamTransport, jsonTransport, SES |
| 169 | `NODEMAILER-008` | [apps/api/src/mail/mail.service.ts:366](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/mail/mail.service.ts#L366) | A condition decides whether nodemailer#default.createTransport runs |
| 170 | `NODEMAILER-009` | [apps/api/src/mail/mail.service.ts:143](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/mail/mail.service.ts#L143) | Cannot verify nodemailer#default.createTransport secure |
| 171 | `NODEMAILER-009` | [apps/api/src/mail/mail.service.ts:366](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/mail/mail.service.ts#L366) | A condition decides whether nodemailer#default.createTransport runs |
| 172 | `NODEMAILER-010` | [apps/api/src/mail/mail.service.ts:143](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/mail/mail.service.ts#L143) | Cannot verify nodemailer#default.createTransport tls |
| 173 | `NODEMAILER-010` | [apps/api/src/mail/mail.service.ts:366](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/mail/mail.service.ts#L366) | A condition decides whether nodemailer#default.createTransport runs |
| 174 | `PG-002` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:92](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L92) | Unresolved argument of pg#Pool |
| 175 | `PG-002` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:118](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L118) | Unresolved argument of pg#Pool |
| 176 | `PG-002` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:135](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L135) | Unresolved argument of pg#Pool |
| 177 | `PG-002` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:156](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L156) | Unresolved argument of pg#Pool |
| 178 | `PG-002` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:193](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L193) | Unresolved argument of pg#Pool |
| 179 | `PG-002` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:216](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L216) | Unresolved argument of pg#Pool |
| 180 | `PG-002` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:230](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L230) | Unresolved argument of pg#Pool |
| 181 | `PG-002` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:285](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L285) | Unresolved argument of pg#Pool |
| 182 | `PG-002` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:331](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L331) | Unresolved argument of pg#Pool |
| 183 | `PG-005` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:92](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L92) | Unresolved argument of pg#Pool |
| 184 | `PG-005` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:118](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L118) | Unresolved argument of pg#Pool |
| 185 | `PG-005` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:135](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L135) | Unresolved argument of pg#Pool |
| 186 | `PG-005` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:156](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L156) | Unresolved argument of pg#Pool |
| 187 | `PG-005` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:193](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L193) | Unresolved argument of pg#Pool |
| 188 | `PG-005` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:216](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L216) | Unresolved argument of pg#Pool |
| 189 | `PG-005` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:230](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L230) | Unresolved argument of pg#Pool |
| 190 | `PG-005` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:285](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L285) | Unresolved argument of pg#Pool |
| 191 | `PG-005` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:331](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L331) | Unresolved argument of pg#Pool |
| 192 | `PG-006` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:92](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L92) | Unresolved argument of pg#Pool |
| 193 | `PG-006` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:118](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L118) | Unresolved argument of pg#Pool |
| 194 | `PG-006` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:135](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L135) | Unresolved argument of pg#Pool |
| 195 | `PG-006` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:156](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L156) | Unresolved argument of pg#Pool |
| 196 | `PG-006` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:193](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L193) | Unresolved argument of pg#Pool |
| 197 | `PG-006` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:216](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L216) | Unresolved argument of pg#Pool |
| 198 | `PG-006` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:230](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L230) | Unresolved argument of pg#Pool |
| 199 | `PG-006` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:285](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L285) | Unresolved argument of pg#Pool |
| 200 | `PG-006` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:331](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L331) | Unresolved argument of pg#Pool |
| 201 | `PG-008` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:92](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L92) | Cannot verify pg#Pool text |
| 202 | `PG-008` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:118](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L118) | Cannot verify pg#Pool text |
| 203 | `PG-008` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:135](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L135) | Cannot verify pg#Pool text |
| 204 | `PG-008` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:156](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L156) | Cannot verify pg#Pool text |
| 205 | `PG-008` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:193](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L193) | Cannot verify pg#Pool text |
| 206 | `PG-008` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:216](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L216) | Cannot verify pg#Pool text |
| 207 | `PG-008` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:230](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L230) | Cannot verify pg#Pool text |
| 208 | `PG-008` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:285](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L285) | Cannot verify pg#Pool text |
| 209 | `PG-008` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:331](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L331) | Cannot verify pg#Pool text |
| 210 | `PG-010` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:92](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L92) | Unresolved argument of pg#Pool |
| 211 | `PG-010` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:118](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L118) | Unresolved argument of pg#Pool |
| 212 | `PG-010` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:135](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L135) | Unresolved argument of pg#Pool |
| 213 | `PG-010` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:156](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L156) | Unresolved argument of pg#Pool |
| 214 | `PG-010` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:193](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L193) | Unresolved argument of pg#Pool |
| 215 | `PG-010` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:216](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L216) | Unresolved argument of pg#Pool |
| 216 | `PG-010` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:230](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L230) | Unresolved argument of pg#Pool |
| 217 | `PG-010` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:285](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L285) | Unresolved argument of pg#Pool |
| 218 | `PG-010` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:331](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L331) | Unresolved argument of pg#Pool |
| 219 | `PG-019` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:92](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L92) | Unresolved argument of pg#Pool |
| 220 | `PG-019` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:118](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L118) | Unresolved argument of pg#Pool |
| 221 | `PG-019` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:135](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L135) | Unresolved argument of pg#Pool |
| 222 | `PG-019` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:156](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L156) | Unresolved argument of pg#Pool |
| 223 | `PG-019` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:193](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L193) | Unresolved argument of pg#Pool |
| 224 | `PG-019` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:216](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L216) | Unresolved argument of pg#Pool |
| 225 | `PG-019` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:230](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L230) | Unresolved argument of pg#Pool |
| 226 | `PG-019` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:285](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L285) | Unresolved argument of pg#Pool |
| 227 | `PG-019` | [apps/api/src/music/providers/local-musicbrainz.catalog.ts:331](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/music/providers/local-musicbrainz.catalog.ts#L331) | Unresolved argument of pg#Pool |
| 228 | `SENTRY-NODE-007` | [apps/api/src/instrument.ts:13](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/api/src/instrument.ts#L13) | A condition decides whether @sentry/node#init runs |
| 229 | `SVELTEKIT-013` | [apps/web/src/lib/profile/scan-profile.ts:34](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/web/src/lib/profile/scan-profile.ts#L34) | A condition decides whether $app/navigation#goto runs |
| 230 | `SVELTEKIT-014` | [apps/web/src/lib/profile/scan-profile.ts:34](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/web/src/lib/profile/scan-profile.ts#L34) | A condition decides whether $app/navigation#goto runs |
| 231 | `TLUE-027` | [apps/web/src/lib/library/LibraryBrowser.svelte.spec.ts:145](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/web/src/lib/library/LibraryBrowser.svelte.spec.ts#L145) | Cannot verify @testing-library/user-event#default.setup skipPointerEventsCheck |
| 232 | `TLUE-027` | [apps/web/src/routes/(auth)/login/page.svelte.spec.ts:77](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/web/src/routes/%28auth%29/login/page.svelte.spec.ts#L77) | Cannot verify @testing-library/user-event#default.setup skipPointerEventsCheck |
| 233 | `TLUE-028` | [apps/web/src/lib/library/LibraryBrowser.svelte.spec.ts:145](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/web/src/lib/library/LibraryBrowser.svelte.spec.ts#L145) | Unresolved argument of @testing-library/user-event#default.setup |
| 234 | `TLUE-028` | [apps/web/src/routes/(auth)/login/page.svelte.spec.ts:77](https://github.com/Logan2234/loomkeep/blob/e879160f6d80868fcbefe3c94f05f293c9ccd8f2/apps/web/src/routes/%28auth%29/login/page.svelte.spec.ts#L77) | Unresolved argument of @testing-library/user-event#default.setup |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.7.3 | 0 | 3,599 | 149 | 4 |
| `@testing-library/user-event` | 14.6.15 | 0 | 2,371 | 4 | 0 |
| `supertest` | 7.3.2 | 0 | 2,211 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 818 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 54 | 20 |
| `@nestjs/throttler` | 6.8.0 | 0 | 68 | 0 | 0 |
| `@nestjs/event-emitter` | 12.0.3 | 0 | 25 | 0 | 0 |
| `nodemailer` | 10.6.8 | 0 | 1 | 13 | 0 |
| `@nestjs/websockets` | 12.7.3 | 0 | 8 | 4 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 1 | 3 | 5 |
| `fastify` | 5.12.10 | 0 | 1 | 4 | 4 |
| `@sveltejs/kit` | 3.5.3 | 0 | 6 | 2 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 7 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 0 | 1 |
| `astro` | 7.5.2 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 2 | 0 | 0 |
| `@nestjs/testing` | 12.7.3 | 0 | 2 | 0 | 0 |
| `@sentry/node` | 11.27.0 | 0 | 1 | 1 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.7.3 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 0 | 0 |
| `socket.io` | 4.8.4 | 0 | 0 | 0 | 0 |
| `svelte` | 5.61.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **9,128** | **234** | **34** |

<details>
<summary>Results by rule (112 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 2 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 2 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 2 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 2 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 2 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 0 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 84 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 12 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 822 | 92 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 908 | 6 | 0 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 25 | 0 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 2 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 2 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 2 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 33 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 2 | 0 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 5 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 1 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 267 | 7 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 267 | 7 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 267 | 7 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 267 | 7 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 267 | 7 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 212 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 84 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 92 | 0 | 0 |
| [`NEST-OAS-002`](https://github.com/nestjs/swagger/blob/37db774e171896d77b61c85e3c8218648a5e835d/lib/document-builder.ts#L153-L171) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-004`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L153-L171) | 0 | 1 | 0 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/parse-enum.pipe.ts#L43-L51) | 0 | 1 | 3 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 5 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 3 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 1 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 34 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 34 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 5 | 0 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 5 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 1 | 4 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 2 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 2 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 2 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 2 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 2 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 2 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 9 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 9 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 9 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 9 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 0 | 9 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 9 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 0 | 0 | 1 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 9 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 9 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 1 | 0 | 0 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 0 | 1 | 0 |
| [`SENTRY-NODE-008`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/core/src/exports.ts#L190-L221) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 322 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 1,165 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 322 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 402 | 0 | 0 |
| [`SVELTEKIT-013`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2642-L2644) | 0 | 3 | 1 | 0 |
| [`SVELTEKIT-014`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2637-L2667) | 0 | 3 | 1 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 94 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 5 | 0 | 0 |
| [`TLUE-003`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 10 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 89 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 15 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 518 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 363 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 89 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 41 | 0 | 0 |
| [`TLUE-015`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 3 | 0 | 0 |
| [`TLUE-020`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L4-L6) | 0 | 2 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 10 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 89 | 0 | 0 |
| [`TLUE-024`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 3 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 266 | 2 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 266 | 2 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 89 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 406 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 10 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 3 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 97 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 330 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 51 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 265 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 75 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/platform-fastify`, `@nestjs/schedule`, `@nestjs/terminus`, `socket.io`, `svelte`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 91 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/starlight`, `@capacitor-mlkit/barcode-scanning`, `@capacitor/android`, `@capacitor/app`, `@capacitor/browser`, `@capacitor/cli`, `@capacitor/core`, `@capacitor/filesystem`, `@capacitor/haptics`, `@capacitor/push-notifications`, `@capacitor/share`, `@codemirror/commands`, `@codemirror/state`, `@codemirror/view`, `@eslint/js`, `@fastify/helmet`, `@fastify/static`, `@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/hanken-grotesk`, `@fontsource/space-mono`, `@inlang/paraglide-js`, `@lhci/cli`, `@microsoft/eslint-formatter-sarif`, `@nestjs/common`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@prisma/adapter-pg`, `@scalar/api-reference`, `@scalar/astro`, `@sentry/sveltekit`, `@simplewebauthn/browser`, `@simplewebauthn/server`, `@stylistic/eslint-plugin`, `@sveltejs/adapter-node`, `@sveltejs/vite-plugin-svelte`, `@swc/core`, `@tailwindcss/vite`, `@tanstack/svelte-query`, `@testing-library/svelte`, `@types/node`, `@types/nodemailer`, `@types/pg`, `@types/qrcode`, `@types/supertest`, `@types/web-push`, `@typescript/native`, `@vitest/coverage-v8`, `axe-core`, `bcryptjs`, `class-transformer`, `class-validator`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-svelte`, `globals`, `happy-dom`, `husky`, `knip`, `lint-staged`, `msw`, `nestjs-pino`, `openapi-typescript`, `otpauth`, `pino-http`, `pino-pretty`, `prettier`, `prettier-plugin-organize-imports`, `prettier-plugin-svelte`, `prettier-plugin-tailwindcss`, `prisma`, `prom-client`, `qr-scanner`, `qrcode`, `reflect-metadata`, `sharp`, `socket.io-client`, `starlight-links-validator`, `starlight-llms-txt`, `starlight-sidebar-topics`, `svelte-check`, `svelte-dnd-action`, `ts-node`, `typescript`, `typescript-eslint`, `unleash-client`, `unleash-proxy-client`, `unplugin-swc`, `web-push`, `workbox-precaching`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Logan2234/loomkeep.git
cd loomkeep
git checkout e879160f6d80868fcbefe3c94f05f293c9ccd8f2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

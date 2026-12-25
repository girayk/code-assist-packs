# HydroshieldMKII/Guardian

The scan reported no problems. 243 of the 6,353 checks stayed open.

| | |
|---|---|
| Project | [HydroshieldMKII/Guardian](https://github.com/HydroshieldMKII/Guardian) |
| Commit | [`ab9e824`](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 734 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6,353 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4,236 | The code follows the rule |
| Open | 243 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,874 | The rule does not concern this place or the installed version |
| **Total** | **6,353** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [HydroshieldMKII__Guardian.csv.gz](HydroshieldMKII__Guardian.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 166 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 45 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 22 | Another function builds it. |
| A configuration value cannot be read | 8 | For example, a function builds the configuration. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **243** | |

<details>
<summary>All 243 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-002` | [backend/src/main.ts:58](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/main.ts#L58) | Unresolved lookup lifetime |
| 2 | `NEST-DI-002` | [backend/src/main.ts:59](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/main.ts#L59) | Unresolved lookup lifetime |
| 3 | `NEST-DI-002` | [backend/src/main.ts:60](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/main.ts#L60) | Unresolved lookup lifetime |
| 4 | `NEST-DI-003` | [backend/src/main.ts:58](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/main.ts#L58) | Unresolved lookup lifetime |
| 5 | `NEST-DI-003` | [backend/src/main.ts:59](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/main.ts#L59) | Unresolved lookup lifetime |
| 6 | `NEST-DI-003` | [backend/src/main.ts:60](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/main.ts#L60) | Unresolved lookup lifetime |
| 7 | `NEST-DI-006` | [backend/src/modules/auth/auth-session.service.ts:30](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth-session.service.ts#L30) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [backend/src/modules/auth/auth.service.ts:36](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth.service.ts#L36) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [backend/src/modules/auth/guards/auth.guard.ts:21](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/guards/auth.guard.ts#L21) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [backend/src/modules/auth/password-reset.service.ts:28](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/password-reset.service.ts#L28) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [backend/src/modules/auth/password-reset.service.ts:30](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/password-reset.service.ts#L30) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [backend/src/modules/auth/plex-account.service.ts:13](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/plex-account.service.ts#L13) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [backend/src/modules/auth/plex-account.service.ts:15](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/plex-account.service.ts#L15) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [backend/src/modules/config/services/config.service.ts:53](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/config/services/config.service.ts#L53) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [backend/src/modules/config/services/config.service.ts:55](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/config/services/config.service.ts#L55) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [backend/src/modules/config/services/database-import.service.ts:43](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/config/services/database-import.service.ts#L43) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [backend/src/modules/config/services/database.service.ts:63](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/config/services/database.service.ts#L63) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [backend/src/modules/devices/services/device-maintenance.service.ts:20](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/device-maintenance.service.ts#L20) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [backend/src/modules/devices/services/device-maintenance.service.ts:22](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/device-maintenance.service.ts#L22) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [backend/src/modules/devices/services/device-tracking.service.ts:27](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/device-tracking.service.ts#L27) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [backend/src/modules/devices/services/device-tracking.service.ts:29](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/device-tracking.service.ts#L29) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [backend/src/modules/devices/services/devices.service.ts:21](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/devices.service.ts#L21) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [backend/src/modules/devices/services/temporary-access.service.ts:30](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/temporary-access.service.ts#L30) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [backend/src/modules/notifications/services/notification-dispatch.service.ts:40](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/notifications/services/notification-dispatch.service.ts#L40) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [backend/src/modules/notifications/services/notification-orchestrator.service.ts:51](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/notifications/services/notification-orchestrator.service.ts#L51) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [backend/src/modules/notifications/services/notifications.service.ts:52](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/notifications/services/notifications.service.ts#L52) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [backend/src/modules/notifications/services/notifications.service.ts:54](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/notifications/services/notifications.service.ts#L54) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [backend/src/modules/plex/services/concurrent-limit.service.ts:28](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/plex/services/concurrent-limit.service.ts#L28) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [backend/src/modules/plex/services/session-policy.service.ts:32](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/plex/services/session-policy.service.ts#L32) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [backend/src/modules/plex/services/session-policy.service.ts:34](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/plex/services/session-policy.service.ts#L34) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [backend/src/modules/sessions/services/active-session.service.ts:27](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/sessions/services/active-session.service.ts#L27) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [backend/src/modules/sessions/services/active-session.service.ts:29](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/sessions/services/active-session.service.ts#L29) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [backend/src/modules/sessions/services/active-session.service.ts:31](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/sessions/services/active-session.service.ts#L31) | Unsupported or implicit key |
| 34 | `NEST-DI-006` | [backend/src/modules/sessions/services/session-history.service.ts:36](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/sessions/services/session-history.service.ts#L36) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [backend/src/modules/user-portal/services/user-portal.service.ts:34](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/user-portal/services/user-portal.service.ts#L34) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [backend/src/modules/user-portal/services/user-portal.service.ts:36](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/user-portal/services/user-portal.service.ts#L36) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [backend/src/modules/user-portal/services/user-portal.service.ts:38](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/user-portal/services/user-portal.service.ts#L38) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [backend/src/modules/user-portal/services/user-portal.service.ts:40](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/user-portal/services/user-portal.service.ts#L40) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [backend/src/modules/users/services/concurrent-stream.service.ts:22](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/services/concurrent-stream.service.ts#L22) | Unsupported or implicit key |
| 40 | `NEST-DI-006` | [backend/src/modules/users/services/concurrent-stream.service.ts:24](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/services/concurrent-stream.service.ts#L24) | Unsupported or implicit key |
| 41 | `NEST-DI-006` | [backend/src/modules/users/services/plex-user-sync.service.ts:24](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/services/plex-user-sync.service.ts#L24) | Unsupported or implicit key |
| 42 | `NEST-DI-006` | [backend/src/modules/users/services/time-policy.service.ts:40](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/services/time-policy.service.ts#L40) | Unsupported or implicit key |
| 43 | `NEST-DI-006` | [backend/src/modules/users/services/time-rule.service.ts:51](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/services/time-rule.service.ts#L51) | Unsupported or implicit key |
| 44 | `NEST-DI-006` | [backend/src/modules/users/services/time-rule.service.ts:53](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/services/time-rule.service.ts#L53) | Unsupported or implicit key |
| 45 | `NEST-DI-006` | [backend/src/modules/users/services/users.service.ts:33](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/services/users.service.ts#L33) | Unsupported or implicit key |
| 46 | `NEST-DI-006` | [backend/src/modules/users/services/users.service.ts:35](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/services/users.service.ts#L35) | Unsupported or implicit key |
| 47 | `NEST-DI-006` | [backend/src/services/scheduler.service.ts:34](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/services/scheduler.service.ts#L34) | Unsupported or implicit key |
| 48 | `NEST-DI-009` | [backend/src/modules/auth/guards/auth.guard.ts:21](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/guards/auth.guard.ts#L21) | Unsupported or implicit key |
| 49 | `NEST-INT-001` | [backend/src/modules/config/database.controller.ts:67](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/config/database.controller.ts#L67) | Unresolved callable member intercept |
| 50 | `NEST-MOD-001` | [backend/src/app.module.ts:24](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/app.module.ts#L24) | Unresolved import marker |
| 51 | `NEST-MOD-001` | [backend/src/app.module.ts:25](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/app.module.ts#L25) | Unresolved import marker |
| 52 | `NEST-MOD-001` | [backend/src/modules/auth/auth.module.ts:25](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth.module.ts#L25) | Unresolved import marker |
| 53 | `NEST-MOD-001` | [backend/src/modules/config/config.module.ts:20](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/config/config.module.ts#L20) | Unresolved import marker |
| 54 | `NEST-MOD-001` | [backend/src/modules/devices/devices.module.ts:15](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/devices.module.ts#L15) | Unresolved import marker |
| 55 | `NEST-MOD-001` | [backend/src/modules/devices/services/device-tracking.module.ts:16](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/device-tracking.module.ts#L16) | Unresolved import marker |
| 56 | `NEST-MOD-001` | [backend/src/modules/notifications/notifications.module.ts:15](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/notifications/notifications.module.ts#L15) | Unresolved import marker |
| 57 | `NEST-MOD-001` | [backend/src/modules/plex/plex.module.ts:22](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/plex/plex.module.ts#L22) | Unresolved import marker |
| 58 | `NEST-MOD-001` | [backend/src/modules/sessions/sessions.module.ts:15](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/sessions/sessions.module.ts#L15) | Unresolved import marker |
| 59 | `NEST-MOD-001` | [backend/src/modules/user-portal/user-portal.module.ts:14](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/user-portal/user-portal.module.ts#L14) | Unresolved import marker |
| 60 | `NEST-MOD-001` | [backend/src/modules/users/users.module.ts:19](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/users.module.ts#L19) | Unresolved import marker |
| 61 | `NEST-MOD-002` | [backend/src/app.module.ts:24](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/app.module.ts#L24) | Unresolved import marker |
| 62 | `NEST-MOD-002` | [backend/src/app.module.ts:25](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/app.module.ts#L25) | Unresolved import marker |
| 63 | `NEST-MOD-002` | [backend/src/modules/auth/auth.module.ts:25](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth.module.ts#L25) | Unresolved import marker |
| 64 | `NEST-MOD-002` | [backend/src/modules/config/config.module.ts:20](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/config/config.module.ts#L20) | Unresolved import marker |
| 65 | `NEST-MOD-002` | [backend/src/modules/devices/devices.module.ts:15](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/devices.module.ts#L15) | Unresolved import marker |
| 66 | `NEST-MOD-002` | [backend/src/modules/devices/services/device-tracking.module.ts:16](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/device-tracking.module.ts#L16) | Unresolved import marker |
| 67 | `NEST-MOD-002` | [backend/src/modules/notifications/notifications.module.ts:15](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/notifications/notifications.module.ts#L15) | Unresolved import marker |
| 68 | `NEST-MOD-002` | [backend/src/modules/plex/plex.module.ts:22](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/plex/plex.module.ts#L22) | Unresolved import marker |
| 69 | `NEST-MOD-002` | [backend/src/modules/sessions/sessions.module.ts:15](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/sessions/sessions.module.ts#L15) | Unresolved import marker |
| 70 | `NEST-MOD-002` | [backend/src/modules/user-portal/user-portal.module.ts:14](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/user-portal/user-portal.module.ts#L14) | Unresolved import marker |
| 71 | `NEST-MOD-002` | [backend/src/modules/users/users.module.ts:19](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/users.module.ts#L19) | Unresolved import marker |
| 72 | `NEST-MOD-003` | [backend/src/app.module.ts:24](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/app.module.ts#L24) | Unresolved import marker |
| 73 | `NEST-MOD-003` | [backend/src/app.module.ts:25](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/app.module.ts#L25) | Unresolved import marker |
| 74 | `NEST-MOD-003` | [backend/src/modules/auth/auth.module.ts:25](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth.module.ts#L25) | Unresolved import marker |
| 75 | `NEST-MOD-003` | [backend/src/modules/config/config.module.ts:20](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/config/config.module.ts#L20) | Unresolved import marker |
| 76 | `NEST-MOD-003` | [backend/src/modules/devices/devices.module.ts:15](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/devices.module.ts#L15) | Unresolved import marker |
| 77 | `NEST-MOD-003` | [backend/src/modules/devices/services/device-tracking.module.ts:16](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/device-tracking.module.ts#L16) | Unresolved import marker |
| 78 | `NEST-MOD-003` | [backend/src/modules/notifications/notifications.module.ts:15](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/notifications/notifications.module.ts#L15) | Unresolved import marker |
| 79 | `NEST-MOD-003` | [backend/src/modules/plex/plex.module.ts:22](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/plex/plex.module.ts#L22) | Unresolved import marker |
| 80 | `NEST-MOD-003` | [backend/src/modules/sessions/sessions.module.ts:15](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/sessions/sessions.module.ts#L15) | Unresolved import marker |
| 81 | `NEST-MOD-003` | [backend/src/modules/user-portal/user-portal.module.ts:14](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/user-portal/user-portal.module.ts#L14) | Unresolved import marker |
| 82 | `NEST-MOD-003` | [backend/src/modules/users/users.module.ts:19](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/users.module.ts#L19) | Unresolved import marker |
| 83 | `NEST-MOD-004` | [backend/src/app.module.ts:24](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/app.module.ts#L24) | Unresolved collection entry |
| 84 | `NEST-MOD-004` | [backend/src/app.module.ts:25](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/app.module.ts#L25) | Unresolved collection entry |
| 85 | `NEST-MOD-004` | [backend/src/modules/auth/auth.module.ts:25](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth.module.ts#L25) | Unresolved collection entry |
| 86 | `NEST-MOD-004` | [backend/src/modules/config/config.module.ts:20](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/config/config.module.ts#L20) | Unresolved collection entry |
| 87 | `NEST-MOD-004` | [backend/src/modules/devices/devices.module.ts:15](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/devices.module.ts#L15) | Unresolved collection entry |
| 88 | `NEST-MOD-004` | [backend/src/modules/devices/services/device-tracking.module.ts:16](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/device-tracking.module.ts#L16) | Unresolved collection entry |
| 89 | `NEST-MOD-004` | [backend/src/modules/notifications/notifications.module.ts:15](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/notifications/notifications.module.ts#L15) | Unresolved collection entry |
| 90 | `NEST-MOD-004` | [backend/src/modules/plex/plex.module.ts:22](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/plex/plex.module.ts#L22) | Unresolved collection entry |
| 91 | `NEST-MOD-004` | [backend/src/modules/sessions/sessions.module.ts:15](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/sessions/sessions.module.ts#L15) | Unresolved collection entry |
| 92 | `NEST-MOD-004` | [backend/src/modules/user-portal/user-portal.module.ts:14](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/user-portal/user-portal.module.ts#L14) | Unresolved collection entry |
| 93 | `NEST-MOD-004` | [backend/src/modules/users/users.module.ts:19](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/users.module.ts#L19) | Unresolved collection entry |
| 94 | `NEST-MOD-005` | [backend/src/app.module.ts:24](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/app.module.ts#L24) | Unresolved collection entry |
| 95 | `NEST-MOD-005` | [backend/src/app.module.ts:25](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/app.module.ts#L25) | Unresolved collection entry |
| 96 | `NEST-MOD-005` | [backend/src/modules/auth/auth.module.ts:25](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth.module.ts#L25) | Unresolved collection entry |
| 97 | `NEST-MOD-005` | [backend/src/modules/config/config.module.ts:20](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/config/config.module.ts#L20) | Unresolved collection entry |
| 98 | `NEST-MOD-005` | [backend/src/modules/devices/devices.module.ts:15](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/devices.module.ts#L15) | Unresolved collection entry |
| 99 | `NEST-MOD-005` | [backend/src/modules/devices/services/device-tracking.module.ts:16](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/device-tracking.module.ts#L16) | Unresolved collection entry |
| 100 | `NEST-MOD-005` | [backend/src/modules/notifications/notifications.module.ts:15](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/notifications/notifications.module.ts#L15) | Unresolved collection entry |
| 101 | `NEST-MOD-005` | [backend/src/modules/plex/plex.module.ts:22](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/plex/plex.module.ts#L22) | Unresolved collection entry |
| 102 | `NEST-MOD-005` | [backend/src/modules/sessions/sessions.module.ts:15](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/sessions/sessions.module.ts#L15) | Unresolved collection entry |
| 103 | `NEST-MOD-005` | [backend/src/modules/user-portal/user-portal.module.ts:14](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/user-portal/user-portal.module.ts#L14) | Unresolved collection entry |
| 104 | `NEST-MOD-005` | [backend/src/modules/users/users.module.ts:19](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/users.module.ts#L19) | Unresolved collection entry |
| 105 | `NEST-PIPE-002` | [backend/src/main.ts:49](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/main.ts#L49) | Unresolved callable member transform |
| 106 | `NEST-REFLECTOR-002` | [backend/src/modules/auth/guards/auth.guard.ts:34](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/guards/auth.guard.ts#L34) | Unresolved argument of @nestjs/core#Reflector |
| 107 | `NEST-REFLECTOR-002` | [backend/src/modules/auth/guards/auth.guard.ts:35](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/guards/auth.guard.ts#L35) | Unresolved argument of @nestjs/core#Reflector |
| 108 | `NEST-REFLECTOR-002` | [backend/src/modules/auth/guards/auth.guard.ts:68](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/guards/auth.guard.ts#L68) | Unresolved argument of @nestjs/core#Reflector |
| 109 | `NEST-REFLECTOR-002` | [backend/src/modules/auth/guards/auth.guard.ts:69](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/guards/auth.guard.ts#L69) | Unresolved argument of @nestjs/core#Reflector |
| 110 | `NEST-RESP-001` | [backend/src/modules/auth/auth.controller.ts:84](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth.controller.ts#L84) | Unresolved application route settings |
| 111 | `NEST-RESP-001` | [backend/src/modules/auth/auth.controller.ts:97](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth.controller.ts#L97) | Unresolved application route settings |
| 112 | `NEST-RESP-002` | [backend/src/modules/auth/auth.controller.ts:84](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth.controller.ts#L84) | Unresolved application route settings |
| 113 | `NEST-RESP-002` | [backend/src/modules/auth/auth.controller.ts:97](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth.controller.ts#L97) | Unresolved application route settings |
| 114 | `NEST-ROUTE-001` | [backend/src/modules/auth/auth.controller.ts:84](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth.controller.ts#L84) | Unresolved application route settings |
| 115 | `NEST-ROUTE-001` | [backend/src/modules/auth/auth.controller.ts:97](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth.controller.ts#L97) | Unresolved application route settings |
| 116 | `NEST-ROUTE-002` | [backend/src/modules/auth/auth.controller.ts:84](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth.controller.ts#L84) | Unresolved application route settings |
| 117 | `NEST-ROUTE-002` | [backend/src/modules/auth/auth.controller.ts:97](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth.controller.ts#L97) | Unresolved application route settings |
| 118 | `NEST-SCHED-001` | [backend/src/main.ts:31](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/main.ts#L31) | Unresolved named registration |
| 119 | `NEST-SCHED-001` | [backend/src/main.ts:31](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/main.ts#L31) | Unresolved named registration |
| 120 | `NEST-SCHED-001` | [backend/src/main.ts:31](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/main.ts#L31) | Unresolved named registration |
| 121 | `NEST-SCHED-001` | [backend/src/main.ts:31](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/main.ts#L31) | Unresolved named registration |
| 122 | `NEST-TEST-001` | [backend/src/modules/health/health.controller.spec.ts:12](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/health/health.controller.spec.ts#L12) | Unresolved lookup lifetime |
| 123 | `NEST-TEST-001` | [backend/src/modules/health/health.controller.spec.ts:12](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/health/health.controller.spec.ts#L12) | Unresolved lookup lifetime |
| 124 | `NEXT-IMAGE-001` | [frontend/components/navbar/NavbarLogo.tsx:18](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/components/navbar/NavbarLogo.tsx#L18) | Cannot verify next/image#default width, height |
| 125 | `NEXT-LINK-001` | [frontend/components/navbar/DesktopNavLinks.tsx:36](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/components/navbar/DesktopNavLinks.tsx#L36) | Cannot verify next/link#default href, as |
| 126 | `NEXT-LINK-001` | [frontend/components/navbar/MobileTabBar.tsx:24](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/components/navbar/MobileTabBar.tsx#L24) | Cannot verify next/link#default href, as |
| 127 | `NODEMAILER-009` | [backend/src/modules/config/services/smtp-config.ts:95](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/config/services/smtp-config.ts#L95) | Cannot verify nodemailer#createTransport secure |
| 128 | `TLR-005` | [frontend/test-utils/query.tsx:20](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/test-utils/query.tsx#L20) | Cannot verify @testing-library/react#render onUncaughtError |
| 129 | `TLR-007` | [frontend/test-utils/query.tsx:20](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/test-utils/query.tsx#L20) | Cannot verify @testing-library/react#render legacyRoot |
| 130 | `TLR-014` | [frontend/test-utils/query.tsx:20](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/test-utils/query.tsx#L20) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 131 | `TQ-QUERY-002` | [frontend/components/app-providers.tsx:36](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/components/app-providers.tsx#L36) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 132 | `TQ-QUERY-002` | [frontend/test-utils/query.tsx:9](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/test-utils/query.tsx#L9) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 133 | `TQ-QUERY-006` | [frontend/hooks/device-management/useSessionHistory.ts:49](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/device-management/useSessionHistory.ts#L49) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 134 | `TQ-QUERY-006` | [frontend/hooks/device-management/useTimeRules.ts:26](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/device-management/useTimeRules.ts#L26) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 135 | `TQ-QUERY-006` | [frontend/hooks/device-management/useTimeRules.ts:39](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/device-management/useTimeRules.ts#L39) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 136 | `TQ-QUERY-006` | [frontend/hooks/device-management/useUserVisibility.ts:33](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/device-management/useUserVisibility.ts#L33) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 137 | `TQ-QUERY-006` | [frontend/hooks/useDashboardQuery.ts:26](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/useDashboardQuery.ts#L26) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 138 | `TQ-QUERY-006` | [frontend/hooks/useNotifications.ts:49](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/useNotifications.ts#L49) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 139 | `TQ-QUERY-006` | [frontend/hooks/usePortal.ts:15](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/usePortal.ts#L15) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 140 | `TQ-QUERY-006` | [frontend/hooks/usePortal.ts:20](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/usePortal.ts#L20) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 141 | `TQ-QUERY-006` | [frontend/hooks/usePortal.ts:26](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/usePortal.ts#L26) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 142 | `TQ-QUERY-006` | [frontend/hooks/useSettings.ts:34](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/useSettings.ts#L34) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 143 | `TQ-QUERY-006` | [frontend/hooks/useUpdateCheck.ts:20](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/useUpdateCheck.ts#L20) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 144 | `TQ-QUERY-006` | [frontend/hooks/useVersionInfo.ts:18](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/useVersionInfo.ts#L18) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 145 | `TQ-QUERY-012` | [frontend/hooks/device-management/useSessionHistory.ts:49](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/device-management/useSessionHistory.ts#L49) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 146 | `TQ-QUERY-012` | [frontend/hooks/device-management/useTimeRules.ts:26](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/device-management/useTimeRules.ts#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 147 | `TQ-QUERY-012` | [frontend/hooks/device-management/useTimeRules.ts:39](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/device-management/useTimeRules.ts#L39) | Cannot verify @tanstack/react-query#useQuery enabled |
| 148 | `TQ-QUERY-012` | [frontend/hooks/device-management/useUserVisibility.ts:33](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/device-management/useUserVisibility.ts#L33) | Cannot verify @tanstack/react-query#useQuery enabled |
| 149 | `TQ-QUERY-012` | [frontend/hooks/useDashboardQuery.ts:26](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/useDashboardQuery.ts#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 150 | `TQ-QUERY-012` | [frontend/hooks/useNotifications.ts:49](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/useNotifications.ts#L49) | Cannot verify @tanstack/react-query#useQuery enabled |
| 151 | `TQ-QUERY-012` | [frontend/hooks/usePortal.ts:15](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/usePortal.ts#L15) | Cannot verify @tanstack/react-query#useQuery enabled |
| 152 | `TQ-QUERY-012` | [frontend/hooks/usePortal.ts:20](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/usePortal.ts#L20) | Cannot verify @tanstack/react-query#useQuery enabled |
| 153 | `TQ-QUERY-012` | [frontend/hooks/usePortal.ts:26](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/usePortal.ts#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 154 | `TQ-QUERY-012` | [frontend/hooks/useSettings.ts:34](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/useSettings.ts#L34) | Cannot verify @tanstack/react-query#useQuery enabled |
| 155 | `TQ-QUERY-012` | [frontend/hooks/useUpdateCheck.ts:20](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/useUpdateCheck.ts#L20) | Cannot verify @tanstack/react-query#useQuery enabled |
| 156 | `TQ-QUERY-012` | [frontend/hooks/useVersionInfo.ts:18](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/frontend/hooks/useVersionInfo.ts#L18) | Cannot verify @tanstack/react-query#useQuery enabled |
| 157 | `TYPEORM-007` | [backend/src/modules/auth/auth-session.service.ts:76](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth-session.service.ts#L76) | Cannot verify typeorm#Repository where |
| 158 | `TYPEORM-007` | [backend/src/modules/auth/auth.service.ts:91](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth.service.ts#L91) | Cannot verify typeorm#Repository where |
| 159 | `TYPEORM-007` | [backend/src/modules/auth/auth.service.ts:111](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth.service.ts#L111) | Cannot verify typeorm#Repository where |
| 160 | `TYPEORM-007` | [backend/src/modules/auth/auth.service.ts:120](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth.service.ts#L120) | Cannot verify typeorm#Repository where |
| 161 | `TYPEORM-007` | [backend/src/modules/auth/auth.service.ts:192](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth.service.ts#L192) | Cannot verify typeorm#Repository where |
| 162 | `TYPEORM-007` | [backend/src/modules/auth/auth.service.ts:198](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth.service.ts#L198) | Cannot verify typeorm#Repository where |
| 163 | `TYPEORM-007` | [backend/src/modules/auth/auth.service.ts:210](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth.service.ts#L210) | Cannot verify typeorm#Repository where |
| 164 | `TYPEORM-007` | [backend/src/modules/auth/password-reset.service.ts:125](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/password-reset.service.ts#L125) | Cannot verify typeorm#Repository where |
| 165 | `TYPEORM-007` | [backend/src/modules/auth/password-reset.service.ts:146](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/password-reset.service.ts#L146) | Cannot verify typeorm#Repository where |
| 166 | `TYPEORM-007` | [backend/src/modules/auth/plex-account.service.ts:20](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/plex-account.service.ts#L20) | Cannot verify typeorm#Repository where |
| 167 | `TYPEORM-007` | [backend/src/modules/auth/plex-account.service.ts:27](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/plex-account.service.ts#L27) | Cannot verify typeorm#Repository where |
| 168 | `TYPEORM-007` | [backend/src/modules/auth/plex-account.service.ts:36](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/plex-account.service.ts#L36) | Cannot verify typeorm#Repository where |
| 169 | `TYPEORM-007` | [backend/src/modules/auth/plex-account.service.ts:59](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/plex-account.service.ts#L59) | Cannot verify typeorm#Repository where |
| 170 | `TYPEORM-007` | [backend/src/modules/config/services/config.service.ts:90](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/config/services/config.service.ts#L90) | Cannot verify typeorm#Repository where |
| 171 | `TYPEORM-007` | [backend/src/modules/config/services/config.service.ts:175](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/config/services/config.service.ts#L175) | Cannot verify typeorm#Repository where |
| 172 | `TYPEORM-007` | [backend/src/modules/config/services/config.service.ts:187](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/config/services/config.service.ts#L187) | Cannot verify typeorm#Repository where |
| 173 | `TYPEORM-007` | [backend/src/modules/config/services/config.service.ts:333](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/config/services/config.service.ts#L333) | Cannot verify typeorm#Repository where |
| 174 | `TYPEORM-007` | [backend/src/modules/devices/services/device-tracking.service.ts:100](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/device-tracking.service.ts#L100) | Cannot verify typeorm#Repository where |
| 175 | `TYPEORM-007` | [backend/src/modules/devices/services/devices.service.ts:67](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/devices.service.ts#L67) | Cannot verify typeorm#Repository where |
| 176 | `TYPEORM-007` | [backend/src/modules/devices/services/devices.service.ts:75](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/devices.service.ts#L75) | Cannot verify typeorm#Repository where |
| 177 | `TYPEORM-007` | [backend/src/modules/notifications/services/notification-dispatch.service.ts:239](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/notifications/services/notification-dispatch.service.ts#L239) | Cannot verify typeorm#Repository where |
| 178 | `TYPEORM-007` | [backend/src/modules/notifications/services/notification-orchestrator.service.ts:132](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/notifications/services/notification-orchestrator.service.ts#L132) | Cannot verify typeorm#Repository where |
| 179 | `TYPEORM-007` | [backend/src/modules/notifications/services/notification-orchestrator.service.ts:142](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/notifications/services/notification-orchestrator.service.ts#L142) | Cannot verify typeorm#Repository where |
| 180 | `TYPEORM-007` | [backend/src/modules/notifications/services/notification-orchestrator.service.ts:171](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/notifications/services/notification-orchestrator.service.ts#L171) | Cannot verify typeorm#Repository where |
| 181 | `TYPEORM-007` | [backend/src/modules/notifications/services/notification-orchestrator.service.ts:197](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/notifications/services/notification-orchestrator.service.ts#L197) | Cannot verify typeorm#Repository where |
| 182 | `TYPEORM-007` | [backend/src/modules/notifications/services/notifications.service.ts:113](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/notifications/services/notifications.service.ts#L113) | Cannot verify typeorm#Repository where |
| 183 | `TYPEORM-007` | [backend/src/modules/notifications/services/notifications.service.ts:168](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/notifications/services/notifications.service.ts#L168) | Cannot verify typeorm#Repository where |
| 184 | `TYPEORM-007` | [backend/src/modules/plex/services/concurrent-limit.service.ts:114](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/plex/services/concurrent-limit.service.ts#L114) | Cannot verify typeorm#Repository where |
| 185 | `TYPEORM-007` | [backend/src/modules/plex/services/session-policy.service.ts:61](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/plex/services/session-policy.service.ts#L61) | Cannot verify typeorm#Repository where |
| 186 | `TYPEORM-007` | [backend/src/modules/plex/services/session-policy.service.ts:187](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/plex/services/session-policy.service.ts#L187) | Cannot verify typeorm#Repository where |
| 187 | `TYPEORM-007` | [backend/src/modules/sessions/services/active-session.service.ts:137](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/sessions/services/active-session.service.ts#L137) | Cannot verify typeorm#Repository where |
| 188 | `TYPEORM-007` | [backend/src/modules/sessions/services/active-session.service.ts:168](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/sessions/services/active-session.service.ts#L168) | Cannot verify typeorm#Repository where |
| 189 | `TYPEORM-007` | [backend/src/modules/sessions/services/active-session.service.ts:181](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/sessions/services/active-session.service.ts#L181) | Cannot verify typeorm#Repository where |
| 190 | `TYPEORM-007` | [backend/src/modules/sessions/services/session-history.service.ts:98](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/sessions/services/session-history.service.ts#L98) | Cannot verify typeorm#Repository where |
| 191 | `TYPEORM-007` | [backend/src/modules/user-portal/services/user-portal.service.ts:129](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/user-portal/services/user-portal.service.ts#L129) | Cannot verify typeorm#Repository where |
| 192 | `TYPEORM-007` | [backend/src/modules/user-portal/services/user-portal.service.ts:173](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/user-portal/services/user-portal.service.ts#L173) | Cannot verify typeorm#Repository where |
| 193 | `TYPEORM-007` | [backend/src/modules/user-portal/services/user-portal.service.ts:193](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/user-portal/services/user-portal.service.ts#L193) | Cannot verify typeorm#Repository where |
| 194 | `TYPEORM-007` | [backend/src/modules/users/services/concurrent-stream.service.ts:38](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/services/concurrent-stream.service.ts#L38) | Cannot verify typeorm#Repository where |
| 195 | `TYPEORM-007` | [backend/src/modules/users/services/plex-user-sync.service.ts:76](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/services/plex-user-sync.service.ts#L76) | Cannot verify typeorm#Repository where |
| 196 | `TYPEORM-007` | [backend/src/modules/users/services/time-policy.service.ts:86](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/services/time-policy.service.ts#L86) | Cannot verify typeorm#Repository where |
| 197 | `TYPEORM-007` | [backend/src/modules/users/services/time-policy.service.ts:98](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/services/time-policy.service.ts#L98) | Cannot verify typeorm#Repository where |
| 198 | `TYPEORM-007` | [backend/src/modules/users/services/time-rule.service.ts:203](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/services/time-rule.service.ts#L203) | Cannot verify typeorm#Repository where |
| 199 | `TYPEORM-007` | [backend/src/modules/users/services/users.service.ts:103](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/services/users.service.ts#L103) | Cannot verify typeorm#Repository where |
| 200 | `TYPEORM-007` | [backend/src/modules/users/services/users.service.ts:122](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/services/users.service.ts#L122) | Cannot verify typeorm#Repository where |
| 201 | `TYPEORM-009` | [backend/src/modules/auth/auth-session.service.ts:129](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth-session.service.ts#L129) | Unresolved argument of typeorm#Repository |
| 202 | `TYPEORM-009` | [backend/src/modules/auth/auth-session.service.ts:133](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth-session.service.ts#L133) | Unresolved argument of typeorm#Repository |
| 203 | `TYPEORM-009` | [backend/src/modules/auth/auth-session.service.ts:146](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth-session.service.ts#L146) | Unresolved argument of typeorm#Repository |
| 204 | `TYPEORM-009` | [backend/src/modules/auth/auth-session.service.ts:151](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/auth-session.service.ts#L151) | Unresolved argument of typeorm#Repository |
| 205 | `TYPEORM-009` | [backend/src/modules/auth/password-reset.service.ts:129](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/password-reset.service.ts#L129) | Unresolved argument of typeorm#Repository |
| 206 | `TYPEORM-009` | [backend/src/modules/auth/password-reset.service.ts:137](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/password-reset.service.ts#L137) | Unresolved argument of typeorm#Repository |
| 207 | `TYPEORM-009` | [backend/src/modules/auth/password-reset.service.ts:160](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/password-reset.service.ts#L160) | Unresolved argument of typeorm#Repository |
| 208 | `TYPEORM-009` | [backend/src/modules/auth/plex-account.service.ts:46](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/plex-account.service.ts#L46) | Unresolved argument of typeorm#Repository |
| 209 | `TYPEORM-009` | [backend/src/modules/auth/plex-account.service.ts:66](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/auth/plex-account.service.ts#L66) | Unresolved argument of typeorm#Repository |
| 210 | `TYPEORM-009` | [backend/src/modules/config/services/config.service.ts:315](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/config/services/config.service.ts#L315) | Unresolved argument of typeorm#Repository |
| 211 | `TYPEORM-009` | [backend/src/modules/devices/services/device-maintenance.service.ts:93](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/device-maintenance.service.ts#L93) | Unresolved argument of typeorm#Repository |
| 212 | `TYPEORM-009` | [backend/src/modules/devices/services/device-maintenance.service.ts:100](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/device-maintenance.service.ts#L100) | Unresolved argument of typeorm#Repository |
| 213 | `TYPEORM-009` | [backend/src/modules/devices/services/device-tracking.service.ts:76](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/device-tracking.service.ts#L76) | Unresolved argument of typeorm#Repository |
| 214 | `TYPEORM-009` | [backend/src/modules/devices/services/device-tracking.service.ts:81](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/device-tracking.service.ts#L81) | Unresolved argument of typeorm#Repository |
| 215 | `TYPEORM-009` | [backend/src/modules/devices/services/devices.service.ts:30](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/devices.service.ts#L30) | Unresolved argument of typeorm#Repository |
| 216 | `TYPEORM-009` | [backend/src/modules/devices/services/temporary-access.service.ts:45](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/temporary-access.service.ts#L45) | Unresolved argument of typeorm#Repository |
| 217 | `TYPEORM-009` | [backend/src/modules/devices/services/temporary-access.service.ts:69](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/devices/services/temporary-access.service.ts#L69) | Unresolved argument of typeorm#Repository |
| 218 | `TYPEORM-009` | [backend/src/modules/notifications/services/notifications.service.ts:139](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/notifications/services/notifications.service.ts#L139) | Unresolved argument of typeorm#Repository |
| 219 | `TYPEORM-009` | [backend/src/modules/notifications/services/notifications.service.ts:157](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/notifications/services/notifications.service.ts#L157) | Unresolved argument of typeorm#Repository |
| 220 | `TYPEORM-009` | [backend/src/modules/notifications/services/notifications.service.ts:200](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/notifications/services/notifications.service.ts#L200) | Unresolved argument of typeorm#Repository |
| 221 | `TYPEORM-009` | [backend/src/modules/sessions/services/active-session.service.ts:55](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/sessions/services/active-session.service.ts#L55) | Unresolved argument of typeorm#Repository |
| 222 | `TYPEORM-009` | [backend/src/modules/sessions/services/active-session.service.ts:113](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/sessions/services/active-session.service.ts#L113) | Unresolved argument of typeorm#Repository |
| 223 | `TYPEORM-009` | [backend/src/modules/sessions/services/active-session.service.ts:152](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/sessions/services/active-session.service.ts#L152) | Unresolved argument of typeorm#Repository |
| 224 | `TYPEORM-009` | [backend/src/modules/sessions/services/session-history.service.ts:103](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/sessions/services/session-history.service.ts#L103) | Unresolved argument of typeorm#Repository |
| 225 | `TYPEORM-009` | [backend/src/modules/sessions/services/session-history.service.ts:111](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/sessions/services/session-history.service.ts#L111) | Unresolved argument of typeorm#Repository |
| 226 | `TYPEORM-009` | [backend/src/modules/user-portal/services/user-portal.service.ts:104](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/user-portal/services/user-portal.service.ts#L104) | Unresolved argument of typeorm#Repository |
| 227 | `TYPEORM-009` | [backend/src/modules/users/services/time-policy.service.ts:85](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/services/time-policy.service.ts#L85) | Unresolved argument of typeorm#Repository |
| 228 | `TYPEORM-009` | [backend/src/modules/users/services/time-policy.service.ts:94](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/modules/users/services/time-policy.service.ts#L94) | Unresolved argument of typeorm#Repository |
| 229 | `TYPEORM-011` | [backend/src/database/initialize-database.ts:16](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/database/initialize-database.ts#L16) | Unresolved argument of typeorm#DataSource |
| 230 | `TYPEORM-011` | [backend/src/database/initialize-database.ts:43](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/database/initialize-database.ts#L43) | Unresolved argument of typeorm#DataSource |
| 231 | `TYPEORM-011` | [backend/src/database/initialize-database.ts:49](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/database/initialize-database.ts#L49) | Unresolved argument of typeorm#DataSource |
| 232 | `TYPEORM-011` | [backend/src/database/initialize-database.ts:81](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/database/initialize-database.ts#L81) | Unresolved argument of typeorm#DataSource |
| 233 | `TYPEORM-011` | [backend/src/database/lowercase-admin-emails.spec.ts:26](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/database/lowercase-admin-emails.spec.ts#L26) | Unresolved argument of typeorm#DataSource |
| 234 | `TYPEORM-011` | [backend/src/database/lowercase-admin-emails.spec.ts:30](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/database/lowercase-admin-emails.spec.ts#L30) | Unresolved argument of typeorm#DataSource |
| 235 | `TYPEORM-011` | [backend/src/database/lowercase-admin-emails.spec.ts:38](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/database/lowercase-admin-emails.spec.ts#L38) | Unresolved argument of typeorm#DataSource |
| 236 | `TYPEORM-011` | [backend/src/database/open-empty-ip-allow-lists.spec.ts:30](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/database/open-empty-ip-allow-lists.spec.ts#L30) | Unresolved argument of typeorm#DataSource |
| 237 | `TYPEORM-011` | [backend/src/database/open-empty-ip-allow-lists.spec.ts:34](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/database/open-empty-ip-allow-lists.spec.ts#L34) | Unresolved argument of typeorm#DataSource |
| 238 | `TYPEORM-011` | [backend/src/database/open-empty-ip-allow-lists.spec.ts:42](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/database/open-empty-ip-allow-lists.spec.ts#L42) | Unresolved argument of typeorm#DataSource |
| 239 | `TYPEORM-011` | [backend/src/database/raise-refresh-interval-minimum.spec.ts:26](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/database/raise-refresh-interval-minimum.spec.ts#L26) | Unresolved argument of typeorm#DataSource |
| 240 | `TYPEORM-011` | [backend/src/database/raise-refresh-interval-minimum.spec.ts:29](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/database/raise-refresh-interval-minimum.spec.ts#L29) | Unresolved argument of typeorm#DataSource |
| 241 | `TYPEORM-011` | [backend/src/database/raise-refresh-interval-minimum.spec.ts:36](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/database/raise-refresh-interval-minimum.spec.ts#L36) | Unresolved argument of typeorm#DataSource |
| 242 | `TYPEORM-013` | [backend/src/database/cli.data-source.ts:15](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/database/cli.data-source.ts#L15) | Unresolved argument of typeorm#DataSource |
| 243 | `TYPEORM-013` | [backend/src/database/schema.spec.ts:70](https://github.com/HydroshieldMKII/Guardian/blob/ab9e8247abb4b5a5b86b389493cc64db1f0d115a/backend/src/database/schema.spec.ts#L70) | Unresolved argument of typeorm#DataSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 2,219 | 3 | 540 |
| `next` | 16.5.3 | 0 | 48 | 3 | 1,313 |
| `@testing-library/user-event` | 14.6.15 | 0 | 837 | 0 | 0 |
| `@nestjs/core` | 12.7.3 | 0 | 636 | 117 | 2 |
| `react` | 19.3.1 | 0 | 212 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 122 | 0 | 0 |
| `@tanstack/react-query` | 5.108.9 | 0 | 78 | 26 | 0 |
| `typeorm` | 1.1.4 | 0 | 10 | 87 | 0 |
| `@nestjs/testing` | 12.7.3 | 0 | 63 | 2 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `nodemailer` | 10.6.7 | 0 | 6 | 1 | 5 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 4 | 0 |
| `supertest` | 7.3.2 | 0 | 4 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 0 | 0 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **4,236** | **243** | **1,874** |

<details>
<summary>Results by rule (134 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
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
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 15 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 3 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 3 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 115 | 41 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 155 | 1 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 49 | 11 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 49 | 11 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 49 | 11 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 49 | 11 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 49 | 11 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 46 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 15 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 37 | 0 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 3 | 4 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 2 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 2 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 2 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 2 | 0 |
| [`NEST-SCHED-001`](https://github.com/nestjs/schedule/blob/3c29c582c4ce17a080d0e9451f64a91c4ccb7cc1/lib/scheduler.orchestrator.ts#L133-L165) | 0 | 0 | 4 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 8 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 55 | 0 | 0 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 45 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 38 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 38 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 2 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 636 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 7 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 636 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 12 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 0 | 6 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 7 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 2 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 6 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 8 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-REWRITE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L290-L313) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 3 | 0 | 6 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 8 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 7 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-006`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L264-L268) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 2 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 25 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 65 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 9 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 108 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 428 | 0 | 1 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 153 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 428 | 1 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 153 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 428 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 42 | 0 | 111 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 289 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 144 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 428 | 1 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 153 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 9 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 8 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 1 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 168 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 138 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 19 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 4 | 0 | 0 |
| [`TLUE-020`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L4-L6) | 0 | 4 | 0 | 0 |
| [`TLUE-021`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L8-L11) | 0 | 2 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 19 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 148 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 148 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 19 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 148 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 13 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 12 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 12 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 44 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 28 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 13 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 10 | 2 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `@nestjs/jwt`, `@nestjs/passport`, `cookie-parser`, `date-fns`, `passport`, `react-dom`, `rxjs`, `tailwindcss`, `vite`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 67 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@eslint/js`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@nestjs/schematics`, `@radix-ui/react-avatar`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-tooltip`, `@tailwindcss/postcss`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/bcrypt`, `@types/cookie-parser`, `@types/express`, `@types/jest`, `@types/linkify-it`, `@types/markdown-it`, `@types/mdurl`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@vitest/coverage-v8`, `bcrypt`, `better-sqlite3`, `class-transformer`, `class-validator`, `class-variance-authority`, `clsx`, `dotenv`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-prettier`, `express-rate-limit`, `globals`, `http-proxy`, `jest`, `jest-environment-jsdom`, `lucide-react`, `passport-jwt`, `prettier`, `react-day-picker`, `reflect-metadata`, `source-map-support`, `sqlite3`, `tailwind-merge`, `ts-loader`, `ts-node`, `tsc-alias`, `tsconfig-paths`, `tw-animate-css`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/HydroshieldMKII/Guardian.git
cd Guardian
git checkout ab9e8247abb4b5a5b86b389493cc64db1f0d115a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# ungdev/etu-utt-api

The scan reported no problems. 81 of the 658 checks stayed open.

| | |
|---|---|
| Project | [ungdev/etu-utt-api](https://github.com/ungdev/etu-utt-api) |
| Commit | [`30bbd9f`](https://github.com/ungdev/etu-utt-api/tree/30bbd9f708773f17e2519826e4e7072d1677f753) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 292 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 658 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 563 | The code follows the rule |
| Open | 81 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 14 | The rule does not concern this place or the installed version |
| **Total** | **658** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ungdev__etu-utt-api.csv](ungdev__etu-utt-api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 32 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 29 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 20 | Another function builds it. |
| **Total** | **81** | |

<details>
<summary>All 81 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-AXIOS-003` | [src/auth/auth.service.ts:301](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/auth.service.ts#L301) | Unresolved argument of @nestjs/axios#HttpService |
| 2 | `NEST-AXIOS-003` | [src/timetable/timetable.service.ts:575](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/timetable/timetable.service.ts#L575) | Unresolved argument of @nestjs/axios#HttpService |
| 3 | `NEST-DI-006` | [src/auth/guard/jwt.guard.ts:14](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/guard/jwt.guard.ts#L14) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/auth/guard/jwt.guard.ts:14](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/guard/jwt.guard.ts#L14) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/auth/guard/jwt.guard.ts:15](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/guard/jwt.guard.ts#L15) | Unresolved registration path declaration:src/prisma/prisma.service.ts#PrismaService |
| 6 | `NEST-DI-006` | [src/auth/guard/jwt.guard.ts:15](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/guard/jwt.guard.ts#L15) | Unresolved registration path declaration:src/prisma/prisma.service.ts#PrismaService |
| 7 | `NEST-DI-006` | [src/auth/guard/permission.guard.ts:9](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/guard/permission.guard.ts#L9) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/auth/guard/permission.guard.ts:9](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/guard/permission.guard.ts#L9) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/auth/guard/role.guard.ts:9](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/guard/role.guard.ts#L9) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/auth/guard/role.guard.ts:9](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/guard/role.guard.ts#L9) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/config/config.service.ts:42](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/config/config.service.ts#L42) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/config/config.service.ts:42](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/config/config.service.ts#L42) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/mail/mail.service.ts:7](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/mail/mail.service.ts#L7) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/mail/mail.service.ts:7](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/mail/mail.service.ts#L7) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/timetable/timetable.service.ts:40](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/timetable/timetable.service.ts#L40) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [src/timetable/timetable.service.ts:40](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/timetable/timetable.service.ts#L40) | Unsupported or implicit key |
| 17 | `NEST-DI-009` | [src/auth/guard/jwt.guard.ts:14](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/guard/jwt.guard.ts#L14) | Unsupported or implicit key |
| 18 | `NEST-DI-009` | [src/auth/guard/jwt.guard.ts:14](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/guard/jwt.guard.ts#L14) | Unsupported or implicit key |
| 19 | `NEST-DI-009` | [src/auth/guard/permission.guard.ts:9](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/guard/permission.guard.ts#L9) | Unsupported or implicit key |
| 20 | `NEST-DI-009` | [src/auth/guard/permission.guard.ts:9](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/guard/permission.guard.ts#L9) | Unsupported or implicit key |
| 21 | `NEST-DI-009` | [src/auth/guard/role.guard.ts:9](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/guard/role.guard.ts#L9) | Unsupported or implicit key |
| 22 | `NEST-DI-009` | [src/auth/guard/role.guard.ts:9](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/guard/role.guard.ts#L9) | Unsupported or implicit key |
| 23 | `NEST-GLOBAL-001` | [src/app.module.ts:45](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/app.module.ts#L45) | Unresolved shared registration |
| 24 | `NEST-GLOBAL-001` | [src/app.module.ts:45](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/app.module.ts#L45) | Unresolved shared registration |
| 25 | `NEST-GLOBAL-002` | [src/app.module.ts:45](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/app.module.ts#L45) | Unresolved shared registration |
| 26 | `NEST-GLOBAL-002` | [src/app.module.ts:45](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/app.module.ts#L45) | Unresolved shared registration |
| 27 | `NEST-GLOBAL-003` | [src/app.module.ts:45](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/app.module.ts#L45) | Unresolved shared registration |
| 28 | `NEST-GLOBAL-003` | [src/app.module.ts:45](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/app.module.ts#L45) | Unresolved shared registration |
| 29 | `NEST-JWT-001` | [src/auth/auth.service.ts:388](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/auth.service.ts#L388) | Unresolved payload or options |
| 30 | `NEST-JWT-001` | [src/auth/auth.service.ts:405](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/auth.service.ts#L405) | Unresolved payload or options |
| 31 | `NEST-JWT-001` | [src/auth/auth.service.ts:416](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/auth.service.ts#L416) | Unresolved payload or options |
| 32 | `NEST-JWT-001` | [src/auth/auth.service.ts:426](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/auth.service.ts#L426) | Unresolved payload or options |
| 33 | `NEST-MOD-001` | [src/app.module.ts:34](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/app.module.ts#L34) | Unresolved import marker |
| 34 | `NEST-MOD-001` | [src/app.module.ts:34](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/app.module.ts#L34) | Unresolved import marker |
| 35 | `NEST-MOD-001` | [src/config/config.module.ts:8](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/config/config.module.ts#L8) | Unresolved import marker |
| 36 | `NEST-MOD-001` | [src/config/config.module.ts:8](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/config/config.module.ts#L8) | Unresolved import marker |
| 37 | `NEST-MOD-001` | [src/http/http.module.ts:10](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/http/http.module.ts#L10) | Unresolved import marker |
| 38 | `NEST-MOD-001` | [src/http/http.module.ts:10](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/http/http.module.ts#L10) | Unresolved import marker |
| 39 | `NEST-MOD-001` | [src/mail/mail.module.ts:10](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/mail/mail.module.ts#L10) | Unresolved import marker |
| 40 | `NEST-MOD-001` | [src/mail/mail.module.ts:10](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/mail/mail.module.ts#L10) | Unresolved import marker |
| 41 | `NEST-MOD-002` | [src/app.module.ts:34](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/app.module.ts#L34) | Unresolved import marker |
| 42 | `NEST-MOD-002` | [src/app.module.ts:34](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/app.module.ts#L34) | Unresolved import marker |
| 43 | `NEST-MOD-002` | [src/config/config.module.ts:8](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/config/config.module.ts#L8) | Unresolved import marker |
| 44 | `NEST-MOD-002` | [src/config/config.module.ts:8](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/config/config.module.ts#L8) | Unresolved import marker |
| 45 | `NEST-MOD-002` | [src/http/http.module.ts:10](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/http/http.module.ts#L10) | Unresolved import marker |
| 46 | `NEST-MOD-002` | [src/http/http.module.ts:10](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/http/http.module.ts#L10) | Unresolved import marker |
| 47 | `NEST-MOD-002` | [src/mail/mail.module.ts:10](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/mail/mail.module.ts#L10) | Unresolved import marker |
| 48 | `NEST-MOD-002` | [src/mail/mail.module.ts:10](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/mail/mail.module.ts#L10) | Unresolved import marker |
| 49 | `NEST-MOD-003` | [src/app.module.ts:34](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/app.module.ts#L34) | Unresolved import marker |
| 50 | `NEST-MOD-003` | [src/app.module.ts:34](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/app.module.ts#L34) | Unresolved import marker |
| 51 | `NEST-MOD-003` | [src/config/config.module.ts:8](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/config/config.module.ts#L8) | Unresolved import marker |
| 52 | `NEST-MOD-003` | [src/config/config.module.ts:8](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/config/config.module.ts#L8) | Unresolved import marker |
| 53 | `NEST-MOD-003` | [src/http/http.module.ts:10](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/http/http.module.ts#L10) | Unresolved import marker |
| 54 | `NEST-MOD-003` | [src/http/http.module.ts:10](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/http/http.module.ts#L10) | Unresolved import marker |
| 55 | `NEST-MOD-003` | [src/mail/mail.module.ts:10](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/mail/mail.module.ts#L10) | Unresolved import marker |
| 56 | `NEST-MOD-003` | [src/mail/mail.module.ts:10](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/mail/mail.module.ts#L10) | Unresolved import marker |
| 57 | `NEST-MOD-004` | [src/app.module.ts:34](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/app.module.ts#L34) | Unresolved collection entry |
| 58 | `NEST-MOD-004` | [src/app.module.ts:34](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/app.module.ts#L34) | Unresolved collection entry |
| 59 | `NEST-MOD-004` | [src/config/config.module.ts:8](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/config/config.module.ts#L8) | Unresolved collection entry |
| 60 | `NEST-MOD-004` | [src/config/config.module.ts:8](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/config/config.module.ts#L8) | Unresolved collection entry |
| 61 | `NEST-MOD-004` | [src/http/http.module.ts:10](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/http/http.module.ts#L10) | Unresolved collection entry |
| 62 | `NEST-MOD-004` | [src/http/http.module.ts:10](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/http/http.module.ts#L10) | Unresolved collection entry |
| 63 | `NEST-MOD-004` | [src/mail/mail.module.ts:10](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/mail/mail.module.ts#L10) | Unresolved collection entry |
| 64 | `NEST-MOD-004` | [src/mail/mail.module.ts:10](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/mail/mail.module.ts#L10) | Unresolved collection entry |
| 65 | `NEST-MOD-005` | [src/app.module.ts:34](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/app.module.ts#L34) | Unresolved collection entry |
| 66 | `NEST-MOD-005` | [src/app.module.ts:34](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/app.module.ts#L34) | Unresolved collection entry |
| 67 | `NEST-MOD-005` | [src/config/config.module.ts:8](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/config/config.module.ts#L8) | Unresolved collection entry |
| 68 | `NEST-MOD-005` | [src/config/config.module.ts:8](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/config/config.module.ts#L8) | Unresolved collection entry |
| 69 | `NEST-MOD-005` | [src/http/http.module.ts:10](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/http/http.module.ts#L10) | Unresolved collection entry |
| 70 | `NEST-MOD-005` | [src/http/http.module.ts:10](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/http/http.module.ts#L10) | Unresolved collection entry |
| 71 | `NEST-MOD-005` | [src/mail/mail.module.ts:10](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/mail/mail.module.ts#L10) | Unresolved collection entry |
| 72 | `NEST-MOD-005` | [src/mail/mail.module.ts:10](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/mail/mail.module.ts#L10) | Unresolved collection entry |
| 73 | `NEST-MOD-008` | [src/http/http.module.ts:11](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/http/http.module.ts#L11) | Unresolved collection entry |
| 74 | `NEST-MOD-008` | [src/http/http.module.ts:11](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/http/http.module.ts#L11) | Unresolved collection entry |
| 75 | `NEST-MOD-009` | [src/http/http.module.ts:11](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/http/http.module.ts#L11) | Unresolved local export token |
| 76 | `NEST-MOD-009` | [src/http/http.module.ts:11](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/http/http.module.ts#L11) | Unresolved local export token |
| 77 | `NEST-PASSPORT-001` | [src/auth/strategy/jwt.strategy.ts:11](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/strategy/jwt.strategy.ts#L11) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 78 | `NEST-REFLECTOR-002` | [src/auth/decorator/require-permission.decorator.ts:13](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/decorator/require-permission.decorator.ts#L13) | Unresolved argument of @nestjs/core#Reflector |
| 79 | `NEST-REFLECTOR-002` | [src/auth/decorator/require-role.decorator.ts:12](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/decorator/require-role.decorator.ts#L12) | Unresolved argument of @nestjs/core#Reflector |
| 80 | `NEST-REFLECTOR-002` | [src/auth/guard/jwt.guard.ts:22](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/guard/jwt.guard.ts#L22) | Unresolved argument of @nestjs/core#Reflector |
| 81 | `NEST-REFLECTOR-002` | [src/auth/guard/jwt.guard.ts:46](https://github.com/ungdev/etu-utt-api/blob/30bbd9f708773f17e2519826e4e7072d1677f753/src/auth/guard/jwt.guard.ts#L46) | Unresolved argument of @nestjs/core#Reflector |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.2.0 | 0 | 496 | 74 | 8 |
| `@prisma/client` | 7.10.1 | 0 | 36 | 0 | 0 |
| `vitest` | 5.0.5 | 0 | 21 | 0 | 0 |
| `@nestjs/jwt` | 12.0.3 | 0 | 1 | 4 | 5 |
| `@nestjs/config` | 12.0.1 | 0 | 3 | 0 | 0 |
| `@nestjs/axios` | 12.0.1 | 0 | 0 | 2 | 0 |
| `@nestjs/swagger` | 12.0.3 | 0 | 1 | 0 | 1 |
| `@nestjs/testing` | 12.2.0 | 0 | 2 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.10 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 1 | 0 |
| `axios` | 1.20.0 | 0 | 0 | 0 | 0 |
| `multer` | 2.5.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **563** | **81** | **14** |

<details>
<summary>Results by rule (41 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 0 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 24 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 94 | 14 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 102 | 6 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 2 | 4 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 2 | 4 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 4 | 2 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 4 | 0 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 4 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 36 | 8 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 36 | 8 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 36 | 8 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 36 | 8 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 36 | 8 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 42 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 24 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 18 | 2 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 2 | 0 |
| [`NEST-OAS-005`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L219-L235) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 8 | 0 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 4 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 5 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 5 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 5 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 5 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 5 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 5 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 5 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 2 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 19 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `axios`, `multer` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 49 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@faker-js/faker`, `@fast-csv/parse`, `@nestjs-modules/mailer`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@prisma/adapter-mariadb`, `@types/bcryptjs`, `@types/express`, `@types/multer`, `@types/mysql`, `@types/node`, `@types/nodemailer`, `@types/passport-jwt`, `@types/pdfkit`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@ungdev/rich-turbo-editor`, `@vitest/coverage-v8`, `bcryptjs`, `class-transformer`, `class-validator`, `ejs`, `env-cmd`, `eslint`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-prettier`, `fast-xml-parser`, `file-type`, `globals`, `ldap-server-mock`, `ldapts`, `mysql`, `nestjs-spelunker`, `nock`, `pactum`, `pactum-matchers`, `passport-jwt`, `pdfkit`, `prettier`, `prisma`, `reflect-metadata`, `sharp`, `source-map-support`, `ts-loader`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ungdev/etu-utt-api.git
cd etu-utt-api
git checkout 30bbd9f708773f17e2519826e4e7072d1677f753
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

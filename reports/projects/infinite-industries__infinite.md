# infinite-industries/infinite

The scan reported no problems. 123 of the 1,493 checks stayed open.

| | |
|---|---|
| Project | [infinite-industries/infinite](https://github.com/infinite-industries/infinite) |
| Commit | [`5eeada6`](https://github.com/infinite-industries/infinite/tree/5eeada68b00c573b386de472e6fad5db0da0d821) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 263 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,493 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,349 | The code follows the rule |
| Open | 123 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 21 | The rule does not concern this place or the installed version |
| **Total** | **1,493** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [infinite-industries__infinite.csv](infinite-industries__infinite.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 79 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 25 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 16 | Another function builds it. |
| The call cannot be followed | 3 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **123** | |

<details>
<summary>All 123 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [api-server/src/authentication/utils/createJWTForTestUser.ts:15](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/authentication/utils/createJWTForTestUser.ts#L15) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-002` | [api-server/test/test-helpers/creaeteJwt.ts:21](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/test/test-helpers/creaeteJwt.ts#L21) | Unresolved argument of jsonwebtoken#default.sign |
| 3 | `JWT-003` | [api-server/src/authentication/parse-jwt.ts:35](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/authentication/parse-jwt.ts#L35) | Unresolved argument of jsonwebtoken#verify |
| 4 | `JWT-004` | [api-server/src/authentication/parse-jwt.ts:35](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/authentication/parse-jwt.ts#L35) | Unresolved argument of jsonwebtoken#verify |
| 5 | `JWT-009` | [api-server/src/authentication/parse-jwt.ts:35](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/authentication/parse-jwt.ts#L35) | Cannot verify jsonwebtoken#verify algorithms |
| 6 | `JWT-010` | [api-server/src/authentication/parse-jwt.ts:35](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/authentication/parse-jwt.ts#L35) | Cannot verify jsonwebtoken#verify nonce |
| 7 | `JWT-013` | [api-server/src/authentication/parse-jwt.ts:35](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/authentication/parse-jwt.ts#L35) | Cannot verify jsonwebtoken#verify clockTimestamp |
| 8 | `JWT-014` | [api-server/src/authentication/parse-jwt.ts:35](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/authentication/parse-jwt.ts#L35) | Cannot verify jsonwebtoken#verify allowInvalidAsymmetricKeyTypes |
| 9 | `JWT-016` | [api-server/src/authentication/parse-jwt.ts:35](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/authentication/parse-jwt.ts#L35) | Cannot verify jsonwebtoken#verify algorithms |
| 10 | `JWT-017` | [api-server/src/authentication/parse-jwt.ts:35](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/authentication/parse-jwt.ts#L35) | Cannot verify jsonwebtoken#verify ignoreExpiration, ignoreNotBefore |
| 11 | `NEST-DI-006` | [api-server/src/announcements/announcements.service.ts:14](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/announcements/announcements.service.ts#L14) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [api-server/src/authentication/authentication.controller.ts:32](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/authentication/authentication.controller.ts#L32) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/authentication/authentication.controller.ts:32 |
| 13 | `NEST-DI-006` | [api-server/src/authentication/test-partner.service.ts:12](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/authentication/test-partner.service.ts#L12) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/authentication/test-partner.service.ts:12 |
| 14 | `NEST-DI-006` | [api-server/src/authentication/user-information.middleware.ts:25](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/authentication/user-information.middleware.ts#L25) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/authentication/user-information.middleware.ts:25 |
| 15 | `NEST-DI-006` | [api-server/src/events/bitly.service.ts:10](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/bitly.service.ts#L10) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/events/bitly.service.ts:10 |
| 16 | `NEST-DI-006` | [api-server/src/events/events.authenticated.controller.ts:55](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.authenticated.controller.ts#L55) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/events/events.authenticated.controller.ts:55 |
| 17 | `NEST-DI-006` | [api-server/src/events/events.controller.ts:51](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.controller.ts#L51) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/events/events.controller.ts:51 |
| 18 | `NEST-DI-006` | [api-server/src/events/events.service.ts:50](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.service.ts#L50) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [api-server/src/events/events.service.ts:51](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.service.ts#L51) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [api-server/src/events/events.service.ts:53](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.service.ts#L53) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [api-server/src/events/events.service.ts:55](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.service.ts#L55) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [api-server/src/events/events.service.ts:57](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.service.ts#L57) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [api-server/src/events/events.service.ts:59](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.service.ts#L59) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/events/events.service.ts:59 |
| 24 | `NEST-DI-006` | [api-server/src/events/events.service.ts:62](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.service.ts#L62) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [api-server/src/events/existing-event-detection-controller.ts:24](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/existing-event-detection-controller.ts#L24) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/events/existing-event-detection-controller.ts:24 |
| 26 | `NEST-DI-006` | [api-server/src/events/existing-event-detection-service.ts:16](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/existing-event-detection-service.ts#L16) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [api-server/src/events/existing-event-detection-service.ts:18](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/existing-event-detection-service.ts#L18) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [api-server/src/notifications/slack-notification.service.ts:33](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/notifications/slack-notification.service.ts#L33) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/notifications/slack-notification.service.ts:33 |
| 29 | `NEST-DI-006` | [api-server/src/summarization/summarization.service.ts:17](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/summarization/summarization.service.ts#L17) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/summarization/summarization.service.ts:17 |
| 30 | `NEST-DI-006` | [api-server/src/uploads/uploads.service.ts:22](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/uploads/uploads.service.ts#L22) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/uploads/uploads.service.ts:22 |
| 31 | `NEST-DI-006` | [api-server/src/users/partners.service.ts:16](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/partners.service.ts#L16) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [api-server/src/users/partners.service.ts:17](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/partners.service.ts#L17) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [api-server/src/users/users.service.ts:29](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/users.service.ts#L29) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/users/users.service.ts:29 |
| 34 | `NEST-DI-006` | [api-server/src/users/users.service.ts:29](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/users.service.ts#L29) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/users/users.service.ts:29 |
| 35 | `NEST-DI-006` | [api-server/src/users/users.service.ts:29](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/users.service.ts#L29) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/users/users.service.ts:29 |
| 36 | `NEST-DI-006` | [api-server/src/users/users.service.ts:31](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/users.service.ts#L31) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [api-server/src/users/users.service.ts:31](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/users.service.ts#L31) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [api-server/src/users/users.service.ts:31](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/users.service.ts#L31) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [api-server/src/venues/gps.services.ts:17](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/venues/gps.services.ts#L17) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/venues/gps.services.ts:17 |
| 40 | `NEST-DI-006` | [api-server/src/venues/venues.controller.ts:37](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/venues/venues.controller.ts#L37) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/venues/venues.controller.ts:37 |
| 41 | `NEST-DI-006` | [api-server/src/venues/venues.service.ts:26](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/venues/venues.service.ts#L26) | Unsupported or implicit key |
| 42 | `NEST-DI-006` | [api-server/src/venues/venues.service.ts:27](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/venues/venues.service.ts#L27) | Unsupported or implicit key |
| 43 | `NEST-DI-006` | [api-server/src/venues/venues.service.ts:28](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/venues/venues.service.ts#L28) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/venues/venues.service.ts:28 |
| 44 | `NEST-DI-009` | [api-server/src/announcements/announcements.service.ts:14](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/announcements/announcements.service.ts#L14) | Unsupported or implicit key |
| 45 | `NEST-DI-009` | [api-server/src/authentication/authentication.controller.ts:32](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/authentication/authentication.controller.ts#L32) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/authentication/authentication.controller.ts:32 |
| 46 | `NEST-DI-009` | [api-server/src/authentication/test-partner.service.ts:12](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/authentication/test-partner.service.ts#L12) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/authentication/test-partner.service.ts:12 |
| 47 | `NEST-DI-009` | [api-server/src/authentication/user-information.middleware.ts:25](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/authentication/user-information.middleware.ts#L25) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/authentication/user-information.middleware.ts:25 |
| 48 | `NEST-DI-009` | [api-server/src/events/bitly.service.ts:10](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/bitly.service.ts#L10) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/events/bitly.service.ts:10 |
| 49 | `NEST-DI-009` | [api-server/src/events/events.authenticated.controller.ts:55](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.authenticated.controller.ts#L55) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/events/events.authenticated.controller.ts:55 |
| 50 | `NEST-DI-009` | [api-server/src/events/events.controller.ts:51](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.controller.ts#L51) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/events/events.controller.ts:51 |
| 51 | `NEST-DI-009` | [api-server/src/events/events.service.ts:50](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.service.ts#L50) | Unsupported or implicit key |
| 52 | `NEST-DI-009` | [api-server/src/events/events.service.ts:51](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.service.ts#L51) | Unsupported or implicit key |
| 53 | `NEST-DI-009` | [api-server/src/events/events.service.ts:53](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.service.ts#L53) | Unsupported or implicit key |
| 54 | `NEST-DI-009` | [api-server/src/events/events.service.ts:55](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.service.ts#L55) | Unsupported or implicit key |
| 55 | `NEST-DI-009` | [api-server/src/events/events.service.ts:57](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.service.ts#L57) | Unsupported or implicit key |
| 56 | `NEST-DI-009` | [api-server/src/events/events.service.ts:59](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.service.ts#L59) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/events/events.service.ts:59 |
| 57 | `NEST-DI-009` | [api-server/src/events/existing-event-detection-controller.ts:24](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/existing-event-detection-controller.ts#L24) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/events/existing-event-detection-controller.ts:24 |
| 58 | `NEST-DI-009` | [api-server/src/events/existing-event-detection-service.ts:16](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/existing-event-detection-service.ts#L16) | Unsupported or implicit key |
| 59 | `NEST-DI-009` | [api-server/src/events/existing-event-detection-service.ts:18](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/existing-event-detection-service.ts#L18) | Unsupported or implicit key |
| 60 | `NEST-DI-009` | [api-server/src/notifications/slack-notification.service.ts:33](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/notifications/slack-notification.service.ts#L33) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/notifications/slack-notification.service.ts:33 |
| 61 | `NEST-DI-009` | [api-server/src/summarization/summarization.service.ts:17](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/summarization/summarization.service.ts#L17) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/summarization/summarization.service.ts:17 |
| 62 | `NEST-DI-009` | [api-server/src/uploads/uploads.service.ts:22](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/uploads/uploads.service.ts#L22) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/uploads/uploads.service.ts:22 |
| 63 | `NEST-DI-009` | [api-server/src/users/partners.service.ts:16](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/partners.service.ts#L16) | Unsupported or implicit key |
| 64 | `NEST-DI-009` | [api-server/src/users/partners.service.ts:17](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/partners.service.ts#L17) | Unsupported or implicit key |
| 65 | `NEST-DI-009` | [api-server/src/users/users.service.ts:29](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/users.service.ts#L29) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/users/users.service.ts:29 |
| 66 | `NEST-DI-009` | [api-server/src/users/users.service.ts:29](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/users.service.ts#L29) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/users/users.service.ts:29 |
| 67 | `NEST-DI-009` | [api-server/src/users/users.service.ts:29](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/users.service.ts#L29) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/users/users.service.ts:29 |
| 68 | `NEST-DI-009` | [api-server/src/users/users.service.ts:31](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/users.service.ts#L31) | Unsupported or implicit key |
| 69 | `NEST-DI-009` | [api-server/src/users/users.service.ts:31](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/users.service.ts#L31) | Unsupported or implicit key |
| 70 | `NEST-DI-009` | [api-server/src/users/users.service.ts:31](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/users.service.ts#L31) | Unsupported or implicit key |
| 71 | `NEST-DI-009` | [api-server/src/venues/gps.services.ts:17](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/venues/gps.services.ts#L17) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/venues/gps.services.ts:17 |
| 72 | `NEST-DI-009` | [api-server/src/venues/venues.controller.ts:37](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/venues/venues.controller.ts#L37) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/venues/venues.controller.ts:37 |
| 73 | `NEST-DI-009` | [api-server/src/venues/venues.service.ts:26](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/venues/venues.service.ts#L26) | Unsupported or implicit key |
| 74 | `NEST-DI-009` | [api-server/src/venues/venues.service.ts:27](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/venues/venues.service.ts#L27) | Unsupported or implicit key |
| 75 | `NEST-DI-009` | [api-server/src/venues/venues.service.ts:28](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/venues/venues.service.ts#L28) | unavailable value WINSTON_MODULE_NEST_PROVIDER at api-server/src/venues/venues.service.ts:28 |
| 76 | `NEST-INT-001` | [api-server/src/uploads/uploads.controller.ts:33](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/uploads/uploads.controller.ts#L33) | Unresolved callable member intercept |
| 77 | `NEST-INT-001` | [api-server/src/users/partners.authenticated.controller.ts:50](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/partners.authenticated.controller.ts#L50) | Unresolved callable member intercept |
| 78 | `NEST-MOD-001` | [api-server/src/announcements/announcements.module.ts:12](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/announcements/announcements.module.ts#L12) | Unresolved import marker |
| 79 | `NEST-MOD-001` | [api-server/src/app.module.ts:41](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/app.module.ts#L41) | Unresolved import marker |
| 80 | `NEST-MOD-001` | [api-server/src/app.module.ts:44](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/app.module.ts#L44) | Unresolved import marker |
| 81 | `NEST-MOD-001` | [api-server/src/app.module.ts:57](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/app.module.ts#L57) | Unresolved import marker |
| 82 | `NEST-MOD-001` | [api-server/src/events/events.module.ts:20](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.module.ts#L20) | Unresolved import marker |
| 83 | `NEST-MOD-001` | [api-server/src/uploads/uploads.module.ts:10](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/uploads/uploads.module.ts#L10) | Unresolved import marker |
| 84 | `NEST-MOD-001` | [api-server/src/users/users.modules.ts:14](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/users.modules.ts#L14) | Unresolved import marker |
| 85 | `NEST-MOD-001` | [api-server/src/venues/venues.module.ts:14](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/venues/venues.module.ts#L14) | Unresolved import marker |
| 86 | `NEST-MOD-002` | [api-server/src/announcements/announcements.module.ts:12](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/announcements/announcements.module.ts#L12) | Unresolved import marker |
| 87 | `NEST-MOD-002` | [api-server/src/app.module.ts:41](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/app.module.ts#L41) | Unresolved import marker |
| 88 | `NEST-MOD-002` | [api-server/src/app.module.ts:44](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/app.module.ts#L44) | Unresolved import marker |
| 89 | `NEST-MOD-002` | [api-server/src/app.module.ts:57](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/app.module.ts#L57) | Unresolved import marker |
| 90 | `NEST-MOD-002` | [api-server/src/events/events.module.ts:20](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.module.ts#L20) | Unresolved import marker |
| 91 | `NEST-MOD-002` | [api-server/src/uploads/uploads.module.ts:10](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/uploads/uploads.module.ts#L10) | Unresolved import marker |
| 92 | `NEST-MOD-002` | [api-server/src/users/users.modules.ts:14](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/users.modules.ts#L14) | Unresolved import marker |
| 93 | `NEST-MOD-002` | [api-server/src/venues/venues.module.ts:14](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/venues/venues.module.ts#L14) | Unresolved import marker |
| 94 | `NEST-MOD-003` | [api-server/src/announcements/announcements.module.ts:12](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/announcements/announcements.module.ts#L12) | Unresolved import marker |
| 95 | `NEST-MOD-003` | [api-server/src/app.module.ts:41](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/app.module.ts#L41) | Unresolved import marker |
| 96 | `NEST-MOD-003` | [api-server/src/app.module.ts:44](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/app.module.ts#L44) | Unresolved import marker |
| 97 | `NEST-MOD-003` | [api-server/src/app.module.ts:57](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/app.module.ts#L57) | Unresolved import marker |
| 98 | `NEST-MOD-003` | [api-server/src/events/events.module.ts:20](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.module.ts#L20) | Unresolved import marker |
| 99 | `NEST-MOD-003` | [api-server/src/uploads/uploads.module.ts:10](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/uploads/uploads.module.ts#L10) | Unresolved import marker |
| 100 | `NEST-MOD-003` | [api-server/src/users/users.modules.ts:14](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/users.modules.ts#L14) | Unresolved import marker |
| 101 | `NEST-MOD-003` | [api-server/src/venues/venues.module.ts:14](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/venues/venues.module.ts#L14) | Unresolved import marker |
| 102 | `NEST-MOD-004` | [api-server/src/announcements/announcements.module.ts:12](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/announcements/announcements.module.ts#L12) | Unresolved collection entry |
| 103 | `NEST-MOD-004` | [api-server/src/app.module.ts:41](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/app.module.ts#L41) | Unresolved collection entry |
| 104 | `NEST-MOD-004` | [api-server/src/app.module.ts:44](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/app.module.ts#L44) | Unresolved collection entry |
| 105 | `NEST-MOD-004` | [api-server/src/app.module.ts:57](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/app.module.ts#L57) | Unresolved collection entry |
| 106 | `NEST-MOD-004` | [api-server/src/events/events.module.ts:20](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.module.ts#L20) | Unresolved collection entry |
| 107 | `NEST-MOD-004` | [api-server/src/uploads/uploads.module.ts:10](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/uploads/uploads.module.ts#L10) | Unresolved collection entry |
| 108 | `NEST-MOD-004` | [api-server/src/users/users.modules.ts:14](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/users.modules.ts#L14) | Unresolved collection entry |
| 109 | `NEST-MOD-004` | [api-server/src/venues/venues.module.ts:14](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/venues/venues.module.ts#L14) | Unresolved collection entry |
| 110 | `NEST-MOD-005` | [api-server/src/announcements/announcements.module.ts:12](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/announcements/announcements.module.ts#L12) | Unresolved collection entry |
| 111 | `NEST-MOD-005` | [api-server/src/app.module.ts:41](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/app.module.ts#L41) | Unresolved collection entry |
| 112 | `NEST-MOD-005` | [api-server/src/app.module.ts:44](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/app.module.ts#L44) | Unresolved collection entry |
| 113 | `NEST-MOD-005` | [api-server/src/app.module.ts:57](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/app.module.ts#L57) | Unresolved collection entry |
| 114 | `NEST-MOD-005` | [api-server/src/events/events.module.ts:20](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.module.ts#L20) | Unresolved collection entry |
| 115 | `NEST-MOD-005` | [api-server/src/uploads/uploads.module.ts:10](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/uploads/uploads.module.ts#L10) | Unresolved collection entry |
| 116 | `NEST-MOD-005` | [api-server/src/users/users.modules.ts:14](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/users/users.modules.ts#L14) | Unresolved collection entry |
| 117 | `NEST-MOD-005` | [api-server/src/venues/venues.module.ts:14](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/venues/venues.module.ts#L14) | Unresolved collection entry |
| 118 | `NEST-PIPE-002` | [api-server/src/main.ts:23](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/main.ts#L23) | Unresolved callable member transform |
| 119 | `NEST-STATIC-002` | [api-server/src/uploads/uploads.module.ts:10](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/uploads/uploads.module.ts#L10) | Unresolved argument of @nestjs/serve-static#ServeStaticModule.forRoot |
| 120 | `SEQUELIZE-005` | [api-server/test/test-helpers/test-connection.ts:18](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/test/test-helpers/test-connection.ts#L18) | Cannot verify sequelize#Sequelize operatorsAliases |
| 121 | `SEQUELIZE-006` | [api-server/src/events/events.service.ts:131](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/src/events/events.service.ts#L131) | A condition decides whether sequelize#literal runs |
| 122 | `SEQUELIZE-009` | [api-server/test/test-helpers/test-connection.ts:18](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/test/test-helpers/test-connection.ts#L18) | Cannot verify sequelize#Sequelize dialect |
| 123 | `SEQUELIZE-010` | [api-server/test/test-helpers/test-connection.ts:18](https://github.com/infinite-industries/infinite/blob/5eeada68b00c573b386de472e6fad5db0da0d821/api-server/test/test-helpers/test-connection.ts#L18) | Cannot verify sequelize#Sequelize timezone |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 1,114 | 0 | 0 |
| `@nestjs/core` | 12.5.0 | 0 | 189 | 108 | 0 |
| `@nestjs/sequelize` | 12.0.1 | 0 | 26 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 6 | 10 | 8 |
| `axios` | 1.21.1 | 0 | 5 | 0 | 3 |
| `sequelize` | 6.37.8 | 0 | 3 | 4 | 0 |
| `@anthropic-ai/sdk` | 0.25.2 | 0 | 0 | 0 | 6 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1169.0 | 0 | 1 | 0 | 1 |
| `express` | 4.22.3 | 0 | 0 | 0 | 2 |
| `@nestjs/cli` | 12.0.13 | 0 | 1 | 0 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 0 | 1 | 0 |
| `@nestjs/swagger` | 12.1.2 | 0 | 0 | 0 | 1 |
| `@nestjs/testing` | 12.5.0 | 0 | 1 | 0 | 0 |
| `nuxt` | 3.21.11 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.45 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,349** | **123** | **21** |

<details>
<summary>Results by rule (63 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-003`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7902-L7908) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-004`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7811-L7827) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-005`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7830-L7900) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-006`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L385-L397) | 0 | 0 | 0 | 1 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 2 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 1 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 2 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 0 | 2 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 0 | 2 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 0 | 2 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 0 | 2 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 14 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 22 | 33 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 23 | 32 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 15 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 2 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 15 | 8 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 15 | 8 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 15 | 8 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 15 | 8 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 15 | 8 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 17 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 14 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 5 | 0 | 0 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 2 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 1 | 0 | 0 |
| [`NEST-SEQUELIZE-002`](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/common/sequelize.utils.ts#L20-L28) | 0 | 13 | 0 | 0 |
| [`NEST-SEQUELIZE-003`](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/sequelize.module.ts#L24-L35) | 0 | 13 | 0 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-006`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1050-L1061) | 0 | 3 | 1 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 11 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 653 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 225 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 225 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.25.2 (rules cover 1.x), `express` 4.22.3 (rules cover 5.x), `nuxt` 3.21.11 (rules cover 4.x).
- **No matching code.** The rules for `pg`, `rxjs`, `vitest`, `vue` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 93 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@babel/plugin-proposal-class-properties`, `@babel/preset-env`, `@babel/preset-stage-0`, `@fullcalendar/core`, `@fullcalendar/daygrid`, `@fullcalendar/interaction`, `@fullcalendar/timegrid`, `@fullcalendar/vue3`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@nuxt/eslint`, `@nuxt/eslint-config`, `@nuxt/test-utils`, `@types/express`, `@types/jest`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/node-geocoder`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitest/coverage-v8`, `@vitest/eslint-plugin`, `@vue/test-utils`, `@vueup/vue-quill`, `babel-eslint`, `babel-jest`, `babel-loader`, `babel-plugin-syntax-dynamic-import`, `babel-preset-env`, `bili`, `class-transformer`, `class-validator`, `copyfiles`, `css-loader`, `cypress`, `dompurify`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-config-standard`, `eslint-plugin-cypress`, `eslint-plugin-import`, `eslint-plugin-node`, `eslint-plugin-prettier`, `eslint-plugin-promise`, `eslint-plugin-standard`, `extract-text-webpack-plugin`, `faker`, `fathom-client`, `frisby`, `gsap`, `h3`, `http-proxy-middleware`, `jest`, `jsdom`, `mini-css-extract-plugin`, `moment`, `moment-timezone`, `nest-winston`, `node-geocoder`, `nuxt-auth-utils`, `nuxt3-vuex-module`, `pg-hstore`, `prettier`, `reflect-metadata`, `rimraf`, `sequelize-cli`, `sequelize-typescript`, `sharp`, `slack-notify`, `source-map-support`, `style-loader`, `terser-webpack-plugin`, `testcontainers`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `uuid`, `vue-flatpickr-component`, `vue-router`, `vue-scrollto`, `vuetify-nuxt-module`, `webpack`, `webpack-cli`, `webpack-dev-server`, `winston`, `workbox-webpack-plugin`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/infinite-industries/infinite.git
cd infinite
git checkout 5eeada68b00c573b386de472e6fad5db0da0d821
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

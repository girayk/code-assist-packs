# EPrilipko/PureKanban

The scan reported no problems. 69 of the 619 checks stayed open.

| | |
|---|---|
| Project | [EPrilipko/PureKanban](https://github.com/EPrilipko/PureKanban) |
| Commit | [`a2d32e7`](https://github.com/EPrilipko/PureKanban/tree/a2d32e747742bfe55b097e5382d594d8071a4489) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 440 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 619 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 77 | The code follows the rule |
| Open | 69 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 473 | The rule does not concern this place or the installed version |
| **Total** | **619** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [EPrilipko__PureKanban.csv](EPrilipko__PureKanban.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 69 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **69** | |

<details>
<summary>All 69 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MIKRO-012` | [backend/src/modules/auth/user-session/user-session.service.ts:19](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/auth/user-session/user-session.service.ts#L19) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 2 | `MIKRO-012` | [backend/src/modules/auth/user-session/user-session.service.ts:43](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/auth/user-session/user-session.service.ts#L43) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 3 | `MIKRO-012` | [backend/src/modules/auth/user-session/user-session.service.ts:50](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/auth/user-session/user-session.service.ts#L50) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 4 | `MIKRO-012` | [backend/src/modules/auth/user/user.service.ts:27](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/auth/user/user.service.ts#L27) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 5 | `MIKRO-012` | [backend/src/modules/auth/user/user.service.ts:35](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/auth/user/user.service.ts#L35) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 6 | `MIKRO-012` | [backend/src/modules/domain/board/board-member/board-member.service.ts:25](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/board/board-member/board-member.service.ts#L25) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 7 | `MIKRO-012` | [backend/src/modules/domain/board/board-member/board-member.service.ts:28](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/board/board-member/board-member.service.ts#L28) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 8 | `MIKRO-012` | [backend/src/modules/domain/board/board-member/board-member.service.ts:51](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/board/board-member/board-member.service.ts#L51) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 9 | `MIKRO-012` | [backend/src/modules/domain/board/board-member/board-member.service.ts:54](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/board/board-member/board-member.service.ts#L54) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 10 | `MIKRO-012` | [backend/src/modules/domain/board/board-member/board-member.service.ts:80](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/board/board-member/board-member.service.ts#L80) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 11 | `MIKRO-012` | [backend/src/modules/domain/board/board-member/board-member.service.ts:83](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/board/board-member/board-member.service.ts#L83) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 12 | `MIKRO-012` | [backend/src/modules/domain/board/board-member/guards/board-membership.guard.ts:48](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/board/board-member/guards/board-membership.guard.ts#L48) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 13 | `MIKRO-012` | [backend/src/modules/domain/board/board.loader.ts:14](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/board/board.loader.ts#L14) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 14 | `MIKRO-012` | [backend/src/modules/domain/board/board.service.ts:24](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/board/board.service.ts#L24) | Cannot verify @mikro-orm/core#EntityManager fields, exclude |
| 15 | `MIKRO-012` | [backend/src/modules/domain/board/board.service.ts:61](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/board/board.service.ts#L61) | Cannot verify @mikro-orm/core#EntityManager fields, exclude |
| 16 | `MIKRO-012` | [backend/src/modules/domain/board/board.service.ts:85](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/board/board.service.ts#L85) | Cannot verify @mikro-orm/core#EntityManager fields, exclude |
| 17 | `MIKRO-012` | [backend/src/modules/domain/card/card-comment/card-comment.loader.ts:13](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card-comment/card-comment.loader.ts#L13) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 18 | `MIKRO-012` | [backend/src/modules/domain/card/card-comment/card-comment.service.ts:29](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card-comment/card-comment.service.ts#L29) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 19 | `MIKRO-012` | [backend/src/modules/domain/card/card-comment/card-comment.service.ts:53](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card-comment/card-comment.service.ts#L53) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 20 | `MIKRO-012` | [backend/src/modules/domain/card/card-comment/card-comment.service.ts:68](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card-comment/card-comment.service.ts#L68) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 21 | `MIKRO-012` | [backend/src/modules/domain/card/card-history/card-history.loader.ts:13](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card-history/card-history.loader.ts#L13) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 22 | `MIKRO-012` | [backend/src/modules/domain/card/card-history/card-history.service.ts:89](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card-history/card-history.service.ts#L89) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 23 | `MIKRO-012` | [backend/src/modules/domain/card/card.loader.ts:15](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card.loader.ts#L15) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 24 | `MIKRO-012` | [backend/src/modules/domain/card/card.service.ts:38](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card.service.ts#L38) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 25 | `MIKRO-012` | [backend/src/modules/domain/card/card.service.ts:59](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card.service.ts#L59) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 26 | `MIKRO-012` | [backend/src/modules/domain/card/card.service.ts:64](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card.service.ts#L64) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 27 | `MIKRO-012` | [backend/src/modules/domain/card/card.service.ts:93](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card.service.ts#L93) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 28 | `MIKRO-012` | [backend/src/modules/domain/card/card.service.ts:151](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card.service.ts#L151) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 29 | `MIKRO-012` | [backend/src/modules/domain/card/card.service.ts:152](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card.service.ts#L152) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 30 | `MIKRO-012` | [backend/src/modules/domain/card/card.service.ts:189](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card.service.ts#L189) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 31 | `MIKRO-012` | [backend/src/modules/domain/card/card.service.ts:234](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card.service.ts#L234) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 32 | `MIKRO-012` | [backend/src/modules/domain/card/card.service.ts:235](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card.service.ts#L235) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 33 | `MIKRO-012` | [backend/src/modules/domain/card/card.service.ts:268](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card.service.ts#L268) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 34 | `MIKRO-012` | [backend/src/modules/domain/card/card.service.ts:269](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card.service.ts#L269) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 35 | `MIKRO-012` | [backend/src/modules/domain/column/column.loader.ts:13](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/column/column.loader.ts#L13) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 36 | `MIKRO-012` | [backend/src/modules/domain/column/column.service.ts:25](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/column/column.service.ts#L25) | Cannot verify @mikro-orm/core#EntityManager fields, exclude |
| 37 | `MIKRO-012` | [backend/src/modules/domain/column/column.service.ts:29](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/column/column.service.ts#L29) | Cannot verify @mikro-orm/core#EntityManager fields, exclude |
| 38 | `MIKRO-012` | [backend/src/modules/domain/column/column.service.ts:56](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/column/column.service.ts#L56) | Cannot verify @mikro-orm/core#EntityManager fields, exclude |
| 39 | `MIKRO-012` | [backend/src/modules/domain/column/column.service.ts:81](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/column/column.service.ts#L81) | Cannot verify @mikro-orm/core#EntityManager fields, exclude |
| 40 | `MIKRO-012` | [backend/src/modules/domain/column/column.service.ts:82](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/column/column.service.ts#L82) | Cannot verify @mikro-orm/core#EntityManager fields, exclude |
| 41 | `MIKRO-012` | [backend/src/modules/domain/column/column.service.ts:83](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/column/column.service.ts#L83) | Cannot verify @mikro-orm/core#EntityManager fields, exclude |
| 42 | `MIKRO-012` | [backend/src/modules/domain/column/column.service.ts:102](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/column/column.service.ts#L102) | Cannot verify @mikro-orm/core#EntityManager fields, exclude |
| 43 | `MIKRO-012` | [backend/src/modules/domain/column/column.subscriber.ts:26](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/column/column.subscriber.ts#L26) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 44 | `MIKRO-012` | [backend/src/modules/domain/notification/notification.service.ts:37](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/notification/notification.service.ts#L37) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 45 | `MIKRO-012` | [backend/src/modules/domain/notification/notification.service.ts:84](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/notification/notification.service.ts#L84) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 46 | `MIKRO-012` | [backend/src/modules/domain/notification/notification.service.ts:138](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/notification/notification.service.ts#L138) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 47 | `MIKRO-012` | [backend/src/modules/domain/notification/notification.service.ts:141](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/notification/notification.service.ts#L141) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 48 | `MIKRO-012` | [backend/src/modules/domain/tag/tag.loader.ts:16](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/tag/tag.loader.ts#L16) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 49 | `MIKRO-012` | [backend/src/modules/domain/tag/tag.loader.ts:35](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/tag/tag.loader.ts#L35) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 50 | `MIKRO-012` | [backend/src/modules/domain/tag/tag.service.ts:23](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/tag/tag.service.ts#L23) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 51 | `MIKRO-012` | [backend/src/modules/domain/tag/tag.service.ts:27](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/tag/tag.service.ts#L27) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 52 | `MIKRO-012` | [backend/src/modules/domain/tag/tag.service.ts:46](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/tag/tag.service.ts#L46) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 53 | `MIKRO-012` | [backend/src/modules/domain/tag/tag.service.ts:67](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/tag/tag.service.ts#L67) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 54 | `MIKRO-013` | [backend/src/modules/auth/user-session/user-session.service.ts:61](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/auth/user-session/user-session.service.ts#L61) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 55 | `MIKRO-013` | [backend/src/modules/auth/user-session/user-session.service.ts:65](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/auth/user-session/user-session.service.ts#L65) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 56 | `MIKRO-013` | [backend/src/modules/auth/user/user.loader.ts:16](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/auth/user/user.loader.ts#L16) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 57 | `MIKRO-013` | [backend/src/modules/auth/user/user.loader.ts:35](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/auth/user/user.loader.ts#L35) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 58 | `MIKRO-013` | [backend/src/modules/auth/user/user.loader.ts:57](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/auth/user/user.loader.ts#L57) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 59 | `MIKRO-013` | [backend/src/modules/auth/user/user.service.ts:31](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/auth/user/user.service.ts#L31) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 60 | `MIKRO-013` | [backend/src/modules/domain/board/board-member/board-member.loader.ts:15](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/board/board-member/board-member.loader.ts#L15) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 61 | `MIKRO-013` | [backend/src/modules/domain/board/board-member/board-member.loader.ts:35](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/board/board-member/board-member.loader.ts#L35) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 62 | `MIKRO-013` | [backend/src/modules/domain/board/board.service.ts:28](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/board/board.service.ts#L28) | Cannot verify @mikro-orm/core#EntityManager fields, exclude |
| 63 | `MIKRO-013` | [backend/src/modules/domain/card/card.service.ts:42](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card.service.ts#L42) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 64 | `MIKRO-013` | [backend/src/modules/domain/card/card.service.ts:48](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card.service.ts#L48) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 65 | `MIKRO-013` | [backend/src/modules/domain/card/card.service.ts:95](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card.service.ts#L95) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 66 | `MIKRO-013` | [backend/src/modules/domain/card/card.service.ts:191](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/card/card.service.ts#L191) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 67 | `MIKRO-013` | [backend/src/modules/domain/tag/tag.service.ts:19](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/modules/domain/tag/tag.service.ts#L19) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 68 | `NEST-MIKRO-001` | [backend/src/config/db.configured.ts:5](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/backend/src/config/db.configured.ts#L5) | Unresolved argument of @mikro-orm/nestjs#MikroOrmModule.forRoot |
| 69 | `VITE-007` | [frontend/vite.config.ts:7](https://github.com/EPrilipko/PureKanban/blob/a2d32e747742bfe55b097e5382d594d8071a4489/frontend/vite.config.ts#L7) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 11.1.26 | 0 | 0 | 0 | 421 |
| `@mikro-orm/core` | 7.2.0 | 0 | 15 | 67 | 0 |
| `react` | 19.2.5 | 0 | 31 | 0 | 0 |
| `@nestjs/graphql` | 13.4.2 | 0 | 0 | 0 | 19 |
| `zod` | 4.3.6 | 0 | 18 | 0 | 0 |
| `@nestjs/event-emitter` | 3.1.0 | 0 | 0 | 0 | 7 |
| `@mikro-orm/nestjs` | 7.0.2 | 0 | 0 | 1 | 5 |
| `@nestjs/jwt` | 11.0.2 | 0 | 0 | 0 | 6 |
| `@vitejs/plugin-react` | 6.0.1 | 0 | 4 | 0 | 2 |
| `graphql` | 16.13.2, 16.14.1 | 0 | 0 | 0 | 6 |
| `zustand` | 5.0.12 | 0 | 6 | 0 | 0 |
| `@nestjs/config` | 4.0.4 | 0 | 0 | 0 | 3 |
| `@nestjs/passport` | 11.0.5 | 0 | 0 | 0 | 3 |
| `react-dom` | 19.2.5 | 0 | 2 | 0 | 0 |
| `vite` | 8.0.8 | 0 | 1 | 1 | 0 |
| `@nestjs/cli` | 11.0.22 | 0 | 0 | 0 | 1 |
| `@apollo/server` | 5.5.1 | 0 | 0 | 0 | 0 |
| `@mikro-orm/postgresql` | 7.2.0 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 11.1.26 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `supertest` | 7.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **77** | **69** | **473** |

<details>
<summary>Results by rule (57 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 0 | 0 | 3 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 0 | 0 | 3 |
| [`MIKRO-003`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/entity/defineEntity.ts#L1561-L1574) | 0 | 15 | 0 | 0 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 0 | 53 | 0 |
| [`MIKRO-013`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 0 | 14 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 80 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 80 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 0 | 0 | 7 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 2 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 2 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 0 | 2 |
| [`NEST-GQL-001`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/register-enum-type.factory.ts#L50-L66) | 0 | 0 | 0 | 4 |
| [`NEST-GQL-002`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/create-union-type.factory.ts#L58-L80) | 0 | 0 | 0 | 1 |
| [`NEST-GQL-003`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/create-union-type.factory.ts#L58-L80) | 0 | 0 | 0 | 1 |
| [`NEST-GQL-004`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115) | 0 | 0 | 0 | 12 |
| [`NEST-GQL-006`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L129-L148) | 0 | 0 | 0 | 1 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 35 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 0 | 1 |
| [`NEST-MIKRO-001`](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L57-L60) | 0 | 0 | 1 | 0 |
| [`NEST-MIKRO-002`](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L83-L119) | 0 | 0 | 0 | 5 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 32 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 32 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 32 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 32 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 32 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 48 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 7 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 0 | 3 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 2 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 0 | 1 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 7 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 17 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 13 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.1 (rules cover 6.x), `@nestjs/cli` 11.0.22 (rules cover 12.x), `@nestjs/config` 4.0.4 (rules cover 12.x), `@nestjs/core` 11.1.26 (rules cover 12.x), `@nestjs/event-emitter` 3.1.0 (rules cover 12.x), `@nestjs/graphql` 13.4.2 (rules cover 14.x), `@nestjs/jwt` 11.0.2 (rules cover 12.x), `@nestjs/passport` 11.0.5 (rules cover 12.x), `@nestjs/testing` 11.1.26 (rules cover 12.x), `graphql` 16.13.2, 16.14.1 (rules cover 17.x).
- **No matching code.** The rules for `@mikro-orm/postgresql`, `cookie-parser`, `rxjs`, `supertest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 83 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/client`, `@as-integrations/express5`, `@dnd-kit/helpers`, `@dnd-kit/react`, `@eslint/eslintrc`, `@eslint/js`, `@faker-js/faker`, `@fontsource/inter`, `@graphql-codegen/cli`, `@graphql-codegen/client-preset`, `@graphql-codegen/fragment-matcher`, `@graphql-codegen/typescript`, `@graphql-codegen/typescript-operations`, `@graphql-codegen/typescript-react-apollo`, `@graphql-typed-document-node/core`, `@mantine/core`, `@mantine/form`, `@mantine/hooks`, `@mantine/modals`, `@mantine/notifications`, `@mantine/spotlight`, `@mikro-orm/cli`, `@mikro-orm/entity-generator`, `@mikro-orm/migrations`, `@mikro-orm/reflection`, `@mikro-orm/seeder`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@nestjs/schematics`, `@tabler/icons-react`, `@types/bcrypt`, `@types/cookie-parser`, `@types/express`, `@types/jest`, `@types/lodash`, `@types/node`, `@types/passport-jwt`, `@types/passport-local`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/uuid`, `bcrypt`, `class-validator`, `clsx`, `dataloader`, `dayjs`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `graphql-scalars`, `graphql-subscriptions`, `graphql-ws`, `jest`, `lexorank`, `lodash`, `mikro-orm`, `nanoid`, `passport-jwt`, `passport-local`, `postcss`, `postcss-preset-mantine`, `postcss-simple-vars`, `prettier`, `react-router-dom`, `react-virtuoso`, `react-window`, `reflect-metadata`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tsx`, `typescript`, `typescript-eslint`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/EPrilipko/PureKanban.git
cd PureKanban
git checkout a2d32e747742bfe55b097e5382d594d8071a4489
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# aleksilassila/reiverr

The scan reported no problems. 242 of the 922 checks stayed open.

| | |
|---|---|
| Project | [aleksilassila/reiverr](https://github.com/aleksilassila/reiverr), "Reiverr - A media server application" |
| Commit | [`5923207`](https://github.com/aleksilassila/reiverr/tree/5923207efa3a537f1c9b6eec6364ad884ce1d06e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 256 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 922 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 651 | The code follows the rule |
| Open | 242 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 29 | The rule does not concern this place or the installed version |
| **Total** | **922** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aleksilassila__reiverr.csv](aleksilassila__reiverr.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 183 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 37 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 22 | Another function builds it. |
| **Total** | **242** | |

<details>
<summary>All 242 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [backend/src/metadata/tmdb/tmdb.controller.ts:70](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/tmdb/tmdb.controller.ts#L70) | Cannot verify axios#default baseUrl, withXsrfToken |
| 2 | `AXIOS-005` | [backend/src/metadata/tmdb/tmdb.v3.openapi.ts:77](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/tmdb/tmdb.v3.openapi.ts#L77) | Cannot verify axios#default.create baseUrl, withXsrfToken |
| 3 | `AXIOS-005` | [frontend/src/lib/apis/reiverr/reiverr.openapi.ts:1880](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/frontend/src/lib/apis/reiverr/reiverr.openapi.ts#L1880) | Cannot verify axios#default.create baseUrl, withXsrfToken |
| 4 | `AXIOS-005` | [frontend/src/lib/apis/tmdb/tmdb-v3.openapi.ts:16144](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/frontend/src/lib/apis/tmdb/tmdb-v3.openapi.ts#L16144) | Cannot verify axios#default.create baseUrl, withXsrfToken |
| 5 | `AXIOS-005` | [frontend/src/lib/apis/tmdb/tmdb-v4.openapi.ts:1062](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/frontend/src/lib/apis/tmdb/tmdb-v4.openapi.ts#L1062) | Cannot verify axios#default.create baseUrl, withXsrfToken |
| 6 | `AXIOS-008` | [backend/src/metadata/tmdb/tmdb.controller.ts:70](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/tmdb/tmdb.controller.ts#L70) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 7 | `AXIOS-008` | [backend/src/metadata/tmdb/tmdb.v3.openapi.ts:77](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/tmdb/tmdb.v3.openapi.ts#L77) | Cannot verify axios#default.create transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercep |
| 8 | `AXIOS-008` | [frontend/src/lib/apis/reiverr/reiverr.openapi.ts:1880](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/frontend/src/lib/apis/reiverr/reiverr.openapi.ts#L1880) | Cannot verify axios#default.create transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercep |
| 9 | `AXIOS-008` | [frontend/src/lib/apis/tmdb/tmdb-v3.openapi.ts:16144](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/frontend/src/lib/apis/tmdb/tmdb-v3.openapi.ts#L16144) | Cannot verify axios#default.create transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercep |
| 10 | `AXIOS-008` | [frontend/src/lib/apis/tmdb/tmdb-v4.openapi.ts:1062](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/frontend/src/lib/apis/tmdb/tmdb-v4.openapi.ts#L1062) | Cannot verify axios#default.create transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercep |
| 11 | `AXIOS-011` | [backend/src/metadata/tmdb/tmdb.controller.ts:70](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/tmdb/tmdb.controller.ts#L70) | Cannot verify axios#default validateStatus |
| 12 | `AXIOS-011` | [backend/src/metadata/tmdb/tmdb.v3.openapi.ts:77](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/tmdb/tmdb.v3.openapi.ts#L77) | Cannot verify axios#default.create validateStatus |
| 13 | `AXIOS-011` | [frontend/src/lib/apis/reiverr/reiverr.openapi.ts:1880](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/frontend/src/lib/apis/reiverr/reiverr.openapi.ts#L1880) | Cannot verify axios#default.create validateStatus |
| 14 | `AXIOS-011` | [frontend/src/lib/apis/tmdb/tmdb-v3.openapi.ts:16144](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/frontend/src/lib/apis/tmdb/tmdb-v3.openapi.ts#L16144) | Cannot verify axios#default.create validateStatus |
| 15 | `AXIOS-011` | [frontend/src/lib/apis/tmdb/tmdb-v4.openapi.ts:1062](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/frontend/src/lib/apis/tmdb/tmdb-v4.openapi.ts#L1062) | Cannot verify axios#default.create validateStatus |
| 16 | `MIKRO-004` | [backend/src/downloads/downloads.service.spec.ts:97](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.spec.ts#L97) | Unresolved argument of @mikro-orm/core#RequestContext.create |
| 17 | `MIKRO-004` | [backend/src/library/fulfilment.service.spec.ts:158](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.spec.ts#L158) | Unresolved argument of @mikro-orm/core#RequestContext.create |
| 18 | `MIKRO-004` | [backend/src/requests/requests.service.spec.ts:36](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.service.spec.ts#L36) | Unresolved argument of @mikro-orm/core#RequestContext.create |
| 19 | `MIKRO-004` | [backend/src/user-data/play-states.service.spec.ts:26](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/user-data/play-states.service.spec.ts#L26) | Unresolved argument of @mikro-orm/core#RequestContext.create |
| 20 | `MIKRO-004` | [backend/src/user-data/title-state.service.spec.ts:41](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/user-data/title-state.service.spec.ts#L41) | Unresolved argument of @mikro-orm/core#RequestContext.create |
| 21 | `MIKRO-004` | [backend/test/library-fixture.ts:119](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/test/library-fixture.ts#L119) | Unresolved argument of @mikro-orm/core#RequestContext.create |
| 22 | `MIKRO-012` | [backend/src/catalog/catalog.service.spec.ts:666](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.service.spec.ts#L666) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 23 | `MIKRO-012` | [backend/src/catalog/catalog.service.spec.ts:689](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.service.spec.ts#L689) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 24 | `MIKRO-012` | [backend/src/catalog/catalog.service.ts:314](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.service.ts#L314) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 25 | `MIKRO-012` | [backend/src/catalog/catalog.service.ts:321](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.service.ts#L321) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 26 | `MIKRO-012` | [backend/src/catalog/catalog.service.ts:488](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.service.ts#L488) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 27 | `MIKRO-012` | [backend/src/downloads/downloads.service.spec.ts:107](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.spec.ts#L107) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 28 | `MIKRO-012` | [backend/src/downloads/downloads.service.spec.ts:124](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.spec.ts#L124) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 29 | `MIKRO-012` | [backend/src/downloads/downloads.service.spec.ts:160](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.spec.ts#L160) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 30 | `MIKRO-012` | [backend/src/downloads/downloads.service.spec.ts:206](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.spec.ts#L206) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 31 | `MIKRO-012` | [backend/src/downloads/downloads.service.spec.ts:264](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.spec.ts#L264) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 32 | `MIKRO-012` | [backend/src/downloads/downloads.service.spec.ts:398](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.spec.ts#L398) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 33 | `MIKRO-012` | [backend/src/downloads/downloads.service.spec.ts:410](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.spec.ts#L410) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 34 | `MIKRO-012` | [backend/src/downloads/downloads.service.ts:203](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.ts#L203) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 35 | `MIKRO-012` | [backend/src/downloads/downloads.service.ts:253](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.ts#L253) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 36 | `MIKRO-012` | [backend/src/downloads/downloads.service.ts:292](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.ts#L292) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 37 | `MIKRO-012` | [backend/src/downloads/downloads.service.ts:312](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.ts#L312) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 38 | `MIKRO-012` | [backend/src/downloads/downloads.service.ts:318](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.ts#L318) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 39 | `MIKRO-012` | [backend/src/downloads/downloads.service.ts:334](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.ts#L334) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 40 | `MIKRO-012` | [backend/src/downloads/downloads.service.ts:339](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.ts#L339) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 41 | `MIKRO-012` | [backend/src/downloads/downloads.service.ts:359](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.ts#L359) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 42 | `MIKRO-012` | [backend/src/downloads/downloads.service.ts:363](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.ts#L363) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 43 | `MIKRO-012` | [backend/src/downloads/downloads.service.ts:379](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.ts#L379) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 44 | `MIKRO-012` | [backend/src/downloads/downloads.service.ts:412](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.ts#L412) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 45 | `MIKRO-012` | [backend/src/downloads/downloads.service.ts:424](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.ts#L424) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 46 | `MIKRO-012` | [backend/src/jobs/jobs.service.spec.ts:18](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/jobs/jobs.service.spec.ts#L18) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 47 | `MIKRO-012` | [backend/src/jobs/jobs.service.ts:228](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/jobs/jobs.service.ts#L228) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 48 | `MIKRO-012` | [backend/src/jobs/jobs.service.ts:279](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/jobs/jobs.service.ts#L279) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 49 | `MIKRO-012` | [backend/src/library/deletion.service.spec.ts:42](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/deletion.service.spec.ts#L42) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 50 | `MIKRO-012` | [backend/src/library/deletion.service.spec.ts:103](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/deletion.service.spec.ts#L103) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 51 | `MIKRO-012` | [backend/src/library/deletion.service.spec.ts:140](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/deletion.service.spec.ts#L140) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 52 | `MIKRO-012` | [backend/src/library/deletion.service.ts:313](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/deletion.service.ts#L313) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 53 | `MIKRO-012` | [backend/src/library/deletion.service.ts:321](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/deletion.service.ts#L321) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 54 | `MIKRO-012` | [backend/src/library/fulfilment.service.spec.ts:399](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.spec.ts#L399) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 55 | `MIKRO-012` | [backend/src/library/fulfilment.service.spec.ts:404](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.spec.ts#L404) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 56 | `MIKRO-012` | [backend/src/library/fulfilment.service.spec.ts:405](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.spec.ts#L405) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 57 | `MIKRO-012` | [backend/src/library/fulfilment.service.spec.ts:406](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.spec.ts#L406) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 58 | `MIKRO-012` | [backend/src/library/fulfilment.service.spec.ts:462](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.spec.ts#L462) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 59 | `MIKRO-012` | [backend/src/library/fulfilment.service.spec.ts:464](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.spec.ts#L464) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 60 | `MIKRO-012` | [backend/src/library/fulfilment.service.spec.ts:493](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.spec.ts#L493) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 61 | `MIKRO-012` | [backend/src/library/fulfilment.service.spec.ts:545](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.spec.ts#L545) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 62 | `MIKRO-012` | [backend/src/library/fulfilment.service.spec.ts:641](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.spec.ts#L641) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 63 | `MIKRO-012` | [backend/src/library/fulfilment.service.spec.ts:663](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.spec.ts#L663) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 64 | `MIKRO-012` | [backend/src/library/fulfilment.service.spec.ts:686](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.spec.ts#L686) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 65 | `MIKRO-012` | [backend/src/library/fulfilment.service.spec.ts:755](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.spec.ts#L755) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 66 | `MIKRO-012` | [backend/src/library/fulfilment.service.spec.ts:774](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.spec.ts#L774) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 67 | `MIKRO-012` | [backend/src/library/fulfilment.service.spec.ts:817](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.spec.ts#L817) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 68 | `MIKRO-012` | [backend/src/library/fulfilment.service.spec.ts:872](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.spec.ts#L872) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 69 | `MIKRO-012` | [backend/src/library/fulfilment.service.spec.ts:897](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.spec.ts#L897) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 70 | `MIKRO-012` | [backend/src/library/fulfilment.service.spec.ts:962](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.spec.ts#L962) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 71 | `MIKRO-012` | [backend/src/library/fulfilment.service.spec.ts:1108](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.spec.ts#L1108) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 72 | `MIKRO-012` | [backend/src/library/fulfilment.service.spec.ts:1130](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.spec.ts#L1130) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 73 | `MIKRO-012` | [backend/src/library/fulfilment.service.ts:139](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.ts#L139) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 74 | `MIKRO-012` | [backend/src/library/fulfilment.service.ts:359](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.ts#L359) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 75 | `MIKRO-012` | [backend/src/library/fulfilment.service.ts:452](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.ts#L452) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 76 | `MIKRO-012` | [backend/src/library/fulfilment.service.ts:466](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.ts#L466) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 77 | `MIKRO-012` | [backend/src/library/import.service.ts:260](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/import.service.ts#L260) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 78 | `MIKRO-012` | [backend/src/library/import.service.ts:272](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/import.service.ts#L272) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 79 | `MIKRO-012` | [backend/src/library/library.service.ts:253](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/library.service.ts#L253) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 80 | `MIKRO-012` | [backend/src/library/library.service.ts:326](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/library.service.ts#L326) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 81 | `MIKRO-012` | [backend/src/library/library.service.ts:338](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/library.service.ts#L338) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 82 | `MIKRO-012` | [backend/src/library/library.service.ts:346](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/library.service.ts#L346) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 83 | `MIKRO-012` | [backend/src/library/library.service.ts:351](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/library.service.ts#L351) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 84 | `MIKRO-012` | [backend/src/library/scan.service.spec.ts:58](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/scan.service.spec.ts#L58) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 85 | `MIKRO-012` | [backend/src/library/scan.service.spec.ts:402](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/scan.service.spec.ts#L402) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 86 | `MIKRO-012` | [backend/src/library/status.service.ts:53](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/status.service.ts#L53) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 87 | `MIKRO-012` | [backend/src/library/status.service.ts:90](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/status.service.ts#L90) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 88 | `MIKRO-012` | [backend/src/library/status.service.ts:107](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/status.service.ts#L107) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 89 | `MIKRO-012` | [backend/src/library/storage.service.ts:99](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/storage.service.ts#L99) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 90 | `MIKRO-012` | [backend/src/library/storage.service.ts:104](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/storage.service.ts#L104) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 91 | `MIKRO-012` | [backend/src/metadata/metadata.service.ts:172](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/metadata.service.ts#L172) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 92 | `MIKRO-012` | [backend/src/metadata/metadata.service.ts:180](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/metadata.service.ts#L180) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 93 | `MIKRO-012` | [backend/src/metadata/metadata.service.ts:196](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/metadata.service.ts#L196) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 94 | `MIKRO-012` | [backend/src/metadata/metadata.service.ts:254](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/metadata.service.ts#L254) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 95 | `MIKRO-012` | [backend/src/metadata/metadata.service.ts:274](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/metadata.service.ts#L274) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 96 | `MIKRO-012` | [backend/src/requests/request-sources.service.ts:133](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/request-sources.service.ts#L133) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 97 | `MIKRO-012` | [backend/src/requests/requests.service.spec.ts:122](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.service.spec.ts#L122) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 98 | `MIKRO-012` | [backend/src/requests/requests.service.spec.ts:169](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.service.spec.ts#L169) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 99 | `MIKRO-012` | [backend/src/requests/requests.service.spec.ts:194](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.service.spec.ts#L194) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 100 | `MIKRO-012` | [backend/src/requests/requests.service.spec.ts:197](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.service.spec.ts#L197) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 101 | `MIKRO-012` | [backend/src/requests/requests.service.spec.ts:207](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.service.spec.ts#L207) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 102 | `MIKRO-012` | [backend/src/requests/requests.service.spec.ts:714](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.service.spec.ts#L714) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 103 | `MIKRO-012` | [backend/src/requests/requests.service.spec.ts:742](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.service.spec.ts#L742) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 104 | `MIKRO-012` | [backend/src/requests/requests.service.ts:115](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.service.ts#L115) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 105 | `MIKRO-012` | [backend/src/requests/requests.service.ts:116](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.service.ts#L116) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 106 | `MIKRO-012` | [backend/src/requests/requests.service.ts:229](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.service.ts#L229) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 107 | `MIKRO-012` | [backend/src/requests/requests.service.ts:232](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.service.ts#L232) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 108 | `MIKRO-012` | [backend/src/requests/requests.service.ts:258](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.service.ts#L258) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 109 | `MIKRO-012` | [backend/src/requests/requests.service.ts:279](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.service.ts#L279) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 110 | `MIKRO-012` | [backend/src/requests/requests.service.ts:554](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.service.ts#L554) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 111 | `MIKRO-012` | [backend/src/requests/requests.service.ts:613](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.service.ts#L613) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 112 | `MIKRO-012` | [backend/src/requests/requests.service.ts:657](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.service.ts#L657) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 113 | `MIKRO-012` | [backend/src/requests/requests.service.ts:665](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.service.ts#L665) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 114 | `MIKRO-012` | [backend/src/requests/requests.service.ts:677](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.service.ts#L677) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 115 | `MIKRO-012` | [backend/src/server-log/server-log.service.spec.ts:25](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/server-log/server-log.service.spec.ts#L25) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 116 | `MIKRO-012` | [backend/src/server-log/server-log.service.spec.ts:43](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/server-log/server-log.service.spec.ts#L43) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 117 | `MIKRO-012` | [backend/src/server-log/server-log.service.spec.ts:62](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/server-log/server-log.service.spec.ts#L62) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 118 | `MIKRO-012` | [backend/src/server-log/server-log.service.ts:34](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/server-log/server-log.service.ts#L34) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 119 | `MIKRO-012` | [backend/src/server-log/server-log.service.ts:121](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/server-log/server-log.service.ts#L121) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 120 | `MIKRO-012` | [backend/src/settings/settings.service.ts:24](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/settings/settings.service.ts#L24) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 121 | `MIKRO-012` | [backend/src/user-data/play-states.service.spec.ts:102](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/user-data/play-states.service.spec.ts#L102) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 122 | `MIKRO-012` | [backend/src/user-data/play-states.service.spec.ts:126](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/user-data/play-states.service.spec.ts#L126) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 123 | `MIKRO-012` | [backend/src/user-data/play-states.service.spec.ts:187](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/user-data/play-states.service.spec.ts#L187) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 124 | `MIKRO-012` | [backend/src/user-data/play-states.service.spec.ts:204](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/user-data/play-states.service.spec.ts#L204) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 125 | `MIKRO-012` | [backend/src/user-data/play-states.service.ts:103](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/user-data/play-states.service.ts#L103) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 126 | `MIKRO-012` | [backend/src/user-data/title-state.service.spec.ts:60](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/user-data/title-state.service.spec.ts#L60) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 127 | `MIKRO-012` | [backend/src/user-data/title-state.service.ts:142](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/user-data/title-state.service.ts#L142) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 128 | `MIKRO-012` | [backend/src/user-data/title-state.service.ts:151](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/user-data/title-state.service.ts#L151) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 129 | `MIKRO-012` | [backend/src/users/users.service.ts:43](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/users/users.service.ts#L43) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 130 | `MIKRO-013` | [backend/src/settings/settings.service.ts:85](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/settings/settings.service.ts#L85) | Cannot verify @mikro-orm/sqlite#EntityManager fields, exclude |
| 131 | `NEST-ASYNC-CONTEXT-001` | [backend/src/events/events.service.ts:36](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/events/events.service.ts#L36) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 132 | `NEST-ASYNC-CONTEXT-001` | [backend/src/events/events.service.ts:46](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/events/events.service.ts#L46) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 133 | `NEST-DI-002` | [backend/src/main.ts:32](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/main.ts#L32) | Unresolved lookup lifetime |
| 134 | `NEST-DI-003` | [backend/src/main.ts:32](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/main.ts#L32) | Unresolved lookup lifetime |
| 135 | `NEST-DI-006` | [backend/src/app.service.ts:21](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/app.service.ts#L21) | Unsupported or implicit key |
| 136 | `NEST-DI-006` | [backend/src/auth/auth.service.ts:15](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/auth/auth.service.ts#L15) | Unsupported or implicit key |
| 137 | `NEST-DI-006` | [backend/src/catalog/catalog.service.ts:71](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.service.ts#L71) | Unsupported or implicit key |
| 138 | `NEST-DI-006` | [backend/src/downloads/downloads.service.ts:136](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.service.ts#L136) | Unsupported or implicit key |
| 139 | `NEST-DI-006` | [backend/src/downloads/torrent-runtime.ts:43](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/torrent-runtime.ts#L43) | Unsupported or implicit key |
| 140 | `NEST-DI-006` | [backend/src/jobs/jobs.service.ts:69](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/jobs/jobs.service.ts#L69) | Unsupported or implicit key |
| 141 | `NEST-DI-006` | [backend/src/library/deletion.service.ts:54](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/deletion.service.ts#L54) | Unsupported or implicit key |
| 142 | `NEST-DI-006` | [backend/src/library/fulfilment.service.ts:70](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/fulfilment.service.ts#L70) | Unsupported or implicit key |
| 143 | `NEST-DI-006` | [backend/src/library/import.service.ts:66](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/import.service.ts#L66) | Unsupported or implicit key |
| 144 | `NEST-DI-006` | [backend/src/library/library.service.ts:79](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/library.service.ts#L79) | Unsupported or implicit key |
| 145 | `NEST-DI-006` | [backend/src/library/scan.service.ts:54](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/scan.service.ts#L54) | Unsupported or implicit key |
| 146 | `NEST-DI-006` | [backend/src/library/status.service.ts:36](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/status.service.ts#L36) | Unsupported or implicit key |
| 147 | `NEST-DI-006` | [backend/src/library/storage.service.ts:26](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/storage.service.ts#L26) | Unsupported or implicit key |
| 148 | `NEST-DI-006` | [backend/src/metadata/metadata.service.ts:23](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/metadata.service.ts#L23) | Unsupported or implicit key |
| 149 | `NEST-DI-006` | [backend/src/metadata/metadata.service.ts:26](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/metadata.service.ts#L26) | Unsupported or implicit key |
| 150 | `NEST-DI-006` | [backend/src/metadata/metadata.service.ts:29](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/metadata.service.ts#L29) | Unsupported or implicit key |
| 151 | `NEST-DI-006` | [backend/src/metadata/tmdb/tmdb.controller.ts:25](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/tmdb/tmdb.controller.ts#L25) | unavailable value CACHE_MANAGER at backend/src/metadata/tmdb/tmdb.controller.ts:25 |
| 152 | `NEST-DI-006` | [backend/src/requests/request-sources.service.ts:26](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/request-sources.service.ts#L26) | Unsupported or implicit key |
| 153 | `NEST-DI-006` | [backend/src/requests/requests.service.ts:88](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.service.ts#L88) | Unsupported or implicit key |
| 154 | `NEST-DI-006` | [backend/src/server-log/server-log.service.ts:25](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/server-log/server-log.service.ts#L25) | Unsupported or implicit key |
| 155 | `NEST-DI-006` | [backend/src/settings/settings.service.ts:14](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/settings/settings.service.ts#L14) | Unsupported or implicit key |
| 156 | `NEST-DI-006` | [backend/src/user-data/play-states.service.ts:14](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/user-data/play-states.service.ts#L14) | Unsupported or implicit key |
| 157 | `NEST-DI-006` | [backend/src/user-data/play-states.service.ts:16](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/user-data/play-states.service.ts#L16) | Unsupported or implicit key |
| 158 | `NEST-DI-006` | [backend/src/user-data/title-state.service.ts:24](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/user-data/title-state.service.ts#L24) | Unsupported or implicit key |
| 159 | `NEST-DI-006` | [backend/src/user-data/title-state.service.ts:26](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/user-data/title-state.service.ts#L26) | Unsupported or implicit key |
| 160 | `NEST-DI-006` | [backend/src/users/users.service.ts:20](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/users/users.service.ts#L20) | Unsupported or implicit key |
| 161 | `NEST-DI-006` | [backend/src/users/users.service.ts:22](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/users/users.service.ts#L22) | Unsupported or implicit key |
| 162 | `NEST-DI-009` | [backend/src/metadata/tmdb/tmdb.controller.ts:25](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/tmdb/tmdb.controller.ts#L25) | unavailable value CACHE_MANAGER at backend/src/metadata/tmdb/tmdb.controller.ts:25 |
| 163 | `NEST-JWT-001` | [backend/src/auth/auth.service.ts:42](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/auth/auth.service.ts#L42) | Unresolved payload or options |
| 164 | `NEST-JWT-006` | [backend/src/auth/auth.module.ts:11](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/auth/auth.module.ts#L11) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 165 | `NEST-LIFE-001` | [backend/src/main.ts:36](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/main.ts#L36) | Unresolved call to enableShutdownHooks |
| 166 | `NEST-MIKRO-001` | [backend/src/app.module.ts:29](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/app.module.ts#L29) | Unresolved argument of @mikro-orm/nestjs#MikroOrmModule.forRoot |
| 167 | `NEST-MOD-001` | [backend/src/app.module.ts:28](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/app.module.ts#L28) | Unresolved import marker |
| 168 | `NEST-MOD-001` | [backend/src/app.module.ts:29](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/app.module.ts#L29) | Unresolved import marker |
| 169 | `NEST-MOD-001` | [backend/src/app.module.ts:32](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/app.module.ts#L32) | Unresolved import marker |
| 170 | `NEST-MOD-001` | [backend/src/auth/auth.module.ts:11](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/auth/auth.module.ts#L11) | Unresolved import marker |
| 171 | `NEST-MOD-001` | [backend/src/downloads/downloads.module.ts:17](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.module.ts#L17) | Unresolved import marker |
| 172 | `NEST-MOD-001` | [backend/src/library/library.module.ts:26](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/library.module.ts#L26) | Unresolved import marker |
| 173 | `NEST-MOD-001` | [backend/src/metadata/metadata.module.ts:14](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/metadata.module.ts#L14) | Unresolved import marker |
| 174 | `NEST-MOD-001` | [backend/src/metadata/metadata.module.ts:15](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/metadata.module.ts#L15) | Unresolved import marker |
| 175 | `NEST-MOD-001` | [backend/src/requests/requests.module.ts:16](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.module.ts#L16) | Unresolved import marker |
| 176 | `NEST-MOD-001` | [backend/src/user-data/user-data.module.ts:13](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/user-data/user-data.module.ts#L13) | Unresolved import marker |
| 177 | `NEST-MOD-001` | [backend/src/users/users.module.ts:14](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/users/users.module.ts#L14) | Unresolved import marker |
| 178 | `NEST-MOD-002` | [backend/src/app.module.ts:28](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/app.module.ts#L28) | Unresolved import marker |
| 179 | `NEST-MOD-002` | [backend/src/app.module.ts:29](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/app.module.ts#L29) | Unresolved import marker |
| 180 | `NEST-MOD-002` | [backend/src/app.module.ts:32](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/app.module.ts#L32) | Unresolved import marker |
| 181 | `NEST-MOD-002` | [backend/src/auth/auth.module.ts:11](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/auth/auth.module.ts#L11) | Unresolved import marker |
| 182 | `NEST-MOD-002` | [backend/src/downloads/downloads.module.ts:17](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.module.ts#L17) | Unresolved import marker |
| 183 | `NEST-MOD-002` | [backend/src/library/library.module.ts:26](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/library.module.ts#L26) | Unresolved import marker |
| 184 | `NEST-MOD-002` | [backend/src/metadata/metadata.module.ts:14](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/metadata.module.ts#L14) | Unresolved import marker |
| 185 | `NEST-MOD-002` | [backend/src/metadata/metadata.module.ts:15](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/metadata.module.ts#L15) | Unresolved import marker |
| 186 | `NEST-MOD-002` | [backend/src/requests/requests.module.ts:16](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.module.ts#L16) | Unresolved import marker |
| 187 | `NEST-MOD-002` | [backend/src/user-data/user-data.module.ts:13](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/user-data/user-data.module.ts#L13) | Unresolved import marker |
| 188 | `NEST-MOD-002` | [backend/src/users/users.module.ts:14](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/users/users.module.ts#L14) | Unresolved import marker |
| 189 | `NEST-MOD-003` | [backend/src/app.module.ts:28](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/app.module.ts#L28) | Unresolved import marker |
| 190 | `NEST-MOD-003` | [backend/src/app.module.ts:29](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/app.module.ts#L29) | Unresolved import marker |
| 191 | `NEST-MOD-003` | [backend/src/app.module.ts:32](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/app.module.ts#L32) | Unresolved import marker |
| 192 | `NEST-MOD-003` | [backend/src/auth/auth.module.ts:11](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/auth/auth.module.ts#L11) | Unresolved import marker |
| 193 | `NEST-MOD-003` | [backend/src/downloads/downloads.module.ts:17](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.module.ts#L17) | Unresolved import marker |
| 194 | `NEST-MOD-003` | [backend/src/library/library.module.ts:26](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/library.module.ts#L26) | Unresolved import marker |
| 195 | `NEST-MOD-003` | [backend/src/metadata/metadata.module.ts:14](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/metadata.module.ts#L14) | Unresolved import marker |
| 196 | `NEST-MOD-003` | [backend/src/metadata/metadata.module.ts:15](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/metadata.module.ts#L15) | Unresolved import marker |
| 197 | `NEST-MOD-003` | [backend/src/requests/requests.module.ts:16](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.module.ts#L16) | Unresolved import marker |
| 198 | `NEST-MOD-003` | [backend/src/user-data/user-data.module.ts:13](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/user-data/user-data.module.ts#L13) | Unresolved import marker |
| 199 | `NEST-MOD-003` | [backend/src/users/users.module.ts:14](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/users/users.module.ts#L14) | Unresolved import marker |
| 200 | `NEST-MOD-004` | [backend/src/app.module.ts:28](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/app.module.ts#L28) | Unresolved collection entry |
| 201 | `NEST-MOD-004` | [backend/src/app.module.ts:29](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/app.module.ts#L29) | Unresolved collection entry |
| 202 | `NEST-MOD-004` | [backend/src/app.module.ts:32](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/app.module.ts#L32) | Unresolved collection entry |
| 203 | `NEST-MOD-004` | [backend/src/auth/auth.module.ts:11](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/auth/auth.module.ts#L11) | Unresolved collection entry |
| 204 | `NEST-MOD-004` | [backend/src/downloads/downloads.module.ts:17](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.module.ts#L17) | Unresolved collection entry |
| 205 | `NEST-MOD-004` | [backend/src/library/library.module.ts:26](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/library.module.ts#L26) | Unresolved collection entry |
| 206 | `NEST-MOD-004` | [backend/src/metadata/metadata.module.ts:14](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/metadata.module.ts#L14) | Unresolved collection entry |
| 207 | `NEST-MOD-004` | [backend/src/metadata/metadata.module.ts:15](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/metadata.module.ts#L15) | Unresolved collection entry |
| 208 | `NEST-MOD-004` | [backend/src/requests/requests.module.ts:16](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.module.ts#L16) | Unresolved collection entry |
| 209 | `NEST-MOD-004` | [backend/src/user-data/user-data.module.ts:13](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/user-data/user-data.module.ts#L13) | Unresolved collection entry |
| 210 | `NEST-MOD-004` | [backend/src/users/users.module.ts:14](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/users/users.module.ts#L14) | Unresolved collection entry |
| 211 | `NEST-MOD-005` | [backend/src/app.module.ts:28](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/app.module.ts#L28) | Unresolved collection entry |
| 212 | `NEST-MOD-005` | [backend/src/app.module.ts:29](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/app.module.ts#L29) | Unresolved collection entry |
| 213 | `NEST-MOD-005` | [backend/src/app.module.ts:32](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/app.module.ts#L32) | Unresolved collection entry |
| 214 | `NEST-MOD-005` | [backend/src/auth/auth.module.ts:11](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/auth/auth.module.ts#L11) | Unresolved collection entry |
| 215 | `NEST-MOD-005` | [backend/src/downloads/downloads.module.ts:17](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/downloads/downloads.module.ts#L17) | Unresolved collection entry |
| 216 | `NEST-MOD-005` | [backend/src/library/library.module.ts:26](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/library/library.module.ts#L26) | Unresolved collection entry |
| 217 | `NEST-MOD-005` | [backend/src/metadata/metadata.module.ts:14](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/metadata.module.ts#L14) | Unresolved collection entry |
| 218 | `NEST-MOD-005` | [backend/src/metadata/metadata.module.ts:15](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/metadata/metadata.module.ts#L15) | Unresolved collection entry |
| 219 | `NEST-MOD-005` | [backend/src/requests/requests.module.ts:16](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/requests/requests.module.ts#L16) | Unresolved collection entry |
| 220 | `NEST-MOD-005` | [backend/src/user-data/user-data.module.ts:13](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/user-data/user-data.module.ts#L13) | Unresolved collection entry |
| 221 | `NEST-MOD-005` | [backend/src/users/users.module.ts:14](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/users/users.module.ts#L14) | Unresolved collection entry |
| 222 | `NEST-OAS-006` | [backend/src/main.ts:58](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/main.ts#L58) | A condition decides whether @nestjs/swagger#SwaggerModule.setup runs |
| 223 | `NEST-PIPE-003` | [backend/src/catalog/catalog.controller.ts:72](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.controller.ts#L72) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 224 | `NEST-PIPE-003` | [backend/src/catalog/catalog.controller.ts:74](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.controller.ts#L74) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 225 | `NEST-PIPE-003` | [backend/src/catalog/catalog.controller.ts:78](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.controller.ts#L78) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 226 | `NEST-PIPE-003` | [backend/src/catalog/catalog.controller.ts:81](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.controller.ts#L81) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 227 | `NEST-PIPE-003` | [backend/src/catalog/catalog.controller.ts:83](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.controller.ts#L83) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 228 | `NEST-PIPE-003` | [backend/src/catalog/catalog.controller.ts:85](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.controller.ts#L85) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 229 | `NEST-PIPE-003` | [backend/src/catalog/catalog.controller.ts:129](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.controller.ts#L129) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 230 | `NEST-PIPE-003` | [backend/src/catalog/catalog.controller.ts:131](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.controller.ts#L131) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 231 | `NEST-PIPE-003` | [backend/src/catalog/catalog.controller.ts:133](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.controller.ts#L133) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 232 | `NEST-PIPE-003` | [backend/src/catalog/catalog.controller.ts:135](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.controller.ts#L135) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 233 | `NEST-PIPE-003` | [backend/src/catalog/catalog.controller.ts:137](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.controller.ts#L137) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 234 | `NEST-PIPE-003` | [backend/src/catalog/catalog.controller.ts:183](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.controller.ts#L183) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 235 | `NEST-PIPE-003` | [backend/src/catalog/catalog.controller.ts:185](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.controller.ts#L185) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 236 | `NEST-PIPE-003` | [backend/src/catalog/catalog.controller.ts:187](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.controller.ts#L187) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 237 | `NEST-PIPE-003` | [backend/src/catalog/catalog.controller.ts:189](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.controller.ts#L189) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 238 | `NEST-PIPE-003` | [backend/src/catalog/catalog.controller.ts:191](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/catalog/catalog.controller.ts#L191) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 239 | `NEST-PIPE-003` | [backend/src/server-log/server-log.controller.ts:34](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/server-log/server-log.controller.ts#L34) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 240 | `NEST-STATIC-002` | [backend/src/app.module.ts:32](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/src/app.module.ts#L32) | Unresolved argument of @nestjs/serve-static#ServeStaticModule.forRoot |
| 241 | `SUPERTEST-001` | [backend/test/downloads.e2e-spec.ts:186](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/backend/test/downloads.e2e-spec.ts#L186) | Unresolved argument of supertest#default |
| 242 | `SVELTE-006` | [frontend/src/main.ts:20](https://github.com/aleksilassila/reiverr/blob/5923207efa3a537f1c9b6eec6364ad884ce1d06e/frontend/src/main.ts#L20) | Cannot verify svelte#mount target, anchor, renderer |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.1.2 | 0 | 549 | 105 | 0 |
| `@mikro-orm/core` | 7.2.3 | 0 | 18 | 115 | 0 |
| `supertest` | 7.3.0 | 0 | 69 | 1 | 0 |
| `axios` | 1.13.2 | 0 | 7 | 15 | 1 |
| `openapi-fetch` | 0.8.2 | 0 | 0 | 0 | 19 |
| `@mikro-orm/nestjs` | 7.1.0 | 0 | 3 | 1 | 2 |
| `@nestjs/jwt` | 12.0.2 | 0 | 1 | 2 | 2 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 4 |
| `@nestjs/testing` | 12.1.2 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 12.0.2 | 0 | 0 | 1 | 1 |
| `@nestjs/cli` | 12.0.8 | 0 | 1 | 0 | 0 |
| `@nestjs/serve-static` | 12.0.0 | 0 | 0 | 1 | 0 |
| `svelte` | 5.57.3 | 0 | 0 | 1 | 0 |
| `@nestjs/cache-manager` | 12.0.0 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.2 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.6 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **651** | **242** | **29** |

<details>
<summary>Results by rule (51 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 2 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 5 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 5 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 5 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 1 | 0 | 1 |
| [`MIKRO-004`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/RequestContext.ts#L21-L33) | 0 | 17 | 6 | 0 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 1 | 108 | 0 |
| [`MIKRO-013`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 0 | 1 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 15 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 96 | 27 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 122 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 26 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 1 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 0 | 1 | 0 |
| [`NEST-MIKRO-001`](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L57-L60) | 0 | 0 | 1 | 0 |
| [`NEST-MIKRO-002`](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L83-L119) | 0 | 3 | 0 | 2 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 45 | 11 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 45 | 11 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 45 | 11 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 45 | 11 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 45 | 11 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 29 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 15 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 17 | 0 | 0 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 2 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 1 | 1 |
| [`NEST-PIPE-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/parse-enum.pipe.ts#L43-L51) | 0 | 0 | 17 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 2 | 0 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 3 | 0 | 0 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 0 | 0 | 3 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 4 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 4 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 4 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 0 | 0 | 4 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 5 | 1 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 35 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 5 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 24 | 0 | 0 |
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 3 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `openapi-fetch` 0.8.2 (rules cover 0.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/cache-manager`, `@nestjs/schedule`, `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 55 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@mikro-orm/cli`, `@mikro-orm/decorators`, `@mikro-orm/migrations`, `@mikro-orm/sqlite`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@oxc-node/core`, `@playwright/test`, `@sveltejs/vite-plugin-svelte`, `@tanstack/svelte-query`, `@tanstack/svelte-query-devtools`, `@testing-library/svelte`, `@tsconfig/svelte`, `@types/axios`, `@types/express`, `@types/node`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitejs/plugin-legacy`, `@vitest/coverage-v8`, `autoprefixer`, `cache-manager`, `classnames`, `cross-env`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-svelte`, `fast-xml-parser`, `globals`, `gsap`, `hls.js`, `jsdom`, `openapi-typescript`, `parse-torrent`, `postcss`, `prettier`, `prettier-plugin-svelte`, `prettier-plugin-tailwindcss`, `radix-icons-svelte`, `reflect-metadata`, `source-map-support`, `svelte-check`, `svelte-i18n`, `swagger-typescript-api`, `tailwind-scrollbar-hide`, `terser`, `tslib`, `typescript`, `typescript-eslint`, `vite-plugin-singlefile`, `webtorrent`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aleksilassila/reiverr.git
cd reiverr
git checkout 5923207efa3a537f1c9b6eec6364ad884ce1d06e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

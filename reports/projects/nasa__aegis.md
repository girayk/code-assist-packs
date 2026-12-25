# nasa/aegis

The scan reported no problems. 145 of the 3,017 checks stayed open.

| | |
|---|---|
| Project | [nasa/aegis](https://github.com/nasa/aegis) |
| Commit | [`10c2274`](https://github.com/nasa/aegis/tree/10c2274bb89ab452c493b19231ebace985bf965a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,189 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,017 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2,860 | The code follows the rule |
| Open | 145 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 12 | The rule does not concern this place or the installed version |
| **Total** | **3,017** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nasa__aegis.csv.gz](nasa__aegis.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 76 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 69 | It is added in a way that the source does not show completely. |
| **Total** | **145** | |

<details>
<summary>All 145 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [src/server/express/restApi.ts:71](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L71) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [src/server/express/restApi.ts:74](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L74) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [src/server/express/restApi.ts:107](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L107) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [src/server/express/restApi.ts:108](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L108) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [src/server/express/restApi.ts:109](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L109) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [src/server/express/restApi.ts:110](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L110) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [src/server/express/restApi.ts:111](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L111) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [src/server/express/restApi.ts:112](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L112) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [src/server/express/restApi.ts:113](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L113) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-005` | [src/server/express/restApi.ts:114](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L114) | Unresolved condition argument of express#default |
| 11 | `EXPRESS-005` | [src/server/express/restApi.ts:115](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L115) | Unresolved condition argument of express#default |
| 12 | `EXPRESS-005` | [src/server/express/restApi.ts:116](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L116) | Unresolved condition argument of express#default |
| 13 | `EXPRESS-005` | [src/server/express/restApi.ts:117](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L117) | Unresolved condition argument of express#default |
| 14 | `EXPRESS-005` | [src/server/express/restApi.ts:118](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L118) | Unresolved condition argument of express#default |
| 15 | `EXPRESS-005` | [src/server/express/restApi.ts:119](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L119) | Unresolved condition argument of express#default |
| 16 | `EXPRESS-005` | [src/server/express/restApi.ts:120](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L120) | Unresolved condition argument of express#default |
| 17 | `EXPRESS-005` | [src/server/express/restApi.ts:121](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L121) | Unresolved condition argument of express#default |
| 18 | `EXPRESS-005` | [src/server/express/restApi.ts:122](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L122) | Unresolved condition argument of express#default |
| 19 | `EXPRESS-005` | [src/server/express/restApi.ts:123](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L123) | Unresolved condition argument of express#default |
| 20 | `EXPRESS-005` | [src/server/express/restApi.ts:124](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L124) | Unresolved condition argument of express#default |
| 21 | `EXPRESS-005` | [src/server/express/restApi.ts:125](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L125) | Unresolved condition argument of express#default |
| 22 | `EXPRESS-005` | [src/server/express/restApi.ts:126](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L126) | Unresolved condition argument of express#default |
| 23 | `EXPRESS-005` | [src/server/express/restApi.ts:127](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L127) | Unresolved condition argument of express#default |
| 24 | `EXPRESS-005` | [src/server/express/restApi.ts:128](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L128) | Unresolved condition argument of express#default |
| 25 | `EXPRESS-005` | [src/server/express/restApi.ts:129](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L129) | Unresolved condition argument of express#default |
| 26 | `EXPRESS-005` | [src/server/express/restApi.ts:130](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L130) | Unresolved condition argument of express#default |
| 27 | `EXPRESS-005` | [src/server/express/restApi.ts:133](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L133) | Unresolved condition argument of express#default |
| 28 | `EXPRESS-005` | [src/server/express/restApi.ts:136](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L136) | Unresolved condition argument of express#default |
| 29 | `EXPRESS-005` | [src/server/express/restApi.ts:137](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L137) | Unresolved condition argument of express#default |
| 30 | `EXPRESS-005` | [src/server/express/restApi.ts:138](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L138) | Unresolved condition argument of express#default |
| 31 | `EXPRESS-005` | [src/server/express/restApi.ts:139](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L139) | Unresolved condition argument of express#default |
| 32 | `EXPRESS-005` | [src/server/express/restApi.ts:140](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L140) | Unresolved condition argument of express#default |
| 33 | `EXPRESS-005` | [src/server/express/restApi.ts:143](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/restApi.ts#L143) | Unresolved condition argument of express#default |
| 34 | `EXPRESS-005` | [src/tests/vitest/express/metrics.test.ts:8](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/tests/vitest/express/metrics.test.ts#L8) | Unresolved condition argument of express#default |
| 35 | `EXPRESS-005` | [src/tests/vitest/express/missionDupStream.test.ts:42](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/tests/vitest/express/missionDupStream.test.ts#L42) | Unresolved condition argument of express#default |
| 36 | `EXPRESS-005` | [src/tests/vitest/express/missionSettings.test.ts:31](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/tests/vitest/express/missionSettings.test.ts#L31) | Unresolved condition argument of express#default |
| 37 | `EXPRESS-005` | [src/tests/vitest/express/missionSettings.test.ts:32](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/tests/vitest/express/missionSettings.test.ts#L32) | Unresolved condition argument of express#default |
| 38 | `EXPRESS-005` | [src/tests/vitest/express/terrainProfile.test.ts:68](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/tests/vitest/express/terrainProfile.test.ts#L68) | Unresolved condition argument of express#default |
| 39 | `EXPRESS-007` | [src/server/express/routes/appUsers.ts:142](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/appUsers.ts#L142) | A condition decides whether express#default.Router runs |
| 40 | `EXPRESS-007` | [src/server/express/routes/appUsers.ts:162](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/appUsers.ts#L162) | A condition decides whether express#default.Router runs |
| 41 | `EXPRESS-007` | [src/server/express/routes/appUsers.ts:220](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/appUsers.ts#L220) | A condition decides whether express#default.Router runs |
| 42 | `EXPRESS-007` | [src/server/express/routes/appUsers.ts:236](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/appUsers.ts#L236) | A condition decides whether express#default.Router runs |
| 43 | `EXPRESS-007` | [src/server/express/routes/auth.ts:76](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/auth.ts#L76) | A condition decides whether express#default.Router runs |
| 44 | `EXPRESS-007` | [src/server/express/routes/environmentConfig.ts:76](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/environmentConfig.ts#L76) | A condition decides whether express#default.Router runs |
| 45 | `EXPRESS-007` | [src/server/express/routes/environmentConfig.ts:118](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/environmentConfig.ts#L118) | A condition decides whether express#default.Router runs |
| 46 | `EXPRESS-007` | [src/server/express/routes/environmentConfig.ts:142](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/environmentConfig.ts#L142) | A condition decides whether express#default.Router runs |
| 47 | `EXPRESS-007` | [src/server/express/routes/external/dust.ts:77](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/external/dust.ts#L77) | A condition decides whether express#default.Router runs |
| 48 | `EXPRESS-007` | [src/server/express/routes/grid.ts:68](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/grid.ts#L68) | A condition decides whether express#default.Router runs |
| 49 | `EXPRESS-007` | [src/server/express/routes/grid.ts:131](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/grid.ts#L131) | A condition decides whether express#default.Router runs |
| 50 | `EXPRESS-007` | [src/server/express/routes/grid.ts:198](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/grid.ts#L198) | A condition decides whether express#default.Router runs |
| 51 | `EXPRESS-007` | [src/server/express/routes/grid.ts:214](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/grid.ts#L214) | A condition decides whether express#default.Router runs |
| 52 | `EXPRESS-007` | [src/server/express/routes/grid.ts:220](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/grid.ts#L220) | A condition decides whether express#default.Router runs |
| 53 | `EXPRESS-007` | [src/server/express/routes/grid.ts:271](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/grid.ts#L271) | A condition decides whether express#default.Router runs |
| 54 | `EXPRESS-007` | [src/server/express/routes/grid.ts:279](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/grid.ts#L279) | A condition decides whether express#default.Router runs |
| 55 | `EXPRESS-007` | [src/server/express/routes/grid.ts:294](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/grid.ts#L294) | A condition decides whether express#default.Router runs |
| 56 | `EXPRESS-007` | [src/server/express/routes/layer.ts:66](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/layer.ts#L66) | A condition decides whether express#default.Router runs |
| 57 | `EXPRESS-007` | [src/server/express/routes/layer.ts:117](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/layer.ts#L117) | A condition decides whether express#default.Router runs |
| 58 | `EXPRESS-007` | [src/server/express/routes/layer.ts:131](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/layer.ts#L131) | A condition decides whether express#default.Router runs |
| 59 | `EXPRESS-007` | [src/server/express/routes/layer.ts:148](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/layer.ts#L148) | A condition decides whether express#default.Router runs |
| 60 | `EXPRESS-007` | [src/server/express/routes/layer.ts:168](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/layer.ts#L168) | A condition decides whether express#default.Router runs |
| 61 | `EXPRESS-007` | [src/server/express/routes/layer.ts:221](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/layer.ts#L221) | A condition decides whether express#default.Router runs |
| 62 | `EXPRESS-007` | [src/server/express/routes/layer.ts:235](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/layer.ts#L235) | A condition decides whether express#default.Router runs |
| 63 | `EXPRESS-007` | [src/server/express/routes/layer.ts:243](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/layer.ts#L243) | A condition decides whether express#default.Router runs |
| 64 | `EXPRESS-007` | [src/server/express/routes/layer.ts:259](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/layer.ts#L259) | A condition decides whether express#default.Router runs |
| 65 | `EXPRESS-007` | [src/server/express/routes/missionAutomerge.ts:41](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionAutomerge.ts#L41) | A condition decides whether express#default.Router runs |
| 66 | `EXPRESS-007` | [src/server/express/routes/missionAutomerge.ts:62](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionAutomerge.ts#L62) | A condition decides whether express#default.Router runs |
| 67 | `EXPRESS-007` | [src/server/express/routes/missionAutomerge.ts:77](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionAutomerge.ts#L77) | A condition decides whether express#default.Router runs |
| 68 | `EXPRESS-007` | [src/server/express/routes/missionAutomerge.ts:113](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionAutomerge.ts#L113) | A condition decides whether express#default.Router runs |
| 69 | `EXPRESS-007` | [src/server/express/routes/missionAutomerge.ts:296](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionAutomerge.ts#L296) | A condition decides whether express#default.Router runs |
| 70 | `EXPRESS-007` | [src/server/express/routes/missionAutomerge.ts:301](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionAutomerge.ts#L301) | A condition decides whether express#default.Router runs |
| 71 | `EXPRESS-007` | [src/server/express/routes/missionAutomerge.ts:305](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionAutomerge.ts#L305) | A condition decides whether express#default.Router runs |
| 72 | `EXPRESS-007` | [src/server/express/routes/missionAutomerge.ts:312](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionAutomerge.ts#L312) | A condition decides whether express#default.Router runs |
| 73 | `EXPRESS-007` | [src/server/express/routes/missionAutomerge.ts:317](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionAutomerge.ts#L317) | A condition decides whether express#default.Router runs |
| 74 | `EXPRESS-007` | [src/server/express/routes/missionAutomerge.ts:327](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionAutomerge.ts#L327) | A condition decides whether express#default.Router runs |
| 75 | `EXPRESS-007` | [src/server/express/routes/missionAutomerge.ts:366](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionAutomerge.ts#L366) | A condition decides whether express#default.Router runs |
| 76 | `EXPRESS-007` | [src/server/express/routes/missionAutomerge.ts:379](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionAutomerge.ts#L379) | A condition decides whether express#default.Router runs |
| 77 | `EXPRESS-007` | [src/server/express/routes/missionAutomerge.ts:405](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionAutomerge.ts#L405) | A condition decides whether express#default.Router runs |
| 78 | `EXPRESS-007` | [src/server/express/routes/missionAutomerge.ts:461](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionAutomerge.ts#L461) | A condition decides whether express#default.Router runs |
| 79 | `EXPRESS-007` | [src/server/express/routes/missionAutomerge.ts:492](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionAutomerge.ts#L492) | A condition decides whether express#default.Router runs |
| 80 | `EXPRESS-007` | [src/server/express/routes/missionAutomerge.ts:508](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionAutomerge.ts#L508) | A condition decides whether express#default.Router runs |
| 81 | `EXPRESS-007` | [src/server/express/routes/missionCatalog.ts:40](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionCatalog.ts#L40) | A condition decides whether express#default.Router runs |
| 82 | `EXPRESS-007` | [src/server/express/routes/missionCatalog.ts:61](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionCatalog.ts#L61) | A condition decides whether express#default.Router runs |
| 83 | `EXPRESS-007` | [src/server/express/routes/missionCatalog.ts:67](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionCatalog.ts#L67) | A condition decides whether express#default.Router runs |
| 84 | `EXPRESS-007` | [src/server/express/routes/missionDup.ts:54](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionDup.ts#L54) | A condition decides whether express#default.Router runs |
| 85 | `EXPRESS-007` | [src/server/express/routes/missionDup.ts:79](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionDup.ts#L79) | Unresolved argument of express#default.Router |
| 86 | `EXPRESS-007` | [src/server/express/routes/notificationBanner.ts:46](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/notificationBanner.ts#L46) | A condition decides whether express#default.Router runs |
| 87 | `EXPRESS-007` | [src/server/express/routes/notificationBanner.ts:113](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/notificationBanner.ts#L113) | A condition decides whether express#default.Router runs |
| 88 | `EXPRESS-007` | [src/server/express/routes/notificationBanner.ts:155](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/notificationBanner.ts#L155) | A condition decides whether express#default.Router runs |
| 89 | `EXPRESS-007` | [src/server/express/routes/notificationBanner.ts:186](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/notificationBanner.ts#L186) | A condition decides whether express#default.Router runs |
| 90 | `EXPRESS-007` | [src/server/express/routes/notificationBanner.ts:194](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/notificationBanner.ts#L194) | A condition decides whether express#default.Router runs |
| 91 | `EXPRESS-007` | [src/server/express/routes/notificationBanner.ts:198](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/notificationBanner.ts#L198) | A condition decides whether express#default.Router runs |
| 92 | `EXPRESS-007` | [src/server/express/routes/notificationBanner.ts:227](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/notificationBanner.ts#L227) | A condition decides whether express#default.Router runs |
| 93 | `EXPRESS-007` | [src/server/express/routes/notificationBanner.ts:235](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/notificationBanner.ts#L235) | A condition decides whether express#default.Router runs |
| 94 | `EXPRESS-007` | [src/server/express/routes/sublayer.ts:78](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/sublayer.ts#L78) | A condition decides whether express#default.Router runs |
| 95 | `EXPRESS-007` | [src/server/express/routes/sublayer.ts:157](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/sublayer.ts#L157) | A condition decides whether express#default.Router runs |
| 96 | `EXPRESS-007` | [src/server/express/routes/sublayer.ts:171](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/sublayer.ts#L171) | A condition decides whether express#default.Router runs |
| 97 | `EXPRESS-007` | [src/server/express/routes/sublayer.ts:189](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/sublayer.ts#L189) | A condition decides whether express#default.Router runs |
| 98 | `EXPRESS-007` | [src/server/express/routes/sublayer.ts:208](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/sublayer.ts#L208) | A condition decides whether express#default.Router runs |
| 99 | `EXPRESS-007` | [src/server/express/routes/sublayer.ts:276](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/sublayer.ts#L276) | A condition decides whether express#default.Router runs |
| 100 | `EXPRESS-007` | [src/server/express/routes/sublayer.ts:290](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/sublayer.ts#L290) | A condition decides whether express#default.Router runs |
| 101 | `EXPRESS-007` | [src/server/express/routes/sublayer.ts:298](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/sublayer.ts#L298) | A condition decides whether express#default.Router runs |
| 102 | `EXPRESS-007` | [src/server/express/routes/sublayer.ts:314](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/sublayer.ts#L314) | A condition decides whether express#default.Router runs |
| 103 | `EXPRESS-007` | [src/server/express/routes/terrainProfile.ts:393](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/terrainProfile.ts#L393) | A condition decides whether express#default.Router runs |
| 104 | `EXPRESS-007` | [src/server/maestro/v2/routes/docCreate.ts:53](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/maestro/v2/routes/docCreate.ts#L53) | A condition decides whether express#default.Router runs |
| 105 | `EXPRESS-007` | [src/server/maestro/v2/routes/docCreate.ts:106](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/maestro/v2/routes/docCreate.ts#L106) | Unresolved argument of express#default.Router |
| 106 | `EXPRESS-007` | [src/server/maestro/v2/routes/eva.ts:127](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/maestro/v2/routes/eva.ts#L127) | A condition decides whether express#default.Router runs |
| 107 | `EXPRESS-007` | [src/server/maestro/v2/routes/getRexesByEva.ts:76](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/maestro/v2/routes/getRexesByEva.ts#L76) | A condition decides whether express#default.Router runs |
| 108 | `EXPRESS-013` | [src/server/express/routes/metrics.ts:34](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/metrics.ts#L34) | Unresolved argument of express#default.Router |
| 109 | `EXPRESS-015` | [src/server/express/routes/missionDup.ts:59](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/missionDup.ts#L59) | Unresolved argument of express#default.Router |
| 110 | `EXPRESS-022` | [src/server/express/routes/file/upload.ts:72](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/file/upload.ts#L72) | Unresolved argument of express#default.Router |
| 111 | `MIKRO-012` | [src/server/automerge/bootstrap.ts:42](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/automerge/bootstrap.ts#L42) | A condition decides whether @mikro-orm/postgresql#MikroORM.init runs |
| 112 | `MULTER-004` | [src/server/express/routes/file/upload.ts:51](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/routes/file/upload.ts#L51) | Cannot verify multer#default limits.fileSize |
| 113 | `REACT-013` | [src/utils/useDocSelector.ts:178](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/utils/useDocSelector.ts#L178) | Unresolved argument of react#useSyncExternalStore |
| 114 | `REACT-014` | [src/utils/useDocSelector.ts:178](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/utils/useDocSelector.ts#L178) | Unresolved argument of react#useSyncExternalStore |
| 115 | `REACT-DOM-003` | [src/components/interface/map/overlays/map-menu-assets-table.tsx:224](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/components/interface/map/overlays/map-menu-assets-table.tsx#L224) | Unresolved argument of react-dom#createPortal |
| 116 | `REACT-DOM-003` | [src/components/panes/reports/shared/report-column-panel.tsx:261](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/components/panes/reports/shared/report-column-panel.tsx#L261) | A condition decides whether react-dom#createPortal runs |
| 117 | `RTK-001` | [src/store/index.ts:88](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/index.ts#L88) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 118 | `RTK-001` | [src/tests/vitest/components/missionPrioritiesReport.test.tsx:24](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/tests/vitest/components/missionPrioritiesReport.test.tsx#L24) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 119 | `RTK-001` | [src/tests/vitest/fixtures/store.ts:77](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/tests/vitest/fixtures/store.ts#L77) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 120 | `RTK-001` | [src/tests/vitest/fixtures/store.ts:85](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/tests/vitest/fixtures/store.ts#L85) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 121 | `RTK-009` | [src/store/action.ts:8](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/action.ts#L8) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 122 | `RTK-009` | [src/store/asset.ts:11](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/asset.ts#L11) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 123 | `RTK-009` | [src/store/connection.ts:20](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/connection.ts#L20) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 124 | `RTK-009` | [src/store/eva.ts:14](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/eva.ts#L14) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 125 | `RTK-009` | [src/store/hover.ts:15](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/hover.ts#L15) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 126 | `RTK-009` | [src/store/interface.ts:33](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/interface.ts#L33) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 127 | `RTK-009` | [src/store/map.ts:11](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/map.ts#L11) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 128 | `RTK-009` | [src/store/measure.ts:10](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/measure.ts#L10) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 129 | `RTK-009` | [src/store/mission.ts:10](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/mission.ts#L10) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 130 | `RTK-009` | [src/store/poi.ts:9](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/poi.ts#L9) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 131 | `RTK-009` | [src/store/preset.ts:12](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/preset.ts#L12) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 132 | `RTK-009` | [src/store/report.ts:45](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/report.ts#L45) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 133 | `RTK-009` | [src/store/rex.ts:11](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/rex.ts#L11) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 134 | `RTK-009` | [src/store/station.ts:10](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/station.ts#L10) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 135 | `RTK-009` | [src/store/stm.ts:20](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/stm.ts#L20) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 136 | `RTK-009` | [src/store/terrainProfiles.ts:42](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/terrainProfiles.ts#L42) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 137 | `RTK-009` | [src/store/traverse.ts:8](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/traverse.ts#L8) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 138 | `RTK-009` | [src/store/user.ts:10](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/user.ts#L10) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 139 | `RTK-011` | [src/store/thunk/thunkUtil.ts:31](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/thunk/thunkUtil.ts#L31) | Unresolved argument of @reduxjs/toolkit#createAsyncThunk |
| 140 | `RTK-012` | [src/store/thunk/thunkUtil.ts:31](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/store/thunk/thunkUtil.ts#L31) | Unresolved argument of @reduxjs/toolkit#createAsyncThunk |
| 141 | `SOCKETIO-004` | [src/server/express/httpServer.ts:16](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/httpServer.ts#L16) | Unresolved argument of socket.io#Server |
| 142 | `SOCKETIO-009` | [src/server/express/httpServer.ts:36](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/server/express/httpServer.ts#L36) | Unresolved argument of socket.io#Server |
| 143 | `SUPERTEST-001` | [src/tests/vitest/express/notificationBanner.test.ts:278](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/tests/vitest/express/notificationBanner.test.ts#L278) | Unresolved argument of supertest#default |
| 144 | `VITE-001` | [src/tests/vitest-browser/vitest.config.mts:38](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/tests/vitest-browser/vitest.config.mts#L38) | Unresolved argument of vite#mergeConfig |
| 145 | `VITE-001` | [src/tests/vitest/vitest.config.mts:21](https://github.com/nasa/aegis/blob/10c2274bb89ab452c493b19231ebace985bf965a/src/tests/vitest/vitest.config.mts#L21) | Unresolved argument of vite#mergeConfig |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.1 | 0 | 1,102 | 1 | 0 |
| `react` | 19.3.1 | 0 | 828 | 2 | 0 |
| `vitest` | 5.1.0 | 0 | 390 | 0 | 0 |
| `express` | 5.3.0 | 0 | 229 | 110 | 9 |
| `@reduxjs/toolkit` | 2.13.0 | 0 | 245 | 24 | 0 |
| `@mikro-orm/postgresql` | 7.2.5 | 0 | 27 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 14 | 2 | 0 |
| `multer` | 2.5.0 | 0 | 8 | 1 | 0 |
| `@vitejs/plugin-react` | 6.2.1 | 0 | 6 | 0 | 1 |
| `vite` | 8.3.5 | 0 | 3 | 2 | 0 |
| `axios` | 1.21.0 | 0 | 4 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 1 | 0 | 2 |
| `socket.io` | 4.8.4 | 0 | 1 | 2 | 0 |
| `@mikro-orm/core` | 7.2.5 | 0 | 1 | 1 | 0 |
| `react-router` | 8.5.1 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **2,860** | **145** | **12** |

<details>
<summary>Results by rule (78 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 1 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 13 | 38 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 148 | 69 | 0 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 1 | 5 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 3 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 63 | 1 | 0 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 0 | 1 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 27 | 0 | 0 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 7 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 9 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 5 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 5 | 1 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 218 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 154 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 419 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 14 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 2 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 1 | 0 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 35 | 4 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 39 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 39 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 18 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 18 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 18 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 18 | 0 | 0 |
| [`RTK-011`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L533-L591) | 0 | 0 | 1 | 0 |
| [`RTK-012`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L693-L728) | 0 | 0 | 1 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 39 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 39 | 0 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 268 | 1 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 563 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 268 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 2 | 0 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 2 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 123 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 127 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 10 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 124 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 5 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 114 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@automerge/automerge`, `@automerge/automerge-repo`, `@automerge/automerge-repo-network-websocket`, `@automerge/automerge-repo-react-hooks`, `@bfeist/planetary-grid-reference`, `@dnd-kit/core`, `@emoji-mart/data`, `@eslint/compat`, `@eslint/eslintrc`, `@eslint/js`, `@fortawesome/fontawesome-svg-core`, `@fortawesome/free-regular-svg-icons`, `@fortawesome/free-solid-svg-icons`, `@fortawesome/react-fontawesome`, `@fseehawer/react-circular-slider`, `@iconify-json/fluent-emoji`, `@iconify-json/fluent-emoji-flat`, `@iconify/utils`, `@mikro-orm/cli`, `@mikro-orm/decorators`, `@mikro-orm/migrations`, `@mikro-orm/seeder`, `@playwright/test`, `@turf/helpers`, `@turf/turf`, `@types/color`, `@types/cookie-session`, `@types/deep-diff`, `@types/express-session`, `@types/fontfaceobserver`, `@types/geojson`, `@types/js-cookie`, `@types/json-logic-js`, `@types/leo-profanity`, `@types/lodash`, `@types/multer`, `@types/node`, `@types/node-fetch`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/react-redux`, `@types/supertest`, `@types/uuid`, `@types/ws`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@uiw/react-color-compact`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `ajv`, `astronomy-engine`, `bcryptjs`, `box-node-sdk`, `color`, `concurrently`, `cookie-session`, `dayjs`, `deep-diff`, `deep-object-diff`, `dockview-react`, `dotenv`, `emoji-mart`, `esbuild`, `eslint-config-prettier`, `eslint-plugin-css-modules`, `eslint-plugin-package-json`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `fontfaceobserver`, `geotiff`, `globals`, `js-cookie`, `jsdom`, `json-keys-sort`, `json-logic-js`, `leo-profanity`, `lodash`, `node-stream-zip`, `nodemon`, `ol`, `ol-pmtiles`, `paper`, `pg-copy-streams`, `pmtiles`, `prettier`, `pretty-bytes`, `proj4`, `prom-client`, `react-checkbox-tree`, `react-cookie`, `react-drag-listview`, `react-final-form`, `react-redux`, `react-select`, `react-tooltip`, `reflect-metadata`, `rimraf`, `socket.io-client`, `stylelint`, `stylelint-config-css-modules`, `stylelint-config-standard`, `ts-node`, `tsx`, `typescript`, `typescript-json-schema`, `unique-names-generator`, `use-window-size-v2`, `uuid`, `vite-plugin-svgr`, `vite-plugin-wasm`, `wait-on`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nasa/aegis.git
cd aegis
git checkout 10c2274bb89ab452c493b19231ebace985bf965a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

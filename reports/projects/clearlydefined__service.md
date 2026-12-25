# clearlydefined/service

The scan reported no problems. 96 of the 156 checks stayed open.

| | |
|---|---|
| Project | [clearlydefined/service](https://github.com/clearlydefined/service), "Service side of clearlydefined.io." |
| Commit | [`152321f`](https://github.com/clearlydefined/service/tree/152321fbfc9c58b406bc66c1630cc720e6b6c783) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 197 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 156 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 32 | The code follows the rule |
| Open | 96 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 28 | The rule does not concern this place or the installed version |
| **Total** | **156** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [clearlydefined__service.csv](clearlydefined__service.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 95 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **96** | |

<details>
<summary>All 96 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [lib/fetch.ts:106](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/lib/fetch.ts#L106) | Cannot verify axios#default.create baseUrl, withXsrfToken |
| 2 | `AXIOS-008` | [lib/fetch.ts:106](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/lib/fetch.ts#L106) | Cannot verify axios#default.create transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercep |
| 3 | `AXIOS-011` | [lib/fetch.ts:106](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/lib/fetch.ts#L106) | Cannot verify axios#default.create validateStatus |
| 4 | `EXPRESS-005` | [app.ts:167](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L167) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [app.ts:172](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L172) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [app.ts:173](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L173) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [app.ts:182](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L182) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [app.ts:186](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L186) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [app.ts:214](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L214) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-005` | [app.ts:215](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L215) | Unresolved condition argument of express#default |
| 11 | `EXPRESS-005` | [app.ts:217](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L217) | Unresolved condition argument of express#default |
| 12 | `EXPRESS-005` | [app.ts:218](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L218) | Unresolved condition argument of express#default |
| 13 | `EXPRESS-005` | [app.ts:219](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L219) | Unresolved condition argument of express#default |
| 14 | `EXPRESS-005` | [app.ts:220](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L220) | Unresolved condition argument of express#default |
| 15 | `EXPRESS-005` | [app.ts:221](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L221) | Unresolved condition argument of express#default |
| 16 | `EXPRESS-005` | [app.ts:222](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L222) | Unresolved condition argument of express#default |
| 17 | `EXPRESS-005` | [app.ts:223](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L223) | Unresolved condition argument of express#default |
| 18 | `EXPRESS-005` | [app.ts:224](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L224) | Unresolved condition argument of express#default |
| 19 | `EXPRESS-005` | [app.ts:225](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L225) | Unresolved condition argument of express#default |
| 20 | `EXPRESS-005` | [app.ts:226](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L226) | Unresolved condition argument of express#default |
| 21 | `EXPRESS-005` | [app.ts:227](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L227) | Unresolved condition argument of express#default |
| 22 | `EXPRESS-005` | [app.ts:228](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L228) | Unresolved condition argument of express#default |
| 23 | `EXPRESS-005` | [app.ts:229](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L229) | Unresolved condition argument of express#default |
| 24 | `EXPRESS-005` | [app.ts:230](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L230) | Unresolved condition argument of express#default |
| 25 | `EXPRESS-005` | [app.ts:231](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L231) | Unresolved condition argument of express#default |
| 26 | `EXPRESS-005` | [app.ts:232](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L232) | Unresolved condition argument of express#default |
| 27 | `EXPRESS-005` | [app.ts:233](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L233) | Unresolved condition argument of express#default |
| 28 | `EXPRESS-005` | [app.ts:234](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L234) | Unresolved condition argument of express#default |
| 29 | `EXPRESS-005` | [app.ts:235](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L235) | Unresolved condition argument of express#default |
| 30 | `EXPRESS-005` | [app.ts:236](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L236) | Unresolved condition argument of express#default |
| 31 | `EXPRESS-005` | [app.ts:237](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L237) | Unresolved condition argument of express#default |
| 32 | `EXPRESS-005` | [app.ts:238](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L238) | Unresolved condition argument of express#default |
| 33 | `EXPRESS-022` | [app.ts:163](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L163) | Unresolved argument of express#default |
| 34 | `EXPRESS-022` | [app.ts:210](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L210) | Unresolved argument of express#default |
| 35 | `EXPRESS-022` | [app.ts:211](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L211) | Unresolved argument of express#default |
| 36 | `EXPRESS-022` | [app.ts:212](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L212) | Unresolved argument of express#default |
| 37 | `EXPRESS-022` | [routes/attachments.ts:12](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/attachments.ts#L12) | Unresolved argument of express#default.Router |
| 38 | `EXPRESS-022` | [routes/auth.ts:108](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/auth.ts#L108) | Unresolved argument of express#default.Router |
| 39 | `EXPRESS-022` | [routes/auth.ts:116](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/auth.ts#L116) | Unresolved argument of express#default.Router |
| 40 | `EXPRESS-022` | [routes/curations.ts:19](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/curations.ts#L19) | Unresolved argument of express#default.Router |
| 41 | `EXPRESS-022` | [routes/curations.ts:31](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/curations.ts#L31) | Unresolved argument of express#default.Router |
| 42 | `EXPRESS-022` | [routes/curations.ts:48](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/curations.ts#L48) | Unresolved argument of express#default.Router |
| 43 | `EXPRESS-022` | [routes/curations.ts:63](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/curations.ts#L63) | Unresolved argument of express#default.Router |
| 44 | `EXPRESS-022` | [routes/curations.ts:74](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/curations.ts#L74) | Unresolved argument of express#default.Router |
| 45 | `EXPRESS-022` | [routes/curations.ts:87](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/curations.ts#L87) | Unresolved argument of express#default.Router |
| 46 | `EXPRESS-022` | [routes/curations.ts:122](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/curations.ts#L122) | Unresolved argument of express#default.Router |
| 47 | `EXPRESS-022` | [routes/curations.ts:134](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/curations.ts#L134) | Unresolved argument of express#default.Router |
| 48 | `EXPRESS-022` | [routes/definitions-1.0.0.ts:15](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/definitions-1.0.0.ts#L15) | Unresolved argument of express#default.Router |
| 49 | `EXPRESS-022` | [routes/definitions.ts:18](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/definitions.ts#L18) | Unresolved argument of express#default.Router |
| 50 | `EXPRESS-022` | [routes/definitions.ts:19](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/definitions.ts#L19) | Unresolved argument of express#default.Router |
| 51 | `EXPRESS-022` | [routes/definitions.ts:27](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/definitions.ts#L27) | Unresolved argument of express#default.Router |
| 52 | `EXPRESS-022` | [routes/definitions.ts:75](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/definitions.ts#L75) | Unresolved argument of express#default.Router |
| 53 | `EXPRESS-022` | [routes/definitions.ts:91](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/definitions.ts#L91) | Unresolved argument of express#default.Router |
| 54 | `EXPRESS-022` | [routes/definitions.ts:108](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/definitions.ts#L108) | Unresolved argument of express#default.Router |
| 55 | `EXPRESS-022` | [routes/harvest.ts:17](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/harvest.ts#L17) | Unresolved argument of express#default.Router |
| 56 | `EXPRESS-022` | [routes/harvest.ts:49](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/harvest.ts#L49) | Unresolved argument of express#default.Router |
| 57 | `EXPRESS-022` | [routes/harvest.ts:74](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/harvest.ts#L74) | Unresolved argument of express#default.Router |
| 58 | `EXPRESS-022` | [routes/harvest.ts:83](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/harvest.ts#L83) | Unresolved argument of express#default.Router |
| 59 | `EXPRESS-022` | [routes/notices.ts:17](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/notices.ts#L17) | Unresolved argument of express#default.Router |
| 60 | `EXPRESS-022` | [routes/originComposer.ts:16](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originComposer.ts#L16) | Unresolved argument of express#default.Router |
| 61 | `EXPRESS-022` | [routes/originComposer.ts:32](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originComposer.ts#L32) | Unresolved argument of express#default.Router |
| 62 | `EXPRESS-022` | [routes/originConda.ts:13](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originConda.ts#L13) | Unresolved argument of express#default.Router |
| 63 | `EXPRESS-022` | [routes/originConda.ts:26](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originConda.ts#L26) | Unresolved argument of express#default.Router |
| 64 | `EXPRESS-022` | [routes/originCondaforge.ts:14](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originCondaforge.ts#L14) | Unresolved argument of express#default.Router |
| 65 | `EXPRESS-022` | [routes/originCondaforge.ts:28](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originCondaforge.ts#L28) | Unresolved argument of express#default.Router |
| 66 | `EXPRESS-022` | [routes/originCrate.ts:16](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originCrate.ts#L16) | Unresolved argument of express#default.Router |
| 67 | `EXPRESS-022` | [routes/originCrate.ts:26](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originCrate.ts#L26) | Unresolved argument of express#default.Router |
| 68 | `EXPRESS-022` | [routes/originDeb.ts:16](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originDeb.ts#L16) | Unresolved argument of express#default.Router |
| 69 | `EXPRESS-022` | [routes/originDeb.ts:27](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originDeb.ts#L27) | Unresolved argument of express#default.Router |
| 70 | `EXPRESS-022` | [routes/originGitHub.ts:25](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originGitHub.ts#L25) | Unresolved argument of express#default.Router |
| 71 | `EXPRESS-022` | [routes/originGitHub.ts:80](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originGitHub.ts#L80) | Unresolved argument of express#default.Router |
| 72 | `EXPRESS-022` | [routes/originGitLab.ts:21](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originGitLab.ts#L21) | Unresolved argument of express#default.Router |
| 73 | `EXPRESS-022` | [routes/originGitLab.ts:59](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originGitLab.ts#L59) | Unresolved argument of express#default.Router |
| 74 | `EXPRESS-022` | [routes/originGo.ts:18](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originGo.ts#L18) | Unresolved argument of express#default.Router |
| 75 | `EXPRESS-022` | [routes/originGo.ts:47](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originGo.ts#L47) | Unresolved argument of express#default.Router |
| 76 | `EXPRESS-022` | [routes/originGradlePlugin.ts:25](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originGradlePlugin.ts#L25) | Unresolved argument of express#default.Router |
| 77 | `EXPRESS-022` | [routes/originGradlePlugin.ts:38](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originGradlePlugin.ts#L38) | Unresolved argument of express#default.Router |
| 78 | `EXPRESS-022` | [routes/originMaven.ts:18](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originMaven.ts#L18) | Unresolved argument of express#default.Router |
| 79 | `EXPRESS-022` | [routes/originMaven.ts:39](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originMaven.ts#L39) | Unresolved argument of express#default.Router |
| 80 | `EXPRESS-022` | [routes/originMavenGoogle.ts:19](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originMavenGoogle.ts#L19) | Unresolved argument of express#default.Router |
| 81 | `EXPRESS-022` | [routes/originMavenGoogle.ts:39](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originMavenGoogle.ts#L39) | Unresolved argument of express#default.Router |
| 82 | `EXPRESS-022` | [routes/originNpm.ts:16](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originNpm.ts#L16) | Unresolved argument of express#default.Router |
| 83 | `EXPRESS-022` | [routes/originNpm.ts:30](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originNpm.ts#L30) | Unresolved argument of express#default.Router |
| 84 | `EXPRESS-022` | [routes/originNuget.ts:16](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originNuget.ts#L16) | Unresolved argument of express#default.Router |
| 85 | `EXPRESS-022` | [routes/originNuget.ts:27](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originNuget.ts#L27) | Unresolved argument of express#default.Router |
| 86 | `EXPRESS-022` | [routes/originPod.ts:16](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originPod.ts#L16) | Unresolved argument of express#default.Router |
| 87 | `EXPRESS-022` | [routes/originPod.ts:26](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originPod.ts#L26) | Unresolved argument of express#default.Router |
| 88 | `EXPRESS-022` | [routes/originPyPi.ts:16](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originPyPi.ts#L16) | Unresolved argument of express#default.Router |
| 89 | `EXPRESS-022` | [routes/originPyPi.ts:27](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originPyPi.ts#L27) | Unresolved argument of express#default.Router |
| 90 | `EXPRESS-022` | [routes/originRubyGems.ts:16](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originRubyGems.ts#L16) | Unresolved argument of express#default.Router |
| 91 | `EXPRESS-022` | [routes/originRubyGems.ts:27](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/originRubyGems.ts#L27) | Unresolved argument of express#default.Router |
| 92 | `EXPRESS-022` | [routes/stats.ts:15](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/stats.ts#L15) | Unresolved argument of express#default.Router |
| 93 | `EXPRESS-022` | [routes/status.ts:15](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/status.ts#L15) | Unresolved argument of express#default.Router |
| 94 | `EXPRESS-022` | [routes/suggestions.ts:14](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/suggestions.ts#L14) | Unresolved argument of express#default.Router |
| 95 | `EXPRESS-022` | [routes/webhook.ts:28](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/routes/webhook.ts#L28) | Unresolved argument of express#default.Router |
| 96 | `PASSPORT-003` | [app.ts:179](https://github.com/clearlydefined/service/blob/152321fbfc9c58b406bc66c1630cc720e6b6c783/app.ts#L179) | A condition decides whether passport#default.use runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 23 | 92 | 3 |
| `helmet` | 8.1.0 | 0 | 0 | 0 | 15 |
| `passport` | 0.7.0 | 0 | 5 | 1 | 0 |
| `redis` | 5.11.0 | 0 | 0 | 0 | 6 |
| `cors` | 2.8.6 | 0 | 1 | 0 | 4 |
| `axios` | 1.16.1 | 0 | 0 | 3 | 0 |
| `supertest` | 7.2.2 | 0 | 2 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **32** | **96** | **28** |

<details>
<summary>Results by rule (46 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 1 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 0 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 2 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 2 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 12 | 29 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 2 | 0 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 1 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 5 | 63 | 0 |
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
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PASSPORT-002`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L180-L183) | 0 | 1 | 0 | 0 |
| [`PASSPORT-003`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L57-L66) | 0 | 0 | 1 | 0 |
| [`PASSPORT-004`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L32-L35) | 0 | 1 | 0 | 0 |
| [`PASSPORT-005`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L147-L149) | 0 | 1 | 0 | 0 |
| [`PASSPORT-006`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/initialize.js#L48-L63) | 0 | 1 | 0 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 0 | 0 | 1 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 0 | 1 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.1.0 (rules cover 9.x), `redis` 5.11.0 (rules cover 6.x).
- **No rule pack.** 91 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@clearlydefined/spdx`, `@gitbeaker/rest`, `@octokit/rest`, `@tsconfig/node-ts`, `@tsconfig/node24`, `@tsconfig/strictest`, `@types/base-64`, `@types/body-parser`, `@types/chai`, `@types/chai-as-promised`, `@types/cookie-parser`, `@types/cors`, `@types/debug`, `@types/deep-equal-in-any-order`, `@types/express`, `@types/extend`, `@types/he`, `@types/js-yaml`, `@types/lodash`, `@types/luxon`, `@types/memory-cache`, `@types/mocha`, `@types/morgan`, `@types/node`, `@types/pako`, `@types/passport`, `@types/passport-github`, `@types/promise-retry`, `@types/recursive-readdir`, `@types/semver`, `@types/sinon`, `@types/spdx-expression-parse`, `@types/supertest`, `@types/swagger-ui-express`, `@types/tmp`, `@types/xml2js`, `ajv`, `ajv-errors`, `ajv-formats`, `applicationinsights`, `azure-storage`, `base-64`, `body-parser`, `bottleneck`, `chai`, `chai-as-promised`, `colors`, `debug`, `deep-equal-in-any-order`, `esmock`, `express-rate-limit`, `express-routes-versioning`, `extend`, `geit`, `he`, `js-yaml`, `lodash`, `luxon`, `memory-cache`, `minimatch`, `mkdirp`, `mocha`, `mockttp`, `mongodb`, `mongodb-memory-server`, `morgan`, `node-mocks-http`, `nodemon`, `nyc`, `painless-config`, `pako`, `pako-1`, `passport-github`, `promise-retry`, `rate-limit-redis`, `recursive-readdir`, `request-id`, `semver`, `serialize-error`, `sinon`, `spdx-expression-parse`, `spdx-license-list`, `swagger-ui-express`, `testcontainers`, `throat`, `tiny-attribution-generator`, `tmp`, `typescript`, `winston`, `xml2js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/clearlydefined/service.git
cd service
git checkout 152321fbfc9c58b406bc66c1630cc720e6b6c783
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

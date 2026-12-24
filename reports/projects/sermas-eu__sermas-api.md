# sermas-eu/sermas-api

The scan reported no problems. 154 of the 383 checks stayed open.

| | |
|---|---|
| Project | [sermas-eu/sermas-api](https://github.com/sermas-eu/sermas-api), "SERMAS Toolkit API" |
| Commit | [`777bde8`](https://github.com/sermas-eu/sermas-api/tree/777bde8339c85fef184738b5886b5ce1d09ac0c8) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 412 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 383 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 194 | The code follows the rule |
| Open | 154 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 35 | The rule does not concern this place or the installed version |
| **Total** | **383** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [sermas-eu__sermas-api.csv](sermas-eu__sermas-api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 77 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 42 | Another function builds it. |
| A value cannot be read with certainty | 27 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 8 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **154** | |

<details>
<summary>All 154 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [apps/dialogue/src/tools/trigger/dialogue.tools.trigger.service.ts:147](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/dialogue/src/tools/trigger/dialogue.tools.trigger.service.ts#L147) | Cannot verify axios#default baseUrl, withXsrfToken |
| 2 | `AXIOS-006` | [apps/platform/src/mod/mod.service.ts:399](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/platform/src/mod/mod.service.ts#L399) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 3 | `AXIOS-008` | [apps/dialogue/src/tools/trigger/dialogue.tools.trigger.service.ts:147](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/dialogue/src/tools/trigger/dialogue.tools.trigger.service.ts#L147) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 4 | `AXIOS-009` | [apps/platform/src/mod/mod.service.ts:399](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/platform/src/mod/mod.service.ts#L399) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 5 | `AXIOS-011` | [apps/dialogue/src/tools/trigger/dialogue.tools.trigger.service.ts:147](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/dialogue/src/tools/trigger/dialogue.tools.trigger.service.ts#L147) | Cannot verify axios#default validateStatus |
| 6 | `AXIOS-012` | [apps/platform/src/mod/mod.service.ts:399](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/platform/src/mod/mod.service.ts#L399) | Cannot verify axios#default.get validateStatus |
| 7 | `NEST-DI-006` | [apps/api/src/app.service.ts:8](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/app.service.ts#L8) | Unsupported or implicit key |
| 8 | `NEST-GUARD-001` | [apps/auth/src/mqtt/mqtt.controller.ts:19](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/auth/src/mqtt/mqtt.controller.ts#L19) | Unresolved callable member canActivate |
| 9 | `NEST-GUARD-001` | [apps/platform/src/mod/mod.proxy.controller.ts:13](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/platform/src/mod/mod.proxy.controller.ts#L13) | Unresolved callable member canActivate |
| 10 | `NEST-GUARD-001` | [apps/ui/src/privacy/ui.privacy.controller.ts:13](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/ui/src/privacy/ui.privacy.controller.ts#L13) | Unresolved callable member canActivate |
| 11 | `NEST-INT-001` | [apps/detection/src/detection.controller.ts:118](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/detection/src/detection.controller.ts#L118) | Unresolved callable member intercept |
| 12 | `NEST-INT-001` | [apps/dialogue/src/dialogue.speech.controller.ts:78](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/dialogue/src/dialogue.speech.controller.ts#L78) | Unresolved callable member intercept |
| 13 | `NEST-INT-001` | [apps/ui/src/ui.asset.admin.controller.ts:30](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/ui/src/ui.asset.admin.controller.ts#L30) | Unresolved callable member intercept |
| 14 | `NEST-INT-001` | [apps/ui/src/ui.asset.controller.ts:80](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/ui/src/ui.asset.controller.ts#L80) | Unresolved callable member intercept |
| 15 | `NEST-MOD-001` | [apps/api/src/sermas.api.module.ts:15](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L15) | Unresolved import marker |
| 16 | `NEST-MOD-001` | [apps/api/src/sermas.api.module.ts:16](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L16) | Unresolved import marker |
| 17 | `NEST-MOD-001` | [apps/api/src/sermas.api.module.ts:17](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L17) | Unresolved import marker |
| 18 | `NEST-MOD-001` | [apps/api/src/sermas.api.module.ts:18](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L18) | Unresolved import marker |
| 19 | `NEST-MOD-001` | [apps/api/src/sermas.api.module.ts:19](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L19) | Unresolved import marker |
| 20 | `NEST-MOD-001` | [apps/api/src/sermas.api.module.ts:20](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L20) | Unresolved import marker |
| 21 | `NEST-MOD-001` | [apps/api/src/sermas.api.module.ts:21](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L21) | Unresolved import marker |
| 22 | `NEST-MOD-001` | [apps/api/src/sermas.api.module.ts:22](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L22) | Unresolved import marker |
| 23 | `NEST-MOD-001` | [apps/api/src/sermas.api.module.ts:23](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L23) | Unresolved import marker |
| 24 | `NEST-MOD-001` | [apps/api/src/sermas.api.module.ts:24](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L24) | Unresolved import marker |
| 25 | `NEST-MOD-001` | [apps/api/src/sermas.base.module.ts:21](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L21) | Unresolved import marker |
| 26 | `NEST-MOD-001` | [apps/api/src/sermas.base.module.ts:34](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L34) | Unresolved import marker |
| 27 | `NEST-MOD-001` | [apps/api/src/sermas.base.module.ts:41](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L41) | Unresolved import marker |
| 28 | `NEST-MOD-001` | [apps/api/src/sermas.base.module.ts:42](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L42) | Unresolved import marker |
| 29 | `NEST-MOD-001` | [apps/api/src/sermas.base.module.ts:43](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L43) | Unresolved import marker |
| 30 | `NEST-MOD-001` | [apps/api/src/sermas.base.module.ts:44](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L44) | Unresolved import marker |
| 31 | `NEST-MOD-001` | [apps/api/src/sermas.base.module.ts:45](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L45) | Unresolved import marker |
| 32 | `NEST-MOD-001` | [apps/api/src/sermas.base.module.ts:46](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L46) | Unresolved import marker |
| 33 | `NEST-MOD-001` | [apps/api/src/sermas.base.module.ts:47](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L47) | Unresolved import marker |
| 34 | `NEST-MOD-001` | [apps/api/src/sermas.base.module.ts:48](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L48) | Unresolved import marker |
| 35 | `NEST-MOD-001` | [apps/api/src/sermas.config.module.ts:10](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.config.module.ts#L10) | Unresolved import marker |
| 36 | `NEST-MOD-002` | [apps/api/src/sermas.api.module.ts:15](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L15) | Unresolved import marker |
| 37 | `NEST-MOD-002` | [apps/api/src/sermas.api.module.ts:16](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L16) | Unresolved import marker |
| 38 | `NEST-MOD-002` | [apps/api/src/sermas.api.module.ts:17](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L17) | Unresolved import marker |
| 39 | `NEST-MOD-002` | [apps/api/src/sermas.api.module.ts:18](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L18) | Unresolved import marker |
| 40 | `NEST-MOD-002` | [apps/api/src/sermas.api.module.ts:19](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L19) | Unresolved import marker |
| 41 | `NEST-MOD-002` | [apps/api/src/sermas.api.module.ts:20](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L20) | Unresolved import marker |
| 42 | `NEST-MOD-002` | [apps/api/src/sermas.api.module.ts:21](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L21) | Unresolved import marker |
| 43 | `NEST-MOD-002` | [apps/api/src/sermas.api.module.ts:22](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L22) | Unresolved import marker |
| 44 | `NEST-MOD-002` | [apps/api/src/sermas.api.module.ts:23](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L23) | Unresolved import marker |
| 45 | `NEST-MOD-002` | [apps/api/src/sermas.api.module.ts:24](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L24) | Unresolved import marker |
| 46 | `NEST-MOD-002` | [apps/api/src/sermas.base.module.ts:21](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L21) | Unresolved import marker |
| 47 | `NEST-MOD-002` | [apps/api/src/sermas.base.module.ts:34](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L34) | Unresolved import marker |
| 48 | `NEST-MOD-002` | [apps/api/src/sermas.base.module.ts:41](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L41) | Unresolved import marker |
| 49 | `NEST-MOD-002` | [apps/api/src/sermas.base.module.ts:42](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L42) | Unresolved import marker |
| 50 | `NEST-MOD-002` | [apps/api/src/sermas.base.module.ts:43](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L43) | Unresolved import marker |
| 51 | `NEST-MOD-002` | [apps/api/src/sermas.base.module.ts:44](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L44) | Unresolved import marker |
| 52 | `NEST-MOD-002` | [apps/api/src/sermas.base.module.ts:45](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L45) | Unresolved import marker |
| 53 | `NEST-MOD-002` | [apps/api/src/sermas.base.module.ts:46](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L46) | Unresolved import marker |
| 54 | `NEST-MOD-002` | [apps/api/src/sermas.base.module.ts:47](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L47) | Unresolved import marker |
| 55 | `NEST-MOD-002` | [apps/api/src/sermas.base.module.ts:48](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L48) | Unresolved import marker |
| 56 | `NEST-MOD-002` | [apps/api/src/sermas.config.module.ts:10](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.config.module.ts#L10) | Unresolved import marker |
| 57 | `NEST-MOD-003` | [apps/api/src/sermas.api.module.ts:15](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L15) | Unresolved import marker |
| 58 | `NEST-MOD-003` | [apps/api/src/sermas.api.module.ts:16](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L16) | Unresolved import marker |
| 59 | `NEST-MOD-003` | [apps/api/src/sermas.api.module.ts:17](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L17) | Unresolved import marker |
| 60 | `NEST-MOD-003` | [apps/api/src/sermas.api.module.ts:18](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L18) | Unresolved import marker |
| 61 | `NEST-MOD-003` | [apps/api/src/sermas.api.module.ts:19](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L19) | Unresolved import marker |
| 62 | `NEST-MOD-003` | [apps/api/src/sermas.api.module.ts:20](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L20) | Unresolved import marker |
| 63 | `NEST-MOD-003` | [apps/api/src/sermas.api.module.ts:21](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L21) | Unresolved import marker |
| 64 | `NEST-MOD-003` | [apps/api/src/sermas.api.module.ts:22](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L22) | Unresolved import marker |
| 65 | `NEST-MOD-003` | [apps/api/src/sermas.api.module.ts:23](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L23) | Unresolved import marker |
| 66 | `NEST-MOD-003` | [apps/api/src/sermas.api.module.ts:24](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L24) | Unresolved import marker |
| 67 | `NEST-MOD-003` | [apps/api/src/sermas.base.module.ts:21](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L21) | Unresolved import marker |
| 68 | `NEST-MOD-003` | [apps/api/src/sermas.base.module.ts:34](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L34) | Unresolved import marker |
| 69 | `NEST-MOD-003` | [apps/api/src/sermas.base.module.ts:41](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L41) | Unresolved import marker |
| 70 | `NEST-MOD-003` | [apps/api/src/sermas.base.module.ts:42](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L42) | Unresolved import marker |
| 71 | `NEST-MOD-003` | [apps/api/src/sermas.base.module.ts:43](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L43) | Unresolved import marker |
| 72 | `NEST-MOD-003` | [apps/api/src/sermas.base.module.ts:44](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L44) | Unresolved import marker |
| 73 | `NEST-MOD-003` | [apps/api/src/sermas.base.module.ts:45](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L45) | Unresolved import marker |
| 74 | `NEST-MOD-003` | [apps/api/src/sermas.base.module.ts:46](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L46) | Unresolved import marker |
| 75 | `NEST-MOD-003` | [apps/api/src/sermas.base.module.ts:47](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L47) | Unresolved import marker |
| 76 | `NEST-MOD-003` | [apps/api/src/sermas.base.module.ts:48](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L48) | Unresolved import marker |
| 77 | `NEST-MOD-003` | [apps/api/src/sermas.config.module.ts:10](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.config.module.ts#L10) | Unresolved import marker |
| 78 | `NEST-MOD-004` | [apps/api/src/sermas.api.module.ts:15](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L15) | Unresolved collection entry |
| 79 | `NEST-MOD-004` | [apps/api/src/sermas.api.module.ts:16](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L16) | Unresolved collection entry |
| 80 | `NEST-MOD-004` | [apps/api/src/sermas.api.module.ts:17](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L17) | Unresolved collection entry |
| 81 | `NEST-MOD-004` | [apps/api/src/sermas.api.module.ts:18](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L18) | Unresolved collection entry |
| 82 | `NEST-MOD-004` | [apps/api/src/sermas.api.module.ts:19](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L19) | Unresolved collection entry |
| 83 | `NEST-MOD-004` | [apps/api/src/sermas.api.module.ts:20](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L20) | Unresolved collection entry |
| 84 | `NEST-MOD-004` | [apps/api/src/sermas.api.module.ts:21](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L21) | Unresolved collection entry |
| 85 | `NEST-MOD-004` | [apps/api/src/sermas.api.module.ts:22](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L22) | Unresolved collection entry |
| 86 | `NEST-MOD-004` | [apps/api/src/sermas.api.module.ts:23](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L23) | Unresolved collection entry |
| 87 | `NEST-MOD-004` | [apps/api/src/sermas.api.module.ts:24](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L24) | Unresolved collection entry |
| 88 | `NEST-MOD-004` | [apps/api/src/sermas.base.module.ts:21](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L21) | Unresolved collection entry |
| 89 | `NEST-MOD-004` | [apps/api/src/sermas.base.module.ts:34](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L34) | Unresolved collection entry |
| 90 | `NEST-MOD-004` | [apps/api/src/sermas.base.module.ts:41](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L41) | Unresolved collection entry |
| 91 | `NEST-MOD-004` | [apps/api/src/sermas.base.module.ts:42](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L42) | Unresolved collection entry |
| 92 | `NEST-MOD-004` | [apps/api/src/sermas.base.module.ts:43](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L43) | Unresolved collection entry |
| 93 | `NEST-MOD-004` | [apps/api/src/sermas.base.module.ts:44](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L44) | Unresolved collection entry |
| 94 | `NEST-MOD-004` | [apps/api/src/sermas.base.module.ts:45](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L45) | Unresolved collection entry |
| 95 | `NEST-MOD-004` | [apps/api/src/sermas.base.module.ts:46](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L46) | Unresolved collection entry |
| 96 | `NEST-MOD-004` | [apps/api/src/sermas.base.module.ts:47](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L47) | Unresolved collection entry |
| 97 | `NEST-MOD-004` | [apps/api/src/sermas.base.module.ts:48](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L48) | Unresolved collection entry |
| 98 | `NEST-MOD-004` | [apps/api/src/sermas.config.module.ts:10](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.config.module.ts#L10) | Unresolved collection entry |
| 99 | `NEST-MOD-005` | [apps/api/src/sermas.api.module.ts:15](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L15) | Unresolved collection entry |
| 100 | `NEST-MOD-005` | [apps/api/src/sermas.api.module.ts:16](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L16) | Unresolved collection entry |
| 101 | `NEST-MOD-005` | [apps/api/src/sermas.api.module.ts:17](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L17) | Unresolved collection entry |
| 102 | `NEST-MOD-005` | [apps/api/src/sermas.api.module.ts:18](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L18) | Unresolved collection entry |
| 103 | `NEST-MOD-005` | [apps/api/src/sermas.api.module.ts:19](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L19) | Unresolved collection entry |
| 104 | `NEST-MOD-005` | [apps/api/src/sermas.api.module.ts:20](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L20) | Unresolved collection entry |
| 105 | `NEST-MOD-005` | [apps/api/src/sermas.api.module.ts:21](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L21) | Unresolved collection entry |
| 106 | `NEST-MOD-005` | [apps/api/src/sermas.api.module.ts:22](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L22) | Unresolved collection entry |
| 107 | `NEST-MOD-005` | [apps/api/src/sermas.api.module.ts:23](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L23) | Unresolved collection entry |
| 108 | `NEST-MOD-005` | [apps/api/src/sermas.api.module.ts:24](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.api.module.ts#L24) | Unresolved collection entry |
| 109 | `NEST-MOD-005` | [apps/api/src/sermas.base.module.ts:21](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L21) | Unresolved collection entry |
| 110 | `NEST-MOD-005` | [apps/api/src/sermas.base.module.ts:34](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L34) | Unresolved collection entry |
| 111 | `NEST-MOD-005` | [apps/api/src/sermas.base.module.ts:41](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L41) | Unresolved collection entry |
| 112 | `NEST-MOD-005` | [apps/api/src/sermas.base.module.ts:42](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L42) | Unresolved collection entry |
| 113 | `NEST-MOD-005` | [apps/api/src/sermas.base.module.ts:43](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L43) | Unresolved collection entry |
| 114 | `NEST-MOD-005` | [apps/api/src/sermas.base.module.ts:44](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L44) | Unresolved collection entry |
| 115 | `NEST-MOD-005` | [apps/api/src/sermas.base.module.ts:45](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L45) | Unresolved collection entry |
| 116 | `NEST-MOD-005` | [apps/api/src/sermas.base.module.ts:46](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L46) | Unresolved collection entry |
| 117 | `NEST-MOD-005` | [apps/api/src/sermas.base.module.ts:47](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L47) | Unresolved collection entry |
| 118 | `NEST-MOD-005` | [apps/api/src/sermas.base.module.ts:48](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L48) | Unresolved collection entry |
| 119 | `NEST-MOD-005` | [apps/api/src/sermas.config.module.ts:10](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.config.module.ts#L10) | Unresolved collection entry |
| 120 | `NEST-MONGOOSE-002` | [apps/dialogue/src/document/dialogue.document.service.ts:44](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/dialogue/src/document/dialogue.document.service.ts#L44) | Unresolved token in InjectModel |
| 121 | `NEST-MONGOOSE-002` | [apps/dialogue/src/memory/dialogue.memory.service.ts:14](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/dialogue/src/memory/dialogue.memory.service.ts#L14) | Unresolved token in InjectModel |
| 122 | `NEST-MONGOOSE-002` | [apps/dialogue/src/memory/dialogue.memory.summary.service.ts:38](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/dialogue/src/memory/dialogue.memory.summary.service.ts#L38) | Unresolved token in InjectModel |
| 123 | `NEST-MONGOOSE-002` | [apps/dialogue/src/tasks/record/dialogue.tasks.record.service.ts:28](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/dialogue/src/tasks/record/dialogue.tasks.record.service.ts#L28) | Unresolved token in InjectModel |
| 124 | `NEST-MONGOOSE-002` | [apps/dialogue/src/tasks/store/dialogue.tasks.store.service.ts:25](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/dialogue/src/tasks/store/dialogue.tasks.store.service.ts#L25) | Unresolved token in InjectModel |
| 125 | `NEST-MONGOOSE-002` | [apps/dialogue/src/tools/repository/dialogue.tools.repository.service.ts:18](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/dialogue/src/tools/repository/dialogue.tools.repository.service.ts#L18) | Unresolved token in InjectModel |
| 126 | `NEST-MONGOOSE-002` | [apps/platform/src/app/platform.app.service.ts:47](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/platform/src/app/platform.app.service.ts#L47) | Unresolved token in InjectModel |
| 127 | `NEST-MONGOOSE-002` | [apps/platform/src/auth/platform.auth.service.ts:56](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/platform/src/auth/platform.auth.service.ts#L56) | Unresolved token in InjectModel |
| 128 | `NEST-MONGOOSE-002` | [apps/platform/src/mod/mod.registry.service.ts:18](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/platform/src/mod/mod.registry.service.ts#L18) | Unresolved token in InjectModel |
| 129 | `NEST-MONGOOSE-002` | [apps/platform/src/monitoring/src/dataset/monitoring.dataset.service.ts:31](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/platform/src/monitoring/src/dataset/monitoring.dataset.service.ts#L31) | Unresolved token in InjectModel |
| 130 | `NEST-MONGOOSE-002` | [apps/session/src/session.service.ts:72](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/session/src/session.service.ts#L72) | Unresolved token in InjectModel |
| 131 | `NEST-MONGOOSE-002` | [apps/session/src/storage/session.storage.service.ts:24](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/session/src/storage/session.storage.service.ts#L24) | Unresolved token in InjectModel |
| 132 | `NEST-MONGOOSE-002` | [apps/ui/src/privacy/ui.privacy.service.ts:11](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/ui/src/privacy/ui.privacy.service.ts#L11) | Unresolved token in InjectModel |
| 133 | `NEST-MONGOOSE-005` | [apps/dialogue/src/document/dialogue.document.service.ts:44](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/dialogue/src/document/dialogue.document.service.ts#L44) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 134 | `NEST-MONGOOSE-005` | [apps/dialogue/src/memory/dialogue.memory.service.ts:14](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/dialogue/src/memory/dialogue.memory.service.ts#L14) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 135 | `NEST-MONGOOSE-005` | [apps/dialogue/src/memory/dialogue.memory.summary.service.ts:38](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/dialogue/src/memory/dialogue.memory.summary.service.ts#L38) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 136 | `NEST-MONGOOSE-005` | [apps/dialogue/src/tasks/record/dialogue.tasks.record.service.ts:28](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/dialogue/src/tasks/record/dialogue.tasks.record.service.ts#L28) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 137 | `NEST-MONGOOSE-005` | [apps/dialogue/src/tasks/store/dialogue.tasks.store.service.ts:25](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/dialogue/src/tasks/store/dialogue.tasks.store.service.ts#L25) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 138 | `NEST-MONGOOSE-005` | [apps/dialogue/src/tools/repository/dialogue.tools.repository.service.ts:18](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/dialogue/src/tools/repository/dialogue.tools.repository.service.ts#L18) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 139 | `NEST-MONGOOSE-005` | [apps/platform/src/app/platform.app.service.ts:47](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/platform/src/app/platform.app.service.ts#L47) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 140 | `NEST-MONGOOSE-005` | [apps/platform/src/auth/platform.auth.service.ts:56](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/platform/src/auth/platform.auth.service.ts#L56) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 141 | `NEST-MONGOOSE-005` | [apps/platform/src/mod/mod.registry.service.ts:18](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/platform/src/mod/mod.registry.service.ts#L18) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 142 | `NEST-MONGOOSE-005` | [apps/platform/src/monitoring/src/dataset/monitoring.dataset.service.ts:31](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/platform/src/monitoring/src/dataset/monitoring.dataset.service.ts#L31) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 143 | `NEST-MONGOOSE-005` | [apps/session/src/session.service.ts:72](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/session/src/session.service.ts#L72) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 144 | `NEST-MONGOOSE-005` | [apps/session/src/storage/session.storage.service.ts:24](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/session/src/storage/session.storage.service.ts#L24) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 145 | `NEST-MONGOOSE-005` | [apps/ui/src/privacy/ui.privacy.service.ts:11](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/ui/src/privacy/ui.privacy.service.ts#L11) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 146 | `NEST-MW-001` | [apps/api/src/sermas.base.module.ts:54](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/sermas.base.module.ts#L54) | Unresolved builder input |
| 147 | `NEST-PIPE-002` | [apps/api/src/main.ts:23](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/api/src/main.ts#L23) | Unresolved callable member transform |
| 148 | `NEST-REFLECTOR-001` | [apps/platform/src/auth/platform.auth.guard.ts:36](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/platform/src/auth/platform.auth.guard.ts#L36) | Unresolved argument of @nestjs/core#Reflector |
| 149 | `NEST-REFLECTOR-001` | [libs/auth/jwt.guard.ts:48](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/libs/auth/jwt.guard.ts#L48) | Unresolved argument of @nestjs/core#Reflector |
| 150 | `NEST-REFLECTOR-001` | [libs/auth/role.guard.ts:19](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/libs/auth/role.guard.ts#L19) | Unresolved argument of @nestjs/core#Reflector |
| 151 | `NEST-REFLECTOR-002` | [apps/platform/src/auth/platform.auth.guard.ts:28](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/platform/src/auth/platform.auth.guard.ts#L28) | Unresolved argument of @nestjs/core#Reflector |
| 152 | `NEST-REFLECTOR-002` | [apps/platform/src/auth/platform.auth.guard.ts:32](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/platform/src/auth/platform.auth.guard.ts#L32) | Unresolved argument of @nestjs/core#Reflector |
| 153 | `NEST-REFLECTOR-002` | [apps/platform/src/auth/platform.auth.guard.ts:142](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/apps/platform/src/auth/platform.auth.guard.ts#L142) | Unresolved argument of @nestjs/core#Reflector |
| 154 | `NEST-VALIDATE-002` | [libs/validation/validation-options.spec.ts:17](https://github.com/sermas-eu/sermas-api/blob/777bde8339c85fef184738b5886b5ce1d09ac0c8/libs/validation/validation-options.spec.ts#L17) | Unresolved argument of @nestjs/common#ValidationPipe |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.0 | 0 | 23 | 122 | 0 |
| `axios` | 1.21.1 | 0 | 56 | 6 | 27 |
| `@nestjs/event-emitter` | 12.0.3 | 0 | 63 | 0 | 0 |
| `@nestjs/mongoose` | 12.0.1 | 0 | 26 | 26 | 0 |
| `@nestjs/testing` | 12.6.0 | 0 | 16 | 0 | 0 |
| `openai` | 4.104.0 | 0 | 0 | 0 | 7 |
| `supertest` | 7.3.2 | 0 | 5 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 12.1.2 | 0 | 1 | 0 | 1 |
| `@nestjs/cache-manager` | 12.0.5 | 0 | 1 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 0 | 0 | 0 |
| `mongoose` | 9.12.2 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **194** | **154** | **35** |

<details>
<summary>Results by rule (45 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 20 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 1 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 9 | 1 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 10 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 1 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 8 | 1 | 1 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 5 | 0 | 5 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 2 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 9 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 10 |
| [`NEST-CACHE-002`](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/cache.module.ts#L61-L73) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 1 | 1 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 2 | 0 | 0 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 63 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 3 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 4 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 3 | 21 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 3 | 21 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 3 | 21 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 3 | 21 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 3 | 21 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-001`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L87) | 0 | 13 | 0 | 0 |
| [`NEST-MONGOOSE-002`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44) | 0 | 0 | 13 | 0 |
| [`NEST-MONGOOSE-004`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose-core.module.ts#L105-L111) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-005`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14) | 0 | 0 | 13 | 0 |
| [`NEST-MONGOOSE-006`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/factories/definitions.factory.ts#L18-L23) | 0 | 12 | 0 | 0 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 0 | 1 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 1 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 3 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 2 | 3 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 16 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 1 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 3 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 3 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `openai` 4.104.0 (rules cover 7.x).
- **No matching code.** The rules for `@nestjs/schedule`, `jsonwebtoken`, `mongoose`, `rxjs`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 56 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@google-cloud/speech`, `@google-cloud/text-to-speech`, `@keycloak/keycloak-admin-client`, `@keyv/redis`, `@nestjs/common`, `@nestjs/platform-express`, `@stoplight/json`, `@swc/core`, `@turf/turf`, `@types/cron`, `@types/express`, `@types/form-data`, `@types/geojson`, `@types/js-yaml`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/node-wav`, `@types/socket.io-client`, `@types/string-similarity`, `@types/supertest`, `@types/uuid`, `cache-manager`, `chromadb`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eta`, `fast-fuzzy`, `flatten-svg`, `form-data`, `globals`, `js-yaml`, `jwt-decode`, `keyv`, `microsoft-cognitiveservices-speech-sdk`, `minio`, `mqtt`, `openapi-client-axios`, `prettier`, `qrcode`, `reflect-metadata`, `sanitize-html`, `sharp`, `sox-stream`, `ssml-check-core`, `string-similarity`, `svgdom`, `typescript`, `typescript-eslint`, `ulidx`, `unplugin-swc`, `wavefile`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sermas-eu/sermas-api.git
cd sermas-api
git checkout 777bde8339c85fef184738b5886b5ce1d09ac0c8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

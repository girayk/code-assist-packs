# Abdelghani-Adel/charities-backend-core

The scan reported no problems. 288 of the 792 checks stayed open.

| | |
|---|---|
| Project | [Abdelghani-Adel/charities-backend-core](https://github.com/Abdelghani-Adel/charities-backend-core), "API for the Hurghada charities platform" |
| Commit | [`27cf52e`](https://github.com/Abdelghani-Adel/charities-backend-core/tree/27cf52e99d5ff48c5927c56aab818726de39c455) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 118 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 792 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 496 | The code follows the rule |
| Open | 288 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 8 | The rule does not concern this place or the installed version |
| **Total** | **792** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Abdelghani-Adel__charities-backend-core.csv](Abdelghani-Adel__charities-backend-core.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 273 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 6 | Another function builds it. |
| **Total** | **288** | |

<details>
<summary>All 288 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-ASYNC-CONTEXT-001` | [src/common/request-context.ts:29](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/common/request-context.ts#L29) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 2 | `NEST-ASYNC-CONTEXT-001` | [src/common/request-context.ts:43](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/common/request-context.ts#L43) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 3 | `NEST-DI-006` | [src/app.module.ts:86](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/app.module.ts#L86) | Unresolved registration path declaration:src/config/config.module.ts#AppConfig |
| 4 | `NEST-DI-006` | [src/auth/access.guard.ts:36](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/auth/access.guard.ts#L36) | Unsupported or implicit key |
| 5 | `NEST-DI-009` | [src/auth/access.guard.ts:36](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/auth/access.guard.ts#L36) | Unsupported or implicit key |
| 6 | `NEST-GLOBAL-001` | [src/app.module.ts:80](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/app.module.ts#L80) | Unresolved shared registration |
| 7 | `NEST-GLOBAL-002` | [src/app.module.ts:80](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/app.module.ts#L80) | Unresolved shared registration |
| 8 | `NEST-GLOBAL-003` | [src/app.module.ts:80](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/app.module.ts#L80) | Unresolved shared registration |
| 9 | `NEST-MOD-001` | [src/app.module.ts:32](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/app.module.ts#L32) | Unresolved import marker |
| 10 | `NEST-MOD-001` | [src/app.module.ts:55](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/app.module.ts#L55) | Unresolved import marker |
| 11 | `NEST-MOD-001` | [src/config/config.module.ts:17](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/config/config.module.ts#L17) | Unresolved import marker |
| 12 | `NEST-MOD-002` | [src/app.module.ts:32](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/app.module.ts#L32) | Unresolved import marker |
| 13 | `NEST-MOD-002` | [src/app.module.ts:55](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/app.module.ts#L55) | Unresolved import marker |
| 14 | `NEST-MOD-002` | [src/config/config.module.ts:17](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/config/config.module.ts#L17) | Unresolved import marker |
| 15 | `NEST-MOD-003` | [src/app.module.ts:32](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/app.module.ts#L32) | Unresolved import marker |
| 16 | `NEST-MOD-003` | [src/app.module.ts:55](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/app.module.ts#L55) | Unresolved import marker |
| 17 | `NEST-MOD-003` | [src/config/config.module.ts:17](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/config/config.module.ts#L17) | Unresolved import marker |
| 18 | `NEST-MOD-004` | [src/app.module.ts:32](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/app.module.ts#L32) | Unresolved collection entry |
| 19 | `NEST-MOD-004` | [src/app.module.ts:55](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/app.module.ts#L55) | Unresolved collection entry |
| 20 | `NEST-MOD-004` | [src/config/config.module.ts:17](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/config/config.module.ts#L17) | Unresolved collection entry |
| 21 | `NEST-MOD-005` | [src/app.module.ts:32](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/app.module.ts#L32) | Unresolved collection entry |
| 22 | `NEST-MOD-005` | [src/app.module.ts:55](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/app.module.ts#L55) | Unresolved collection entry |
| 23 | `NEST-MOD-005` | [src/config/config.module.ts:17](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/config/config.module.ts#L17) | Unresolved collection entry |
| 24 | `NEST-MW-001` | [src/app.module.ts:92](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/app.module.ts#L92) | Unresolved builder input |
| 25 | `NEST-PRV-001` | [src/app.module.ts:80](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/app.module.ts#L80) | Unresolved registration strategy |
| 26 | `NEST-REFLECTOR-001` | [src/auth/access.guard.ts:44](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/auth/access.guard.ts#L44) | Unresolved argument of @nestjs/core#Reflector |
| 27 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 28 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 29 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 30 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 31 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 32 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 33 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 34 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 35 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 36 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 37 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 38 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 39 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 40 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 41 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 42 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 43 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 44 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 45 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 46 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 47 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 48 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 49 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 50 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 51 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 52 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 53 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 54 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 55 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 56 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 57 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 58 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 59 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 60 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 61 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 62 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 63 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 64 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 65 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 66 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 67 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 68 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 69 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 70 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 71 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 72 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 73 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 74 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 75 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 76 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 77 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 78 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 79 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 80 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 81 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 82 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 83 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 84 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 85 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 86 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 87 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 88 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 89 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 90 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 91 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 92 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 93 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 94 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 95 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 96 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 97 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 98 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 99 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 100 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 101 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 102 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 103 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 104 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 105 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 106 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 107 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 108 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 109 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 110 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 111 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 112 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 113 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 114 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 115 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 116 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 117 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 118 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 119 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 120 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 121 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 122 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 123 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 124 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 125 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 126 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 127 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 128 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 129 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 130 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 131 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 132 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 133 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 134 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 135 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 136 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 137 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 138 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 139 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 140 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 141 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 142 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 143 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 144 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 145 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 146 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 147 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 148 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 149 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 150 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 151 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 152 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 153 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 154 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 155 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 156 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 157 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 158 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 159 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 160 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 161 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 162 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 163 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 164 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 165 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 166 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 167 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 168 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 169 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 170 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 171 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 172 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 173 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 174 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 175 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 176 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 177 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 178 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 179 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 180 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 181 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 182 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 183 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 184 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 185 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 186 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 187 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 188 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 189 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 190 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 191 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 192 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 193 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 194 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 195 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 196 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 197 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 198 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 199 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 200 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 201 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 202 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 203 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 204 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 205 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 206 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 207 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 208 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 209 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 210 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 211 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 212 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 213 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 214 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 215 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 216 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 217 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 218 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 219 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 220 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 221 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 222 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 223 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 224 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 225 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 226 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 227 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 228 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 229 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 230 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 231 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 232 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 233 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 234 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 235 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 236 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 237 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 238 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 239 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 240 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 241 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 242 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 243 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 244 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 245 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 246 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 247 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 248 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 249 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 250 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 251 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 252 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 253 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 254 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 255 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 256 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 257 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 258 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 259 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 260 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 261 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 262 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 263 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 264 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 265 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 266 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 267 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 268 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 269 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 270 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 271 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 272 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 273 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 274 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 275 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 276 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 277 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 278 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 279 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 280 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 281 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 282 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 283 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 284 | `NEST-THROTTLE-001` | [src/health/health.controller.ts:9](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/health/health.controller.ts#L9) | Unresolved numeric registration |
| 285 | `PRISMA-001` | [prisma/test-indigents.ts:166](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/prisma/test-indigents.ts#L166) | Unresolved argument of @prisma/client#PrismaClient |
| 286 | `PRISMA-011` | [prisma/seed.ts:11](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/prisma/seed.ts#L11) | Unresolved argument of @prisma/client#PrismaClient |
| 287 | `PRISMA-011` | [prisma/test-indigents.ts:22](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/prisma/test-indigents.ts#L22) | Unresolved argument of @prisma/client#PrismaClient |
| 288 | `ZOD-029` | [src/indigents/import/import.controller.ts:50](https://github.com/Abdelghani-Adel/charities-backend-core/blob/27cf52e99d5ff48c5927c56aab818726de39c455/src/indigents/import/import.controller.ts#L50) | Unresolved argument of zod#z.enum |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.7.4 | 0 | 349 | 26 | 2 |
| `@nestjs/throttler` | 6.8.0 | 0 | 4 | 258 | 0 |
| `zod` | 4.6.7 | 0 | 115 | 1 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 14 | 3 | 0 |
| `helmet` | 9.0.0 | 0 | 9 | 0 | 5 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 0 | 1 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/testing` | 12.7.4 | 0 | 1 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **496** | **288** | **8** |

<details>
<summary>Results by rule (60 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 18 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 76 | 2 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 77 | 1 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 1 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 23 | 3 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 23 | 3 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 23 | 3 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 23 | 3 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 23 | 3 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 25 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 18 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 12 | 0 | 0 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 1 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 4 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-001`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.guard.ts#L328-L349) | 0 | 0 | 258 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/standard-schema-validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 2 | 1 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 2 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 2 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 2 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 2 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 2 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 2 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 47 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 29 | 1 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 30 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/swagger`, `cookie-parser`, `pg`, `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@prisma/adapter-pg`, `@types/cookie-parser`, `@types/express`, `@types/node`, `@types/pg`, `@types/supertest`, `@vitest/coverage-v8`, `argon2`, `csv-parse`, `dotenv`, `esbuild`, `fflate`, `nestjs-pino`, `oxlint`, `oxlint-tsgolint`, `pino-http`, `pino-pretty`, `prettier`, `prisma`, `read-excel-file`, `reflect-metadata`, `source-map-support`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Abdelghani-Adel/charities-backend-core.git
cd charities-backend-core
git checkout 27cf52e99d5ff48c5927c56aab818726de39c455
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# aabhushanCD/spims

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [aabhushanCD/spims](https://github.com/aabhushanCD/spims), "Smart Pharmacy Inventory Management System — root quality-gate scripts" |
| Commit | [`68b0f09`](https://github.com/aabhushanCD/spims/tree/68b0f09fd7cfb256956656327a9e7e1653d9d646) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 763 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,305 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 1,994 | The code follows the rule |
| Open | 262 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 48 | The rule does not concern this place or the installed version |
| **Total** | **2,305** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aabhushanCD__spims.csv](aabhushanCD__spims.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `MONGOOSE-009`, 1 place

| | |
|---|---|
| Rule | `MONGOOSE-009` ([source](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L95-L114)) |
| Severity | Warning |
| Library | `mongoose` 9.12.2 |
| Review | Confirmed by reading the code |

**Problem.** The `new` and `returnOriginal` options of findOneAndUpdate(), findByIdAndUpdate() and findOneAndReplace() are deprecated since Mongoose 9.2.0 and print a runtime deprecation warning.

**Fix.** Use returnDocument: 'after' (previously new: true / returnOriginal: false) or returnDocument: 'before'.

<details>
<summary>The place</summary>

- [server/src/modules/sales/repo/counter.repo.ts:19](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/repo/counter.repo.ts#L19)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 242 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 20 | It is added in a way that the source does not show completely. |
| **Total** | **262** | |

<details>
<summary>All 262 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [client/src/api/apiClient.ts:54](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/api/apiClient.ts#L54) | Cannot verify axios#default.create baseUrl, withXsrfToken |
| 2 | `AXIOS-008` | [client/src/api/apiClient.ts:54](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/api/apiClient.ts#L54) | Cannot verify axios#default.create transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercep |
| 3 | `AXIOS-011` | [client/src/api/apiClient.ts:54](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/api/apiClient.ts#L54) | Cannot verify axios#default.create validateStatus |
| 4 | `EXPRESS-005` | [server/src/app/createApp.ts:165](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/app/createApp.ts#L165) | A condition decides whether express#default runs |
| 5 | `EXPRESS-005` | [server/src/app/createApp.ts:168](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/app/createApp.ts#L168) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [server/src/modules/config/routes/config.route.test.ts:9](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/config/routes/config.route.test.ts#L9) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-007` | [server/src/app/createApp.ts:131](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/app/createApp.ts#L131) | Unresolved argument of express#default |
| 8 | `EXPRESS-010` | [server/src/app/createApp.ts:64](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/app/createApp.ts#L64) | A condition decides whether express#default runs |
| 9 | `EXPRESS-010` | [server/src/app/createApp.ts:66](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/app/createApp.ts#L66) | A condition decides whether express#default runs |
| 10 | `EXPRESS-011` | [server/src/app/createApp.ts:64](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/app/createApp.ts#L64) | A condition decides whether express#default runs |
| 11 | `EXPRESS-011` | [server/src/app/createApp.ts:66](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/app/createApp.ts#L66) | A condition decides whether express#default runs |
| 12 | `EXPRESS-022` | [server/src/app/createApp.ts:151](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/app/createApp.ts#L151) | A condition decides whether express#default.Router runs |
| 13 | `EXPRESS-022` | [server/src/modules/audit/routes/audit.routes.ts:9](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/audit/routes/audit.routes.ts#L9) | Unresolved argument of express#Router |
| 14 | `EXPRESS-022` | [server/src/modules/auth/routes/auth.route.ts:89](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/auth/routes/auth.route.ts#L89) | Unresolved argument of express#default.Router |
| 15 | `EXPRESS-022` | [server/src/modules/auth/routes/auth.route.ts:98](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/auth/routes/auth.route.ts#L98) | Unresolved argument of express#default.Router |
| 16 | `EXPRESS-022` | [server/src/modules/auth/routes/auth.route.ts:108](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/auth/routes/auth.route.ts#L108) | Unresolved argument of express#default.Router |
| 17 | `EXPRESS-022` | [server/src/modules/auth/routes/auth.route.ts:128](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/auth/routes/auth.route.ts#L128) | Unresolved argument of express#default.Router |
| 18 | `EXPRESS-022` | [server/src/modules/auth/routes/auth.route.ts:137](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/auth/routes/auth.route.ts#L137) | Unresolved argument of express#default.Router |
| 19 | `EXPRESS-022` | [server/src/modules/auth/routes/auth.route.ts:146](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/auth/routes/auth.route.ts#L146) | Unresolved argument of express#default.Router |
| 20 | `EXPRESS-022` | [server/src/modules/auth/routes/auth.route.ts:155](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/auth/routes/auth.route.ts#L155) | Unresolved argument of express#default.Router |
| 21 | `EXPRESS-022` | [server/src/modules/batch/routes/batch.routes.ts:24](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/batch/routes/batch.routes.ts#L24) | Unresolved argument of express#Router |
| 22 | `EXPRESS-022` | [server/src/modules/batch/routes/batch.routes.ts:25](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/batch/routes/batch.routes.ts#L25) | Unresolved argument of express#Router |
| 23 | `EXPRESS-022` | [server/src/modules/batch/routes/batch.routes.ts:30](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/batch/routes/batch.routes.ts#L30) | Unresolved argument of express#Router |
| 24 | `EXPRESS-022` | [server/src/modules/batch/routes/batch.routes.ts:32](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/batch/routes/batch.routes.ts#L32) | Unresolved argument of express#Router |
| 25 | `EXPRESS-022` | [server/src/modules/batch/routes/batch.routes.ts:37](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/batch/routes/batch.routes.ts#L37) | Unresolved argument of express#Router |
| 26 | `EXPRESS-022` | [server/src/modules/batch/routes/batch.routes.ts:43](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/batch/routes/batch.routes.ts#L43) | Unresolved argument of express#Router |
| 27 | `EXPRESS-022` | [server/src/modules/batch/routes/batch.routes.ts:47](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/batch/routes/batch.routes.ts#L47) | Unresolved argument of express#Router |
| 28 | `EXPRESS-022` | [server/src/modules/batch/routes/batch.routes.ts:52](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/batch/routes/batch.routes.ts#L52) | Unresolved argument of express#Router |
| 29 | `EXPRESS-022` | [server/src/modules/batch/routes/batch.routes.ts:58](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/batch/routes/batch.routes.ts#L58) | Unresolved argument of express#Router |
| 30 | `EXPRESS-022` | [server/src/modules/batch/routes/batch.routes.ts:64](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/batch/routes/batch.routes.ts#L64) | Unresolved argument of express#Router |
| 31 | `EXPRESS-022` | [server/src/modules/batch/routes/batch.routes.ts:70](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/batch/routes/batch.routes.ts#L70) | Unresolved argument of express#Router |
| 32 | `EXPRESS-022` | [server/src/modules/batch/routes/batch.routes.ts:76](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/batch/routes/batch.routes.ts#L76) | Unresolved argument of express#Router |
| 33 | `EXPRESS-022` | [server/src/modules/batch/routes/batch.routes.ts:82](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/batch/routes/batch.routes.ts#L82) | Unresolved argument of express#Router |
| 34 | `EXPRESS-022` | [server/src/modules/batch/routes/batch.routes.ts:88](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/batch/routes/batch.routes.ts#L88) | Unresolved argument of express#Router |
| 35 | `EXPRESS-022` | [server/src/modules/batch/routes/batch.routes.ts:94](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/batch/routes/batch.routes.ts#L94) | Unresolved argument of express#Router |
| 36 | `EXPRESS-022` | [server/src/modules/batch/routes/batch.routes.ts:99](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/batch/routes/batch.routes.ts#L99) | Unresolved argument of express#Router |
| 37 | `EXPRESS-022` | [server/src/modules/customer/routes/customer.routes.ts:18](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/customer/routes/customer.routes.ts#L18) | Unresolved argument of express#Router |
| 38 | `EXPRESS-022` | [server/src/modules/customer/routes/customer.routes.ts:23](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/customer/routes/customer.routes.ts#L23) | Unresolved argument of express#Router |
| 39 | `EXPRESS-022` | [server/src/modules/customer/routes/customer.routes.ts:28](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/customer/routes/customer.routes.ts#L28) | Unresolved argument of express#Router |
| 40 | `EXPRESS-022` | [server/src/modules/customer/routes/customer.routes.ts:33](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/customer/routes/customer.routes.ts#L33) | Unresolved argument of express#Router |
| 41 | `EXPRESS-022` | [server/src/modules/customer/routes/customer.routes.ts:39](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/customer/routes/customer.routes.ts#L39) | Unresolved argument of express#Router |
| 42 | `EXPRESS-022` | [server/src/modules/dashboard/routes/dashboard.routes.ts:6](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/dashboard/routes/dashboard.routes.ts#L6) | Unresolved argument of express#Router |
| 43 | `EXPRESS-022` | [server/src/modules/dashboard/routes/dashboard.routes.ts:7](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/dashboard/routes/dashboard.routes.ts#L7) | Unresolved argument of express#Router |
| 44 | `EXPRESS-022` | [server/src/modules/dashboard/routes/dashboard.routes.ts:8](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/dashboard/routes/dashboard.routes.ts#L8) | Unresolved argument of express#Router |
| 45 | `EXPRESS-022` | [server/src/modules/dashboard/routes/dashboard.routes.ts:9](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/dashboard/routes/dashboard.routes.ts#L9) | Unresolved argument of express#Router |
| 46 | `EXPRESS-022` | [server/src/modules/dashboard/routes/dashboard.routes.ts:10](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/dashboard/routes/dashboard.routes.ts#L10) | Unresolved argument of express#Router |
| 47 | `EXPRESS-022` | [server/src/modules/dashboard/routes/dashboard.routes.ts:11](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/dashboard/routes/dashboard.routes.ts#L11) | Unresolved argument of express#Router |
| 48 | `EXPRESS-022` | [server/src/modules/dashboard/routes/dashboard.routes.ts:12](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/dashboard/routes/dashboard.routes.ts#L12) | Unresolved argument of express#Router |
| 49 | `EXPRESS-022` | [server/src/modules/dashboard/routes/dashboard.routes.ts:13](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/dashboard/routes/dashboard.routes.ts#L13) | Unresolved argument of express#Router |
| 50 | `EXPRESS-022` | [server/src/modules/dashboard/routes/dashboard.routes.ts:14](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/dashboard/routes/dashboard.routes.ts#L14) | Unresolved argument of express#Router |
| 51 | `EXPRESS-022` | [server/src/modules/dashboard/routes/dashboard.routes.ts:15](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/dashboard/routes/dashboard.routes.ts#L15) | Unresolved argument of express#Router |
| 52 | `EXPRESS-022` | [server/src/modules/dashboard/routes/dashboard.routes.ts:16](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/dashboard/routes/dashboard.routes.ts#L16) | Unresolved argument of express#Router |
| 53 | `EXPRESS-022` | [server/src/modules/dashboard/routes/dashboard.routes.ts:17](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/dashboard/routes/dashboard.routes.ts#L17) | Unresolved argument of express#Router |
| 54 | `EXPRESS-022` | [server/src/modules/dashboard/routes/dashboard.routes.ts:18](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/dashboard/routes/dashboard.routes.ts#L18) | Unresolved argument of express#Router |
| 55 | `EXPRESS-022` | [server/src/modules/dashboard/routes/dashboard.routes.ts:19](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/dashboard/routes/dashboard.routes.ts#L19) | Unresolved argument of express#Router |
| 56 | `EXPRESS-022` | [server/src/modules/dashboard/routes/dashboard.routes.ts:20](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/dashboard/routes/dashboard.routes.ts#L20) | Unresolved argument of express#Router |
| 57 | `EXPRESS-022` | [server/src/modules/dashboard/routes/dashboard.routes.ts:21](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/dashboard/routes/dashboard.routes.ts#L21) | Unresolved argument of express#Router |
| 58 | `EXPRESS-022` | [server/src/modules/dashboard/routes/dashboard.routes.ts:22](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/dashboard/routes/dashboard.routes.ts#L22) | Unresolved argument of express#Router |
| 59 | `EXPRESS-022` | [server/src/modules/dashboard/routes/dashboard.routes.ts:23](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/dashboard/routes/dashboard.routes.ts#L23) | Unresolved argument of express#Router |
| 60 | `EXPRESS-022` | [server/src/modules/inventory/routes/inventory.routes.ts:26](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/inventory/routes/inventory.routes.ts#L26) | Unresolved argument of express#Router |
| 61 | `EXPRESS-022` | [server/src/modules/inventory/routes/inventory.routes.ts:32](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/inventory/routes/inventory.routes.ts#L32) | Unresolved argument of express#Router |
| 62 | `EXPRESS-022` | [server/src/modules/inventory/routes/inventory.routes.ts:36](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/inventory/routes/inventory.routes.ts#L36) | Unresolved argument of express#Router |
| 63 | `EXPRESS-022` | [server/src/modules/inventory/routes/inventory.routes.ts:41](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/inventory/routes/inventory.routes.ts#L41) | Unresolved argument of express#Router |
| 64 | `EXPRESS-022` | [server/src/modules/inventory/routes/inventory.routes.ts:47](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/inventory/routes/inventory.routes.ts#L47) | Unresolved argument of express#Router |
| 65 | `EXPRESS-022` | [server/src/modules/inventory/routes/inventory.routes.ts:52](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/inventory/routes/inventory.routes.ts#L52) | Unresolved argument of express#Router |
| 66 | `EXPRESS-022` | [server/src/modules/inventory/routes/inventory.routes.ts:58](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/inventory/routes/inventory.routes.ts#L58) | Unresolved argument of express#Router |
| 67 | `EXPRESS-022` | [server/src/modules/inventory/routes/inventory.routes.ts:64](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/inventory/routes/inventory.routes.ts#L64) | Unresolved argument of express#Router |
| 68 | `EXPRESS-022` | [server/src/modules/inventory/routes/inventory.routes.ts:70](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/inventory/routes/inventory.routes.ts#L70) | Unresolved argument of express#Router |
| 69 | `EXPRESS-022` | [server/src/modules/inventory/routes/inventory.routes.ts:76](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/inventory/routes/inventory.routes.ts#L76) | Unresolved argument of express#Router |
| 70 | `EXPRESS-022` | [server/src/modules/inventory/routes/inventory.routes.ts:82](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/inventory/routes/inventory.routes.ts#L82) | Unresolved argument of express#Router |
| 71 | `EXPRESS-022` | [server/src/modules/inventory/routes/inventory.routes.ts:88](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/inventory/routes/inventory.routes.ts#L88) | Unresolved argument of express#Router |
| 72 | `EXPRESS-022` | [server/src/modules/inventory/routes/inventory.routes.ts:95](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/inventory/routes/inventory.routes.ts#L95) | Unresolved argument of express#Router |
| 73 | `EXPRESS-022` | [server/src/modules/inventory/routes/inventory.routes.ts:101](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/inventory/routes/inventory.routes.ts#L101) | Unresolved argument of express#Router |
| 74 | `EXPRESS-022` | [server/src/modules/inventory/routes/inventory.routes.ts:107](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/inventory/routes/inventory.routes.ts#L107) | Unresolved argument of express#Router |
| 75 | `EXPRESS-022` | [server/src/modules/medicine/routes/brand.route.ts:21](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/medicine/routes/brand.route.ts#L21) | Unresolved argument of express#default.Router |
| 76 | `EXPRESS-022` | [server/src/modules/medicine/routes/brand.route.ts:47](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/medicine/routes/brand.route.ts#L47) | Unresolved argument of express#default.Router |
| 77 | `EXPRESS-022` | [server/src/modules/medicine/routes/category.route.ts:21](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/medicine/routes/category.route.ts#L21) | Unresolved argument of express#default.Router |
| 78 | `EXPRESS-022` | [server/src/modules/medicine/routes/category.route.ts:47](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/medicine/routes/category.route.ts#L47) | Unresolved argument of express#default.Router |
| 79 | `EXPRESS-022` | [server/src/modules/medicine/routes/genericName.route.ts:21](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/medicine/routes/genericName.route.ts#L21) | Unresolved argument of express#default.Router |
| 80 | `EXPRESS-022` | [server/src/modules/medicine/routes/genericName.route.ts:47](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/medicine/routes/genericName.route.ts#L47) | Unresolved argument of express#default.Router |
| 81 | `EXPRESS-022` | [server/src/modules/medicine/routes/medicine.route.ts:22](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/medicine/routes/medicine.route.ts#L22) | Unresolved argument of express#default.Router |
| 82 | `EXPRESS-022` | [server/src/modules/medicine/routes/medicine.route.ts:29](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/medicine/routes/medicine.route.ts#L29) | Unresolved argument of express#default.Router |
| 83 | `EXPRESS-022` | [server/src/modules/medicine/routes/medicine.route.ts:37](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/medicine/routes/medicine.route.ts#L37) | Unresolved argument of express#default.Router |
| 84 | `EXPRESS-022` | [server/src/modules/medicine/routes/medicine.route.ts:52](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/medicine/routes/medicine.route.ts#L52) | Unresolved argument of express#default.Router |
| 85 | `EXPRESS-022` | [server/src/modules/medicine/routes/medicine.route.ts:60](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/medicine/routes/medicine.route.ts#L60) | Unresolved argument of express#default.Router |
| 86 | `EXPRESS-022` | [server/src/modules/medicine/routes/medicine.route.ts:69](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/medicine/routes/medicine.route.ts#L69) | Unresolved argument of express#default.Router |
| 87 | `EXPRESS-022` | [server/src/modules/medicine/routes/unit.route.ts:25](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/medicine/routes/unit.route.ts#L25) | Unresolved argument of express#default.Router |
| 88 | `EXPRESS-022` | [server/src/modules/medicine/routes/unit.route.ts:29](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/medicine/routes/unit.route.ts#L29) | Unresolved argument of express#default.Router |
| 89 | `EXPRESS-022` | [server/src/modules/medicine/routes/unit.route.ts:32](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/medicine/routes/unit.route.ts#L32) | Unresolved argument of express#default.Router |
| 90 | `EXPRESS-022` | [server/src/modules/medicine/routes/unit.route.ts:36](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/medicine/routes/unit.route.ts#L36) | Unresolved argument of express#default.Router |
| 91 | `EXPRESS-022` | [server/src/modules/medicine/routes/unit.route.ts:39](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/medicine/routes/unit.route.ts#L39) | Unresolved argument of express#default.Router |
| 92 | `EXPRESS-022` | [server/src/modules/notification/routes/notification.routes.ts:13](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/notification/routes/notification.routes.ts#L13) | Unresolved argument of express#Router |
| 93 | `EXPRESS-022` | [server/src/modules/notification/routes/notification.routes.ts:14](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/notification/routes/notification.routes.ts#L14) | Unresolved argument of express#Router |
| 94 | `EXPRESS-022` | [server/src/modules/notification/routes/notification.routes.ts:15](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/notification/routes/notification.routes.ts#L15) | Unresolved argument of express#Router |
| 95 | `EXPRESS-022` | [server/src/modules/notification/routes/notification.routes.ts:17](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/notification/routes/notification.routes.ts#L17) | Unresolved argument of express#Router |
| 96 | `EXPRESS-022` | [server/src/modules/notification/routes/notification.routes.ts:18](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/notification/routes/notification.routes.ts#L18) | Unresolved argument of express#Router |
| 97 | `EXPRESS-022` | [server/src/modules/notification/routes/notification.routes.ts:23](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/notification/routes/notification.routes.ts#L23) | Unresolved argument of express#Router |
| 98 | `EXPRESS-022` | [server/src/modules/notification/routes/notification.routes.ts:27](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/notification/routes/notification.routes.ts#L27) | Unresolved argument of express#Router |
| 99 | `EXPRESS-022` | [server/src/modules/notification/routes/notification.routes.ts:33](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/notification/routes/notification.routes.ts#L33) | Unresolved argument of express#Router |
| 100 | `EXPRESS-022` | [server/src/modules/notification/routes/notification.routes.ts:35](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/notification/routes/notification.routes.ts#L35) | Unresolved argument of express#Router |
| 101 | `EXPRESS-022` | [server/src/modules/notification/routes/notification.routes.ts:40](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/notification/routes/notification.routes.ts#L40) | Unresolved argument of express#Router |
| 102 | `EXPRESS-022` | [server/src/modules/notification/routes/notification.routes.ts:57](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/notification/routes/notification.routes.ts#L57) | Unresolved argument of express#Router |
| 103 | `EXPRESS-022` | [server/src/modules/notification/routes/notificationTemplate.routes.ts:27](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/notification/routes/notificationTemplate.routes.ts#L27) | Unresolved argument of express#Router |
| 104 | `EXPRESS-022` | [server/src/modules/notification/routes/notificationTemplate.routes.ts:45](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/notification/routes/notificationTemplate.routes.ts#L45) | Unresolved argument of express#Router |
| 105 | `EXPRESS-022` | [server/src/modules/purchase/routes/purchase.route.ts:39](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchase/routes/purchase.route.ts#L39) | Unresolved argument of express#Router |
| 106 | `EXPRESS-022` | [server/src/modules/purchase/routes/purchase.route.ts:47](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchase/routes/purchase.route.ts#L47) | Unresolved argument of express#Router |
| 107 | `EXPRESS-022` | [server/src/modules/purchase/routes/purchase.route.ts:55](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchase/routes/purchase.route.ts#L55) | Unresolved argument of express#Router |
| 108 | `EXPRESS-022` | [server/src/modules/purchase/routes/purchase.route.ts:63](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchase/routes/purchase.route.ts#L63) | Unresolved argument of express#Router |
| 109 | `EXPRESS-022` | [server/src/modules/purchase/routes/purchase.route.ts:71](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchase/routes/purchase.route.ts#L71) | Unresolved argument of express#Router |
| 110 | `EXPRESS-022` | [server/src/modules/purchase/routes/purchase.route.ts:79](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchase/routes/purchase.route.ts#L79) | Unresolved argument of express#Router |
| 111 | `EXPRESS-022` | [server/src/modules/purchase/routes/purchase.route.ts:87](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchase/routes/purchase.route.ts#L87) | Unresolved argument of express#Router |
| 112 | `EXPRESS-022` | [server/src/modules/purchase/routes/purchase.route.ts:96](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchase/routes/purchase.route.ts#L96) | Unresolved argument of express#Router |
| 113 | `EXPRESS-022` | [server/src/modules/purchase/routes/purchase.route.ts:103](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchase/routes/purchase.route.ts#L103) | Unresolved argument of express#Router |
| 114 | `EXPRESS-022` | [server/src/modules/purchase/routes/purchase.route.ts:111](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchase/routes/purchase.route.ts#L111) | Unresolved argument of express#Router |
| 115 | `EXPRESS-022` | [server/src/modules/purchase/routes/purchase.route.ts:123](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchase/routes/purchase.route.ts#L123) | Unresolved argument of express#Router |
| 116 | `EXPRESS-022` | [server/src/modules/purchase/routes/purchase.route.ts:131](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchase/routes/purchase.route.ts#L131) | Unresolved argument of express#Router |
| 117 | `EXPRESS-022` | [server/src/modules/purchase/routes/purchase.route.ts:140](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchase/routes/purchase.route.ts#L140) | Unresolved argument of express#Router |
| 118 | `EXPRESS-022` | [server/src/modules/purchase/routes/purchase.route.ts:149](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchase/routes/purchase.route.ts#L149) | Unresolved argument of express#Router |
| 119 | `EXPRESS-022` | [server/src/modules/purchase/routes/purchase.route.ts:161](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchase/routes/purchase.route.ts#L161) | Unresolved argument of express#Router |
| 120 | `EXPRESS-022` | [server/src/modules/purchase/routes/purchase.route.ts:169](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchase/routes/purchase.route.ts#L169) | Unresolved argument of express#Router |
| 121 | `EXPRESS-022` | [server/src/modules/purchaseReturn/routes/purchaseReturn.routes.ts:18](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchaseReturn/routes/purchaseReturn.routes.ts#L18) | Unresolved argument of express#Router |
| 122 | `EXPRESS-022` | [server/src/modules/purchaseReturn/routes/purchaseReturn.routes.ts:23](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchaseReturn/routes/purchaseReturn.routes.ts#L23) | Unresolved argument of express#Router |
| 123 | `EXPRESS-022` | [server/src/modules/purchaseReturn/routes/purchaseReturn.routes.ts:28](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchaseReturn/routes/purchaseReturn.routes.ts#L28) | Unresolved argument of express#Router |
| 124 | `EXPRESS-022` | [server/src/modules/purchaseReturn/routes/purchaseReturn.routes.ts:34](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchaseReturn/routes/purchaseReturn.routes.ts#L34) | Unresolved argument of express#Router |
| 125 | `EXPRESS-022` | [server/src/modules/purchaseReturn/routes/purchaseReturn.routes.ts:39](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchaseReturn/routes/purchaseReturn.routes.ts#L39) | Unresolved argument of express#Router |
| 126 | `EXPRESS-022` | [server/src/modules/purchaseReturn/routes/purchaseReturn.routes.ts:44](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchaseReturn/routes/purchaseReturn.routes.ts#L44) | Unresolved argument of express#Router |
| 127 | `EXPRESS-022` | [server/src/modules/purchaseReturn/routes/purchaseReturn.routes.ts:49](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchaseReturn/routes/purchaseReturn.routes.ts#L49) | Unresolved argument of express#Router |
| 128 | `EXPRESS-022` | [server/src/modules/purchaseReturn/routes/purchaseReturn.routes.ts:54](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchaseReturn/routes/purchaseReturn.routes.ts#L54) | Unresolved argument of express#Router |
| 129 | `EXPRESS-022` | [server/src/modules/sales/routes/return.routes.ts:21](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/return.routes.ts#L21) | Unresolved argument of express#Router |
| 130 | `EXPRESS-022` | [server/src/modules/sales/routes/return.routes.ts:22](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/return.routes.ts#L22) | Unresolved argument of express#Router |
| 131 | `EXPRESS-022` | [server/src/modules/sales/routes/return.routes.ts:29](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/return.routes.ts#L29) | Unresolved argument of express#Router |
| 132 | `EXPRESS-022` | [server/src/modules/sales/routes/return.routes.ts:35](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/return.routes.ts#L35) | Unresolved argument of express#Router |
| 133 | `EXPRESS-022` | [server/src/modules/sales/routes/return.routes.ts:41](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/return.routes.ts#L41) | Unresolved argument of express#Router |
| 134 | `EXPRESS-022` | [server/src/modules/sales/routes/return.routes.ts:46](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/return.routes.ts#L46) | Unresolved argument of express#Router |
| 135 | `EXPRESS-022` | [server/src/modules/sales/routes/return.routes.ts:51](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/return.routes.ts#L51) | Unresolved argument of express#Router |
| 136 | `EXPRESS-022` | [server/src/modules/sales/routes/return.routes.ts:59](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/return.routes.ts#L59) | Unresolved argument of express#Router |
| 137 | `EXPRESS-022` | [server/src/modules/sales/routes/return.routes.ts:64](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/return.routes.ts#L64) | Unresolved argument of express#Router |
| 138 | `EXPRESS-022` | [server/src/modules/sales/routes/saleItem.routes.ts:17](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/saleItem.routes.ts#L17) | Unresolved argument of express#Router |
| 139 | `EXPRESS-022` | [server/src/modules/sales/routes/saleItem.routes.ts:18](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/saleItem.routes.ts#L18) | Unresolved argument of express#Router |
| 140 | `EXPRESS-022` | [server/src/modules/sales/routes/saleItem.routes.ts:23](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/saleItem.routes.ts#L23) | Unresolved argument of express#Router |
| 141 | `EXPRESS-022` | [server/src/modules/sales/routes/saleItem.routes.ts:28](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/saleItem.routes.ts#L28) | Unresolved argument of express#Router |
| 142 | `EXPRESS-022` | [server/src/modules/sales/routes/sales.routes.ts:19](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/sales.routes.ts#L19) | Unresolved argument of express#Router |
| 143 | `EXPRESS-022` | [server/src/modules/sales/routes/sales.routes.ts:26](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/sales.routes.ts#L26) | Unresolved argument of express#Router |
| 144 | `EXPRESS-022` | [server/src/modules/sales/routes/sales.routes.ts:33](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/sales.routes.ts#L33) | Unresolved argument of express#Router |
| 145 | `EXPRESS-022` | [server/src/modules/sales/routes/sales.routes.ts:40](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/sales.routes.ts#L40) | Unresolved argument of express#Router |
| 146 | `EXPRESS-022` | [server/src/modules/sales/routes/sales.routes.ts:46](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/sales.routes.ts#L46) | Unresolved argument of express#Router |
| 147 | `EXPRESS-022` | [server/src/modules/sales/routes/sales.routes.ts:54](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/sales.routes.ts#L54) | Unresolved argument of express#Router |
| 148 | `EXPRESS-022` | [server/src/modules/sales/routes/sales.routes.ts:61](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/sales.routes.ts#L61) | Unresolved argument of express#Router |
| 149 | `EXPRESS-022` | [server/src/modules/sales/routes/sales.routes.ts:69](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/sales/routes/sales.routes.ts#L69) | Unresolved argument of express#Router |
| 150 | `EXPRESS-022` | [server/src/modules/smartReorder/routes/smartReorder.routes.ts:21](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/smartReorder/routes/smartReorder.routes.ts#L21) | Unresolved argument of express#Router |
| 151 | `EXPRESS-022` | [server/src/modules/smartReorder/routes/smartReorder.routes.ts:22](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/smartReorder/routes/smartReorder.routes.ts#L22) | Unresolved argument of express#Router |
| 152 | `EXPRESS-022` | [server/src/modules/smartReorder/routes/smartReorder.routes.ts:33](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/smartReorder/routes/smartReorder.routes.ts#L33) | Unresolved argument of express#Router |
| 153 | `EXPRESS-022` | [server/src/modules/smartReorder/routes/smartReorder.routes.ts:38](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/smartReorder/routes/smartReorder.routes.ts#L38) | Unresolved argument of express#Router |
| 154 | `EXPRESS-022` | [server/src/modules/stocktake/routes/stocktake.routes.ts:18](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/stocktake/routes/stocktake.routes.ts#L18) | Unresolved argument of express#Router |
| 155 | `EXPRESS-022` | [server/src/modules/stocktake/routes/stocktake.routes.ts:23](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/stocktake/routes/stocktake.routes.ts#L23) | Unresolved argument of express#Router |
| 156 | `EXPRESS-022` | [server/src/modules/stocktake/routes/stocktake.routes.ts:28](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/stocktake/routes/stocktake.routes.ts#L28) | Unresolved argument of express#Router |
| 157 | `EXPRESS-022` | [server/src/modules/stocktake/routes/stocktake.routes.ts:33](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/stocktake/routes/stocktake.routes.ts#L33) | Unresolved argument of express#Router |
| 158 | `EXPRESS-022` | [server/src/modules/stocktake/routes/stocktake.routes.ts:39](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/stocktake/routes/stocktake.routes.ts#L39) | Unresolved argument of express#Router |
| 159 | `EXPRESS-022` | [server/src/modules/stocktake/routes/stocktake.routes.ts:44](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/stocktake/routes/stocktake.routes.ts#L44) | Unresolved argument of express#Router |
| 160 | `EXPRESS-022` | [server/src/modules/supplier/routes/supplier.route.ts:23](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/supplier/routes/supplier.route.ts#L23) | Unresolved argument of express#Router |
| 161 | `EXPRESS-022` | [server/src/modules/supplier/routes/supplier.route.ts:29](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/supplier/routes/supplier.route.ts#L29) | Unresolved argument of express#Router |
| 162 | `EXPRESS-022` | [server/src/modules/supplier/routes/supplier.route.ts:35](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/supplier/routes/supplier.route.ts#L35) | Unresolved argument of express#Router |
| 163 | `EXPRESS-022` | [server/src/modules/supplier/routes/supplier.route.ts:42](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/supplier/routes/supplier.route.ts#L42) | Unresolved argument of express#Router |
| 164 | `EXPRESS-022` | [server/src/modules/user/routes/user.route.ts:48](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/user/routes/user.route.ts#L48) | Unresolved argument of express#default.Router |
| 165 | `EXPRESS-022` | [server/src/modules/user/routes/user.route.ts:54](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/user/routes/user.route.ts#L54) | Unresolved argument of express#default.Router |
| 166 | `EXPRESS-022` | [server/src/modules/user/routes/user.route.ts:60](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/user/routes/user.route.ts#L60) | Unresolved argument of express#default.Router |
| 167 | `EXPRESS-022` | [server/src/modules/user/routes/user.route.ts:66](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/user/routes/user.route.ts#L66) | Unresolved argument of express#default.Router |
| 168 | `EXPRESS-022` | [server/src/modules/user/routes/user.route.ts:72](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/user/routes/user.route.ts#L72) | Unresolved argument of express#default.Router |
| 169 | `EXPRESS-022` | [server/src/modules/user/routes/user.route.ts:78](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/user/routes/user.route.ts#L78) | Unresolved argument of express#default.Router |
| 170 | `EXPRESS-022` | [server/src/modules/user/routes/user.route.ts:85](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/user/routes/user.route.ts#L85) | Unresolved argument of express#default.Router |
| 171 | `IOREDIS-009` | [server/src/config/redis.config.ts:12](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/config/redis.config.ts#L12) | A condition decides whether ioredis#Redis runs |
| 172 | `IOREDIS-009` | [server/src/config/redis.config.ts:13](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/config/redis.config.ts#L13) | A condition decides whether ioredis#Redis runs |
| 173 | `IOREDIS-010` | [server/src/config/redis.config.ts:12](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/config/redis.config.ts#L12) | A condition decides whether ioredis#Redis runs |
| 174 | `IOREDIS-010` | [server/src/config/redis.config.ts:13](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/config/redis.config.ts#L13) | A condition decides whether ioredis#Redis runs |
| 175 | `IOREDIS-011` | [server/src/config/redis.config.ts:12](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/config/redis.config.ts#L12) | A condition decides whether ioredis#Redis runs |
| 176 | `IOREDIS-011` | [server/src/config/redis.config.ts:13](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/config/redis.config.ts#L13) | A condition decides whether ioredis#Redis runs |
| 177 | `IOREDIS-016` | [server/src/config/redis.config.ts:12](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/config/redis.config.ts#L12) | A condition decides whether ioredis#Redis runs |
| 178 | `IOREDIS-016` | [server/src/config/redis.config.ts:13](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/config/redis.config.ts#L13) | A condition decides whether ioredis#Redis runs |
| 179 | `IOREDIS-017` | [server/src/config/redis.config.ts:12](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/config/redis.config.ts#L12) | A condition decides whether ioredis#Redis runs |
| 180 | `IOREDIS-017` | [server/src/config/redis.config.ts:13](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/config/redis.config.ts#L13) | A condition decides whether ioredis#Redis runs |
| 181 | `IOREDIS-019` | [server/src/config/redis.config.ts:12](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/config/redis.config.ts#L12) | A condition decides whether ioredis#Redis runs |
| 182 | `IOREDIS-019` | [server/src/config/redis.config.ts:13](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/config/redis.config.ts#L13) | A condition decides whether ioredis#Redis runs |
| 183 | `JWT-002` | [server/src/modules/auth/utils/authTokens.ts:55](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/auth/utils/authTokens.ts#L55) | Unresolved argument of jsonwebtoken#default.sign |
| 184 | `JWT-002` | [server/src/modules/auth/utils/authTokens.ts:70](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/auth/utils/authTokens.ts#L70) | Unresolved argument of jsonwebtoken#default.sign |
| 185 | `JWT-002` | [server/src/shared/utils/generateJwtToken.ts:14](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/shared/utils/generateJwtToken.ts#L14) | Unresolved argument of jsonwebtoken#default.sign |
| 186 | `JWT-003` | [server/src/modules/auth/utils/authTokens.ts:85](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/auth/utils/authTokens.ts#L85) | Unresolved argument of jsonwebtoken#default.verify |
| 187 | `JWT-003` | [server/src/modules/auth/utils/authTokens.ts:112](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/auth/utils/authTokens.ts#L112) | Unresolved argument of jsonwebtoken#default.verify |
| 188 | `JWT-004` | [server/src/modules/auth/utils/authTokens.ts:85](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/auth/utils/authTokens.ts#L85) | Unresolved argument of jsonwebtoken#default.verify |
| 189 | `JWT-004` | [server/src/modules/auth/utils/authTokens.ts:112](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/auth/utils/authTokens.ts#L112) | Unresolved argument of jsonwebtoken#default.verify |
| 190 | `MONGOOSE-006` | [server/src/scripts/backfillNotificationRecipientTimestamps.ts:36](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/scripts/backfillNotificationRecipientTimestamps.ts#L36) | A condition decides whether mongoose#model runs |
| 191 | `MONGOOSE-007` | [server/test/integration/coreFlows.integration.test.ts:195](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/test/integration/coreFlows.integration.test.ts#L195) | A condition decides whether mongoose#model runs |
| 192 | `MULTER-004` | [server/src/modules/purchase/middleware/invoiceUpload.middleware.ts:35](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/modules/purchase/middleware/invoiceUpload.middleware.ts#L35) | Cannot verify multer#default limits.fileSize |
| 193 | `NODEMAILER-009` | [server/src/shared/provider/email.provider.ts:60](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/server/src/shared/provider/email.provider.ts#L60) | Cannot verify nodemailer#default.createTransport secure |
| 194 | `RHF-001` | [client/src/components/ui/form.tsx:34](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/components/ui/form.tsx#L34) | Cannot verify react-hook-form#Controller render |
| 195 | `RHF-010` | [client/src/components/ui/form.tsx:34](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/components/ui/form.tsx#L34) | Cannot verify react-hook-form#Controller name |
| 196 | `TLR-005` | [client/src/test/render.tsx:45](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/test/render.tsx#L45) | Cannot verify @testing-library/react#render onUncaughtError |
| 197 | `TLR-007` | [client/src/test/render.tsx:45](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/test/render.tsx#L45) | Cannot verify @testing-library/react#render legacyRoot |
| 198 | `TLR-014` | [client/src/test/render.tsx:45](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/test/render.tsx#L45) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 199 | `TQ-QUERY-006` | [client/src/features/batch/hooks/useQueryBatch.ts:21](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/batch/hooks/useQueryBatch.ts#L21) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 200 | `TQ-QUERY-006` | [client/src/features/batch/hooks/useQueryBatch.ts:29](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/batch/hooks/useQueryBatch.ts#L29) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 201 | `TQ-QUERY-006` | [client/src/features/batch/hooks/useQueryBatch.ts:37](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/batch/hooks/useQueryBatch.ts#L37) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 202 | `TQ-QUERY-006` | [client/src/features/batch/hooks/useQueryBatch.ts:45](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/batch/hooks/useQueryBatch.ts#L45) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 203 | `TQ-QUERY-006` | [client/src/features/batch/hooks/useQueryBatch.ts:69](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/batch/hooks/useQueryBatch.ts#L69) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 204 | `TQ-QUERY-006` | [client/src/features/batch/hooks/useQueryBatch.ts:77](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/batch/hooks/useQueryBatch.ts#L77) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 205 | `TQ-QUERY-006` | [client/src/features/config/hooks/useWorkspaceConfig.ts:10](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/config/hooks/useWorkspaceConfig.ts#L10) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 206 | `TQ-QUERY-006` | [client/src/features/customer/hooks/useCustomers.ts:12](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/customer/hooks/useCustomers.ts#L12) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 207 | `TQ-QUERY-006` | [client/src/features/customer/hooks/useCustomers.ts:19](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/customer/hooks/useCustomers.ts#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 208 | `TQ-QUERY-006` | [client/src/features/inventory/hooks/useMovements.ts:22](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/inventory/hooks/useMovements.ts#L22) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 209 | `TQ-QUERY-006` | [client/src/features/inventory/hooks/useMovements.ts:29](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/inventory/hooks/useMovements.ts#L29) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 210 | `TQ-QUERY-006` | [client/src/features/notification/hooks/useInbox.ts:16](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/notification/hooks/useInbox.ts#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 211 | `TQ-QUERY-006` | [client/src/features/notification/hooks/useInbox.ts:32](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/notification/hooks/useInbox.ts#L32) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 212 | `TQ-QUERY-006` | [client/src/features/notification/hooks/useNotificationAdmin.ts:25](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/notification/hooks/useNotificationAdmin.ts#L25) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 213 | `TQ-QUERY-006` | [client/src/features/notification/hooks/useNotificationAdmin.ts:38](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/notification/hooks/useNotificationAdmin.ts#L38) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 214 | `TQ-QUERY-006` | [client/src/features/notificationTemplate/hooks/useNotificationTemplates.ts:16](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/notificationTemplate/hooks/useNotificationTemplates.ts#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 215 | `TQ-QUERY-006` | [client/src/features/payment/hooks/useSalePayments.ts:15](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/payment/hooks/useSalePayments.ts#L15) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 216 | `TQ-QUERY-006` | [client/src/features/purchaseReturn/hooks/usePurchaseReturns.ts:21](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/purchaseReturn/hooks/usePurchaseReturns.ts#L21) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 217 | `TQ-QUERY-006` | [client/src/features/purchaseReturn/hooks/usePurchaseReturns.ts:28](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/purchaseReturn/hooks/usePurchaseReturns.ts#L28) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 218 | `TQ-QUERY-006` | [client/src/features/purchaseReturn/hooks/usePurchaseReturns.ts:36](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/purchaseReturn/hooks/usePurchaseReturns.ts#L36) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 219 | `TQ-QUERY-006` | [client/src/features/report/hooks/useReports.ts:23](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/report/hooks/useReports.ts#L23) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 220 | `TQ-QUERY-006` | [client/src/features/report/hooks/useReports.ts:31](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/report/hooks/useReports.ts#L31) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 221 | `TQ-QUERY-006` | [client/src/features/report/hooks/useReports.ts:39](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/report/hooks/useReports.ts#L39) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 222 | `TQ-QUERY-006` | [client/src/features/report/hooks/useReports.ts:47](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/report/hooks/useReports.ts#L47) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 223 | `TQ-QUERY-006` | [client/src/features/report/hooks/useReports.ts:54](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/report/hooks/useReports.ts#L54) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 224 | `TQ-QUERY-006` | [client/src/features/report/hooks/useReports.ts:61](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/report/hooks/useReports.ts#L61) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 225 | `TQ-QUERY-006` | [client/src/features/report/hooks/useReports.ts:68](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/report/hooks/useReports.ts#L68) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 226 | `TQ-QUERY-006` | [client/src/features/returns/hooks/useReturns.ts:24](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/returns/hooks/useReturns.ts#L24) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 227 | `TQ-QUERY-006` | [client/src/features/returns/hooks/useReturns.ts:32](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/returns/hooks/useReturns.ts#L32) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 228 | `TQ-QUERY-006` | [client/src/features/sales/hooks/useSale.ts:8](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/sales/hooks/useSale.ts#L8) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 229 | `TQ-QUERY-006` | [client/src/features/sales/hooks/useSales.ts:16](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/sales/hooks/useSales.ts#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 230 | `TQ-QUERY-006` | [client/src/features/security/hooks/useSessions.ts:10](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/security/hooks/useSessions.ts#L10) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 231 | `TQ-QUERY-006` | [client/src/features/smart/hooks/useSmartQuery.ts:15](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/smart/hooks/useSmartQuery.ts#L15) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 232 | `TQ-QUERY-006` | [client/src/features/smart/hooks/useSmartQuery.ts:21](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/smart/hooks/useSmartQuery.ts#L21) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 233 | `TQ-QUERY-006` | [client/src/features/stocktake/hooks/useStocktakes.ts:19](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/stocktake/hooks/useStocktakes.ts#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 234 | `TQ-QUERY-006` | [client/src/features/stocktake/hooks/useStocktakes.ts:26](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/stocktake/hooks/useStocktakes.ts#L26) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 235 | `TQ-QUERY-006` | [client/src/features/user/hooks/useUser.ts:23](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/user/hooks/useUser.ts#L23) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 236 | `TQ-QUERY-006` | [client/src/features/user/hooks/useUser.ts:40](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/user/hooks/useUser.ts#L40) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 237 | `TQ-QUERY-006` | [client/src/features/user/hooks/useUser.ts:47](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/user/hooks/useUser.ts#L47) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 238 | `TQ-QUERY-012` | [client/src/features/batch/hooks/useQueryBatch.ts:21](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/batch/hooks/useQueryBatch.ts#L21) | Cannot verify @tanstack/react-query#useQuery enabled |
| 239 | `TQ-QUERY-012` | [client/src/features/batch/hooks/useQueryBatch.ts:29](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/batch/hooks/useQueryBatch.ts#L29) | Cannot verify @tanstack/react-query#useQuery enabled |
| 240 | `TQ-QUERY-012` | [client/src/features/batch/hooks/useQueryBatch.ts:37](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/batch/hooks/useQueryBatch.ts#L37) | Cannot verify @tanstack/react-query#useQuery enabled |
| 241 | `TQ-QUERY-012` | [client/src/features/batch/hooks/useQueryBatch.ts:45](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/batch/hooks/useQueryBatch.ts#L45) | Cannot verify @tanstack/react-query#useQuery enabled |
| 242 | `TQ-QUERY-012` | [client/src/features/batch/hooks/useQueryBatch.ts:53](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/batch/hooks/useQueryBatch.ts#L53) | Cannot verify @tanstack/react-query#useQuery enabled |
| 243 | `TQ-QUERY-012` | [client/src/features/batch/hooks/useQueryBatch.ts:61](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/batch/hooks/useQueryBatch.ts#L61) | Cannot verify @tanstack/react-query#useQuery enabled |
| 244 | `TQ-QUERY-012` | [client/src/features/batch/hooks/useQueryBatch.ts:69](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/batch/hooks/useQueryBatch.ts#L69) | Cannot verify @tanstack/react-query#useQuery enabled |
| 245 | `TQ-QUERY-012` | [client/src/features/batch/hooks/useQueryBatch.ts:77](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/batch/hooks/useQueryBatch.ts#L77) | Cannot verify @tanstack/react-query#useQuery enabled |
| 246 | `TQ-QUERY-012` | [client/src/features/customer/hooks/useCustomers.ts:19](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/customer/hooks/useCustomers.ts#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 247 | `TQ-QUERY-012` | [client/src/features/notification/hooks/useNotificationAdmin.ts:38](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/notification/hooks/useNotificationAdmin.ts#L38) | Cannot verify @tanstack/react-query#useQuery enabled |
| 248 | `TQ-QUERY-012` | [client/src/features/payment/hooks/useSalePayments.ts:15](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/payment/hooks/useSalePayments.ts#L15) | Cannot verify @tanstack/react-query#useQuery enabled |
| 249 | `TQ-QUERY-012` | [client/src/features/purchase/hooks/usePurchase.ts:6](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/purchase/hooks/usePurchase.ts#L6) | Cannot verify @tanstack/react-query#useQuery enabled |
| 250 | `TQ-QUERY-012` | [client/src/features/purchase/hooks/useSupplierPerformance.ts:9](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/purchase/hooks/useSupplierPerformance.ts#L9) | Cannot verify @tanstack/react-query#useQuery enabled |
| 251 | `TQ-QUERY-012` | [client/src/features/purchaseReturn/hooks/usePurchaseReturns.ts:28](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/purchaseReturn/hooks/usePurchaseReturns.ts#L28) | Cannot verify @tanstack/react-query#useQuery enabled |
| 252 | `TQ-QUERY-012` | [client/src/features/purchaseReturn/hooks/usePurchaseReturns.ts:36](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/purchaseReturn/hooks/usePurchaseReturns.ts#L36) | Cannot verify @tanstack/react-query#useQuery enabled |
| 253 | `TQ-QUERY-012` | [client/src/features/report/hooks/useReports.ts:23](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/report/hooks/useReports.ts#L23) | Cannot verify @tanstack/react-query#useQuery enabled |
| 254 | `TQ-QUERY-012` | [client/src/features/report/hooks/useReports.ts:31](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/report/hooks/useReports.ts#L31) | Cannot verify @tanstack/react-query#useQuery enabled |
| 255 | `TQ-QUERY-012` | [client/src/features/report/hooks/useReports.ts:39](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/report/hooks/useReports.ts#L39) | Cannot verify @tanstack/react-query#useQuery enabled |
| 256 | `TQ-QUERY-012` | [client/src/features/returns/hooks/useReturns.ts:24](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/returns/hooks/useReturns.ts#L24) | Cannot verify @tanstack/react-query#useQuery enabled |
| 257 | `TQ-QUERY-012` | [client/src/features/returns/hooks/useReturns.ts:32](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/returns/hooks/useReturns.ts#L32) | Cannot verify @tanstack/react-query#useQuery enabled |
| 258 | `TQ-QUERY-012` | [client/src/features/sales/components/MedicineSearch.tsx:34](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/sales/components/MedicineSearch.tsx#L34) | Cannot verify @tanstack/react-query#useQuery enabled |
| 259 | `TQ-QUERY-012` | [client/src/features/sales/hooks/useSale.ts:8](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/sales/hooks/useSale.ts#L8) | Cannot verify @tanstack/react-query#useQuery enabled |
| 260 | `TQ-QUERY-012` | [client/src/features/stocktake/hooks/useStocktakes.ts:26](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/stocktake/hooks/useStocktakes.ts#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 261 | `TQ-QUERY-012` | [client/src/features/user/hooks/useUser.ts:47](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/src/features/user/hooks/useUser.ts#L47) | Cannot verify @tanstack/react-query#useQuery enabled |
| 262 | `VITE-007` | [client/vite.config.ts:7](https://github.com/aabhushanCD/spims/blob/68b0f09fd7cfb256956656327a9e7e1653d9d646/client/vite.config.ts#L7) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.108.1 | 0 | 651 | 63 | 0 |
| `zod` | 4.6.7 | 0 | 394 | 0 | 8 |
| `express` | 5.3.0 | 0 | 52 | 167 | 2 |
| `mongoose` | 9.12.2 | 1 | 194 | 2 | 0 |
| `axios` | 1.21.1 | 0 | 164 | 3 | 1 |
| `supertest` | 7.3.2 | 0 | 128 | 0 | 0 |
| `vitest` | 5.1.1 | 0 | 105 | 0 | 0 |
| `@testing-library/user-event` | 14.6.13 | 0 | 83 | 0 | 0 |
| `react-hook-form` | 7.92.0 | 0 | 76 | 2 | 0 |
| `react` | 19.3.1 | 0 | 69 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 23 | 7 | 10 |
| `@testing-library/react` | 16.3.3 | 0 | 15 | 3 | 6 |
| `react-i18next` | 18.0.3 | 0 | 15 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `nodemailer` | 10.6.1 | 0 | 7 | 1 | 6 |
| `ioredis` | 6.0.0 | 0 | 0 | 12 | 0 |
| `multer` | 2.5.0 | 0 | 7 | 1 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 5 | 0 | 1 |
| `cors` | 2.8.6 | 0 | 2 | 0 | 0 |
| `i18next` | 27.2.5 | 0 | 2 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 1 | 1 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `react-router` | 8.5.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **1,994** | **262** | **48** |

<details>
<summary>Results by rule (143 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 162 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 1 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 1 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 8 | 3 | 1 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 1 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 2 | 0 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 2 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 43 | 159 | 0 |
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
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`I18NEXT-016`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/EventEmitter.js#L17-L24) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 2 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 2 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 2 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 2 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 3 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 3 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 3 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 3 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 3 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 3 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 3 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 3 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 2 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 3 | 0 | 0 |
| [`MONGOOSE-006`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2135-L2139) | 0 | 3 | 1 | 0 |
| [`MONGOOSE-007`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330) | 0 | 48 | 1 | 0 |
| [`MONGOOSE-008`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4981-L4983) | 0 | 77 | 0 | 0 |
| [`MONGOOSE-009`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L95-L114) | 1 | 0 | 0 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 56 | 0 | 0 |
| [`MONGOOSE-011`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L3605-L3612) | 0 | 4 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 3 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 5 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 5 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 16 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 11 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 32 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 15 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 3 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 14 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 14 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 14 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 14 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 14 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 39 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 50 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 39 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 2 | 0 | 1 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 3 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 2 | 1 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 3 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 2 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 0 | 0 | 3 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 2 | 1 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 3 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 19 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 15 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 1 | 0 | 0 |
| [`TLUE-016`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L34-L55) | 0 | 2 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 1 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 1 | 0 | 0 |
| [`TLUE-025`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L37) | 0 | 2 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 12 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 12 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 1 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 15 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 144 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 30 | 39 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 45 | 24 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 69 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 144 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 69 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 69 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 69 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 10 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 57 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 9 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 27 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 2 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 126 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 29 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 13 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 222 | 0 | 8 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `cookie-parser`, `react-router`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 55 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@eslint/js`, `@fontsource-variable/geist`, `@fontsource-variable/noto-sans-devanagari`, `@hookform/resolvers`, `@tailwindcss/vite`, `@testing-library/jest-dom`, `@types/bcrypt`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/swagger-ui-express`, `@types/ua-parser-js`, `@types/ws`, `@upstash/redis`, `@vitest/coverage-v8`, `bcrypt`, `class-variance-authority`, `clsx`, `dotenv`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `express-rate-limit`, `framer-motion`, `globals`, `i18next-browser-languagedetector`, `jsdom`, `lucide-react`, `mongodb-memory-server`, `msw`, `nepali-date-converter`, `node-cron`, `prettier`, `prettier-plugin-tailwindcss`, `radix-ui`, `react-toastify`, `recharts`, `shadcn`, `swagger-ui-express`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`, `typescript-eslint`, `ua-parser-js`, `vitest-axe`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aabhushanCD/spims.git
cd spims
git checkout 68b0f09fd7cfb256956656327a9e7e1653d9d646
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

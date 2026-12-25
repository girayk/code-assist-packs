# quotumapp/quotum

The scan reported no problems. 139 of the 4,295 checks stayed open.

| | |
|---|---|
| Project | [quotumapp/quotum](https://github.com/quotumapp/quotum) |
| Commit | [`fa8afb4`](https://github.com/quotumapp/quotum/tree/fa8afb4fded991fe2a0c283430fa780981d58965) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,078 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4,295 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4,117 | The code follows the rule |
| Open | 139 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 39 | The rule does not concern this place or the installed version |
| **Total** | **4,295** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [quotumapp__quotum.csv.gz](quotumapp__quotum.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 90 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 49 | It is added in a way that the source does not show completely. |
| **Total** | **139** | |

<details>
<summary>All 139 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [src/composition/auth-openapi.ts:44](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/auth-openapi.ts#L44) | Cannot verify better-auth#betterAuth secret |
| 2 | `BETTER-AUTH-004` | [src/platform/auth.ts:111](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/platform/auth.ts#L111) | Cannot verify better-auth#betterAuth secret |
| 3 | `BETTER-AUTH-005` | [src/composition/auth-openapi.ts:44](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/auth-openapi.ts#L44) | Cannot verify better-auth#betterAuth secrets |
| 4 | `DRIZZLE-005` | [src/db/admin-repository.ts:796](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/admin-repository.ts#L796) | Unresolved argument of drizzle-orm#sql.join |
| 5 | `DRIZZLE-005` | [src/db/admin-repository.ts:848](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/admin-repository.ts#L848) | A condition decides whether drizzle-orm#sql.join runs |
| 6 | `DRIZZLE-005` | [src/db/admin-repository.ts:879](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/admin-repository.ts#L879) | A condition decides whether drizzle-orm#sql.join runs |
| 7 | `DRIZZLE-005` | [src/db/admin-repository.ts:894](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/admin-repository.ts#L894) | A condition decides whether drizzle-orm#sql.join runs |
| 8 | `DRIZZLE-005` | [src/db/admin-repository.ts:932](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/admin-repository.ts#L932) | Unresolved argument of drizzle-orm#sql.join |
| 9 | `DRIZZLE-005` | [src/db/repository/catalog-allocations.ts:709](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/catalog-allocations.ts#L709) | Unresolved argument of drizzle-orm#sql.join |
| 10 | `DRIZZLE-005` | [src/db/repository/customer-erasures.ts:453](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/customer-erasures.ts#L453) | Unresolved argument of drizzle-orm#sql.join |
| 11 | `DRIZZLE-005` | [src/db/repository/domain-event-facts.ts:67](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/domain-event-facts.ts#L67) | Unresolved argument of drizzle-orm#sql.join |
| 12 | `DRIZZLE-005` | [src/db/repository/domain-events.ts:549](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/domain-events.ts#L549) | Unresolved argument of drizzle-orm#sql.join |
| 13 | `DRIZZLE-005` | [src/db/repository/identities.ts:22](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/identities.ts#L22) | Unresolved argument of drizzle-orm#sql.join |
| 14 | `DRIZZLE-005` | [src/db/repository/kept-levels.ts:127](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/kept-levels.ts#L127) | Unresolved argument of drizzle-orm#sql.join |
| 15 | `DRIZZLE-005` | [src/db/repository/plan-grant-windows.ts:353](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/plan-grant-windows.ts#L353) | Unresolved argument of drizzle-orm#sql.join |
| 16 | `DRIZZLE-005` | [src/db/repository/plan-grant-windows.ts:393](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/plan-grant-windows.ts#L393) | Unresolved argument of drizzle-orm#sql.join |
| 17 | `DRIZZLE-005` | [src/db/repository/promotions.ts:369](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/promotions.ts#L369) | A condition decides whether drizzle-orm#sql.join runs |
| 18 | `DRIZZLE-005` | [src/db/repository/promotions.ts:532](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/promotions.ts#L532) | Unresolved argument of drizzle-orm#sql.join |
| 19 | `DRIZZLE-005` | [src/db/repository/promotions.ts:576](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/promotions.ts#L576) | Unresolved argument of drizzle-orm#sql.join |
| 20 | `DRIZZLE-005` | [src/db/repository/promotions.ts:650](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/promotions.ts#L650) | Unresolved argument of drizzle-orm#sql.join |
| 21 | `DRIZZLE-005` | [src/db/repository/promotions.ts:1118](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/promotions.ts#L1118) | Unresolved argument of drizzle-orm#sql.join |
| 22 | `DRIZZLE-005` | [src/db/repository/promotions.ts:2648](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/promotions.ts#L2648) | Unresolved argument of drizzle-orm#sql.join |
| 23 | `DRIZZLE-005` | [src/db/repository/referrals.ts:1309](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/referrals.ts#L1309) | Unresolved argument of drizzle-orm#sql.join |
| 24 | `DRIZZLE-005` | [src/db/repository/subscription-reconciliation.ts:188](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/subscription-reconciliation.ts#L188) | Unresolved argument of drizzle-orm#sql.join |
| 25 | `DRIZZLE-005` | [src/db/repository/webhook-endpoints.ts:373](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/webhook-endpoints.ts#L373) | Unresolved argument of drizzle-orm#sql.join |
| 26 | `DRIZZLE-005` | [src/db/repository/webhook-endpoints.ts:427](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/webhook-endpoints.ts#L427) | Unresolved argument of drizzle-orm#sql.join |
| 27 | `DRIZZLE-005` | [tests/integration/cadence-sql.test.ts:58](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/tests/integration/cadence-sql.test.ts#L58) | Unresolved argument of drizzle-orm#sql.join |
| 28 | `DRIZZLE-005` | [tests/integration/cadence-sql.test.ts:62](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/tests/integration/cadence-sql.test.ts#L62) | Unresolved argument of drizzle-orm#sql.join |
| 29 | `DRIZZLE-005` | [tests/integration/cadence-sql.test.ts:103](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/tests/integration/cadence-sql.test.ts#L103) | Unresolved argument of drizzle-orm#sql.join |
| 30 | `DRIZZLE-005` | [tests/integration/cadence-sql.test.ts:135](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/tests/integration/cadence-sql.test.ts#L135) | Unresolved argument of drizzle-orm#sql.join |
| 31 | `DRIZZLE-005` | [tests/integration/cadence-sql.test.ts:173](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/tests/integration/cadence-sql.test.ts#L173) | Unresolved argument of drizzle-orm#sql.join |
| 32 | `DRIZZLE-005` | [tests/integration/cadence-sql.test.ts:177](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/tests/integration/cadence-sql.test.ts#L177) | Unresolved argument of drizzle-orm#sql.join |
| 33 | `DRIZZLE-008` | [src/db/repository/balance-adjustments.ts:517](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/balance-adjustments.ts#L517) | Unresolved argument of drizzle-orm#sql.raw |
| 34 | `DRIZZLE-008` | [src/db/repository/cadence-sql.ts:22](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/cadence-sql.ts#L22) | Unresolved argument of drizzle-orm#sql.raw |
| 35 | `DRIZZLE-008` | [src/db/repository/cadence-sql.ts:37](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/cadence-sql.ts#L37) | Unresolved argument of drizzle-orm#sql.raw |
| 36 | `DRIZZLE-008` | [src/db/repository/cadence-sql.ts:38](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/cadence-sql.ts#L38) | Unresolved argument of drizzle-orm#sql.raw |
| 37 | `DRIZZLE-008` | [src/db/repository/cadence-sql.ts:50](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/cadence-sql.ts#L50) | Unresolved argument of drizzle-orm#sql.raw |
| 38 | `DRIZZLE-008` | [src/db/repository/cadence-sql.ts:64](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/cadence-sql.ts#L64) | Unresolved argument of drizzle-orm#sql.raw |
| 39 | `DRIZZLE-008` | [src/db/repository/cadence-sql.ts:77](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/cadence-sql.ts#L77) | Unresolved argument of drizzle-orm#sql.raw |
| 40 | `DRIZZLE-008` | [src/db/repository/cadence-sql.ts:96](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/cadence-sql.ts#L96) | Unresolved argument of drizzle-orm#sql.raw |
| 41 | `DRIZZLE-008` | [src/db/repository/cadence-sql.ts:110](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/cadence-sql.ts#L110) | Unresolved argument of drizzle-orm#sql.raw |
| 42 | `DRIZZLE-008` | [src/db/repository/cadence-sql.ts:124](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/cadence-sql.ts#L124) | Unresolved argument of drizzle-orm#sql.raw |
| 43 | `DRIZZLE-008` | [src/db/repository/cadence-sql.ts:126](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/cadence-sql.ts#L126) | Unresolved argument of drizzle-orm#sql.raw |
| 44 | `DRIZZLE-008` | [src/db/repository/cadence-sql.ts:127](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/cadence-sql.ts#L127) | Unresolved argument of drizzle-orm#sql.raw |
| 45 | `DRIZZLE-008` | [src/db/repository/customer-erasure-dispositions.ts:121](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/customer-erasure-dispositions.ts#L121) | Unresolved argument of drizzle-orm#sql.raw |
| 46 | `DRIZZLE-008` | [src/db/repository/customer-erasure-dispositions.ts:125](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/customer-erasure-dispositions.ts#L125) | Unresolved argument of drizzle-orm#sql.raw |
| 47 | `DRIZZLE-008` | [src/db/repository/customer-erasure-dispositions.ts:148](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/customer-erasure-dispositions.ts#L148) | Unresolved argument of drizzle-orm#sql.raw |
| 48 | `DRIZZLE-008` | [src/db/repository/customer-erasure-dispositions.ts:152](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/customer-erasure-dispositions.ts#L152) | Unresolved argument of drizzle-orm#sql.raw |
| 49 | `DRIZZLE-008` | [src/db/repository/domain-event-facts.ts:297](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/domain-event-facts.ts#L297) | Unresolved argument of drizzle-orm#sql.raw |
| 50 | `DRIZZLE-008` | [src/db/repository/domain-event-facts.ts:298](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/domain-event-facts.ts#L298) | Unresolved argument of drizzle-orm#sql.raw |
| 51 | `DRIZZLE-008` | [src/db/repository/domain-event-facts.ts:299](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/domain-event-facts.ts#L299) | Unresolved argument of drizzle-orm#sql.raw |
| 52 | `DRIZZLE-008` | [src/db/repository/domain-event-facts.ts:300](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/domain-event-facts.ts#L300) | Unresolved argument of drizzle-orm#sql.raw |
| 53 | `DRIZZLE-008` | [src/db/repository/metering-persistence.ts:1950](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/metering-persistence.ts#L1950) | Unresolved argument of drizzle-orm#sql.raw |
| 54 | `DRIZZLE-008` | [src/db/repository/metering-persistence.ts:1950](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/metering-persistence.ts#L1950) | Unresolved argument of drizzle-orm#sql.raw |
| 55 | `DRIZZLE-008` | [src/db/repository/metering.ts:1195](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/metering.ts#L1195) | Unresolved argument of drizzle-orm#sql.raw |
| 56 | `DRIZZLE-008` | [src/db/repository/metering.ts:1202](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/metering.ts#L1202) | Unresolved argument of drizzle-orm#sql.raw |
| 57 | `DRIZZLE-008` | [src/db/repository/mutations.ts:300](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/mutations.ts#L300) | Unresolved argument of drizzle-orm#sql.raw |
| 58 | `DRIZZLE-008` | [src/db/repository/projection-jobs.ts:19](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/projection-jobs.ts#L19) | Unresolved argument of drizzle-orm#sql.raw |
| 59 | `DRIZZLE-008` | [src/db/repository/usage-partitions.ts:227](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/usage-partitions.ts#L227) | Unresolved argument of drizzle-orm#sql.raw |
| 60 | `DRIZZLE-008` | [tests/integration/reservation-history.test.ts:53](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/tests/integration/reservation-history.test.ts#L53) | Unresolved argument of drizzle-orm#sql.raw |
| 61 | `DRIZZLE-008` | [tests/integration/reservation-history.test.ts:56](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/tests/integration/reservation-history.test.ts#L56) | Unresolved argument of drizzle-orm#sql.raw |
| 62 | `DRIZZLE-008` | [tests/integration/usage-partitions.test.ts:103](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/tests/integration/usage-partitions.test.ts#L103) | Unresolved argument of drizzle-orm#sql.raw |
| 63 | `ELYSIA-004` | [src/app.ts:162](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/app.ts#L162) | Cannot verify elysia#Elysia cookie.secrets |
| 64 | `ELYSIA-004` | [src/composition/connection-events.ts:127](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/connection-events.ts#L127) | Cannot verify elysia#Elysia cookie.secrets |
| 65 | `ELYSIA-004` | [src/composition/merchant-runtime.ts:231](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/merchant-runtime.ts#L231) | Cannot verify elysia#Elysia cookie.secrets |
| 66 | `ELYSIA-004` | [src/composition/remote-mcp.ts:110](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/remote-mcp.ts#L110) | Cannot verify elysia#Elysia cookie.secrets |
| 67 | `ELYSIA-004` | [src/composition/stripe-app-events.ts:109](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/stripe-app-events.ts#L109) | Cannot verify elysia#Elysia cookie.secrets |
| 68 | `ELYSIA-004` | [src/platform/app.ts:170](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/platform/app.ts#L170) | Cannot verify elysia#Elysia cookie.secrets |
| 69 | `JOSE-006` | [src/composition/remote-mcp.ts:98](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/remote-mcp.ts#L98) | Cannot verify jose#createLocalJWKSet keys |
| 70 | `PINO-003` | [src/observability/logger.ts:24](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/observability/logger.ts#L24) | Cannot verify pino#default transport |
| 71 | `STRIPE-002` | [src/composition/cli/catalog.ts:228](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/cli/catalog.ts#L228) | Unresolved argument of stripe#default |
| 72 | `STRIPE-002` | [src/composition/connection-events.ts:159](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/connection-events.ts#L159) | A condition decides whether stripe#default runs |
| 73 | `STRIPE-002` | [src/composition/connection-validation.ts:335](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/connection-validation.ts#L335) | Unresolved argument of stripe#default |
| 74 | `STRIPE-002` | [src/composition/stripe-oauth.ts:51](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/stripe-oauth.ts#L51) | Unresolved argument of stripe#default |
| 75 | `STRIPE-002` | [src/composition/stripe-oauth.ts:98](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/stripe-oauth.ts#L98) | Unresolved argument of stripe#default |
| 76 | `STRIPE-002` | [src/composition/stripe-setup/provider.ts:17](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/stripe-setup/provider.ts#L17) | Unresolved argument of stripe#default |
| 77 | `STRIPE-002` | [src/providers/stripe/client.ts:152](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/providers/stripe/client.ts#L152) | Unresolved argument of stripe#default |
| 78 | `STRIPE-002` | [src/runtime.ts:428](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/runtime.ts#L428) | Unresolved argument of stripe#default |
| 79 | `STRIPE-002` | [tests/helpers/stripe-setup.ts:190](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/tests/helpers/stripe-setup.ts#L190) | Unresolved argument of stripe#default |
| 80 | `STRIPE-003` | [src/composition/connection-events.ts:159](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/connection-events.ts#L159) | A condition decides whether stripe#default runs |
| 81 | `STRIPE-003` | [src/providers/stripe/client.ts:152](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/providers/stripe/client.ts#L152) | Unresolved argument of stripe#default |
| 82 | `STRIPE-008` | [src/composition/connection-events.ts:159](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/connection-events.ts#L159) | A condition decides whether stripe#default runs |
| 83 | `STRIPE-008` | [src/providers/stripe/client.ts:152](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/providers/stripe/client.ts#L152) | Unresolved argument of stripe#default |
| 84 | `STRIPE-009` | [src/composition/connection-events.ts:159](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/connection-events.ts#L159) | A condition decides whether stripe#default runs |
| 85 | `STRIPE-009` | [src/providers/stripe/client.ts:152](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/providers/stripe/client.ts#L152) | Cannot verify stripe#default authenticator, apiVersion, typescript, maxNetworkRetries, httpAgent, httpClient, timeout, host, port, protocol, telemetry, emitEven |
| 86 | `STRIPE-010` | [src/composition/connection-events.ts:159](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/connection-events.ts#L159) | A condition decides whether stripe#default runs |
| 87 | `STRIPE-010` | [src/providers/stripe/client.ts:152](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/providers/stripe/client.ts#L152) | Cannot verify stripe#default appInfo |
| 88 | `STRIPE-011` | [src/composition/connection-events.ts:165](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/connection-events.ts#L165) | A condition decides whether stripe#default runs |
| 89 | `STRIPE-011` | [src/composition/stripe-app-events.ts:119](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/stripe-app-events.ts#L119) | Unresolved argument of stripe#default |
| 90 | `STRIPE-011` | [src/providers/stripe/testing/fake-client.ts:366](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/providers/stripe/testing/fake-client.ts#L366) | Unresolved argument of stripe#default |
| 91 | `STRIPE-012` | [src/composition/connection-events.ts:165](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/connection-events.ts#L165) | A condition decides whether stripe#default runs |
| 92 | `STRIPE-012` | [src/composition/stripe-app-events.ts:119](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/stripe-app-events.ts#L119) | Unresolved argument of stripe#default |
| 93 | `STRIPE-012` | [src/providers/stripe/testing/fake-client.ts:366](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/providers/stripe/testing/fake-client.ts#L366) | Unresolved argument of stripe#default |
| 94 | `STRIPE-013` | [src/composition/connection-events.ts:165](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/connection-events.ts#L165) | A condition decides whether stripe#default runs |
| 95 | `STRIPE-013` | [src/composition/stripe-app-events.ts:119](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/stripe-app-events.ts#L119) | Unresolved argument of stripe#default |
| 96 | `STRIPE-013` | [src/providers/stripe/testing/fake-client.ts:366](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/providers/stripe/testing/fake-client.ts#L366) | Unresolved argument of stripe#default |
| 97 | `ZOD-015` | [src/composition/billing-change-actions.ts:140](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/billing-change-actions.ts#L140) | Unresolved argument of zod#z.union |
| 98 | `ZOD-015` | [src/composition/mcp-action-policy.ts:130](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/mcp-action-policy.ts#L130) | A condition decides whether zod#z.union runs |
| 99 | `ZOD-015` | [src/composition/mcp-workflow-schemas.ts:218](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/mcp-workflow-schemas.ts#L218) | A condition decides whether zod#z.union runs |
| 100 | `ZOD-015` | [src/platform/mcp/management-actions.ts:253](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/platform/mcp/management-actions.ts#L253) | Unresolved argument of zod#z.union |
| 101 | `ZOD-015` | [src/testing/merchant-runtime.ts:253](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L253) | A condition decides whether zod#z.union runs |
| 102 | `ZOD-027` | [src/app/contracts/provider-responses.ts:234](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/app/contracts/provider-responses.ts#L234) | Unresolved argument of zod#z.object |
| 103 | `ZOD-027` | [src/composition/connection-events.ts:191](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/connection-events.ts#L191) | A condition decides whether zod#z.object runs |
| 104 | `ZOD-027` | [src/composition/connection-validation.ts:297](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/connection-validation.ts#L297) | Unresolved argument of zod#z.object |
| 105 | `ZOD-027` | [src/testing/merchant-runtime.ts:351](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L351) | A condition decides whether zod#z.object runs |
| 106 | `ZOD-027` | [src/testing/merchant-runtime.ts:369](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L369) | A condition decides whether zod#z.object runs |
| 107 | `ZOD-027` | [src/testing/merchant-runtime.ts:374](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L374) | A condition decides whether zod#z.object runs |
| 108 | `ZOD-029` | [src/composition/mcp-action-policy.ts:134](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/mcp-action-policy.ts#L134) | A condition decides whether zod#z.enum runs |
| 109 | `ZOD-029` | [src/composition/mcp-action-policy.ts:135](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/mcp-action-policy.ts#L135) | A condition decides whether zod#z.enum runs |
| 110 | `ZOD-029` | [src/composition/mcp-guidance-handoffs.ts:298](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/mcp-guidance-handoffs.ts#L298) | A condition decides whether zod#z.enum runs |
| 111 | `ZOD-029` | [src/composition/mcp-guidance-handoffs.ts:303](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/mcp-guidance-handoffs.ts#L303) | A condition decides whether zod#z.enum runs |
| 112 | `ZOD-029` | [src/testing/merchant-runtime.ts:139](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L139) | A condition decides whether zod#z.enum runs |
| 113 | `ZOD-029` | [src/testing/merchant-runtime.ts:154](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L154) | A condition decides whether zod#z.enum runs |
| 114 | `ZOD-029` | [src/testing/merchant-runtime.ts:183](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L183) | A condition decides whether zod#z.enum runs |
| 115 | `ZOD-029` | [src/testing/merchant-runtime.ts:185](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L185) | A condition decides whether zod#z.enum runs |
| 116 | `ZOD-029` | [src/testing/merchant-runtime.ts:260](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L260) | A condition decides whether zod#z.enum runs |
| 117 | `ZOD-029` | [src/testing/merchant-runtime.ts:334](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L334) | A condition decides whether zod#z.enum runs |
| 118 | `ZOD-029` | [src/testing/merchant-runtime.ts:386](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L386) | A condition decides whether zod#z.enum runs |
| 119 | `ZOD-056` | [src/composition/connection-events.ts:191](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/composition/connection-events.ts#L191) | A condition decides whether zod#z.string runs |
| 120 | `ZOD-056` | [src/db/repository/provider-operations.ts:65](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/provider-operations.ts#L65) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 121 | `ZOD-056` | [src/db/repository/provider-operations.ts:92](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/db/repository/provider-operations.ts#L92) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 122 | `ZOD-056` | [src/testing/merchant-runtime.ts:137](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L137) | A condition decides whether zod#z.string runs |
| 123 | `ZOD-056` | [src/testing/merchant-runtime.ts:138](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L138) | A condition decides whether zod#z.string runs |
| 124 | `ZOD-056` | [src/testing/merchant-runtime.ts:140](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L140) | A condition decides whether zod#z.boolean runs |
| 125 | `ZOD-056` | [src/testing/merchant-runtime.ts:152](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L152) | A condition decides whether zod#z.string runs |
| 126 | `ZOD-056` | [src/testing/merchant-runtime.ts:153](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L153) | A condition decides whether zod#z.string runs |
| 127 | `ZOD-056` | [src/testing/merchant-runtime.ts:181](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L181) | A condition decides whether zod#z.string runs |
| 128 | `ZOD-056` | [src/testing/merchant-runtime.ts:182](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L182) | A condition decides whether zod#z.string runs |
| 129 | `ZOD-056` | [src/testing/merchant-runtime.ts:333](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L333) | A condition decides whether zod#z.string runs |
| 130 | `ZOD-056` | [src/testing/merchant-runtime.ts:353](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L353) | A condition decides whether zod#z.string runs |
| 131 | `ZOD-056` | [src/testing/merchant-runtime.ts:355](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L355) | A condition decides whether zod#z.string runs |
| 132 | `ZOD-056` | [src/testing/merchant-runtime.ts:356](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L356) | A condition decides whether zod#z.boolean runs |
| 133 | `ZOD-056` | [src/testing/merchant-runtime.ts:357](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L357) | A condition decides whether zod#z.string runs |
| 134 | `ZOD-056` | [src/testing/merchant-runtime.ts:358](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L358) | A condition decides whether zod#z.string runs |
| 135 | `ZOD-056` | [src/testing/merchant-runtime.ts:359](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L359) | A condition decides whether zod#z.number runs |
| 136 | `ZOD-056` | [src/testing/merchant-runtime.ts:375](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L375) | A condition decides whether zod#z.string runs |
| 137 | `ZOD-056` | [src/testing/merchant-runtime.ts:375](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L375) | A condition decides whether zod#z.string runs |
| 138 | `ZOD-056` | [src/testing/merchant-runtime.ts:384](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L384) | A condition decides whether zod#z.string runs |
| 139 | `ZOD-056` | [src/testing/merchant-runtime.ts:385](https://github.com/quotumapp/quotum/blob/fa8afb4fded991fe2a0c283430fa780981d58965/src/testing/merchant-runtime.ts#L385) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 3,965 | 43 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 113 | 59 | 0 |
| `stripe` | 23.0.0 | 0 | 28 | 26 | 11 |
| `elysia` | 1.4.30 | 0 | 0 | 6 | 23 |
| `better-auth` | 1.7.16 | 0 | 7 | 3 | 2 |
| `pino` | 10.4.0 | 0 | 3 | 1 | 3 |
| `jose` | 6.2.12 | 0 | 1 | 1 | 0 |
| **Total** | | **0** | **4,117** | **139** | **39** |

<details>
<summary>Results by rule (36 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 4 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 2 | 2 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 1 | 1 | 2 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 110 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 1 | 29 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 2 | 30 | 0 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 6 | 23 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 0 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 0 | 0 | 1 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 2 | 9 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 9 | 2 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 2 | 9 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 9 | 2 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 8 | 2 | 1 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 3 | 0 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 3 | 0 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 3 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 49 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 324 | 5 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 13 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 22 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 22 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 4 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 928 | 6 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 427 | 11 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 236 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 1,936 | 21 | 0 |

</details>

## Not covered

- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apple/app-store-server-library`, `@better-auth/cimd`, `@better-auth/mcp`, `@better-auth/oauth-provider`, `@better-auth/utils`, `@biomejs/biome`, `@googleapis/androidpublisher`, `@modelcontextprotocol/client`, `@modelcontextprotocol/server`, `@prometheus-io/client`, `@redocly/cli`, `@sentry/bun`, `@sentry/core`, `@sinclair/typebox`, `@testcontainers/postgresql`, `@types/bun`, `ajv`, `ajv-formats`, `fast-check`, `google-auth-library`, `openapi3-ts`, `testcontainers`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/quotumapp/quotum.git
cd quotum
git checkout fa8afb4fded991fe2a0c283430fa780981d58965
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

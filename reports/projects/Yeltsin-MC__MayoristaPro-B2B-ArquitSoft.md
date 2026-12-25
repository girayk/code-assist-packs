# Yeltsin-MC/MayoristaPro-B2B-ArquitSoft

The scan reported no problems. 126 of the 455 checks stayed open.

| | |
|---|---|
| Project | [Yeltsin-MC/MayoristaPro-B2B-ArquitSoft](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft) |
| Commit | [`949e9b5`](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/tree/949e9b5172297f1b3e8fba4d0b6b89c0d5987250) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 124 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 455 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 76 | The code follows the rule |
| Open | 126 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 253 | The rule does not concern this place or the installed version |
| **Total** | **455** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Yeltsin-MC__MayoristaPro-B2B-ArquitSoft.csv](Yeltsin-MC__MayoristaPro-B2B-ArquitSoft.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 102 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 24 | It is added in a way that the source does not show completely. |
| **Total** | **126** | |

<details>
<summary>All 126 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PG-002` | [apps/api/src/ai/infrastructure/postgres-offer-reputation.ts:11](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/ai/infrastructure/postgres-offer-reputation.ts#L11) | Unresolved argument of pg#Pool |
| 2 | `PG-002` | [apps/api/src/catalog/infrastructure/postgres-products.ts:18](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/catalog/infrastructure/postgres-products.ts#L18) | Unresolved argument of pg#Pool |
| 3 | `PG-002` | [apps/api/src/catalog/infrastructure/postgres-products.ts:28](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/catalog/infrastructure/postgres-products.ts#L28) | Unresolved argument of pg#Pool |
| 4 | `PG-002` | [apps/api/src/catalog/infrastructure/postgres-products.ts:64](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/catalog/infrastructure/postgres-products.ts#L64) | Unresolved argument of pg#Pool |
| 5 | `PG-002` | [apps/api/src/identity/identity.service.ts:150](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L150) | Unresolved argument of pg#Pool |
| 6 | `PG-002` | [apps/api/src/identity/identity.service.ts:157](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L157) | Unresolved argument of pg#Pool |
| 7 | `PG-002` | [apps/api/src/identity/identity.service.ts:169](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L169) | Unresolved argument of pg#Pool |
| 8 | `PG-002` | [apps/api/src/identity/identity.service.ts:178](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L178) | Unresolved argument of pg#Pool |
| 9 | `PG-002` | [apps/api/src/payments/infrastructure/postgres-payments.ts:35](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L35) | Unresolved argument of pg#Pool |
| 10 | `PG-002` | [apps/api/src/payments/infrastructure/postgres-payments.ts:40](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L40) | Unresolved argument of pg#Pool |
| 11 | `PG-002` | [apps/api/src/payments/infrastructure/postgres-payments.ts:72](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L72) | Unresolved argument of pg#Pool |
| 12 | `PG-002` | [apps/api/src/payments/infrastructure/postgres-payments.ts:141](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L141) | Unresolved argument of pg#Pool |
| 13 | `PG-002` | [apps/api/src/payments/infrastructure/postgres-payments.ts:150](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L150) | Unresolved argument of pg#Pool |
| 14 | `PG-002` | [apps/api/src/payments/infrastructure/postgres-payments.ts:157](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L157) | Unresolved argument of pg#Pool |
| 15 | `PG-002` | [apps/api/src/payments/infrastructure/postgres-payments.ts:164](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L164) | Unresolved argument of pg#Pool |
| 16 | `PG-002` | [apps/api/src/payments/infrastructure/postgres-payments.ts:171](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L171) | Unresolved argument of pg#Pool |
| 17 | `PG-002` | [apps/api/src/payments/infrastructure/postgres-payments.ts:188](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L188) | Unresolved argument of pg#Pool |
| 18 | `PG-002` | [apps/api/src/workers/expire-orders.cjs:23](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L23) | A condition decides whether pg#Pool runs |
| 19 | `PG-002` | [apps/api/src/workers/expire-orders.cjs:37](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L37) | A condition decides whether pg#Pool runs |
| 20 | `PG-002` | [apps/api/src/workers/expire-orders.cjs:48](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L48) | A condition decides whether pg#Pool runs |
| 21 | `PG-002` | [apps/api/src/workers/expire-orders.cjs:55](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L55) | A condition decides whether pg#Pool runs |
| 22 | `PG-005` | [apps/api/src/ai/infrastructure/postgres-offer-reputation.ts:11](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/ai/infrastructure/postgres-offer-reputation.ts#L11) | Unresolved argument of pg#Pool |
| 23 | `PG-005` | [apps/api/src/catalog/infrastructure/postgres-products.ts:18](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/catalog/infrastructure/postgres-products.ts#L18) | Unresolved argument of pg#Pool |
| 24 | `PG-005` | [apps/api/src/catalog/infrastructure/postgres-products.ts:28](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/catalog/infrastructure/postgres-products.ts#L28) | Unresolved argument of pg#Pool |
| 25 | `PG-005` | [apps/api/src/catalog/infrastructure/postgres-products.ts:64](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/catalog/infrastructure/postgres-products.ts#L64) | Unresolved argument of pg#Pool |
| 26 | `PG-005` | [apps/api/src/identity/identity.service.ts:150](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L150) | Unresolved argument of pg#Pool |
| 27 | `PG-005` | [apps/api/src/identity/identity.service.ts:157](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L157) | Unresolved argument of pg#Pool |
| 28 | `PG-005` | [apps/api/src/identity/identity.service.ts:169](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L169) | Unresolved argument of pg#Pool |
| 29 | `PG-005` | [apps/api/src/identity/identity.service.ts:178](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L178) | Unresolved argument of pg#Pool |
| 30 | `PG-005` | [apps/api/src/payments/infrastructure/postgres-payments.ts:35](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L35) | Unresolved argument of pg#Pool |
| 31 | `PG-005` | [apps/api/src/payments/infrastructure/postgres-payments.ts:40](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L40) | Unresolved argument of pg#Pool |
| 32 | `PG-005` | [apps/api/src/payments/infrastructure/postgres-payments.ts:72](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L72) | Unresolved argument of pg#Pool |
| 33 | `PG-005` | [apps/api/src/payments/infrastructure/postgres-payments.ts:141](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L141) | Unresolved argument of pg#Pool |
| 34 | `PG-005` | [apps/api/src/payments/infrastructure/postgres-payments.ts:150](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L150) | Unresolved argument of pg#Pool |
| 35 | `PG-005` | [apps/api/src/payments/infrastructure/postgres-payments.ts:157](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L157) | Unresolved argument of pg#Pool |
| 36 | `PG-005` | [apps/api/src/payments/infrastructure/postgres-payments.ts:164](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L164) | Unresolved argument of pg#Pool |
| 37 | `PG-005` | [apps/api/src/payments/infrastructure/postgres-payments.ts:171](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L171) | Unresolved argument of pg#Pool |
| 38 | `PG-005` | [apps/api/src/payments/infrastructure/postgres-payments.ts:188](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L188) | Unresolved argument of pg#Pool |
| 39 | `PG-005` | [apps/api/src/workers/expire-orders.cjs:23](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L23) | A condition decides whether pg#Pool runs |
| 40 | `PG-005` | [apps/api/src/workers/expire-orders.cjs:37](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L37) | A condition decides whether pg#Pool runs |
| 41 | `PG-005` | [apps/api/src/workers/expire-orders.cjs:48](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L48) | A condition decides whether pg#Pool runs |
| 42 | `PG-005` | [apps/api/src/workers/expire-orders.cjs:55](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L55) | A condition decides whether pg#Pool runs |
| 43 | `PG-006` | [apps/api/src/ai/infrastructure/postgres-offer-reputation.ts:11](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/ai/infrastructure/postgres-offer-reputation.ts#L11) | Unresolved argument of pg#Pool |
| 44 | `PG-006` | [apps/api/src/catalog/infrastructure/postgres-products.ts:18](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/catalog/infrastructure/postgres-products.ts#L18) | Unresolved argument of pg#Pool |
| 45 | `PG-006` | [apps/api/src/catalog/infrastructure/postgres-products.ts:28](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/catalog/infrastructure/postgres-products.ts#L28) | Unresolved argument of pg#Pool |
| 46 | `PG-006` | [apps/api/src/catalog/infrastructure/postgres-products.ts:64](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/catalog/infrastructure/postgres-products.ts#L64) | Unresolved argument of pg#Pool |
| 47 | `PG-006` | [apps/api/src/identity/identity.service.ts:150](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L150) | Unresolved argument of pg#Pool |
| 48 | `PG-006` | [apps/api/src/identity/identity.service.ts:157](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L157) | Unresolved argument of pg#Pool |
| 49 | `PG-006` | [apps/api/src/identity/identity.service.ts:169](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L169) | Unresolved argument of pg#Pool |
| 50 | `PG-006` | [apps/api/src/identity/identity.service.ts:178](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L178) | Unresolved argument of pg#Pool |
| 51 | `PG-006` | [apps/api/src/payments/infrastructure/postgres-payments.ts:35](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L35) | Unresolved argument of pg#Pool |
| 52 | `PG-006` | [apps/api/src/payments/infrastructure/postgres-payments.ts:40](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L40) | Unresolved argument of pg#Pool |
| 53 | `PG-006` | [apps/api/src/payments/infrastructure/postgres-payments.ts:72](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L72) | Unresolved argument of pg#Pool |
| 54 | `PG-006` | [apps/api/src/payments/infrastructure/postgres-payments.ts:141](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L141) | Unresolved argument of pg#Pool |
| 55 | `PG-006` | [apps/api/src/payments/infrastructure/postgres-payments.ts:150](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L150) | Unresolved argument of pg#Pool |
| 56 | `PG-006` | [apps/api/src/payments/infrastructure/postgres-payments.ts:157](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L157) | Unresolved argument of pg#Pool |
| 57 | `PG-006` | [apps/api/src/payments/infrastructure/postgres-payments.ts:164](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L164) | Unresolved argument of pg#Pool |
| 58 | `PG-006` | [apps/api/src/payments/infrastructure/postgres-payments.ts:171](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L171) | Unresolved argument of pg#Pool |
| 59 | `PG-006` | [apps/api/src/payments/infrastructure/postgres-payments.ts:188](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L188) | Unresolved argument of pg#Pool |
| 60 | `PG-006` | [apps/api/src/workers/expire-orders.cjs:23](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L23) | A condition decides whether pg#Pool runs |
| 61 | `PG-006` | [apps/api/src/workers/expire-orders.cjs:37](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L37) | A condition decides whether pg#Pool runs |
| 62 | `PG-006` | [apps/api/src/workers/expire-orders.cjs:48](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L48) | A condition decides whether pg#Pool runs |
| 63 | `PG-006` | [apps/api/src/workers/expire-orders.cjs:55](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L55) | A condition decides whether pg#Pool runs |
| 64 | `PG-008` | [apps/api/src/ai/infrastructure/postgres-offer-reputation.ts:11](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/ai/infrastructure/postgres-offer-reputation.ts#L11) | Cannot verify pg#Pool text |
| 65 | `PG-008` | [apps/api/src/catalog/infrastructure/postgres-products.ts:18](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/catalog/infrastructure/postgres-products.ts#L18) | Cannot verify pg#Pool text |
| 66 | `PG-008` | [apps/api/src/catalog/infrastructure/postgres-products.ts:28](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/catalog/infrastructure/postgres-products.ts#L28) | Cannot verify pg#Pool text |
| 67 | `PG-008` | [apps/api/src/catalog/infrastructure/postgres-products.ts:64](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/catalog/infrastructure/postgres-products.ts#L64) | Cannot verify pg#Pool text |
| 68 | `PG-008` | [apps/api/src/identity/identity.service.ts:150](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L150) | Cannot verify pg#Pool text |
| 69 | `PG-008` | [apps/api/src/identity/identity.service.ts:157](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L157) | Cannot verify pg#Pool text |
| 70 | `PG-008` | [apps/api/src/identity/identity.service.ts:169](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L169) | Cannot verify pg#Pool text |
| 71 | `PG-008` | [apps/api/src/identity/identity.service.ts:178](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L178) | Cannot verify pg#Pool text |
| 72 | `PG-008` | [apps/api/src/payments/infrastructure/postgres-payments.ts:35](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L35) | Cannot verify pg#Pool text |
| 73 | `PG-008` | [apps/api/src/payments/infrastructure/postgres-payments.ts:40](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L40) | Cannot verify pg#Pool text |
| 74 | `PG-008` | [apps/api/src/payments/infrastructure/postgres-payments.ts:72](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L72) | Cannot verify pg#Pool text |
| 75 | `PG-008` | [apps/api/src/payments/infrastructure/postgres-payments.ts:141](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L141) | Cannot verify pg#Pool text |
| 76 | `PG-008` | [apps/api/src/payments/infrastructure/postgres-payments.ts:150](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L150) | Cannot verify pg#Pool text |
| 77 | `PG-008` | [apps/api/src/payments/infrastructure/postgres-payments.ts:157](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L157) | Cannot verify pg#Pool text |
| 78 | `PG-008` | [apps/api/src/payments/infrastructure/postgres-payments.ts:164](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L164) | Cannot verify pg#Pool text |
| 79 | `PG-008` | [apps/api/src/payments/infrastructure/postgres-payments.ts:171](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L171) | Cannot verify pg#Pool text |
| 80 | `PG-008` | [apps/api/src/payments/infrastructure/postgres-payments.ts:188](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L188) | Cannot verify pg#Pool text |
| 81 | `PG-008` | [apps/api/src/workers/expire-orders.cjs:23](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L23) | A condition decides whether pg#Pool runs |
| 82 | `PG-008` | [apps/api/src/workers/expire-orders.cjs:37](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L37) | A condition decides whether pg#Pool runs |
| 83 | `PG-008` | [apps/api/src/workers/expire-orders.cjs:48](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L48) | A condition decides whether pg#Pool runs |
| 84 | `PG-008` | [apps/api/src/workers/expire-orders.cjs:55](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L55) | A condition decides whether pg#Pool runs |
| 85 | `PG-010` | [apps/api/src/ai/infrastructure/postgres-offer-reputation.ts:11](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/ai/infrastructure/postgres-offer-reputation.ts#L11) | Unresolved argument of pg#Pool |
| 86 | `PG-010` | [apps/api/src/catalog/infrastructure/postgres-products.ts:18](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/catalog/infrastructure/postgres-products.ts#L18) | Unresolved argument of pg#Pool |
| 87 | `PG-010` | [apps/api/src/catalog/infrastructure/postgres-products.ts:28](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/catalog/infrastructure/postgres-products.ts#L28) | Unresolved argument of pg#Pool |
| 88 | `PG-010` | [apps/api/src/catalog/infrastructure/postgres-products.ts:64](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/catalog/infrastructure/postgres-products.ts#L64) | Unresolved argument of pg#Pool |
| 89 | `PG-010` | [apps/api/src/identity/identity.service.ts:150](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L150) | Unresolved argument of pg#Pool |
| 90 | `PG-010` | [apps/api/src/identity/identity.service.ts:157](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L157) | Unresolved argument of pg#Pool |
| 91 | `PG-010` | [apps/api/src/identity/identity.service.ts:169](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L169) | Unresolved argument of pg#Pool |
| 92 | `PG-010` | [apps/api/src/identity/identity.service.ts:178](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L178) | Unresolved argument of pg#Pool |
| 93 | `PG-010` | [apps/api/src/payments/infrastructure/postgres-payments.ts:35](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L35) | Unresolved argument of pg#Pool |
| 94 | `PG-010` | [apps/api/src/payments/infrastructure/postgres-payments.ts:40](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L40) | Unresolved argument of pg#Pool |
| 95 | `PG-010` | [apps/api/src/payments/infrastructure/postgres-payments.ts:72](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L72) | Unresolved argument of pg#Pool |
| 96 | `PG-010` | [apps/api/src/payments/infrastructure/postgres-payments.ts:141](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L141) | Unresolved argument of pg#Pool |
| 97 | `PG-010` | [apps/api/src/payments/infrastructure/postgres-payments.ts:150](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L150) | Unresolved argument of pg#Pool |
| 98 | `PG-010` | [apps/api/src/payments/infrastructure/postgres-payments.ts:157](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L157) | Unresolved argument of pg#Pool |
| 99 | `PG-010` | [apps/api/src/payments/infrastructure/postgres-payments.ts:164](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L164) | Unresolved argument of pg#Pool |
| 100 | `PG-010` | [apps/api/src/payments/infrastructure/postgres-payments.ts:171](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L171) | Unresolved argument of pg#Pool |
| 101 | `PG-010` | [apps/api/src/payments/infrastructure/postgres-payments.ts:188](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L188) | Unresolved argument of pg#Pool |
| 102 | `PG-010` | [apps/api/src/workers/expire-orders.cjs:23](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L23) | A condition decides whether pg#Pool runs |
| 103 | `PG-010` | [apps/api/src/workers/expire-orders.cjs:37](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L37) | A condition decides whether pg#Pool runs |
| 104 | `PG-010` | [apps/api/src/workers/expire-orders.cjs:48](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L48) | A condition decides whether pg#Pool runs |
| 105 | `PG-010` | [apps/api/src/workers/expire-orders.cjs:55](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L55) | A condition decides whether pg#Pool runs |
| 106 | `PG-019` | [apps/api/src/ai/infrastructure/postgres-offer-reputation.ts:11](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/ai/infrastructure/postgres-offer-reputation.ts#L11) | Unresolved argument of pg#Pool |
| 107 | `PG-019` | [apps/api/src/catalog/infrastructure/postgres-products.ts:18](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/catalog/infrastructure/postgres-products.ts#L18) | Unresolved argument of pg#Pool |
| 108 | `PG-019` | [apps/api/src/catalog/infrastructure/postgres-products.ts:28](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/catalog/infrastructure/postgres-products.ts#L28) | Unresolved argument of pg#Pool |
| 109 | `PG-019` | [apps/api/src/catalog/infrastructure/postgres-products.ts:64](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/catalog/infrastructure/postgres-products.ts#L64) | Unresolved argument of pg#Pool |
| 110 | `PG-019` | [apps/api/src/identity/identity.service.ts:150](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L150) | Unresolved argument of pg#Pool |
| 111 | `PG-019` | [apps/api/src/identity/identity.service.ts:157](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L157) | Unresolved argument of pg#Pool |
| 112 | `PG-019` | [apps/api/src/identity/identity.service.ts:169](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L169) | Unresolved argument of pg#Pool |
| 113 | `PG-019` | [apps/api/src/identity/identity.service.ts:178](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/identity/identity.service.ts#L178) | Unresolved argument of pg#Pool |
| 114 | `PG-019` | [apps/api/src/payments/infrastructure/postgres-payments.ts:35](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L35) | Unresolved argument of pg#Pool |
| 115 | `PG-019` | [apps/api/src/payments/infrastructure/postgres-payments.ts:40](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L40) | Unresolved argument of pg#Pool |
| 116 | `PG-019` | [apps/api/src/payments/infrastructure/postgres-payments.ts:72](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L72) | Unresolved argument of pg#Pool |
| 117 | `PG-019` | [apps/api/src/payments/infrastructure/postgres-payments.ts:141](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L141) | Unresolved argument of pg#Pool |
| 118 | `PG-019` | [apps/api/src/payments/infrastructure/postgres-payments.ts:150](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L150) | Unresolved argument of pg#Pool |
| 119 | `PG-019` | [apps/api/src/payments/infrastructure/postgres-payments.ts:157](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L157) | Unresolved argument of pg#Pool |
| 120 | `PG-019` | [apps/api/src/payments/infrastructure/postgres-payments.ts:164](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L164) | Unresolved argument of pg#Pool |
| 121 | `PG-019` | [apps/api/src/payments/infrastructure/postgres-payments.ts:171](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L171) | Unresolved argument of pg#Pool |
| 122 | `PG-019` | [apps/api/src/payments/infrastructure/postgres-payments.ts:188](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/payments/infrastructure/postgres-payments.ts#L188) | Unresolved argument of pg#Pool |
| 123 | `PG-019` | [apps/api/src/workers/expire-orders.cjs:23](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L23) | A condition decides whether pg#Pool runs |
| 124 | `PG-019` | [apps/api/src/workers/expire-orders.cjs:37](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L37) | A condition decides whether pg#Pool runs |
| 125 | `PG-019` | [apps/api/src/workers/expire-orders.cjs:48](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L48) | A condition decides whether pg#Pool runs |
| 126 | `PG-019` | [apps/api/src/workers/expire-orders.cjs:55](https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft/blob/949e9b5172297f1b3e8fba4d0b6b89c0d5987250/apps/api/src/workers/expire-orders.cjs#L55) | A condition decides whether pg#Pool runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.1 | 0 | 72 | 126 | 74 |
| `@nestjs/core` | 11.2.9 | 0 | 0 | 0 | 173 |
| `redis` | 6.3.1 | 0 | 2 | 0 | 4 |
| `@nestjs/axios` | 4.0.1 | 0 | 0 | 0 | 2 |
| `rxjs` | 7.8.2 | 0 | 2 | 0 | 0 |
| `axios` | 1.21.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **76** | **126** | **253** |

<details>
<summary>Results by rule (38 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-AXIOS-001`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.module.ts#L33-L41) | 0 | 0 | 0 | 1 |
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 0 | 0 | 1 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 0 | 5 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 0 | 5 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 6 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 0 | 7 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 27 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 27 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 11 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 11 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 11 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 11 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 11 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 16 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 6 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 5 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 13 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 8 | 21 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 8 | 21 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 8 | 21 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 21 | 8 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 12 | 0 | 17 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 8 | 21 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 0 | 0 | 7 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 0 | 0 | 7 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 4 | 0 | 2 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 8 | 21 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 12 | 0 | 24 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 4 | 0 | 2 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 0 | 0 | 7 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 1 | 0 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/axios` 4.0.1 (rules cover 12.x), `@nestjs/core` 11.2.9 (rules cover 12.x).
- **No matching code.** The rules for `axios` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 29 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular/build`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/platform-browser`, `@angular/router`, `@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@playwright/test`, `@types/multer`, `@types/node`, `@types/pg`, `@types/swagger-ui-express`, `@types/yauzl`, `csv-parse`, `eslint`, `exceljs`, `jest`, `prettier`, `reflect-metadata`, `swagger-ui-express`, `typescript`, `typescript-eslint`, `yaml`, `yauzl`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Yeltsin-MC/MayoristaPro-B2B-ArquitSoft.git
cd MayoristaPro-B2B-ArquitSoft
git checkout 949e9b5172297f1b3e8fba4d0b6b89c0d5987250
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

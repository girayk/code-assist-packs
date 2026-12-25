# ElAmir-Mansour/Marco-Polo

The scan reported no problems. 65 of the 553 checks stayed open.

| | |
|---|---|
| Project | [ElAmir-Mansour/Marco-Polo](https://github.com/ElAmir-Mansour/Marco-Polo) |
| Commit | [`ece4937`](https://github.com/ElAmir-Mansour/Marco-Polo/tree/ece4937663cce34c9f5b898603543f1d582031e5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 66 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 553 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 223 | The code follows the rule |
| Open | 65 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 265 | The rule does not concern this place or the installed version |
| **Total** | **553** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ElAmir-Mansour__Marco-Polo.csv](ElAmir-Mansour__Marco-Polo.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 24 | Another function builds it. |
| The call cannot be followed | 24 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 15 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **65** | |

<details>
<summary>All 65 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-018` | [src/lib/db/index.ts:238](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/lib/db/index.ts#L238) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 2 | `DRIZZLE-018` | [src/lib/db/index.ts:277](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/lib/db/index.ts#L277) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 3 | `NEXT-HANDLER-001` | [src/app/api/assessment/route.ts:8](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/assessment/route.ts#L8) | Unresolved result flow for GET |
| 4 | `NEXT-HANDLER-001` | [src/app/api/assessment/route.ts:44](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/assessment/route.ts#L44) | Unresolved result flow for POST |
| 5 | `NEXT-HANDLER-001` | [src/app/api/auth/otp/send/route.ts:7](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/auth/otp/send/route.ts#L7) | Unresolved result flow for POST |
| 6 | `NEXT-HANDLER-001` | [src/app/api/auth/otp/verify/route.ts:7](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/auth/otp/verify/route.ts#L7) | Unresolved result flow for POST |
| 7 | `NEXT-HANDLER-001` | [src/app/api/billing/checkout/route.ts:9](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/billing/checkout/route.ts#L9) | Unresolved result flow for POST |
| 8 | `NEXT-HANDLER-001` | [src/app/api/billing/portal/route.ts:8](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/billing/portal/route.ts#L8) | Unresolved result flow for POST |
| 9 | `NEXT-HANDLER-001` | [src/app/api/bookings/route.ts:7](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/bookings/route.ts#L7) | Unresolved result flow for POST |
| 10 | `NEXT-HANDLER-001` | [src/app/api/bookings/route.ts:45](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/bookings/route.ts#L45) | Unresolved result flow for GET |
| 11 | `NEXT-HANDLER-001` | [src/app/api/chat/route.ts:20](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/chat/route.ts#L20) | Unresolved result flow for POST |
| 12 | `NEXT-HANDLER-001` | [src/app/api/community/posts/route.ts:30](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/community/posts/route.ts#L30) | Unresolved result flow for POST |
| 13 | `NEXT-HANDLER-001` | [src/app/api/community/posts/route.ts:85](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/community/posts/route.ts#L85) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [src/app/api/community/posts/tip/route.ts:7](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/community/posts/tip/route.ts#L7) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [src/app/api/mentors/route.ts:6](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/mentors/route.ts#L6) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [src/app/api/onboarding/route.ts:47](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/onboarding/route.ts#L47) | Unresolved result flow for POST |
| 17 | `NEXT-HANDLER-001` | [src/app/api/progress/complete/route.ts:9](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/progress/complete/route.ts#L9) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [src/app/api/progress/complete/route.ts:130](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/progress/complete/route.ts#L130) | Unresolved result for GET |
| 19 | `NEXT-HANDLER-001` | [src/app/api/progress/review/route.ts:26](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/progress/review/route.ts#L26) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [src/app/api/progress/route.ts:9](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/progress/route.ts#L9) | Unresolved result flow for GET |
| 21 | `NEXT-HANDLER-001` | [src/app/api/resources/summary/route.ts:21](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/resources/summary/route.ts#L21) | Unresolved result flow for POST |
| 22 | `NEXT-HANDLER-001` | [src/app/api/transactions/route.ts:7](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/transactions/route.ts#L7) | Unresolved result flow for POST |
| 23 | `NEXT-HANDLER-001` | [src/app/api/transactions/route.ts:115](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/transactions/route.ts#L115) | Unresolved result flow for GET |
| 24 | `NEXT-HANDLER-001` | [src/app/api/v0/generate/route.ts:27](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/v0/generate/route.ts#L27) | Unresolved result flow for POST |
| 25 | `NEXT-HANDLER-001` | [src/app/api/v0/generate/route.ts:120](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/v0/generate/route.ts#L120) | Unresolved result flow for GET |
| 26 | `NEXT-HANDLER-001` | [src/app/api/webhooks/stripe/route.ts:10](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/webhooks/stripe/route.ts#L10) | Unresolved result flow for POST |
| 27 | `NEXT-ISR-001` | [src/app/api/assessment/route.ts:8](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/assessment/route.ts#L8) | Unsupported invocation path |
| 28 | `NEXT-ISR-001` | [src/app/api/assessment/route.ts:44](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/assessment/route.ts#L44) | Unsupported invocation path |
| 29 | `NEXT-ISR-001` | [src/app/api/auth/otp/send/route.ts:7](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/auth/otp/send/route.ts#L7) | Unsupported invocation path |
| 30 | `NEXT-ISR-001` | [src/app/api/auth/otp/verify/route.ts:7](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/auth/otp/verify/route.ts#L7) | Unsupported invocation path |
| 31 | `NEXT-ISR-001` | [src/app/api/billing/checkout/route.ts:9](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/billing/checkout/route.ts#L9) | Unsupported invocation path |
| 32 | `NEXT-ISR-001` | [src/app/api/billing/portal/route.ts:8](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/billing/portal/route.ts#L8) | Unsupported invocation path |
| 33 | `NEXT-ISR-001` | [src/app/api/bookings/route.ts:7](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/bookings/route.ts#L7) | Unsupported invocation path |
| 34 | `NEXT-ISR-001` | [src/app/api/bookings/route.ts:45](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/bookings/route.ts#L45) | Unsupported invocation path |
| 35 | `NEXT-ISR-001` | [src/app/api/chat/route.ts:20](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/chat/route.ts#L20) | Unsupported invocation path |
| 36 | `NEXT-ISR-001` | [src/app/api/community/posts/route.ts:30](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/community/posts/route.ts#L30) | Unsupported invocation path |
| 37 | `NEXT-ISR-001` | [src/app/api/community/posts/route.ts:85](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/community/posts/route.ts#L85) | Unsupported invocation path |
| 38 | `NEXT-ISR-001` | [src/app/api/community/posts/tip/route.ts:7](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/community/posts/tip/route.ts#L7) | Unsupported invocation path |
| 39 | `NEXT-ISR-001` | [src/app/api/mentors/route.ts:6](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/mentors/route.ts#L6) | Unsupported invocation path |
| 40 | `NEXT-ISR-001` | [src/app/api/onboarding/route.ts:47](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/onboarding/route.ts#L47) | Unsupported invocation path |
| 41 | `NEXT-ISR-001` | [src/app/api/progress/complete/route.ts:9](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/progress/complete/route.ts#L9) | Unsupported invocation path |
| 42 | `NEXT-ISR-001` | [src/app/api/progress/complete/route.ts:129](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/progress/complete/route.ts#L129) | Unresolved invocation target |
| 43 | `NEXT-ISR-001` | [src/app/api/progress/review/route.ts:26](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/progress/review/route.ts#L26) | Unsupported invocation path |
| 44 | `NEXT-ISR-001` | [src/app/api/progress/route.ts:9](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/progress/route.ts#L9) | Unsupported invocation path |
| 45 | `NEXT-ISR-001` | [src/app/api/resources/summary/route.ts:21](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/resources/summary/route.ts#L21) | Unsupported invocation path |
| 46 | `NEXT-ISR-001` | [src/app/api/transactions/route.ts:7](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/transactions/route.ts#L7) | Unsupported invocation path |
| 47 | `NEXT-ISR-001` | [src/app/api/transactions/route.ts:115](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/transactions/route.ts#L115) | Unsupported invocation path |
| 48 | `NEXT-ISR-001` | [src/app/api/v0/generate/route.ts:27](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/v0/generate/route.ts#L27) | Unsupported invocation path |
| 49 | `NEXT-ISR-001` | [src/app/api/v0/generate/route.ts:120](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/v0/generate/route.ts#L120) | Unsupported invocation path |
| 50 | `NEXT-ISR-001` | [src/app/api/webhooks/stripe/route.ts:10](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/app/api/webhooks/stripe/route.ts#L10) | Unresolved invocation target |
| 51 | `PG-002` | [src/lib/db/index.ts:222](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/lib/db/index.ts#L222) | Unresolved argument of pg#Pool |
| 52 | `PG-004` | [scratch/execute\_migrations.js:51](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/scratch/execute_migrations.js#L51) | Unresolved condition argument of pg#Client |
| 53 | `PG-005` | [src/lib/db/index.ts:222](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/lib/db/index.ts#L222) | Unresolved argument of pg#Pool |
| 54 | `PG-006` | [scratch/execute\_migrations.js:51](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/scratch/execute_migrations.js#L51) | Unresolved argument of pg#Client |
| 55 | `PG-006` | [src/lib/db/index.ts:222](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/lib/db/index.ts#L222) | Unresolved argument of pg#Pool |
| 56 | `PG-008` | [scratch/execute\_migrations.js:51](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/scratch/execute_migrations.js#L51) | Cannot verify pg#Client text |
| 57 | `PG-008` | [src/lib/db/index.ts:222](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/lib/db/index.ts#L222) | Cannot verify pg#Pool text |
| 58 | `PG-010` | [scratch/execute\_migrations.js:51](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/scratch/execute_migrations.js#L51) | Unresolved condition argument of pg#Client |
| 59 | `PG-010` | [src/lib/db/index.ts:222](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/lib/db/index.ts#L222) | Unresolved argument of pg#Pool |
| 60 | `PG-011` | [scratch/execute\_migrations.js:25](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/scratch/execute_migrations.js#L25) | Cannot verify pg#Client sslnegotiation |
| 61 | `PG-011` | [scratch/test\_db.js:3](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/scratch/test_db.js#L3) | Cannot verify pg#Client sslnegotiation |
| 62 | `PG-011` | [scratch/test\_db\_signer.js:25](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/scratch/test_db_signer.js#L25) | Cannot verify pg#Client sslnegotiation |
| 63 | `PG-011` | [scratch/test\_db\_token.js:12](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/scratch/test_db_token.js#L12) | Cannot verify pg#Client sslnegotiation |
| 64 | `PG-019` | [src/lib/db/index.ts:222](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/lib/db/index.ts#L222) | Unresolved argument of pg#Pool |
| 65 | `REACT-013` | [src/store/ExpeditionStore.ts:125](https://github.com/ElAmir-Mansour/Marco-Polo/blob/ece4937663cce34c9f5b898603543f1d582031e5/src/store/ExpeditionStore.ts#L125) | Unresolved argument of react#useSyncExternalStore |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.7 | 0 | 78 | 48 | 239 |
| `react` | 19.2.4 | 0 | 85 | 1 | 0 |
| `pg` | 8.21.0 | 0 | 45 | 14 | 11 |
| `drizzle-orm` | 0.45.2 | 0 | 15 | 2 | 0 |
| `ai` | 6.0.198 | 0 | 0 | 0 | 10 |
| `stripe` | 22.2.0 | 0 | 0 | 0 | 5 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **223** | **65** | **265** |

<details>
<summary>Results by rule (57 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 5 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 5 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 8 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 6 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 2 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 83 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 23 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 83 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 8 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 0 | 4 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 5 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 24 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 24 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 2 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 6 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 30 | 0 | 4 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 24 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 24 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 5 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 4 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 2 | 1 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 3 | 1 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 2 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 5 | 2 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 5 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 0 | 1 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 5 | 2 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 4 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 4 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 4 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 4 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 1 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 2 | 1 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 4 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 2 | 0 | 1 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 28 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 14 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 42 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ai` 6.0.198 (rules cover 7.x), `stripe` 22.2.0 (rules cover 23.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/google`, `@ai-sdk/react`, `@aws-sdk/client-dynamodb`, `@aws-sdk/client-ses`, `@aws-sdk/lib-dynamodb`, `@aws-sdk/rds-signer`, `@react-three/drei`, `@react-three/fiber`, `@react-three/postprocessing`, `@tailwindcss/postcss`, `@types/canvas-confetti`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `acorn`, `canvas-confetti`, `clsx`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-config-next`, `lucide-react`, `tailwind-merge`, `three`, `typescript`, `v0-sdk`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ElAmir-Mansour/Marco-Polo.git
cd Marco-Polo
git checkout ece4937663cce34c9f5b898603543f1d582031e5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

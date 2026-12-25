# bymaxone/nest-auth

The scan reported no problems. 238 of the 8,318 checks stayed open.

| | |
|---|---|
| Project | [bymaxone/nest-auth](https://github.com/bymaxone/nest-auth), "Full-stack authentication and authorization package for NestJS, React and Next.js — JWT, MFA, OAuth, sessions, multi-tenant SaaS ready" |
| Commit | [`ba36dc6`](https://github.com/bymaxone/nest-auth/tree/ba36dc625dcf98428a70302d7814495d313c487c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,437 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 8,318 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4,707 | The code follows the rule |
| Open | 238 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3,373 | The rule does not concern this place or the installed version |
| **Total** | **8,318** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bymaxone__nest-auth.csv.gz](bymaxone__nest-auth.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 228 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| **Total** | **238** | |

<details>
<summary>All 238 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-002` | [test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts:73](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts#L73) | Unresolved argument of ioredis#default |
| 2 | `IOREDIS-002` | [test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts:87](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts#L87) | Unresolved argument of ioredis#default |
| 3 | `IOREDIS-002` | [test/e2e/real-redis/partial-revoke.e2e-spec.ts:53](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/partial-revoke.e2e-spec.ts#L53) | Unresolved argument of ioredis#default |
| 4 | `IOREDIS-002` | [test/e2e/real-redis/partial-revoke.e2e-spec.ts:67](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/partial-revoke.e2e-spec.ts#L67) | Unresolved argument of ioredis#default |
| 5 | `IOREDIS-002` | [test/e2e/real-redis/partial-revoke.e2e-spec.ts:251](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/partial-revoke.e2e-spec.ts#L251) | Unresolved argument of ioredis#default |
| 6 | `IOREDIS-002` | [test/e2e/real-redis/partial-revoke.e2e-spec.ts:254](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/partial-revoke.e2e-spec.ts#L254) | Unresolved argument of ioredis#default |
| 7 | `IOREDIS-002` | [test/e2e/real-redis/reply-error.e2e-spec.ts:197](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/reply-error.e2e-spec.ts#L197) | Unresolved argument of ioredis#default |
| 8 | `IOREDIS-002` | [test/e2e/real-redis/revocation-limits.e2e-spec.ts:65](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/revocation-limits.e2e-spec.ts#L65) | Unresolved argument of ioredis#default |
| 9 | `IOREDIS-002` | [test/e2e/real-redis/revocation-limits.e2e-spec.ts:113](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/revocation-limits.e2e-spec.ts#L113) | Unresolved argument of ioredis#default |
| 10 | `IOREDIS-002` | [test/e2e/real-redis/revocation-limits.e2e-spec.ts:573](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/revocation-limits.e2e-spec.ts#L573) | Unresolved argument of ioredis#default |
| 11 | `IOREDIS-009` | [test/e2e/real-redis/counters-at-limit.e2e-spec.ts:40](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/counters-at-limit.e2e-spec.ts#L40) | Cannot verify ioredis#default protocol |
| 12 | `IOREDIS-009` | [test/e2e/real-redis/counters-at-limit.e2e-spec.ts:50](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/counters-at-limit.e2e-spec.ts#L50) | Cannot verify ioredis#default protocol |
| 13 | `IOREDIS-009` | [test/e2e/real-redis/deadline-cut.e2e-spec.ts:77](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/deadline-cut.e2e-spec.ts#L77) | Cannot verify ioredis#default protocol |
| 14 | `IOREDIS-009` | [test/e2e/real-redis/grace-recovery-revocation.e2e-spec.ts:79](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/grace-recovery-revocation.e2e-spec.ts#L79) | Cannot verify ioredis#default protocol |
| 15 | `IOREDIS-009` | [test/e2e/real-redis/key-prefix.e2e-spec.ts:40](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/key-prefix.e2e-spec.ts#L40) | Cannot verify ioredis#default protocol |
| 16 | `IOREDIS-009` | [test/e2e/real-redis/key-prefix.e2e-spec.ts:107](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/key-prefix.e2e-spec.ts#L107) | Cannot verify ioredis#default protocol |
| 17 | `IOREDIS-009` | [test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts:78](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts#L78) | Cannot verify ioredis#default protocol |
| 18 | `IOREDIS-009` | [test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts:98](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts#L98) | Cannot verify ioredis#default protocol |
| 19 | `IOREDIS-009` | [test/e2e/real-redis/otp-attempts.e2e-spec.ts:25](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/otp-attempts.e2e-spec.ts#L25) | Cannot verify ioredis#default protocol |
| 20 | `IOREDIS-009` | [test/e2e/real-redis/partial-revoke.e2e-spec.ts:58](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/partial-revoke.e2e-spec.ts#L58) | Cannot verify ioredis#default protocol |
| 21 | `IOREDIS-009` | [test/e2e/real-redis/partial-revoke.e2e-spec.ts:78](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/partial-revoke.e2e-spec.ts#L78) | Cannot verify ioredis#default protocol |
| 22 | `IOREDIS-009` | [test/e2e/real-redis/redis-outage.e2e-spec.ts:116](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/redis-outage.e2e-spec.ts#L116) | Cannot verify ioredis#default protocol |
| 23 | `IOREDIS-009` | [test/e2e/real-redis/reply-error.e2e-spec.ts:123](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/reply-error.e2e-spec.ts#L123) | Cannot verify ioredis#default protocol |
| 24 | `IOREDIS-009` | [test/e2e/real-redis/reply-error.e2e-spec.ts:181](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/reply-error.e2e-spec.ts#L181) | Cannot verify ioredis#default protocol |
| 25 | `IOREDIS-009` | [test/e2e/real-redis/revocation-limits.e2e-spec.ts:56](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/revocation-limits.e2e-spec.ts#L56) | Cannot verify ioredis#default protocol |
| 26 | `IOREDIS-009` | [test/e2e/real-redis/revocation-limits.e2e-spec.ts:76](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/revocation-limits.e2e-spec.ts#L76) | Cannot verify ioredis#default protocol |
| 27 | `IOREDIS-009` | [test/e2e/real-redis/revoke-except-current.e2e-spec.ts:41](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/revoke-except-current.e2e-spec.ts#L41) | Cannot verify ioredis#default protocol |
| 28 | `IOREDIS-009` | [test/e2e/real-redis/string-replies.e2e-spec.ts:33](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/string-replies.e2e-spec.ts#L33) | Cannot verify ioredis#default protocol |
| 29 | `IOREDIS-009` | [test/e2e/setup.ts:507](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/setup.ts#L507) | A condition decides whether ioredis#default runs |
| 30 | `IOREDIS-010` | [test/e2e/real-redis/counters-at-limit.e2e-spec.ts:40](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/counters-at-limit.e2e-spec.ts#L40) | Cannot verify ioredis#default sentinels |
| 31 | `IOREDIS-010` | [test/e2e/real-redis/counters-at-limit.e2e-spec.ts:50](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/counters-at-limit.e2e-spec.ts#L50) | Cannot verify ioredis#default sentinels |
| 32 | `IOREDIS-010` | [test/e2e/real-redis/deadline-cut.e2e-spec.ts:77](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/deadline-cut.e2e-spec.ts#L77) | Cannot verify ioredis#default sentinels |
| 33 | `IOREDIS-010` | [test/e2e/real-redis/grace-recovery-revocation.e2e-spec.ts:79](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/grace-recovery-revocation.e2e-spec.ts#L79) | Cannot verify ioredis#default sentinels |
| 34 | `IOREDIS-010` | [test/e2e/real-redis/key-prefix.e2e-spec.ts:40](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/key-prefix.e2e-spec.ts#L40) | Cannot verify ioredis#default sentinels |
| 35 | `IOREDIS-010` | [test/e2e/real-redis/key-prefix.e2e-spec.ts:107](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/key-prefix.e2e-spec.ts#L107) | Cannot verify ioredis#default sentinels |
| 36 | `IOREDIS-010` | [test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts:78](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts#L78) | Cannot verify ioredis#default sentinels |
| 37 | `IOREDIS-010` | [test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts:98](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts#L98) | Cannot verify ioredis#default sentinels |
| 38 | `IOREDIS-010` | [test/e2e/real-redis/otp-attempts.e2e-spec.ts:25](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/otp-attempts.e2e-spec.ts#L25) | Cannot verify ioredis#default sentinels |
| 39 | `IOREDIS-010` | [test/e2e/real-redis/partial-revoke.e2e-spec.ts:58](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/partial-revoke.e2e-spec.ts#L58) | Cannot verify ioredis#default sentinels |
| 40 | `IOREDIS-010` | [test/e2e/real-redis/partial-revoke.e2e-spec.ts:78](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/partial-revoke.e2e-spec.ts#L78) | Cannot verify ioredis#default sentinels |
| 41 | `IOREDIS-010` | [test/e2e/real-redis/redis-outage.e2e-spec.ts:116](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/redis-outage.e2e-spec.ts#L116) | Cannot verify ioredis#default sentinels |
| 42 | `IOREDIS-010` | [test/e2e/real-redis/reply-error.e2e-spec.ts:123](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/reply-error.e2e-spec.ts#L123) | Cannot verify ioredis#default sentinels |
| 43 | `IOREDIS-010` | [test/e2e/real-redis/reply-error.e2e-spec.ts:181](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/reply-error.e2e-spec.ts#L181) | Cannot verify ioredis#default sentinels |
| 44 | `IOREDIS-010` | [test/e2e/real-redis/revocation-limits.e2e-spec.ts:56](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/revocation-limits.e2e-spec.ts#L56) | Cannot verify ioredis#default sentinels |
| 45 | `IOREDIS-010` | [test/e2e/real-redis/revocation-limits.e2e-spec.ts:76](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/revocation-limits.e2e-spec.ts#L76) | Cannot verify ioredis#default sentinels |
| 46 | `IOREDIS-010` | [test/e2e/real-redis/revoke-except-current.e2e-spec.ts:41](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/revoke-except-current.e2e-spec.ts#L41) | Cannot verify ioredis#default sentinels |
| 47 | `IOREDIS-010` | [test/e2e/real-redis/string-replies.e2e-spec.ts:33](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/string-replies.e2e-spec.ts#L33) | Cannot verify ioredis#default sentinels |
| 48 | `IOREDIS-010` | [test/e2e/setup.ts:507](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/setup.ts#L507) | A condition decides whether ioredis#default runs |
| 49 | `IOREDIS-011` | [test/e2e/real-redis/counters-at-limit.e2e-spec.ts:40](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/counters-at-limit.e2e-spec.ts#L40) | Cannot verify ioredis#default name |
| 50 | `IOREDIS-011` | [test/e2e/real-redis/counters-at-limit.e2e-spec.ts:50](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/counters-at-limit.e2e-spec.ts#L50) | Cannot verify ioredis#default name |
| 51 | `IOREDIS-011` | [test/e2e/real-redis/deadline-cut.e2e-spec.ts:77](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/deadline-cut.e2e-spec.ts#L77) | Cannot verify ioredis#default name |
| 52 | `IOREDIS-011` | [test/e2e/real-redis/grace-recovery-revocation.e2e-spec.ts:79](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/grace-recovery-revocation.e2e-spec.ts#L79) | Cannot verify ioredis#default name |
| 53 | `IOREDIS-011` | [test/e2e/real-redis/key-prefix.e2e-spec.ts:107](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/key-prefix.e2e-spec.ts#L107) | Cannot verify ioredis#default name |
| 54 | `IOREDIS-011` | [test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts:78](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts#L78) | Cannot verify ioredis#default name |
| 55 | `IOREDIS-011` | [test/e2e/real-redis/otp-attempts.e2e-spec.ts:25](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/otp-attempts.e2e-spec.ts#L25) | Cannot verify ioredis#default name |
| 56 | `IOREDIS-011` | [test/e2e/real-redis/partial-revoke.e2e-spec.ts:58](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/partial-revoke.e2e-spec.ts#L58) | Cannot verify ioredis#default name |
| 57 | `IOREDIS-011` | [test/e2e/real-redis/reply-error.e2e-spec.ts:123](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/reply-error.e2e-spec.ts#L123) | Cannot verify ioredis#default name |
| 58 | `IOREDIS-011` | [test/e2e/real-redis/reply-error.e2e-spec.ts:181](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/reply-error.e2e-spec.ts#L181) | Cannot verify ioredis#default name |
| 59 | `IOREDIS-011` | [test/e2e/real-redis/revocation-limits.e2e-spec.ts:56](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/revocation-limits.e2e-spec.ts#L56) | Cannot verify ioredis#default name |
| 60 | `IOREDIS-011` | [test/e2e/real-redis/revoke-except-current.e2e-spec.ts:41](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/revoke-except-current.e2e-spec.ts#L41) | Cannot verify ioredis#default name |
| 61 | `IOREDIS-011` | [test/e2e/setup.ts:507](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/setup.ts#L507) | A condition decides whether ioredis#default runs |
| 62 | `IOREDIS-016` | [test/e2e/real-redis/counters-at-limit.e2e-spec.ts:40](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/counters-at-limit.e2e-spec.ts#L40) | Cannot verify ioredis#default retryStrategy |
| 63 | `IOREDIS-016` | [test/e2e/real-redis/counters-at-limit.e2e-spec.ts:50](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/counters-at-limit.e2e-spec.ts#L50) | Cannot verify ioredis#default retryStrategy |
| 64 | `IOREDIS-016` | [test/e2e/real-redis/deadline-cut.e2e-spec.ts:77](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/deadline-cut.e2e-spec.ts#L77) | Cannot verify ioredis#default retryStrategy |
| 65 | `IOREDIS-016` | [test/e2e/real-redis/grace-recovery-revocation.e2e-spec.ts:79](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/grace-recovery-revocation.e2e-spec.ts#L79) | Cannot verify ioredis#default retryStrategy |
| 66 | `IOREDIS-016` | [test/e2e/real-redis/key-prefix.e2e-spec.ts:40](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/key-prefix.e2e-spec.ts#L40) | Cannot verify ioredis#default retryStrategy |
| 67 | `IOREDIS-016` | [test/e2e/real-redis/key-prefix.e2e-spec.ts:107](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/key-prefix.e2e-spec.ts#L107) | Cannot verify ioredis#default retryStrategy |
| 68 | `IOREDIS-016` | [test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts:78](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts#L78) | Cannot verify ioredis#default retryStrategy |
| 69 | `IOREDIS-016` | [test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts:98](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts#L98) | Cannot verify ioredis#default retryStrategy |
| 70 | `IOREDIS-016` | [test/e2e/real-redis/otp-attempts.e2e-spec.ts:25](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/otp-attempts.e2e-spec.ts#L25) | Cannot verify ioredis#default retryStrategy |
| 71 | `IOREDIS-016` | [test/e2e/real-redis/partial-revoke.e2e-spec.ts:58](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/partial-revoke.e2e-spec.ts#L58) | Cannot verify ioredis#default retryStrategy |
| 72 | `IOREDIS-016` | [test/e2e/real-redis/partial-revoke.e2e-spec.ts:78](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/partial-revoke.e2e-spec.ts#L78) | Cannot verify ioredis#default retryStrategy |
| 73 | `IOREDIS-016` | [test/e2e/real-redis/redis-outage.e2e-spec.ts:116](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/redis-outage.e2e-spec.ts#L116) | Cannot verify ioredis#default retryStrategy |
| 74 | `IOREDIS-016` | [test/e2e/real-redis/reply-error.e2e-spec.ts:123](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/reply-error.e2e-spec.ts#L123) | Cannot verify ioredis#default retryStrategy |
| 75 | `IOREDIS-016` | [test/e2e/real-redis/reply-error.e2e-spec.ts:181](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/reply-error.e2e-spec.ts#L181) | Cannot verify ioredis#default retryStrategy |
| 76 | `IOREDIS-016` | [test/e2e/real-redis/revocation-limits.e2e-spec.ts:56](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/revocation-limits.e2e-spec.ts#L56) | Cannot verify ioredis#default retryStrategy |
| 77 | `IOREDIS-016` | [test/e2e/real-redis/revocation-limits.e2e-spec.ts:76](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/revocation-limits.e2e-spec.ts#L76) | Cannot verify ioredis#default retryStrategy |
| 78 | `IOREDIS-016` | [test/e2e/real-redis/revoke-except-current.e2e-spec.ts:41](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/revoke-except-current.e2e-spec.ts#L41) | Cannot verify ioredis#default retryStrategy |
| 79 | `IOREDIS-016` | [test/e2e/real-redis/string-replies.e2e-spec.ts:33](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/string-replies.e2e-spec.ts#L33) | Cannot verify ioredis#default retryStrategy |
| 80 | `IOREDIS-016` | [test/e2e/setup.ts:507](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/setup.ts#L507) | A condition decides whether ioredis#default runs |
| 81 | `IOREDIS-017` | [test/e2e/real-redis/counters-at-limit.e2e-spec.ts:40](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/counters-at-limit.e2e-spec.ts#L40) | Cannot verify ioredis#default maxRetriesPerRequest |
| 82 | `IOREDIS-017` | [test/e2e/real-redis/counters-at-limit.e2e-spec.ts:50](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/counters-at-limit.e2e-spec.ts#L50) | Cannot verify ioredis#default maxRetriesPerRequest |
| 83 | `IOREDIS-017` | [test/e2e/real-redis/deadline-cut.e2e-spec.ts:77](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/deadline-cut.e2e-spec.ts#L77) | Cannot verify ioredis#default maxRetriesPerRequest |
| 84 | `IOREDIS-017` | [test/e2e/real-redis/grace-recovery-revocation.e2e-spec.ts:79](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/grace-recovery-revocation.e2e-spec.ts#L79) | Cannot verify ioredis#default maxRetriesPerRequest |
| 85 | `IOREDIS-017` | [test/e2e/real-redis/key-prefix.e2e-spec.ts:40](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/key-prefix.e2e-spec.ts#L40) | Cannot verify ioredis#default maxRetriesPerRequest |
| 86 | `IOREDIS-017` | [test/e2e/real-redis/key-prefix.e2e-spec.ts:107](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/key-prefix.e2e-spec.ts#L107) | Cannot verify ioredis#default maxRetriesPerRequest |
| 87 | `IOREDIS-017` | [test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts:78](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts#L78) | Cannot verify ioredis#default maxRetriesPerRequest |
| 88 | `IOREDIS-017` | [test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts:98](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts#L98) | Cannot verify ioredis#default maxRetriesPerRequest |
| 89 | `IOREDIS-017` | [test/e2e/real-redis/otp-attempts.e2e-spec.ts:25](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/otp-attempts.e2e-spec.ts#L25) | Cannot verify ioredis#default maxRetriesPerRequest |
| 90 | `IOREDIS-017` | [test/e2e/real-redis/partial-revoke.e2e-spec.ts:58](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/partial-revoke.e2e-spec.ts#L58) | Cannot verify ioredis#default maxRetriesPerRequest |
| 91 | `IOREDIS-017` | [test/e2e/real-redis/partial-revoke.e2e-spec.ts:78](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/partial-revoke.e2e-spec.ts#L78) | Cannot verify ioredis#default maxRetriesPerRequest |
| 92 | `IOREDIS-017` | [test/e2e/real-redis/redis-outage.e2e-spec.ts:116](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/redis-outage.e2e-spec.ts#L116) | Cannot verify ioredis#default maxRetriesPerRequest |
| 93 | `IOREDIS-017` | [test/e2e/real-redis/reply-error.e2e-spec.ts:123](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/reply-error.e2e-spec.ts#L123) | Cannot verify ioredis#default maxRetriesPerRequest |
| 94 | `IOREDIS-017` | [test/e2e/real-redis/reply-error.e2e-spec.ts:181](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/reply-error.e2e-spec.ts#L181) | Cannot verify ioredis#default maxRetriesPerRequest |
| 95 | `IOREDIS-017` | [test/e2e/real-redis/revocation-limits.e2e-spec.ts:56](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/revocation-limits.e2e-spec.ts#L56) | Cannot verify ioredis#default maxRetriesPerRequest |
| 96 | `IOREDIS-017` | [test/e2e/real-redis/revocation-limits.e2e-spec.ts:76](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/revocation-limits.e2e-spec.ts#L76) | Cannot verify ioredis#default maxRetriesPerRequest |
| 97 | `IOREDIS-017` | [test/e2e/real-redis/revoke-except-current.e2e-spec.ts:41](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/revoke-except-current.e2e-spec.ts#L41) | Cannot verify ioredis#default maxRetriesPerRequest |
| 98 | `IOREDIS-017` | [test/e2e/real-redis/string-replies.e2e-spec.ts:33](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/string-replies.e2e-spec.ts#L33) | Cannot verify ioredis#default maxRetriesPerRequest |
| 99 | `IOREDIS-017` | [test/e2e/setup.ts:507](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/setup.ts#L507) | A condition decides whether ioredis#default runs |
| 100 | `IOREDIS-019` | [test/e2e/real-redis/counters-at-limit.e2e-spec.ts:40](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/counters-at-limit.e2e-spec.ts#L40) | Cannot verify ioredis#default himportFieldsets |
| 101 | `IOREDIS-019` | [test/e2e/real-redis/counters-at-limit.e2e-spec.ts:50](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/counters-at-limit.e2e-spec.ts#L50) | Cannot verify ioredis#default himportFieldsets |
| 102 | `IOREDIS-019` | [test/e2e/real-redis/deadline-cut.e2e-spec.ts:77](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/deadline-cut.e2e-spec.ts#L77) | Cannot verify ioredis#default himportFieldsets |
| 103 | `IOREDIS-019` | [test/e2e/real-redis/grace-recovery-revocation.e2e-spec.ts:79](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/grace-recovery-revocation.e2e-spec.ts#L79) | Cannot verify ioredis#default himportFieldsets |
| 104 | `IOREDIS-019` | [test/e2e/real-redis/key-prefix.e2e-spec.ts:40](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/key-prefix.e2e-spec.ts#L40) | Cannot verify ioredis#default himportFieldsets |
| 105 | `IOREDIS-019` | [test/e2e/real-redis/key-prefix.e2e-spec.ts:107](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/key-prefix.e2e-spec.ts#L107) | Cannot verify ioredis#default himportFieldsets |
| 106 | `IOREDIS-019` | [test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts:78](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts#L78) | Cannot verify ioredis#default himportFieldsets |
| 107 | `IOREDIS-019` | [test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts:98](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/mfa-disable-retry.e2e-spec.ts#L98) | Cannot verify ioredis#default himportFieldsets |
| 108 | `IOREDIS-019` | [test/e2e/real-redis/otp-attempts.e2e-spec.ts:25](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/otp-attempts.e2e-spec.ts#L25) | Cannot verify ioredis#default himportFieldsets |
| 109 | `IOREDIS-019` | [test/e2e/real-redis/partial-revoke.e2e-spec.ts:58](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/partial-revoke.e2e-spec.ts#L58) | Cannot verify ioredis#default himportFieldsets |
| 110 | `IOREDIS-019` | [test/e2e/real-redis/partial-revoke.e2e-spec.ts:78](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/partial-revoke.e2e-spec.ts#L78) | Cannot verify ioredis#default himportFieldsets |
| 111 | `IOREDIS-019` | [test/e2e/real-redis/redis-outage.e2e-spec.ts:116](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/redis-outage.e2e-spec.ts#L116) | Cannot verify ioredis#default himportFieldsets |
| 112 | `IOREDIS-019` | [test/e2e/real-redis/reply-error.e2e-spec.ts:123](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/reply-error.e2e-spec.ts#L123) | Cannot verify ioredis#default himportFieldsets |
| 113 | `IOREDIS-019` | [test/e2e/real-redis/reply-error.e2e-spec.ts:181](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/reply-error.e2e-spec.ts#L181) | Cannot verify ioredis#default himportFieldsets |
| 114 | `IOREDIS-019` | [test/e2e/real-redis/revocation-limits.e2e-spec.ts:56](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/revocation-limits.e2e-spec.ts#L56) | Cannot verify ioredis#default himportFieldsets |
| 115 | `IOREDIS-019` | [test/e2e/real-redis/revocation-limits.e2e-spec.ts:76](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/revocation-limits.e2e-spec.ts#L76) | Cannot verify ioredis#default himportFieldsets |
| 116 | `IOREDIS-019` | [test/e2e/real-redis/revoke-except-current.e2e-spec.ts:41](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/revoke-except-current.e2e-spec.ts#L41) | Cannot verify ioredis#default himportFieldsets |
| 117 | `IOREDIS-019` | [test/e2e/real-redis/string-replies.e2e-spec.ts:33](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/real-redis/string-replies.e2e-spec.ts#L33) | Cannot verify ioredis#default himportFieldsets |
| 118 | `IOREDIS-019` | [test/e2e/setup.ts:507](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/setup.ts#L507) | A condition decides whether ioredis#default runs |
| 119 | `NEST-ASYNC-CONTEXT-001` | [src/server/utils/request-deadline.ts:47](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/request-deadline.ts#L47) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 120 | `NEST-FILTER-001` | [test/e2e/execution-context-identity.e2e-spec.ts:59](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/execution-context-identity.e2e-spec.ts#L59) | Unproven argument context |
| 121 | `NEST-FILTER-001` | [test/e2e/ws-guard.e2e-spec.ts:98](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/ws-guard.e2e-spec.ts#L98) | Unproven argument context |
| 122 | `NEST-FILTER-001` | [test/e2e/ws-guard.e2e-spec.ts:115](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/ws-guard.e2e-spec.ts#L115) | Unproven argument context |
| 123 | `NEST-FILTER-001` | [test/e2e/ws-workspace.e2e-spec.ts:43](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/ws-workspace.e2e-spec.ts#L43) | Unproven argument context |
| 124 | `NEST-GQL-005` | [test/e2e/graphql-host.e2e-spec.ts:168](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/graphql-host.e2e-spec.ts#L168) | Unresolved argument of @nestjs/graphql#GraphQLModule.forRoot |
| 125 | `NEST-GUARD-001` | [src/server/bymax-auth.module.spec.ts:744](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/bymax-auth.module.spec.ts#L744) | Unproven argument context |
| 126 | `NEST-GUARD-001` | [src/server/bymax-auth.module.spec.ts:769](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/bymax-auth.module.spec.ts#L769) | Unproven argument context |
| 127 | `NEST-GUARD-001` | [src/server/guards/workspace-guard-inventory.spec.ts:106](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/guards/workspace-guard-inventory.spec.ts#L106) | Unproven argument context |
| 128 | `NEST-GUARD-001` | [src/server/guards/workspace-guard-inventory.spec.ts:117](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/guards/workspace-guard-inventory.spec.ts#L117) | Unproven argument context |
| 129 | `NEST-GUARD-001` | [src/server/guards/workspace-guard-inventory.spec.ts:127](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/guards/workspace-guard-inventory.spec.ts#L127) | Unproven argument context |
| 130 | `NEST-GUARD-001` | [src/server/guards/workspace-guard-inventory.spec.ts:142](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/guards/workspace-guard-inventory.spec.ts#L142) | Unproven argument context |
| 131 | `NEST-GUARD-001` | [src/server/guards/workspace-guard-inventory.spec.ts:152](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/guards/workspace-guard-inventory.spec.ts#L152) | Unproven argument context |
| 132 | `NEST-GUARD-001` | [src/server/guards/workspace-guard-inventory.spec.ts:164](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/guards/workspace-guard-inventory.spec.ts#L164) | Unproven argument context |
| 133 | `NEST-GUARD-001` | [src/server/guards/workspace-guard-inventory.spec.ts:169](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/guards/workspace-guard-inventory.spec.ts#L169) | Unproven argument context |
| 134 | `NEST-GUARD-001` | [src/server/rate-limit/auth-rate-limit-external-limiter.spec.ts:37](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/rate-limit/auth-rate-limit-external-limiter.spec.ts#L37) | Unproven argument context |
| 135 | `NEST-GUARD-001` | [src/server/rate-limit/auth-rate-limit-marker-opt-in.spec.ts:28](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/rate-limit/auth-rate-limit-marker-opt-in.spec.ts#L28) | Unproven argument context |
| 136 | `NEST-GUARD-001` | [src/server/rate-limit/auth-rate-limit-marker-refusal.spec.ts:28](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/rate-limit/auth-rate-limit-marker-refusal.spec.ts#L28) | Unproven argument context |
| 137 | `NEST-GUARD-001` | [src/server/rate-limit/auth-rate-limit-marker-unread.spec.ts:35](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/rate-limit/auth-rate-limit-marker-unread.spec.ts#L35) | Unproven argument context |
| 138 | `NEST-GUARD-001` | [src/server/rate-limit/auth-rate-limit-marker-written.spec.ts:32](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/rate-limit/auth-rate-limit-marker-written.spec.ts#L32) | Unproven argument context |
| 139 | `NEST-GUARD-001` | [src/server/rate-limit/auth-rate-limit-marker.spec.ts:90](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/rate-limit/auth-rate-limit-marker.spec.ts#L90) | Unproven argument context |
| 140 | `NEST-GUARD-001` | [src/server/rate-limit/auth-rate-limit-marker.spec.ts:218](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/rate-limit/auth-rate-limit-marker.spec.ts#L218) | Unproven argument context |
| 141 | `NEST-JWT-001` | [src/server/security-hardening.spec.ts:193](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/security-hardening.spec.ts#L193) | Unresolved payload or options |
| 142 | `NEST-JWT-001` | [src/server/security-hardening.spec.ts:199](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/security-hardening.spec.ts#L199) | Unresolved payload or options |
| 143 | `NEST-JWT-001` | [src/server/security-hardening.spec.ts:216](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/security-hardening.spec.ts#L216) | Unresolved payload or options |
| 144 | `NEST-JWT-001` | [src/server/security-hardening.spec.ts:226](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/security-hardening.spec.ts#L226) | Unresolved payload or options |
| 145 | `NEST-JWT-001` | [src/server/security-hardening.spec.ts:232](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/security-hardening.spec.ts#L232) | Unresolved payload or options |
| 146 | `NEST-JWT-001` | [src/server/security-hardening.spec.ts:245](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/security-hardening.spec.ts#L245) | Unresolved payload or options |
| 147 | `NEST-JWT-001` | [src/server/security-hardening.spec.ts:260](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/security-hardening.spec.ts#L260) | Unresolved payload or options |
| 148 | `NEST-JWT-001` | [src/server/security-hardening.spec.ts:266](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/security-hardening.spec.ts#L266) | Unresolved payload or options |
| 149 | `NEST-JWT-001` | [src/server/security-hardening.spec.ts:275](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/security-hardening.spec.ts#L275) | Unresolved payload or options |
| 150 | `NEST-JWT-001` | [src/server/security-hardening.spec.ts:301](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/security-hardening.spec.ts#L301) | Unresolved payload or options |
| 151 | `NEST-JWT-001` | [src/server/security-hardening.spec.ts:308](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/security-hardening.spec.ts#L308) | Unresolved payload or options |
| 152 | `NEST-JWT-001` | [src/server/services/token-manager.service.ts:104](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/services/token-manager.service.ts#L104) | Unresolved payload or options |
| 153 | `NEST-JWT-001` | [src/server/services/token-manager.service.ts:115](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/services/token-manager.service.ts#L115) | Unresolved payload or options |
| 154 | `NEST-JWT-001` | [src/server/services/token-manager.service.ts:1014](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/services/token-manager.service.ts#L1014) | Unresolved payload or options |
| 155 | `NEST-JWT-001` | [src/server/utils/dependency-options.spec.ts:148](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/dependency-options.spec.ts#L148) | Unresolved payload or options |
| 156 | `NEST-JWT-001` | [src/server/utils/dependency-options.spec.ts:149](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/dependency-options.spec.ts#L149) | Unresolved payload or options |
| 157 | `NEST-JWT-001` | [src/server/utils/dependency-options.spec.ts:166](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/dependency-options.spec.ts#L166) | Unresolved payload or options |
| 158 | `NEST-JWT-001` | [src/server/utils/dependency-options.spec.ts:186](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/dependency-options.spec.ts#L186) | Unresolved payload or options |
| 159 | `NEST-JWT-001` | [src/server/utils/dependency-options.spec.ts:263](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/dependency-options.spec.ts#L263) | Unresolved payload or options |
| 160 | `NEST-JWT-001` | [src/server/utils/dependency-options.spec.ts:312](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/dependency-options.spec.ts#L312) | Unresolved payload or options |
| 161 | `NEST-JWT-001` | [src/server/utils/live-builtins.sweep.spec.ts:162](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/live-builtins.sweep.spec.ts#L162) | Unresolved payload or options |
| 162 | `NEST-JWT-001` | [src/server/utils/live-builtins.sweep.spec.ts:163](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/live-builtins.sweep.spec.ts#L163) | Unresolved payload or options |
| 163 | `NEST-JWT-001` | [src/server/utils/object-prototype-guard.spec.ts:273](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/object-prototype-guard.spec.ts#L273) | Unresolved payload or options |
| 164 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.forged.spec.ts:25](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.forged.spec.ts#L25) | Unresolved payload or options |
| 165 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.forged.spec.ts:130](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.forged.spec.ts#L130) | Unresolved payload or options |
| 166 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.forged.spec.ts:151](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.forged.spec.ts#L151) | Unresolved payload or options |
| 167 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.own-flag.spec.ts:26](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.own-flag.spec.ts#L26) | Unresolved payload or options |
| 168 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.spec.ts:52](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.spec.ts#L52) | Unresolved payload or options |
| 169 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.spec.ts:63](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.spec.ts#L63) | Unresolved payload or options |
| 170 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.spec.ts:72](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.spec.ts#L72) | Unresolved payload or options |
| 171 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.spec.ts:84](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.spec.ts#L84) | Unresolved payload or options |
| 172 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.spec.ts:96](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.spec.ts#L96) | Unresolved payload or options |
| 173 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.spec.ts:97](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.spec.ts#L97) | Unresolved payload or options |
| 174 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.spec.ts:112](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.spec.ts#L112) | Unresolved payload or options |
| 175 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.spec.ts:125](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.spec.ts#L125) | Unresolved payload or options |
| 176 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.spec.ts:140](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.spec.ts#L140) | Unresolved payload or options |
| 177 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.spec.ts:158](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.spec.ts#L158) | Unresolved payload or options |
| 178 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.spec.ts:171](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.spec.ts#L171) | Unresolved payload or options |
| 179 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.spec.ts:183](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.spec.ts#L183) | Unresolved payload or options |
| 180 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.spec.ts:191](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.spec.ts#L191) | Unresolved payload or options |
| 181 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.spec.ts:207](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.spec.ts#L207) | Unresolved payload or options |
| 182 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.spec.ts:221](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.spec.ts#L221) | Unresolved payload or options |
| 183 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.spec.ts:224](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.spec.ts#L224) | Unresolved payload or options |
| 184 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.spec.ts:236](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.spec.ts#L236) | Unresolved payload or options |
| 185 | `NEST-JWT-001` | [src/server/utils/verify-with-rotation.spec.ts:237](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/utils/verify-with-rotation.spec.ts#L237) | Unresolved payload or options |
| 186 | `NEST-JWT-001` | [test/e2e/execution-context-identity.e2e-spec.ts:227](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/execution-context-identity.e2e-spec.ts#L227) | Unresolved payload or options |
| 187 | `NEST-JWT-001` | [test/e2e/host-mounted-guards.e2e-spec.ts:224](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/host-mounted-guards.e2e-spec.ts#L224) | Unresolved payload or options |
| 188 | `NEST-JWT-001` | [test/e2e/host-mounted-guards.e2e-spec.ts:537](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/host-mounted-guards.e2e-spec.ts#L537) | Unresolved payload or options |
| 189 | `NEST-JWT-001` | [test/e2e/recent-auth-session-bound.e2e-spec.ts:78](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/recent-auth-session-bound.e2e-spec.ts#L78) | Unresolved payload or options |
| 190 | `NEST-JWT-001` | [test/e2e/security.e2e-spec.ts:234](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/security.e2e-spec.ts#L234) | Unresolved payload or options |
| 191 | `NEST-JWT-001` | [test/e2e/security.e2e-spec.ts:298](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/security.e2e-spec.ts#L298) | Unresolved payload or options |
| 192 | `NEST-LOG-001` | [src/server/\_\_tests\_\_/heard.harness.ts:31](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/__tests__/heard.harness.ts#L31) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 193 | `NEST-LOG-001` | [src/server/observability/log-event.spec.ts:31](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/observability/log-event.spec.ts#L31) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 194 | `NEST-LOG-001` | [src/server/observability/log-event.spec.ts:40](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/observability/log-event.spec.ts#L40) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 195 | `NEST-LOG-001` | [src/server/observability/log-event.spec.ts:57](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/observability/log-event.spec.ts#L57) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 196 | `NEST-LOG-001` | [src/server/observability/log-event.spec.ts:73](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/observability/log-event.spec.ts#L73) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 197 | `NEST-LOG-001` | [src/server/observability/log-event.spec.ts:92](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/observability/log-event.spec.ts#L92) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 198 | `NEST-LOG-001` | [src/server/services/\_\_tests\_\_/forged-then.harness.ts:24](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/services/__tests__/forged-then.harness.ts#L24) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 199 | `NEST-PIPE-001` | [src/server/controllers/account-deletion.controller.ts:52](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/controllers/account-deletion.controller.ts#L52) | Unproven argument context |
| 200 | `NEST-PIPE-001` | [src/server/controllers/auth.controller.ts:82](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/controllers/auth.controller.ts#L82) | Unproven argument context |
| 201 | `NEST-PIPE-001` | [src/server/controllers/email-change-pending.controller.ts:50](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/controllers/email-change-pending.controller.ts#L50) | Unproven argument context |
| 202 | `NEST-PIPE-001` | [src/server/controllers/email-change.controller.ts:67](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/controllers/email-change.controller.ts#L67) | Unproven argument context |
| 203 | `NEST-PIPE-001` | [src/server/controllers/invitation.controller.ts:70](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/controllers/invitation.controller.ts#L70) | Unproven argument context |
| 204 | `NEST-PIPE-001` | [src/server/controllers/mfa.controller.ts:133](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/controllers/mfa.controller.ts#L133) | Unproven argument context |
| 205 | `NEST-PIPE-001` | [src/server/controllers/password-reset.controller.ts:72](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/controllers/password-reset.controller.ts#L72) | Unproven argument context |
| 206 | `NEST-PIPE-001` | [src/server/controllers/platform-auth.controller.ts:101](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/controllers/platform-auth.controller.ts#L101) | Unproven argument context |
| 207 | `NEST-PIPE-001` | [src/server/controllers/platform-mfa.controller.ts:71](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/controllers/platform-mfa.controller.ts#L71) | Unproven argument context |
| 208 | `NEST-PIPE-001` | [src/server/controllers/profile.controller.ts:54](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/controllers/profile.controller.ts#L54) | Unproven argument context |
| 209 | `NEST-PIPE-001` | [src/server/controllers/session.controller.ts:86](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/controllers/session.controller.ts#L86) | Unproven argument context |
| 210 | `NEST-PIPE-001` | [src/server/controllers/workspace-audit.controller.ts:63](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/controllers/workspace-audit.controller.ts#L63) | Unproven argument context |
| 211 | `NEST-PIPE-001` | [src/server/controllers/workspace-invitation.controller.ts:83](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/controllers/workspace-invitation.controller.ts#L83) | Unproven argument context |
| 212 | `NEST-PIPE-001` | [src/server/controllers/workspace.controller.ts:110](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/controllers/workspace.controller.ts#L110) | Unproven argument context |
| 213 | `NEST-PIPE-001` | [src/server/oauth/oauth.controller.ts:183](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/oauth/oauth.controller.ts#L183) | Unproven argument context |
| 214 | `NEST-REFLECTOR-001` | [src/server/guards/api-key.guard.ts:188](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/guards/api-key.guard.ts#L188) | Unresolved argument of @nestjs/core#Reflector |
| 215 | `NEST-REFLECTOR-001` | [src/server/guards/jwt-auth.guard.ts:63](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/guards/jwt-auth.guard.ts#L63) | Unresolved argument of @nestjs/core#Reflector |
| 216 | `NEST-REFLECTOR-001` | [src/server/guards/jwt-platform.guard.ts:63](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/guards/jwt-platform.guard.ts#L63) | Unresolved argument of @nestjs/core#Reflector |
| 217 | `NEST-REFLECTOR-001` | [src/server/guards/mfa-required.guard.ts:61](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/guards/mfa-required.guard.ts#L61) | Unresolved argument of @nestjs/core#Reflector |
| 218 | `NEST-REFLECTOR-001` | [src/server/guards/platform-roles.guard.ts:55](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/guards/platform-roles.guard.ts#L55) | Unresolved argument of @nestjs/core#Reflector |
| 219 | `NEST-REFLECTOR-001` | [src/server/guards/roles.guard.ts:49](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/guards/roles.guard.ts#L49) | Unresolved argument of @nestjs/core#Reflector |
| 220 | `NEST-REFLECTOR-001` | [src/server/guards/ws-jwt.guard.ts:165](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/guards/ws-jwt.guard.ts#L165) | Unresolved argument of @nestjs/core#Reflector |
| 221 | `NEST-REFLECTOR-002` | [src/server/guards/auth-rate-limit.guard.ts:71](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/guards/auth-rate-limit.guard.ts#L71) | Unresolved argument of @nestjs/core#Reflector |
| 222 | `NEST-REFLECTOR-002` | [src/server/guards/request-encoding.guard.ts:61](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/guards/request-encoding.guard.ts#L61) | Unresolved argument of @nestjs/core#Reflector |
| 223 | `NEST-REFLECTOR-002` | [src/server/observability/observe-auth.ts:162](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/observability/observe-auth.ts#L162) | Unresolved argument of @nestjs/core#Reflector |
| 224 | `NEST-REFLECTOR-002` | [src/server/rate-limit/auth-rate-limit-marker.service.ts:115](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/rate-limit/auth-rate-limit-marker.service.ts#L115) | Unresolved argument of @nestjs/core#Reflector |
| 225 | `NEST-REFLECTOR-002` | [src/server/rate-limit/auth-rate-limit-marker.ts:28](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/rate-limit/auth-rate-limit-marker.ts#L28) | Unresolved argument of @nestjs/core#Reflector |
| 226 | `NEST-REFLECTOR-002` | [src/server/rate-limit/auth-rate-limit-marker.ts:34](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/rate-limit/auth-rate-limit-marker.ts#L34) | Unresolved argument of @nestjs/core#Reflector |
| 227 | `NEST-REFLECTOR-002` | [src/server/services/api-key-scope-audit.service.ts:66](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/server/services/api-key-scope-audit.service.ts#L66) | Unresolved argument of @nestjs/core#Reflector |
| 228 | `REACT-005` | [src/react/useWorkspaces.ts:37](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/react/useWorkspaces.ts#L37) | Unresolved argument of react#useContext |
| 229 | `REACT-005` | [src/react/useWorkspaces.ts:42](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/src/react/useWorkspaces.ts#L42) | Unresolved argument of react#useContext |
| 230 | `SUPERTEST-001` | [test/e2e/null-optional-fields.e2e-spec.ts:587](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/null-optional-fields.e2e-spec.ts#L587) | Unresolved argument of supertest#default |
| 231 | `SUPERTEST-001` | [test/e2e/workspace-audit-census.e2e-spec.ts:193](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/workspace-audit-census.e2e-spec.ts#L193) | Unresolved argument of supertest#default |
| 232 | `SUPERTEST-001` | [test/e2e/workspace-http-identity.e2e-spec.ts:107](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/workspace-http-identity.e2e-spec.ts#L107) | Unresolved argument of supertest#default |
| 233 | `SUPERTEST-001` | [test/e2e/workspace-http-members.e2e-spec.ts:110](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/workspace-http-members.e2e-spec.ts#L110) | Unresolved argument of supertest#default |
| 234 | `SUPERTEST-001` | [test/e2e/workspace-http-races.e2e-spec.ts:106](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/workspace-http-races.e2e-spec.ts#L106) | Unresolved argument of supertest#default |
| 235 | `SUPERTEST-007` | [test/e2e/openapi-error-responses.e2e-spec.ts:123](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/openapi-error-responses.e2e-spec.ts#L123) | A condition decides whether supertest#default runs |
| 236 | `SUPERTEST-007` | [test/e2e/openapi-error-responses.e2e-spec.ts:125](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/openapi-error-responses.e2e-spec.ts#L125) | A condition decides whether supertest#default runs |
| 237 | `SUPERTEST-007` | [test/e2e/openapi-error-responses.e2e-spec.ts:127](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/openapi-error-responses.e2e-spec.ts#L127) | A condition decides whether supertest#default runs |
| 238 | `SUPERTEST-007` | [test/e2e/openapi-error-responses.e2e-spec.ts:128](https://github.com/bymaxone/nest-auth/blob/ba36dc625dcf98428a70302d7814495d313c487c/test/e2e/openapi-error-responses.e2e-spec.ts#L128) | A condition decides whether supertest#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 3,812 | 9 | 0 |
| `next` | 16.5.1 | 0 | 0 | 0 | 3,316 |
| `@testing-library/react` | 16.3.3 | 0 | 317 | 0 | 19 |
| `@nestjs/testing` | 12.6.3 | 0 | 283 | 0 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 136 | 57 | 4 |
| `ioredis` | 6.1.1 | 0 | 7 | 118 | 23 |
| `react` | 19.3.1 | 0 | 83 | 2 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 2 | 51 | 4 |
| `@nestjs/websockets` | 12.6.3 | 0 | 34 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 25 | 0 | 0 |
| `express` | 5.2.1 | 0 | 5 | 0 | 5 |
| `@apollo/server` | 5.5.4 | 0 | 0 | 0 | 1 |
| `@nestjs/graphql` | 14.2.2 | 0 | 0 | 1 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 1 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 1 | 0 | 0 |
| `graphql` | 16.15.0 | 0 | 0 | 0 | 1 |
| `socket.io` | 4.8.4 | 0 | 1 | 0 | 0 |
| `@nestjs/microservices` | 12.6.3 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **4,707** | **238** | **3,373** |

<details>
<summary>Results by rule (70 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 2 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 2 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 1 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 2 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`IOREDIS-002`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L155) | 0 | 0 | 10 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 19 | 2 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 19 | 2 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 13 | 8 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 11 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 2 | 19 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 2 | 19 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 2 | 19 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 1 | 0 |
| [`NEST-CONTEXT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/execution-context-host.ts#L38-L55) | 0 | 0 | 0 | 4 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 4 | 0 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 115 | 16 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 17 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 51 | 4 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-LOG-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts#L304-L309) | 0 | 0 | 7 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-PIPE-001`](https://docs.nestjs.com/pipes) | 0 | 0 | 15 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 2 | 7 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 1 | 7 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 4 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 279 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 10 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 7 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 7 | 0 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 10 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 1,658 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 1,658 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 18 | 2 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 14 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 45 | 0 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 2 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 4 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 11 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 8 | 0 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 839 | 5 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 1,985 | 0 | 0 |
| [`SUPERTEST-006`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88) | 0 | 10 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 879 | 4 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 95 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 10 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 64 | 0 | 0 |
| [`TLR-003`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/config.js#L17-L24) | 0 | 4 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 10 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 64 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 10 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 55 | 0 | 9 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 35 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 10 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 64 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.4 (rules cover 6.x), `graphql` 16.15.0 (rules cover 17.x).
- **No matching code.** The rules for `@nestjs/microservices`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 54 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@as-integrations/express5`, `@bymax-one/nest-core`, `@commitlint/cli`, `@commitlint/config-conventional`, `@eslint/js`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/platform-ws`, `@opentelemetry/api`, `@prometheus-io/client`, `@stryker-mutator/core`, `@stryker-mutator/jest-runner`, `@stryker-mutator/typescript-checker`, `@swc/core`, `@types/express`, `@types/jest`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/redis-errors`, `@types/supertest`, `@types/ws`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@typescript/native`, `class-transformer`, `class-validator`, `esbuild`, `eslint`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-import-x`, `eslint-plugin-prettier`, `eslint-plugin-security`, `globals`, `husky`, `ioredis-mock`, `jest`, `jest-environment-jsdom`, `jest-environment-node`, `lint-staged`, `microservices-floor`, `prettier`, `reflect-metadata`, `socket.io-client`, `testcontainers`, `ts-jest`, `ts-node`, `tsup`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bymaxone/nest-auth.git
cd nest-auth
git checkout ba36dc625dcf98428a70302d7814495d313c487c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

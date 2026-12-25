# Goldii-locks/escrow-backend

The scan reported no problems. 240 of the 6,621 checks stayed open.

| | |
|---|---|
| Project | [Goldii-locks/escrow-backend](https://github.com/Goldii-locks/escrow-backend) |
| Commit | [`4e31725`](https://github.com/Goldii-locks/escrow-backend/tree/4e31725e3dc9be011664f9dcef0863e3df7bf2d6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 343 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6,621 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 6,289 | The code follows the rule |
| Open | 240 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 92 | The rule does not concern this place or the installed version |
| **Total** | **6,621** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Goldii-locks__escrow-backend.csv.gz](Goldii-locks__escrow-backend.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 240 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **240** | |

<details>
<summary>All 240 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [\_\_tests\_\_/address-logging-privacy.test.ts:152](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/address-logging-privacy.test.ts#L152) | Unresolved argument of express#default |
| 2 | `EXPRESS-005` | [\_\_tests\_\_/address-logging-privacy.test.ts:153](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/address-logging-privacy.test.ts#L153) | Unresolved argument of express#default |
| 3 | `EXPRESS-005` | [\_\_tests\_\_/address-logging-privacy.test.ts:154](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/address-logging-privacy.test.ts#L154) | Unresolved argument of express#default |
| 4 | `EXPRESS-005` | [\_\_tests\_\_/admin-audit-log.test.ts:17](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/admin-audit-log.test.ts#L17) | Unresolved argument of express#default |
| 5 | `EXPRESS-005` | [\_\_tests\_\_/admin-audit-log.test.ts:18](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/admin-audit-log.test.ts#L18) | Unresolved argument of express#default |
| 6 | `EXPRESS-005` | [\_\_tests\_\_/admin-audit-log.test.ts:19](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/admin-audit-log.test.ts#L19) | Unresolved argument of express#default |
| 7 | `EXPRESS-005` | [\_\_tests\_\_/admin-contracts.test.ts:13](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/admin-contracts.test.ts#L13) | Unresolved argument of express#default |
| 8 | `EXPRESS-005` | [\_\_tests\_\_/admin-contracts.test.ts:14](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/admin-contracts.test.ts#L14) | Unresolved argument of express#default |
| 9 | `EXPRESS-005` | [\_\_tests\_\_/admin-jobs-list.test.ts:11](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/admin-jobs-list.test.ts#L11) | Unresolved argument of express#default |
| 10 | `EXPRESS-005` | [\_\_tests\_\_/admin-jobs-list.test.ts:12](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/admin-jobs-list.test.ts#L12) | Unresolved argument of express#default |
| 11 | `EXPRESS-005` | [\_\_tests\_\_/admin-metrics-endpoint.test.ts:23](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/admin-metrics-endpoint.test.ts#L23) | Unresolved argument of express#default |
| 12 | `EXPRESS-005` | [\_\_tests\_\_/admin-overview.test.ts:28](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/admin-overview.test.ts#L28) | Unresolved argument of express#default |
| 13 | `EXPRESS-005` | [\_\_tests\_\_/admin-overview.test.ts:29](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/admin-overview.test.ts#L29) | Unresolved argument of express#default |
| 14 | `EXPRESS-005` | [\_\_tests\_\_/admin-overview.test.ts:30](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/admin-overview.test.ts#L30) | Unresolved argument of express#default |
| 15 | `EXPRESS-005` | [\_\_tests\_\_/amount-string-validation.test.ts:54](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/amount-string-validation.test.ts#L54) | Unresolved argument of express#default |
| 16 | `EXPRESS-005` | [\_\_tests\_\_/amount-string-validation.test.ts:55](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/amount-string-validation.test.ts#L55) | Unresolved argument of express#default |
| 17 | `EXPRESS-005` | [\_\_tests\_\_/amount-string-validation.test.ts:56](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/amount-string-validation.test.ts#L56) | Unresolved argument of express#default |
| 18 | `EXPRESS-005` | [\_\_tests\_\_/api-v1-keys-and-query.test.ts:34](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/api-v1-keys-and-query.test.ts#L34) | Unresolved argument of express#default |
| 19 | `EXPRESS-005` | [\_\_tests\_\_/api-v1-keys-and-query.test.ts:35](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/api-v1-keys-and-query.test.ts#L35) | Unresolved argument of express#default |
| 20 | `EXPRESS-005` | [\_\_tests\_\_/api-v1-keys-and-query.test.ts:41](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/api-v1-keys-and-query.test.ts#L41) | Unresolved argument of express#default |
| 21 | `EXPRESS-005` | [\_\_tests\_\_/api-v1-keys-and-query.test.ts:42](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/api-v1-keys-and-query.test.ts#L42) | Unresolved argument of express#default |
| 22 | `EXPRESS-005` | [\_\_tests\_\_/api-v1-keys-and-query.test.ts:43](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/api-v1-keys-and-query.test.ts#L43) | Unresolved argument of express#default |
| 23 | `EXPRESS-005` | [\_\_tests\_\_/api-v1-keys-and-query.test.ts:44](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/api-v1-keys-and-query.test.ts#L44) | Unresolved argument of express#default |
| 24 | `EXPRESS-005` | [\_\_tests\_\_/arbiter-profile.test.ts:22](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/arbiter-profile.test.ts#L22) | Unresolved argument of express#default |
| 25 | `EXPRESS-005` | [\_\_tests\_\_/arbiter-profile.test.ts:23](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/arbiter-profile.test.ts#L23) | Unresolved argument of express#default |
| 26 | `EXPRESS-005` | [\_\_tests\_\_/arbiters-directory.test.ts:21](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/arbiters-directory.test.ts#L21) | Unresolved argument of express#default |
| 27 | `EXPRESS-005` | [\_\_tests\_\_/arbiters-directory.test.ts:22](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/arbiters-directory.test.ts#L22) | Unresolved argument of express#default |
| 28 | `EXPRESS-005` | [\_\_tests\_\_/build-tx-address-validation.test.ts:32](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/build-tx-address-validation.test.ts#L32) | Unresolved argument of express#default |
| 29 | `EXPRESS-005` | [\_\_tests\_\_/build-tx-address-validation.test.ts:33](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/build-tx-address-validation.test.ts#L33) | Unresolved argument of express#default |
| 30 | `EXPRESS-005` | [\_\_tests\_\_/build-tx-rate-limit.test.ts:23](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/build-tx-rate-limit.test.ts#L23) | Unresolved argument of express#default |
| 31 | `EXPRESS-005` | [\_\_tests\_\_/build-tx-rate-limit.test.ts:24](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/build-tx-rate-limit.test.ts#L24) | Unresolved argument of express#default |
| 32 | `EXPRESS-005` | [\_\_tests\_\_/build-tx-response-metadata.test.ts:33](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/build-tx-response-metadata.test.ts#L33) | Unresolved argument of express#default |
| 33 | `EXPRESS-005` | [\_\_tests\_\_/build-tx-response-metadata.test.ts:34](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/build-tx-response-metadata.test.ts#L34) | Unresolved argument of express#default |
| 34 | `EXPRESS-005` | [\_\_tests\_\_/build-tx.test.ts:43](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/build-tx.test.ts#L43) | Unresolved argument of express#default |
| 35 | `EXPRESS-005` | [\_\_tests\_\_/build-tx.test.ts:45](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/build-tx.test.ts#L45) | Unresolved argument of express#default |
| 36 | `EXPRESS-005` | [\_\_tests\_\_/build-tx.test.ts:46](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/build-tx.test.ts#L46) | Unresolved argument of express#default |
| 37 | `EXPRESS-005` | [\_\_tests\_\_/by-wallet-cursor-search.test.ts:25](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/by-wallet-cursor-search.test.ts#L25) | Unresolved argument of express#default |
| 38 | `EXPRESS-005` | [\_\_tests\_\_/by-wallet-cursor-search.test.ts:26](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/by-wallet-cursor-search.test.ts#L26) | Unresolved argument of express#default |
| 39 | `EXPRESS-005` | [\_\_tests\_\_/by-wallet-filters.test.ts:29](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/by-wallet-filters.test.ts#L29) | Unresolved argument of express#default |
| 40 | `EXPRESS-005` | [\_\_tests\_\_/by-wallet-filters.test.ts:30](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/by-wallet-filters.test.ts#L30) | Unresolved argument of express#default |
| 41 | `EXPRESS-005` | [\_\_tests\_\_/by-wallet-hardening.test.ts:37](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/by-wallet-hardening.test.ts#L37) | Unresolved argument of express#default |
| 42 | `EXPRESS-005` | [\_\_tests\_\_/by-wallet-hardening.test.ts:38](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/by-wallet-hardening.test.ts#L38) | Unresolved argument of express#default |
| 43 | `EXPRESS-005` | [\_\_tests\_\_/by-wallet-hardening.test.ts:39](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/by-wallet-hardening.test.ts#L39) | Unresolved argument of express#default |
| 44 | `EXPRESS-005` | [\_\_tests\_\_/by-wallet-hardening.test.ts:40](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/by-wallet-hardening.test.ts#L40) | Unresolved argument of express#default |
| 45 | `EXPRESS-005` | [\_\_tests\_\_/by-wallet-security.test.ts:25](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/by-wallet-security.test.ts#L25) | Unresolved argument of express#default |
| 46 | `EXPRESS-005` | [\_\_tests\_\_/by-wallet-security.test.ts:27](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/by-wallet-security.test.ts#L27) | Unresolved argument of express#default |
| 47 | `EXPRESS-005` | [\_\_tests\_\_/by-wallet-security.test.ts:28](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/by-wallet-security.test.ts#L28) | Unresolved argument of express#default |
| 48 | `EXPRESS-005` | [\_\_tests\_\_/by-wallet-security.test.ts:29](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/by-wallet-security.test.ts#L29) | Unresolved argument of express#default |
| 49 | `EXPRESS-005` | [\_\_tests\_\_/cache-maxkeys.test.ts:216](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/cache-maxkeys.test.ts#L216) | Unresolved argument of express#default |
| 50 | `EXPRESS-005` | [\_\_tests\_\_/cache-maxkeys.test.ts:217](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/cache-maxkeys.test.ts#L217) | Unresolved argument of express#default |
| 51 | `EXPRESS-005` | [\_\_tests\_\_/claim-auto-release.test.ts:34](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/claim-auto-release.test.ts#L34) | Unresolved argument of express#default |
| 52 | `EXPRESS-005` | [\_\_tests\_\_/claim-auto-release.test.ts:35](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/claim-auto-release.test.ts#L35) | Unresolved argument of express#default |
| 53 | `EXPRESS-005` | [\_\_tests\_\_/claim-auto-release.test.ts:1061](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/claim-auto-release.test.ts#L1061) | Unresolved argument of express#default |
| 54 | `EXPRESS-005` | [\_\_tests\_\_/claim-auto-release.test.ts:1062](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/claim-auto-release.test.ts#L1062) | Unresolved argument of express#default |
| 55 | `EXPRESS-005` | [\_\_tests\_\_/client-errors.test.ts:22](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/client-errors.test.ts#L22) | Unresolved argument of express#default |
| 56 | `EXPRESS-005` | [\_\_tests\_\_/client-errors.test.ts:23](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/client-errors.test.ts#L23) | Unresolved argument of express#default |
| 57 | `EXPRESS-005` | [\_\_tests\_\_/contract-id-rate-limit.test.ts:18](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/contract-id-rate-limit.test.ts#L18) | Unresolved argument of express#default |
| 58 | `EXPRESS-005` | [\_\_tests\_\_/contract-id-rate-limit.test.ts:19](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/contract-id-rate-limit.test.ts#L19) | Unresolved argument of express#default |
| 59 | `EXPRESS-005` | [\_\_tests\_\_/contract-id-response.test.ts:31](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/contract-id-response.test.ts#L31) | Unresolved argument of express#default |
| 60 | `EXPRESS-005` | [\_\_tests\_\_/contract-id-response.test.ts:32](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/contract-id-response.test.ts#L32) | Unresolved argument of express#default |
| 61 | `EXPRESS-005` | [\_\_tests\_\_/contract-id-response.test.ts:33](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/contract-id-response.test.ts#L33) | Unresolved argument of express#default |
| 62 | `EXPRESS-005` | [\_\_tests\_\_/contract-id-zod-validation.test.ts:26](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/contract-id-zod-validation.test.ts#L26) | Unresolved argument of express#default |
| 63 | `EXPRESS-005` | [\_\_tests\_\_/contract-id-zod-validation.test.ts:27](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/contract-id-zod-validation.test.ts#L27) | Unresolved argument of express#default |
| 64 | `EXPRESS-005` | [\_\_tests\_\_/create-job-draft-rate-limit.test.ts:40](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/create-job-draft-rate-limit.test.ts#L40) | Unresolved argument of express#default |
| 65 | `EXPRESS-005` | [\_\_tests\_\_/create-job-draft-rate-limit.test.ts:41](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/create-job-draft-rate-limit.test.ts#L41) | Unresolved argument of express#default |
| 66 | `EXPRESS-005` | [\_\_tests\_\_/create-job-draft-validation.test.ts:33](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/create-job-draft-validation.test.ts#L33) | Unresolved argument of express#default |
| 67 | `EXPRESS-005` | [\_\_tests\_\_/create-job-draft.test.ts:33](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/create-job-draft.test.ts#L33) | Unresolved argument of express#default |
| 68 | `EXPRESS-005` | [\_\_tests\_\_/create-job-draft.test.ts:35](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/create-job-draft.test.ts#L35) | Unresolved argument of express#default |
| 69 | `EXPRESS-005` | [\_\_tests\_\_/create-job-draft.test.ts:36](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/create-job-draft.test.ts#L36) | Unresolved argument of express#default |
| 70 | `EXPRESS-005` | [\_\_tests\_\_/csp-report.test.ts:22](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/csp-report.test.ts#L22) | Unresolved argument of express#default |
| 71 | `EXPRESS-005` | [\_\_tests\_\_/deliverable.test.ts:29](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/deliverable.test.ts#L29) | Unresolved argument of express#default |
| 72 | `EXPRESS-005` | [\_\_tests\_\_/deliverable.test.ts:30](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/deliverable.test.ts#L30) | Unresolved argument of express#default |
| 73 | `EXPRESS-005` | [\_\_tests\_\_/deliverable.test.ts:31](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/deliverable.test.ts#L31) | Unresolved argument of express#default |
| 74 | `EXPRESS-005` | [\_\_tests\_\_/disputes.test.ts:36](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/disputes.test.ts#L36) | Unresolved argument of express#default |
| 75 | `EXPRESS-005` | [\_\_tests\_\_/disputes.test.ts:37](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/disputes.test.ts#L37) | Unresolved argument of express#default |
| 76 | `EXPRESS-005` | [\_\_tests\_\_/error-handler.test.ts:13](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/error-handler.test.ts#L13) | Unresolved argument of express#default |
| 77 | `EXPRESS-005` | [\_\_tests\_\_/error-handler.test.ts:17](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/error-handler.test.ts#L17) | Unresolved argument of express#default |
| 78 | `EXPRESS-005` | [\_\_tests\_\_/error-handler.test.ts:18](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/error-handler.test.ts#L18) | Unresolved argument of express#default |
| 79 | `EXPRESS-005` | [\_\_tests\_\_/error-reporting-credential-headers.test.ts:54](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/error-reporting-credential-headers.test.ts#L54) | Unresolved argument of express#default |
| 80 | `EXPRESS-005` | [\_\_tests\_\_/evidence.test.ts:7](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/evidence.test.ts#L7) | Unresolved argument of express#default |
| 81 | `EXPRESS-005` | [\_\_tests\_\_/evidence.test.ts:8](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/evidence.test.ts#L8) | Unresolved argument of express#default |
| 82 | `EXPRESS-005` | [\_\_tests\_\_/fee-preview.test.ts:37](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/fee-preview.test.ts#L37) | Unresolved argument of express#default |
| 83 | `EXPRESS-005` | [\_\_tests\_\_/fee-preview.test.ts:38](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/fee-preview.test.ts#L38) | Unresolved argument of express#default |
| 84 | `EXPRESS-005` | [\_\_tests\_\_/fee-preview.test.ts:39](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/fee-preview.test.ts#L39) | Unresolved argument of express#default |
| 85 | `EXPRESS-005` | [\_\_tests\_\_/get-job-auth.test.ts:23](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/get-job-auth.test.ts#L23) | Unresolved argument of express#default |
| 86 | `EXPRESS-005` | [\_\_tests\_\_/get-job-auth.test.ts:24](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/get-job-auth.test.ts#L24) | Unresolved argument of express#default |
| 87 | `EXPRESS-005` | [\_\_tests\_\_/get-job-extension-seconds.test.ts:30](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/get-job-extension-seconds.test.ts#L30) | Unresolved argument of express#default |
| 88 | `EXPRESS-005` | [\_\_tests\_\_/get-job-extension-seconds.test.ts:31](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/get-job-extension-seconds.test.ts#L31) | Unresolved argument of express#default |
| 89 | `EXPRESS-005` | [\_\_tests\_\_/get-job-funding-mode.test.ts:20](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/get-job-funding-mode.test.ts#L20) | Unresolved argument of express#default |
| 90 | `EXPRESS-005` | [\_\_tests\_\_/get-job-funding-mode.test.ts:21](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/get-job-funding-mode.test.ts#L21) | Unresolved argument of express#default |
| 91 | `EXPRESS-005` | [\_\_tests\_\_/get-job-refund-fields.test.ts:20](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/get-job-refund-fields.test.ts#L20) | Unresolved argument of express#default |
| 92 | `EXPRESS-005` | [\_\_tests\_\_/get-job-refund-fields.test.ts:21](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/get-job-refund-fields.test.ts#L21) | Unresolved argument of express#default |
| 93 | `EXPRESS-005` | [\_\_tests\_\_/global-cors.test.ts:14](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/global-cors.test.ts#L14) | Unresolved argument of express#default |
| 94 | `EXPRESS-005` | [\_\_tests\_\_/global-cors.test.ts:15](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/global-cors.test.ts#L15) | Unresolved argument of express#default |
| 95 | `EXPRESS-005` | [\_\_tests\_\_/global-cors.test.ts:16](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/global-cors.test.ts#L16) | Unresolved argument of express#default |
| 96 | `EXPRESS-005` | [\_\_tests\_\_/history-csv-export.test.ts:15](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/history-csv-export.test.ts#L15) | Unresolved argument of express#default |
| 97 | `EXPRESS-005` | [\_\_tests\_\_/history-csv-export.test.ts:16](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/history-csv-export.test.ts#L16) | Unresolved argument of express#default |
| 98 | `EXPRESS-005` | [\_\_tests\_\_/history-csv-export.test.ts:100](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/history-csv-export.test.ts#L100) | Unresolved argument of express#default |
| 99 | `EXPRESS-005` | [\_\_tests\_\_/history-csv-export.test.ts:115](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/history-csv-export.test.ts#L115) | Unresolved argument of express#default |
| 100 | `EXPRESS-005` | [\_\_tests\_\_/inclusion-fee.test.ts:42](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/inclusion-fee.test.ts#L42) | Unresolved argument of express#default |
| 101 | `EXPRESS-005` | [\_\_tests\_\_/inclusion-fee.test.ts:43](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/inclusion-fee.test.ts#L43) | Unresolved argument of express#default |
| 102 | `EXPRESS-005` | [\_\_tests\_\_/job-state-cache.test.ts:43](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/job-state-cache.test.ts#L43) | Unresolved argument of express#default |
| 103 | `EXPRESS-005` | [\_\_tests\_\_/job-state-cache.test.ts:44](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/job-state-cache.test.ts#L44) | Unresolved argument of express#default |
| 104 | `EXPRESS-005` | [\_\_tests\_\_/jobs-error-branches.test.ts:48](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/jobs-error-branches.test.ts#L48) | Unresolved argument of express#default |
| 105 | `EXPRESS-005` | [\_\_tests\_\_/jobs-error-branches.test.ts:49](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/jobs-error-branches.test.ts#L49) | Unresolved argument of express#default |
| 106 | `EXPRESS-005` | [\_\_tests\_\_/jobs-error-branches.test.ts:50](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/jobs-error-branches.test.ts#L50) | Unresolved argument of express#default |
| 107 | `EXPRESS-005` | [\_\_tests\_\_/jobs-route-order.test.ts:9](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/jobs-route-order.test.ts#L9) | Unresolved argument of express#default |
| 108 | `EXPRESS-005` | [\_\_tests\_\_/jobs-route-order.test.ts:10](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/jobs-route-order.test.ts#L10) | Unresolved argument of express#default |
| 109 | `EXPRESS-005` | [\_\_tests\_\_/jobs-route-order.test.ts:11](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/jobs-route-order.test.ts#L11) | Unresolved argument of express#default |
| 110 | `EXPRESS-005` | [\_\_tests\_\_/jobs.test.ts:26](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/jobs.test.ts#L26) | Unresolved argument of express#default |
| 111 | `EXPRESS-005` | [\_\_tests\_\_/jobs.test.ts:27](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/jobs.test.ts#L27) | Unresolved argument of express#default |
| 112 | `EXPRESS-005` | [\_\_tests\_\_/jobs.test.ts:28](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/jobs.test.ts#L28) | Unresolved argument of express#default |
| 113 | `EXPRESS-005` | [\_\_tests\_\_/jobs.test.ts:30](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/jobs.test.ts#L30) | Unresolved argument of express#default |
| 114 | `EXPRESS-005` | [\_\_tests\_\_/known-contract-gate.test.ts:42](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/known-contract-gate.test.ts#L42) | Unresolved argument of express#default |
| 115 | `EXPRESS-005` | [\_\_tests\_\_/known-contract-gate.test.ts:43](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/known-contract-gate.test.ts#L43) | Unresolved argument of express#default |
| 116 | `EXPRESS-005` | [\_\_tests\_\_/metrics.test.ts:30](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/metrics.test.ts#L30) | Unresolved argument of express#default |
| 117 | `EXPRESS-005` | [\_\_tests\_\_/partial-release.test.ts:27](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/partial-release.test.ts#L27) | Unresolved argument of express#default |
| 118 | `EXPRESS-005` | [\_\_tests\_\_/partial-release.test.ts:29](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/partial-release.test.ts#L29) | Unresolved argument of express#default |
| 119 | `EXPRESS-005` | [\_\_tests\_\_/partial-release.test.ts:30](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/partial-release.test.ts#L30) | Unresolved argument of express#default |
| 120 | `EXPRESS-005` | [\_\_tests\_\_/partial-release.test.ts:31](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/partial-release.test.ts#L31) | Unresolved argument of express#default |
| 121 | `EXPRESS-005` | [\_\_tests\_\_/platform-stats.test.ts:26](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/platform-stats.test.ts#L26) | Unresolved argument of express#default |
| 122 | `EXPRESS-005` | [\_\_tests\_\_/read-only-query-methods.test.ts:30](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/read-only-query-methods.test.ts#L30) | Unresolved argument of express#default |
| 123 | `EXPRESS-005` | [\_\_tests\_\_/read-only-query-methods.test.ts:31](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/read-only-query-methods.test.ts#L31) | Unresolved argument of express#default |
| 124 | `EXPRESS-005` | [\_\_tests\_\_/request-id.test.ts:23](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/request-id.test.ts#L23) | Unresolved argument of express#default |
| 125 | `EXPRESS-005` | [\_\_tests\_\_/request-id.test.ts:24](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/request-id.test.ts#L24) | Unresolved argument of express#default |
| 126 | `EXPRESS-005` | [\_\_tests\_\_/request-id.test.ts:25](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/request-id.test.ts#L25) | Unresolved argument of express#default |
| 127 | `EXPRESS-005` | [\_\_tests\_\_/request-id.test.ts:26](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/request-id.test.ts#L26) | Unresolved argument of express#default |
| 128 | `EXPRESS-005` | [\_\_tests\_\_/request-id.test.ts:72](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/request-id.test.ts#L72) | Unresolved argument of express#default |
| 129 | `EXPRESS-005` | [\_\_tests\_\_/request-id.test.ts:73](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/request-id.test.ts#L73) | Unresolved argument of express#default |
| 130 | `EXPRESS-005` | [\_\_tests\_\_/route-error-propagation.test.ts:42](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/route-error-propagation.test.ts#L42) | Unresolved argument of express#default |
| 131 | `EXPRESS-005` | [\_\_tests\_\_/route-error-propagation.test.ts:43](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/route-error-propagation.test.ts#L43) | Unresolved argument of express#default |
| 132 | `EXPRESS-005` | [\_\_tests\_\_/route-error-propagation.test.ts:44](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/route-error-propagation.test.ts#L44) | Unresolved argument of express#default |
| 133 | `EXPRESS-005` | [\_\_tests\_\_/route-error-propagation.test.ts:45](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/route-error-propagation.test.ts#L45) | Unresolved argument of express#default |
| 134 | `EXPRESS-005` | [\_\_tests\_\_/route-error-propagation.test.ts:46](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/route-error-propagation.test.ts#L46) | Unresolved argument of express#default |
| 135 | `EXPRESS-005` | [\_\_tests\_\_/route-trace-logging.test.ts:62](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/route-trace-logging.test.ts#L62) | Unresolved argument of express#default |
| 136 | `EXPRESS-005` | [\_\_tests\_\_/route-trace-logging.test.ts:63](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/route-trace-logging.test.ts#L63) | Unresolved argument of express#default |
| 137 | `EXPRESS-005` | [\_\_tests\_\_/route-trace-logging.test.ts:64](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/route-trace-logging.test.ts#L64) | Unresolved argument of express#default |
| 138 | `EXPRESS-005` | [\_\_tests\_\_/rpc-timeout-504.test.ts:28](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/rpc-timeout-504.test.ts#L28) | Unresolved argument of express#default |
| 139 | `EXPRESS-005` | [\_\_tests\_\_/rpc-timeout-504.test.ts:29](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/rpc-timeout-504.test.ts#L29) | Unresolved argument of express#default |
| 140 | `EXPRESS-005` | [\_\_tests\_\_/submit-rate-limit.test.ts:48](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/submit-rate-limit.test.ts#L48) | Unresolved argument of express#default |
| 141 | `EXPRESS-005` | [\_\_tests\_\_/submit-rate-limit.test.ts:49](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/submit-rate-limit.test.ts#L49) | Unresolved argument of express#default |
| 142 | `EXPRESS-005` | [\_\_tests\_\_/submit-rejection.test.ts:35](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/submit-rejection.test.ts#L35) | Unresolved argument of express#default |
| 143 | `EXPRESS-005` | [\_\_tests\_\_/submit-rejection.test.ts:36](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/submit-rejection.test.ts#L36) | Unresolved argument of express#default |
| 144 | `EXPRESS-005` | [\_\_tests\_\_/submit-validation.test.ts:47](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/submit-validation.test.ts#L47) | Unresolved argument of express#default |
| 145 | `EXPRESS-005` | [\_\_tests\_\_/submit-validation.test.ts:48](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/submit-validation.test.ts#L48) | Unresolved argument of express#default |
| 146 | `EXPRESS-005` | [\_\_tests\_\_/submit.test.ts:74](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/submit.test.ts#L74) | Unresolved argument of express#default |
| 147 | `EXPRESS-005` | [\_\_tests\_\_/submit.test.ts:75](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/submit.test.ts#L75) | Unresolved argument of express#default |
| 148 | `EXPRESS-005` | [\_\_tests\_\_/templates.test.ts:7](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/templates.test.ts#L7) | Unresolved argument of express#default |
| 149 | `EXPRESS-005` | [\_\_tests\_\_/templates.test.ts:8](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/templates.test.ts#L8) | Unresolved argument of express#default |
| 150 | `EXPRESS-005` | [\_\_tests\_\_/time-remaining-validation.test.ts:26](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/time-remaining-validation.test.ts#L26) | Unresolved argument of express#default |
| 151 | `EXPRESS-005` | [\_\_tests\_\_/time-remaining-validation.test.ts:27](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/time-remaining-validation.test.ts#L27) | Unresolved argument of express#default |
| 152 | `EXPRESS-005` | [\_\_tests\_\_/time-remaining-validation.test.ts:28](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/time-remaining-validation.test.ts#L28) | Unresolved argument of express#default |
| 153 | `EXPRESS-005` | [\_\_tests\_\_/token-metadata-endpoint.test.ts:29](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/token-metadata-endpoint.test.ts#L29) | Unresolved argument of express#default |
| 154 | `EXPRESS-005` | [\_\_tests\_\_/token-metadata-error-kinds.test.ts:33](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/token-metadata-error-kinds.test.ts#L33) | Unresolved argument of express#default |
| 155 | `EXPRESS-005` | [\_\_tests\_\_/token-metadata-rpc-timeout.test.ts:66](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/token-metadata-rpc-timeout.test.ts#L66) | Unresolved argument of express#default |
| 156 | `EXPRESS-005` | [\_\_tests\_\_/trust-proxy.test.ts:10](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/trust-proxy.test.ts#L10) | Unresolved argument of express#default |
| 157 | `EXPRESS-005` | [\_\_tests\_\_/tx-status.test.ts:26](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/tx-status.test.ts#L26) | Unresolved argument of express#default |
| 158 | `EXPRESS-005` | [\_\_tests\_\_/unsigned-xdr-cache-expiry.test.ts:54](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/unsigned-xdr-cache-expiry.test.ts#L54) | Unresolved argument of express#default |
| 159 | `EXPRESS-005` | [\_\_tests\_\_/unsigned-xdr-cache-expiry.test.ts:55](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/unsigned-xdr-cache-expiry.test.ts#L55) | Unresolved argument of express#default |
| 160 | `EXPRESS-005` | [\_\_tests\_\_/unsigned-xdr-cache-expiry.test.ts:56](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/unsigned-xdr-cache-expiry.test.ts#L56) | Unresolved argument of express#default |
| 161 | `EXPRESS-005` | [\_\_tests\_\_/validation-log-redaction.test.ts:44](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/validation-log-redaction.test.ts#L44) | Unresolved argument of express#default |
| 162 | `EXPRESS-005` | [\_\_tests\_\_/validation-log-redaction.test.ts:45](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/validation-log-redaction.test.ts#L45) | Unresolved argument of express#default |
| 163 | `EXPRESS-005` | [\_\_tests\_\_/wallet-activity.test.ts:47](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/wallet-activity.test.ts#L47) | Unresolved argument of express#default |
| 164 | `EXPRESS-005` | [\_\_tests\_\_/wallet-activity.test.ts:48](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/wallet-activity.test.ts#L48) | Unresolved argument of express#default |
| 165 | `EXPRESS-005` | [\_\_tests\_\_/wallet-activity.test.ts:49](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/wallet-activity.test.ts#L49) | Unresolved argument of express#default |
| 166 | `EXPRESS-005` | [\_\_tests\_\_/wallet-activity.test.ts:50](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/wallet-activity.test.ts#L50) | Unresolved argument of express#default |
| 167 | `EXPRESS-005` | [\_\_tests\_\_/wallet-activity.test.ts:51](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/wallet-activity.test.ts#L51) | Unresolved argument of express#default |
| 168 | `EXPRESS-005` | [\_\_tests\_\_/wallet-query-logging.test.ts:30](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/wallet-query-logging.test.ts#L30) | Unresolved argument of express#default |
| 169 | `EXPRESS-005` | [\_\_tests\_\_/wallet-query-logging.test.ts:31](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/wallet-query-logging.test.ts#L31) | Unresolved argument of express#default |
| 170 | `EXPRESS-005` | [\_\_tests\_\_/webhook-route-rate-limit.test.ts:47](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/webhook-route-rate-limit.test.ts#L47) | Unresolved argument of express#default |
| 171 | `EXPRESS-005` | [\_\_tests\_\_/webhook-route-rate-limit.test.ts:48](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/webhook-route-rate-limit.test.ts#L48) | Unresolved argument of express#default |
| 172 | `EXPRESS-005` | [\_\_tests\_\_/webhook-route-rate-limit.test.ts:52](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/webhook-route-rate-limit.test.ts#L52) | Unresolved argument of express#default |
| 173 | `EXPRESS-005` | [\_\_tests\_\_/webhook\_dispatcher\_supertest.test.ts:42](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/webhook_dispatcher_supertest.test.ts#L42) | Unresolved argument of express#default |
| 174 | `EXPRESS-005` | [\_\_tests\_\_/webhook\_dispatcher\_supertest.test.ts:46](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/webhook_dispatcher_supertest.test.ts#L46) | Unresolved argument of express#default |
| 175 | `EXPRESS-005` | [\_\_tests\_\_/webhook\_dispatcher\_supertest.test.ts:50](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/webhook_dispatcher_supertest.test.ts#L50) | Unresolved argument of express#default |
| 176 | `EXPRESS-005` | [\_\_tests\_\_/whitelist-error-handling.test.ts:44](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/whitelist-error-handling.test.ts#L44) | Unresolved argument of express#default |
| 177 | `EXPRESS-005` | [\_\_tests\_\_/whitelist-error-handling.test.ts:45](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/whitelist-error-handling.test.ts#L45) | Unresolved argument of express#default |
| 178 | `EXPRESS-005` | [\_\_tests\_\_/whitelist-error-handling.test.ts:46](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/whitelist-error-handling.test.ts#L46) | Unresolved argument of express#default |
| 179 | `EXPRESS-005` | [\_\_tests\_\_/whitelist-update-validation.test.ts:49](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/whitelist-update-validation.test.ts#L49) | Unresolved argument of express#default |
| 180 | `EXPRESS-005` | [\_\_tests\_\_/whitelist-update-validation.test.ts:50](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/whitelist-update-validation.test.ts#L50) | Unresolved argument of express#default |
| 181 | `EXPRESS-005` | [\_\_tests\_\_/whitelist-update-validation.test.ts:51](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/whitelist-update-validation.test.ts#L51) | Unresolved argument of express#default |
| 182 | `EXPRESS-005` | [\_\_tests\_\_/whitelist-update.test.ts:49](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/whitelist-update.test.ts#L49) | Unresolved argument of express#default |
| 183 | `EXPRESS-005` | [\_\_tests\_\_/whitelist-update.test.ts:50](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/whitelist-update.test.ts#L50) | Unresolved argument of express#default |
| 184 | `EXPRESS-005` | [\_\_tests\_\_/whitelist-update.test.ts:51](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/whitelist-update.test.ts#L51) | Unresolved argument of express#default |
| 185 | `EXPRESS-005` | [\_\_tests\_\_/whitelist-validation.test.ts:9](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/whitelist-validation.test.ts#L9) | Unresolved argument of express#default |
| 186 | `EXPRESS-005` | [\_\_tests\_\_/whitelist-validation.test.ts:10](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/whitelist-validation.test.ts#L10) | Unresolved argument of express#default |
| 187 | `EXPRESS-005` | [\_\_tests\_\_/whitelist.test.ts:48](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/whitelist.test.ts#L48) | Unresolved argument of express#default |
| 188 | `EXPRESS-005` | [\_\_tests\_\_/whitelist.test.ts:50](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/whitelist.test.ts#L50) | Unresolved argument of express#default |
| 189 | `EXPRESS-005` | [\_\_tests\_\_/whitelist.test.ts:51](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/whitelist.test.ts#L51) | Unresolved argument of express#default |
| 190 | `EXPRESS-005` | [\_\_tests\_\_/whitelist.test.ts:52](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/whitelist.test.ts#L52) | Unresolved argument of express#default |
| 191 | `EXPRESS-005` | [src/app.ts:143](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L143) | Unresolved argument of express#default |
| 192 | `EXPRESS-005` | [src/app.ts:144](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L144) | Unresolved argument of express#default |
| 193 | `EXPRESS-005` | [src/app.ts:145](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L145) | Unresolved argument of express#default |
| 194 | `EXPRESS-005` | [src/app.ts:147](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L147) | Unresolved argument of express#default |
| 195 | `EXPRESS-005` | [src/app.ts:150](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L150) | Unresolved argument of express#default |
| 196 | `EXPRESS-005` | [src/app.ts:151](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L151) | Unresolved argument of express#default |
| 197 | `EXPRESS-005` | [src/app.ts:152](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L152) | Unresolved argument of express#default |
| 198 | `EXPRESS-005` | [src/app.ts:153](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L153) | Unresolved argument of express#default |
| 199 | `EXPRESS-005` | [src/app.ts:156](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L156) | Unresolved argument of express#default |
| 200 | `EXPRESS-005` | [src/app.ts:176](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L176) | Unresolved argument of express#default |
| 201 | `EXPRESS-005` | [src/app.ts:178](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L178) | Unresolved argument of express#default |
| 202 | `EXPRESS-005` | [src/app.ts:179](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L179) | Unresolved argument of express#default |
| 203 | `EXPRESS-005` | [src/app.ts:180](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L180) | Unresolved argument of express#default |
| 204 | `EXPRESS-005` | [src/app.ts:181](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L181) | Unresolved argument of express#default |
| 205 | `EXPRESS-005` | [src/app.ts:182](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L182) | Unresolved argument of express#default |
| 206 | `EXPRESS-005` | [src/app.ts:183](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L183) | Unresolved argument of express#default |
| 207 | `EXPRESS-005` | [src/app.ts:184](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L184) | Unresolved argument of express#default |
| 208 | `EXPRESS-005` | [src/app.ts:185](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L185) | Unresolved argument of express#default |
| 209 | `EXPRESS-005` | [src/app.ts:186](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L186) | Unresolved argument of express#default |
| 210 | `EXPRESS-005` | [src/app.ts:187](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L187) | Unresolved argument of express#default |
| 211 | `EXPRESS-005` | [src/app.ts:188](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L188) | Unresolved argument of express#default |
| 212 | `EXPRESS-005` | [src/app.ts:189](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L189) | Unresolved argument of express#default |
| 213 | `EXPRESS-005` | [src/app.ts:190](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L190) | Unresolved argument of express#default |
| 214 | `EXPRESS-005` | [src/app.ts:191](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L191) | Unresolved argument of express#default |
| 215 | `EXPRESS-005` | [src/app.ts:192](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L192) | Unresolved argument of express#default |
| 216 | `EXPRESS-005` | [src/app.ts:193](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L193) | Unresolved argument of express#default |
| 217 | `EXPRESS-005` | [src/app.ts:194](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L194) | Unresolved argument of express#default |
| 218 | `EXPRESS-005` | [src/app.ts:195](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L195) | Unresolved argument of express#default |
| 219 | `EXPRESS-005` | [src/app.ts:196](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L196) | Unresolved argument of express#default |
| 220 | `EXPRESS-005` | [src/app.ts:197](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L197) | Unresolved argument of express#default |
| 221 | `EXPRESS-005` | [src/app.ts:198](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L198) | Unresolved argument of express#default |
| 222 | `EXPRESS-005` | [src/app.ts:199](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L199) | Unresolved argument of express#default |
| 223 | `EXPRESS-005` | [src/app.ts:200](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L200) | Unresolved argument of express#default |
| 224 | `EXPRESS-005` | [src/app.ts:201](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L201) | Unresolved argument of express#default |
| 225 | `EXPRESS-005` | [src/app.ts:202](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L202) | Unresolved argument of express#default |
| 226 | `EXPRESS-005` | [src/app.ts:203](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L203) | Unresolved argument of express#default |
| 227 | `EXPRESS-005` | [src/app.ts:206](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L206) | Unresolved argument of express#default |
| 228 | `EXPRESS-005` | [src/app.ts:209](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L209) | Unresolved argument of express#default |
| 229 | `EXPRESS-005` | [src/app.ts:211](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/app.ts#L211) | Unresolved argument of express#default |
| 230 | `EXPRESS-022` | [\_\_tests\_\_/rateLimiter.test.ts:24](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/rateLimiter.test.ts#L24) | Unresolved argument of express#default |
| 231 | `EXPRESS-022` | [\_\_tests\_\_/rateLimiter.test.ts:50](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/__tests__/rateLimiter.test.ts#L50) | Unresolved argument of express#default |
| 232 | `EXPRESS-022` | [src/routes/admin.ts:74](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/routes/admin.ts#L74) | Unresolved argument of express#Router |
| 233 | `EXPRESS-022` | [src/routes/admin.ts:192](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/routes/admin.ts#L192) | Unresolved argument of express#Router |
| 234 | `EXPRESS-022` | [src/routes/admin.ts:213](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/routes/admin.ts#L213) | Unresolved argument of express#Router |
| 235 | `EXPRESS-022` | [src/routes/admin.ts:400](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/routes/admin.ts#L400) | Unresolved argument of express#Router |
| 236 | `EXPRESS-022` | [src/routes/admin.ts:453](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/routes/admin.ts#L453) | Unresolved argument of express#Router |
| 237 | `EXPRESS-022` | [src/routes/admin.ts:480](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/routes/admin.ts#L480) | Unresolved argument of express#Router |
| 238 | `EXPRESS-022` | [src/routes/client-errors.ts:59](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/routes/client-errors.ts#L59) | Unresolved argument of express#Router |
| 239 | `EXPRESS-022` | [src/routes/csp-report.ts:131](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/routes/csp-report.ts#L131) | Unresolved argument of express#Router |
| 240 | `EXPRESS-022` | [src/routes/notifications.ts:134](https://github.com/Goldii-locks/escrow-backend/blob/4e31725e3dc9be011664f9dcef0863e3df7bf2d6/src/routes/notifications.ts#L134) | Unresolved argument of express#Router |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 6,025 | 0 | 0 |
| `express` | 5.3.0 | 0 | 84 | 240 | 86 |
| `zod` | 4.6.7 | 0 | 167 | 0 | 0 |
| `helmet` | 9.0.0 | 0 | 10 | 0 | 5 |
| `cors` | 2.8.6 | 0 | 2 | 0 | 1 |
| `nodemailer` | 10.6.7 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **6,289** | **240** | **92** |

<details>
<summary>Results by rule (41 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 229 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 7 | 0 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 3 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 3 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 5 | 0 | 80 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 71 | 11 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 1 | 0 | 0 |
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
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1,130 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 2,838 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1,130 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 926 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 12 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 46 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 7 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 13 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 83 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@stellar/stellar-sdk`, `@types/better-sqlite3`, `@types/cors`, `@types/express`, `@types/jest`, `@types/node`, `@types/nodemailer`, `@types/supertest`, `better-sqlite3`, `cross-env`, `dotenv`, `eslint`, `express-rate-limit`, `jest`, `knip`, `node-cache`, `nodemon`, `ts-jest`, `ts-node`, `typescript`, `typescript-eslint`, `undici`, `winston`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Goldii-locks/escrow-backend.git
cd escrow-backend
git checkout 4e31725e3dc9be011664f9dcef0863e3df7bf2d6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

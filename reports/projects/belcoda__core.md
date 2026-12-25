# belcoda/core

The scan reported no problems. 123 of the 362 checks stayed open.

| | |
|---|---|
| Project | [belcoda/core](https://github.com/belcoda/core) |
| Commit | [`4d6a204`](https://github.com/belcoda/core/tree/4d6a2042e9a387e42c7128f9627407b24d1eb499) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 675 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 362 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 49 | The code follows the rule |
| Open | 123 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 190 | The rule does not concern this place or the installed version |
| **Total** | **362** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [belcoda__core.csv](belcoda__core.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 123 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **123** | |

<details>
<summary>All 123 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/lib/server/utils/s3/put.ts:18](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/server/utils/s3/put.ts#L18) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/lib/server/utils/s3/put.ts:28](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/server/utils/s3/put.ts#L28) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/lib/server/utils/s3/put.ts:34](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/server/utils/s3/put.ts#L34) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 4 | `AWS-S3-005` | [src/lib/server/utils/s3/put.ts:18](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/server/utils/s3/put.ts#L18) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 5 | `AWS-S3-005` | [src/lib/server/utils/s3/put.ts:28](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/server/utils/s3/put.ts#L28) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 6 | `AWS-S3-005` | [src/lib/server/utils/s3/put.ts:34](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/server/utils/s3/put.ts#L34) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 7 | `VALIBOT-007` | [src/lib/schema/valibot.ts:18](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L18) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [src/lib/schema/valibot.ts:27](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L27) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [src/lib/schema/valibot.ts:35](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L35) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [src/lib/schema/valibot.ts:43](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L43) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [src/lib/schema/valibot.ts:51](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L51) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [src/lib/schema/valibot.ts:60](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L60) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-007` | [src/lib/schema/valibot.ts:69](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L69) | Cannot verify valibot#pipe ~run |
| 14 | `VALIBOT-007` | [src/lib/schema/valibot.ts:80](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L80) | Cannot verify valibot#pipe ~run |
| 15 | `VALIBOT-007` | [src/lib/schema/valibot.ts:85](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L85) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-007` | [src/lib/schema/valibot.ts:86](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L86) | Cannot verify valibot#pipe ~run |
| 17 | `VALIBOT-007` | [src/lib/schema/valibot.ts:95](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L95) | Cannot verify valibot#pipe ~run |
| 18 | `VALIBOT-007` | [src/lib/schema/valibot.ts:109](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L109) | Cannot verify valibot#pipe ~run |
| 19 | `VALIBOT-007` | [src/lib/schema/valibot.ts:111](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L111) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-007` | [src/lib/schema/valibot.ts:112](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L112) | Cannot verify valibot#pipe ~run |
| 21 | `VALIBOT-007` | [src/lib/schema/valibot.ts:113](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L113) | Cannot verify valibot#pipe ~run |
| 22 | `VALIBOT-007` | [src/lib/schema/valibot.ts:117](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L117) | Cannot verify valibot#pipe ~run |
| 23 | `VALIBOT-007` | [src/lib/schema/valibot.ts:127](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L127) | Cannot verify valibot#pipe ~run |
| 24 | `VALIBOT-007` | [src/lib/schema/valibot.ts:129](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L129) | Cannot verify valibot#pipe ~run |
| 25 | `VALIBOT-007` | [src/lib/schema/valibot.ts:141](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L141) | Cannot verify valibot#pipe ~run |
| 26 | `VALIBOT-007` | [src/lib/schema/valibot.ts:144](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L144) | Cannot verify valibot#pipe ~run |
| 27 | `VALIBOT-007` | [src/lib/schema/valibot.ts:164](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L164) | Cannot verify valibot#pipe ~run |
| 28 | `VALIBOT-007` | [src/lib/schema/valibot.ts:173](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L173) | Cannot verify valibot#pipe ~run |
| 29 | `VALIBOT-007` | [src/lib/schema/valibot.ts:182](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L182) | Cannot verify valibot#pipe ~run |
| 30 | `VALIBOT-007` | [src/lib/schema/valibot.ts:191](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L191) | Cannot verify valibot#pipe ~run |
| 31 | `VALIBOT-007` | [src/lib/schema/valibot.ts:200](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L200) | Cannot verify valibot#pipe ~run |
| 32 | `VALIBOT-007` | [src/lib/schema/valibot.ts:209](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L209) | Cannot verify valibot#pipe ~run |
| 33 | `VALIBOT-007` | [src/lib/schema/valibot.ts:218](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L218) | Cannot verify valibot#pipe ~run |
| 34 | `VALIBOT-007` | [src/lib/schema/valibot.ts:229](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L229) | Cannot verify valibot#pipe ~run |
| 35 | `VALIBOT-007` | [src/lib/schema/valibot.ts:230](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L230) | Cannot verify valibot#pipe ~run |
| 36 | `VALIBOT-007` | [src/lib/schema/valibot.ts:291](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L291) | Cannot verify valibot#pipe ~run |
| 37 | `VALIBOT-007` | [src/lib/schema/valibot.ts:349](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L349) | Cannot verify valibot#pipe ~run |
| 38 | `VALIBOT-008` | [src/lib/schema/valibot.ts:18](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L18) | Unresolved argument of valibot#pipe |
| 39 | `VALIBOT-008` | [src/lib/schema/valibot.ts:27](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L27) | Unresolved argument of valibot#pipe |
| 40 | `VALIBOT-008` | [src/lib/schema/valibot.ts:35](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L35) | Unresolved argument of valibot#pipe |
| 41 | `VALIBOT-008` | [src/lib/schema/valibot.ts:43](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L43) | Unresolved argument of valibot#pipe |
| 42 | `VALIBOT-008` | [src/lib/schema/valibot.ts:51](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L51) | Unresolved argument of valibot#pipe |
| 43 | `VALIBOT-008` | [src/lib/schema/valibot.ts:60](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L60) | Unresolved argument of valibot#pipe |
| 44 | `VALIBOT-008` | [src/lib/schema/valibot.ts:69](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L69) | Unresolved argument of valibot#pipe |
| 45 | `VALIBOT-008` | [src/lib/schema/valibot.ts:80](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L80) | Unresolved argument of valibot#pipe |
| 46 | `VALIBOT-008` | [src/lib/schema/valibot.ts:85](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L85) | Unresolved argument of valibot#pipe |
| 47 | `VALIBOT-008` | [src/lib/schema/valibot.ts:86](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L86) | Unresolved argument of valibot#pipe |
| 48 | `VALIBOT-008` | [src/lib/schema/valibot.ts:95](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L95) | Unresolved argument of valibot#pipe |
| 49 | `VALIBOT-008` | [src/lib/schema/valibot.ts:109](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L109) | Unresolved argument of valibot#pipe |
| 50 | `VALIBOT-008` | [src/lib/schema/valibot.ts:111](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L111) | Unresolved argument of valibot#pipe |
| 51 | `VALIBOT-008` | [src/lib/schema/valibot.ts:112](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L112) | Unresolved argument of valibot#pipe |
| 52 | `VALIBOT-008` | [src/lib/schema/valibot.ts:113](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L113) | Unresolved argument of valibot#pipe |
| 53 | `VALIBOT-008` | [src/lib/schema/valibot.ts:117](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L117) | Unresolved argument of valibot#pipe |
| 54 | `VALIBOT-008` | [src/lib/schema/valibot.ts:129](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L129) | Unresolved argument of valibot#pipe |
| 55 | `VALIBOT-008` | [src/lib/schema/valibot.ts:141](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L141) | Unresolved argument of valibot#pipe |
| 56 | `VALIBOT-008` | [src/lib/schema/valibot.ts:144](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L144) | Unresolved argument of valibot#pipe |
| 57 | `VALIBOT-008` | [src/lib/schema/valibot.ts:164](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L164) | Unresolved argument of valibot#pipe |
| 58 | `VALIBOT-008` | [src/lib/schema/valibot.ts:173](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L173) | Unresolved argument of valibot#pipe |
| 59 | `VALIBOT-008` | [src/lib/schema/valibot.ts:182](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L182) | Unresolved argument of valibot#pipe |
| 60 | `VALIBOT-008` | [src/lib/schema/valibot.ts:191](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L191) | Unresolved argument of valibot#pipe |
| 61 | `VALIBOT-008` | [src/lib/schema/valibot.ts:200](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L200) | Unresolved argument of valibot#pipe |
| 62 | `VALIBOT-008` | [src/lib/schema/valibot.ts:209](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L209) | Unresolved argument of valibot#pipe |
| 63 | `VALIBOT-008` | [src/lib/schema/valibot.ts:218](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L218) | Unresolved argument of valibot#pipe |
| 64 | `VALIBOT-008` | [src/lib/schema/valibot.ts:229](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L229) | Unresolved argument of valibot#pipe |
| 65 | `VALIBOT-008` | [src/lib/schema/valibot.ts:230](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L230) | Unresolved argument of valibot#pipe |
| 66 | `VALIBOT-008` | [src/lib/schema/valibot.ts:291](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L291) | Unresolved argument of valibot#pipe |
| 67 | `VALIBOT-008` | [src/lib/schema/valibot.ts:349](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L349) | Unresolved argument of valibot#pipe |
| 68 | `VALIBOT-009` | [src/lib/schema/valibot.ts:82](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L82) | Unresolved argument of valibot#regex |
| 69 | `VALIBOT-009` | [src/lib/schema/valibot.ts:352](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L352) | Unresolved argument of valibot#regex |
| 70 | `VALIBOT-010` | [src/lib/schema/valibot.ts:294](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L294) | Unresolved argument of valibot#maxBytes |
| 71 | `VALIBOT-011` | [src/lib/schema/valibot.ts:147](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L147) | Unresolved argument of valibot#picklist |
| 72 | `VALIBOT-011` | [src/lib/schema/valibot.ts:153](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L153) | Unresolved argument of valibot#picklist |
| 73 | `VALIBOT-011` | [src/lib/schema/valibot.ts:156](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L156) | Unresolved argument of valibot#picklist |
| 74 | `VALIBOT-015` | [src/lib/schema/valibot.ts:116](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L116) | Cannot verify valibot#optional ~run |
| 75 | `VALIBOT-015` | [src/lib/schema/valibot.ts:163](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L163) | Cannot verify valibot#nullable ~run |
| 76 | `VALIBOT-015` | [src/lib/schema/valibot.ts:172](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L172) | Cannot verify valibot#nullable ~run |
| 77 | `VALIBOT-015` | [src/lib/schema/valibot.ts:181](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L181) | Cannot verify valibot#nullable ~run |
| 78 | `VALIBOT-015` | [src/lib/schema/valibot.ts:190](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L190) | Cannot verify valibot#nullable ~run |
| 79 | `VALIBOT-015` | [src/lib/schema/valibot.ts:199](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L199) | Cannot verify valibot#nullable ~run |
| 80 | `VALIBOT-015` | [src/lib/schema/valibot.ts:208](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L208) | Cannot verify valibot#nullable ~run |
| 81 | `VALIBOT-015` | [src/lib/schema/valibot.ts:217](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L217) | Cannot verify valibot#nullable ~run |
| 82 | `VALIBOT-015` | [src/lib/schema/valibot.ts:226](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L226) | Cannot verify valibot#nullable ~run |
| 83 | `VALIBOT-015` | [src/lib/schema/valibot.ts:240](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L240) | Cannot verify valibot#optional ~run |
| 84 | `VALIBOT-015` | [src/lib/schema/valibot.ts:240](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L240) | Cannot verify valibot#nullable ~run |
| 85 | `VALIBOT-015` | [src/lib/schema/valibot.ts:241](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L241) | Cannot verify valibot#optional ~run |
| 86 | `VALIBOT-015` | [src/lib/schema/valibot.ts:241](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L241) | Cannot verify valibot#nullable ~run |
| 87 | `VALIBOT-015` | [src/lib/schema/valibot.ts:242](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L242) | Cannot verify valibot#optional ~run |
| 88 | `VALIBOT-015` | [src/lib/schema/valibot.ts:242](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L242) | Cannot verify valibot#nullable ~run |
| 89 | `VALIBOT-015` | [src/lib/schema/valibot.ts:243](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L243) | Cannot verify valibot#optional ~run |
| 90 | `VALIBOT-015` | [src/lib/schema/valibot.ts:243](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L243) | Cannot verify valibot#nullable ~run |
| 91 | `VALIBOT-015` | [src/lib/schema/valibot.ts:255](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L255) | Cannot verify valibot#optional ~run |
| 92 | `VALIBOT-015` | [src/lib/schema/valibot.ts:255](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L255) | Cannot verify valibot#nullable ~run |
| 93 | `VALIBOT-015` | [src/lib/schema/valibot.ts:259](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L259) | Cannot verify valibot#optional ~run |
| 94 | `VALIBOT-015` | [src/lib/schema/valibot.ts:277](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L277) | Cannot verify valibot#record ~run |
| 95 | `VALIBOT-015` | [src/lib/schema/valibot.ts:278](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L278) | Cannot verify valibot#array ~run |
| 96 | `VALIBOT-015` | [src/lib/schema/valibot.ts:283](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L283) | Cannot verify valibot#record ~run |
| 97 | `VALIBOT-015` | [src/lib/schema/valibot.ts:300](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L300) | Cannot verify valibot#optional ~run |
| 98 | `VALIBOT-015` | [src/lib/schema/valibot.ts:301](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L301) | Cannot verify valibot#optional ~run |
| 99 | `VALIBOT-015` | [src/lib/schema/valibot.ts:301](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L301) | Cannot verify valibot#nullable ~run |
| 100 | `VALIBOT-015` | [src/lib/schema/valibot.ts:302](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L302) | Cannot verify valibot#optional ~run |
| 101 | `VALIBOT-015` | [src/lib/schema/valibot.ts:302](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L302) | Cannot verify valibot#nullable ~run |
| 102 | `VALIBOT-015` | [src/lib/schema/valibot.ts:303](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L303) | Cannot verify valibot#optional ~run |
| 103 | `VALIBOT-015` | [src/lib/schema/valibot.ts:303](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L303) | Cannot verify valibot#nullable ~run |
| 104 | `VALIBOT-015` | [src/lib/schema/valibot.ts:304](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L304) | Cannot verify valibot#optional ~run |
| 105 | `VALIBOT-015` | [src/lib/schema/valibot.ts:304](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L304) | Cannot verify valibot#nullable ~run |
| 106 | `VALIBOT-015` | [src/lib/schema/valibot.ts:306](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L306) | Cannot verify valibot#optional ~run |
| 107 | `VALIBOT-015` | [src/lib/schema/valibot.ts:306](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L306) | Cannot verify valibot#nullable ~run |
| 108 | `VALIBOT-015` | [src/lib/schema/valibot.ts:307](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L307) | Cannot verify valibot#optional ~run |
| 109 | `VALIBOT-015` | [src/lib/schema/valibot.ts:307](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L307) | Cannot verify valibot#nullable ~run |
| 110 | `VALIBOT-015` | [src/lib/schema/valibot.ts:308](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L308) | Cannot verify valibot#optional ~run |
| 111 | `VALIBOT-015` | [src/lib/schema/valibot.ts:308](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L308) | Cannot verify valibot#nullable ~run |
| 112 | `VALIBOT-015` | [src/lib/schema/valibot.ts:309](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L309) | Cannot verify valibot#optional ~run |
| 113 | `VALIBOT-015` | [src/lib/schema/valibot.ts:309](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L309) | Cannot verify valibot#nullable ~run |
| 114 | `VALIBOT-015` | [src/lib/schema/valibot.ts:312](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L312) | Cannot verify valibot#optional ~run |
| 115 | `VALIBOT-015` | [src/lib/schema/valibot.ts:312](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L312) | Cannot verify valibot#nullable ~run |
| 116 | `VALIBOT-015` | [src/lib/schema/valibot.ts:313](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L313) | Cannot verify valibot#optional ~run |
| 117 | `VALIBOT-015` | [src/lib/schema/valibot.ts:313](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L313) | Cannot verify valibot#nullable ~run |
| 118 | `VALIBOT-015` | [src/lib/schema/valibot.ts:314](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L314) | Cannot verify valibot#optional ~run |
| 119 | `VALIBOT-015` | [src/lib/schema/valibot.ts:315](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L315) | Cannot verify valibot#nullable ~run |
| 120 | `VALIBOT-015` | [src/lib/schema/valibot.ts:323](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L323) | Cannot verify valibot#optional ~run |
| 121 | `VALIBOT-015` | [src/lib/schema/valibot.ts:323](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L323) | Cannot verify valibot#nullable ~run |
| 122 | `VALIBOT-015` | [src/lib/schema/valibot.ts:324](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L324) | Cannot verify valibot#optional ~run |
| 123 | `VALIBOT-015` | [src/lib/schema/valibot.ts:324](https://github.com/belcoda/core/blob/4d6a2042e9a387e42c7128f9627407b24d1eb499/src/lib/schema/valibot.ts#L324) | Cannot verify valibot#nullable ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.0.0-beta.12 | 0 | 43 | 117 | 0 |
| `@sveltejs/kit` | 2.15.3 | 0 | 0 | 0 | 93 |
| `vitest` | 1.6.0 | 0 | 0 | 0 | 66 |
| `pino` | 9.6.0 | 0 | 0 | 0 | 16 |
| `redis` | 4.7.0 | 0 | 0 | 0 | 10 |
| `@aws-sdk/client-s3` | 3.775.0 | 0 | 2 | 6 | 1 |
| `jose` | 6.0.11 | 0 | 4 | 0 | 0 |
| `openai` | 4.78.1 | 0 | 0 | 0 | 3 |
| `tailwindcss` | 3.4.17 | 0 | 0 | 0 | 1 |
| `svelte` | 5.18.0 | 0 | 0 | 0 | 0 |
| `vite` | 5.4.11 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **49** | **123** | **190** |

<details>
<summary>Results by rule (43 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 3 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 3 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 1 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 2 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 1 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 1 |
| [`OPENAI-012`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L452-L476) | 0 | 0 | 0 | 1 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 0 | 2 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 2 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 2 |
| [`PINO-006`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 2 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 2 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 2 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 0 | 2 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 0 | 2 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 0 | 2 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`SVELTEKIT-002`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86) | 0 | 0 | 0 | 11 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 0 | 0 | 10 |
| [`SVELTEKIT-004`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/stores.js#L1-L20) | 0 | 0 | 0 | 2 |
| [`SVELTEKIT-008`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/environment/index.js#L1-L7) | 0 | 0 | 0 | 12 |
| [`SVELTEKIT-009`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/env/static/private.js#L1-L7) | 0 | 0 | 0 | 55 |
| [`SVELTEKIT-010`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186) | 0 | 0 | 0 | 3 |
| [`TAILWIND-003`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L871-L875) | 0 | 0 | 0 | 1 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 31 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 1 | 30 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 1 | 2 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 23 | 1 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 5 | 3 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 5 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 50 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 8 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 23 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 41 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.15.3 (rules cover 3.x), `openai` 4.78.1 (rules cover 7.x), `pino` 9.6.0 (rules cover 10.x), `redis` 4.7.0 (rules cover 6.x), `tailwindcss` 3.4.17 (rules cover 4.x), `vite` 5.4.11 (rules cover 8.x), `vitest` 1.6.0 (rules cover 5.x).
- **No matching code.** The rules for `svelte` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 12 bundled or binary files were left out.
- **No rule pack.** 65 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-ses`, `@aws-sdk/s3-request-presigner`, `@inlang/paraglide-js`, `@inlang/paraglide-vite`, `@internationalized/date`, `@melt-ui/svelte`, `@sentry/sveltekit`, `@sveltejs/adapter-auto`, `@sveltejs/adapter-node`, `@sveltejs/vite-plugin-svelte`, `@tinymce/tinymce-svelte`, `@types/codeflask`, `@types/eslint`, `@types/knex`, `@types/uuid`, `@vitest/coverage-v8`, `@vitest/ui`, `autoprefixer`, `awesome-phonenumber`, `bits-ui`, `clsx`, `codeflask`, `dotenv`, `embla-carousel-svelte`, `eslint`, `eslint-config-prettier`, `eslint-plugin-svelte`, `fast-csv`, `formsnap`, `globals`, `google-auth-library`, `graphile-worker`, `handlebars`, `husky`, `isomorphic-dompurify`, `javascript-time-ago`, `knex`, `letterparser`, `lint-staged`, `lucide-svelte`, `mode-watcher`, `node-pg-format`, `pino-loki`, `pino-sentry-transport`, `postcss`, `postgres`, `prettier`, `prettier-plugin-svelte`, `runed`, `svelte-check`, `svelte-french-toast`, `svelte-sonner`, `sveltekit-flash-message`, `sveltekit-superforms`, `tailwind-merge`, `tailwind-variants`, `tailwindcss-animate`, `ts-node`, `tsconfig-paths`, `tslib`, `typescript`, `typescript-eslint`, `vaul-svelte`, `vite-plugin-circular-dependency`, `zapatos`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/belcoda/core.git
cd core
git checkout 4d6a2042e9a387e42c7128f9627407b24d1eb499
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

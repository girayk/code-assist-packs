# a-digital-arts-institute/adai-v1

The scan reported no problems. 271 of the 613 checks stayed open.

| | |
|---|---|
| Project | [a-digital-arts-institute/adai-v1](https://github.com/a-digital-arts-institute/adai-v1), "A(DAI) — Digital Arts Knowledge Commons" |
| Commit | [`d5c4d5c`](https://github.com/a-digital-arts-institute/adai-v1/tree/d5c4d5c11fe308d17905d1331555c6af72871f2a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 219 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 613 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 306 | The code follows the rule |
| Open | 271 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 36 | The rule does not concern this place or the installed version |
| **Total** | **613** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [a-digital-arts-institute__adai-v1.csv](a-digital-arts-institute__adai-v1.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 194 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 77 | It is added in a way that the source does not show completely. |
| **Total** | **271** | |

<details>
<summary>All 271 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/r2.ts:100](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/r2.ts#L100) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/r2.ts:131](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/r2.ts#L131) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 3 | `AWS-S3-005` | [src/r2.ts:100](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/r2.ts#L100) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 4 | `AWS-S3-005` | [src/r2.ts:131](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/r2.ts#L131) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 5 | `EXPRESS-005` | [src/index.ts:148](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/index.ts#L148) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-007` | [src/routes/api.ts:348](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L348) | A condition decides whether express#Router runs |
| 7 | `EXPRESS-007` | [src/routes/api.ts:363](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L363) | A condition decides whether express#Router runs |
| 8 | `EXPRESS-007` | [src/routes/api.ts:590](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L590) | A condition decides whether express#Router runs |
| 9 | `EXPRESS-007` | [src/routes/api.ts:609](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L609) | A condition decides whether express#Router runs |
| 10 | `EXPRESS-007` | [src/routes/claim.ts:60](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L60) | A condition decides whether express#Router runs |
| 11 | `EXPRESS-007` | [src/routes/claim.ts:96](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L96) | A condition decides whether express#Router runs |
| 12 | `EXPRESS-007` | [src/routes/claim.ts:117](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L117) | A condition decides whether express#Router runs |
| 13 | `EXPRESS-007` | [src/routes/claim.ts:137](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L137) | Unresolved argument of express#Router |
| 14 | `EXPRESS-007` | [src/routes/claim.ts:154](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L154) | A condition decides whether express#Router runs |
| 15 | `EXPRESS-007` | [src/routes/claim.ts:227](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L227) | A condition decides whether express#Router runs |
| 16 | `EXPRESS-007` | [src/routes/contributor-api.ts:316](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L316) | A condition decides whether express#Router runs |
| 17 | `EXPRESS-007` | [src/routes/contributor-api.ts:320](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L320) | A condition decides whether express#Router runs |
| 18 | `EXPRESS-007` | [src/routes/contributor-api.ts:327](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L327) | A condition decides whether express#Router runs |
| 19 | `EXPRESS-007` | [src/routes/contributor-api.ts:464](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L464) | A condition decides whether express#Router runs |
| 20 | `EXPRESS-007` | [src/routes/contributor-api.ts:469](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L469) | A condition decides whether express#Router runs |
| 21 | `EXPRESS-007` | [src/routes/contributor-api.ts:482](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L482) | A condition decides whether express#Router runs |
| 22 | `EXPRESS-007` | [src/routes/contributor-api.ts:492](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L492) | A condition decides whether express#Router runs |
| 23 | `EXPRESS-007` | [src/routes/contributor-api.ts:677](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L677) | A condition decides whether express#Router runs |
| 24 | `EXPRESS-007` | [src/routes/contributor-api.ts:1003](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1003) | A condition decides whether express#Router runs |
| 25 | `EXPRESS-007` | [src/routes/contributor-api.ts:1200](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1200) | A condition decides whether express#Router runs |
| 26 | `EXPRESS-007` | [src/routes/contributor-api.ts:1271](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1271) | A condition decides whether express#Router runs |
| 27 | `EXPRESS-007` | [src/routes/contributor-api.ts:1292](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1292) | A condition decides whether express#Router runs |
| 28 | `EXPRESS-007` | [src/routes/contributor-api.ts:1342](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1342) | A condition decides whether express#Router runs |
| 29 | `EXPRESS-007` | [src/routes/contributor-api.ts:1472](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1472) | A condition decides whether express#Router runs |
| 30 | `EXPRESS-007` | [src/routes/contributor-api.ts:1476](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1476) | A condition decides whether express#Router runs |
| 31 | `EXPRESS-007` | [src/routes/contributor-api.ts:1539](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1539) | A condition decides whether express#Router runs |
| 32 | `EXPRESS-007` | [src/routes/contributor-api.ts:1557](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1557) | A condition decides whether express#Router runs |
| 33 | `EXPRESS-007` | [src/routes/intake.ts:136](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L136) | A condition decides whether express#Router runs |
| 34 | `EXPRESS-007` | [src/routes/intake.ts:141](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L141) | A condition decides whether express#Router runs |
| 35 | `EXPRESS-007` | [src/routes/intake.ts:298](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L298) | A condition decides whether express#Router runs |
| 36 | `EXPRESS-007` | [src/routes/intake.ts:300](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L300) | A condition decides whether express#Router runs |
| 37 | `EXPRESS-007` | [src/routes/intake.ts:303](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L303) | A condition decides whether express#Router runs |
| 38 | `EXPRESS-007` | [src/routes/intake.ts:329](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L329) | A condition decides whether express#Router runs |
| 39 | `EXPRESS-007` | [src/routes/internal.ts:119](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/internal.ts#L119) | Unresolved argument of express#Router |
| 40 | `EXPRESS-007` | [src/routes/internal.ts:145](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/internal.ts#L145) | A condition decides whether express#Router runs |
| 41 | `EXPRESS-007` | [src/routes/pages.ts:42](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/pages.ts#L42) | A condition decides whether express#Router runs |
| 42 | `EXPRESS-007` | [src/routes/pages.ts:62](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/pages.ts#L62) | A condition decides whether express#Router runs |
| 43 | `EXPRESS-007` | [src/routes/pages.ts:974](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/pages.ts#L974) | A condition decides whether express#Router runs |
| 44 | `EXPRESS-007` | [src/routes/sync.ts:114](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/sync.ts#L114) | A condition decides whether express#Router runs |
| 45 | `EXPRESS-007` | [src/routes/sync.ts:119](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/sync.ts#L119) | A condition decides whether express#Router runs |
| 46 | `EXPRESS-013` | [src/index.ts:198](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/index.ts#L198) | Unresolved condition argument of express#default |
| 47 | `EXPRESS-013` | [src/routes/api.ts:89](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L89) | Unresolved condition argument of express#Router |
| 48 | `EXPRESS-013` | [src/routes/api.ts:142](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L142) | Unresolved condition argument of express#Router |
| 49 | `EXPRESS-013` | [src/routes/api.ts:246](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L246) | A condition decides whether express#Router runs |
| 50 | `EXPRESS-013` | [src/routes/api.ts:247](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L247) | A condition decides whether express#Router runs |
| 51 | `EXPRESS-013` | [src/routes/api.ts:322](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L322) | Unresolved condition argument of express#Router |
| 52 | `EXPRESS-013` | [src/routes/api.ts:348](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L348) | A condition decides whether express#Router runs |
| 53 | `EXPRESS-013` | [src/routes/api.ts:363](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L363) | A condition decides whether express#Router runs |
| 54 | `EXPRESS-013` | [src/routes/api.ts:372](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L372) | Unresolved condition argument of express#Router |
| 55 | `EXPRESS-013` | [src/routes/api.ts:399](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L399) | Unresolved condition argument of express#Router |
| 56 | `EXPRESS-013` | [src/routes/api.ts:467](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L467) | Unresolved condition argument of express#Router |
| 57 | `EXPRESS-013` | [src/routes/api.ts:483](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L483) | Unresolved condition argument of express#Router |
| 58 | `EXPRESS-013` | [src/routes/api.ts:524](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L524) | Unresolved condition argument of express#Router |
| 59 | `EXPRESS-013` | [src/routes/api.ts:536](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L536) | Unresolved condition argument of express#Router |
| 60 | `EXPRESS-013` | [src/routes/api.ts:579](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L579) | Unresolved condition argument of express#Router |
| 61 | `EXPRESS-013` | [src/routes/api.ts:590](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L590) | A condition decides whether express#Router runs |
| 62 | `EXPRESS-013` | [src/routes/api.ts:594](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L594) | Unresolved condition argument of express#Router |
| 63 | `EXPRESS-013` | [src/routes/api.ts:604](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L604) | Unresolved condition argument of express#Router |
| 64 | `EXPRESS-013` | [src/routes/api.ts:609](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L609) | A condition decides whether express#Router runs |
| 65 | `EXPRESS-013` | [src/routes/api.ts:612](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L612) | Unresolved condition argument of express#Router |
| 66 | `EXPRESS-013` | [src/routes/api.ts:643](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L643) | Unresolved condition argument of express#Router |
| 67 | `EXPRESS-013` | [src/routes/api.ts:688](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L688) | Unresolved condition argument of express#Router |
| 68 | `EXPRESS-013` | [src/routes/api.ts:692](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/api.ts#L692) | Unresolved condition argument of express#Router |
| 69 | `EXPRESS-013` | [src/routes/archivist.ts:152](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/archivist.ts#L152) | Unresolved condition argument of express#Router |
| 70 | `EXPRESS-013` | [src/routes/archivist.ts:161](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/archivist.ts#L161) | Unresolved condition argument of express#Router |
| 71 | `EXPRESS-013` | [src/routes/archivist.ts:171](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/archivist.ts#L171) | Unresolved condition argument of express#Router |
| 72 | `EXPRESS-013` | [src/routes/archivist.ts:180](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/archivist.ts#L180) | Unresolved condition argument of express#Router |
| 73 | `EXPRESS-013` | [src/routes/archivist.ts:187](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/archivist.ts#L187) | Unresolved condition argument of express#Router |
| 74 | `EXPRESS-013` | [src/routes/archivist.ts:193](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/archivist.ts#L193) | Unresolved condition argument of express#Router |
| 75 | `EXPRESS-013` | [src/routes/archivist.ts:203](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/archivist.ts#L203) | Unresolved condition argument of express#Router |
| 76 | `EXPRESS-013` | [src/routes/archivist.ts:209](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/archivist.ts#L209) | Unresolved condition argument of express#Router |
| 77 | `EXPRESS-013` | [src/routes/claim.ts:60](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L60) | A condition decides whether express#Router runs |
| 78 | `EXPRESS-013` | [src/routes/claim.ts:71](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L71) | Unresolved condition argument of express#Router |
| 79 | `EXPRESS-013` | [src/routes/claim.ts:72](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L72) | Unresolved condition argument of express#Router |
| 80 | `EXPRESS-013` | [src/routes/claim.ts:77](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L77) | Unresolved condition argument of express#Router |
| 81 | `EXPRESS-013` | [src/routes/claim.ts:89](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L89) | Unresolved condition argument of express#Router |
| 82 | `EXPRESS-013` | [src/routes/claim.ts:96](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L96) | A condition decides whether express#Router runs |
| 83 | `EXPRESS-013` | [src/routes/claim.ts:100](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L100) | Unresolved condition argument of express#Router |
| 84 | `EXPRESS-013` | [src/routes/claim.ts:117](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L117) | A condition decides whether express#Router runs |
| 85 | `EXPRESS-013` | [src/routes/claim.ts:120](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L120) | Unresolved condition argument of express#Router |
| 86 | `EXPRESS-013` | [src/routes/claim.ts:126](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L126) | Unresolved condition argument of express#Router |
| 87 | `EXPRESS-013` | [src/routes/claim.ts:137](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L137) | Unresolved condition argument of express#Router |
| 88 | `EXPRESS-013` | [src/routes/claim.ts:154](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L154) | A condition decides whether express#Router runs |
| 89 | `EXPRESS-013` | [src/routes/claim.ts:157](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L157) | Unresolved condition argument of express#Router |
| 90 | `EXPRESS-013` | [src/routes/claim.ts:175](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L175) | Unresolved condition argument of express#Router |
| 91 | `EXPRESS-013` | [src/routes/claim.ts:185](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L185) | Unresolved condition argument of express#Router |
| 92 | `EXPRESS-013` | [src/routes/claim.ts:187](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L187) | Unresolved condition argument of express#Router |
| 93 | `EXPRESS-013` | [src/routes/claim.ts:196](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L196) | Unresolved condition argument of express#Router |
| 94 | `EXPRESS-013` | [src/routes/claim.ts:203](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L203) | Unresolved condition argument of express#Router |
| 95 | `EXPRESS-013` | [src/routes/claim.ts:205](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L205) | Unresolved condition argument of express#Router |
| 96 | `EXPRESS-013` | [src/routes/claim.ts:211](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L211) | Unresolved condition argument of express#Router |
| 97 | `EXPRESS-013` | [src/routes/claim.ts:221](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L221) | Unresolved condition argument of express#Router |
| 98 | `EXPRESS-013` | [src/routes/claim.ts:227](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L227) | A condition decides whether express#Router runs |
| 99 | `EXPRESS-013` | [src/routes/claim.ts:230](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L230) | Unresolved condition argument of express#Router |
| 100 | `EXPRESS-013` | [src/routes/claim.ts:257](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L257) | Unresolved condition argument of express#Router |
| 101 | `EXPRESS-013` | [src/routes/claim.ts:320](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L320) | Unresolved condition argument of express#Router |
| 102 | `EXPRESS-013` | [src/routes/claim.ts:334](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L334) | Unresolved condition argument of express#Router |
| 103 | `EXPRESS-013` | [src/routes/contributor-api.ts:117](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L117) | Unresolved condition argument of express#Router |
| 104 | `EXPRESS-013` | [src/routes/contributor-api.ts:226](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L226) | Unresolved condition argument of express#Router |
| 105 | `EXPRESS-013` | [src/routes/contributor-api.ts:246](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L246) | Unresolved condition argument of express#Router |
| 106 | `EXPRESS-013` | [src/routes/contributor-api.ts:251](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L251) | Unresolved condition argument of express#Router |
| 107 | `EXPRESS-013` | [src/routes/contributor-api.ts:255](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L255) | Unresolved condition argument of express#Router |
| 108 | `EXPRESS-013` | [src/routes/contributor-api.ts:259](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L259) | Unresolved condition argument of express#Router |
| 109 | `EXPRESS-013` | [src/routes/contributor-api.ts:264](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L264) | Unresolved condition argument of express#Router |
| 110 | `EXPRESS-013` | [src/routes/contributor-api.ts:269](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L269) | Unresolved condition argument of express#Router |
| 111 | `EXPRESS-013` | [src/routes/contributor-api.ts:292](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L292) | Unresolved condition argument of express#Router |
| 112 | `EXPRESS-013` | [src/routes/contributor-api.ts:303](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L303) | Unresolved condition argument of express#Router |
| 113 | `EXPRESS-013` | [src/routes/contributor-api.ts:308](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L308) | Unresolved condition argument of express#Router |
| 114 | `EXPRESS-013` | [src/routes/contributor-api.ts:312](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L312) | Unresolved condition argument of express#Router |
| 115 | `EXPRESS-013` | [src/routes/contributor-api.ts:316](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L316) | A condition decides whether express#Router runs |
| 116 | `EXPRESS-013` | [src/routes/contributor-api.ts:320](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L320) | A condition decides whether express#Router runs |
| 117 | `EXPRESS-013` | [src/routes/contributor-api.ts:327](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L327) | A condition decides whether express#Router runs |
| 118 | `EXPRESS-013` | [src/routes/contributor-api.ts:358](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L358) | Unresolved condition argument of express#Router |
| 119 | `EXPRESS-013` | [src/routes/contributor-api.ts:374](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L374) | Unresolved condition argument of express#Router |
| 120 | `EXPRESS-013` | [src/routes/contributor-api.ts:419](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L419) | Unresolved condition argument of express#Router |
| 121 | `EXPRESS-013` | [src/routes/contributor-api.ts:438](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L438) | Unresolved condition argument of express#Router |
| 122 | `EXPRESS-013` | [src/routes/contributor-api.ts:459](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L459) | Unresolved condition argument of express#Router |
| 123 | `EXPRESS-013` | [src/routes/contributor-api.ts:464](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L464) | A condition decides whether express#Router runs |
| 124 | `EXPRESS-013` | [src/routes/contributor-api.ts:469](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L469) | A condition decides whether express#Router runs |
| 125 | `EXPRESS-013` | [src/routes/contributor-api.ts:482](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L482) | A condition decides whether express#Router runs |
| 126 | `EXPRESS-013` | [src/routes/contributor-api.ts:492](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L492) | A condition decides whether express#Router runs |
| 127 | `EXPRESS-013` | [src/routes/contributor-api.ts:521](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L521) | Unresolved condition argument of express#Router |
| 128 | `EXPRESS-013` | [src/routes/contributor-api.ts:532](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L532) | Unresolved condition argument of express#Router |
| 129 | `EXPRESS-013` | [src/routes/contributor-api.ts:543](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L543) | Unresolved condition argument of express#Router |
| 130 | `EXPRESS-013` | [src/routes/contributor-api.ts:549](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L549) | Unresolved condition argument of express#Router |
| 131 | `EXPRESS-013` | [src/routes/contributor-api.ts:557](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L557) | Unresolved condition argument of express#Router |
| 132 | `EXPRESS-013` | [src/routes/contributor-api.ts:562](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L562) | Unresolved condition argument of express#Router |
| 133 | `EXPRESS-013` | [src/routes/contributor-api.ts:568](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L568) | Unresolved condition argument of express#Router |
| 134 | `EXPRESS-013` | [src/routes/contributor-api.ts:621](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L621) | Unresolved condition argument of express#Router |
| 135 | `EXPRESS-013` | [src/routes/contributor-api.ts:632](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L632) | Unresolved condition argument of express#Router |
| 136 | `EXPRESS-013` | [src/routes/contributor-api.ts:671](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L671) | Unresolved condition argument of express#Router |
| 137 | `EXPRESS-013` | [src/routes/contributor-api.ts:677](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L677) | A condition decides whether express#Router runs |
| 138 | `EXPRESS-013` | [src/routes/contributor-api.ts:681](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L681) | Unresolved condition argument of express#Router |
| 139 | `EXPRESS-013` | [src/routes/contributor-api.ts:685](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L685) | Unresolved condition argument of express#Router |
| 140 | `EXPRESS-013` | [src/routes/contributor-api.ts:829](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L829) | Unresolved condition argument of express#Router |
| 141 | `EXPRESS-013` | [src/routes/contributor-api.ts:922](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L922) | Unresolved condition argument of express#Router |
| 142 | `EXPRESS-013` | [src/routes/contributor-api.ts:947](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L947) | Unresolved condition argument of express#Router |
| 143 | `EXPRESS-013` | [src/routes/contributor-api.ts:978](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L978) | Unresolved condition argument of express#Router |
| 144 | `EXPRESS-013` | [src/routes/contributor-api.ts:983](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L983) | Unresolved condition argument of express#Router |
| 145 | `EXPRESS-013` | [src/routes/contributor-api.ts:987](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L987) | Unresolved condition argument of express#Router |
| 146 | `EXPRESS-013` | [src/routes/contributor-api.ts:992](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L992) | Unresolved condition argument of express#Router |
| 147 | `EXPRESS-013` | [src/routes/contributor-api.ts:1003](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1003) | A condition decides whether express#Router runs |
| 148 | `EXPRESS-013` | [src/routes/contributor-api.ts:1006](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1006) | Unresolved condition argument of express#Router |
| 149 | `EXPRESS-013` | [src/routes/contributor-api.ts:1015](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1015) | Unresolved condition argument of express#Router |
| 150 | `EXPRESS-013` | [src/routes/contributor-api.ts:1023](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1023) | Unresolved condition argument of express#Router |
| 151 | `EXPRESS-013` | [src/routes/contributor-api.ts:1061](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1061) | Unresolved condition argument of express#Router |
| 152 | `EXPRESS-013` | [src/routes/contributor-api.ts:1078](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1078) | Unresolved condition argument of express#Router |
| 153 | `EXPRESS-013` | [src/routes/contributor-api.ts:1123](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1123) | Unresolved condition argument of express#Router |
| 154 | `EXPRESS-013` | [src/routes/contributor-api.ts:1140](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1140) | Unresolved condition argument of express#Router |
| 155 | `EXPRESS-013` | [src/routes/contributor-api.ts:1141](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1141) | Unresolved condition argument of express#Router |
| 156 | `EXPRESS-013` | [src/routes/contributor-api.ts:1142](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1142) | Unresolved condition argument of express#Router |
| 157 | `EXPRESS-013` | [src/routes/contributor-api.ts:1144](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1144) | Unresolved condition argument of express#Router |
| 158 | `EXPRESS-013` | [src/routes/contributor-api.ts:1153](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1153) | Unresolved condition argument of express#Router |
| 159 | `EXPRESS-013` | [src/routes/contributor-api.ts:1168](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1168) | Unresolved condition argument of express#Router |
| 160 | `EXPRESS-013` | [src/routes/contributor-api.ts:1190](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1190) | Unresolved condition argument of express#Router |
| 161 | `EXPRESS-013` | [src/routes/contributor-api.ts:1195](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1195) | Unresolved condition argument of express#Router |
| 162 | `EXPRESS-013` | [src/routes/contributor-api.ts:1198](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1198) | Unresolved condition argument of express#Router |
| 163 | `EXPRESS-013` | [src/routes/contributor-api.ts:1200](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1200) | A condition decides whether express#Router runs |
| 164 | `EXPRESS-013` | [src/routes/contributor-api.ts:1207](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1207) | Unresolved condition argument of express#Router |
| 165 | `EXPRESS-013` | [src/routes/contributor-api.ts:1208](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1208) | Unresolved condition argument of express#Router |
| 166 | `EXPRESS-013` | [src/routes/contributor-api.ts:1209](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1209) | Unresolved condition argument of express#Router |
| 167 | `EXPRESS-013` | [src/routes/contributor-api.ts:1217](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1217) | Unresolved condition argument of express#Router |
| 168 | `EXPRESS-013` | [src/routes/contributor-api.ts:1231](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1231) | Unresolved condition argument of express#Router |
| 169 | `EXPRESS-013` | [src/routes/contributor-api.ts:1236](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1236) | Unresolved condition argument of express#Router |
| 170 | `EXPRESS-013` | [src/routes/contributor-api.ts:1252](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1252) | Unresolved condition argument of express#Router |
| 171 | `EXPRESS-013` | [src/routes/contributor-api.ts:1271](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1271) | A condition decides whether express#Router runs |
| 172 | `EXPRESS-013` | [src/routes/contributor-api.ts:1283](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1283) | Unresolved condition argument of express#Router |
| 173 | `EXPRESS-013` | [src/routes/contributor-api.ts:1292](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1292) | A condition decides whether express#Router runs |
| 174 | `EXPRESS-013` | [src/routes/contributor-api.ts:1311](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1311) | Unresolved condition argument of express#Router |
| 175 | `EXPRESS-013` | [src/routes/contributor-api.ts:1315](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1315) | Unresolved condition argument of express#Router |
| 176 | `EXPRESS-013` | [src/routes/contributor-api.ts:1319](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1319) | Unresolved condition argument of express#Router |
| 177 | `EXPRESS-013` | [src/routes/contributor-api.ts:1332](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1332) | Unresolved condition argument of express#Router |
| 178 | `EXPRESS-013` | [src/routes/contributor-api.ts:1342](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1342) | A condition decides whether express#Router runs |
| 179 | `EXPRESS-013` | [src/routes/contributor-api.ts:1391](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1391) | Unresolved condition argument of express#Router |
| 180 | `EXPRESS-013` | [src/routes/contributor-api.ts:1419](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1419) | Unresolved condition argument of express#Router |
| 181 | `EXPRESS-013` | [src/routes/contributor-api.ts:1463](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1463) | Unresolved condition argument of express#Router |
| 182 | `EXPRESS-013` | [src/routes/contributor-api.ts:1467](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1467) | Unresolved condition argument of express#Router |
| 183 | `EXPRESS-013` | [src/routes/contributor-api.ts:1472](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1472) | A condition decides whether express#Router runs |
| 184 | `EXPRESS-013` | [src/routes/contributor-api.ts:1476](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1476) | A condition decides whether express#Router runs |
| 185 | `EXPRESS-013` | [src/routes/contributor-api.ts:1498](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1498) | A condition decides whether express#Router runs |
| 186 | `EXPRESS-013` | [src/routes/contributor-api.ts:1521](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1521) | Unresolved condition argument of express#Router |
| 187 | `EXPRESS-013` | [src/routes/contributor-api.ts:1539](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1539) | A condition decides whether express#Router runs |
| 188 | `EXPRESS-013` | [src/routes/contributor-api.ts:1543](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1543) | Unresolved condition argument of express#Router |
| 189 | `EXPRESS-013` | [src/routes/contributor-api.ts:1552](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1552) | Unresolved condition argument of express#Router |
| 190 | `EXPRESS-013` | [src/routes/contributor-api.ts:1557](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1557) | A condition decides whether express#Router runs |
| 191 | `EXPRESS-013` | [src/routes/contributor-api.ts:1560](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1560) | Unresolved condition argument of express#Router |
| 192 | `EXPRESS-013` | [src/routes/contributor-api.ts:1585](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1585) | Unresolved condition argument of express#Router |
| 193 | `EXPRESS-013` | [src/routes/contributor-api.ts:1596](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1596) | Unresolved condition argument of express#Router |
| 194 | `EXPRESS-013` | [src/routes/contributor-api.ts:1607](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1607) | Unresolved condition argument of express#Router |
| 195 | `EXPRESS-013` | [src/routes/contributor-api.ts:1618](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1618) | Unresolved condition argument of express#Router |
| 196 | `EXPRESS-013` | [src/routes/contributor-api.ts:1632](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1632) | Unresolved condition argument of express#Router |
| 197 | `EXPRESS-013` | [src/routes/contributor-api.ts:1641](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1641) | Unresolved condition argument of express#Router |
| 198 | `EXPRESS-013` | [src/routes/contributor-api.ts:1652](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L1652) | Unresolved condition argument of express#Router |
| 199 | `EXPRESS-013` | [src/routes/intake.ts:83](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L83) | Unresolved condition argument of express#Router |
| 200 | `EXPRESS-013` | [src/routes/intake.ts:108](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L108) | Unresolved condition argument of express#Router |
| 201 | `EXPRESS-013` | [src/routes/intake.ts:111](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L111) | Unresolved condition argument of express#Router |
| 202 | `EXPRESS-013` | [src/routes/intake.ts:123](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L123) | Unresolved condition argument of express#Router |
| 203 | `EXPRESS-013` | [src/routes/intake.ts:136](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L136) | A condition decides whether express#Router runs |
| 204 | `EXPRESS-013` | [src/routes/intake.ts:141](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L141) | A condition decides whether express#Router runs |
| 205 | `EXPRESS-013` | [src/routes/intake.ts:155](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L155) | Unresolved condition argument of express#Router |
| 206 | `EXPRESS-013` | [src/routes/intake.ts:161](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L161) | Unresolved condition argument of express#Router |
| 207 | `EXPRESS-013` | [src/routes/intake.ts:176](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L176) | Unresolved condition argument of express#Router |
| 208 | `EXPRESS-013` | [src/routes/intake.ts:180](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L180) | Unresolved condition argument of express#Router |
| 209 | `EXPRESS-013` | [src/routes/intake.ts:191](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L191) | Unresolved condition argument of express#Router |
| 210 | `EXPRESS-013` | [src/routes/intake.ts:198](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L198) | Unresolved condition argument of express#Router |
| 211 | `EXPRESS-013` | [src/routes/intake.ts:214](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L214) | Unresolved condition argument of express#Router |
| 212 | `EXPRESS-013` | [src/routes/intake.ts:223](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L223) | Unresolved condition argument of express#Router |
| 213 | `EXPRESS-013` | [src/routes/intake.ts:235](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L235) | Unresolved condition argument of express#Router |
| 214 | `EXPRESS-013` | [src/routes/intake.ts:246](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L246) | Unresolved condition argument of express#Router |
| 215 | `EXPRESS-013` | [src/routes/intake.ts:256](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L256) | Unresolved condition argument of express#Router |
| 216 | `EXPRESS-013` | [src/routes/intake.ts:268](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L268) | Unresolved condition argument of express#Router |
| 217 | `EXPRESS-013` | [src/routes/intake.ts:283](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L283) | Unresolved condition argument of express#Router |
| 218 | `EXPRESS-013` | [src/routes/intake.ts:290](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L290) | Unresolved condition argument of express#Router |
| 219 | `EXPRESS-013` | [src/routes/intake.ts:298](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L298) | A condition decides whether express#Router runs |
| 220 | `EXPRESS-013` | [src/routes/intake.ts:300](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L300) | A condition decides whether express#Router runs |
| 221 | `EXPRESS-013` | [src/routes/intake.ts:303](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L303) | A condition decides whether express#Router runs |
| 222 | `EXPRESS-013` | [src/routes/intake.ts:304](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L304) | Unresolved condition argument of express#Router |
| 223 | `EXPRESS-013` | [src/routes/intake.ts:310](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L310) | Unresolved condition argument of express#Router |
| 224 | `EXPRESS-013` | [src/routes/intake.ts:314](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L314) | Unresolved condition argument of express#Router |
| 225 | `EXPRESS-013` | [src/routes/intake.ts:318](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L318) | Unresolved condition argument of express#Router |
| 226 | `EXPRESS-013` | [src/routes/intake.ts:329](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L329) | A condition decides whether express#Router runs |
| 227 | `EXPRESS-013` | [src/routes/intake.ts:335](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L335) | Unresolved condition argument of express#Router |
| 228 | `EXPRESS-013` | [src/routes/internal.ts:76](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/internal.ts#L76) | Unresolved condition argument of express#Router |
| 229 | `EXPRESS-013` | [src/routes/internal.ts:83](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/internal.ts#L83) | Unresolved condition argument of express#Router |
| 230 | `EXPRESS-013` | [src/routes/internal.ts:119](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/internal.ts#L119) | Unresolved condition argument of express#Router |
| 231 | `EXPRESS-013` | [src/routes/internal.ts:129](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/internal.ts#L129) | Unresolved condition argument of express#Router |
| 232 | `EXPRESS-013` | [src/routes/internal.ts:134](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/internal.ts#L134) | Unresolved condition argument of express#Router |
| 233 | `EXPRESS-013` | [src/routes/internal.ts:145](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/internal.ts#L145) | A condition decides whether express#Router runs |
| 234 | `EXPRESS-013` | [src/routes/internal.ts:149](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/internal.ts#L149) | Unresolved condition argument of express#Router |
| 235 | `EXPRESS-013` | [src/routes/internal.ts:158](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/internal.ts#L158) | Unresolved condition argument of express#Router |
| 236 | `EXPRESS-013` | [src/routes/internal.ts:167](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/internal.ts#L167) | Unresolved condition argument of express#Router |
| 237 | `EXPRESS-013` | [src/routes/internal.ts:175](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/internal.ts#L175) | Unresolved condition argument of express#Router |
| 238 | `EXPRESS-013` | [src/routes/internal.ts:183](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/internal.ts#L183) | Unresolved condition argument of express#Router |
| 239 | `EXPRESS-013` | [src/routes/internal.ts:193](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/internal.ts#L193) | Unresolved condition argument of express#Router |
| 240 | `EXPRESS-013` | [src/routes/internal.ts:208](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/internal.ts#L208) | Unresolved condition argument of express#Router |
| 241 | `EXPRESS-013` | [src/routes/offline.ts:98](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/offline.ts#L98) | Unresolved condition argument of express#Router |
| 242 | `EXPRESS-013` | [src/routes/pages.ts:772](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/pages.ts#L772) | Unresolved condition argument of express#Router |
| 243 | `EXPRESS-013` | [src/routes/pages.ts:846](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/pages.ts#L846) | Unresolved condition argument of express#Router |
| 244 | `EXPRESS-013` | [src/routes/pages.ts:963](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/pages.ts#L963) | Unresolved condition argument of express#Router |
| 245 | `EXPRESS-013` | [src/routes/pages.ts:974](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/pages.ts#L974) | A condition decides whether express#Router runs |
| 246 | `EXPRESS-013` | [src/routes/pages.ts:1151](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/pages.ts#L1151) | Unresolved condition argument of express#Router |
| 247 | `EXPRESS-013` | [src/routes/pages.ts:1186](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/pages.ts#L1186) | Unresolved condition argument of express#Router |
| 248 | `EXPRESS-013` | [src/routes/sync.ts:114](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/sync.ts#L114) | A condition decides whether express#Router runs |
| 249 | `EXPRESS-013` | [src/routes/sync.ts:119](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/sync.ts#L119) | A condition decides whether express#Router runs |
| 250 | `EXPRESS-014` | [src/routes/pages.ts:95](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/pages.ts#L95) | Unresolved argument of express#Router |
| 251 | `EXPRESS-015` | [src/routes/intake.ts:146](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/intake.ts#L146) | Unresolved argument of express#Router |
| 252 | `EXPRESS-021` | [src/routes/pages.ts:95](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/pages.ts#L95) | Unresolved argument of express#Router |
| 253 | `EXPRESS-022` | [src/routes/claim.ts:75](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L75) | Unresolved argument of express#Router |
| 254 | `EXPRESS-022` | [src/routes/claim.ts:123](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L123) | Unresolved argument of express#Router |
| 255 | `EXPRESS-022` | [src/routes/claim.ts:147](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L147) | Unresolved argument of express#Router |
| 256 | `EXPRESS-022` | [src/routes/claim.ts:173](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L173) | Unresolved argument of express#Router |
| 257 | `EXPRESS-022` | [src/routes/claim.ts:181](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L181) | Unresolved argument of express#Router |
| 258 | `EXPRESS-022` | [src/routes/claim.ts:201](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L201) | Unresolved argument of express#Router |
| 259 | `EXPRESS-022` | [src/routes/claim.ts:224](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L224) | Unresolved argument of express#Router |
| 260 | `EXPRESS-022` | [src/routes/claim.ts:251](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L251) | Unresolved argument of express#Router |
| 261 | `EXPRESS-022` | [src/routes/claim.ts:252](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L252) | Unresolved argument of express#Router |
| 262 | `EXPRESS-022` | [src/routes/claim.ts:253](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L253) | Unresolved argument of express#Router |
| 263 | `EXPRESS-022` | [src/routes/claim.ts:255](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L255) | Unresolved argument of express#Router |
| 264 | `EXPRESS-022` | [src/routes/claim.ts:309](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L309) | Unresolved argument of express#Router |
| 265 | `EXPRESS-022` | [src/routes/claim.ts:310](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L310) | Unresolved argument of express#Router |
| 266 | `EXPRESS-022` | [src/routes/claim.ts:311](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L311) | Unresolved argument of express#Router |
| 267 | `EXPRESS-022` | [src/routes/claim.ts:312](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L312) | Unresolved argument of express#Router |
| 268 | `EXPRESS-022` | [src/routes/claim.ts:314](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/claim.ts#L314) | Unresolved argument of express#Router |
| 269 | `EXPRESS-022` | [src/routes/pages.ts:544](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/pages.ts#L544) | Unresolved argument of express#Router |
| 270 | `EXPRESS-022` | [src/routes/pages.ts:761](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/pages.ts#L761) | Unresolved argument of express#Router |
| 271 | `MULTER-004` | [src/routes/contributor-api.ts:82](https://github.com/a-digital-arts-institute/adai-v1/blob/d5c4d5c11fe308d17905d1331555c6af72871f2a/src/routes/contributor-api.ts#L82) | Cannot verify multer#default limits.fileSize |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 295 | 266 | 30 |
| `multer` | 2.4.0 | 0 | 8 | 1 | 0 |
| `@aws-sdk/client-s3` | 3.1045.0 | 0 | 2 | 4 | 2 |
| `@anthropic-ai/sdk` | 0.98.0, 0.98.1 | 0 | 0 | 0 | 4 |
| `playwright` | 1.63.0 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **306** | **271** | **36** |

<details>
<summary>Results by rule (29 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 0 | 2 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 2 |
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 2 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 2 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 1 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 2 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 89 | 1 | 2 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 82 | 40 | 0 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 204 | 9 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 1 | 0 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 6 | 0 | 19 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 2 | 0 | 0 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 113 | 18 | 0 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.98.0, 0.98.1 (rules cover 1.x).
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 8 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@google/genai`, `@shards-lang/crsqlite`, `@types/express`, `@types/multer`, `@types/node`, `marked`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/a-digital-arts-institute/adai-v1.git
cd adai-v1
git checkout d5c4d5c11fe308d17905d1331555c6af72871f2a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

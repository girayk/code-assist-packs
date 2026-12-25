# cjy93/ThreadMap

The scan reported no problems. 251 of the 2,128 checks stayed open.

| | |
|---|---|
| Project | [cjy93/ThreadMap](https://github.com/cjy93/ThreadMap) |
| Commit | [`463e404`](https://github.com/cjy93/ThreadMap/tree/463e4047db4488181840243de259036e1ea63d3e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 209 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,128 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 703 | The code follows the rule |
| Open | 251 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,174 | The rule does not concern this place or the installed version |
| **Total** | **2,128** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cjy93__ThreadMap.csv](cjy93__ThreadMap.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The code may not run | 58 | It depends on a condition that the source does not settle. |
| The call cannot be followed | 58 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| An export or result cannot be read | 57 | Another function builds it. |
| A value cannot be read with certainty | 56 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 16 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 6 | It comes from other components or from a condition. |
| **Total** | **251** | |

<details>
<summary>All 251 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/server/storage.ts:69](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/storage.ts#L69) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/server/storage.ts:74](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/storage.ts#L74) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/server/storage.ts:84](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/storage.ts#L84) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 4 | `AWS-S3-004` | [src/server/storage.ts:87](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/storage.ts#L87) | Cannot verify @aws-sdk/client-s3#HeadBucketCommand Bucket |
| 5 | `AWS-S3-005` | [src/server/storage.ts:69](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/storage.ts#L69) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 6 | `AWS-S3-005` | [src/server/storage.ts:74](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/storage.ts#L74) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 7 | `AWS-S3-005` | [src/server/storage.ts:84](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/storage.ts#L84) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 8 | `BETTER-AUTH-004` | [src/server/auth.ts:17](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/auth.ts#L17) | Cannot verify better-auth#betterAuth secret |
| 9 | `DRIZZLE-005` | [src/server/ai/pipeline.ts:230](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ai/pipeline.ts#L230) | Unresolved argument of drizzle-orm#sql.join |
| 10 | `DRIZZLE-005` | [src/server/ai/pipeline.ts:383](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ai/pipeline.ts#L383) | Unresolved argument of drizzle-orm#sql.join |
| 11 | `DRIZZLE-005` | [src/server/ai/pipeline.ts:429](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ai/pipeline.ts#L429) | Unresolved argument of drizzle-orm#sql.join |
| 12 | `DRIZZLE-005` | [src/server/ai/pipeline.ts:438](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ai/pipeline.ts#L438) | Unresolved argument of drizzle-orm#sql.join |
| 13 | `DRIZZLE-005` | [src/server/ai/pipeline.ts:452](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ai/pipeline.ts#L452) | Unresolved argument of drizzle-orm#sql.join |
| 14 | `DRIZZLE-005` | [src/server/ai/pipeline.ts:782](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ai/pipeline.ts#L782) | Unresolved argument of drizzle-orm#sql.join |
| 15 | `DRIZZLE-005` | [src/server/ai/pipeline.ts:903](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ai/pipeline.ts#L903) | Unresolved argument of drizzle-orm#sql.join |
| 16 | `DRIZZLE-005` | [src/server/ai/pipeline.ts:1079](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ai/pipeline.ts#L1079) | Unresolved argument of drizzle-orm#sql.join |
| 17 | `DRIZZLE-005` | [src/server/ai/pipeline.ts:1616](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ai/pipeline.ts#L1616) | Unresolved argument of drizzle-orm#sql.join |
| 18 | `DRIZZLE-005` | [src/server/api/ask.ts:178](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/api/ask.ts#L178) | Unresolved argument of drizzle-orm#sql.join |
| 19 | `DRIZZLE-005` | [src/server/api/ask.ts:192](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/api/ask.ts#L192) | Unresolved argument of drizzle-orm#sql.join |
| 20 | `DRIZZLE-005` | [src/server/api/ask.ts:196](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/api/ask.ts#L196) | Unresolved argument of drizzle-orm#sql.join |
| 21 | `DRIZZLE-005` | [src/server/api/ask.ts:347](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/api/ask.ts#L347) | A condition decides whether drizzle-orm#sql.join runs |
| 22 | `DRIZZLE-005` | [src/server/api/ask.ts:355](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/api/ask.ts#L355) | A condition decides whether drizzle-orm#sql.join runs |
| 23 | `DRIZZLE-005` | [src/server/api/ask.ts:358](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/api/ask.ts#L358) | A condition decides whether drizzle-orm#sql.join runs |
| 24 | `DRIZZLE-005` | [src/server/api/ask.ts:359](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/api/ask.ts#L359) | A condition decides whether drizzle-orm#sql.join runs |
| 25 | `DRIZZLE-005` | [src/server/api/connector.ts:228](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/api/connector.ts#L228) | A condition decides whether drizzle-orm#sql.join runs |
| 26 | `DRIZZLE-005` | [src/server/api/service.ts:52](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/api/service.ts#L52) | A condition decides whether drizzle-orm#sql.join runs |
| 27 | `DRIZZLE-005` | [src/server/api/service.ts:240](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/api/service.ts#L240) | A condition decides whether drizzle-orm#sql.join runs |
| 28 | `DRIZZLE-005` | [src/server/api/service.ts:340](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/api/service.ts#L340) | A condition decides whether drizzle-orm#sql.join runs |
| 29 | `DRIZZLE-005` | [src/server/api/service.ts:351](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/api/service.ts#L351) | A condition decides whether drizzle-orm#sql.join runs |
| 30 | `DRIZZLE-005` | [src/server/api/service.ts:727](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/api/service.ts#L727) | Unresolved argument of drizzle-orm#sql.join |
| 31 | `DRIZZLE-005` | [src/server/api/studymap.ts:79](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/api/studymap.ts#L79) | Unresolved argument of drizzle-orm#sql.join |
| 32 | `DRIZZLE-005` | [src/server/api/studymap.ts:133](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/api/studymap.ts#L133) | A condition decides whether drizzle-orm#sql.join runs |
| 33 | `DRIZZLE-005` | [src/server/graph/content.ts:77](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/graph/content.ts#L77) | A condition decides whether drizzle-orm#sql.join runs |
| 34 | `DRIZZLE-005` | [src/server/graph/counts.ts:87](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/graph/counts.ts#L87) | Unresolved argument of drizzle-orm#sql.join |
| 35 | `DRIZZLE-005` | [src/server/graph/filters.ts:99](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/graph/filters.ts#L99) | Unresolved argument of drizzle-orm#sql.join |
| 36 | `DRIZZLE-005` | [src/server/graph/filters.ts:105](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/graph/filters.ts#L105) | Unresolved argument of drizzle-orm#sql.join |
| 37 | `DRIZZLE-005` | [src/server/graph/filters.ts:120](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/graph/filters.ts#L120) | A condition decides whether drizzle-orm#sql.join runs |
| 38 | `DRIZZLE-005` | [src/server/graph/filters.ts:134](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/graph/filters.ts#L134) | Unresolved argument of drizzle-orm#sql.join |
| 39 | `DRIZZLE-005` | [src/server/review.ts:87](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/review.ts#L87) | A condition decides whether drizzle-orm#sql.join runs |
| 40 | `DRIZZLE-005` | [src/server/review.ts:108](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/review.ts#L108) | A condition decides whether drizzle-orm#sql.join runs |
| 41 | `DRIZZLE-005` | [src/server/review.ts:130](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/review.ts#L130) | A condition decides whether drizzle-orm#sql.join runs |
| 42 | `DRIZZLE-005` | [src/server/workspace.ts:202](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/workspace.ts#L202) | Unresolved argument of drizzle-orm#sql.join |
| 43 | `DRIZZLE-005` | [src/server/workspace.ts:203](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/workspace.ts#L203) | Unresolved argument of drizzle-orm#sql.join |
| 44 | `DRIZZLE-005` | [tests/collapse-levels.test.ts:57](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/tests/collapse-levels.test.ts#L57) | Unresolved argument of drizzle-orm#sql.join |
| 45 | `DRIZZLE-005` | [tests/filler-thread.test.ts:51](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/tests/filler-thread.test.ts#L51) | Unresolved argument of drizzle-orm#sql.join |
| 46 | `DRIZZLE-005` | [tests/rebuild-fresh.test.ts:40](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/tests/rebuild-fresh.test.ts#L40) | Unresolved argument of drizzle-orm#sql.join |
| 47 | `DRIZZLE-005` | [tests/reread-chat.test.ts:40](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/tests/reread-chat.test.ts#L40) | Unresolved argument of drizzle-orm#sql.join |
| 48 | `DRIZZLE-008` | [src/server/ai/pipeline.ts:469](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ai/pipeline.ts#L469) | Unresolved argument of drizzle-orm#sql.raw |
| 49 | `DRIZZLE-008` | [src/server/graph/filters.ts:79](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/graph/filters.ts#L79) | Unresolved argument of drizzle-orm#sql.raw |
| 50 | `DRIZZLE-008` | [src/server/graph/filters.ts:83](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/graph/filters.ts#L83) | Unresolved argument of drizzle-orm#sql.raw |
| 51 | `DRIZZLE-008` | [tests/small-talk-rule.test.ts:55](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/tests/small-talk-rule.test.ts#L55) | Unresolved argument of drizzle-orm#sql.raw |
| 52 | `DRIZZLE-008` | [tests/small-talk-rule.test.ts:66](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/tests/small-talk-rule.test.ts#L66) | Unresolved argument of drizzle-orm#sql.raw |
| 53 | `NEXT-ACTION-001` | [src/fixtures/load.ts:16](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/fixtures/load.ts#L16) | Conditional module reachability |
| 54 | `NEXT-ACTION-001` | [src/fixtures/load.ts:20](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/fixtures/load.ts#L20) | Conditional module reachability |
| 55 | `NEXT-ACTION-001` | [src/fixtures/load.ts:24](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/fixtures/load.ts#L24) | Conditional module reachability |
| 56 | `NEXT-ACTION-001` | [src/fixtures/model.ts:16](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/fixtures/model.ts#L16) | Conditional module reachability |
| 57 | `NEXT-ACTION-001` | [src/fixtures/source.ts:12](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/fixtures/source.ts#L12) | Conditional module reachability |
| 58 | `NEXT-ACTION-001` | [src/fixtures/source.ts:21](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/fixtures/source.ts#L21) | Conditional module reachability |
| 59 | `NEXT-ACTION-001` | [src/fixtures/source.ts:29](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/fixtures/source.ts#L29) | Conditional module reachability |
| 60 | `NEXT-ACTION-001` | [src/fixtures/source.ts:47](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/fixtures/source.ts#L47) | Conditional module reachability |
| 61 | `NEXT-ACTION-001` | [src/server/ai/drain.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ai/drain.ts#L7) | Conditional module reachability |
| 62 | `NEXT-ACTION-001` | [src/server/demo.ts:11](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/demo.ts#L11) | Conditional module reachability |
| 63 | `NEXT-ACTION-001` | [src/server/demo.ts:30](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/demo.ts#L30) | Conditional module reachability |
| 64 | `NEXT-ACTION-001` | [src/server/ingest/ingest.ts:53](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/ingest.ts#L53) | Conditional module reachability |
| 65 | `NEXT-ACTION-001` | [src/server/ingest/ingest.ts:55](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/ingest.ts#L55) | Conditional module reachability |
| 66 | `NEXT-ACTION-001` | [src/server/ingest/ingest.ts:65](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/ingest.ts#L65) | Conditional module reachability |
| 67 | `NEXT-ACTION-001` | [src/server/ingest/ingest.ts:91](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/ingest.ts#L91) | Conditional module reachability |
| 68 | `NEXT-ACTION-001` | [src/server/ingest/ingest.ts:92](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/ingest.ts#L92) | Conditional module reachability |
| 69 | `NEXT-ACTION-001` | [src/server/ingest/ingest.ts:161](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/ingest.ts#L161) | Conditional module reachability |
| 70 | `NEXT-ACTION-001` | [src/server/ingest/ingest.ts:345](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/ingest.ts#L345) | Conditional module reachability |
| 71 | `NEXT-ACTION-001` | [src/server/ingest/ingest.ts:771](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/ingest.ts#L771) | Conditional module reachability |
| 72 | `NEXT-ACTION-001` | [src/server/ingest/ingest.ts:782](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/ingest.ts#L782) | Conditional module reachability |
| 73 | `NEXT-ACTION-001` | [src/server/ingest/ingest.ts:820](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/ingest.ts#L820) | Conditional module reachability |
| 74 | `NEXT-ACTION-001` | [src/server/ingest/native.ts:53](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/native.ts#L53) | Conditional module reachability |
| 75 | `NEXT-ACTION-001` | [src/server/ingest/normalize.ts:15](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/normalize.ts#L15) | Conditional module reachability |
| 76 | `NEXT-ACTION-001` | [src/server/ingest/normalize.ts:31](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/normalize.ts#L31) | Conditional module reachability |
| 77 | `NEXT-ACTION-001` | [src/server/ingest/normalize.ts:32](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/normalize.ts#L32) | Conditional module reachability |
| 78 | `NEXT-ACTION-001` | [src/server/ingest/normalize.ts:35](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/normalize.ts#L35) | Conditional module reachability |
| 79 | `NEXT-ACTION-001` | [src/server/ingest/normalize.ts:128](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/normalize.ts#L128) | Conditional module reachability |
| 80 | `NEXT-ACTION-001` | [src/server/ingest/normalize.ts:255](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/normalize.ts#L255) | Conditional module reachability |
| 81 | `NEXT-ACTION-001` | [src/server/ingest/normalize.ts:299](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/normalize.ts#L299) | Conditional module reachability |
| 82 | `NEXT-CACHE-001` | [src/fixtures/load.ts:16](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/fixtures/load.ts#L16) | Conditional module reachability |
| 83 | `NEXT-CACHE-001` | [src/fixtures/load.ts:20](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/fixtures/load.ts#L20) | Conditional module reachability |
| 84 | `NEXT-CACHE-001` | [src/fixtures/load.ts:24](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/fixtures/load.ts#L24) | Conditional module reachability |
| 85 | `NEXT-CACHE-001` | [src/fixtures/model.ts:16](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/fixtures/model.ts#L16) | Conditional module reachability |
| 86 | `NEXT-CACHE-001` | [src/fixtures/source.ts:12](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/fixtures/source.ts#L12) | Conditional module reachability |
| 87 | `NEXT-CACHE-001` | [src/fixtures/source.ts:21](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/fixtures/source.ts#L21) | Conditional module reachability |
| 88 | `NEXT-CACHE-001` | [src/fixtures/source.ts:29](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/fixtures/source.ts#L29) | Conditional module reachability |
| 89 | `NEXT-CACHE-001` | [src/fixtures/source.ts:47](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/fixtures/source.ts#L47) | Conditional module reachability |
| 90 | `NEXT-CACHE-001` | [src/server/ai/drain.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ai/drain.ts#L7) | Conditional module reachability |
| 91 | `NEXT-CACHE-001` | [src/server/demo.ts:11](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/demo.ts#L11) | Conditional module reachability |
| 92 | `NEXT-CACHE-001` | [src/server/demo.ts:30](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/demo.ts#L30) | Conditional module reachability |
| 93 | `NEXT-CACHE-001` | [src/server/ingest/ingest.ts:53](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/ingest.ts#L53) | Conditional module reachability |
| 94 | `NEXT-CACHE-001` | [src/server/ingest/ingest.ts:55](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/ingest.ts#L55) | Conditional module reachability |
| 95 | `NEXT-CACHE-001` | [src/server/ingest/ingest.ts:65](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/ingest.ts#L65) | Conditional module reachability |
| 96 | `NEXT-CACHE-001` | [src/server/ingest/ingest.ts:91](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/ingest.ts#L91) | Conditional module reachability |
| 97 | `NEXT-CACHE-001` | [src/server/ingest/ingest.ts:92](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/ingest.ts#L92) | Conditional module reachability |
| 98 | `NEXT-CACHE-001` | [src/server/ingest/ingest.ts:161](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/ingest.ts#L161) | Conditional module reachability |
| 99 | `NEXT-CACHE-001` | [src/server/ingest/ingest.ts:345](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/ingest.ts#L345) | Conditional module reachability |
| 100 | `NEXT-CACHE-001` | [src/server/ingest/ingest.ts:771](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/ingest.ts#L771) | Conditional module reachability |
| 101 | `NEXT-CACHE-001` | [src/server/ingest/ingest.ts:782](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/ingest.ts#L782) | Conditional module reachability |
| 102 | `NEXT-CACHE-001` | [src/server/ingest/ingest.ts:820](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/ingest.ts#L820) | Conditional module reachability |
| 103 | `NEXT-CACHE-001` | [src/server/ingest/native.ts:53](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/native.ts#L53) | Conditional module reachability |
| 104 | `NEXT-CACHE-001` | [src/server/ingest/normalize.ts:15](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/normalize.ts#L15) | Conditional module reachability |
| 105 | `NEXT-CACHE-001` | [src/server/ingest/normalize.ts:31](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/normalize.ts#L31) | Conditional module reachability |
| 106 | `NEXT-CACHE-001` | [src/server/ingest/normalize.ts:32](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/normalize.ts#L32) | Conditional module reachability |
| 107 | `NEXT-CACHE-001` | [src/server/ingest/normalize.ts:35](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/normalize.ts#L35) | Conditional module reachability |
| 108 | `NEXT-CACHE-001` | [src/server/ingest/normalize.ts:128](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/normalize.ts#L128) | Conditional module reachability |
| 109 | `NEXT-CACHE-001` | [src/server/ingest/normalize.ts:255](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/normalize.ts#L255) | Conditional module reachability |
| 110 | `NEXT-CACHE-001` | [src/server/ingest/normalize.ts:299](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ingest/normalize.ts#L299) | Conditional module reachability |
| 111 | `NEXT-FETCH-001` | [src/app/app/page.tsx:1](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/app/page.tsx#L1) | Unresolved nested view calls |
| 112 | `NEXT-FETCH-001` | [src/app/chats/\[chatId\]/messages/\[messageId\]/page.tsx:1](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/chats/%5BchatId%5D/messages/%5BmessageId%5D/page.tsx#L1) | Unresolved nested view calls |
| 113 | `NEXT-FETCH-001` | [src/app/page.tsx:1](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/page.tsx#L1) | Unresolved nested view calls |
| 114 | `NEXT-HANDLER-001` | [src/app/api/attachments/\[id\]/content/route.ts:8](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/attachments/%5Bid%5D/content/route.ts#L8) | Unresolved result flow for GET |
| 115 | `NEXT-HANDLER-001` | [src/app/api/attachments/\[id\]/preview/route.ts:8](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/attachments/%5Bid%5D/preview/route.ts#L8) | Unresolved result flow for GET |
| 116 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:6](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/auth/%5B...all%5D/route.ts#L6) | Unresolved result flow for GET |
| 117 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:6](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/auth/%5B...all%5D/route.ts#L6) | Unresolved result flow for POST |
| 118 | `NEXT-HANDLER-001` | [src/app/api/chats/\[id\]/avatar/route.ts:8](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/chats/%5Bid%5D/avatar/route.ts#L8) | Unresolved result flow for GET |
| 119 | `NEXT-HANDLER-001` | [src/app/api/connect/start/route.ts:12](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/connect/start/route.ts#L12) | Unresolved result flow for POST |
| 120 | `NEXT-HANDLER-001` | [src/app/api/events/route.ts:9](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/events/route.ts#L9) | Unresolved result flow for GET |
| 121 | `NEXT-HANDLER-001` | [src/app/api/health/ready/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/health/ready/route.ts#L7) | Unresolved result flow for GET |
| 122 | `NEXT-HANDLER-001` | [src/app/api/view/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/view/route.ts#L7) | Unresolved result flow for GET |
| 123 | `NEXT-HANDLER-001` | [src/app/api/whatsapp/qr/route.ts:9](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/whatsapp/qr/route.ts#L9) | Unresolved result flow for GET |
| 124 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 125 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 126 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for GET |
| 127 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for GET |
| 128 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 129 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 130 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for GET |
| 131 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 132 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for GET |
| 133 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for GET |
| 134 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 135 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 136 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for GET |
| 137 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for DELETE |
| 138 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 139 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for GET |
| 140 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 141 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for GET |
| 142 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for PUT |
| 143 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for GET |
| 144 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 145 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for GET |
| 146 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 147 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for GET |
| 148 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for GET |
| 149 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 150 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for GET |
| 151 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 152 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for GET |
| 153 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 154 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for PATCH |
| 155 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 156 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 157 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for GET |
| 158 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 159 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 160 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for GET |
| 161 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for GET |
| 162 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for PATCH |
| 163 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 164 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for GET |
| 165 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 166 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 167 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 168 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for POST |
| 169 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for PUT |
| 170 | `NEXT-HANDLER-001` | [src/server/http.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/http.ts#L34) | Unresolved result flow for GET |
| 171 | `NEXT-ISR-001` | [src/app/api/account/delete/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/account/delete/route.ts#L7) | Unsupported invocation path |
| 172 | `NEXT-ISR-001` | [src/app/api/ask/answer/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/ask/answer/route.ts#L7) | Unsupported invocation path |
| 173 | `NEXT-ISR-001` | [src/app/api/ask/late/\[id\]/route.ts:8](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/ask/late/%5Bid%5D/route.ts#L8) | Unsupported invocation path |
| 174 | `NEXT-ISR-001` | [src/app/api/ask/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/ask/route.ts#L7) | Unsupported invocation path |
| 175 | `NEXT-ISR-001` | [src/app/api/attachments/\[id\]/content/route.ts:8](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/attachments/%5Bid%5D/content/route.ts#L8) | Unsupported invocation path |
| 176 | `NEXT-ISR-001` | [src/app/api/attachments/\[id\]/fetch/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/attachments/%5Bid%5D/fetch/route.ts#L7) | Unsupported invocation path |
| 177 | `NEXT-ISR-001` | [src/app/api/attachments/\[id\]/preview/route.ts:8](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/attachments/%5Bid%5D/preview/route.ts#L8) | Unsupported invocation path |
| 178 | `NEXT-ISR-001` | [src/app/api/auth/\[...all\]/route.ts:12](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/auth/%5B...all%5D/route.ts#L12) | Unresolved invocation target |
| 179 | `NEXT-ISR-001` | [src/app/api/auth/\[...all\]/route.ts:13](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/auth/%5B...all%5D/route.ts#L13) | Unresolved invocation target |
| 180 | `NEXT-ISR-001` | [src/app/api/chats/\[id\]/avatar/route.ts:8](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/chats/%5Bid%5D/avatar/route.ts#L8) | Unsupported invocation path |
| 181 | `NEXT-ISR-001` | [src/app/api/chats/\[id\]/bulk-preview/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/chats/%5Bid%5D/bulk-preview/route.ts#L7) | Unsupported invocation path |
| 182 | `NEXT-ISR-001` | [src/app/api/chats/\[id\]/days/route.ts:8](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/chats/%5Bid%5D/days/route.ts#L8) | Unsupported invocation path |
| 183 | `NEXT-ISR-001` | [src/app/api/chats/\[id\]/history/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/chats/%5Bid%5D/history/route.ts#L7) | Unsupported invocation path |
| 184 | `NEXT-ISR-001` | [src/app/api/chats/\[id\]/map/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/chats/%5Bid%5D/map/route.ts#L7) | Unsupported invocation path |
| 185 | `NEXT-ISR-001` | [src/app/api/chats/\[id\]/nodes/\[nodeId\]/content/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/chats/%5Bid%5D/nodes/%5BnodeId%5D/content/route.ts#L7) | Unsupported invocation path |
| 186 | `NEXT-ISR-001` | [src/app/api/chats/\[id\]/rebuild/route.ts:9](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/chats/%5Bid%5D/rebuild/route.ts#L9) | Unsupported invocation path |
| 187 | `NEXT-ISR-001` | [src/app/api/chats/\[id\]/refresh/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/chats/%5Bid%5D/refresh/route.ts#L7) | Unsupported invocation path |
| 188 | `NEXT-ISR-001` | [src/app/api/chats/\[id\]/resources/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/chats/%5Bid%5D/resources/route.ts#L7) | Unsupported invocation path |
| 189 | `NEXT-ISR-001` | [src/app/api/chats/\[id\]/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/chats/%5Bid%5D/route.ts#L7) | Unsupported invocation path |
| 190 | `NEXT-ISR-001` | [src/app/api/chats/\[id\]/side-map/route.ts:8](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/chats/%5Bid%5D/side-map/route.ts#L8) | Unsupported invocation path |
| 191 | `NEXT-ISR-001` | [src/app/api/chats/\[id\]/small-talk/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/chats/%5Bid%5D/small-talk/route.ts#L7) | Unsupported invocation path |
| 192 | `NEXT-ISR-001` | [src/app/api/chats/\[id\]/unopen/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/chats/%5Bid%5D/unopen/route.ts#L7) | Unsupported invocation path |
| 193 | `NEXT-ISR-001` | [src/app/api/chats/\[id\]/view-preferences/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/chats/%5Bid%5D/view-preferences/route.ts#L7) | Unsupported invocation path |
| 194 | `NEXT-ISR-001` | [src/app/api/chats/\[id\]/view-preferences/route.ts:8](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/chats/%5Bid%5D/view-preferences/route.ts#L8) | Unsupported invocation path |
| 195 | `NEXT-ISR-001` | [src/app/api/chats/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/chats/route.ts#L7) | Unsupported invocation path |
| 196 | `NEXT-ISR-001` | [src/app/api/connect/start/route.ts:12](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/connect/start/route.ts#L12) | Unsupported invocation path |
| 197 | `NEXT-ISR-001` | [src/app/api/events/route.ts:9](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/events/route.ts#L9) | Unsupported invocation path |
| 198 | `NEXT-ISR-001` | [src/app/api/health/live/route.ts:3](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/health/live/route.ts#L3) | Unsupported invocation expression |
| 199 | `NEXT-ISR-001` | [src/app/api/health/ready/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/health/ready/route.ts#L7) | Unsupported invocation expression |
| 200 | `NEXT-ISR-001` | [src/app/api/jobs/\[id\]/retry/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/jobs/%5Bid%5D/retry/route.ts#L7) | Unsupported invocation path |
| 201 | `NEXT-ISR-001` | [src/app/api/jobs/\[id\]/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/jobs/%5Bid%5D/route.ts#L7) | Unsupported invocation path |
| 202 | `NEXT-ISR-001` | [src/app/api/messages/\[id\]/answers/route.ts:8](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/messages/%5Bid%5D/answers/route.ts#L8) | Unsupported invocation path |
| 203 | `NEXT-ISR-001` | [src/app/api/messages/\[id\]/chatroom/route.ts:8](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/messages/%5Bid%5D/chatroom/route.ts#L8) | Unsupported invocation path |
| 204 | `NEXT-ISR-001` | [src/app/api/messages/\[id\]/concept-map/route.ts:8](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/messages/%5Bid%5D/concept-map/route.ts#L8) | Unsupported invocation path |
| 205 | `NEXT-ISR-001` | [src/app/api/messages/\[id\]/concept-map/route.ts:10](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/messages/%5Bid%5D/concept-map/route.ts#L10) | Unsupported invocation path |
| 206 | `NEXT-ISR-001` | [src/app/api/messages/\[id\]/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/messages/%5Bid%5D/route.ts#L7) | Unsupported invocation path |
| 207 | `NEXT-ISR-001` | [src/app/api/messages/\[id\]/small-talk/route.ts:8](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/messages/%5Bid%5D/small-talk/route.ts#L8) | Unsupported invocation path |
| 208 | `NEXT-ISR-001` | [src/app/api/messages/\[id\]/trail/route.ts:8](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/messages/%5Bid%5D/trail/route.ts#L8) | Unsupported invocation path |
| 209 | `NEXT-ISR-001` | [src/app/api/messages/\[id\]/trail/route.ts:10](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/messages/%5Bid%5D/trail/route.ts#L10) | Unsupported invocation path |
| 210 | `NEXT-ISR-001` | [src/app/api/placements/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/placements/route.ts#L7) | Unsupported invocation path |
| 211 | `NEXT-ISR-001` | [src/app/api/presence/route.ts:8](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/presence/route.ts#L8) | Unsupported invocation path |
| 212 | `NEXT-ISR-001` | [src/app/api/related/\[id\]/dismiss/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/related/%5Bid%5D/dismiss/route.ts#L7) | Unsupported invocation path |
| 213 | `NEXT-ISR-001` | [src/app/api/related/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/related/route.ts#L7) | Unsupported invocation path |
| 214 | `NEXT-ISR-001` | [src/app/api/review/bulk/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/review/bulk/route.ts#L7) | Unsupported invocation path |
| 215 | `NEXT-ISR-001` | [src/app/api/review/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/review/route.ts#L7) | Unsupported invocation path |
| 216 | `NEXT-ISR-001` | [src/app/api/search/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/search/route.ts#L7) | Unsupported invocation path |
| 217 | `NEXT-ISR-001` | [src/app/api/starred/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/starred/route.ts#L7) | Unsupported invocation path |
| 218 | `NEXT-ISR-001` | [src/app/api/topics/\[id\]/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/topics/%5Bid%5D/route.ts#L7) | Unsupported invocation path |
| 219 | `NEXT-ISR-001` | [src/app/api/view/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/view/route.ts#L7) | Unresolved invocation target |
| 220 | `NEXT-ISR-001` | [src/app/api/whatsapp/avatars/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/whatsapp/avatars/route.ts#L7) | Unsupported invocation path |
| 221 | `NEXT-ISR-001` | [src/app/api/whatsapp/chats/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/whatsapp/chats/route.ts#L7) | Unsupported invocation path |
| 222 | `NEXT-ISR-001` | [src/app/api/whatsapp/disconnect/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/whatsapp/disconnect/route.ts#L7) | Unsupported invocation path |
| 223 | `NEXT-ISR-001` | [src/app/api/whatsapp/pair/route.ts:8](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/whatsapp/pair/route.ts#L8) | Unsupported invocation path |
| 224 | `NEXT-ISR-001` | [src/app/api/whatsapp/pause/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/whatsapp/pause/route.ts#L7) | Unsupported invocation path |
| 225 | `NEXT-ISR-001` | [src/app/api/whatsapp/qr/route.ts:9](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/whatsapp/qr/route.ts#L9) | Unsupported invocation path |
| 226 | `NEXT-ISR-001` | [src/app/api/whatsapp/resume/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/whatsapp/resume/route.ts#L7) | Unsupported invocation path |
| 227 | `NEXT-ISR-001` | [src/app/api/whatsapp/selections/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/whatsapp/selections/route.ts#L7) | Unsupported invocation path |
| 228 | `NEXT-ISR-001` | [src/app/api/whatsapp/status/route.ts:7](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/api/whatsapp/status/route.ts#L7) | Unsupported invocation path |
| 229 | `NEXT-RSC-001` | [src/app/app/page.tsx:1](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/app/page.tsx#L1) | Unresolved nested view calls |
| 230 | `NEXT-RSC-001` | [src/app/chats/\[chatId\]/messages/\[messageId\]/page.tsx:1](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/chats/%5BchatId%5D/messages/%5BmessageId%5D/page.tsx#L1) | Unresolved nested view calls |
| 231 | `NEXT-RSC-001` | [src/app/page.tsx:1](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/app/page.tsx#L1) | Unresolved nested view calls |
| 232 | `OPENAI-006` | [src/server/ai/provider.ts:147](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/ai/provider.ts#L147) | Cannot verify openai#default timeout |
| 233 | `PG-004` | [src/server/listen.ts:52](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/listen.ts#L52) | Unresolved condition argument of pg#default.Client |
| 234 | `PG-004` | [tests/helpers/db.ts:21](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/tests/helpers/db.ts#L21) | Unresolved condition argument of pg#default.Client |
| 235 | `PG-004` | [tests/helpers/db.ts:36](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/tests/helpers/db.ts#L36) | Unresolved condition argument of pg#default.Client |
| 236 | `PG-006` | [src/server/listen.ts:52](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/listen.ts#L52) | Unresolved argument of pg#default.Client |
| 237 | `PG-006` | [tests/helpers/db.ts:21](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/tests/helpers/db.ts#L21) | Unresolved argument of pg#default.Client |
| 238 | `PG-006` | [tests/helpers/db.ts:36](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/tests/helpers/db.ts#L36) | Unresolved argument of pg#default.Client |
| 239 | `PG-008` | [src/server/listen.ts:52](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/listen.ts#L52) | Cannot verify pg#default.Client text |
| 240 | `PG-008` | [tests/helpers/db.ts:21](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/tests/helpers/db.ts#L21) | Cannot verify pg#default.Client text |
| 241 | `PG-008` | [tests/helpers/db.ts:36](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/tests/helpers/db.ts#L36) | Cannot verify pg#default.Client text |
| 242 | `PG-010` | [src/server/listen.ts:52](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/listen.ts#L52) | Unresolved condition argument of pg#default.Client |
| 243 | `PG-010` | [tests/helpers/db.ts:21](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/tests/helpers/db.ts#L21) | Unresolved condition argument of pg#default.Client |
| 244 | `PG-010` | [tests/helpers/db.ts:36](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/tests/helpers/db.ts#L36) | Unresolved condition argument of pg#default.Client |
| 245 | `PG-011` | [src/server/listen.ts:45](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/listen.ts#L45) | Cannot verify pg#default.Client sslnegotiation |
| 246 | `PG-011` | [src/server/wa/lease.ts:26](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/server/wa/lease.ts#L26) | Cannot verify pg#default.Client sslnegotiation |
| 247 | `PG-011` | [tests/ask.test.ts:70](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/tests/ask.test.ts#L70) | Cannot verify pg#default.Client sslnegotiation |
| 248 | `PG-011` | [tests/helpers/db.ts:19](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/tests/helpers/db.ts#L19) | Cannot verify pg#default.Client sslnegotiation |
| 249 | `PG-011` | [tests/helpers/db.ts:34](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/tests/helpers/db.ts#L34) | Cannot verify pg#default.Client sslnegotiation |
| 250 | `PGBOSS-003` | [src/processes/worker.ts:91](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/processes/worker.ts#L91) | A condition decides whether pg-boss#PgBoss runs |
| 251 | `REACT-016` | [src/ui/Drawer.tsx:176](https://github.com/cjy93/ThreadMap/blob/463e4047db4488181840243de259036e1ea63d3e/src/ui/Drawer.tsx#L176) | Unresolved argument of react#useEffect |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.3 | 0 | 187 | 179 | 1,150 |
| `zod` | 4.6.7 | 0 | 178 | 0 | 0 |
| `react` | 19.3.1 | 0 | 114 | 1 | 0 |
| `vitest` | 5.0.5 | 0 | 100 | 0 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 48 | 44 | 0 |
| `pg` | 8.23.1 | 0 | 59 | 17 | 10 |
| `@aws-sdk/client-s3` | 3.1156.0 | 0 | 2 | 7 | 5 |
| `pino` | 10.4.0 | 0 | 6 | 0 | 8 |
| `pg-boss` | 12.38.0 | 0 | 5 | 1 | 0 |
| `openai` | 7.43.0 | 0 | 3 | 1 | 0 |
| `better-auth` | 1.7.12 | 0 | 1 | 1 | 1 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **703** | **251** | **1,174** |

<details>
<summary>Results by rule (84 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 4 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 3 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 4 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 45 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 39 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 5 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 3 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 29 | 502 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 60 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 29 | 502 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 4 | 0 | 10 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 3 | 2 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 5 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 1 | 57 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 1 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 58 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 7 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 104 | 3 | 2 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 58 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 61 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 5 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 0 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 1 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 8 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 5 | 3 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 5 | 3 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 3 | 5 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 8 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 5 | 3 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 5 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 1 | 0 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 5 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 5 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 6 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 1 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 8 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 1 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 2 | 0 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 1 | 0 | 0 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 1 | 0 | 0 |
| [`PGBOSS-002`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L12-L18) | 0 | 1 | 0 | 0 |
| [`PGBOSS-003`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/workers.md#L11-L16) | 0 | 0 | 1 | 0 |
| [`PGBOSS-006`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/package.json#L1-L13) | 0 | 1 | 0 | 0 |
| [`PGBOSS-007`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L149-L157) | 0 | 1 | 0 | 0 |
| [`PGBOSS-008`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L171-L179) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 2 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 2 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 2 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 2 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 2 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 2 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 2 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 35 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 10 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 63 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 99 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 44 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 14 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 41 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 79 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@playwright/test`, `@types/node`, `@types/pg`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@xyflow/react`, `baileys`, `drizzle-kit`, `esbuild`, `eslint`, `eslint-config-next`, `qrcode`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cjy93/ThreadMap.git
cd ThreadMap
git checkout 463e4047db4488181840243de259036e1ea63d3e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

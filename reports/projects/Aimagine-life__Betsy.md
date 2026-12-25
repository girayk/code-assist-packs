# Aimagine-life/Betsy

The scan reported no problems. 220 of the 793 checks stayed open.

| | |
|---|---|
| Project | [Aimagine-life/Betsy](https://github.com/Aimagine-life/Betsy), "Betsy — AI assistant companion with personality, voice, video circles, and self-learning" |
| Commit | [`3bc47e7`](https://github.com/Aimagine-life/Betsy/tree/3bc47e747ec3091806b7c5146eede7b1baaf671d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 437 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 793 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 63 | The code follows the rule |
| Open | 220 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 510 | The rule does not concern this place or the installed version |
| **Total** | **793** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Aimagine-life__Betsy.csv](Aimagine-life__Betsy.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 220 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **220** | |

<details>
<summary>All 220 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [scripts/upload-persona-assets.ts:129](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/scripts/upload-persona-assets.ts#L129) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/multi/storage/s3.ts:40](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/src/multi/storage/s3.ts#L40) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/multi/storage/s3.ts:52](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/src/multi/storage/s3.ts#L52) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 4 | `AWS-S3-004` | [src/multi/storage/s3.ts:67](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/src/multi/storage/s3.ts#L67) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 5 | `AWS-S3-004` | [src/multi/storage/s3.ts:77](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/src/multi/storage/s3.ts#L77) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 6 | `AWS-S3-005` | [scripts/upload-persona-assets.ts:129](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/scripts/upload-persona-assets.ts#L129) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 7 | `AWS-S3-005` | [src/multi/storage/s3.ts:40](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/src/multi/storage/s3.ts#L40) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 8 | `AWS-S3-005` | [src/multi/storage/s3.ts:52](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/src/multi/storage/s3.ts#L52) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 9 | `AWS-S3-005` | [src/multi/storage/s3.ts:67](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/src/multi/storage/s3.ts#L67) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 10 | `AWS-S3-005` | [src/multi/storage/s3.ts:77](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/src/multi/storage/s3.ts#L77) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 11 | `PG-002` | [tests/multi/auth/tg-link-repo.test.ts:15](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L15) | Unresolved argument of pg#Pool |
| 12 | `PG-002` | [tests/multi/auth/tg-link-repo.test.ts:25](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L25) | Unresolved argument of pg#Pool |
| 13 | `PG-002` | [tests/multi/auth/tg-link-repo.test.ts:58](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L58) | Unresolved argument of pg#Pool |
| 14 | `PG-002` | [tests/multi/auth/tg-link-repo.test.ts:74](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L74) | Unresolved argument of pg#Pool |
| 15 | `PG-002` | [tests/multi/auth/tg-link-repo.test.ts:87](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L87) | Unresolved argument of pg#Pool |
| 16 | `PG-002` | [tests/multi/db/migrate.test.ts:13](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/migrate.test.ts#L13) | Unresolved argument of pg#Pool |
| 17 | `PG-002` | [tests/multi/db/migrate.test.ts:27](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/migrate.test.ts#L27) | Unresolved argument of pg#Pool |
| 18 | `PG-002` | [tests/multi/db/migrate.test.ts:30](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/migrate.test.ts#L30) | Unresolved argument of pg#Pool |
| 19 | `PG-002` | [tests/multi/db/rls.test.ts:16](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/rls.test.ts#L16) | Unresolved argument of pg#Pool |
| 20 | `PG-002` | [tests/multi/db/rls.test.ts:25](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/rls.test.ts#L25) | Unresolved argument of pg#Pool |
| 21 | `PG-002` | [tests/multi/e2e/tg-link-flow.test.ts:94](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L94) | Unresolved argument of pg#Pool |
| 22 | `PG-002` | [tests/multi/e2e/tg-link-flow.test.ts:112](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L112) | Unresolved argument of pg#Pool |
| 23 | `PG-002` | [tests/multi/e2e/tg-link-flow.test.ts:113](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L113) | Unresolved argument of pg#Pool |
| 24 | `PG-002` | [tests/multi/e2e/tg-link-flow.test.ts:165](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L165) | Unresolved argument of pg#Pool |
| 25 | `PG-002` | [tests/multi/e2e/tg-link-flow.test.ts:206](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L206) | Unresolved argument of pg#Pool |
| 26 | `PG-002` | [tests/multi/feedback/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/feedback/repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 27 | `PG-002` | [tests/multi/feedback/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/feedback/repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 28 | `PG-002` | [tests/multi/linking/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/linking/repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 29 | `PG-002` | [tests/multi/linking/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/linking/repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 30 | `PG-002` | [tests/multi/memory/conversation-repo-embedding.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo-embedding.test.ts#L18) | Unresolved argument of pg#Pool |
| 31 | `PG-002` | [tests/multi/memory/conversation-repo-embedding.test.ts:30](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo-embedding.test.ts#L30) | Unresolved argument of pg#Pool |
| 32 | `PG-002` | [tests/multi/memory/conversation-repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 33 | `PG-002` | [tests/multi/memory/conversation-repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 34 | `PG-002` | [tests/multi/memory/facts-repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/facts-repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 35 | `PG-002` | [tests/multi/memory/facts-repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/facts-repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 36 | `PG-002` | [tests/multi/oauth/repo.test.ts:22](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/oauth/repo.test.ts#L22) | Unresolved argument of pg#Pool |
| 37 | `PG-002` | [tests/multi/oauth/repo.test.ts:35](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/oauth/repo.test.ts#L35) | Unresolved argument of pg#Pool |
| 38 | `PG-002` | [tests/multi/personas/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/personas/repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 39 | `PG-002` | [tests/multi/personas/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/personas/repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 40 | `PG-002` | [tests/multi/reminders/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/reminders/repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 41 | `PG-002` | [tests/multi/reminders/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/reminders/repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 42 | `PG-002` | [tests/multi/workspaces/repo.test.ts:17](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L17) | Unresolved argument of pg#Pool |
| 43 | `PG-002` | [tests/multi/workspaces/repo.test.ts:27](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L27) | Unresolved argument of pg#Pool |
| 44 | `PG-002` | [tests/multi/workspaces/repo.test.ts:90](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L90) | Unresolved argument of pg#Pool |
| 45 | `PG-002` | [tests/multi/workspaces/repo.test.ts:99](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L99) | Unresolved argument of pg#Pool |
| 46 | `PG-005` | [tests/multi/auth/tg-link-repo.test.ts:15](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L15) | Unresolved argument of pg#Pool |
| 47 | `PG-005` | [tests/multi/auth/tg-link-repo.test.ts:25](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L25) | Unresolved argument of pg#Pool |
| 48 | `PG-005` | [tests/multi/auth/tg-link-repo.test.ts:58](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L58) | Unresolved argument of pg#Pool |
| 49 | `PG-005` | [tests/multi/auth/tg-link-repo.test.ts:74](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L74) | Unresolved argument of pg#Pool |
| 50 | `PG-005` | [tests/multi/auth/tg-link-repo.test.ts:87](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L87) | Unresolved argument of pg#Pool |
| 51 | `PG-005` | [tests/multi/db/migrate.test.ts:13](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/migrate.test.ts#L13) | Unresolved argument of pg#Pool |
| 52 | `PG-005` | [tests/multi/db/migrate.test.ts:27](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/migrate.test.ts#L27) | Unresolved argument of pg#Pool |
| 53 | `PG-005` | [tests/multi/db/migrate.test.ts:30](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/migrate.test.ts#L30) | Unresolved argument of pg#Pool |
| 54 | `PG-005` | [tests/multi/db/rls.test.ts:16](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/rls.test.ts#L16) | Unresolved argument of pg#Pool |
| 55 | `PG-005` | [tests/multi/db/rls.test.ts:25](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/rls.test.ts#L25) | Unresolved argument of pg#Pool |
| 56 | `PG-005` | [tests/multi/e2e/tg-link-flow.test.ts:94](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L94) | Unresolved argument of pg#Pool |
| 57 | `PG-005` | [tests/multi/e2e/tg-link-flow.test.ts:112](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L112) | Unresolved argument of pg#Pool |
| 58 | `PG-005` | [tests/multi/e2e/tg-link-flow.test.ts:113](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L113) | Unresolved argument of pg#Pool |
| 59 | `PG-005` | [tests/multi/e2e/tg-link-flow.test.ts:165](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L165) | Unresolved argument of pg#Pool |
| 60 | `PG-005` | [tests/multi/e2e/tg-link-flow.test.ts:206](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L206) | Unresolved argument of pg#Pool |
| 61 | `PG-005` | [tests/multi/feedback/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/feedback/repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 62 | `PG-005` | [tests/multi/feedback/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/feedback/repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 63 | `PG-005` | [tests/multi/linking/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/linking/repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 64 | `PG-005` | [tests/multi/linking/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/linking/repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 65 | `PG-005` | [tests/multi/memory/conversation-repo-embedding.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo-embedding.test.ts#L18) | Unresolved argument of pg#Pool |
| 66 | `PG-005` | [tests/multi/memory/conversation-repo-embedding.test.ts:30](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo-embedding.test.ts#L30) | Unresolved argument of pg#Pool |
| 67 | `PG-005` | [tests/multi/memory/conversation-repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 68 | `PG-005` | [tests/multi/memory/conversation-repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 69 | `PG-005` | [tests/multi/memory/facts-repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/facts-repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 70 | `PG-005` | [tests/multi/memory/facts-repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/facts-repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 71 | `PG-005` | [tests/multi/oauth/repo.test.ts:22](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/oauth/repo.test.ts#L22) | Unresolved argument of pg#Pool |
| 72 | `PG-005` | [tests/multi/oauth/repo.test.ts:35](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/oauth/repo.test.ts#L35) | Unresolved argument of pg#Pool |
| 73 | `PG-005` | [tests/multi/personas/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/personas/repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 74 | `PG-005` | [tests/multi/personas/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/personas/repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 75 | `PG-005` | [tests/multi/reminders/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/reminders/repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 76 | `PG-005` | [tests/multi/reminders/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/reminders/repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 77 | `PG-005` | [tests/multi/workspaces/repo.test.ts:17](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L17) | Unresolved argument of pg#Pool |
| 78 | `PG-005` | [tests/multi/workspaces/repo.test.ts:27](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L27) | Unresolved argument of pg#Pool |
| 79 | `PG-005` | [tests/multi/workspaces/repo.test.ts:90](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L90) | Unresolved argument of pg#Pool |
| 80 | `PG-005` | [tests/multi/workspaces/repo.test.ts:99](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L99) | Unresolved argument of pg#Pool |
| 81 | `PG-006` | [tests/multi/auth/tg-link-repo.test.ts:15](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L15) | Unresolved argument of pg#Pool |
| 82 | `PG-006` | [tests/multi/auth/tg-link-repo.test.ts:25](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L25) | Unresolved argument of pg#Pool |
| 83 | `PG-006` | [tests/multi/auth/tg-link-repo.test.ts:58](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L58) | Unresolved argument of pg#Pool |
| 84 | `PG-006` | [tests/multi/auth/tg-link-repo.test.ts:74](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L74) | Unresolved argument of pg#Pool |
| 85 | `PG-006` | [tests/multi/auth/tg-link-repo.test.ts:87](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L87) | Unresolved argument of pg#Pool |
| 86 | `PG-006` | [tests/multi/db/migrate.test.ts:13](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/migrate.test.ts#L13) | Unresolved argument of pg#Pool |
| 87 | `PG-006` | [tests/multi/db/migrate.test.ts:27](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/migrate.test.ts#L27) | Unresolved argument of pg#Pool |
| 88 | `PG-006` | [tests/multi/db/migrate.test.ts:30](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/migrate.test.ts#L30) | Unresolved argument of pg#Pool |
| 89 | `PG-006` | [tests/multi/db/rls.test.ts:16](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/rls.test.ts#L16) | Unresolved argument of pg#Pool |
| 90 | `PG-006` | [tests/multi/db/rls.test.ts:25](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/rls.test.ts#L25) | Unresolved argument of pg#Pool |
| 91 | `PG-006` | [tests/multi/e2e/tg-link-flow.test.ts:94](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L94) | Unresolved argument of pg#Pool |
| 92 | `PG-006` | [tests/multi/e2e/tg-link-flow.test.ts:112](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L112) | Unresolved argument of pg#Pool |
| 93 | `PG-006` | [tests/multi/e2e/tg-link-flow.test.ts:113](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L113) | Unresolved argument of pg#Pool |
| 94 | `PG-006` | [tests/multi/e2e/tg-link-flow.test.ts:165](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L165) | Unresolved argument of pg#Pool |
| 95 | `PG-006` | [tests/multi/e2e/tg-link-flow.test.ts:206](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L206) | Unresolved argument of pg#Pool |
| 96 | `PG-006` | [tests/multi/feedback/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/feedback/repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 97 | `PG-006` | [tests/multi/feedback/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/feedback/repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 98 | `PG-006` | [tests/multi/linking/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/linking/repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 99 | `PG-006` | [tests/multi/linking/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/linking/repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 100 | `PG-006` | [tests/multi/memory/conversation-repo-embedding.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo-embedding.test.ts#L18) | Unresolved argument of pg#Pool |
| 101 | `PG-006` | [tests/multi/memory/conversation-repo-embedding.test.ts:30](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo-embedding.test.ts#L30) | Unresolved argument of pg#Pool |
| 102 | `PG-006` | [tests/multi/memory/conversation-repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 103 | `PG-006` | [tests/multi/memory/conversation-repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 104 | `PG-006` | [tests/multi/memory/facts-repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/facts-repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 105 | `PG-006` | [tests/multi/memory/facts-repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/facts-repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 106 | `PG-006` | [tests/multi/oauth/repo.test.ts:22](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/oauth/repo.test.ts#L22) | Unresolved argument of pg#Pool |
| 107 | `PG-006` | [tests/multi/oauth/repo.test.ts:35](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/oauth/repo.test.ts#L35) | Unresolved argument of pg#Pool |
| 108 | `PG-006` | [tests/multi/personas/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/personas/repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 109 | `PG-006` | [tests/multi/personas/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/personas/repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 110 | `PG-006` | [tests/multi/reminders/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/reminders/repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 111 | `PG-006` | [tests/multi/reminders/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/reminders/repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 112 | `PG-006` | [tests/multi/workspaces/repo.test.ts:17](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L17) | Unresolved argument of pg#Pool |
| 113 | `PG-006` | [tests/multi/workspaces/repo.test.ts:27](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L27) | Unresolved argument of pg#Pool |
| 114 | `PG-006` | [tests/multi/workspaces/repo.test.ts:90](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L90) | Unresolved argument of pg#Pool |
| 115 | `PG-006` | [tests/multi/workspaces/repo.test.ts:99](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L99) | Unresolved argument of pg#Pool |
| 116 | `PG-008` | [tests/multi/auth/tg-link-repo.test.ts:15](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L15) | Cannot verify pg#Pool text |
| 117 | `PG-008` | [tests/multi/auth/tg-link-repo.test.ts:25](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L25) | Cannot verify pg#Pool text |
| 118 | `PG-008` | [tests/multi/auth/tg-link-repo.test.ts:58](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L58) | Cannot verify pg#Pool text |
| 119 | `PG-008` | [tests/multi/auth/tg-link-repo.test.ts:74](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L74) | Cannot verify pg#Pool text |
| 120 | `PG-008` | [tests/multi/auth/tg-link-repo.test.ts:87](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L87) | Cannot verify pg#Pool text |
| 121 | `PG-008` | [tests/multi/db/migrate.test.ts:13](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/migrate.test.ts#L13) | Cannot verify pg#Pool text |
| 122 | `PG-008` | [tests/multi/db/migrate.test.ts:27](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/migrate.test.ts#L27) | Cannot verify pg#Pool text |
| 123 | `PG-008` | [tests/multi/db/migrate.test.ts:30](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/migrate.test.ts#L30) | Cannot verify pg#Pool text |
| 124 | `PG-008` | [tests/multi/db/rls.test.ts:16](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/rls.test.ts#L16) | Cannot verify pg#Pool text |
| 125 | `PG-008` | [tests/multi/db/rls.test.ts:25](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/rls.test.ts#L25) | Cannot verify pg#Pool text |
| 126 | `PG-008` | [tests/multi/e2e/tg-link-flow.test.ts:94](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L94) | Cannot verify pg#Pool text |
| 127 | `PG-008` | [tests/multi/e2e/tg-link-flow.test.ts:112](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L112) | Cannot verify pg#Pool text |
| 128 | `PG-008` | [tests/multi/e2e/tg-link-flow.test.ts:113](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L113) | Cannot verify pg#Pool text |
| 129 | `PG-008` | [tests/multi/e2e/tg-link-flow.test.ts:165](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L165) | Cannot verify pg#Pool text |
| 130 | `PG-008` | [tests/multi/e2e/tg-link-flow.test.ts:206](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L206) | Cannot verify pg#Pool text |
| 131 | `PG-008` | [tests/multi/feedback/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/feedback/repo.test.ts#L18) | Cannot verify pg#Pool text |
| 132 | `PG-008` | [tests/multi/feedback/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/feedback/repo.test.ts#L29) | Cannot verify pg#Pool text |
| 133 | `PG-008` | [tests/multi/linking/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/linking/repo.test.ts#L18) | Cannot verify pg#Pool text |
| 134 | `PG-008` | [tests/multi/linking/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/linking/repo.test.ts#L29) | Cannot verify pg#Pool text |
| 135 | `PG-008` | [tests/multi/memory/conversation-repo-embedding.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo-embedding.test.ts#L18) | Cannot verify pg#Pool text |
| 136 | `PG-008` | [tests/multi/memory/conversation-repo-embedding.test.ts:30](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo-embedding.test.ts#L30) | Cannot verify pg#Pool text |
| 137 | `PG-008` | [tests/multi/memory/conversation-repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo.test.ts#L18) | Cannot verify pg#Pool text |
| 138 | `PG-008` | [tests/multi/memory/conversation-repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo.test.ts#L29) | Cannot verify pg#Pool text |
| 139 | `PG-008` | [tests/multi/memory/facts-repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/facts-repo.test.ts#L18) | Cannot verify pg#Pool text |
| 140 | `PG-008` | [tests/multi/memory/facts-repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/facts-repo.test.ts#L29) | Cannot verify pg#Pool text |
| 141 | `PG-008` | [tests/multi/oauth/repo.test.ts:22](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/oauth/repo.test.ts#L22) | Cannot verify pg#Pool text |
| 142 | `PG-008` | [tests/multi/oauth/repo.test.ts:35](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/oauth/repo.test.ts#L35) | Cannot verify pg#Pool text |
| 143 | `PG-008` | [tests/multi/personas/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/personas/repo.test.ts#L18) | Cannot verify pg#Pool text |
| 144 | `PG-008` | [tests/multi/personas/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/personas/repo.test.ts#L29) | Cannot verify pg#Pool text |
| 145 | `PG-008` | [tests/multi/reminders/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/reminders/repo.test.ts#L18) | Cannot verify pg#Pool text |
| 146 | `PG-008` | [tests/multi/reminders/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/reminders/repo.test.ts#L29) | Cannot verify pg#Pool text |
| 147 | `PG-008` | [tests/multi/workspaces/repo.test.ts:17](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L17) | Cannot verify pg#Pool text |
| 148 | `PG-008` | [tests/multi/workspaces/repo.test.ts:27](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L27) | Cannot verify pg#Pool text |
| 149 | `PG-008` | [tests/multi/workspaces/repo.test.ts:90](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L90) | Cannot verify pg#Pool text |
| 150 | `PG-008` | [tests/multi/workspaces/repo.test.ts:99](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L99) | Cannot verify pg#Pool text |
| 151 | `PG-010` | [tests/multi/auth/tg-link-repo.test.ts:15](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L15) | Unresolved argument of pg#Pool |
| 152 | `PG-010` | [tests/multi/auth/tg-link-repo.test.ts:25](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L25) | Unresolved argument of pg#Pool |
| 153 | `PG-010` | [tests/multi/auth/tg-link-repo.test.ts:58](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L58) | Unresolved argument of pg#Pool |
| 154 | `PG-010` | [tests/multi/auth/tg-link-repo.test.ts:74](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L74) | Unresolved argument of pg#Pool |
| 155 | `PG-010` | [tests/multi/auth/tg-link-repo.test.ts:87](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L87) | Unresolved argument of pg#Pool |
| 156 | `PG-010` | [tests/multi/db/migrate.test.ts:13](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/migrate.test.ts#L13) | Unresolved argument of pg#Pool |
| 157 | `PG-010` | [tests/multi/db/migrate.test.ts:27](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/migrate.test.ts#L27) | Unresolved argument of pg#Pool |
| 158 | `PG-010` | [tests/multi/db/migrate.test.ts:30](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/migrate.test.ts#L30) | Unresolved argument of pg#Pool |
| 159 | `PG-010` | [tests/multi/db/rls.test.ts:16](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/rls.test.ts#L16) | Unresolved argument of pg#Pool |
| 160 | `PG-010` | [tests/multi/db/rls.test.ts:25](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/rls.test.ts#L25) | Unresolved argument of pg#Pool |
| 161 | `PG-010` | [tests/multi/e2e/tg-link-flow.test.ts:94](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L94) | Unresolved argument of pg#Pool |
| 162 | `PG-010` | [tests/multi/e2e/tg-link-flow.test.ts:112](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L112) | Unresolved argument of pg#Pool |
| 163 | `PG-010` | [tests/multi/e2e/tg-link-flow.test.ts:113](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L113) | Unresolved argument of pg#Pool |
| 164 | `PG-010` | [tests/multi/e2e/tg-link-flow.test.ts:165](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L165) | Unresolved argument of pg#Pool |
| 165 | `PG-010` | [tests/multi/e2e/tg-link-flow.test.ts:206](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L206) | Unresolved argument of pg#Pool |
| 166 | `PG-010` | [tests/multi/feedback/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/feedback/repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 167 | `PG-010` | [tests/multi/feedback/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/feedback/repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 168 | `PG-010` | [tests/multi/linking/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/linking/repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 169 | `PG-010` | [tests/multi/linking/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/linking/repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 170 | `PG-010` | [tests/multi/memory/conversation-repo-embedding.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo-embedding.test.ts#L18) | Unresolved argument of pg#Pool |
| 171 | `PG-010` | [tests/multi/memory/conversation-repo-embedding.test.ts:30](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo-embedding.test.ts#L30) | Unresolved argument of pg#Pool |
| 172 | `PG-010` | [tests/multi/memory/conversation-repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 173 | `PG-010` | [tests/multi/memory/conversation-repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 174 | `PG-010` | [tests/multi/memory/facts-repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/facts-repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 175 | `PG-010` | [tests/multi/memory/facts-repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/facts-repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 176 | `PG-010` | [tests/multi/oauth/repo.test.ts:22](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/oauth/repo.test.ts#L22) | Unresolved argument of pg#Pool |
| 177 | `PG-010` | [tests/multi/oauth/repo.test.ts:35](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/oauth/repo.test.ts#L35) | Unresolved argument of pg#Pool |
| 178 | `PG-010` | [tests/multi/personas/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/personas/repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 179 | `PG-010` | [tests/multi/personas/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/personas/repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 180 | `PG-010` | [tests/multi/reminders/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/reminders/repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 181 | `PG-010` | [tests/multi/reminders/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/reminders/repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 182 | `PG-010` | [tests/multi/workspaces/repo.test.ts:17](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L17) | Unresolved argument of pg#Pool |
| 183 | `PG-010` | [tests/multi/workspaces/repo.test.ts:27](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L27) | Unresolved argument of pg#Pool |
| 184 | `PG-010` | [tests/multi/workspaces/repo.test.ts:90](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L90) | Unresolved argument of pg#Pool |
| 185 | `PG-010` | [tests/multi/workspaces/repo.test.ts:99](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L99) | Unresolved argument of pg#Pool |
| 186 | `PG-019` | [tests/multi/auth/tg-link-repo.test.ts:15](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L15) | Unresolved argument of pg#Pool |
| 187 | `PG-019` | [tests/multi/auth/tg-link-repo.test.ts:25](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L25) | Unresolved argument of pg#Pool |
| 188 | `PG-019` | [tests/multi/auth/tg-link-repo.test.ts:58](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L58) | Unresolved argument of pg#Pool |
| 189 | `PG-019` | [tests/multi/auth/tg-link-repo.test.ts:74](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L74) | Unresolved argument of pg#Pool |
| 190 | `PG-019` | [tests/multi/auth/tg-link-repo.test.ts:87](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/auth/tg-link-repo.test.ts#L87) | Unresolved argument of pg#Pool |
| 191 | `PG-019` | [tests/multi/db/migrate.test.ts:13](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/migrate.test.ts#L13) | Unresolved argument of pg#Pool |
| 192 | `PG-019` | [tests/multi/db/migrate.test.ts:27](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/migrate.test.ts#L27) | Unresolved argument of pg#Pool |
| 193 | `PG-019` | [tests/multi/db/migrate.test.ts:30](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/migrate.test.ts#L30) | Unresolved argument of pg#Pool |
| 194 | `PG-019` | [tests/multi/db/rls.test.ts:16](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/rls.test.ts#L16) | Unresolved argument of pg#Pool |
| 195 | `PG-019` | [tests/multi/db/rls.test.ts:25](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/db/rls.test.ts#L25) | Unresolved argument of pg#Pool |
| 196 | `PG-019` | [tests/multi/e2e/tg-link-flow.test.ts:94](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L94) | Unresolved argument of pg#Pool |
| 197 | `PG-019` | [tests/multi/e2e/tg-link-flow.test.ts:112](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L112) | Unresolved argument of pg#Pool |
| 198 | `PG-019` | [tests/multi/e2e/tg-link-flow.test.ts:113](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L113) | Unresolved argument of pg#Pool |
| 199 | `PG-019` | [tests/multi/e2e/tg-link-flow.test.ts:165](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L165) | Unresolved argument of pg#Pool |
| 200 | `PG-019` | [tests/multi/e2e/tg-link-flow.test.ts:206](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/e2e/tg-link-flow.test.ts#L206) | Unresolved argument of pg#Pool |
| 201 | `PG-019` | [tests/multi/feedback/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/feedback/repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 202 | `PG-019` | [tests/multi/feedback/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/feedback/repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 203 | `PG-019` | [tests/multi/linking/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/linking/repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 204 | `PG-019` | [tests/multi/linking/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/linking/repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 205 | `PG-019` | [tests/multi/memory/conversation-repo-embedding.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo-embedding.test.ts#L18) | Unresolved argument of pg#Pool |
| 206 | `PG-019` | [tests/multi/memory/conversation-repo-embedding.test.ts:30](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo-embedding.test.ts#L30) | Unresolved argument of pg#Pool |
| 207 | `PG-019` | [tests/multi/memory/conversation-repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 208 | `PG-019` | [tests/multi/memory/conversation-repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/conversation-repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 209 | `PG-019` | [tests/multi/memory/facts-repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/facts-repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 210 | `PG-019` | [tests/multi/memory/facts-repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/memory/facts-repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 211 | `PG-019` | [tests/multi/oauth/repo.test.ts:22](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/oauth/repo.test.ts#L22) | Unresolved argument of pg#Pool |
| 212 | `PG-019` | [tests/multi/oauth/repo.test.ts:35](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/oauth/repo.test.ts#L35) | Unresolved argument of pg#Pool |
| 213 | `PG-019` | [tests/multi/personas/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/personas/repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 214 | `PG-019` | [tests/multi/personas/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/personas/repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 215 | `PG-019` | [tests/multi/reminders/repo.test.ts:18](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/reminders/repo.test.ts#L18) | Unresolved argument of pg#Pool |
| 216 | `PG-019` | [tests/multi/reminders/repo.test.ts:29](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/reminders/repo.test.ts#L29) | Unresolved argument of pg#Pool |
| 217 | `PG-019` | [tests/multi/workspaces/repo.test.ts:17](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L17) | Unresolved argument of pg#Pool |
| 218 | `PG-019` | [tests/multi/workspaces/repo.test.ts:27](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L27) | Unresolved argument of pg#Pool |
| 219 | `PG-019` | [tests/multi/workspaces/repo.test.ts:90](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L90) | Unresolved argument of pg#Pool |
| 220 | `PG-019` | [tests/multi/workspaces/repo.test.ts:99](https://github.com/Aimagine-life/Betsy/blob/3bc47e747ec3091806b7c5146eede7b1baaf671d/tests/multi/workspaces/repo.test.ts#L99) | Unresolved argument of pg#Pool |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.21.0 | 0 | 22 | 210 | 100 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 246 |
| `vitest` | 3.2.4, 4.1.7 | 0 | 0 | 0 | 117 |
| `react` | 18.3.1, 19.2.6 | 0 | 28 | 0 | 20 |
| `@aws-sdk/client-s3` | 3.1053.0 | 0 | 3 | 10 | 5 |
| `pino` | 10.3.1 | 0 | 9 | 0 | 5 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 12 |
| `openai` | 4.104.0 | 0 | 0 | 0 | 4 |
| `react-dom` | 18.3.1, 19.2.6 | 0 | 1 | 0 | 1 |
| `drizzle-orm` | 0.45.2 | 0 | 0 | 0 | 0 |
| `pg-boss` | 12.18.2 | 0 | 0 | 0 | 0 |
| `playwright` | 1.60.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19, 4.3.0 | 0 | 0 | 0 | 0 |
| `vite` | 6.4.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **63** | **220** | **510** |

<details>
<summary>Results by rule (46 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 5 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 5 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 1 | 0 | 3 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 2 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 2 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 1 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 1 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 2 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 2 | 35 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 2 | 35 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 35 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 35 | 2 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 35 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 2 | 35 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 4 | 0 | 14 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 2 | 35 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 2 | 0 | 35 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 4 | 0 | 14 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 2 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 2 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 1 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 2 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 2 | 0 | 0 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 2 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 2 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 13 | 0 | 9 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 14 | 0 | 10 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 113 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 3 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 8 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 0 | 0 | 1 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 0 | 6 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 56 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 13 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 13 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 149 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `openai` 4.104.0 (rules cover 7.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 6.4.2 (rules cover 8.x), `vitest` 3.2.4, 4.1.7 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `drizzle-orm`, `pg-boss`, `playwright`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 36 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@google/genai`, `@grammyjs/auto-retry`, `@modelcontextprotocol/sdk`, `@opentelemetry/api`, `@playwright/test`, `@tailwindcss/vite`, `@types/better-sqlite3`, `@types/js-yaml`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/ssh2`, `@types/uuid`, `@types/ws`, `autoprefixer`, `better-sqlite3`, `drizzle-kit`, `electron`, `electron-builder`, `electron-updater`, `grammy`, `js-yaml`, `minisearch`, `postcss`, `sharp`, `ssh2`, `tsup`, `tsx`, `typescript`, `uuid`, `viem`, `wouter`, `ws`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Aimagine-life/Betsy.git
cd Betsy
git checkout 3bc47e747ec3091806b7c5146eede7b1baaf671d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

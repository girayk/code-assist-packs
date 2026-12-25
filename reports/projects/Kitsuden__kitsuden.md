# Kitsuden/kitsuden

The scan reported 13 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [Kitsuden/kitsuden](https://github.com/Kitsuden/kitsuden), "Kitsuden: a self-hosted backend for AI agents, on Postgres with row-level security and human approval." |
| Commit | [`9d635a1`](https://github.com/Kitsuden/kitsuden/tree/9d635a1bf11db45857e77a527a1df3426329c22e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-24 |
| Source files | 1,443 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,767 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 13 | Code Assist found that the code breaks the rule |
| Passed | 2,123 | The code follows the rule |
| Open | 198 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 433 | The rule does not concern this place or the installed version |
| **Total** | **2,767** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Kitsuden__kitsuden.csv](Kitsuden__kitsuden.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `DRIZZLE-008`, 13 places

| | |
|---|---|
| Rule | `DRIZZLE-008` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.4 |
| Review | Confirmed by reading the code |

**Problem.** sql.raw() embeds the string verbatim, so interpolated values bypass parameter binding.

**Fix.** Use sql`...` with bound parameters or sql.placeholder() instead of interpolating values into sql.raw().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 173 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 25 | It is added in a way that the source does not show completely. |
| **Total** | **198** | |

<details>
<summary>All 198 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [apps/api/src/lib/storage.ts:133](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/storage.ts#L133) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [apps/api/src/lib/storage.ts:161](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/storage.ts#L161) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 3 | `AWS-S3-004` | [apps/api/src/lib/storage.ts:181](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/storage.ts#L181) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 4 | `AWS-S3-004` | [apps/api/src/lib/storage.ts:192](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/storage.ts#L192) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 5 | `AWS-S3-004` | [apps/api/src/lib/storage.ts:204](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/storage.ts#L204) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 6 | `AWS-S3-004` | [apps/api/src/lib/storage.ts:218](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/storage.ts#L218) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 7 | `AWS-S3-004` | [apps/api/src/lib/storage.ts:239](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/storage.ts#L239) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 8 | `AWS-S3-004` | [apps/api/src/lib/storage.ts:257](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/storage.ts#L257) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 9 | `AWS-S3-005` | [apps/api/src/lib/storage.ts:161](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/storage.ts#L161) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 10 | `AWS-S3-005` | [apps/api/src/lib/storage.ts:181](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/storage.ts#L181) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 11 | `AWS-S3-005` | [apps/api/src/lib/storage.ts:192](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/storage.ts#L192) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 12 | `AWS-S3-005` | [apps/api/src/lib/storage.ts:204](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/storage.ts#L204) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 13 | `AWS-S3-005` | [apps/api/src/lib/storage.ts:218](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/storage.ts#L218) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 14 | `AWS-S3-005` | [apps/api/src/lib/storage.ts:257](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/storage.ts#L257) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 15 | `DRIZZLE-005` | [apps/api/src/lib/aggregate.ts:529](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/aggregate.ts#L529) | A condition decides whether drizzle-orm#sql.join runs |
| 16 | `DRIZZLE-005` | [apps/api/src/lib/aggregate.ts:533](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/aggregate.ts#L533) | A condition decides whether drizzle-orm#sql.join runs |
| 17 | `DRIZZLE-005` | [apps/api/src/lib/aggregate.ts:536](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/aggregate.ts#L536) | A condition decides whether drizzle-orm#sql.join runs |
| 18 | `DRIZZLE-005` | [apps/api/src/lib/aggregate.ts:618](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/aggregate.ts#L618) | Unresolved argument of drizzle-orm#sql.join |
| 19 | `DRIZZLE-005` | [apps/api/src/lib/aggregate.ts:619](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/aggregate.ts#L619) | A condition decides whether drizzle-orm#sql.join runs |
| 20 | `DRIZZLE-005` | [apps/api/src/lib/aggregate.ts:620](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/aggregate.ts#L620) | A condition decides whether drizzle-orm#sql.join runs |
| 21 | `DRIZZLE-005` | [apps/api/src/lib/aggregate.ts:621](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/aggregate.ts#L621) | A condition decides whether drizzle-orm#sql.join runs |
| 22 | `DRIZZLE-005` | [apps/api/src/lib/external-mcp.ts:479](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/external-mcp.ts#L479) | Unresolved argument of drizzle-orm#sql.join |
| 23 | `DRIZZLE-005` | [apps/api/src/lib/kon-entities.ts:399](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/kon-entities.ts#L399) | Unresolved argument of drizzle-orm#sql.join |
| 24 | `DRIZZLE-005` | [apps/api/src/lib/search.ts:107](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/search.ts#L107) | Unresolved argument of drizzle-orm#sql.join |
| 25 | `DRIZZLE-005` | [apps/api/src/lib/traces.ts:122](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/traces.ts#L122) | Unresolved argument of drizzle-orm#sql.join |
| 26 | `DRIZZLE-005` | [apps/api/src/routes/agent-memory.ts:115](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/routes/agent-memory.ts#L115) | A condition decides whether drizzle-orm#sql.join runs |
| 27 | `DRIZZLE-005` | [apps/api/src/services/agent-scores.ts:106](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/agent-scores.ts#L106) | Unresolved argument of drizzle-orm#sql.join |
| 28 | `DRIZZLE-005` | [apps/api/src/services/graphify.ts:305](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/graphify.ts#L305) | A condition decides whether drizzle-orm#sql.join runs |
| 29 | `DRIZZLE-005` | [apps/api/src/services/inline-relations.ts:412](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/inline-relations.ts#L412) | A condition decides whether drizzle-orm#sql.join runs |
| 30 | `DRIZZLE-005` | [apps/api/src/services/inline-relations.ts:427](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/inline-relations.ts#L427) | A condition decides whether drizzle-orm#sql.join runs |
| 31 | `DRIZZLE-005` | [apps/api/src/services/inline-relations.ts:439](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/inline-relations.ts#L439) | A condition decides whether drizzle-orm#sql.join runs |
| 32 | `DRIZZLE-005` | [apps/api/src/services/inline-relations.ts:443](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/inline-relations.ts#L443) | A condition decides whether drizzle-orm#sql.join runs |
| 33 | `DRIZZLE-005` | [apps/api/src/services/knowledge.ts:260](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/knowledge.ts#L260) | Unresolved argument of drizzle-orm#sql.join |
| 34 | `DRIZZLE-005` | [apps/api/src/services/knowledge.ts:389](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/knowledge.ts#L389) | Unresolved argument of drizzle-orm#sql.join |
| 35 | `DRIZZLE-005` | [apps/api/src/services/knowledge.ts:412](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/knowledge.ts#L412) | Unresolved argument of drizzle-orm#sql.join |
| 36 | `DRIZZLE-005` | [apps/api/src/services/module-registry.ts:404](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/module-registry.ts#L404) | Unresolved argument of drizzle-orm#sql.join |
| 37 | `DRIZZLE-005` | [packages/core/datasets/datasets.search.ts:176](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/packages/core/datasets/datasets.search.ts#L176) | Unresolved argument of drizzle-orm#sql.join |
| 38 | `DRIZZLE-008` | [apps/api/scripts/lib/rls.ts:35](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/lib/rls.ts#L35) | Unresolved argument of drizzle-orm#sql.raw |
| 39 | `DRIZZLE-008` | [apps/api/scripts/migrate.ts:460](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/migrate.ts#L460) | Unresolved argument of drizzle-orm#sql.raw |
| 40 | `DRIZZLE-008` | [apps/api/scripts/migrate.ts:487](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/migrate.ts#L487) | Unresolved argument of drizzle-orm#sql.raw |
| 41 | `DRIZZLE-008` | [apps/api/scripts/migrate.ts:497](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/migrate.ts#L497) | Unresolved argument of drizzle-orm#sql.raw |
| 42 | `DRIZZLE-008` | [apps/api/scripts/migrate.ts:624](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/migrate.ts#L624) | A condition decides whether drizzle-orm#sql.raw runs |
| 43 | `DRIZZLE-008` | [apps/api/src/lib/aggregate.ts:592](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/aggregate.ts#L592) | Unresolved argument of drizzle-orm#sql.raw |
| 44 | `DRIZZLE-008` | [apps/api/src/lib/aggregate.ts:614](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/aggregate.ts#L614) | Unresolved argument of drizzle-orm#sql.raw |
| 45 | `DRIZZLE-008` | [apps/api/src/lib/aggregate.ts:614](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/aggregate.ts#L614) | Unresolved argument of drizzle-orm#sql.raw |
| 46 | `DRIZZLE-008` | [apps/api/src/lib/dataset-optimizations.ts:225](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/dataset-optimizations.ts#L225) | Unresolved argument of drizzle-orm#sql.raw |
| 47 | `DRIZZLE-008` | [apps/api/src/lib/dataset-optimizations.ts:250](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/dataset-optimizations.ts#L250) | Unresolved argument of drizzle-orm#sql.raw |
| 48 | `DRIZZLE-008` | [apps/api/src/lib/dataset-optimizations.ts:268](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/dataset-optimizations.ts#L268) | Unresolved argument of drizzle-orm#sql.raw |
| 49 | `DRIZZLE-008` | [apps/api/src/lib/dataset-optimizations.ts:315](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/dataset-optimizations.ts#L315) | A condition decides whether drizzle-orm#sql.raw runs |
| 50 | `DRIZZLE-008` | [apps/api/src/lib/grimoire-lifecycle.ts:128](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/grimoire-lifecycle.ts#L128) | Unresolved argument of drizzle-orm#sql.raw |
| 51 | `DRIZZLE-008` | [apps/api/src/lib/kon-migrations.ts:376](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/kon-migrations.ts#L376) | Unresolved argument of drizzle-orm#sql.raw |
| 52 | `DRIZZLE-008` | [apps/api/src/lib/kon-migrations.ts:387](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/kon-migrations.ts#L387) | Unresolved argument of drizzle-orm#sql.raw |
| 53 | `DRIZZLE-008` | [apps/api/src/lib/model-embeddings.ts:51](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/model-embeddings.ts#L51) | Unresolved argument of drizzle-orm#sql.raw |
| 54 | `DRIZZLE-008` | [apps/api/src/lib/model-embeddings.ts:52](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/model-embeddings.ts#L52) | Unresolved argument of drizzle-orm#sql.raw |
| 55 | `DRIZZLE-008` | [apps/api/src/routes/analytics.ts:117](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/routes/analytics.ts#L117) | Unresolved argument of drizzle-orm#sql.raw |
| 56 | `DRIZZLE-008` | [apps/api/src/routes/data-explorer.ts:750](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/routes/data-explorer.ts#L750) | A condition decides whether drizzle-orm#sql.raw runs |
| 57 | `DRIZZLE-008` | [apps/api/src/routes/data-explorer.ts:1083](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/routes/data-explorer.ts#L1083) | Unresolved argument of drizzle-orm#sql.raw |
| 58 | `DRIZZLE-008` | [apps/api/src/routes/data-explorer.ts:1096](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/routes/data-explorer.ts#L1096) | Unresolved argument of drizzle-orm#sql.raw |
| 59 | `DRIZZLE-008` | [apps/api/src/routes/data-explorer.ts:1096](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/routes/data-explorer.ts#L1096) | Unresolved argument of drizzle-orm#sql.raw |
| 60 | `DRIZZLE-008` | [apps/api/src/routes/data-explorer.ts:1096](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/routes/data-explorer.ts#L1096) | Unresolved argument of drizzle-orm#sql.raw |
| 61 | `DRIZZLE-008` | [apps/api/src/routes/data-explorer.ts:1096](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/routes/data-explorer.ts#L1096) | Unresolved argument of drizzle-orm#sql.raw |
| 62 | `DRIZZLE-008` | [apps/api/src/routes/data-explorer.ts:1223](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/routes/data-explorer.ts#L1223) | Unresolved argument of drizzle-orm#sql.raw |
| 63 | `DRIZZLE-008` | [apps/api/src/routes/data-explorer.ts:1388](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/routes/data-explorer.ts#L1388) | Unresolved argument of drizzle-orm#sql.raw |
| 64 | `DRIZZLE-008` | [apps/api/src/routes/modules.ts:266](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/routes/modules.ts#L266) | Unresolved argument of drizzle-orm#sql.raw |
| 65 | `DRIZZLE-008` | [apps/api/src/routes/modules.ts:1200](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/routes/modules.ts#L1200) | Unresolved argument of drizzle-orm#sql.raw |
| 66 | `DRIZZLE-008` | [apps/api/src/services/module-registry.ts:473](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/module-registry.ts#L473) | Unresolved argument of drizzle-orm#sql.raw |
| 67 | `DRIZZLE-008` | [apps/api/src/services/module-registry.ts:504](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/module-registry.ts#L504) | Unresolved argument of drizzle-orm#sql.raw |
| 68 | `DRIZZLE-008` | [apps/api/src/services/vault.ts:219](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/vault.ts#L219) | Unresolved argument of drizzle-orm#sql.raw |
| 69 | `DRIZZLE-008` | [apps/api/src/services/vault.ts:235](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/vault.ts#L235) | A condition decides whether drizzle-orm#sql.raw runs |
| 70 | `DRIZZLE-008` | [apps/api/src/services/vault.ts:240](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/vault.ts#L240) | Unresolved argument of drizzle-orm#sql.raw |
| 71 | `DRIZZLE-008` | [apps/api/src/services/vault.ts:243](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/vault.ts#L243) | Unresolved argument of drizzle-orm#sql.raw |
| 72 | `DRIZZLE-008` | [apps/api/src/services/vault.ts:244](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/vault.ts#L244) | Unresolved argument of drizzle-orm#sql.raw |
| 73 | `DRIZZLE-008` | [apps/api/src/services/vault.ts:248](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/vault.ts#L248) | Unresolved argument of drizzle-orm#sql.raw |
| 74 | `DRIZZLE-008` | [apps/api/src/services/vault.ts:294](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/vault.ts#L294) | Unresolved argument of drizzle-orm#sql.raw |
| 75 | `DRIZZLE-008` | [apps/api/src/services/vault.ts:300](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/vault.ts#L300) | A condition decides whether drizzle-orm#sql.raw runs |
| 76 | `DRIZZLE-008` | [apps/api/src/services/vault.ts:305](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/vault.ts#L305) | A condition decides whether drizzle-orm#sql.raw runs |
| 77 | `DRIZZLE-008` | [apps/api/src/services/vault.ts:327](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/vault.ts#L327) | Unresolved argument of drizzle-orm#sql.raw |
| 78 | `DRIZZLE-008` | [apps/api/src/services/vault.ts:344](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/services/vault.ts#L344) | Unresolved argument of drizzle-orm#sql.raw |
| 79 | `DRIZZLE-008` | [apps/api/src/tests/kon-hot-activation-ddl.test.ts:78](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/kon-hot-activation-ddl.test.ts#L78) | Unresolved argument of drizzle-orm#sql.raw |
| 80 | `DRIZZLE-008` | [apps/api/src/tests/kon-hot-activation-ddl.test.ts:86](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/kon-hot-activation-ddl.test.ts#L86) | Unresolved argument of drizzle-orm#sql.raw |
| 81 | `DRIZZLE-008` | [apps/api/src/tests/rls-adversarial.test.ts:72](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/rls-adversarial.test.ts#L72) | Unresolved argument of drizzle-orm#sql.raw |
| 82 | `DRIZZLE-008` | [apps/api/src/tests/rls-adversarial.test.ts:118](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/rls-adversarial.test.ts#L118) | Unresolved argument of drizzle-orm#sql.raw |
| 83 | `DRIZZLE-008` | [apps/api/src/tests/rls-adversarial.test.ts:135](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/rls-adversarial.test.ts#L135) | Unresolved argument of drizzle-orm#sql.raw |
| 84 | `DRIZZLE-008` | [apps/api/src/tests/rls-adversarial.test.ts:137](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/rls-adversarial.test.ts#L137) | Unresolved argument of drizzle-orm#sql.raw |
| 85 | `DRIZZLE-008` | [apps/api/src/tests/rls-adversarial.test.ts:141](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/rls-adversarial.test.ts#L141) | Unresolved argument of drizzle-orm#sql.raw |
| 86 | `DRIZZLE-008` | [apps/api/src/tests/security-hardening-2026-11-20-dataset-read-denial.test.ts:35](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/security-hardening-2026-11-20-dataset-read-denial.test.ts#L35) | Unresolved argument of drizzle-orm#sql.raw |
| 87 | `DRIZZLE-008` | [apps/api/src/tests/security-hardening-2026-11-20-dataset-read-denial.test.ts:49](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/security-hardening-2026-11-20-dataset-read-denial.test.ts#L49) | Unresolved argument of drizzle-orm#sql.raw |
| 88 | `DRIZZLE-008` | [apps/api/src/tests/security-hardening-2026-11-20-dataset-read-denial.test.ts:69](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/security-hardening-2026-11-20-dataset-read-denial.test.ts#L69) | Unresolved argument of drizzle-orm#sql.raw |
| 89 | `DRIZZLE-008` | [apps/api/src/tests/security-hardening-2026-11-20-dataset-read-denial.test.ts:70](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/security-hardening-2026-11-20-dataset-read-denial.test.ts#L70) | Unresolved argument of drizzle-orm#sql.raw |
| 90 | `DRIZZLE-008` | [apps/api/src/tests/security-hardening-2026-11-20-dataset-read-denial.test.ts:80](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/security-hardening-2026-11-20-dataset-read-denial.test.ts#L80) | Unresolved argument of drizzle-orm#sql.raw |
| 91 | `DRIZZLE-008` | [apps/api/src/tests/security-hardening-2026-11-20-dataset-read-denial.test.ts:81](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/security-hardening-2026-11-20-dataset-read-denial.test.ts#L81) | Unresolved argument of drizzle-orm#sql.raw |
| 92 | `DRIZZLE-008` | [apps/api/src/tests/security-hardening-2026-11-20-dataset-read-denial.test.ts:82](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/security-hardening-2026-11-20-dataset-read-denial.test.ts#L82) | Unresolved argument of drizzle-orm#sql.raw |
| 93 | `DRIZZLE-008` | [apps/api/src/tests/semantic-search.test.ts:55](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/semantic-search.test.ts#L55) | Unresolved argument of drizzle-orm#sql.raw |
| 94 | `DRIZZLE-008` | [apps/api/src/tests/setup.ts:99](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/setup.ts#L99) | Unresolved argument of drizzle-orm#sql.raw |
| 95 | `DRIZZLE-008` | [apps/api/src/tests/team-inbox-rls.test.ts:42](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/team-inbox-rls.test.ts#L42) | Unresolved argument of drizzle-orm#sql.raw |
| 96 | `DRIZZLE-008` | [apps/api/src/tests/team-inbox-rls.test.ts:42](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/team-inbox-rls.test.ts#L42) | Unresolved argument of drizzle-orm#sql.raw |
| 97 | `DRIZZLE-008` | [packages/cli/src/commands/dumpdata.ts:53](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/packages/cli/src/commands/dumpdata.ts#L53) | Unresolved argument of drizzle-orm#sql.raw |
| 98 | `DRIZZLE-008` | [packages/cli/src/commands/loaddata.ts:29](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/packages/cli/src/commands/loaddata.ts#L29) | Unresolved argument of drizzle-orm#sql.raw |
| 99 | `DRIZZLE-008` | [packages/cli/src/commands/loaddata.ts:32](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/packages/cli/src/commands/loaddata.ts#L32) | Unresolved argument of drizzle-orm#sql.raw |
| 100 | `DRIZZLE-008` | [packages/cli/src/commands/loaddata.ts:47](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/packages/cli/src/commands/loaddata.ts#L47) | Unresolved argument of drizzle-orm#sql.raw |
| 101 | `DRIZZLE-008` | [packages/core/datasets/datasets.indexes.ts:307](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/packages/core/datasets/datasets.indexes.ts#L307) | Unresolved argument of drizzle-orm#sql.raw |
| 102 | `DRIZZLE-008` | [packages/core/datasets/datasets.indexes.ts:497](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/packages/core/datasets/datasets.indexes.ts#L497) | Unresolved argument of drizzle-orm#sql.raw |
| 103 | `DRIZZLE-008` | [tests/unit/rls-per-request.test.ts:145](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/tests/unit/rls-per-request.test.ts#L145) | Unresolved argument of drizzle-orm#sql.raw |
| 104 | `DRIZZLE-010` | [apps/api/src/lib/queue.ts:696](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/queue.ts#L696) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 105 | `PG-001` | [apps/api/scripts/test-pgbouncer.ts:183](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/test-pgbouncer.ts#L183) | Unresolved argument of pg#default.Client |
| 106 | `PG-001` | [apps/api/scripts/test-pgbouncer.ts:186](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/test-pgbouncer.ts#L186) | Unresolved argument of pg#default.Client |
| 107 | `PG-001` | [apps/api/scripts/verify-rls.ts:106](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L106) | Unresolved argument of pg#Client |
| 108 | `PG-001` | [apps/api/scripts/verify-rls.ts:183](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L183) | Unresolved argument of pg#Client |
| 109 | `PG-001` | [apps/api/scripts/verify-rls.ts:185](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L185) | Unresolved argument of pg#Client |
| 110 | `PG-001` | [apps/api/scripts/verify-rls.ts:186](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L186) | Unresolved argument of pg#Client |
| 111 | `PG-001` | [apps/api/scripts/verify-rls.ts:193](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L193) | Unresolved argument of pg#Client |
| 112 | `PG-001` | [apps/api/src/lib/postgres-listen.ts:69](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/postgres-listen.ts#L69) | Unresolved argument of pg#default.Client |
| 113 | `PG-001` | [apps/api/src/tests/request-transaction.test.ts:162](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/request-transaction.test.ts#L162) | Unresolved argument of pg#default.Client |
| 114 | `PG-002` | [apps/api/scripts/benchmark-queue.ts:110](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/benchmark-queue.ts#L110) | Unresolved argument of pg#default.Pool |
| 115 | `PG-002` | [apps/api/scripts/benchmark-queue.ts:111](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/benchmark-queue.ts#L111) | Unresolved argument of pg#default.Pool |
| 116 | `PG-002` | [apps/api/scripts/benchmark-queue.ts:125](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/benchmark-queue.ts#L125) | Unresolved argument of pg#default.Pool |
| 117 | `PG-002` | [apps/api/src/tests/kon-hot-activation-ddl.test.ts:153](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/kon-hot-activation-ddl.test.ts#L153) | Unresolved argument of pg#default.Pool |
| 118 | `PG-002` | [apps/api/src/tests/kon-hot-activation-ddl.test.ts:156](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/kon-hot-activation-ddl.test.ts#L156) | Unresolved argument of pg#default.Pool |
| 119 | `PG-004` | [apps/api/scripts/test-pgbouncer.ts:183](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/test-pgbouncer.ts#L183) | Unresolved argument of pg#default.Client |
| 120 | `PG-004` | [apps/api/scripts/test-pgbouncer.ts:186](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/test-pgbouncer.ts#L186) | Unresolved argument of pg#default.Client |
| 121 | `PG-004` | [apps/api/scripts/verify-rls.ts:106](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L106) | Unresolved argument of pg#Client |
| 122 | `PG-004` | [apps/api/scripts/verify-rls.ts:183](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L183) | Unresolved argument of pg#Client |
| 123 | `PG-004` | [apps/api/scripts/verify-rls.ts:185](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L185) | Unresolved argument of pg#Client |
| 124 | `PG-004` | [apps/api/scripts/verify-rls.ts:186](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L186) | Unresolved argument of pg#Client |
| 125 | `PG-004` | [apps/api/scripts/verify-rls.ts:193](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L193) | Unresolved argument of pg#Client |
| 126 | `PG-004` | [apps/api/src/lib/postgres-listen.ts:69](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/postgres-listen.ts#L69) | Unresolved argument of pg#default.Client |
| 127 | `PG-004` | [apps/api/src/tests/request-transaction.test.ts:162](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/request-transaction.test.ts#L162) | Unresolved argument of pg#default.Client |
| 128 | `PG-005` | [apps/api/scripts/benchmark-queue.ts:110](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/benchmark-queue.ts#L110) | Unresolved argument of pg#default.Pool |
| 129 | `PG-005` | [apps/api/scripts/benchmark-queue.ts:111](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/benchmark-queue.ts#L111) | Unresolved argument of pg#default.Pool |
| 130 | `PG-005` | [apps/api/scripts/benchmark-queue.ts:125](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/benchmark-queue.ts#L125) | Unresolved argument of pg#default.Pool |
| 131 | `PG-005` | [apps/api/src/tests/kon-hot-activation-ddl.test.ts:153](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/kon-hot-activation-ddl.test.ts#L153) | Unresolved argument of pg#default.Pool |
| 132 | `PG-005` | [apps/api/src/tests/kon-hot-activation-ddl.test.ts:156](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/kon-hot-activation-ddl.test.ts#L156) | Unresolved argument of pg#default.Pool |
| 133 | `PG-006` | [apps/api/scripts/benchmark-queue.ts:110](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/benchmark-queue.ts#L110) | Unresolved argument of pg#default.Pool |
| 134 | `PG-006` | [apps/api/scripts/benchmark-queue.ts:111](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/benchmark-queue.ts#L111) | Unresolved argument of pg#default.Pool |
| 135 | `PG-006` | [apps/api/scripts/benchmark-queue.ts:125](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/benchmark-queue.ts#L125) | Unresolved argument of pg#default.Pool |
| 136 | `PG-006` | [apps/api/scripts/test-pgbouncer.ts:183](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/test-pgbouncer.ts#L183) | Unresolved argument of pg#default.Client |
| 137 | `PG-006` | [apps/api/scripts/test-pgbouncer.ts:186](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/test-pgbouncer.ts#L186) | Unresolved argument of pg#default.Client |
| 138 | `PG-006` | [apps/api/scripts/verify-rls.ts:106](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L106) | Unresolved argument of pg#Client |
| 139 | `PG-006` | [apps/api/scripts/verify-rls.ts:183](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L183) | Unresolved argument of pg#Client |
| 140 | `PG-006` | [apps/api/scripts/verify-rls.ts:185](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L185) | Unresolved argument of pg#Client |
| 141 | `PG-006` | [apps/api/scripts/verify-rls.ts:186](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L186) | Unresolved argument of pg#Client |
| 142 | `PG-006` | [apps/api/scripts/verify-rls.ts:193](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L193) | Unresolved argument of pg#Client |
| 143 | `PG-006` | [apps/api/src/lib/postgres-listen.ts:69](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/postgres-listen.ts#L69) | Unresolved argument of pg#default.Client |
| 144 | `PG-006` | [apps/api/src/tests/kon-hot-activation-ddl.test.ts:153](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/kon-hot-activation-ddl.test.ts#L153) | Unresolved argument of pg#default.Pool |
| 145 | `PG-006` | [apps/api/src/tests/kon-hot-activation-ddl.test.ts:156](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/kon-hot-activation-ddl.test.ts#L156) | Unresolved argument of pg#default.Pool |
| 146 | `PG-006` | [apps/api/src/tests/request-transaction.test.ts:162](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/request-transaction.test.ts#L162) | Unresolved argument of pg#default.Client |
| 147 | `PG-008` | [apps/api/scripts/benchmark-queue.ts:110](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/benchmark-queue.ts#L110) | Cannot verify pg#default.Pool text |
| 148 | `PG-008` | [apps/api/scripts/benchmark-queue.ts:111](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/benchmark-queue.ts#L111) | Cannot verify pg#default.Pool text |
| 149 | `PG-008` | [apps/api/scripts/benchmark-queue.ts:125](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/benchmark-queue.ts#L125) | Cannot verify pg#default.Pool text |
| 150 | `PG-008` | [apps/api/scripts/test-pgbouncer.ts:183](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/test-pgbouncer.ts#L183) | Cannot verify pg#default.Client text |
| 151 | `PG-008` | [apps/api/scripts/test-pgbouncer.ts:186](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/test-pgbouncer.ts#L186) | Cannot verify pg#default.Client text |
| 152 | `PG-008` | [apps/api/scripts/verify-rls.ts:106](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L106) | Cannot verify pg#Client text |
| 153 | `PG-008` | [apps/api/scripts/verify-rls.ts:183](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L183) | Cannot verify pg#Client text |
| 154 | `PG-008` | [apps/api/scripts/verify-rls.ts:185](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L185) | Cannot verify pg#Client text |
| 155 | `PG-008` | [apps/api/scripts/verify-rls.ts:186](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L186) | Cannot verify pg#Client text |
| 156 | `PG-008` | [apps/api/scripts/verify-rls.ts:193](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L193) | Cannot verify pg#Client text |
| 157 | `PG-008` | [apps/api/src/lib/postgres-listen.ts:69](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/postgres-listen.ts#L69) | Cannot verify pg#default.Client text |
| 158 | `PG-008` | [apps/api/src/tests/kon-hot-activation-ddl.test.ts:153](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/kon-hot-activation-ddl.test.ts#L153) | Cannot verify pg#default.Pool text |
| 159 | `PG-008` | [apps/api/src/tests/kon-hot-activation-ddl.test.ts:156](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/kon-hot-activation-ddl.test.ts#L156) | Cannot verify pg#default.Pool text |
| 160 | `PG-008` | [apps/api/src/tests/request-transaction.test.ts:162](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/request-transaction.test.ts#L162) | Cannot verify pg#default.Client text |
| 161 | `PG-010` | [apps/api/scripts/benchmark-queue.ts:110](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/benchmark-queue.ts#L110) | Unresolved argument of pg#default.Pool |
| 162 | `PG-010` | [apps/api/scripts/benchmark-queue.ts:111](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/benchmark-queue.ts#L111) | Unresolved argument of pg#default.Pool |
| 163 | `PG-010` | [apps/api/scripts/benchmark-queue.ts:125](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/benchmark-queue.ts#L125) | Unresolved argument of pg#default.Pool |
| 164 | `PG-010` | [apps/api/scripts/test-pgbouncer.ts:183](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/test-pgbouncer.ts#L183) | Unresolved argument of pg#default.Client |
| 165 | `PG-010` | [apps/api/scripts/test-pgbouncer.ts:186](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/test-pgbouncer.ts#L186) | Unresolved argument of pg#default.Client |
| 166 | `PG-010` | [apps/api/scripts/verify-rls.ts:106](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L106) | Unresolved argument of pg#Client |
| 167 | `PG-010` | [apps/api/scripts/verify-rls.ts:183](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L183) | Unresolved argument of pg#Client |
| 168 | `PG-010` | [apps/api/scripts/verify-rls.ts:185](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L185) | Unresolved argument of pg#Client |
| 169 | `PG-010` | [apps/api/scripts/verify-rls.ts:186](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L186) | Unresolved argument of pg#Client |
| 170 | `PG-010` | [apps/api/scripts/verify-rls.ts:193](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L193) | Unresolved argument of pg#Client |
| 171 | `PG-010` | [apps/api/src/lib/postgres-listen.ts:69](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/postgres-listen.ts#L69) | Unresolved argument of pg#default.Client |
| 172 | `PG-010` | [apps/api/src/tests/kon-hot-activation-ddl.test.ts:153](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/kon-hot-activation-ddl.test.ts#L153) | Unresolved argument of pg#default.Pool |
| 173 | `PG-010` | [apps/api/src/tests/kon-hot-activation-ddl.test.ts:156](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/kon-hot-activation-ddl.test.ts#L156) | Unresolved argument of pg#default.Pool |
| 174 | `PG-010` | [apps/api/src/tests/request-transaction.test.ts:162](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/request-transaction.test.ts#L162) | Unresolved argument of pg#default.Client |
| 175 | `PG-011` | [apps/api/scripts/test-pgbouncer.ts:179](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/test-pgbouncer.ts#L179) | Cannot verify pg#default.Client sslnegotiation |
| 176 | `PG-011` | [apps/api/scripts/test-pgbouncer.ts:184](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/test-pgbouncer.ts#L184) | Cannot verify pg#default.Client sslnegotiation |
| 177 | `PG-011` | [apps/api/scripts/verify-rls.ts:103](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/verify-rls.ts#L103) | Cannot verify pg#Client sslnegotiation |
| 178 | `PG-011` | [apps/api/src/lib/postgres-listen.ts:53](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/postgres-listen.ts#L53) | Cannot verify pg#default.Client sslnegotiation |
| 179 | `PG-011` | [apps/api/src/tests/agent-activity-notify.test.ts:65](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/agent-activity-notify.test.ts#L65) | Cannot verify pg#default.Client sslnegotiation |
| 180 | `PG-011` | [apps/api/src/tests/request-transaction.test.ts:157](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/request-transaction.test.ts#L157) | Cannot verify pg#default.Client sslnegotiation |
| 181 | `PG-019` | [apps/api/scripts/benchmark-queue.ts:110](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/benchmark-queue.ts#L110) | Unresolved argument of pg#default.Pool |
| 182 | `PG-019` | [apps/api/scripts/benchmark-queue.ts:111](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/benchmark-queue.ts#L111) | Unresolved argument of pg#default.Pool |
| 183 | `PG-019` | [apps/api/scripts/benchmark-queue.ts:125](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/scripts/benchmark-queue.ts#L125) | Unresolved argument of pg#default.Pool |
| 184 | `PG-019` | [apps/api/src/tests/kon-hot-activation-ddl.test.ts:153](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/kon-hot-activation-ddl.test.ts#L153) | Unresolved argument of pg#default.Pool |
| 185 | `PG-019` | [apps/api/src/tests/kon-hot-activation-ddl.test.ts:156](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/tests/kon-hot-activation-ddl.test.ts#L156) | Unresolved argument of pg#default.Pool |
| 186 | `REACT-013` | [packages/sdk-react/src/synced-state.ts:250](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/packages/sdk-react/src/synced-state.ts#L250) | Unresolved argument of react#useSyncExternalStore |
| 187 | `REACT-014` | [packages/sdk-react/src/synced-state.ts:250](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/packages/sdk-react/src/synced-state.ts#L250) | Unresolved argument of react#useSyncExternalStore |
| 188 | `SVELTE-006` | [packages/admin/src/lib/kon-elements.ts:57](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/packages/admin/src/lib/kon-elements.ts#L57) | Cannot verify svelte#mount target, anchor, renderer |
| 189 | `SVELTE-008` | [packages/admin/src/lib/kon-elements.ts:42](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/packages/admin/src/lib/kon-elements.ts#L42) | A condition decides whether svelte#unmount runs |
| 190 | `SVELTE-008` | [packages/admin/src/lib/kon-elements.ts:53](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/packages/admin/src/lib/kon-elements.ts#L53) | A condition decides whether svelte#unmount runs |
| 191 | `ZOD-027` | [packages/shared/src/models.ts:643](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/packages/shared/src/models.ts#L643) | Unresolved argument of zod#z.object |
| 192 | `ZOD-027` | [packages/shared/src/models.ts:645](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/packages/shared/src/models.ts#L645) | Unresolved argument of zod#z.object |
| 193 | `ZOD-027` | [packages/shared/src/models.ts:646](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/packages/shared/src/models.ts#L646) | Unresolved argument of zod#z.object |
| 194 | `ZOD-027` | [packages/shared/src/models.ts:654](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/packages/shared/src/models.ts#L654) | Unresolved argument of zod#z.object |
| 195 | `ZOD-056` | [apps/api/src/lib/config.ts:43](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/config.ts#L43) | A condition decides whether zod#z.string runs |
| 196 | `ZOD-056` | [apps/api/src/lib/config.ts:44](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/config.ts#L44) | A condition decides whether zod#z.string runs |
| 197 | `ZOD-056` | [apps/api/src/lib/config.ts:48](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/config.ts#L48) | A condition decides whether zod#z.string runs |
| 198 | `ZOD-056` | [apps/api/src/lib/config.ts:49](https://github.com/Kitsuden/kitsuden/blob/9d635a1bf11db45857e77a527a1df3426329c22e/apps/api/src/lib/config.ts#L49) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 1,743 | 8 | 0 |
| `drizzle-orm` | 0.45.4 | 13 | 286 | 90 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 384 |
| `pg` | 8.23.1 | 0 | 64 | 81 | 7 |
| `redis` | 5.11.0 | 0 | 0 | 0 | 22 |
| `@aws-sdk/client-s3` | 3.1194.0 | 0 | 2 | 14 | 2 |
| `react` | 19.2.0, 19.3.1 | 0 | 16 | 2 | 0 |
| `pino` | 9.14.0 | 0 | 0 | 0 | 8 |
| `graphql` | 16.13.0 | 0 | 0 | 0 | 6 |
| `astro` | 7.5.2 | 0 | 5 | 0 | 0 |
| `hono` | 5.0.3 | 0 | 3 | 0 | 1 |
| `better-auth` | 1.7.31 | 0 | 2 | 0 | 1 |
| `svelte` | 5.62.0 | 0 | 0 | 3 | 0 |
| `@sveltejs/kit` | 3.5.3 | 0 | 2 | 0 | 0 |
| `nodemailer` | 10.6.1, 10.6.8 | 0 | 0 | 0 | 1 |
| `openai` | 6.46.0 | 0 | 0 | 0 | 1 |
| `@anthropic-ai/sdk` | 0.111.0, 1.23.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 0 | 0 | 0 |
| **Total** | | **13** | **2,123** | **198** | **433** |

<details>
<summary>Results by rule (88 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-008`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L22-L67) | 0 | 1 | 0 | 0 |
| [`ASTRO-009`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/core/middleware/defineMiddleware.ts#L3-L5) | 0 | 2 | 0 | 0 |
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 0 | 0 | 1 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 8 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 1 | 6 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 136 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 59 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 3 | 23 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 13 | 69 | 66 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 12 | 1 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 7 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-023`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L232-L248) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-028`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L164-L167) | 0 | 0 | 0 | 1 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 3 | 0 | 1 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 0 | 0 | 1 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 0 | 9 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 5 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 1 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 9 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 5 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 14 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 14 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 14 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 14 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 6 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 4 | 0 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 6 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 5 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 4 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 4 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 5 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 5 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 9 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 9 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 5 | 0 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 4 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 0 | 1 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-008`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 0 | 1 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 0 | 1 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 11 | 0 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 0 | 0 | 1 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 0 | 4 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 4 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 4 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 4 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 4 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 0 | 0 | 1 |
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 1 | 0 |
| [`SVELTE-008`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307) | 0 | 0 | 2 | 0 |
| [`SVELTEKIT-013`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2642-L2644) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-014`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2637-L2667) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 36 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 199 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 25 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 113 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 9 |
| [`VITEST-009`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L33-L97) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 69 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 5 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 13 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 414 | 4 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 103 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 131 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 1,006 | 4 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.111.0 (rules cover 1.x), `graphql` 16.13.0 (rules cover 17.x), `openai` 6.46.0 (rules cover 7.x), `pino` 9.14.0 (rules cover 10.x), `redis` 5.11.0 (rules cover 6.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@anthropic-ai/sdk`, `react-dom`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `drizzle-orm`, `hono`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 89 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/node`, `@aws-sdk/s3-request-presigner`, `@codemirror/lang-markdown`, `@codemirror/state`, `@codemirror/theme-one-dark`, `@codemirror/view`, `@electric-sql/pglite`, `@electric-sql/pglite-pgvector`, `@floating-ui/dom`, `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, `@hono/node-server`, `@hono/zod-validator`, `@jitl/quickjs-singlefile-mjs-release-sync`, `@modelcontextprotocol/sdk`, `@node-rs/argon2`, `@paralleldrive/cuid2`, `@playwright/test`, `@remotion/cli`, `@remotion/google-fonts`, `@seriousme/openapi-schema-validator`, `@sveltejs/adapter-static`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@testing-library/jest-dom`, `@testing-library/svelte`, `@toon-format/toon`, `@tron-format/tron`, `@tsconfig/svelte`, `@types/bun`, `@types/cytoscape`, `@types/diff`, `@types/fs-extra`, `@types/inquirer`, `@types/node`, `@types/nodemailer`, `@types/pg`, `@types/react`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitest/coverage-v8`, `chalk`, `clsx`, `codemirror`, `commander`, `croner`, `cross-env`, `cytoscape`, `diff`, `dompurify`, `drizzle-kit`, `dts-bundle-generator`, `eslint`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `eslint-plugin-svelte`, `eslint-plugin-unused-imports`, `execa`, `fs-extra`, `globals`, `graphql-type-json`, `hono-rate-limiter`, `husky`, `inquirer`, `jsdom`, `lint-staged`, `lucide-svelte`, `marked`, `node-fetch`, `ollama`, `openapi3-ts`, `ora`, `pdf-lib`, `pg-mem`, `postcss`, `postgres`, `prettier`, `prettier-plugin-svelte`, `quickjs-emscripten-core`, `remotion`, `sharp`, `svelte-check`, `svelte-eslint-parser`, `tailwind-merge`, `tallao`, `tsup`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Kitsuden/kitsuden.git
cd kitsuden
git checkout 9d635a1bf11db45857e77a527a1df3426329c22e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

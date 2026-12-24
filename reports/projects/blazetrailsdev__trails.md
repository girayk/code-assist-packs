# blazetrailsdev/trails

The scan reported 3 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [blazetrailsdev/trails](https://github.com/blazetrailsdev/trails) |
| Commit | [`e26a02c`](https://github.com/blazetrailsdev/trails/tree/e26a02cb7489a8072e62aa077c70f84c71b1b5d1) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 12,069 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,182 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 3 | Code Assist found that the code breaks the rule |
| Passed | 1,090 | The code follows the rule |
| Open | 68 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 21 | The rule does not concern this place or the installed version |
| **Total** | **1,182** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [blazetrailsdev__trails.csv](blazetrailsdev__trails.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `PG-006`, 2 places

| | |
|---|---|
| Rule | `PG-006` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698)) |
| Severity | Warning |
| Library | `pg` 8.23.1 |
| Review | Not reviewed |

**Problem.** Query text is sent verbatim, so interpolating runtime values into it bypasses parameter binding.

**Fix.** Use parameters instead: client.query('SELECT * FROM t WHERE id = $1', [id]) or a { text, values } config object.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

### 2. Warning: `MYSQL2-004`, 1 place

| | |
|---|---|
| Rule | `MYSQL2-004` ([source](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31)) |
| Severity | Warning |
| Library | `mysql2` 3.27.0 |
| Review | Not reviewed |

**Problem.** mysql2/promise query() and execute() send the SQL text verbatim, so interpolating runtime values bypasses placeholder binding.

**Fix.** Bind values with placeholders: await conn.execute('SELECT * FROM t WHERE id = ?', [id]), or escape identifiers with escapeId().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 68 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **68** | |

<details>
<summary>All 68 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [packages/activestorage/lib/service/s3-service.ts:145](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L145) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 2 | `AWS-S3-004` | [packages/activestorage/lib/service/s3-service.ts:159](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L159) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [packages/activestorage/lib/service/s3-service.ts:174](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L174) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 4 | `AWS-S3-004` | [packages/activestorage/lib/service/s3-service.ts:183](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L183) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 5 | `AWS-S3-004` | [packages/activestorage/lib/service/s3-service.ts:191](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L191) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 6 | `AWS-S3-004` | [packages/activestorage/lib/service/s3-service.ts:213](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L213) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 7 | `AWS-S3-004` | [packages/activestorage/lib/service/s3-service.ts:243](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L243) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 8 | `AWS-S3-004` | [packages/activestorage/lib/service/s3-service.ts:413](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L413) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 9 | `AWS-S3-004` | [packages/activestorage/lib/service/s3-service.ts:469](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L469) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 10 | `AWS-S3-004` | [packages/activestorage/lib/service/s3-service.ts:547](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L547) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 11 | `AWS-S3-004` | [packages/activestorage/lib/service/s3-service.ts:555](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L555) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 12 | `AWS-S3-004` | [packages/activestorage/test/service/s3-service.test.ts:32](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/test/service/s3-service.test.ts#L32) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 13 | `AWS-S3-004` | [packages/activestorage/test/service/s3-service.trails.test.ts:106](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/test/service/s3-service.trails.test.ts#L106) | Cannot verify @aws-sdk/client-s3#ListMultipartUploadsCommand Bucket |
| 14 | `AWS-S3-004` | [packages/activestorage/test/support/emulators/create-buckets.ts:20](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/test/support/emulators/create-buckets.ts#L20) | Cannot verify @aws-sdk/client-s3#CreateBucketCommand Bucket |
| 15 | `AWS-S3-005` | [packages/activestorage/lib/service/s3-service.ts:145](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L145) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 16 | `AWS-S3-005` | [packages/activestorage/lib/service/s3-service.ts:159](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L159) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 17 | `AWS-S3-005` | [packages/activestorage/lib/service/s3-service.ts:174](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L174) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 18 | `AWS-S3-005` | [packages/activestorage/lib/service/s3-service.ts:213](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L213) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 19 | `AWS-S3-005` | [packages/activestorage/lib/service/s3-service.ts:243](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L243) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 20 | `AWS-S3-005` | [packages/activestorage/lib/service/s3-service.ts:413](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L413) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 21 | `AWS-S3-005` | [packages/activestorage/lib/service/s3-service.ts:469](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L469) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 22 | `AWS-S3-005` | [packages/activestorage/lib/service/s3-service.ts:547](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L547) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 23 | `AWS-S3-005` | [packages/activestorage/lib/service/s3-service.ts:555](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L555) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 24 | `AWS-S3-005` | [packages/activestorage/test/service/s3-service.test.ts:32](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/test/service/s3-service.test.ts#L32) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 25 | `AWS-S3-007` | [packages/activestorage/lib/service/s3-service.ts:56](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L56) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 26 | `AWS-S3-008` | [packages/activestorage/lib/service/s3-service.ts:56](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activestorage/lib/service/s3-service.ts#L56) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 27 | `IOREDIS-009` | [packages/redis/lib/client.ts:823](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/redis/lib/client.ts#L823) | Cannot verify ioredis#Redis protocol |
| 28 | `IOREDIS-010` | [packages/redis/lib/client.ts:823](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/redis/lib/client.ts#L823) | Cannot verify ioredis#Redis sentinels |
| 29 | `IOREDIS-011` | [packages/redis/lib/client.ts:823](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/redis/lib/client.ts#L823) | Cannot verify ioredis#Redis name |
| 30 | `IOREDIS-016` | [packages/redis/lib/client.ts:823](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/redis/lib/client.ts#L823) | Cannot verify ioredis#Redis retryStrategy |
| 31 | `IOREDIS-017` | [packages/redis/lib/client.ts:823](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/redis/lib/client.ts#L823) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 32 | `IOREDIS-019` | [packages/redis/lib/client.ts:823](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/redis/lib/client.ts#L823) | Cannot verify ioredis#Redis himportFieldsets |
| 33 | `MYSQL2-002` | [packages/activerecord/test/support/template-global-setup.ts:244](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/support/template-global-setup.ts#L244) | Cannot verify mysql2/promise#default.createConnection ssl |
| 34 | `MYSQL2-002` | [packages/activerecord/test/support/template-global-setup.ts:280](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/support/template-global-setup.ts#L280) | Cannot verify mysql2/promise#default.createConnection ssl |
| 35 | `MYSQL2-002` | [packages/mysql2/lib/client.ts:1017](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/mysql2/lib/client.ts#L1017) | Cannot verify mysql2/promise#default.createConnection ssl |
| 36 | `MYSQL2-002` | [packages/mysql2/lib/client.ts:1019](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/mysql2/lib/client.ts#L1019) | Cannot verify mysql2#default.createConnection ssl |
| 37 | `MYSQL2-003` | [packages/activerecord/test/support/mysql-server-version.ts:13](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/support/mysql-server-version.ts#L13) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 38 | `MYSQL2-003` | [packages/activerecord/test/support/template-global-setup.ts:244](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/support/template-global-setup.ts#L244) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 39 | `MYSQL2-003` | [packages/activerecord/test/support/template-global-setup.ts:280](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/support/template-global-setup.ts#L280) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 40 | `MYSQL2-003` | [packages/mysql2/lib/client.ts:1017](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/mysql2/lib/client.ts#L1017) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 41 | `MYSQL2-003` | [packages/mysql2/lib/client.ts:1019](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/mysql2/lib/client.ts#L1019) | Cannot verify mysql2#default.createConnection maxPreparedStatements |
| 42 | `PG-004` | [packages/activerecord/test/cases/tasks/database-tasks-initialize-database.trails.test.ts:14](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/cases/tasks/database-tasks-initialize-database.trails.test.ts#L14) | Unresolved condition argument of pg#default.Client |
| 43 | `PG-004` | [packages/activerecord/test/support/template-global-setup.ts:169](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/support/template-global-setup.ts#L169) | Unresolved condition argument of pg#default.Client |
| 44 | `PG-004` | [packages/activerecord/test/support/template-global-setup.ts:191](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/support/template-global-setup.ts#L191) | Unresolved condition argument of pg#default.Client |
| 45 | `PG-006` | [packages/activerecord/test/cases/tasks/database-tasks-initialize-database.trails.test.ts:14](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/cases/tasks/database-tasks-initialize-database.trails.test.ts#L14) | Unresolved argument of pg#default.Client |
| 46 | `PG-008` | [packages/activerecord/test/cases/tasks/database-tasks-initialize-database.trails.test.ts:14](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/cases/tasks/database-tasks-initialize-database.trails.test.ts#L14) | Cannot verify pg#default.Client text |
| 47 | `PG-008` | [packages/activerecord/test/support/template-global-setup.ts:169](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/support/template-global-setup.ts#L169) | Cannot verify pg#default.Client text |
| 48 | `PG-008` | [packages/activerecord/test/support/template-global-setup.ts:191](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/support/template-global-setup.ts#L191) | Cannot verify pg#default.Client text |
| 49 | `PG-010` | [packages/activerecord/test/cases/tasks/database-tasks-initialize-database.trails.test.ts:14](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/cases/tasks/database-tasks-initialize-database.trails.test.ts#L14) | Unresolved condition argument of pg#default.Client |
| 50 | `PG-010` | [packages/activerecord/test/support/template-global-setup.ts:169](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/support/template-global-setup.ts#L169) | Unresolved condition argument of pg#default.Client |
| 51 | `PG-010` | [packages/activerecord/test/support/template-global-setup.ts:191](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/support/template-global-setup.ts#L191) | Unresolved condition argument of pg#default.Client |
| 52 | `PG-010` | [packages/activerecord/test/support/test-setup-worker-db.ts:52](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/support/test-setup-worker-db.ts#L52) | Unresolved argument of pg#default.Client |
| 53 | `PG-011` | [packages/activerecord/test/cases/adapters/postgresql/bytea.test.ts:110](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/cases/adapters/postgresql/bytea.test.ts#L110) | Cannot verify pg#default.Client sslnegotiation |
| 54 | `PG-011` | [packages/activerecord/test/cases/support/pg-template.trails.test.ts:25](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/cases/support/pg-template.trails.test.ts#L25) | Cannot verify pg#default.Client sslnegotiation |
| 55 | `PG-011` | [packages/activerecord/test/cases/tasks/database-tasks-initialize-database.trails.test.ts:11](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/cases/tasks/database-tasks-initialize-database.trails.test.ts#L11) | Cannot verify pg#default.Client sslnegotiation |
| 56 | `PG-011` | [packages/activerecord/test/support/describe-if-pg.ts:27](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/support/describe-if-pg.ts#L27) | Cannot verify pg#default.Client sslnegotiation |
| 57 | `PG-011` | [packages/activerecord/test/support/template-global-setup.ts:164](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/support/template-global-setup.ts#L164) | Cannot verify pg#default.Client sslnegotiation |
| 58 | `PG-011` | [packages/activerecord/test/support/template-global-setup.ts:201](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/support/template-global-setup.ts#L201) | Cannot verify pg#default.Client sslnegotiation |
| 59 | `PG-011` | [packages/pg/lib/engine/node-pg.ts:42](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/pg/lib/engine/node-pg.ts#L42) | Cannot verify pg#default.Client sslnegotiation |
| 60 | `PG-014` | [packages/activerecord/test/cases/adapters/postgresql/bytea.test.ts:110](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/cases/adapters/postgresql/bytea.test.ts#L110) | Cannot verify pg#default.Client ssl |
| 61 | `PG-014` | [packages/activerecord/test/cases/support/pg-template.trails.test.ts:25](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/cases/support/pg-template.trails.test.ts#L25) | Cannot verify pg#default.Client ssl |
| 62 | `PG-014` | [packages/activerecord/test/cases/tasks/database-tasks-initialize-database.trails.test.ts:11](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/cases/tasks/database-tasks-initialize-database.trails.test.ts#L11) | Cannot verify pg#default.Client ssl |
| 63 | `PG-014` | [packages/activerecord/test/support/describe-if-pg.ts:27](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/support/describe-if-pg.ts#L27) | Cannot verify pg#default.Client ssl |
| 64 | `PG-014` | [packages/activerecord/test/support/template-global-setup.ts:164](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/support/template-global-setup.ts#L164) | Cannot verify pg#default.Client ssl |
| 65 | `PG-014` | [packages/activerecord/test/support/template-global-setup.ts:201](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/activerecord/test/support/template-global-setup.ts#L201) | Cannot verify pg#default.Client ssl |
| 66 | `PG-014` | [packages/pg/lib/engine/node-pg.ts:42](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/pg/lib/engine/node-pg.ts#L42) | Cannot verify pg#default.Client ssl |
| 67 | `VITE-001` | [examples/browser-sqlite/web/vite.config.ts:8](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/examples/browser-sqlite/web/vite.config.ts#L8) | Unresolved argument of vite#mergeConfig |
| 68 | `VITE-001` | [packages/website/playground/vite.config.ts:147](https://github.com/blazetrailsdev/trails/blob/e26a02cb7489a8072e62aa077c70f84c71b1b5d1/packages/website/playground/vite.config.ts#L147) | Unresolved argument of vite#mergeConfig |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 981 | 0 | 0 |
| `pg` | 8.23.1 | 2 | 64 | 25 | 7 |
| `@aws-sdk/client-s3` | 3.1194.0 | 0 | 3 | 26 | 12 |
| `mysql2` | 3.27.0 | 1 | 15 | 9 | 0 |
| `vite` | 5.4.21, 8.4.5 | 0 | 13 | 2 | 0 |
| `ioredis` | 6.2.0 | 0 | 1 | 6 | 2 |
| `react` | 19.3.1 | 0 | 7 | 0 | 0 |
| `playwright` | 1.65.2 | 0 | 5 | 0 | 0 |
| `nodemailer` | 10.6.8 | 0 | 1 | 0 | 0 |
| `@sveltejs/kit` | 3.7.0 | 0 | 0 | 0 | 0 |
| `svelte` | 5.62.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **3** | **1,090** | **68** | **21** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 14 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 10 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 1 | 0 | 11 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 1 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 1 | 1 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 0 | 0 | 2 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 3 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 3 | 4 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 2 | 5 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 1 | 1 | 0 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 6 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 9 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 4 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 3 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 2 | 6 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 3 | 6 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 9 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 5 | 4 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 1 | 7 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 7 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 7 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 8 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 9 | 0 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 5 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 5 | 0 | 0 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 1 | 2 | 0 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 3 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 9 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 246 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 715 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 3 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 11 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 5 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 5.4.21 (rules cover 8.x).
- **No matching code.** The rules for `@sveltejs/kit`, `svelte`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 2 bundled or binary files were left out.
- **No rule pack.** 94 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@37signals/lexxy`, `@aws-sdk/lib-storage`, `@aws-sdk/s3-request-presigner`, `@cloudflare/workers-types`, `@eslint/js`, `@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/fira-code`, `@fontsource-variable/instrument-sans`, `@fontsource-variable/jetbrains-mono`, `@google-cloud/storage`, `@hotwired/stimulus`, `@hotwired/turbo-rails`, `@js-temporal/polyfill`, `@msgpack/msgpack`, `@noble/ciphers`, `@noble/hashes`, `@parcel/watcher`, `@rails/actioncable`, `@rails/actiontext`, `@rails/activestorage`, `@seriousme/openapi-schema-validator`, `@sinonjs/fake-timers`, `@sqlite.org/sqlite-wasm`, `@sveltejs/adapter-static`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@testing-library/dom`, `@types/better-sqlite3`, `@types/jsdom`, `@types/node`, `@types/nodemailer`, `@types/openid`, `@types/path-browserify`, `@types/pg`, `@types/react`, `@types/sinonjs__fake-timers`, `@types/smtp-server`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitest/coverage-v8`, `@vitest/eslint-plugin`, `ajv`, `ajv-cli`, `babel-preset-expo`, `bcryptjs`, `better-sqlite3`, `buffer`, `ci`, `diff`, `electron`, `esbuild`, `eslint`, `eslint-config-prettier`, `eslint-plugin-unused-imports`, `expo`, `expo-crypto`, `expo-sqlite`, `husky`, `jsdom`, `left-pad`, `libsql`, `libxml2-wasm`, `lint-staged`, `marked`, `memjs`, `miniflare`, `monaco-editor`, `openid`, `parse5`, `path-browserify`, `playwright-core`, `prettier`, `prismjs`, `react-native`, `right-pad`, `shiki`, `smtp-server`, `tinyglobby`, `trix`, `ts-json-schema-generator`, `ts-morph`, `tsx`, `typedoc`, `typedoc-plugin-markdown`, `typescript`, `typescript-5`, `typescript-6`, `typescript-eslint`, `vite-plugin-ruby`, `vitepress`, `wasm-vips`, `websocket-driver`, `wrangler`, `yaml`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/blazetrailsdev/trails.git
cd trails
git checkout e26a02cb7489a8072e62aa077c70f84c71b1b5d1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

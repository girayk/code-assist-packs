# MaddyUnderStars/shoot

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [MaddyUnderStars/shoot](https://github.com/MaddyUnderStars/shoot), "Activitypub federated instant messaging server" |
| Commit | [`ebe0691`](https://github.com/MaddyUnderStars/shoot/tree/ebe0691e73eed469dda6fe0611babfafcf8dbe69) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 252 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 806 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 697 | The code follows the rule |
| Open | 30 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 78 | The rule does not concern this place or the installed version |
| **Total** | **806** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MaddyUnderStars__shoot.csv](MaddyUnderStars__shoot.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `PG-006`, 1 place

| | |
|---|---|
| Rule | `PG-006` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698)) |
| Severity | Warning |
| Library | `pg` 8.23.0 |
| Review | Not reviewed |

**Problem.** Query text is sent verbatim, so interpolating runtime values into it bypasses parameter binding.

**Fix.** Use parameters instead: client.query('SELECT * FROM t WHERE id = $1', [id]) or a { text, values } config object.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 30 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **30** | |

<details>
<summary>All 30 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/util/storage/s3.ts:42](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/src/util/storage/s3.ts#L42) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/util/storage/s3.ts:67](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/src/util/storage/s3.ts#L67) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/util/storage/s3.ts:89](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/src/util/storage/s3.ts#L89) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 4 | `AWS-S3-004` | [src/util/storage/s3.ts:101](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/src/util/storage/s3.ts#L101) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 5 | `AWS-S3-004` | [src/util/storage/s3.ts:116](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/src/util/storage/s3.ts#L116) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 6 | `AWS-S3-007` | [src/util/storage/s3.ts:20](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/src/util/storage/s3.ts#L20) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 7 | `AWS-S3-008` | [src/util/storage/s3.ts:20](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/src/util/storage/s3.ts#L20) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 8 | `BULLMQ-002` | [src/push/notifications.ts:94](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/src/push/notifications.ts#L94) | Unresolved argument of bullmq#Queue |
| 9 | `BULLMQ-002` | [src/util/activitypub/inbox/index.ts:13](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/src/util/activitypub/inbox/index.ts#L13) | Unresolved argument of bullmq#Queue |
| 10 | `JWT-002` | [src/util/storage/local.ts:40](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/src/util/storage/local.ts#L40) | Unresolved argument of jsonwebtoken#default.sign |
| 11 | `JWT-002` | [src/util/voice.ts:93](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/src/util/voice.ts#L93) | Unresolved argument of jsonwebtoken#default.sign |
| 12 | `JWT-003` | [src/http/api/upload/index.ts:19](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/src/http/api/upload/index.ts#L19) | Unresolved argument of jsonwebtoken#default.verify |
| 13 | `JWT-003` | [src/util/voice.ts:44](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/src/util/voice.ts#L44) | Unresolved argument of jsonwebtoken#default.verify |
| 14 | `JWT-004` | [src/http/api/upload/index.ts:19](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/src/http/api/upload/index.ts#L19) | Unresolved argument of jsonwebtoken#default.verify |
| 15 | `JWT-009` | [src/http/api/upload/index.ts:19](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/src/http/api/upload/index.ts#L19) | Cannot verify jsonwebtoken#default.verify algorithms |
| 16 | `JWT-010` | [src/http/api/upload/index.ts:19](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/src/http/api/upload/index.ts#L19) | Cannot verify jsonwebtoken#default.verify nonce |
| 17 | `JWT-013` | [src/http/api/upload/index.ts:19](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/src/http/api/upload/index.ts#L19) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 18 | `JWT-014` | [src/http/api/upload/index.ts:19](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/src/http/api/upload/index.ts#L19) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 19 | `JWT-016` | [src/http/api/upload/index.ts:19](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/src/http/api/upload/index.ts#L19) | Cannot verify jsonwebtoken#default.verify algorithms |
| 20 | `JWT-017` | [src/http/api/upload/index.ts:19](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/src/http/api/upload/index.ts#L19) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |
| 21 | `PG-004` | [test/testUtils/database.ts:12](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/test/testUtils/database.ts#L12) | Unresolved condition argument of pg#Client |
| 22 | `PG-008` | [test/testUtils/database.ts:12](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/test/testUtils/database.ts#L12) | Cannot verify pg#Client text |
| 23 | `PG-010` | [test/testUtils/database.ts:12](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/test/testUtils/database.ts#L12) | Unresolved condition argument of pg#Client |
| 24 | `PG-011` | [test/fixture.ts:35](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/test/fixture.ts#L35) | Cannot verify pg#Client sslnegotiation |
| 25 | `PG-011` | [test/http/s2s/guilds.test.ts:78](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/test/http/s2s/guilds.test.ts#L78) | Cannot verify pg#Client sslnegotiation |
| 26 | `PG-011` | [test/testUtils/database.ts:7](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/test/testUtils/database.ts#L7) | Cannot verify pg#Client sslnegotiation |
| 27 | `PG-014` | [test/fixture.ts:35](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/test/fixture.ts#L35) | Cannot verify pg#Client ssl |
| 28 | `PG-014` | [test/http/s2s/guilds.test.ts:78](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/test/http/s2s/guilds.test.ts#L78) | Cannot verify pg#Client ssl |
| 29 | `PG-014` | [test/testUtils/database.ts:7](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/test/testUtils/database.ts#L7) | Cannot verify pg#Client ssl |
| 30 | `SUPERTEST-001` | [test/testUtils/testfetch.ts:14](https://github.com/MaddyUnderStars/shoot/blob/ebe0691e73eed469dda6fe0611babfafcf8dbe69/test/testUtils/testfetch.ts#L14) | Unresolved argument of supertest#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.5.4 | 0 | 370 | 0 | 0 |
| `supertest` | 7.2.2 | 0 | 286 | 1 | 0 |
| `express` | 4.22.2 | 0 | 0 | 0 | 72 |
| `jsonwebtoken` | 9.0.3 | 0 | 19 | 11 | 2 |
| `pg` | 8.23.0 | 1 | 14 | 9 | 1 |
| `@aws-sdk/client-s3` | 3.1124.0 | 0 | 5 | 7 | 0 |
| `bullmq` | 6.3.4 | 0 | 2 | 2 | 0 |
| `cors` | 2.8.6 | 0 | 0 | 0 | 2 |
| `typeorm` | 1.1.1 | 0 | 1 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 1 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **697** | **30** | **78** |

<details>
<summary>Results by rule (51 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 5 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 5 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 0 | 1 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 1 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 2 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 2 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 70 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 1 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 1 | 1 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 1 | 1 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 1 | 1 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 1 | 1 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 2 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 1 | 1 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 1 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 1 | 1 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 3 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 3 | 0 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 3 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 46 | 1 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 150 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 46 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 44 | 0 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 3 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 132 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 5 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 11 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 216 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.22.2 (rules cover 5.x), `ioredis` 5.11.1 (rules cover 6.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 45 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@asteasolutions/zod-to-openapi`, `@aws-sdk/s3-request-presigner`, `@node-oauth/express-oauth-server`, `@node-oauth/oauth2-server`, `@shootpub/activitypub-types`, `@swc/core`, `@tailwindcss/cli`, `@testcontainers/postgresql`, `@types/bcrypt`, `@types/config`, `@types/cors`, `@types/express`, `@types/jsonwebtoken`, `@types/morgan`, `@types/node`, `@types/pg`, `@types/sinon`, `@types/supertest`, `@types/web-push`, `@types/ws`, `@vitest/coverage-v8`, `bcrypt`, `body-parser`, `bufferutil`, `config`, `domutils`, `express-handlebars`, `express-rate-limit`, `handlebars`, `htmlparser2`, `husky`, `lint-staged`, `morgan`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `patch-package`, `rabbitmq-stream-js-client`, `testcontainers`, `ts-deepmerge`, `typescript`, `unplugin-swc`, `uuid`, `web-push`, `ws`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MaddyUnderStars/shoot.git
cd shoot
git checkout ebe0691e73eed469dda6fe0611babfafcf8dbe69
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

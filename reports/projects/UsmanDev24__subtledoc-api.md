# UsmanDev24/subtledoc-api

The scan reported no problems. 59 of the 131 checks stayed open.

| | |
|---|---|
| Project | [UsmanDev24/subtledoc-api](https://github.com/UsmanDev24/subtledoc-api) |
| Commit | [`3c760df`](https://github.com/UsmanDev24/subtledoc-api/tree/3c760dfb180eeaffd9e2663b23c9f01494951d97) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 55 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 131 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 42 | The code follows the rule |
| Open | 59 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 30 | The rule does not concern this place or the installed version |
| **Total** | **131** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [UsmanDev24__subtledoc-api.csv](UsmanDev24__subtledoc-api.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 59 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **59** | |

<details>
<summary>All 59 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/lib/s3.ts:49](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/lib/s3.ts#L49) | Cannot verify @aws-sdk/client-s3#CreateBucketCommand Bucket |
| 2 | `AWS-S3-004` | [src/lib/s3.ts:54](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/lib/s3.ts#L54) | Cannot verify @aws-sdk/client-s3#HeadBucketCommand Bucket |
| 3 | `AWS-S3-004` | [src/lib/s3.ts:70](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/lib/s3.ts#L70) | Cannot verify @aws-sdk/client-s3#ListObjectsCommand Bucket |
| 4 | `AWS-S3-004` | [src/lib/s3.ts:75](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/lib/s3.ts#L75) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 5 | `AWS-S3-004` | [src/lib/s3.ts:86](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/lib/s3.ts#L86) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 6 | `AWS-S3-004` | [src/lib/s3.ts:121](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/lib/s3.ts#L121) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 7 | `AWS-S3-004` | [src/lib/s3.ts:132](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/lib/s3.ts#L132) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 8 | `AWS-S3-004` | [src/lib/s3.ts:154](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/lib/s3.ts#L154) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 9 | `AWS-S3-004` | [src/lib/s3.ts:159](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/lib/s3.ts#L159) | Cannot verify @aws-sdk/client-s3#DeleteBucketCommand Bucket |
| 10 | `AWS-S3-005` | [src/lib/s3.ts:75](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/lib/s3.ts#L75) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 11 | `AWS-S3-005` | [src/lib/s3.ts:86](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/lib/s3.ts#L86) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 12 | `AWS-S3-005` | [src/lib/s3.ts:154](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/lib/s3.ts#L154) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 13 | `AWS-S3-007` | [src/lib/s3.ts:43](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/lib/s3.ts#L43) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 14 | `AWS-S3-008` | [src/lib/s3.ts:43](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/lib/s3.ts#L43) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 15 | `VALIBOT-007` | [src/modules/docs/doc.routes.ts:73](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.routes.ts#L73) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-007` | [src/modules/docs/doc.routes.ts:74](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.routes.ts#L74) | Cannot verify valibot#pipe ~run |
| 17 | `VALIBOT-007` | [src/modules/docs/doc.routes.ts:113](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.routes.ts#L113) | Cannot verify valibot#pipe ~run |
| 18 | `VALIBOT-007` | [src/modules/docs/doc.schema.ts:26](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.schema.ts#L26) | Cannot verify valibot#pipe ~run |
| 19 | `VALIBOT-007` | [src/modules/docs/doc.schema.ts:31](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.schema.ts#L31) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-007` | [src/modules/docs/doc.schema.ts:32](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.schema.ts#L32) | Cannot verify valibot#pipe ~run |
| 21 | `VALIBOT-007` | [src/modules/docs/doc.schema.ts:111](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.schema.ts#L111) | Cannot verify valibot#pipe ~run |
| 22 | `VALIBOT-007` | [src/modules/docs/doc.schema.ts:112](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.schema.ts#L112) | Cannot verify valibot#pipe ~run |
| 23 | `VALIBOT-007` | [src/modules/docs/doc.schema.ts:118](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.schema.ts#L118) | Cannot verify valibot#pipe ~run |
| 24 | `VALIBOT-007` | [src/modules/docs/doc.schema.ts:123](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.schema.ts#L123) | Cannot verify valibot#pipe ~run |
| 25 | `VALIBOT-007` | [src/modules/docs/doc.schema.ts:124](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.schema.ts#L124) | Cannot verify valibot#pipe ~run |
| 26 | `VALIBOT-007` | [src/modules/docs/doc.schema.ts:127](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.schema.ts#L127) | Cannot verify valibot#pipe ~run |
| 27 | `VALIBOT-007` | [src/modules/files/files.schema.ts:24](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/files/files.schema.ts#L24) | Cannot verify valibot#pipe ~run |
| 28 | `VALIBOT-007` | [src/modules/files/files.schema.ts:25](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/files/files.schema.ts#L25) | Cannot verify valibot#pipe ~run |
| 29 | `VALIBOT-007` | [src/modules/files/files.schema.ts:28](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/files/files.schema.ts#L28) | Cannot verify valibot#pipe ~run |
| 30 | `VALIBOT-007` | [src/modules/keys/keys.schema.ts:27](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/keys/keys.schema.ts#L27) | Cannot verify valibot#pipe ~run |
| 31 | `VALIBOT-007` | [src/modules/tags/tags.schema.ts:12](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/tags/tags.schema.ts#L12) | Cannot verify valibot#pipe ~run |
| 32 | `VALIBOT-007` | [src/modules/tags/tags.schema.ts:16](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/tags/tags.schema.ts#L16) | Cannot verify valibot#pipe ~run |
| 33 | `VALIBOT-007` | [src/modules/tags/tags.schema.ts:17](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/tags/tags.schema.ts#L17) | Cannot verify valibot#pipe ~run |
| 34 | `VALIBOT-007` | [src/modules/tags/tags.schema.ts:18](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/tags/tags.schema.ts#L18) | Cannot verify valibot#pipe ~run |
| 35 | `VALIBOT-007` | [src/modules/tags/tags.schema.ts:21](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/tags/tags.schema.ts#L21) | Cannot verify valibot#pipe ~run |
| 36 | `VALIBOT-007` | [src/modules/users/users.schema.ts:21](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/users/users.schema.ts#L21) | Cannot verify valibot#pipe ~run |
| 37 | `VALIBOT-008` | [src/modules/docs/doc.routes.ts:73](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.routes.ts#L73) | Unresolved argument of valibot#pipe |
| 38 | `VALIBOT-008` | [src/modules/docs/doc.routes.ts:74](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.routes.ts#L74) | Unresolved argument of valibot#pipe |
| 39 | `VALIBOT-008` | [src/modules/docs/doc.routes.ts:113](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.routes.ts#L113) | Unresolved argument of valibot#pipe |
| 40 | `VALIBOT-008` | [src/modules/docs/doc.schema.ts:118](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.schema.ts#L118) | Unresolved argument of valibot#pipe |
| 41 | `VALIBOT-008` | [src/modules/docs/doc.schema.ts:123](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.schema.ts#L123) | Unresolved argument of valibot#pipe |
| 42 | `VALIBOT-008` | [src/modules/docs/doc.schema.ts:124](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.schema.ts#L124) | Unresolved argument of valibot#pipe |
| 43 | `VALIBOT-008` | [src/modules/docs/doc.schema.ts:127](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.schema.ts#L127) | Unresolved argument of valibot#pipe |
| 44 | `VALIBOT-008` | [src/modules/files/files.schema.ts:24](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/files/files.schema.ts#L24) | Unresolved argument of valibot#pipe |
| 45 | `VALIBOT-008` | [src/modules/files/files.schema.ts:25](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/files/files.schema.ts#L25) | Unresolved argument of valibot#pipe |
| 46 | `VALIBOT-008` | [src/modules/files/files.schema.ts:28](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/files/files.schema.ts#L28) | Unresolved argument of valibot#pipe |
| 47 | `VALIBOT-008` | [src/modules/keys/keys.schema.ts:27](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/keys/keys.schema.ts#L27) | Unresolved argument of valibot#pipe |
| 48 | `VALIBOT-008` | [src/modules/tags/tags.schema.ts:21](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/tags/tags.schema.ts#L21) | Unresolved argument of valibot#pipe |
| 49 | `VALIBOT-008` | [src/modules/users/users.schema.ts:21](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/users/users.schema.ts#L21) | Unresolved argument of valibot#pipe |
| 50 | `VALIBOT-010` | [src/modules/users/users.schema.ts:30](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/users/users.schema.ts#L30) | Unresolved argument of valibot#maxSize |
| 51 | `VALIBOT-015` | [src/modules/docs/doc.routes.ts:73](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.routes.ts#L73) | Cannot verify valibot#optional ~run |
| 52 | `VALIBOT-015` | [src/modules/docs/doc.routes.ts:74](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.routes.ts#L74) | Cannot verify valibot#optional ~run |
| 53 | `VALIBOT-015` | [src/modules/docs/doc.routes.ts:113](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.routes.ts#L113) | Cannot verify valibot#optional ~run |
| 54 | `VALIBOT-015` | [src/modules/docs/doc.schema.ts:42](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.schema.ts#L42) | Cannot verify valibot#optional ~run |
| 55 | `VALIBOT-015` | [src/modules/docs/doc.schema.ts:43](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.schema.ts#L43) | Cannot verify valibot#array ~run |
| 56 | `VALIBOT-015` | [src/modules/docs/doc.schema.ts:52](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.schema.ts#L52) | Cannot verify valibot#optional ~run |
| 57 | `VALIBOT-015` | [src/modules/docs/doc.schema.ts:53](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.schema.ts#L53) | Cannot verify valibot#array ~run |
| 58 | `VALIBOT-015` | [src/modules/docs/doc.schema.ts:133](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.schema.ts#L133) | Cannot verify valibot#optional ~run |
| 59 | `VALIBOT-015` | [src/modules/docs/doc.schema.ts:134](https://github.com/UsmanDev24/subtledoc-api/blob/3c760dfb180eeaffd9e2663b23c9f01494951d97/src/modules/docs/doc.schema.ts#L134) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.5.0 | 0 | 26 | 45 | 0 |
| `@aws-sdk/client-s3` | 3.1158.0 | 0 | 10 | 14 | 1 |
| `drizzle-orm` | 1.0.0-rc.6 | 0 | 0 | 0 | 23 |
| `better-auth` | 1.7.30 | 0 | 4 | 0 | 2 |
| `redis` | 6.3.0 | 0 | 2 | 0 | 4 |
| `hono` | 5.0.3 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **42** | **59** | **30** |

<details>
<summary>Results by rule (25 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 9 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 3 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 9 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 1 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 1 | 1 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 2 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 2 | 0 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 14 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 4 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 0 | 0 | 0 | 4 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 1 | 0 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 1 | 0 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 22 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 9 | 13 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 0 | 1 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 1 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 1 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 9 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 15 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.6 (rules cover 0.x).
- **No matching code.** The rules for `hono`, `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/lib-storage`, `@aws-sdk/s3-request-presigner`, `@better-auth/drizzle-adapter`, `@dotenvx/dotenvx`, `@getbrevo/brevo`, `@hono/standard-validator`, `@types/bun`, `@types/debug`, `@types/pg`, `debug`, `drizzle-kit`, `libsodium-wrappers-sumo`, `tsx`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/UsmanDev24/subtledoc-api.git
cd subtledoc-api
git checkout 3c760dfb180eeaffd9e2663b23c9f01494951d97
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

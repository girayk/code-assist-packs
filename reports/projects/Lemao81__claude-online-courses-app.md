# Lemao81/claude-online-courses-app

The scan reported no problems. 43 of the 253 checks stayed open.

| | |
|---|---|
| Project | [Lemao81/claude-online-courses-app](https://github.com/Lemao81/claude-online-courses-app) |
| Commit | [`ab0dd04`](https://github.com/Lemao81/claude-online-courses-app/tree/ab0dd04b1536278e988133c1a9e7fa3a5c984574) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 178 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 253 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 207 | The code follows the rule |
| Open | 43 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **253** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Lemao81__claude-online-courses-app.csv](Lemao81__claude-online-courses-app.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 23 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 20 | It is added in a way that the source does not show completely. |
| **Total** | **43** | |

<details>
<summary>All 43 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/server/db/seed/seed.ts:63](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/db/seed/seed.ts#L63) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/server/storage/operations.db.test.ts:22](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/storage/operations.db.test.ts#L22) | Cannot verify @aws-sdk/client-s3#CreateBucketCommand Bucket |
| 3 | `AWS-S3-004` | [src/server/storage/operations.db.test.ts:34](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/storage/operations.db.test.ts#L34) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-004` | [src/server/storage/operations.ts:35](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/storage/operations.ts#L35) | Cannot verify @aws-sdk/client-s3#HeadBucketCommand Bucket |
| 5 | `AWS-S3-004` | [src/server/storage/operations.ts:53](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/storage/operations.ts#L53) | Cannot verify @aws-sdk/client-s3#CreateBucketCommand Bucket |
| 6 | `AWS-S3-004` | [src/server/storage/operations.ts:80](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/storage/operations.ts#L80) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 7 | `AWS-S3-004` | [src/server/storage/operations.ts:91](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/storage/operations.ts#L91) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 8 | `AWS-S3-004` | [src/server/storage/operations.ts:104](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/storage/operations.ts#L104) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 9 | `AWS-S3-004` | [src/server/storage/operations.ts:114](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/storage/operations.ts#L114) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 10 | `AWS-S3-005` | [src/server/db/seed/seed.ts:63](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/db/seed/seed.ts#L63) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 11 | `AWS-S3-005` | [src/server/db/thumbnails-helpers.db.test.ts:21](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/db/thumbnails-helpers.db.test.ts#L21) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 12 | `AWS-S3-005` | [src/server/db/videos-helpers.db.test.ts:27](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/db/videos-helpers.db.test.ts#L27) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 13 | `AWS-S3-005` | [src/server/storage/operations.ts:80](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/storage/operations.ts#L80) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 14 | `AWS-S3-005` | [src/server/storage/operations.ts:91](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/storage/operations.ts#L91) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 15 | `AWS-S3-005` | [src/server/storage/operations.ts:104](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/storage/operations.ts#L104) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 16 | `AWS-S3-005` | [src/server/storage/operations.ts:114](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/storage/operations.ts#L114) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 17 | `DRIZZLE-005` | [tests/e2e/fixtures.ts:31](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/tests/e2e/fixtures.ts#L31) | Unresolved argument of drizzle-orm#sql.join |
| 18 | `DRIZZLE-009` | [src/server/db/seed/seed.ts:90](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/db/seed/seed.ts#L90) | Cannot verify drizzle-orm/node-postgres#drizzle target, set |
| 19 | `DRIZZLE-018` | [src/server/db/seed/seed.ts:83](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/db/seed/seed.ts#L83) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 20 | `DRIZZLE-018` | [src/server/db/seed/seed.ts:90](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/db/seed/seed.ts#L90) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 21 | `DRIZZLE-018` | [src/server/functions/courses-functions.ts:35](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/functions/courses-functions.ts#L35) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 22 | `DRIZZLE-020` | [src/server/db/seed/seed.ts:90](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/db/seed/seed.ts#L90) | Cannot verify drizzle-orm/node-postgres#drizzle set |
| 23 | `REACT-022` | [src/hooks/use-escape-key.ts:6](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/hooks/use-escape-key.ts#L6) | Unresolved argument of react#useEffectEvent |
| 24 | `TQ-ROUTER-004` | [src/router.tsx:12](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/router.tsx#L12) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 25 | `TQ-ROUTER-008` | [src/server/functions/courses-functions.ts:95](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/functions/courses-functions.ts#L95) | A condition decides whether @tanstack/react-router#redirect runs |
| 26 | `TQ-ROUTER-008` | [src/server/functions/courses-functions.ts:209](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/functions/courses-functions.ts#L209) | A condition decides whether @tanstack/react-router#redirect runs |
| 27 | `TQ-ROUTER-008` | [src/server/functions/courses-functions.ts:243](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/functions/courses-functions.ts#L243) | A condition decides whether @tanstack/react-router#redirect runs |
| 28 | `TQ-ROUTER-009` | [src/server/functions/chapters-functions.ts:38](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/functions/chapters-functions.ts#L38) | A condition decides whether @tanstack/react-router#notFound runs |
| 29 | `TQ-ROUTER-009` | [src/server/functions/chapters-functions.ts:86](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/functions/chapters-functions.ts#L86) | A condition decides whether @tanstack/react-router#notFound runs |
| 30 | `TQ-ROUTER-009` | [src/server/functions/chapters-functions.ts:122](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/functions/chapters-functions.ts#L122) | A condition decides whether @tanstack/react-router#notFound runs |
| 31 | `TQ-ROUTER-009` | [src/server/functions/chapters-functions.ts:150](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/functions/chapters-functions.ts#L150) | A condition decides whether @tanstack/react-router#notFound runs |
| 32 | `TQ-ROUTER-009` | [src/server/functions/courses-functions.ts:91](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/functions/courses-functions.ts#L91) | A condition decides whether @tanstack/react-router#notFound runs |
| 33 | `TQ-ROUTER-009` | [src/server/functions/courses-functions.ts:167](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/functions/courses-functions.ts#L167) | A condition decides whether @tanstack/react-router#notFound runs |
| 34 | `TQ-ROUTER-009` | [src/server/functions/courses-functions.ts:205](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/functions/courses-functions.ts#L205) | A condition decides whether @tanstack/react-router#notFound runs |
| 35 | `TQ-ROUTER-009` | [src/server/functions/courses-functions.ts:239](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/functions/courses-functions.ts#L239) | A condition decides whether @tanstack/react-router#notFound runs |
| 36 | `TQ-ROUTER-009` | [src/server/functions/lessons-functions.ts:41](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/functions/lessons-functions.ts#L41) | A condition decides whether @tanstack/react-router#notFound runs |
| 37 | `TQ-ROUTER-009` | [src/server/functions/lessons-functions.ts:55](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/functions/lessons-functions.ts#L55) | A condition decides whether @tanstack/react-router#notFound runs |
| 38 | `TQ-ROUTER-009` | [src/server/functions/lessons-functions.ts:105](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/functions/lessons-functions.ts#L105) | A condition decides whether @tanstack/react-router#notFound runs |
| 39 | `TQ-ROUTER-009` | [src/server/functions/lessons-functions.ts:141](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/functions/lessons-functions.ts#L141) | A condition decides whether @tanstack/react-router#notFound runs |
| 40 | `TQ-ROUTER-009` | [src/server/functions/lessons-functions.ts:191](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/functions/lessons-functions.ts#L191) | A condition decides whether @tanstack/react-router#notFound runs |
| 41 | `TQ-ROUTER-009` | [src/server/functions/thumbnails-functions.ts:26](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/functions/thumbnails-functions.ts#L26) | A condition decides whether @tanstack/react-router#notFound runs |
| 42 | `TQ-ROUTER-009` | [src/server/functions/videos-functions.ts:46](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/functions/videos-functions.ts#L46) | A condition decides whether @tanstack/react-router#notFound runs |
| 43 | `TQ-ROUTER-009` | [src/server/functions/videos-functions.ts:108](https://github.com/Lemao81/claude-online-courses-app/blob/ab0dd04b1536278e988133c1a9e7fa3a5c984574/src/server/functions/videos-functions.ts#L108) | A condition decides whether @tanstack/react-router#notFound runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 0.45.2 | 0 | 81 | 6 | 0 |
| `zod` | 4.4.3 | 0 | 58 | 0 | 0 |
| `@tanstack/react-router` | 1.170.16 | 0 | 17 | 20 | 0 |
| `@aws-sdk/client-s3` | 3.1151.0 | 0 | 14 | 16 | 1 |
| `react` | 19.2.7 | 0 | 14 | 1 | 0 |
| `@vitejs/plugin-react` | 6.0.3 | 0 | 5 | 0 | 2 |
| `pg-boss` | 12.26.4 | 0 | 7 | 0 | 0 |
| `@tanstack/react-form` | 1.33.0 | 0 | 6 | 0 | 0 |
| `@tanstack/react-query` | 5.107.1 | 0 | 1 | 0 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 1 | 0 | 0 |
| `pg` | 8.22.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.1.0 | 0 | 1 | 0 | 0 |
| `vitest` | 5.0.3 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **207** | **43** | **3** |

<details>
<summary>Results by rule (49 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 2 | 9 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 1 | 7 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 9 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 10 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 8 | 0 | 0 |
| [`DRIZZLE-009`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 36 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 3 | 3 | 0 |
| [`DRIZZLE-020`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 18 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 3 | 0 | 0 |
| [`PGBOSS-003`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/workers.md#L11-L16) | 0 | 2 | 0 | 0 |
| [`PGBOSS-004`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/scheduling.md#L151-L160) | 0 | 1 | 0 | 0 |
| [`PGBOSS-006`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/package.json#L1-L13) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 7 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 0 | 1 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 3 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-006`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/getRouteApiFunction.md#L8-L16) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 3 | 3 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 0 | 16 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 8 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 17 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 38 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 44 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@biomejs/biome`, `@chakra-ui/cli`, `@chakra-ui/react`, `@clerk/tanstack-react-start`, `@clerk/testing`, `@dnd-kit/abstract`, `@dnd-kit/helpers`, `@dnd-kit/react`, `@emotion/react`, `@fontsource-variable/albert-sans`, `@fontsource-variable/figtree`, `@fontsource-variable/fraunces`, `@fontsource-variable/manrope`, `@fontsource-variable/roboto`, `@pg-boss/dashboard`, `@playwright/test`, `@stylistic/eslint-plugin`, `@tanstack/devtools-vite`, `@tanstack/react-devtools`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@tanstack/react-router-ssr-query`, `@tanstack/react-start`, `@tanstack/router-cli`, `@testcontainers/postgresql`, `@testing-library/dom`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `cross-env`, `dotenv`, `drizzle-kit`, `drizzle-seed`, `eslint`, `jsdom`, `lucide-react`, `next-themes`, `react-icons`, `testcontainers`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Lemao81/claude-online-courses-app.git
cd claude-online-courses-app
git checkout ab0dd04b1536278e988133c1a9e7fa3a5c984574
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

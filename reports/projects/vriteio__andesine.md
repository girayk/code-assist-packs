# vriteio/andesine

The scan reported no problems. 61 of the 2,564 checks stayed open.

| | |
|---|---|
| Project | [vriteio/andesine](https://github.com/vriteio/andesine) |
| Commit | [`3f852a1`](https://github.com/vriteio/andesine/tree/3f852a18b1d46380d2f12dda4153dabf5b5e2de5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,972 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,564 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2,439 | The code follows the rule |
| Open | 61 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 64 | The rule does not concern this place or the installed version |
| **Total** | **2,564** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [vriteio__andesine.csv](vriteio__andesine.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 41 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 20 | It is added in a way that the source does not show completely. |
| **Total** | **61** | |

<details>
<summary>All 61 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ASTRO-012` | [apps/landing/src/components/shared/screenshot/get-screenshot.ts:8](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/landing/src/components/shared/screenshot/get-screenshot.ts#L8) | Cannot verify astro:assets#getImage src |
| 2 | `AWS-S3-004` | [apps/backend/src/services/assets/get.ts:137](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/services/assets/get.ts#L137) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [packages/private/server/src/assets/storage.ts:79](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/packages/private/server/src/assets/storage.ts#L79) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-004` | [packages/private/server/src/assets/storage.ts:90](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/packages/private/server/src/assets/storage.ts#L90) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 5 | `AWS-S3-004` | [packages/private/server/src/assets/storage.ts:116](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/packages/private/server/src/assets/storage.ts#L116) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 6 | `AWS-S3-004` | [packages/private/server/src/assets/storage.ts:138](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/packages/private/server/src/assets/storage.ts#L138) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 7 | `AWS-S3-005` | [apps/backend/src/services/assets/get.ts:137](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/services/assets/get.ts#L137) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 8 | `AWS-S3-005` | [packages/private/server/src/assets/storage.ts:79](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/packages/private/server/src/assets/storage.ts#L79) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 9 | `AWS-S3-005` | [packages/private/server/src/assets/storage.ts:90](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/packages/private/server/src/assets/storage.ts#L90) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 10 | `BETTER-AUTH-004` | [apps/backend/src/lib/adapters/auth.ts:47](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/adapters/auth.ts#L47) | Cannot verify better-auth#betterAuth secret |
| 11 | `BULLMQ-002` | [apps/backend/src/lib/queue/client.ts:18](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/queue/client.ts#L18) | Unresolved argument of bullmq#Queue |
| 12 | `BULLMQ-002` | [apps/worker/src/index.ts:62](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/worker/src/index.ts#L62) | Unresolved argument of bullmq#Queue |
| 13 | `BULLMQ-002` | [apps/worker/src/webhooks/scheduler.ts:34](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/worker/src/webhooks/scheduler.ts#L34) | Unresolved argument of bullmq#Queue |
| 14 | `BULLMQ-003` | [apps/worker/src/index.ts:143](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/worker/src/index.ts#L143) | Unresolved argument of bullmq#Worker |
| 15 | `BULLMQ-003` | [apps/worker/src/webhooks/consumer.ts:91](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/worker/src/webhooks/consumer.ts#L91) | Unresolved argument of bullmq#Worker |
| 16 | `BULLMQ-005` | [apps/backend/src/lib/queue/schema-migrations.ts:43](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/queue/schema-migrations.ts#L43) | Cannot verify bullmq#Queue debounce |
| 17 | `BULLMQ-006` | [apps/backend/src/lib/queue/schema-migrations.ts:43](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/queue/schema-migrations.ts#L43) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 18 | `BULLMQ-007` | [apps/backend/src/lib/queue/schema-migrations.ts:43](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/queue/schema-migrations.ts#L43) | Cannot verify bullmq#Queue priority |
| 19 | `BULLMQ-008` | [apps/backend/src/lib/queue/schema-migrations.ts:43](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/queue/schema-migrations.ts#L43) | Cannot verify bullmq#Queue repeat |
| 20 | `BULLMQ-016` | [apps/backend/src/lib/queue/schema-migrations.ts:43](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/queue/schema-migrations.ts#L43) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 21 | `BULLMQ-017` | [apps/backend/src/lib/queue/schema-migrations.ts:43](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/queue/schema-migrations.ts#L43) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 22 | `DATEFNS-008` | [apps/web/src/pages/workspace/settings/billing/usage-section/index.tsx:77](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/web/src/pages/workspace/settings/billing/usage-section/index.tsx#L77) | Unresolved argument of date-fns#format |
| 23 | `DATEFNS-008` | [apps/web/src/pages/workspace/version-history/groups.ts:31](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/web/src/pages/workspace/version-history/groups.ts#L31) | A condition decides whether date-fns#format runs |
| 24 | `DATEFNS-008` | [apps/web/src/pages/workspace/version-history/groups.ts:31](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/web/src/pages/workspace/version-history/groups.ts#L31) | A condition decides whether date-fns#format runs |
| 25 | `DATEFNS-008` | [apps/web/src/pages/workspace/version-history/groups.ts:38](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/web/src/pages/workspace/version-history/groups.ts#L38) | A condition decides whether date-fns#format runs |
| 26 | `DATEFNS-008` | [apps/web/src/pages/workspace/version-history/groups.ts:47](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/web/src/pages/workspace/version-history/groups.ts#L47) | A condition decides whether date-fns#format runs |
| 27 | `DATEFNS-008` | [apps/web/src/pages/workspace/version-history/groups.ts:47](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/web/src/pages/workspace/version-history/groups.ts#L47) | A condition decides whether date-fns#format runs |
| 28 | `DATEFNS-009` | [packages/private/components/src/primitives/date-picker.tsx:33](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/packages/private/components/src/primitives/date-picker.tsx#L33) | A condition decides whether date-fns#parseISO runs |
| 29 | `DRIZZLE-005` | [apps/backend/src/lib/grants/index.ts:65](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/grants/index.ts#L65) | Unresolved argument of drizzle-orm#sql.join |
| 30 | `DRIZZLE-005` | [apps/backend/src/lib/policy/schema-migration.ts:58](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/policy/schema-migration.ts#L58) | A condition decides whether drizzle-orm#sql.join runs |
| 31 | `DRIZZLE-005` | [apps/backend/src/lib/publishing/revert-structure.ts:133](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/publishing/revert-structure.ts#L133) | Unresolved argument of drizzle-orm#sql.join |
| 32 | `DRIZZLE-005` | [apps/backend/src/lib/versioning/property-filters.ts:26](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/versioning/property-filters.ts#L26) | A condition decides whether drizzle-orm#sql.join runs |
| 33 | `DRIZZLE-005` | [apps/backend/src/services/collections/delete.ts:51](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/services/collections/delete.ts#L51) | Unresolved argument of drizzle-orm#sql.join |
| 34 | `FASTIFY-014` | [apps/backend/src/index.ts:136](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/index.ts#L136) | Cannot verify fastify#default handlerTimeout |
| 35 | `FASTIFY-016` | [apps/backend/src/index.ts:136](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/index.ts#L136) | Cannot verify fastify#default bodyLimit |
| 36 | `FASTIFY-021` | [apps/backend/src/index.ts:136](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/index.ts#L136) | Cannot verify fastify#default schema.body |
| 37 | `JOSE-002` | [apps/backend/src/lib/extensions/tokens.ts:47](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/extensions/tokens.ts#L47) | Unresolved argument of jose#importJWK |
| 38 | `JOSE-005` | [apps/backend/src/lib/extensions/tokens.ts:30](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/extensions/tokens.ts#L30) | Unresolved argument of jose#decodeJwt |
| 39 | `JOSE-010` | [apps/backend/src/lib/extensions/tokens.ts:47](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/extensions/tokens.ts#L47) | Cannot verify jose#importJWK alg |
| 40 | `NODEMAILER-002` | [apps/backend/src/lib/adapters/email/sender.ts:68](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/adapters/email/sender.ts#L68) | A condition decides whether nodemailer#createTransport runs |
| 41 | `NODEMAILER-003` | [apps/backend/src/lib/adapters/email/sender.ts:68](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/adapters/email/sender.ts#L68) | A condition decides whether nodemailer#createTransport runs |
| 42 | `NODEMAILER-004` | [apps/backend/src/lib/adapters/email/sender.ts:68](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/adapters/email/sender.ts#L68) | A condition decides whether nodemailer#createTransport runs |
| 43 | `NODEMAILER-007` | [apps/backend/src/lib/adapters/email/sender.ts:68](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/adapters/email/sender.ts#L68) | A condition decides whether nodemailer#createTransport runs |
| 44 | `NODEMAILER-008` | [apps/backend/src/lib/adapters/email/sender.ts:68](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/adapters/email/sender.ts#L68) | A condition decides whether nodemailer#createTransport runs |
| 45 | `NODEMAILER-009` | [apps/backend/src/lib/adapters/email/sender.ts:68](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/adapters/email/sender.ts#L68) | A condition decides whether nodemailer#createTransport runs |
| 46 | `NODEMAILER-010` | [apps/backend/src/lib/adapters/email/sender.ts:68](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/adapters/email/sender.ts#L68) | A condition decides whether nodemailer#createTransport runs |
| 47 | `NODEMAILER-011` | [apps/backend/src/lib/adapters/email/sender.ts:85](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/adapters/email/sender.ts#L85) | A condition decides whether nodemailer#createTransport runs |
| 48 | `OPENAPI-FETCH-007` | [packages/public/sdk/src/client.ts:121](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/packages/public/sdk/src/client.ts#L121) | Cannot verify openapi-fetch#default querySerializer |
| 49 | `RESEND-004` | [apps/backend/src/lib/adapters/email/sender.ts:26](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/adapters/email/sender.ts#L26) | A condition decides whether resend#Resend runs |
| 50 | `RESEND-005` | [apps/backend/src/lib/adapters/email/sender.ts:34](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/adapters/email/sender.ts#L34) | A condition decides whether resend#Resend runs |
| 51 | `ZOD-023` | [apps/backend/src/lib/billing/config-schema.ts:12](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/billing/config-schema.ts#L12) | Unresolved argument of zod#preprocess |
| 52 | `ZOD-023` | [apps/backend/src/lib/billing/config-schema.ts:15](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/billing/config-schema.ts#L15) | Unresolved argument of zod#preprocess |
| 53 | `ZOD-023` | [apps/backend/src/lib/billing/config-schema.ts:18](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/billing/config-schema.ts#L18) | Unresolved argument of zod#preprocess |
| 54 | `ZOD-023` | [apps/backend/src/lib/billing/config-schema.ts:21](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/backend/src/lib/billing/config-schema.ts#L21) | Unresolved argument of zod#preprocess |
| 55 | `ZOD-027` | [apps/web/src/lib/webmcp/tools.ts:60](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/apps/web/src/lib/webmcp/tools.ts#L60) | Unresolved argument of zod#object |
| 56 | `ZOD-027` | [packages/private/contracts/src/api/collections.ts:229](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/packages/private/contracts/src/api/collections.ts#L229) | Unresolved argument of zod#object |
| 57 | `ZOD-027` | [packages/private/contracts/src/api/entries.ts:319](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/packages/private/contracts/src/api/entries.ts#L319) | Unresolved argument of zod#object |
| 58 | `ZOD-027` | [packages/private/contracts/src/api/schemas.ts:84](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/packages/private/contracts/src/api/schemas.ts#L84) | Unresolved argument of zod#object |
| 59 | `ZOD-027` | [packages/private/contracts/src/extensions/registry.ts:80](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/packages/private/contracts/src/extensions/registry.ts#L80) | Unresolved argument of zod#object |
| 60 | `ZOD-029` | [packages/private/contracts/src/extensions/configuration.ts:144](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/packages/private/contracts/src/extensions/configuration.ts#L144) | A condition decides whether zod#enum runs |
| 61 | `ZOD-031` | [packages/private/contracts/src/extensions/configuration.ts:134](https://github.com/vriteio/andesine/blob/3f852a18b1d46380d2f12dda4153dabf5b5e2de5/packages/private/contracts/src/extensions/configuration.ts#L134) | A condition decides whether zod#array runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 2,191 | 11 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 81 | 5 | 0 |
| `pg` | 8.22.0 | 0 | 74 | 0 | 10 |
| `redis` | 6.2.0 | 0 | 46 | 0 | 28 |
| `bullmq` | 6.3.1 | 0 | 9 | 11 | 8 |
| `date-fns` | 4.4.0 | 0 | 9 | 7 | 0 |
| `@aws-sdk/client-s3` | 3.1127.0 | 0 | 5 | 8 | 1 |
| `fastify` | 5.12.8 | 0 | 7 | 3 | 4 |
| `astro` | 7.3.8 | 0 | 10 | 1 | 0 |
| `stripe` | 22.4.0 | 0 | 0 | 0 | 10 |
| `nodemailer` | 10.4.0 | 0 | 1 | 8 | 0 |
| `jose` | 6.2.8 | 0 | 2 | 3 | 0 |
| `openapi-fetch` | 0.17.0 | 0 | 1 | 1 | 2 |
| `better-auth` | 1.7.18 | 0 | 1 | 1 | 1 |
| `resend` | 6.18.1 | 0 | 1 | 2 | 0 |
| `vite` | 8.3.6 | 0 | 1 | 0 | 0 |
| `react` | 19.2.8 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2,439** | **61** | **64** |

<details>
<summary>Results by rule (97 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 2 | 0 | 0 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 4 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 2 | 0 | 0 |
| [`ASTRO-009`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/core/middleware/defineMiddleware.ts#L3-L5) | 0 | 1 | 0 | 0 |
| [`ASTRO-011`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L65-L75) | 0 | 1 | 0 | 0 |
| [`ASTRO-012`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L76-L85) | 0 | 0 | 1 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 5 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 3 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 4 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 1 | 3 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 1 | 2 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 2 | 1 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 2 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 1 | 2 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 2 | 1 | 0 |
| [`BULLMQ-012`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L137-L141) | 0 | 1 | 0 | 0 |
| [`BULLMQ-013`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L143-L147) | 0 | 1 | 0 | 0 |
| [`BULLMQ-014`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L149-L153) | 0 | 1 | 0 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 2 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 2 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 8 | 6 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 1 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 79 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 5 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 2 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 2 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 2 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 1 | 1 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 2 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 1 | 1 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 1 | 1 | 0 |
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 0 | 1 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 1 | 0 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 9 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 9 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 9 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 0 | 9 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 9 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 9 | 0 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 2 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 2 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 9 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 11 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 1 | 0 | 1 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 2 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 7 | 0 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 7 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 7 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 7 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 7 |
| [`REDIS-009`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/multi-command.ts#L232-L242) | 0 | 1 | 0 | 0 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 38 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 0 | 1 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 2 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 2 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 2 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 2 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 2 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 24 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 5 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 44 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 19 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 30 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 30 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 8 | 4 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 12 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 548 | 5 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 126 | 1 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 309 | 1 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 1,036 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `stripe` 22.4.0 (rules cover 23.x).
- **No matching code.** The rules for `react`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 174 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@anthropic-ai/mcpb`, `@ark-ui/solid`, `@astrojs/check`, `@astrojs/mdx`, `@astrojs/node`, `@astrojs/solid-js`, `@atlaskit/pragmatic-drag-and-drop`, `@atlaskit/pragmatic-drag-and-drop-hitbox`, `@aws-sdk/s3-request-presigner`, `@babel/core`, `@better-auth/cimd`, `@better-auth/drizzle-adapter`, `@better-auth/oauth-provider`, `@better-auth/passkey`, `@clack/prompts`, `@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/language`, `@codemirror/language-data`, `@codemirror/merge`, `@codemirror/state`, `@codemirror/view`, `@commander-js/extra-typings`, `@eslint/js`, `@fastify/cors`, `@fastify/middie`, `@fastify/static`, `@fastify/websocket`, `@floating-ui/dom`, `@fontsource-variable/jetbrains-mono`, `@fontsource-variable/nunito`, `@fontsource/nunito`, `@hocuspocus/common`, `@hocuspocus/extension-database`, `@hocuspocus/extension-redis`, `@hocuspocus/provider`, `@hocuspocus/server`, `@iconify-json/lucide`, `@iconify-json/simple-icons`, `@iconify-json/tabler`, `@iconify/json`, `@iconify/utils`, `@lezer/highlight`, `@markdoc/markdoc`, `@modelcontextprotocol/sdk`, `@orpc/client`, `@orpc/contract`, `@orpc/openapi`, `@orpc/server`, `@orpc/standard-server`, `@orpc/standard-server-node`, `@orpc/zod`, `@react-email/components`, `@react-email/render`, `@react-email/ui`, `@replit/codemirror-lang-solidity`, `@resvg/resvg-js`, `@scalar/json-magic`, `@scalar/openapi-parser`, `@signaldb/core`, `@signaldb/solid`, `@solid-primitives/media`, `@solid-primitives/scheduled`, `@solidjs/meta`, `@solidjs/router`, `@tanstack/solid-query`, `@tiptap/core`, `@tiptap/extension-blockquote`, `@tiptap/extension-bold`, `@tiptap/extension-bubble-menu`, `@tiptap/extension-bullet-list`, `@tiptap/extension-code`, `@tiptap/extension-code-block`, `@tiptap/extension-collaboration`, `@tiptap/extension-collaboration-caret`, `@tiptap/extension-document`, `@tiptap/extension-drag-handle`, `@tiptap/extension-gapcursor`, `@tiptap/extension-hard-break`, `@tiptap/extension-highlight`, `@tiptap/extension-horizontal-rule`, `@tiptap/extension-italic`, `@tiptap/extension-link`, `@tiptap/extension-list-item`, `@tiptap/extension-node-range`, `@tiptap/extension-ordered-list`, `@tiptap/extension-paragraph`, `@tiptap/extension-strike`, `@tiptap/extension-subscript`, `@tiptap/extension-superscript`, `@tiptap/extension-table`, `@tiptap/extension-task-item`, `@tiptap/extension-task-list`, `@tiptap/extension-text`, `@tiptap/extension-unique-id`, `@tiptap/pm`, `@tiptap/suggestion`, `@tiptap/y-tiptap`, `@types/babel__core`, `@types/d3-array`, `@types/d3-scale`, `@types/d3-shape`, `@types/hast`, `@types/mdast`, `@types/node`, `@types/pg`, `@types/proper-lockfile`, `@types/react`, `@types/three`, `@types/ws`, `@unocss/astro`, `@unocss/reset`, `acorn`, `ajv`, `ajv-formats`, `babel-preset-solid`, `base-x`, `chrono-node`, `clsx`, `commander`, `d3-array`, `d3-scale`, `d3-shape`, `dotenv-cli`, `drizzle-kit`, `eslint`, `eslint-config-prettier`, `globals`, `hast-util-from-html`, `hast-util-to-html`, `idb`, `lexorank`, `marked`, `mdast-util-mdx-jsx`, `nanoid`, `open`, `openapi-typescript`, `pagefind`, `posthog-js`, `posthog-node`, `prettier`, `prettier-plugin-astro`, `proper-lockfile`, `publint`, `react-email`, `remark-gfm`, `remark-mdx`, `remark-parse`, `remark-stringify`, `rolldown`, `rolldown-plugin-dts`, `sass-embedded`, `satori`, `satori-html`, `sharp`, `shiki`, `solid-js`, `three`, `tinykeys`, `tippy.js`, `tsx`, `turbo`, `typescript`, `typescript-eslint`, `unified`, `unocss`, `url-slug`, `vite-plugin-pwa`, `vite-plugin-solid`, `workbox-core`, `workbox-precaching`, `y-protocols`, `yaml`, `yjs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/vriteio/andesine.git
cd andesine
git checkout 3f852a18b1d46380d2f12dda4153dabf5b5e2de5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

# ansthsys/elysia-boilerplate

The scan reported no problems. 31 of the 232 checks stayed open.

| | |
|---|---|
| Project | [ansthsys/elysia-boilerplate](https://github.com/ansthsys/elysia-boilerplate), "Production-ready Elysia v1 + Bun REST API boilerplate." |
| Commit | [`d2e3b45`](https://github.com/ansthsys/elysia-boilerplate/tree/d2e3b4566c35f4ae173227ee4b7bca7f92218c66) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 161 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 232 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 157 | The code follows the rule |
| Open | 31 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 44 | The rule does not concern this place or the installed version |
| **Total** | **232** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ansthsys__elysia-boilerplate.csv](ansthsys__elysia-boilerplate.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 21 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| **Total** | **31** | |

<details>
<summary>All 31 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [src/infra/auth/index.ts:14](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/infra/auth/index.ts#L14) | Cannot verify better-auth#betterAuth secret |
| 2 | `DRIZZLE-006` | [src/infra/db/factories/users.ts:20](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/infra/db/factories/users.ts#L20) | A condition decides whether drizzle-orm/bun-sql#drizzle runs |
| 3 | `DRIZZLE-018` | [src/infra/db/factories/categories.ts:12](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/infra/db/factories/categories.ts#L12) | Unresolved argument of drizzle-orm/bun-sql#drizzle |
| 4 | `DRIZZLE-018` | [src/infra/db/factories/files.ts:26](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/infra/db/factories/files.ts#L26) | Unresolved argument of drizzle-orm/bun-sql#drizzle |
| 5 | `DRIZZLE-018` | [src/infra/db/factories/posts.ts:17](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/infra/db/factories/posts.ts#L17) | Unresolved argument of drizzle-orm/bun-sql#drizzle |
| 6 | `DRIZZLE-018` | [src/modules/audit/repository.ts:8](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/modules/audit/repository.ts#L8) | Unresolved argument of drizzle-orm/bun-sql#drizzle |
| 7 | `DRIZZLE-018` | [src/modules/categories/repository.ts:21](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/modules/categories/repository.ts#L21) | Unresolved argument of drizzle-orm/bun-sql#drizzle |
| 8 | `DRIZZLE-018` | [src/modules/files/repository.ts:23](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/modules/files/repository.ts#L23) | Unresolved argument of drizzle-orm/bun-sql#drizzle |
| 9 | `DRIZZLE-018` | [src/modules/notifications/repository.ts:9](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/modules/notifications/repository.ts#L9) | Unresolved argument of drizzle-orm/bun-sql#drizzle |
| 10 | `ELYSIA-004` | [src/http/plugins/openapi.ts:46](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/http/plugins/openapi.ts#L46) | A condition decides whether elysia#Elysia runs |
| 11 | `NODEMAILER-002` | [src/infra/mail.ts:16](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/infra/mail.ts#L16) | A condition decides whether nodemailer#default.createTransport runs |
| 12 | `NODEMAILER-003` | [src/infra/mail.ts:16](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/infra/mail.ts#L16) | A condition decides whether nodemailer#default.createTransport runs |
| 13 | `NODEMAILER-004` | [src/infra/mail.ts:16](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/infra/mail.ts#L16) | A condition decides whether nodemailer#default.createTransport runs |
| 14 | `NODEMAILER-007` | [src/infra/mail.ts:16](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/infra/mail.ts#L16) | A condition decides whether nodemailer#default.createTransport runs |
| 15 | `NODEMAILER-008` | [src/infra/mail.ts:16](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/infra/mail.ts#L16) | A condition decides whether nodemailer#default.createTransport runs |
| 16 | `NODEMAILER-009` | [src/infra/mail.ts:16](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/infra/mail.ts#L16) | A condition decides whether nodemailer#default.createTransport runs |
| 17 | `NODEMAILER-010` | [src/infra/mail.ts:16](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/infra/mail.ts#L16) | A condition decides whether nodemailer#default.createTransport runs |
| 18 | `PGBOSS-004` | [src/jobs/posts-digest.ts:31](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/jobs/posts-digest.ts#L31) | A condition decides whether pg-boss#PgBoss runs |
| 19 | `PINO-001` | [src/infra/logger.ts:33](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/infra/logger.ts#L33) | Cannot verify pino#default prettyPrint |
| 20 | `PINO-001` | [test/request-logger.test.ts:21](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/test/request-logger.test.ts#L21) | Cannot verify pino#default prettyPrint |
| 21 | `PINO-002` | [src/infra/logger.ts:33](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/infra/logger.ts#L33) | Cannot verify pino#default customLevels |
| 22 | `PINO-002` | [test/request-logger.test.ts:21](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/test/request-logger.test.ts#L21) | Cannot verify pino#default customLevels |
| 23 | `PINO-003` | [test/request-logger.test.ts:21](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/test/request-logger.test.ts#L21) | Cannot verify pino#default transport |
| 24 | `PINO-007` | [src/infra/logger.ts:33](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/infra/logger.ts#L33) | Cannot verify pino#default transport.targets |
| 25 | `PINO-007` | [test/request-logger.test.ts:21](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/test/request-logger.test.ts#L21) | Cannot verify pino#default transport.targets |
| 26 | `PINO-009` | [src/infra/logger.ts:33](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/infra/logger.ts#L33) | Cannot verify pino#default mixin |
| 27 | `PINO-009` | [test/request-logger.test.ts:21](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/test/request-logger.test.ts#L21) | Cannot verify pino#default mixin |
| 28 | `PINO-010` | [src/infra/logger.ts:33](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/infra/logger.ts#L33) | Cannot verify pino#default levelComparison |
| 29 | `PINO-010` | [test/request-logger.test.ts:21](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/test/request-logger.test.ts#L21) | Cannot verify pino#default levelComparison |
| 30 | `PINO-011` | [src/infra/logger.ts:33](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/src/infra/logger.ts#L33) | Cannot verify pino#default redact.paths |
| 31 | `PINO-011` | [test/request-logger.test.ts:21](https://github.com/ansthsys/elysia-boilerplate/blob/d2e3b4566c35f4ae173227ee4b7bca7f92218c66/test/request-logger.test.ts#L21) | Cannot verify pino#default redact.paths |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 0.45.4 | 0 | 144 | 8 | 0 |
| `elysia` | 1.4.34 | 0 | 2 | 1 | 40 |
| `pino` | 10.4.0 | 0 | 0 | 13 | 1 |
| `pg-boss` | 12.43.0 | 0 | 10 | 1 | 1 |
| `nodemailer` | 10.6.10 | 0 | 0 | 7 | 1 |
| `better-auth` | 1.7.31 | 0 | 1 | 1 | 1 |
| **Total** | | **0** | **157** | **31** | **44** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 10 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 7 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 5 | 1 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 121 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 1 | 7 | 0 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 1 | 1 | 40 |
| [`ELYSIA-006`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L678-L678) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 1 | 0 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 1 | 0 | 0 |
| [`PGBOSS-002`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L12-L18) | 0 | 2 | 0 | 0 |
| [`PGBOSS-003`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/workers.md#L11-L16) | 0 | 3 | 0 | 0 |
| [`PGBOSS-004`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/scheduling.md#L151-L160) | 0 | 0 | 1 | 0 |
| [`PGBOSS-006`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/package.json#L1-L13) | 0 | 0 | 0 | 1 |
| [`PGBOSS-007`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L149-L157) | 0 | 2 | 0 | 0 |
| [`PGBOSS-008`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L171-L179) | 0 | 2 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 2 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 2 | 0 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 2 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 2 | 0 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 2 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **Version not found.** The lock file does not show a usable version of `elysia`, so their rules did not run.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@better-auth/api-key`, `@biomejs/biome`, `@elysia/cors`, `@elysia/eden`, `@elysia/openapi`, `@faker-js/faker`, `@sinclair/typebox`, `@types/bun`, `@types/nodemailer`, `drizzle-kit`, `drizzle-typebox`, `elysia-rate-limit`, `file-type`, `husky`, `lint-staged`, `pino-pretty`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ansthsys/elysia-boilerplate.git
cd elysia-boilerplate
git checkout d2e3b4566c35f4ae173227ee4b7bca7f92218c66
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

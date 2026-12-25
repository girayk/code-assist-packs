# come25136/loutrejs

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [come25136/loutrejs](https://github.com/come25136/loutrejs) |
| Commit | [`dd0035e`](https://github.com/come25136/loutrejs/tree/dd0035ee0e62e42d67a233ad3f4111719df4cf8e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 651 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,420 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 780 | The code follows the rule |
| Open | 47 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 591 | The rule does not concern this place or the installed version |
| **Total** | **1,420** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [come25136__loutrejs.csv](come25136__loutrejs.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `GRAPHQL-026`, 2 places

| | |
|---|---|
| Rule | `GRAPHQL-026` ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/utilities/findSchemaChanges.ts#L157-L159)) |
| Severity | Warning |
| Library | `graphql` 17.1.0 |
| Review | Confirmed by reading the code |

**Problem.** `findBreakingChanges()` and `findDangerousChanges()` are deprecated in graphql 17 and removed in v18; both are thin filters over `findSchemaChanges()`.

**Fix.** Call `findSchemaChanges(oldSchema, newSchema)` once and handle the breaking, dangerous and safe change categories.

<details>
<summary>All 2 places</summary>

- [packages/cli/src/graphql-codegen.ts:738](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/packages/cli/src/graphql-codegen.ts#L738)
- [packages/cli/src/graphql-codegen.ts:739](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/packages/cli/src/graphql-codegen.ts#L739)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 43 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **47** | |

<details>
<summary>All 47 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `GRAPHQL-013` | [packages/graphql/src/execution.ts:121](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/packages/graphql/src/execution.ts#L121) | Cannot verify graphql#createSourceEventStream operation |
| 2 | `GRAPHQL-014` | [packages/graphql/src/errors.ts:28](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/packages/graphql/src/errors.ts#L28) | A condition decides whether graphql#GraphQLError runs |
| 3 | `GRAPHQL-014` | [packages/graphql/src/execution.ts:31](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/packages/graphql/src/execution.ts#L31) | A condition decides whether graphql#GraphQLError runs |
| 4 | `GRAPHQL-015` | [packages/graphql/src/errors.ts:28](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/packages/graphql/src/errors.ts#L28) | A condition decides whether graphql#GraphQLError runs |
| 5 | `GRAPHQL-015` | [packages/graphql/src/execution.ts:31](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/packages/graphql/src/execution.ts#L31) | A condition decides whether graphql#GraphQLError runs |
| 6 | `GRAPHQL-023` | [tests/graphql-codegen.integration.test.ts:309](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/graphql-codegen.integration.test.ts#L309) | Cannot verify graphql#graphql schema, source |
| 7 | `NEXT-IMAGE-001` | [website/components/home/runtime-section.tsx:88](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/website/components/home/runtime-section.tsx#L88) | Cannot verify next/image#default width, height |
| 8 | `NEXT-LINK-001` | [website/components/document-page.tsx:311](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/website/components/document-page.tsx#L311) | Cannot verify next/link#default href, as |
| 9 | `NEXT-LINK-001` | [website/components/text-link.tsx:27](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/website/components/text-link.tsx#L27) | Cannot verify next/link#default href, as |
| 10 | `PG-002` | [examples/database-postgres/src/database/postgres.ts:19](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/examples/database-postgres/src/database/postgres.ts#L19) | Unresolved argument of pg#Pool |
| 11 | `PG-005` | [examples/database-postgres/src/database/postgres.ts:19](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/examples/database-postgres/src/database/postgres.ts#L19) | Unresolved argument of pg#Pool |
| 12 | `PG-006` | [examples/database-postgres/src/database/postgres.ts:19](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/examples/database-postgres/src/database/postgres.ts#L19) | Unresolved argument of pg#Pool |
| 13 | `PG-008` | [examples/database-postgres/src/database/postgres.ts:19](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/examples/database-postgres/src/database/postgres.ts#L19) | Cannot verify pg#Pool text |
| 14 | `PG-010` | [examples/database-postgres/src/database/postgres.ts:19](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/examples/database-postgres/src/database/postgres.ts#L19) | Unresolved argument of pg#Pool |
| 15 | `PG-019` | [examples/database-postgres/src/database/postgres.ts:19](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/examples/database-postgres/src/database/postgres.ts#L19) | Unresolved argument of pg#Pool |
| 16 | `PRISMA-001` | [examples/database-prisma-postgres/src/database/prisma.ts:37](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/examples/database-prisma-postgres/src/database/prisma.ts#L37) | Unresolved argument of @prisma/client#PrismaClient |
| 17 | `ZOD-027` | [examples/graphql-auth/src/config/env.ts:5](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/examples/graphql-auth/src/config/env.ts#L5) | Unresolved argument of zod#z.object |
| 18 | `ZOD-027` | [examples/graphql-counter/src/config/env.ts:5](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/examples/graphql-counter/src/config/env.ts#L5) | Unresolved argument of zod#z.object |
| 19 | `ZOD-027` | [tests/application-model.test.ts:217](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/application-model.test.ts#L217) | Unresolved argument of zod#z.object |
| 20 | `ZOD-027` | [tests/di-model-consistency.test.ts:196](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/di-model-consistency.test.ts#L196) | Unresolved argument of zod#z.object |
| 21 | `ZOD-027` | [tests/di-model-consistency.test.ts:240](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/di-model-consistency.test.ts#L240) | Unresolved argument of zod#z.object |
| 22 | `ZOD-027` | [tests/di-model-consistency.test.ts:268](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/di-model-consistency.test.ts#L268) | Unresolved argument of zod#z.object |
| 23 | `ZOD-027` | [tests/environment.test.ts:165](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/environment.test.ts#L165) | Unresolved argument of zod#z.object |
| 24 | `ZOD-027` | [tests/fixtures/logger-di-app.ts:17](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/fixtures/logger-di-app.ts#L17) | Unresolved argument of zod#z.object |
| 25 | `ZOD-027` | [tests/fixtures/source-location-app.ts:15](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/fixtures/source-location-app.ts#L15) | Unresolved argument of zod#z.object |
| 26 | `ZOD-027` | [tests/graph.test.ts:40](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/graph.test.ts#L40) | Unresolved argument of zod#z.object |
| 27 | `ZOD-027` | [tests/logger-di.test.ts:233](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/logger-di.test.ts#L233) | Unresolved argument of zod#z.object |
| 28 | `ZOD-027` | [tests/logger-di.test.ts:489](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/logger-di.test.ts#L489) | Unresolved argument of zod#z.object |
| 29 | `ZOD-027` | [tests/logger-di.test.ts:680](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/logger-di.test.ts#L680) | Unresolved argument of zod#z.object |
| 30 | `ZOD-027` | [tests/module-api.test.ts:20](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/module-api.test.ts#L20) | Unresolved argument of zod#z.object |
| 31 | `ZOD-027` | [tests/types/application.test-d.ts:34](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/types/application.test-d.ts#L34) | Unresolved argument of zod#z.object |
| 32 | `ZOD-027` | [tests/types/application.test-d.ts:40](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/types/application.test-d.ts#L40) | Unresolved argument of zod#z.object |
| 33 | `ZOD-027` | [tests/types/application.test-d.ts:42](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/types/application.test-d.ts#L42) | Unresolved argument of zod#z.object |
| 34 | `ZOD-027` | [tests/unified-application.test.ts:61](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/unified-application.test.ts#L61) | Unresolved argument of zod#z.object |
| 35 | `ZOD-029` | [tests/di-model-consistency.test.ts:196](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/di-model-consistency.test.ts#L196) | Unresolved argument of zod#z.enum |
| 36 | `ZOD-029` | [tests/environment.test.ts:165](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/environment.test.ts#L165) | Unresolved argument of zod#z.enum |
| 37 | `ZOD-029` | [tests/fixtures/source-location-app.ts:15](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/fixtures/source-location-app.ts#L15) | Unresolved argument of zod#z.enum |
| 38 | `ZOD-029` | [tests/graph.test.ts:40](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/graph.test.ts#L40) | Unresolved argument of zod#z.enum |
| 39 | `ZOD-029` | [tests/logger-di.test.ts:680](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/logger-di.test.ts#L680) | Unresolved argument of zod#z.enum |
| 40 | `ZOD-056` | [tests/application-model.test.ts:217](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/application-model.test.ts#L217) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 41 | `ZOD-056` | [tests/fixtures/logger-di-app.ts:17](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/fixtures/logger-di-app.ts#L17) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 42 | `ZOD-056` | [tests/logger-di.test.ts:233](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/logger-di.test.ts#L233) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 43 | `ZOD-056` | [tests/logger-di.test.ts:489](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/logger-di.test.ts#L489) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 44 | `ZOD-056` | [tests/module-api.test.ts:20](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/module-api.test.ts#L20) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 45 | `ZOD-056` | [tests/types/application.test-d.ts:40](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/types/application.test-d.ts#L40) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 46 | `ZOD-056` | [tests/types/application.test-d.ts:40](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/types/application.test-d.ts#L40) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 47 | `ZOD-056` | [tests/types/application.test-d.ts:42](https://github.com/come25136/loutrejs/blob/dd0035ee0e62e42d67a233ad3f4111719df4cf8e/tests/types/application.test-d.ts#L42) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.6 | 0 | 181 | 3 | 581 |
| `zod` | 4.6.7 | 0 | 454 | 31 | 0 |
| `graphql` | 17.1.0 | 2 | 57 | 6 | 0 |
| `react` | 19.3.1 | 0 | 62 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 2 | 6 | 10 |
| `vitest` | 5.1.1 | 0 | 14 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 8 | 1 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **780** | **47** | **591** |

<details>
<summary>Results by rule (76 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 4 | 0 | 0 |
| [`GRAPHQL-013`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/execute.ts#L645-L652) | 0 | 0 | 1 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 3 | 2 | 0 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 3 | 2 | 0 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 12 | 0 | 0 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 12 | 0 | 0 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 12 | 0 | 0 |
| [`GRAPHQL-019`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L36-L45) | 0 | 2 | 0 | 0 |
| [`GRAPHQL-020`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L171-L173) | 0 | 2 | 0 | 0 |
| [`GRAPHQL-023`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L232-L248) | 0 | 0 | 1 | 0 |
| [`GRAPHQL-026`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/utilities/findSchemaChanges.ts#L157-L159) | 2 | 0 | 0 | 0 |
| [`GRAPHQL-027`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/type/definition.ts#L2315-L2332) | 0 | 6 | 0 | 0 |
| [`GRAPHQL-028`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L164-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 237 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 23 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 237 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 48 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 1 | 0 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 24 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 23 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 6 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 23 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 1 | 0 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 24 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 60 | 0 | 0 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 24 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 23 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 2 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 0 | 1 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 1 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 0 | 0 | 1 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 0 | 0 | 1 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 0 | 0 | 2 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 1 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 2 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 0 | 0 | 2 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 0 | 0 | 1 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 1 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 7 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 21 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 29 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 3 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 4 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 6 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 5 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 8 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 170 | 18 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 5 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 8 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 258 | 8 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `bullmq`, so their rules did not run.
- **No rule pack.** 50 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@changesets/cli`, `@clack/prompts`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`, `@graphql-codegen/core`, `@graphql-codegen/typed-document-node`, `@graphql-codegen/typescript`, `@graphql-codegen/typescript-operations`, `@graphql-codegen/typescript-resolvers`, `@lezer/javascript`, `@modelcontextprotocol/client`, `@modelcontextprotocol/server`, `@mr_mint/elkjs-libavoid`, `@prisma/adapter-pg`, `@standard-schema/spec`, `@swc/core`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/ws`, `@xyflow/react`, `cheerio`, `chokidar`, `commander`, `dependency-cruiser`, `electron`, `elkjs`, `esbuild`, `fast-glob`, `github-slugger`, `graphql-http`, `graphql-ws`, `highlight.js`, `lucide-react`, `mermaid`, `oxfmt`, `oxlint`, `prisma`, `react-markdown`, `rehype-highlight`, `rehype-slug`, `remark-gfm`, `ts-pattern`, `tsx`, `typescript`, `workerd`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/come25136/loutrejs.git
cd loutrejs
git checkout dd0035ee0e62e42d67a233ad3f4111719df4cf8e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

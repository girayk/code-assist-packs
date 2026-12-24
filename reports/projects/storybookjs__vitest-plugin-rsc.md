# storybookjs/vitest-plugin-rsc

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [storybookjs/vitest-plugin-rsc](https://github.com/storybookjs/vitest-plugin-rsc) |
| Commit | [`b36ed76`](https://github.com/storybookjs/vitest-plugin-rsc/tree/b36ed76010500162a5515e0fb92b0ef7de2b58eb) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 832 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,802 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 843 | The code follows the rule |
| Open | 114 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,844 | The rule does not concern this place or the installed version |
| **Total** | **3,802** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [storybookjs__vitest-plugin-rsc.csv.gz](storybookjs__vitest-plugin-rsc.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `DRIZZLE-019`, 1 place

| | |
|---|---|
| Rule | `DRIZZLE-019` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.2 |
| Review | Not reviewed |

**Problem.** update() and delete() without a .where() clause mutate every row in the table.

**Fix.** Chain .where(...) to scope the mutation, for example db.delete(users).where(eq(users.id, id)).

<details>
<summary>The place</summary>

- [playground/nextjs-notes-demo/app/notes/page.stories.tsx:77](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/notes/page.stories.tsx#L77)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 51 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 48 | It comes from other components or from a condition. |
| An export or result cannot be read | 9 | Another function builds it. |
| The call cannot be followed | 5 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A configuration value cannot be read | 1 | For example, a function builds the configuration. |
| **Total** | **114** | |

<details>
<summary>All 114 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [playground/nextjs-notes-demo/lib/auth.ts:39](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/lib/auth.ts#L39) | Cannot verify better-auth#betterAuth secret |
| 2 | `DRIZZLE-018` | [playground/nextjs-db-recipes/app/mysql-drizzle/page.test.tsx:9](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/mysql-drizzle/page.test.tsx#L9) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 3 | `DRIZZLE-018` | [playground/nextjs-db-recipes/app/postgres-drizzle/page.test.tsx:9](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/postgres-drizzle/page.test.tsx#L9) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 4 | `DRIZZLE-018` | [playground/nextjs-db-recipes/app/sqlite-drizzle/page.test.tsx:9](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/sqlite-drizzle/page.test.tsx#L9) | Unresolved argument of drizzle-orm/libsql#drizzle |
| 5 | `DRIZZLE-018` | [playground/nextjs-notes-demo/.storybook/sample-notes.ts:30](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/.storybook/sample-notes.ts#L30) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 6 | `DRIZZLE-018` | [playground/nextjs-notes-demo/app/auth/sign-in/page.test.tsx:64](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/auth/sign-in/page.test.tsx#L64) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 7 | `DRIZZLE-018` | [playground/nextjs-notes-demo/app/notes/\[id\]/page.stories.tsx:77](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/notes/%5Bid%5D/page.stories.tsx#L77) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 8 | `DRIZZLE-018` | [playground/nextjs-notes-demo/app/notes/page.test.tsx:109](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/notes/page.test.tsx#L109) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 9 | `DRIZZLE-018` | [playground/nextjs-notes-demo/test/auth.ts:40](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/test/auth.ts#L40) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 10 | `MYSQL2-002` | [playground/nextjs-db-recipes/recipes/mysql-drizzle/db.ts:6](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/recipes/mysql-drizzle/db.ts#L6) | Cannot verify mysql2/promise#createPool ssl |
| 11 | `MYSQL2-003` | [playground/nextjs-db-recipes/recipes/mysql-drizzle/db.ts:6](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/recipes/mysql-drizzle/db.ts#L6) | Cannot verify mysql2/promise#createPool maxPreparedStatements |
| 12 | `MYSQL2-003` | [playground/nextjs-db-recipes/recipes/mysql-kysely/db.ts:6](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/recipes/mysql-kysely/db.ts#L6) | Cannot verify mysql2#createPool maxPreparedStatements |
| 13 | `MYSQL2-003` | [playground/nextjs-db-recipes/recipes/mysql-sql/db.ts:3](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/recipes/mysql-sql/db.ts#L3) | Cannot verify mysql2/promise#createPool maxPreparedStatements |
| 14 | `MYSQL2-004` | [playground/nextjs-db-recipes/app/mysql-sql/page.test.tsx:8](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/mysql-sql/page.test.tsx#L8) | Unresolved argument of mysql2/promise#createPool |
| 15 | `MYSQL2-004` | [playground/nextjs-db-recipes/recipes/mysql-sql/todos.ts:8](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/recipes/mysql-sql/todos.ts#L8) | Unresolved argument of mysql2/promise#createPool |
| 16 | `MYSQL2-004` | [playground/nextjs-db-recipes/recipes/mysql-sql/todos.ts:20](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/recipes/mysql-sql/todos.ts#L20) | Unresolved argument of mysql2/promise#createPool |
| 17 | `NEXT-CONFIG-001` | [playground/nextjs-e2e-demo/next.config.ts:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-e2e-demo/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 18 | `NEXT-FETCH-001` | [playground/nextjs-cache-components-demo/app/blocking/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-cache-components-demo/app/blocking/page.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-FETCH-001` | [playground/nextjs-cache-components-demo/app/report/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-cache-components-demo/app/report/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-FETCH-001` | [playground/nextjs-cache-components-demo/app/timer/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-cache-components-demo/app/timer/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-FETCH-001` | [playground/nextjs-db-recipes/app/mysql-drizzle/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/mysql-drizzle/page.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-FETCH-001` | [playground/nextjs-db-recipes/app/mysql-kysely/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/mysql-kysely/page.tsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-FETCH-001` | [playground/nextjs-db-recipes/app/mysql-prisma/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/mysql-prisma/page.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-FETCH-001` | [playground/nextjs-db-recipes/app/mysql-sql/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/mysql-sql/page.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXT-FETCH-001` | [playground/nextjs-db-recipes/app/postgres-drizzle/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/postgres-drizzle/page.tsx#L1) | Unresolved nested view calls |
| 26 | `NEXT-FETCH-001` | [playground/nextjs-db-recipes/app/postgres-kysely/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/postgres-kysely/page.tsx#L1) | Unresolved nested view calls |
| 27 | `NEXT-FETCH-001` | [playground/nextjs-db-recipes/app/postgres-prisma/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/postgres-prisma/page.tsx#L1) | Unresolved nested view calls |
| 28 | `NEXT-FETCH-001` | [playground/nextjs-db-recipes/app/postgres-sql/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/postgres-sql/page.tsx#L1) | Unresolved nested view calls |
| 29 | `NEXT-FETCH-001` | [playground/nextjs-db-recipes/app/redis-ioredis/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/redis-ioredis/page.tsx#L1) | Unresolved nested view calls |
| 30 | `NEXT-FETCH-001` | [playground/nextjs-db-recipes/app/sqlite-drizzle/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/sqlite-drizzle/page.tsx#L1) | Unresolved nested view calls |
| 31 | `NEXT-FETCH-001` | [playground/nextjs-db-recipes/app/sqlite-kysely/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/sqlite-kysely/page.tsx#L1) | Unresolved nested view calls |
| 32 | `NEXT-FETCH-001` | [playground/nextjs-db-recipes/app/sqlite-prisma/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/sqlite-prisma/page.tsx#L1) | Unresolved nested view calls |
| 33 | `NEXT-FETCH-001` | [playground/nextjs-db-recipes/app/sqlite-sql/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/sqlite-sql/page.tsx#L1) | Unresolved nested view calls |
| 34 | `NEXT-FETCH-001` | [playground/nextjs-notes-demo/app/auth/sign-in/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/auth/sign-in/page.tsx#L1) | Unresolved nested view calls |
| 35 | `NEXT-FETCH-001` | [playground/nextjs-notes-demo/app/auth/sign-up/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/auth/sign-up/page.tsx#L1) | Unresolved nested view calls |
| 36 | `NEXT-FETCH-001` | [playground/nextjs-notes-demo/app/notes/\[id\]/edit/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/notes/%5Bid%5D/edit/page.tsx#L1) | Unresolved nested view calls |
| 37 | `NEXT-FETCH-001` | [playground/nextjs-notes-demo/app/notes/\[id\]/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/notes/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 38 | `NEXT-FETCH-001` | [playground/nextjs-notes-demo/app/notes/new/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/notes/new/page.tsx#L1) | Unresolved nested view calls |
| 39 | `NEXT-FETCH-001` | [playground/nextjs-notes-demo/app/notes/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/notes/page.tsx#L1) | Unresolved nested view calls |
| 40 | `NEXT-FETCH-001` | [playground/nextjs-notes-demo/app/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/page.tsx#L1) | Unresolved nested view calls |
| 41 | `NEXT-FETCH-001` | [playground/nextjs-notes-demo/app/profile/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/profile/page.tsx#L1) | Unresolved nested view calls |
| 42 | `NEXT-HANDLER-001` | [playground/nextjs-cache-components-demo/app/api/quote/route.ts:5](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-cache-components-demo/app/api/quote/route.ts#L5) | Unresolved result for GET |
| 43 | `NEXT-HANDLER-001` | [playground/nextjs-cache-components-demo/app/api/quotes/route.ts:6](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-cache-components-demo/app/api/quotes/route.ts#L6) | Unresolved result flow for GET |
| 44 | `NEXT-HANDLER-001` | [playground/nextjs-cache-components-demo/app/api/report/route.ts:5](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-cache-components-demo/app/api/report/route.ts#L5) | Unresolved result for GET |
| 45 | `NEXT-HANDLER-001` | [playground/nextjs-cache-components-demo/app/api/revalidate/route.ts:4](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-cache-components-demo/app/api/revalidate/route.ts#L4) | Unresolved result flow for POST |
| 46 | `NEXT-HANDLER-001` | [playground/nextjs-cache-components-demo/app/api/total/route.ts:5](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-cache-components-demo/app/api/total/route.ts#L5) | Unresolved result flow for GET |
| 47 | `NEXT-HANDLER-001` | [playground/nextjs-notes-demo/app/api/auth/\[...all\]/route.ts:4](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry GET |
| 48 | `NEXT-HANDLER-001` | [playground/nextjs-notes-demo/app/api/auth/\[...all\]/route.ts:4](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry POST |
| 49 | `NEXT-IMAGE-001` | [playground/nextjs-e2e-demo/app/images/page.tsx:12](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-e2e-demo/app/images/page.tsx#L12) | Cannot verify next/image#default width, height |
| 50 | `NEXT-IMAGE-001` | [playground/nextjs-e2e-demo/app/images/page.tsx:13](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-e2e-demo/app/images/page.tsx#L13) | Cannot verify next/image#default width, height |
| 51 | `NEXT-IMAGE-001` | [playground/nextjs-e2e-demo/app/images/page.tsx:16](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-e2e-demo/app/images/page.tsx#L16) | Cannot verify next/image#default width, height |
| 52 | `NEXT-IMAGE-001` | [playground/nextjs-e2e-demo/app/images/remote/page.tsx:11](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-e2e-demo/app/images/remote/page.tsx#L11) | Cannot verify next/image#default width, height |
| 53 | `NEXT-ISR-001` | [playground/nextjs-cache-components-demo/app/api/quote/route.ts:4](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-cache-components-demo/app/api/quote/route.ts#L4) | Unresolved invocation target |
| 54 | `NEXT-ISR-001` | [playground/nextjs-cache-components-demo/app/api/quotes/route.ts:6](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-cache-components-demo/app/api/quotes/route.ts#L6) | Unresolved invocation target |
| 55 | `NEXT-ISR-001` | [playground/nextjs-cache-components-demo/app/api/report/route.ts:4](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-cache-components-demo/app/api/report/route.ts#L4) | Unresolved invocation target |
| 56 | `NEXT-ISR-001` | [playground/nextjs-cache-components-demo/app/api/revalidate/route.ts:4](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-cache-components-demo/app/api/revalidate/route.ts#L4) | Unresolved invocation target |
| 57 | `NEXT-ISR-001` | [playground/nextjs-cache-components-demo/app/api/total/route.ts:5](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-cache-components-demo/app/api/total/route.ts#L5) | Unresolved invocation target |
| 58 | `NEXT-ISR-001` | [playground/nextjs-notes-demo/app/api/auth/\[...all\]/route.ts:4](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry GET |
| 59 | `NEXT-ISR-001` | [playground/nextjs-notes-demo/app/api/auth/\[...all\]/route.ts:4](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry POST |
| 60 | `NEXT-REVALIDATE-001` | [playground/nextjs-cache-components-demo/app/api/revalidate/route.ts:6](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-cache-components-demo/app/api/revalidate/route.ts#L6) | Unresolved argument of next/cache#revalidateTag |
| 61 | `NEXT-REVALIDATE-001` | [playground/nextjs-e2e-demo/app/api/revalidate/route.ts:11](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-e2e-demo/app/api/revalidate/route.ts#L11) | Unresolved argument of next/cache#revalidateTag |
| 62 | `NEXT-RSC-001` | [playground/nextjs-cache-components-demo/app/blocking/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-cache-components-demo/app/blocking/page.tsx#L1) | Unresolved nested view calls |
| 63 | `NEXT-RSC-001` | [playground/nextjs-cache-components-demo/app/report/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-cache-components-demo/app/report/page.tsx#L1) | Unresolved nested view calls |
| 64 | `NEXT-RSC-001` | [playground/nextjs-cache-components-demo/app/timer/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-cache-components-demo/app/timer/page.tsx#L1) | Unresolved nested view calls |
| 65 | `NEXT-RSC-001` | [playground/nextjs-db-recipes/app/mysql-drizzle/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/mysql-drizzle/page.tsx#L1) | Unresolved nested view calls |
| 66 | `NEXT-RSC-001` | [playground/nextjs-db-recipes/app/mysql-kysely/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/mysql-kysely/page.tsx#L1) | Unresolved nested view calls |
| 67 | `NEXT-RSC-001` | [playground/nextjs-db-recipes/app/mysql-prisma/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/mysql-prisma/page.tsx#L1) | Unresolved nested view calls |
| 68 | `NEXT-RSC-001` | [playground/nextjs-db-recipes/app/mysql-sql/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/mysql-sql/page.tsx#L1) | Unresolved nested view calls |
| 69 | `NEXT-RSC-001` | [playground/nextjs-db-recipes/app/postgres-drizzle/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/postgres-drizzle/page.tsx#L1) | Unresolved nested view calls |
| 70 | `NEXT-RSC-001` | [playground/nextjs-db-recipes/app/postgres-kysely/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/postgres-kysely/page.tsx#L1) | Unresolved nested view calls |
| 71 | `NEXT-RSC-001` | [playground/nextjs-db-recipes/app/postgres-prisma/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/postgres-prisma/page.tsx#L1) | Unresolved nested view calls |
| 72 | `NEXT-RSC-001` | [playground/nextjs-db-recipes/app/postgres-sql/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/postgres-sql/page.tsx#L1) | Unresolved nested view calls |
| 73 | `NEXT-RSC-001` | [playground/nextjs-db-recipes/app/redis-ioredis/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/redis-ioredis/page.tsx#L1) | Unresolved nested view calls |
| 74 | `NEXT-RSC-001` | [playground/nextjs-db-recipes/app/sqlite-drizzle/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/sqlite-drizzle/page.tsx#L1) | Unresolved nested view calls |
| 75 | `NEXT-RSC-001` | [playground/nextjs-db-recipes/app/sqlite-kysely/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/sqlite-kysely/page.tsx#L1) | Unresolved nested view calls |
| 76 | `NEXT-RSC-001` | [playground/nextjs-db-recipes/app/sqlite-prisma/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/sqlite-prisma/page.tsx#L1) | Unresolved nested view calls |
| 77 | `NEXT-RSC-001` | [playground/nextjs-db-recipes/app/sqlite-sql/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/sqlite-sql/page.tsx#L1) | Unresolved nested view calls |
| 78 | `NEXT-RSC-001` | [playground/nextjs-notes-demo/app/auth/sign-in/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/auth/sign-in/page.tsx#L1) | Unresolved nested view calls |
| 79 | `NEXT-RSC-001` | [playground/nextjs-notes-demo/app/auth/sign-up/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/auth/sign-up/page.tsx#L1) | Unresolved nested view calls |
| 80 | `NEXT-RSC-001` | [playground/nextjs-notes-demo/app/notes/\[id\]/edit/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/notes/%5Bid%5D/edit/page.tsx#L1) | Unresolved nested view calls |
| 81 | `NEXT-RSC-001` | [playground/nextjs-notes-demo/app/notes/\[id\]/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/notes/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 82 | `NEXT-RSC-001` | [playground/nextjs-notes-demo/app/notes/new/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/notes/new/page.tsx#L1) | Unresolved nested view calls |
| 83 | `NEXT-RSC-001` | [playground/nextjs-notes-demo/app/notes/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/notes/page.tsx#L1) | Unresolved nested view calls |
| 84 | `NEXT-RSC-001` | [playground/nextjs-notes-demo/app/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/page.tsx#L1) | Unresolved nested view calls |
| 85 | `NEXT-RSC-001` | [playground/nextjs-notes-demo/app/profile/page.tsx:1](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/app/profile/page.tsx#L1) | Unresolved nested view calls |
| 86 | `PG-002` | [playground/nextjs-db-recipes/app/postgres-sql/page.test.tsx:8](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/postgres-sql/page.test.tsx#L8) | Unresolved argument of pg#Pool |
| 87 | `PG-002` | [playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts:7](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts#L7) | Unresolved argument of pg#Pool |
| 88 | `PG-002` | [playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts:19](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts#L19) | Unresolved argument of pg#Pool |
| 89 | `PG-005` | [playground/nextjs-db-recipes/app/postgres-sql/page.test.tsx:8](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/postgres-sql/page.test.tsx#L8) | Unresolved argument of pg#Pool |
| 90 | `PG-005` | [playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts:7](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts#L7) | Unresolved argument of pg#Pool |
| 91 | `PG-005` | [playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts:19](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts#L19) | Unresolved argument of pg#Pool |
| 92 | `PG-006` | [playground/nextjs-db-recipes/app/postgres-sql/page.test.tsx:8](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/postgres-sql/page.test.tsx#L8) | Unresolved argument of pg#Pool |
| 93 | `PG-006` | [playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts:7](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts#L7) | Unresolved argument of pg#Pool |
| 94 | `PG-006` | [playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts:19](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts#L19) | Unresolved argument of pg#Pool |
| 95 | `PG-008` | [playground/nextjs-db-recipes/app/postgres-sql/page.test.tsx:8](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/postgres-sql/page.test.tsx#L8) | Cannot verify pg#Pool text |
| 96 | `PG-008` | [playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts:7](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts#L7) | Cannot verify pg#Pool text |
| 97 | `PG-008` | [playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts:19](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts#L19) | Cannot verify pg#Pool text |
| 98 | `PG-010` | [playground/nextjs-db-recipes/app/postgres-sql/page.test.tsx:8](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/postgres-sql/page.test.tsx#L8) | Unresolved argument of pg#Pool |
| 99 | `PG-010` | [playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts:7](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts#L7) | Unresolved argument of pg#Pool |
| 100 | `PG-010` | [playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts:19](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts#L19) | Unresolved argument of pg#Pool |
| 101 | `PG-019` | [playground/nextjs-db-recipes/app/postgres-sql/page.test.tsx:8](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/app/postgres-sql/page.test.tsx#L8) | Unresolved argument of pg#Pool |
| 102 | `PG-019` | [playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts:7](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts#L7) | Unresolved argument of pg#Pool |
| 103 | `PG-019` | [playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts:19](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-db-recipes/recipes/postgres-sql/todos.ts#L19) | Unresolved argument of pg#Pool |
| 104 | `REACT-001` | [packages/storybook-nextjs-vite-rsc/src/server-renderer.ts:56](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/packages/storybook-nextjs-vite-rsc/src/server-renderer.ts#L56) | Unresolved argument of react#createElement |
| 105 | `REACT-001` | [packages/vitest-plugin-rsc/src/nextjs/index.ts:388](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/packages/vitest-plugin-rsc/src/nextjs/index.ts#L388) | Unresolved argument of react#createElement |
| 106 | `REACT-001` | [packages/vitest-plugin-rsc/src/nextjs/rsc.ts:205](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/packages/vitest-plugin-rsc/src/nextjs/rsc.ts#L205) | Unresolved argument of react#createElement |
| 107 | `REACT-012` | [playground/rsc-vitest-demo/src/action-bind/form.tsx:6](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/rsc-vitest-demo/src/action-bind/form.tsx#L6) | Unresolved argument of react#default.useActionState |
| 108 | `REACT-012` | [playground/rsc-vitest-demo/src/action-state/client.tsx:8](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/rsc-vitest-demo/src/action-state/client.tsx#L8) | Unresolved argument of react#default.useActionState |
| 109 | `REACT-013` | [playground/rsc-vitest-demo/src/action-bind/client.tsx:6](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/rsc-vitest-demo/src/action-bind/client.tsx#L6) | Unresolved argument of react#default.useSyncExternalStore |
| 110 | `REACT-DOM-001` | [playground/nextjs-e2e-demo/app/components/toaster.tsx:9](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-e2e-demo/app/components/toaster.tsx#L9) | Unresolved argument of react-dom/client#createRoot |
| 111 | `REACT-DOM-003` | [playground/nextjs-e2e-demo/app/components/help-dialog.tsx:13](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-e2e-demo/app/components/help-dialog.tsx#L13) | Unresolved argument of react-dom#createPortal |
| 112 | `RESEND-004` | [playground/nextjs-notes-demo/lib/email.ts:20](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/playground/nextjs-notes-demo/lib/email.ts#L20) | Unresolved argument of resend#Resend |
| 113 | `VITEST-002` | [packages/vitest-plugin-rsc/src/async-local-storage-transform.test.ts:628](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/packages/vitest-plugin-rsc/src/async-local-storage-transform.test.ts#L628) | Unresolved argument of vitest#afterEach |
| 114 | `VITEST-002` | [packages/vitest-plugin-rsc/src/async-local-storage-transform.test.ts:774](https://github.com/storybookjs/vitest-plugin-rsc/blob/b36ed76010500162a5515e0fb92b0ef7de2b58eb/packages/vitest-plugin-rsc/src/async-local-storage-transform.test.ts#L774) | Unresolved argument of vitest#afterEach |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.5 | 0 | 280 | 69 | 2,825 |
| `vitest` | 5.0.5 | 0 | 207 | 2 | 0 |
| `drizzle-orm` | 0.45.2 | 1 | 130 | 8 | 2 |
| `kysely` | 0.29.7 | 0 | 52 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 49 | 0 | 0 |
| `react` | 19.2.6 | 0 | 37 | 6 | 0 |
| `pg` | 8.20.0 | 0 | 16 | 18 | 0 |
| `zod` | 4.4.3 | 0 | 17 | 0 | 0 |
| `mysql2` | 3.24.6 | 0 | 8 | 7 | 0 |
| `playwright` | 1.64.1 | 0 | 14 | 0 | 0 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 13 |
| `vite` | 8.3.1 | 0 | 12 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 7 | 0 | 2 |
| `react-dom` | 19.2.6 | 0 | 6 | 2 | 0 |
| `@vitejs/plugin-react` | 6.0.1 | 0 | 6 | 0 | 1 |
| `better-auth` | 1.6.10 | 0 | 1 | 1 | 1 |
| `resend` | 6.12.3 | 0 | 1 | 1 | 0 |
| `tailwindcss` | 3.4.4, 4.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **843** | **114** | **2,844** |

<details>
<summary>Results by rule (129 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 7 | 0 | 0 |
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 5 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 76 | 0 | 0 |
| [`DRIZZLE-017`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/db.ts#L480-L488) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 23 | 8 | 0 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 1 | 5 | 0 | 0 |
| [`IOREDIS-003`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L63-L72) | 0 | 0 | 0 | 2 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 1 |
| [`IOREDIS-007`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L63-L81) | 0 | 0 | 0 | 2 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 0 | 0 | 2 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 1 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 6 | 0 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 39 | 0 | 0 |
| [`KYSELY-006`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L1056-L1081) | 0 | 6 | 0 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 2 | 1 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 3 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 0 | 3 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 3 | 0 | 0 |
| [`MYSQL2-007`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/pool.js#L21) | 0 | 2 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 1 | 0 | 1,324 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 40 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 11 | 0 | 1,323 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 74 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 4 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 5 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 5 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 5 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 13 | 24 | 0 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 2 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 31 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 1 | 7 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 2 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 4 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 1 | 7 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 4 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 35 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 5 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 37 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 4 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REDIRECT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L91-L108) | 0 | 1 | 0 | 0 |
| [`NEXT-REVALIDATE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45) | 0 | 2 | 2 | 0 |
| [`NEXT-REWRITE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L290-L313) | 0 | 5 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 71 | 24 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 8 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 15 | 0 | 29 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 2 | 0 | 31 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 5 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 5 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 3 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 2 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 3 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 3 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 3 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 3 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 3 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 2 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 2 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 3 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 5 | 0 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 7 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 3 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 3 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 1 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 6 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 6 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 6 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 6 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 6 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 6 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 6 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 6 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 3 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 2 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 1 | 2 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 13 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 15 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 6 | 1 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 2 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 2 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 2 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 2 | 0 | 0 |
| [`VITE-003`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/config.ts#L1480-L1499) | 0 | 5 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 7 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 64 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 97 | 2 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 32 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 7 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 6 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 14 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ioredis` 5.11.1 (rules cover 6.x), `tailwindcss` 3.4.4 (rules cover 4.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `react`, so their rules did not run.
- **No rule pack.** 97 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@better-auth/drizzle-adapter`, `@better-auth/passkey`, `@electric-sql/pglite`, `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, `@jridgewell/gen-mapping`, `@libsql/client`, `@libsql/client-wasm`, `@libsql/kysely-libsql`, `@mdx-js/loader`, `@next/env`, `@next/mdx`, `@next/routing`, `@noble/hashes`, `@opentelemetry/api`, `@picocss/pico`, `@prisma/adapter-libsql`, `@prisma/adapter-mariadb`, `@prisma/adapter-pg`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/addon-vitest`, `@storybook/builder-vite`, `@storybook/react`, `@t3-oss/env-core`, `@t3-oss/env-nextjs`, `@tailwindcss/postcss`, `@testing-library/dom`, `@types/convert-source-map`, `@types/ioredis-mock`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@typescript/native-preview`, `@vitejs/plugin-rsc`, `@vitest/browser`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `@vitest/ui`, `assert`, `autoprefixer`, `babel-plugin-react-compiler`, `cheerio`, `cjs-module-lexer`, `class-variance-authority`, `clsx`, `convert-source-map`, `drizzle-kit`, `events`, `fflate`, `geist`, `husky`, `ioredis-mock`, `jest-extended`, `lightningcss`, `lint-staged`, `lite4mariadb`, `lucide-react`, `magic-string`, `memfs`, `mockdate`, `msw`, `nanoid`, `next-themes`, `node-inspect-extracted`, `outdent`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `path-browserify`, `pathe`, `postcss`, `postcss-nested`, `prisma`, `react-transition-progress`, `readable-stream`, `rolldown`, `sass`, `server-only`, `shadcn`, `storybook`, `string_decoder`, `strip-ansi`, `styled-components`, `tailwind-merge`, `tailwindcss-4`, `tinyglobby`, `tsdown`, `tsx`, `tw-animate-css`, `typescript`, `unenv`, `util`, `vitest-browser-react`, `zod-form-data`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/storybookjs/vitest-plugin-rsc.git
cd vitest-plugin-rsc
git checkout b36ed76010500162a5515e0fb92b0ef7de2b58eb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

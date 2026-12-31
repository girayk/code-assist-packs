# Changelog

Changes of the packs, by release. Each release is a dated tag with a signed `index.json`. The [engine changelog](https://github.com/girayk/code-assist/blob/main/CHANGELOG.md) is separate.

## [Unreleased]

### Fixed
- Keep catalog snapshots out of legacy Latest, require a released reader pin before bootstrap and reject reused rule IDs when checked fields or nested executable predicates change. Evidence URLs and guidance may change independently.

### Added
- Independent pack revisions with signed catalog discovery, released-parser compatibility checks, and a signed history of rule identities. Publication requires a separate manual dispatch. Legacy releases and Latest are unchanged.
- Verified release `resend` 6.51.2: the one blocking rule `RESEND-006` is pinned in `npm/resend/v6/releases/6.51.2.json`, with the proof at tag `v6.51.2` (the npm metadata has no `gitHead`). Run with the published package, the rule's failing forms throw and the mapped-header form verifies.

## v2026.12.28 - 2026-12-28

Needs `code-assist` 0.1.0-pre.21 or later. 0.1.0-pre.20 rejects 17 of these packs: `@clerk/nextjs`, `@nestjs/bullmq`, `@prisma/client`, `@tanstack/react-form`, `@vitejs/plugin-react`, `better-auth`, `drizzle-orm`, `elysia`, `graphql`, `i18next`, `kysely`, `mysql2`, `pg`, `rxjs`, `sequelize`, `typeorm` and `zod`. This release is therefore not marked as latest on GitHub, and 0.1.0-pre.20 keeps `v2026.12.24` for new projects. Update the plugin first.

### Added
- Verified release `openai` 7.82.1: the 10 blocking rules of the pack are pinned in `npm/openai/v7/releases/7.82.1.json`. `OPENAI-006` and `OPENAI-008` cite moved lines in that release, and `OPENAI-012` and `OPENAI-013` cite the shipped `Beta` namespace list and the `runTools()` implementation next to the migration contract, because this release has no upstream test for the two removals.
- Verified release `@nestjs/core` 12.7.6: all 48 blocking rules are pinned in `npm/@nestjs/core/v12/releases/12.7.6.json`. `NEST-MOD-008` cites its guard at the new lines, because the surrounding block gained the override handling.
- Verified release `vite` 8.4.6: 5 blocking rules are pinned in `npm/vite/v8/releases/8.4.6.json`. `VITE-007` has no upstream test and no documentation contract and stays advisory for 8.4.6, although the published package still throws for the `local` mode.
- Verified release `hono` 5.0.6: 11 blocking rules are pinned in `npm/hono/v5/releases/5.0.6.json`. `HONO-003`, `HONO-004`, `HONO-007`, `HONO-008` and `HONO-009` use `docs/MIGRATION.md` or the official guide as their contract, because this release has no upstream test for them. `HONO-010` has no second proof and stays advisory for 5.0.6.
- Verified release `bullmq` 6.9.3: 13 blocking rules are pinned in `npm/bullmq/v6/releases/6.9.3.json`. `BULLMQ-009` and `BULLMQ-011` cite the changelog at its new lines with the v5-to-v6 migration guide as their contract. `BULLMQ-015` has no second proof and stays advisory for 6.9.3.

### Fixed
- `@nestjs/core`: the 84 best-practice links (76 unique URLs) that named the `v12.7.3` publish commit (`5c944cee`) now name the 12.7.2 release commit (`4b4b1d5`), which is the `v12.7.2` tag commit and the npm `gitHead`. The redundant `evidenceVersion` 12.7.2 on `NEST-CTRL-003` and `NEST-MW-001` is removed, so both rules block on 12.7.2 as before and the release file lists them for 12.7.6.

## v2026.12.25 - 2026-12-25

Needs `code-assist` 0.1.0-pre.21 or later. 0.1.0-pre.20 rejects 17 of these packs: `@clerk/nextjs`, `@nestjs/bullmq`, `@prisma/client`, `@tanstack/react-form`, `@vitejs/plugin-react`, `better-auth`, `drizzle-orm`, `elysia`, `graphql`, `i18next`, `kysely`, `mysql2`, `pg`, `rxjs`, `sequelize`, `typeorm` and `zod`. This release is therefore not marked as latest on GitHub, and 0.1.0-pre.20 keeps `v2026.12.24` for new projects. Update the plugin first.

### Added
- `reports/`: the results of these packs on public GitHub projects, with one page and one list of checks per project ([format](reports/FORMAT.md)).
- `reports/rules.md`: a verdict for every rule, with the findings and the known mistakes behind it. `reports/new-projects.md`: the first scan of 270 repositories that the work on the rules did not use. `reports/steps.md`: every correction with its figures.

### Fixed
All 5,644 warnings of the reports now have a verdict: 3,860 right, 1,699 wrong, 85 unclear. These rules gave wrong warnings and are corrected.
- A rule no longer warns before the release that introduced the change (`since`): `BETTER-AUTH-001`, `BETTER-AUTH-002`, `BETTER-AUTH-006`, `CLERK-NEXT-005`, `ELYSIA-006`, `GRAPHQL-016`, `RXJS-011`, `TQ-FORM-014`, `VITE-REACT-005`. `NEXT-REVALIDATE-001` does not apply to Next.js 15.
- `ELYSIA-006` named the wrong release: `as('plugin')` works up to 1.2.25.
- The rules for SQL texts only report values (`sqlValues`), not the names of tables, columns or databases (an open name leaves the check open), not statements without parameters and not texts that the program fixes: `DRIZZLE-008`, `KYSELY-003`, `MYSQL2-004`, `MYSQL2-005`, `PG-006`, `PRISMA-009`, `PRISMA-010`, `SEQUELIZE-002`, `SEQUELIZE-006`, `TYPEORM-011`, `TYPEORM-012`. `DRIZZLE-008` leaves the argument of `check()` alone, because a table definition takes no parameters.
- `ZOD-001` and `ZOD-004` do not apply to JavaScript from zod 4.4.0 on: `z.record()` with one argument runs again, and only the types reject it.
- `MYSQL2-002` also reports an SSL profile name that does not exist. Only `'Amazon RDS'` exists; every other text throws `Unknown SSL profile`.
- `STRIPE-005` and `STRIPE-011` also report a number or a boolean as payload, `FASTIFY-017` a content type that is a number, a boolean or missing, and `DRIZZLE-023` a missing name, a number or a boolean. All of these throw with the pinned releases.
- `NEST-QUEUE-004` reads every queue of `registerQueue(a, b)`.
- `CLERK-NEXT-011` only applies when the project declares `next`. A Vite app that also lists `@clerk/nextjs` got 13 wrong warnings.
- `I18NEXT-007` and `I18NEXT-015` accept `init({ resources })` without `await`.
- `TQ-QUERY-008` no longer checks `infiniteQueryOptions()`.
- With the new engine, `SUPERTEST-004` accepts a stored request that `.end()` sends, and `MYSQL2-007` a release in `.then()`.

### Removed
- `DRIZZLE-019` (`update()` or `delete()` without `.where()`): all 122 warnings were wrong. The code changes the whole table on purpose, for example in test setup, seeds and clean-up.
- `I18NEXT-008` (`changeLanguage()` without `await`): all 3 warnings were wrong. The call does not show whether anything is loaded.

## v2026.12.24 - 2026-12-24

Needs `code-assist` 0.1.0-pre.20 or later. Older versions reject 20 of these packs: `@anthropic-ai/sdk`, `@mikro-orm/core`, `@mikro-orm/postgresql`, `@nestjs/core`, `@nestjs/cqrs`, `@nestjs/platform-fastify`, `ai`, `date-fns`, `drizzle-orm`, `elysia`, `helmet`, `jose`, `mongoose`, `mysql2`, `next`, `openai`, `rxjs`, `supertest`, `typeorm` and `zod`. This release is therefore not marked as latest on GitHub, and older versions keep getting `v2026.12.19.6`. Update the plugin first.

### Changed: no longer blocking

These rules now only warn, because the code still runs with the pinned release.

- Declared Node.js range (`engines.node`), 53 rules: `AI-SDK-001`, `APOLLO-001`, `ASTRO-001`, `AWS-S3-001`, `BULLMQ-001`, `CLERK-NEXT-001`, `COOKIE-PARSER-003`, `CORS-001`, `EXPRESS-002`, `GRAPHQL-001`, `HELMET-001`, `HONO-001`, `I18NEXT-006`, `IOREDIS-004`, `JWT-005`, `KYSELY-001`, `MIKRO-002`, `MONGOOSE-001`, `MULTER-001`, `MYSQL2-001`, `NEST-NODE-001`, `NEST-OAS-003`, `NEST-THROTTLE-003`, `NEST-TYPEORM-004`, `NODEMAILER-001`, `NUXT-001`, `OPENAI-001`, `PASSPORT-001`, `PG-003`, `PGBOSS-006`, `PLAYWRIGHT-001`, `PRISMA-006`, `REACT-I18NEXT-002`, `REACT-ROUTER-001`, `REDIS-001`, `RESEND-001`, `RHF-004`, `SENTRY-NODE-001`, `SEQUELIZE-001`, `SOCKETIO-010`, `STRIPE-001`, `SUPABASE-001`, `SUPERTEST-003`, `SVELTE-001`, `SVELTEKIT-001`, `TLR-004`, `TLUE-007`, `TQ-TABLE-007`, `TYPEORM-001`, `VITE-005`, `VITE-REACT-001`, `VITEST-007`, `ZUSTAND-001`.
- `REACT-011`, `REACT-012`, `TQ-QUERY-010`, `ZOD-056`.
- `NEST-CONFIG-001`: 12.1.1 starts with both options and ignores `validationSchema`.
- `NEST-QUEUE-001`, `NEST-QUEUE-002`, `NEST-CQRS-001`, `NEST-CQRS-002`: the application runs without the integration module, in preview mode and before `init()`.
- `NEST-CACHE-001`: a handler that answers through `@Res()` and returns nothing works. It is only not cached.
- `NEST-MS-001`: the application starts and ignores a message handler in a provider.
- `MONGOOSE-002`, `MONGOOSE-003`, `MONGOOSE-004`: a model with an own static of the removed name works.
- `BULLMQ-008`, `BULLMQ-010`: the `repeat` option is only ignored, and a worker resumes also without `await`.
- `PG-023`: a second `release()` runs without an error when the pool has handed out the client again.
- `NEXT-IMAGE-001`, `NEXT-LAYOUT-001`, `NEXT-FILE-002`: the production build and the page work, only `next dev` complains.
- `NEXT-REVALIDATE-001`, `NEXT-SCRIPT-001`, `NEXT-FETCH-001`, `NEXT-EXPORT-API`: the application builds and answers. The first form is deprecated, the others are only ignored or left out. The additional releases 15.5.26 and 16.3.5 follow.
- `HONO-017`: with `token: undefined` the application starts and answers every request with 401. The rule cannot see whether the key is there.
- `OPENAI-007`: every delivery with a valid signature works without `await`.
- `NUXT-003`: a cookie with `sameSite: 'none'` and without `secure` can be read, and a write on the server does not throw. Only a write in the browser throws.
- `SVELTEKIT-004`: the import of `$app/stores` builds and the page works. Only a call or a subscription throws.
- `PINO-001`, `PINO-002`, `PINO-007`: the browser build of pino ignores the option and runs. Node.js throws, but the rule cannot see where the file runs.
- `STRIPE-008`: the rule cannot see that the authenticator has no value, and that call works.
- `FASTIFY-021`, `FASTIFY-022`: the route accepts a body after `addHttpMethod()` with `hasBody: true`.

### Changed: blocking

- `SUPERTEST-005` and `SUPERTEST-007` block: the call always throws a `TypeError`.
- `TQ-FORM-008` blocks again and accepts an empty string.
- 69 rules that only warned now block. Each failing call was run with the pinned release and throws, rejects or does not start every time. The closest working code still passes.
  - `@aws-sdk/client-s3`: `AWS-S3-005`
  - `@mikro-orm/core`: `MIKRO-003`, `MIKRO-004`, `MIKRO-006`, `MIKRO-008`, `MIKRO-010`
  - `@nestjs/cli`: `NEST-CLI-001`
  - `@nestjs/core`: `NEST-MOD-004`, `NEST-MOD-005`, `NEST-LIFE-001`, `NEST-DISCOVERY-001`, `NEST-LAZY-001`, `NEST-PIPE-003`, `NEST-CONTEXT-001`, `NEST-REFLECTOR-001`, `NEST-REFLECTOR-002`, `NEST-ASYNC-CONTEXT-001`, `NEST-ASYNC-CONTEXT-002`, `NEST-LOG-001`
  - `@nestjs/serve-static`: `NEST-STATIC-001`
  - `@nestjs/testing`: `NEST-TEST-002`
  - `@tanstack/react-form`: `TQ-FORM-002`, `TQ-FORM-003`, `TQ-FORM-004`
  - `@tanstack/react-router`: `TQ-ROUTER-003`, `TQ-ROUTER-005`, `TQ-ROUTER-018`, `TQ-ROUTER-020`
  - `@tanstack/react-table`: `TQ-TABLE-013`
  - `@testing-library/react`: `TLR-002`, `TLR-003`, `TLR-008`
  - `@testing-library/user-event`: `TLUE-002`, `TLUE-003`, `TLUE-004`, `TLUE-006`, `TLUE-012`, `TLUE-013`, `TLUE-014`, `TLUE-016`, `TLUE-017`, `TLUE-021`, `TLUE-022`, `TLUE-023`, `TLUE-024`, `TLUE-025`, `TLUE-026`
  - `cookie-parser`: `COOKIE-PARSER-001`, `COOKIE-PARSER-002`
  - `i18next`: `I18NEXT-016`
  - `nodemailer`: `NODEMAILER-011`
  - `openapi-fetch`: `OPENAPI-FETCH-010`, `OPENAPI-FETCH-011`
  - `openapi-react-query`: `OPENAPI-RQ-007`
  - `pg-boss`: `PGBOSS-001`, `PGBOSS-007`
  - `react`: `REACT-016`
  - `tailwindcss`: `TAILWIND-001`, `TAILWIND-002`
  - `vite`: `VITE-003`, `VITE-004`, `VITE-007`
  - `vitest`: `VITEST-003`, `VITEST-004`, `VITEST-010`
  - `zod`: `ZOD-021`, `ZOD-022`, `ZOD-029`, `ZOD-030`
- 30 rules of the NestJS integration packs block after the same check:
  - `@nestjs/axios`: `NEST-AXIOS-001`, `NEST-AXIOS-002`
  - `@nestjs/bullmq`: `NEST-QUEUE-006`
  - `@nestjs/cache-manager`: `NEST-CACHE-002`
  - `@nestjs/config`: `NEST-CONFIG-002`, `NEST-CONFIG-003`, `NEST-CONFIG-004`, `NEST-CONFIG-005`
  - `@nestjs/cqrs`: `NEST-CQRS-004`, `NEST-CQRS-005`
  - `@nestjs/terminus`: `NEST-HEALTH-006`, `NEST-HEALTH-007`
  - `@nestjs/graphql`: `NEST-GQL-004`, `NEST-GQL-005`, `NEST-GQL-006`
  - `@nestjs/jwt`: `NEST-JWT-002`, `NEST-JWT-003`
  - `@nestjs/microservices`: `NEST-KAFKA-001`
  - `@nestjs/mongoose`: `NEST-MONGOOSE-001`, `NEST-MONGOOSE-003`, `NEST-MONGOOSE-004`, `NEST-MONGOOSE-006`
  - `@nestjs/passport`: `NEST-PASSPORT-001`, `NEST-PASSPORT-002`
  - `@nestjs/platform-fastify`: `NEST-UPLOAD-001`
  - `@nestjs/sequelize`: `NEST-SEQUELIZE-002`, `NEST-SEQUELIZE-001`
  - `@nestjs/throttler`: `NEST-THROTTLE-002`
  - `@nestjs/typeorm`: `NEST-TYPEORM-001`, `NEST-TYPEORM-002`
- 139 rules of other packs block after the same check:
  - `@apollo/server`: `APOLLO-008`, `APOLLO-026`
  - `@prisma/client`: `PRISMA-001`, `PRISMA-002`, `PRISMA-003`, `PRISMA-007`, `PRISMA-008`, `PRISMA-012`, `PRISMA-013`, `PRISMA-018`, `PRISMA-019`
  - `@reduxjs/toolkit`: `RTK-008`, `RTK-013`
  - `@trpc/server`: `TRPC-008`, `TRPC-009`, `TRPC-012` to `TRPC-016`
  - `astro`: `ASTRO-002` to `ASTRO-005`, `ASTRO-008`, `ASTRO-010` to `ASTRO-014`
  - `axios`: `AXIOS-001`, `AXIOS-002`, `AXIOS-009`, `AXIOS-010`
  - `better-auth`: `BETTER-AUTH-003`
  - `date-fns`: `DATEFNS-002` to `DATEFNS-009`, `DATEFNS-015`
  - `drizzle-orm`: `DRIZZLE-001`, `DRIZZLE-002`, `DRIZZLE-003`, `DRIZZLE-005`, `DRIZZLE-006`, `DRIZZLE-007`, `DRIZZLE-009`, `DRIZZLE-014` to `DRIZZLE-018`, `DRIZZLE-020` to `DRIZZLE-023`
  - `elysia`: `ELYSIA-001`, `ELYSIA-003`, `ELYSIA-007`, `ELYSIA-008`, `ELYSIA-009`
  - `express`: `EXPRESS-005`, `EXPRESS-016`, `EXPRESS-021`
  - `fastify`: `FASTIFY-001`, `FASTIFY-010`, `FASTIFY-015`, `FASTIFY-016`
  - `graphql`: `GRAPHQL-021`
  - `hono`: `HONO-003`, `HONO-004`, `HONO-007` to `HONO-010`
  - `ioredis`: `IOREDIS-002`, `IOREDIS-003`, `IOREDIS-007`, `IOREDIS-010`, `IOREDIS-011`, `IOREDIS-014`, `IOREDIS-019`, `IOREDIS-021`
  - `jose`: `JOSE-008`, `JOSE-009`, `JOSE-010`, `JOSE-011`
  - `jsonwebtoken`: `JWT-003`, `JWT-007`, `JWT-012`, `JWT-014`
  - `kysely`: `KYSELY-002`, `KYSELY-006`
  - `mongoose`: `MONGOOSE-005`, `MONGOOSE-012`
  - `next`: `NEXT-CONFIG-003`
  - `next-auth`: `NEXTAUTH-002`, `NEXTAUTH-003`, `NEXTAUTH-007`
  - `nuxt`: `NUXT-004`, `NUXT-005`
  - `openai`: `OPENAI-005`, `OPENAI-012`, `OPENAI-013`
  - `passport`: `PASSPORT-003`
  - `pg`: `PG-007`, `PG-008`, `PG-010`, `PG-019`
  - `pino`: `PINO-011`
  - `react-hook-form`: `RHF-001`, `RHF-002`, `RHF-003`, `RHF-010`, `RHF-012`
  - `react-router`: `REACT-ROUTER-006`, `REACT-ROUTER-007`
  - `redis`: `REDIS-006`, `REDIS-007`, `REDIS-008`
  - `resend`: `RESEND-006`
  - `sequelize`: `SEQUELIZE-010`
  - `socket.io`: `SOCKETIO-003`, `SOCKETIO-004`, `SOCKETIO-005`, `SOCKETIO-008`
  - `stripe`: `STRIPE-010`, `STRIPE-015`
  - `typeorm`: `TYPEORM-013`
  - `valibot`: `VALIBOT-006`, `VALIBOT-011`
  - `yup`: `YUP-001`, `YUP-002`
  - `zustand`: `ZUSTAND-004`, `ZUSTAND-005`
- The additional releases `@nestjs/core` 12.6.3 and `@mikro-orm/core` 7.2.13 list the promoted rules of their packs too.

### Added

- `aliases` lists other module paths and names of the exports that the rules check, for `@anthropic-ai/sdk`, `@nestjs/core`, `@nestjs/platform-fastify`, `ai`, `date-fns`, `drizzle-orm`, `elysia`, `helmet`, `jose`, `mongoose`, `mysql2`, `openai`, `rxjs` and `zod`. Each pair was compared in the pinned package and is the same value at run time. Needs the new engine.
- `frameworkMethods` lists the methods that NestJS calls by name (`@nestjs/core`, `@nestjs/cqrs`), `repositoryBases` the repository classes of `typeorm`, and `entities` the entities of `typeorm`, `@mikro-orm/core`, `@mikro-orm/postgresql`, `@nestjs/mongoose` and `@nestjs/sequelize`. These names were part of the engine before. Needs the new engine.
- `pg` and `sequelize` describe their raw SQL calls for the policy `rawSql`. `typeorm` covers the entity manager, repositories, query runners and `sql` templates, `mysql2` the created pools and connections, `@prisma/client` transactions, `Prisma.raw` and `Prisma.sql`, and `@mikro-orm/postgresql` the entity manager of `transactional()`. The names were checked in the pinned packages.
- The raw SQL calls of MikroORM also include the entity manager of a `MikroORM` instance (`orm.em.execute()`), the driver and `repository.getEntityManager()`. `drizzle-orm` adds `sql.raw()` and text for the database itself, such as `db.execute("…")` and `db.run("…")`.
- More verified releases: `@aws-sdk/client-s3` 3.1189.0 and `@nestjs/testing` 12.6.3. `MIKRO-012` to `MIKRO-015` are verified for `@mikro-orm/core` 7.2.13. On `@nestjs/core` 12.6.3, `NEST-CTRL-003` and `NEST-MW-001` no longer report anything, because that release starts with these values.
- `tests/`: failing and working code for the blocking rules of the audited packs, including every rule that starts to block in this release. The engine runs them with `npm run test:catalog`.
- `zod`: `ZOD-058` blocks `pick()`, `omit()`, `partial()`, `exactPartial()` and `merge()` on an object schema with a refinement. It needs an engine that knows `fluentIncludes`.
- `playwright`: `PLAYWRIGHT-002` to `PLAYWRIGHT-006` also check the `page` that a test of `playwright/test` receives. They need an engine that knows `fixtures`.
- `@clerk/nextjs`: `CLERK-NEXT-006` and `CLERK-NEXT-008` to `CLERK-NEXT-010` also warn when code reads the promise, as in `const { userId } = auth()`. They need an engine that knows `plainPromise`.
- `@mikro-orm/core`: `MIKRO-016` blocks decorators imported from the core or a driver package. MikroORM 7 has them only in `@mikro-orm/decorators`.
- `pg-boss`: `PGBOSS-009` blocks `new` on the default import, which the package does not have.
- `pg`: `PG-020` to `PG-022` block calls on a client or pool that was already ended. `PG-023` warns about a second `release()`.
- `bullmq`: `BULLMQ-016` and `BULLMQ-017` check the pairs of failure flags that `BULLMQ-006` no longer covers alone.
- `@reduxjs/toolkit`: `RTK-016` warns about an API without `baseQuery`, which `RTK-013` no longer covers. It works when every endpoint has a `queryFn`.
- `valibot`: `VALIBOT-017` warns about helpers such as `partial` and `fallback` without a schema. `VALIBOT-006` covers only the functions that fail at once.

### Fixed

- `AWS-S3-006`: `client.send(command, callback)` is the callback form and gives no warning.
- `TQ-ROUTER-019`: `unsafeRelative` is an option of a route mask.
- `SUPERTEST-004`, `DRIZZLE-012`: a step on a stored request or query changes it, so `const req = request(app).post("/"); req.attach(…); await req` gives no warning.
- `NEXT-GROUP-001` follows what `next build` does with the installed release and bundler. `app/page.tsx` beside `app/(group)/page.tsx` builds on most releases and is reported only for webpack on 15.5.26 and 16.3.5. Equal paths with a parameter, such as `(a)/[id]` and `(b)/[id]`, are reported too. On 16.3.5 and 16.5.2 also catch-all pages whose parameter names differ, such as `(a)/[...path]` and `(b)/[...slug]`, and `[[...slug]]` below a folder with a page. Needs the new engine (`builds`).
- `ELYSIA-003`, `I18NEXT-016`, `NEST-CONTEXT-001` and `NEST-UPLOAD-001` missed common forms: a secret held in a constant, a function as the event name, and other import paths of the same export. The new engine and `aliases` find them.
- A layout, template, loading, error, not-found or default file of Next.js counts only when a page is in its folder or below it, like in `next build`. Before, `NEXT-FILE-001`, `NEXT-RSC-001`, `NEXT-CLIENT-001`, `NEXT-META-001` and other file rules blocked a helper file such as `app/lib/error.ts`. Needs the new engine (`support`).
- `NEXT-RSC-001` also covers the other client-only exports of `react`, `react-dom`, `next/navigation` and `next/link` that `next build` refuses in a server page or layout, such as `useState`, `createContext` and `useRouter`. This also holds for loading, not-found, template, route, proxy, instrumentation, sitemap, robots, manifest, icon and image files, for every local module that a server file imports up to a `"use client"` file, and for `React.useState()` through the default import. A call behind a condition or after `notFound()` or `redirect()` is `unknown`, and so is a statement such as `React.useEffect(…)` through the default import, which webpack removes. Needs the new engine (`imports`, `defaults`, `dropped`, `noReturn`, `numbered`, `reach`).
- `NEXT-ACTION-001` no longer blocks a plain function in parentheses or with a type assertion, and on Next.js 15 one that a separate `export { save }` exports. These build and run. Needs the new engine (`exportList`).
- `BULLMQ-007`, `TRPC-008`, `TRPC-009`, `VITE-006` and `TQ-ROUTER-008` no longer block options that are no object (a list for `TQ-ROUTER-008`). The libraries accept them.
- `SVELTE-004`, `REACT-I18NEXT-004`, `REACT-I18NEXT-005`, `IOREDIS-016`, `OPENAPI-FETCH-009`, `REACT-DOM-023` and `REACT-DOM-024`: the text says when the error or the message really appears.
- `TAILWIND-001`: the text says that the call rejects when the first argument is missing. An object such as `{ css }` does not reject and was never reported.
- The entity types of `@mikro-orm/core`, `@mikro-orm/postgresql`, `drizzle-orm` and `typeorm` are described in the packs (`entityTypes`) and no longer in the engine.
- The evidence of `@nestjs/axios`, `@nestjs/core`, `@nestjs/cqrs`, `@nestjs/passport`, `@nestjs/platform-fastify`, `@nestjs/serve-static`, `@nestjs/terminus`, `@nestjs/testing` and `next` states for every rule whether it blocks or warns.
- Cases for advisory rules (`warns` in `tests/`): `AWS-S3-006`, `NEST-CACHE-001`, `NEST-CQRS-001`, `NEST-CQRS-002`, `NEST-MONGOOSE-002`, `NEST-MS-001`, `NEST-MS-002`, `NEST-QUEUE-001`, `NEST-QUEUE-002`, `NEST-QUEUE-004`, `NEST-SEQUELIZE-003`, `NEST-TYPEORM-003`, `NEXT-EXPORT-API`, `NEXT-FETCH-001`, `NEXT-FILE-002`, `NEXT-LAYOUT-001`, `NEXT-LOADING-001`, `NEXT-MIG-001`, `NEXT-SCRIPT-001`, `PG-023`, `TQ-ROUTER-019`.
- These blocking rules did not fire on the form that applications write. With the new engine they do: `BETTER-AUTH-007`, `ELYSIA-005`, `HONO-016`, `I18NEXT-003`, `I18NEXT-004`, `MIKRO-014`, `MIKRO-015`, `NEST-DI-002`, `NEST-DI-003`, `NEST-FILTER-001`, `NEST-GLOBAL-001`, `NEST-GUARD-002`, `NEST-INT-002`, `NEST-OAS-002`, `NEST-PIPE-001`, `NEST-PIPE-002`, `NEST-TEST-001`, `TRPC-002`, `TRPC-003`. `VITE-006` now covers a list with an empty item in `resolveEnvPrefix`, but still does not read `vite.config.ts`.
- `vue`, `nuxt`, `svelte`, `@sveltejs/kit` and `astro` name the files that the engine does not read, so that a clean result says it.
- `index.json` is no longer in the repository. The release has the signed one.
- The `@prisma/client` rules find the client that `prisma generate` writes into the project, also when Git ignores that folder. This is the default of Prisma 7. Before, the rules only saw an import from `@prisma/client`.
- `SOCKETIO-002` and `SOCKETIO-007` also follow `io.sockets.on("connection")` and no longer take the raw connection of `io.engine` or received data for a socket.
- `PINO-004` to `PINO-006` also find the named import `import { pino } from "pino"`.
- `MIKRO-012` and `MIKRO-013` also follow `em.fork()` and the driver packages.
- `MIKRO-012` to `MIKRO-015` also check an `EntityManager` that NestJS injects into a constructor. `NEST-REFLECTOR-001`, `NEST-REFLECTOR-002` and the `instance` rules of the other packs check injected objects too, such as `NEST-JWT-001`, `NEST-JWT-004`, `NEST-HEALTH-002` and `NEST-HEALTH-003`. `@nestjs/core` declares this once.
- `ZOD-055` and `ZOD-057` also follow a chain such as `z.string().trim().ip()`, and `ZOD-055` follows `z.coerce.string()`.
- `ZOD-043` to `ZOD-048` and `ZOD-051` to `ZOD-054` also follow `import { z } from "zod"` and the default import.
- `NEST-CONFIG-002`, `NEST-CONFIG-004`, `NEST-CONFIG-005`, `NEST-JWT-002`, `NEST-JWT-003`, `NEST-JWT-005`, `NEST-MONGOOSE-001`, `NEST-MONGOOSE-003`, `NEST-MONGOOSE-004`, `NEST-PASSPORT-002`, `NEST-QUEUE-005`, `NEST-QUEUE-006` and `NEST-TYPEORM-005` also check the call inside `@Module({ imports })`.
- `NEST-QUEUE-006`, `NEST-MONGOOSE-004`, `NEST-CONFIG-005`, `NEST-GQL-005` and `NEST-GQL-006` no longer report values that still run.
- The rule links of the NestJS integration packs point to the pinned releases. The links of `NEST-CONFIG-001` and `NEST-JWT-001` showed code that is not in the pinned release.
- These blocking rules no longer report values that still run: `ANTHROPIC-002`, `BETTER-AUTH-005`, `BULLMQ-002`, `BULLMQ-003`, `BULLMQ-004`, `BULLMQ-006`, `BULLMQ-012`, `BULLMQ-014`, `EXPRESS-013`, `EXPRESS-017`, `EXPRESS-018`, `EXPRESS-019`, `FASTIFY-008`, `HELMET-002`, `HELMET-018`, `HELMET-021` to `HELMET-025`, `JOSE-007`, `JWT-004`, `JWT-008`, `JWT-010`, `MULTER-002`, `MYSQL2-002`, `MYSQL2-003`, `NEXT-LINK-001`, `NEXT-ROUTER-001`, `OPENAI-002`, `OPENAI-004`, `OPENAI-006`, `OPENAI-008`, `PG-004`, `PG-011`, `PG-014`, `PLAYWRIGHT-004`, `PLAYWRIGHT-005`, `REACT-ROUTER-004`, `REDIS-003`, `REDIS-004`, `REDIS-005`, `RTK-002`, `RTK-003`, `RTK-004`, `SOCKETIO-001`, `SOCKETIO-002`, `SOCKETIO-007`, `STRIPE-002`, `STRIPE-003`, `STRIPE-005`, `STRIPE-007`, `STRIPE-011`, `STRIPE-013`, `SVELTE-005`, `SVELTEKIT-002`, `SVELTEKIT-003`, `VUE-002`, `VUE-003`, `YUP-003`. `VUE-002` and `VUE-003` do not apply when `@vue/compat` is installed, and `REACT-ROUTER-004` does not when `package.json` declares `react-router-dom`. The two SvelteKit rules now look only at server files, because a production browser build does not check the status. `STRIPE-002` does not apply to a Stripe extension, which needs no key. `TYPEORM-006` to `TYPEORM-010` do not apply when `mongodb` is installed, because the MongoDB driver accepts these calls.
- The `pg` rules also follow `import pg from "pg"`, and `KYSELY-005` follows `setIsolationLevel()` and `setAccessMode()`.
- The `fastify` rules also follow `import { fastify } from "fastify"` and `withTypeProvider()`. `FASTIFY-017` reports a content type without a slash, `FASTIFY-020` a missing method, and `HELMET-013`, `HELMET-014`, `HELMET-016` and `HELMET-017` the old option names.
- `AI-SDK-008` warns about `parameters: z.object(...)` and other options that `tool()` ignores. It never reported this form before.
- `TLR-001` no longer warns about `render(null, { wrapper })`, and `SVELTE-006` no longer about `mount()` with `anchor` or `renderer`.
- `NEST-OAS-006` no longer warns about an option that is switched off.
- `AXIOS-008` and `AXIOS-011` to `AXIOS-013` no longer warn about a call without a config object, `ELYSIA-006` about `as()`, `TRPC-006` and `TRPC-007` about `errorFormatter: null`, and `YUP-004` and `YUP-005` about a call with a second argument that works.
- `SENTRY-NODE-004` also finds `Handlers.tracingHandler()`.
- `CLERK-NEXT-002` also finds `auth.protect()` with `auth` from the package root.
- `NUXT-008` also finds the import from `#imports`, and `NUXT-010` no longer warns about it, because that `useId` is the one of Vue.
- `ASTRO-002` no longer reports an array and `ASTRO-008` no longer a value that is not an object, because both still run.
- `DATEFNS-009` no longer reports an empty string and `DATEFNS-015` no longer `null`, because both still run.
- `REACT-ROUTER-009` no longer warns about `data(value, null)`, and `REACT-ROUTER-010` and `REACT-ROUTER-011` also check `RouterProvider` from `react-router/dom`.
- `RHF-010` and `RHF-012` no longer report an empty `name`, which runs.
- `RTK-009` no longer warns about `initialState: null`.
- `ZUSTAND-004` no longer reports a falsy argument such as `create(null)`, which returns the curried function.
- `VUE-004` no longer warns about an array, and `VUE-006` and `VUE-007` also follow a chain such as `createApp(App).use(router).mount()`.
- `GRAPHQL-002` to `GRAPHQL-006` also find the file form with an extension, `GRAPHQL-011` also `assertValidName`, and `SOCKETIO-006` also `io.sockets.clients()`.
- `OPENAI-011` also covers the four list methods that take an id first. `OPENAI-010` could never report them.
- `ELYSIA-001` also covers the default import, and the `yup` and `@trpc/server` rules follow a chain of calls.
- Wrong or imprecise requirement and fix texts: `AI-SDK-003`, `AI-SDK-004`, `AI-SDK-005`, `ANTHROPIC-006`, `ANTHROPIC-008`, `APOLLO-014`, `APOLLO-015`, `APOLLO-022`, `APOLLO-023`, `APOLLO-027`, `ASTRO-003`, `ASTRO-004`, `ASTRO-006` to `ASTRO-009`, `ASTRO-011` to `ASTRO-014`, `AXIOS-011` to `AXIOS-013`, `BETTER-AUTH-004`, `COOKIE-PARSER-005`, `CORS-002`, `DATEFNS-002` to `DATEFNS-015`, `DRIZZLE-012`, `ELYSIA-006`, `GRAPHQL-011`, `GRAPHQL-018` to `GRAPHQL-020`, `GRAPHQL-024`, `JOSE-001`, `MIKRO-009`, `MIKRO-011`, `NEST-FILTER-001`, `NEST-GLOBAL-003`, `NEST-OAS-006`, `NEST-PIPE-001`, `NEST-ROUTE-002`, `NEXT-FILE-001`, `NEXTAUTH-005`, `NODEMAILER-004`, `NODEMAILER-007`, `NUXT-003`, `NUXT-007`, `OPENAI-003`, `OPENAI-012`, `PASSPORT-002`, `PASSPORT-004`, `PASSPORT-005`, `PINO-003`, `PINO-004`, `PINO-009` to `PINO-011`, `PLAYWRIGHT-002`, `PLAYWRIGHT-003`, `PLAYWRIGHT-005` to `PLAYWRIGHT-008`, `PRISMA-014`, `REACT-ROUTER-002` to `REACT-ROUTER-004`, `REACT-ROUTER-007` to `REACT-ROUTER-011`, `RESEND-007`, `RHF-007`, `RHF-010` to `RHF-012`, `RTK-002` to `RTK-007`, `RTK-009`, `RTK-012`, `RTK-013`, `RTK-015`, `RXJS-006`, `RXJS-007`, `SENTRY-NODE-008`, `SOCKETIO-006`, `SOCKETIO-007`, `STRIPE-018`, `STRIPE-019`, `SUPERTEST-006`, `SUPERTEST-007`, `SVELTE-002`, `SVELTE-004`, `SVELTE-007`, `SVELTEKIT-006`, `SVELTEKIT-009`, `TAILWIND-002`, `TAILWIND-005`, `TAILWIND-006`, `TLR-001`, `TLUE-008`, `TLUE-009`, `TLUE-010`, `TRPC-001`, `TRPC-006`, `TRPC-007`, `TRPC-010`, `TRPC-018`, `VALIBOT-001`, `VALIBOT-009`, `VALIBOT-010`, `VALIBOT-012`, `VALIBOT-013`, `VALIBOT-015`, `VALIBOT-016`, `VITE-001`, `VITE-002`, `VITE-REACT-007`, `VITEST-002`, `VUE-001`, `VUE-003`, `VUE-005`, `VUE-006`, `VUE-009`, `VUE-010`, `ZUSTAND-002`, `ZUSTAND-004`, `ZUSTAND-006`.
- Best practices of the audited packs were run against the real packages. 567 texts changed: wrong defaults, option names, error messages, examples and links. 91 of them went from `must` to `should`, because the program still works without the advice. `AWS-S3-BP-019`, `MIKROORM-BP-027`, `NEST-BP-031`, `REACT-DOM-BP-002` and `RXJS-BP-008` are now `must`: the upload fails, the call throws, the program does not start, or one user gets the identity of another.
- Best practices of `@nestjs/bullmq`, `@nestjs/config`, `@nestjs/graphql`, `@nestjs/jwt`, `@nestjs/mongoose`, `@nestjs/throttler`, `@nestjs/typeorm` and `@nestjs/websockets` were run in the same way. 148 of 187 texts changed, 32 of them from `must` to `should`. `NEST-BULLMQ-BP-004`, `NEST-GQL-BP-008`, `NEST-JWT-BP-021`, `NEST-TYPEORM-BP-011`, `NEST-WS-BP-009`, `NEST-WS-BP-012` are now `must`.
- Unsafe examples in these practices are corrected: `clockTolerance: '30s'` accepted expired tokens (`NEST-JWT-BP-014`), a password reset token worked as an access token (`NEST-JWT-BP-004`, `NEST-JWT-BP-021`), `verifyClient` admitted every client on socket.io (`NEST-WS-BP-003`, `NEST-WS-BP-012`), `cors` did not stop a foreign origin on the websocket transport (`NEST-WS-BP-011`), and a made-up `x-api-key` avoided the rate limit (`NEST-THROTTLE-BP-018`).
- Best practices of `bullmq`, `express`, `fastify`, `helmet`, `ioredis`, `kysely`, `mongoose`, `mysql2`, `pg`, `redis`, `sequelize` and `typeorm` were run in the same way. 282 of 384 texts changed. Unsafe examples are corrected: the nonce was the same for every visitor (`HELMET-BP-007`), the error handler sent internal messages to the client (`EXPRESS-BP-008`, `FASTIFY-BP-023`), passwords went into the log (`FASTIFY-BP-028`), and a stream error ended the process (`FASTIFY-BP-026`).
- Examples that lost data are corrected: the BullMQ migration deleted every schedule (`BULLMQ-BP-006`), an open transaction went back to the pool (`MYSQL2-BP-020`), ten parallel `WATCH` runs overwrote each other (`REDIS-BP-018`), and an abandoned `blpop` removed the next item (`IOREDIS-BP-009`).
- Best practices of `@anthropic-ai/sdk`, `@apollo/server`, `@clerk/nextjs`, `@prisma/client`, `@reduxjs/toolkit`, `@sentry/node`, `@supabase/supabase-js`, `@sveltejs/kit`, `@trpc/server`, `ai`, `astro`, `axios`, `better-auth`, `cors`, `date-fns`, `drizzle-orm`, `elysia`, `graphql`, `hono`, `jose`, `jsonwebtoken`, `multer`, `next`, `next-auth`, `nuxt`, `openai`, `passport`, `pino`, `playwright`, `react-hook-form`, `react-router`, `resend`, `socket.io`, `stripe`, `svelte`, `valibot`, `vue`, `yup` and `zustand` were run in the same way. 1064 of 1377 texts changed, 111 of them from `must` to `should`, and the practices of `stripe` now have a severity. `ANTHROPIC-BP-007`, `ANTHROPIC-BP-010`, `ANTHROPIC-BP-011`, `ANTHROPIC-BP-012`, `ANTHROPIC-BP-014`, `ANTHROPIC-BP-020`, `ASTRO-BP-039`, `BETTER-AUTH-BP-028`, `BETTER-AUTH-BP-034`, `BETTER-AUTH-BP-046`, `CLERK-NEXT-BP-010`, `CLERK-NEXT-BP-021`, `CLERK-NEXT-BP-026`, `DATEFNS-BP-009`, `GRAPHQL-BP-034`, `JWT-BP-007`, `JWT-BP-015`, `NEXT-BP-027`, `NEXT-BP-043`, `NEXT-BP-057`, `NEXTAUTH-BP-004`, `NEXTAUTH-BP-012`, `NEXTAUTH-BP-013`, `NEXTAUTH-BP-018`, `NEXTAUTH-BP-039`, `NUXT-BP-007`, `NUXT-BP-020`, `NUXT-BP-022`, `OPENAI-BP-013`, `PASSPORT-BP-007`, `PASSPORT-BP-013`, `PINO-BP-003`, `PINO-BP-012`, `PINO-BP-020`, `PRISMA-BP-016`, `REACT-ROUTER-BP-007`, `RHF-BP-027`, `RTK-BP-003`, `SOCKETIO-BP-009`, `SOCKETIO-BP-019`, `SVELTE-BP-003`, `VALIBOT-BP-014`, `VALIBOT-BP-036`, `YUP-BP-009`, `ZUSTAND-BP-008`, `ZUSTAND-BP-014`, `ZUSTAND-BP-016`, `ZUSTAND-BP-023` and `ZUSTAND-BP-027` are now `must`. Unsafe examples are corrected: anyone could call `createSession` and get the session of any user (`NEXT-BP-042`), the example logger wrote access tokens in production (`NEXTAUTH-BP-009`), a forged callback signed the visitor in to the account of the attacker (`PASSPORT-BP-008`), an empty key signed tokens (`JWT-BP-014`), `cors(list)` allowed every origin (`CORS-BP-001`, `CORS-BP-003`), and the connection did not check the certificate of the database (`PRISMA-BP-022`).
- More unsafe examples are corrected: a client that sent `Host: localhost` needed no token (`HONO-BP-002`, `HONO-BP-016`), the role came from a request header (`ELYSIA-BP-018`), any `Authorization` header was accepted (`ELYSIA-BP-009`), a cookie without a signature was accepted (`ELYSIA-BP-032`), the response contained the password (`ELYSIA-BP-004`), the id `..` left the allowed path (`AXIOS-BP-025`), internal error messages went to the client (`TRPC-BP-026`, `TRPC-BP-027`), whole inputs went into the log (`TRPC-BP-038`), and a client that disconnected left its listener behind (`TRPC-BP-034`).
- The `socket.io` practices now authorize every client: a wrong token was accepted when another client had already opened the namespace (`SOCKETIO-BP-019`), the example that revokes access disconnected nobody (`SOCKETIO-BP-026`), and one bad event from a client ended the server (`SOCKETIO-BP-001`, `SOCKETIO-BP-016`).
- `APOLLO-BP-027` now warns that a `defaultMaxAge` above 0 makes personal answers `public`. The error examples of `APOLLO-BP-015` and `APOLLO-BP-034` sent internal messages to the client, and an explicit `null` avoided the list limit of `GRAPHQL-BP-027`.
- Unsafe `better-auth` practices are corrected: `*.vercel.app` in `allowedHosts` trusted the sites of every other customer (`BETTER-AUTH-BP-008`), a provider in `trustedProviders` could take over an account with an unverified address (`BETTER-AUTH-BP-028`), the domain check did not cover email and password (`BETTER-AUTH-BP-027`), and the text now says that a magic link, OAuth or a passkey skips the second factor (`BETTER-AUTH-BP-034`). A new first entry in `secrets` signs every user out (`BETTER-AUTH-BP-009`), and the roles of `BETTER-AUTH-BP-035` left the owner without any right.
- `CLERK-NEXT-BP-010` built the sign-in URL from the `Host` header, so a forged header redirected to a foreign site. `CLERK-NEXT-BP-026` lost an event when its write failed, the example of `CLERK-NEXT-BP-021` crashed, and `CLERK-NEXT-BP-037` called the `__session` cookie HttpOnly although scripts can read it. `CLERK-NEXT-BP-012` now says that `auth.protect()` redirects in a Route Handler and a Server Action too.
- The example endpoints of `ANTHROPIC-BP-004`, `OPENAI-BP-005` and `OPENAI-BP-017` let anyone spend the API credits. They now check the caller and the input. The example of `ANTHROPIC-BP-015` never sent a request and never finished, `ANTHROPIC-BP-014` answered only one of several tool calls, `OPENAI-BP-003` and `OPENAI-BP-026` hid the rate limit error, and `OPENAI-BP-013` advised to pin the SDK for old Assistants code, although that API was shut down on 2026-08-26.
- `AI-SDK-BP-024` did not say that a client can forge a tool approval unless `experimental_toolApprovalSecret` is set. `AI-SDK-BP-036` did not say that the text of failed tool calls reaches the browser by default. The example of `AI-SDK-BP-040` sent the e-mail address that it should remove to the provider, and the example of `AI-SDK-BP-035` ran a tool with an invented id.
- `SENTRY-NODE-BP-029` and `SENTRY-NODE-BP-040` did not say that Sentry receives passwords in JSON bodies and tRPC inputs unless this is switched off. The scrubbing example of `SENTRY-NODE-BP-038` left SQL text in the spans, and the shutdown example of `SENTRY-NODE-BP-034` ended the process before open requests had finished.
- The example of `SUPABASE-BP-038` created a policy on a table without row level security, where it has no effect. `SUPABASE-BP-052` said that a valid user token is always present behind `verify_jwt`, although a public key also passes. The example of `SUPABASE-BP-031` lost the refreshed session, and the hook of `SUPABASE-BP-018` removed all claims of a user without a role.
- `SVELTE-BP-003` is now `must`: with state at module level one visitor can get the data of another. `SVELTE-BP-026` put the whole user object into the page, and `SVELTE-BP-029` said that a boundary catches errors on the server, which needs `transformError`.
- The example of `SVELTEKIT-BP-017` sent submitted values, also a password, back to the page. `SVELTEKIT-BP-019` said that the `handle` hook alone protects remote functions, the example of `SVELTEKIT-BP-018` could accept every password, and a rejected promise in `SVELTEKIT-BP-013` stopped the server.
- The example of `NUXT-BP-019` trusted a header that every client can send, `NUXT-BP-036` sent the cookie and the token of the user to another host, and the login of `NUXT-BP-037` gave the token to the scripts of the page. `NUXT-BP-023` described `$config` as public, but on the server it contains private values. With `NUXT-BP-020` a cache with an own key could give one user the response of another.
- `RHF-BP-027` is now `must`: with its old advice the form of one user could be saved for another. `RHF-BP-012` did not say that a Valibot check without a path is dropped and the form is submitted.
- `REACT-ROUTER-BP-007` is now `must`: it put the session check into the loader of the parent route, and a request without a session still got the data of the child. The session of `REACT-ROUTER-BP-028` never expired, and its example hid a missing secret. A rejected promise in `REACT-ROUTER-BP-026` stopped the server.
- The login example of `ASTRO-BP-024` accepted every cookie, `ASTRO-BP-009` put the data of a user into a URL that everyone could open, and `ASTRO-BP-018` allowed caches to store a personal page. `ASTRO-BP-021` did not say that the message of an unexpected error reaches the client.
- `ZUSTAND-BP-016` advised a storage that all requests of a Node.js 25 server share, so one user could read the state of another. The early write of `ZUSTAND-BP-015` and `ZUSTAND-BP-023` could replace stored data with the initial state.
- `RTK-BP-001` did not say that one store on a server shows the state of a user to the next one, and `RTK-BP-022` not that an absolute URL sends the authorization header to the other host.
- `PLAYWRIGHT-BP-031` advised to commit HAR files without saying that they contain the authorization header and the cookies. The signed-out test of `PLAYWRIGHT-BP-026` stayed signed in, and the login of `PLAYWRIGHT-BP-024` saved its state too early.
- `DATEFNS-BP-002` and `DATEFNS-BP-004` advised `toDate()` for incoming data, which turns `null` into 1970-01-01 and `2024-02-30` into March 1.
- With the example of `PINO-BP-019` a child logger wrote the password in clear text, and the redaction path of `PINO-BP-017` hid nothing. The shutdown of `PINO-BP-009` could lose the last records.
- `YUP-BP-004` said that `exact()` drops unknown keys, but it rejects them. `VALIBOT-BP-018` now warns that an async schema in a sync parent skips the check and reports success, and the example of `VALIBOT-BP-033` accepted an invalid date.
- `NEXTAUTH-BP-007` now warns that a path in `NEXTAUTH_URL` which is not the auth path opens the pages below it without a login. The policy of `NEXT-BP-068` made every request fail, and the page in `NEXTAUTH-BP-032` redirected to itself forever.
- Examples that lost data or money are corrected: a failed `POST` was sent up to four times (`AXIOS-BP-019`), a write replaced every status (`PRISMA-BP-016`), a transfer to a missing account lost the money without an error (`PRISMA-BP-043`), each run of a migration multiplied the amounts again (`DRIZZLE-BP-009`), a second attempt had a new idempotency key and refunded twice (`STRIPE-BP-004`), amounts in ISK and UGX were 100 times too small (`STRIPE-BP-007`), and an event was lost when its handler failed (`STRIPE-BP-059`).
- `NEST-BP-031` advised to keep the signed-in user in a durable provider. With a per-tenant context, every user of the tenant then got the identity of the first one. The advice is now the opposite.
- The `@tanstack/react-query` documents said that a throwing `select` leaves the query successful. The observer goes into the error state.
- The `i18next` pack cites the pinned release 27.2.12 instead of 27.2.15.

## v2026.12.19.6 - 2026-12-19

- New packs: `@anthropic-ai/sdk`, `cors`, `helmet`, `multer`, `pino`, `sequelize`, `yup`.
- Best practices for more packs.

## v2026.12.19.5 - 2026-12-19

- New packs: `date-fns`, `jose`, `passport`, `vue`, `zustand`.
- More rules and best practices for the NestJS, auth, state, HTTP and utility packs.

## v2026.12.19.4 - 2026-12-19

- New packs: `@apollo/server`, `@aws-sdk/client-s3`, `@sentry/node`, `@trpc/server`, `ai`, `elysia`, `graphql`, `kysely`, `mysql2`, `playwright`, `redis`, `resend`, `typeorm`, `valibot`.
- More rules and best practices for the backend, API, cloud and database packs.

## v2026.12.19.3 - 2026-12-19

- New packs: `@clerk/nextjs`, `@reduxjs/toolkit`, `astro`, `mongoose`, `next-auth`, `nuxt`, `react-router`, `svelte`.
- More rules and best practices for the framework, library and ORM packs.

## v2026.12.19.2 - 2026-12-19

- New packs: `@supabase/supabase-js`, `better-auth`, `bullmq`, `openai`, `socket.io`.
- Add 5 packs and enrich 6 flagship packs with verified rules and bestPractices.

## v2026.12.19.1 - 2026-12-19

- New packs: `stripe`.
- Add stripe v23 pack.

## v2026.12.18.14 - 2026-12-18

- Upgrade 11 packs with rules for new engine checks.

## v2026.12.18.13 - 2026-12-18

- Enrich 14 packs with verified contracts and false-positive fixes.

## v2026.12.18.12 - 2026-12-18

- New packs: `@prisma/client`, `@testing-library/react`, `@testing-library/user-event`, `@vitejs/plugin-react`, `axios`, `cookie-parser`, `drizzle-orm`, `express`, `fastify`, `hono`, `ioredis`, `jsonwebtoken`, `pg`, `react-hook-form`, `tailwindcss`.
- Enrich 8 NestJS packs; add 15 library/framework/ORM packs.

## v2026.12.18.11 - 2026-12-18

- New packs: `@tanstack/react-form`, `@tanstack/react-table`, `i18next`, `nodemailer`, `openapi-fetch`, `openapi-react-query`, `react-i18next`, `rxjs`, `supertest`, `vitest`.
- Add community standards files (CoC, Contributing, Security, templates).
- Enrich React 19 & 6 NestJS packs; add 10 library packs.

## v2026.12.18.10 - 2026-12-18

- New packs: `react`, `react-dom`.
- Add react 19.3.1 and react-dom 19.3.1 packs.

## v2026.12.18.9 - 2026-12-18

- Add module-scoped features visibility advisories for TypeORM, Mongoose, Sequelize, and BullMQ.

## v2026.12.18.8 - 2026-12-18

- New packs: `pg-boss`, `vite`.
- Add pg-boss 12.41.0 and vite 8.4.2 packs.

## v2026.12.18.7 - 2026-12-18

- New packs: `@tanstack/react-query`, `@tanstack/react-router`.
- Enrich zod, @tanstack/react-query, @tanstack/react-router, and @mikro-orm/core.

## v2026.12.18.6 - 2026-12-18

- Use present check for MikroORM.init() (MIKRO-001, MIKRO-PG-001).

## v2026.12.18.5 - 2026-12-18

- Use present check for Zod record(), scope NEST-MIKRO-001 within @Module imports, and always sign release index in CI.

## v2026.12.18.4 - 2026-12-18

- Add entity reader and rawSql metadata to MikroORM v7 packs.
- Add full Zod parsePack CI validation and upgrade Actions to v7.
- Add Ed25519 keygen, signing, and verification to pack index script and release workflow.
- Skip engine Zod checkout while code-assist is private.

## v2026.12.18.3 - 2026-12-18

- New packs: `@mikro-orm/postgresql`.
- Add NEST-MIKRO-002 module-scoped repository registration rule.
- Add @mikro-orm/core 7.2.13 pin and @mikro-orm/postgresql 7.2.13 pack.

## v2026.12.18.2 - 2026-12-18

- New packs: `zod`.
- Add zod 4.6.7 pack (ZOD-001 through ZOD-012).

## v2026.12.18.1 - 2026-12-18

- New packs: `@mikro-orm/core`, `@mikro-orm/nestjs`.
- Add @mikro-orm/nestjs 7.1.0 and @mikro-orm/core 7.2.15 packs.

## v2026.12.18 - 2026-12-18

- New packs: `@nestjs/axios`, `@nestjs/bullmq`, `@nestjs/cache-manager`, `@nestjs/cli`, `@nestjs/config`, `@nestjs/core`, `@nestjs/cqrs`, `@nestjs/event-emitter`, `@nestjs/graphql`, `@nestjs/jwt`, `@nestjs/microservices`, `@nestjs/mongoose`, `@nestjs/passport`, `@nestjs/platform-fastify`, `@nestjs/schedule`, `@nestjs/sequelize`, `@nestjs/serve-static`, `@nestjs/swagger`, `@nestjs/terminus`, `@nestjs/testing`, `@nestjs/throttler`, `@nestjs/typeorm`, `@nestjs/websockets`, `@sveltejs/kit`, `next`.
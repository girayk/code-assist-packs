# Changelog

Changes of the packs, by release. Each release is a dated tag with a signed `index.json`. The [engine changelog](https://github.com/girayk/code-assist/blob/main/CHANGELOG.md) is separate.

## [Unreleased]

Needs a newer engine than `0.1.0-pre.17`. That version rejects the changed packs of `@nestjs/core`, `@nestjs/testing`, `@tanstack/react-form`, `i18next`, `nodemailer` and `pg`.

### Changed: no longer blocking

These rules now only warn, because the code still runs with the pinned release.

- Declared Node.js range (`engines.node`), 53 rules: `AI-SDK-001`, `APOLLO-001`, `ASTRO-001`, `AWS-S3-001`, `BULLMQ-001`, `CLERK-NEXT-001`, `COOKIE-PARSER-003`, `CORS-001`, `EXPRESS-002`, `GRAPHQL-001`, `HELMET-001`, `HONO-001`, `I18NEXT-006`, `IOREDIS-004`, `JWT-005`, `KYSELY-001`, `MIKRO-002`, `MONGOOSE-001`, `MULTER-001`, `MYSQL2-001`, `NEST-NODE-001`, `NEST-OAS-003`, `NEST-THROTTLE-003`, `NEST-TYPEORM-004`, `NODEMAILER-001`, `NUXT-001`, `OPENAI-001`, `PASSPORT-001`, `PG-003`, `PGBOSS-006`, `PLAYWRIGHT-001`, `PRISMA-006`, `REACT-I18NEXT-002`, `REACT-ROUTER-001`, `REDIS-001`, `RESEND-001`, `RHF-004`, `SENTRY-NODE-001`, `SEQUELIZE-001`, `SOCKETIO-010`, `STRIPE-001`, `SUPABASE-001`, `SUPERTEST-003`, `SVELTE-001`, `SVELTEKIT-001`, `TLR-004`, `TLUE-007`, `TQ-TABLE-007`, `TYPEORM-001`, `VITE-005`, `VITE-REACT-001`, `VITEST-007`, `ZUSTAND-001`.
- `REACT-011`, `REACT-012`, `TQ-QUERY-010`, `ZOD-056`.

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
- The additional releases `@nestjs/core` 12.6.3 and `@mikro-orm/core` 7.2.13 list the promoted rules of their packs too.

### Added

- `pg`: `PG-020` to `PG-023` block calls on a client or pool that was already ended and a second `release()`.

### Fixed

- These blocking rules did not fire on the form that applications write. With the new engine they do: `I18NEXT-003`, `I18NEXT-004`, `MIKRO-014`, `MIKRO-015`, `NEST-DI-002`, `NEST-DI-003`, `NEST-FILTER-001`, `NEST-GLOBAL-001`, `NEST-GUARD-002`, `NEST-INT-002`, `NEST-OAS-002`, `NEST-PIPE-001`, `NEST-PIPE-002`, `NEST-TEST-001`. `VITE-006` now covers a list with an empty item in `resolveEnvPrefix`, but still does not read `vite.config.ts`.
- `MIKRO-012` and `MIKRO-013` also follow `em.fork()` and the driver packages.
- `ZOD-043` to `ZOD-048` and `ZOD-051` to `ZOD-054` also follow `import { z } from "zod"` and the default import.
- `TLR-001` no longer warns about `render(null, { wrapper })`.
- `NEST-OAS-006` no longer warns about an option that is switched off.
- Wrong or imprecise requirement and fix texts: `COOKIE-PARSER-005`, `MIKRO-009`, `MIKRO-011`, `NEST-FILTER-001`, `NEST-GLOBAL-003`, `NEST-OAS-006`, `NEST-PIPE-001`, `NEST-ROUTE-002`, `NODEMAILER-004`, `NODEMAILER-007`, `RXJS-006`, `RXJS-007`, `SUPERTEST-006`, `SUPERTEST-007`, `TAILWIND-002`, `TAILWIND-005`, `TAILWIND-006`, `TLR-001`, `TLUE-008`, `TLUE-009`, `TLUE-010`, `VITE-001`, `VITE-002`, `VITE-REACT-007`, `VITEST-002`.
- Best practices of the audited packs were run against the real packages. 567 texts changed: wrong defaults, option names, error messages, examples and links. 91 of them went from `must` to `should`, because the program still works without the advice. `AWS-S3-BP-019`, `MIKROORM-BP-027`, `NEST-BP-031`, `REACT-DOM-BP-002` and `RXJS-BP-008` are now `must`: the upload fails, the call throws, the program does not start, or one user gets the identity of another.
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

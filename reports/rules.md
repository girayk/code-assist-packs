# Evidence for each rule

Every one of the 1,221 rules has its own verdict. 65 are confirmed by a real mistake in real code. 1,156 are only shown to work on known mistakes that we put into real projects. No rule is left without evidence.

Each library has a page with the evidence for its rules. [rules.csv](rules.csv) holds the same figures for all rules.

## Verdicts

| Verdict | Rules | Meaning |
|---|---:|---|
| Confirmed in real code | 65 | The rule reported at least one place in a real project, and the review found it right |
| Catches known mistakes, decides in real code | 856 | The rule caught a known mistake that we put into a real project, and it passed at least one place in real code. It never reported a real mistake that is right |
| Catches known mistakes, no decision in real code | 300 | The rule caught a known mistake that we put into a real project. In real code it never passed or failed, so real code says nothing about it |
| Not shown | 0 | We have no evidence from a real project |
| **Total** | **1,221** | |

A verdict does not say that a rule is free of mistakes. It says what we saw.

## How we tested

1. **Findings in real code.** We scanned 1,909 repositories and judged every finding. 3,866 are right, 13 are wrong and 45 are unclear. The page of each library links the list of them.
2. **Known mistakes.** For every rule, we put code with a known mistake into copies of 136 real projects, 53 of them [new projects](new-projects.md). We made 25,461 tries. 25,236 were reported and 225 were not: 38 are [missed mistakes](#known-mistakes-that-were-missed), and 187 [do not count as mistakes of the rule](#tries-that-are-not-counted). So the rules caught 25,236 of 25,274 mistakes, and each rule caught at least one. [known-mistakes.csv](known-mistakes.csv) lists the figures per rule and project, [known-mistakes-not-reported.csv](known-mistakes-not-reported.csv) every try that was not reported. The mistakes of the rule authors are in [tests/](../tests). A program of Code Assist generated the others from the rules, and it is not public. In the first run on the new projects, `NEXT-RUNTIME-001` and `NEXT-INSTRUMENT-001` missed theirs, because Code Assist could not read a common form of `next.config.js`. This is corrected.
3. **New projects.** At the end, we scanned 270 repositories that we had set aside and not used for the work on the rules. [Results](new-projects.md)

The corrections are listed step by step in [steps.md](steps.md).

## Findings that are still wrong

| Rule | Library | Wrong | Right | Unclear |
|---|---|---:|---:|---:|
| [`DRIZZLE-008`](rules/drizzle-orm.md#drizzle-008) | `drizzle-orm` | 7 | 53 | 16 |
| [`ANTHROPIC-007`](rules/anthropic-ai-sdk.md#anthropic-007) | `@anthropic-ai/sdk` | 2 | 0 | 0 |
| [`MYSQL2-004`](rules/mysql2.md#mysql2-004) | `mysql2` | 2 | 4 | 0 |
| [`JWT-017`](rules/jsonwebtoken.md#jwt-017) | `jsonwebtoken` | 1 | 0 | 2 |
| [`KYSELY-003`](rules/kysely.md#kysely-003) | `kysely` | 1 | 2 | 2 |

## Known mistakes that were missed

11 rules caught some of the known mistakes, but not all. A mistake that stayed open or gave no result is not reported to the user. Of the 38 missed tries, at least 8 use an example that the same rule caught in another project. Six tries of `NEXT-GROUP-001` and 3 of `NEST-REFLECTOR-001` need the behaviour of an exact release. Code Assist reports these examples for the releases that we checked, such as Next.js 16.5.2 and NestJS 12.7.2, and not for the releases in these projects.

| Rule | Caught | Missed |
|---|---:|---|
| [`NEST-AXIOS-003`](rules/nest-axios.md#nest-axios-003) | 2 of 3 | 1 stayed open |
| [`NEST-DI-002`](rules/nestjs.md#nest-di-002) | 3 of 6 | 3 stayed open |
| [`NEST-DI-003`](rules/nestjs.md#nest-di-003) | 3 of 6 | 3 stayed open |
| [`NEST-HEALTH-002`](rules/nest-terminus.md#nest-health-002) | 4 of 6 | 2 stayed open |
| [`NEST-HEALTH-006`](rules/nest-terminus.md#nest-health-006) | 7 of 9 | 2 stayed open |
| [`NEST-MIKRO-002`](rules/nest-mikro-orm.md#nest-mikro-002) | 4 of 6 | 2 stayed open |
| [`NEST-REFLECTOR-001`](rules/nestjs.md#nest-reflector-001) | 6 of 9 | 3 stayed open |
| [`NEST-TYPEORM-003`](rules/nest-typeorm.md#nest-typeorm-003) | 2 of 3 | 1 stayed open |
| [`NEXT-GROUP-001`](rules/nextjs.md#next-group-001) | 12 of 18 | 3 no result, 3 passed |
| [`TYPEORM-009`](rules/typeorm.md#typeorm-009) | 24 of 30 | 6 stayed open |
| [`TYPEORM-010`](rules/typeorm.md#typeorm-010) | 42 of 51 | 9 stayed open |

## Tries that are not counted

A program writes examples from the text of a rule, so some of them turn out to be fine or outside the rule. We ran the examples of this table with the real packages. The code works, except for 6 tries of `TQ-ROUTER-001` and `TQ-ROUTER-002`: that code is wrong, but these rules do not cover it. In 18 other tries, the project uses a release that is older than the rule, or that is known to accept the code.

| Rule | Tries | Why it is not counted |
|---|---:|---|
| [`DATEFNS-015`](rules/date-fns.md#datefns-015) | 3 | formatDistanceToNow() accepts a number as a date |
| [`DRIZZLE-018`](rules/drizzle-orm.md#drizzle-018) | 90 | values() turns a number or a boolean into a row of defaults and does not throw |
| [`EXPRESS-013`](rules/express.md#express-013) | 18 | res.set() accepts true as a content type and does not throw, only a list throws |
| [`JOSE-007`](rules/jose.md#jose-007) | 6 | createRemoteJWKSet() ignores a timeoutDuration that is not a number |
| [`NEST-CONFIG-005`](rules/nest-config.md#nest-config-005) | 3 | forRoot({}) without a validationSchema starts |
| [`NEST-CONTEXT-001`](rules/nestjs.md#nest-context-001) | 3 | creating the host with null works, only a later switchToHttp().getRequest() throws |
| [`TLR-007`](rules/testing-library-react.md#tlr-007) | 2 | the project uses React 18, where legacyRoot still works |
| [`TLR-008`](rules/testing-library-react.md#tlr-008) | 2 | the project uses React 18, where legacyRoot still works |
| [`TQ-ROUTER-001`](rules/tanstack-react-router.md#tq-router-001) | 3 | outside the rule: it only covers routes with a path. createRoute() itself works, but adding this route to a router throws, and no rule reports that |
| [`TQ-ROUTER-002`](rules/tanstack-react-router.md#tq-router-002) | 3 | outside the rule: it only covers routes with an id. createRoute() itself works, but adding this route to a router throws, and no rule reports that |
| [`TRPC-003`](rules/trpc-server.md#trpc-003) | 30 | router() accepts a number and does not throw |
| [`TRPC-016`](rules/trpc-server.md#trpc-016) | 6 | tracked() accepts a number as id and does not throw |

## Correct examples that were reported

We also put 4,169 correct examples of the rule authors and the correct half of the generated programs into the same projects. 59 of them were reported. None of these reports is wrong: 57 generated programs are not correct after all, and the other 2 are correct alone but clash with pages of the project. [All of them](correct-examples-reported.csv)

| Rule | Examples | Why the report is right |
|---|---:|---|
| [`EXPRESS-021`](rules/express.md#express-021) | 9 | sendFile("a") throws: the path must be absolute or have a root |
| [`FASTIFY-017`](rules/fastify.md#fastify-017) | 6 | addContentTypeParser("a") throws: a media type needs a slash |
| [`NEST-GQL-005`](rules/nest-graphql.md#nest-gql-005) | 3 | forRoot({}) throws: the driver is missing |
| [`NEST-GQL-006`](rules/nest-graphql.md#nest-gql-006) | 3 | forRootAsync({}) throws: the driver is missing |
| [`NEXT-GROUP-001`](rules/nextjs.md#next-group-001) | 1 | the page has the same path as a page that the project already has |
| [`NEXT-SLOT-001`](rules/nextjs.md#next-slot-001) | 1 | the slot meets the layouts and pages that the project already has |
| [`NODEMAILER-004`](rules/nodemailer.md#nodemailer-004) | 6 | createTransport({ SES: "a" }) throws: the SES configuration is missing |
| [`NODEMAILER-011`](rules/nodemailer.md#nodemailer-011) | 12 | sendMail({ otp: "a" }) fails: the code must be a text |
| [`RESEND-006`](rules/resend.md#resend-006) | 18 | verify() with headers: "a" throws: the required headers are missing |

## Rules without a decision in real code

These 300 rules never passed or failed in any of the 2,179 repositories. Many of them forbid a function that a library has removed, and working projects do not call it. Only known mistakes show that these rules work.

<details>
<summary>All 300 rules</summary>

[`AI-SDK-002`](rules/ai.md#ai-sdk-002), [`AI-SDK-003`](rules/ai.md#ai-sdk-003), [`AI-SDK-004`](rules/ai.md#ai-sdk-004), [`AI-SDK-005`](rules/ai.md#ai-sdk-005), [`APOLLO-003`](rules/apollo-server.md#apollo-003), [`APOLLO-005`](rules/apollo-server.md#apollo-005), [`APOLLO-006`](rules/apollo-server.md#apollo-006), [`APOLLO-007`](rules/apollo-server.md#apollo-007), [`APOLLO-026`](rules/apollo-server.md#apollo-026), [`ASTRO-005`](rules/astro.md#astro-005), [`ASTRO-012`](rules/astro.md#astro-012), [`ASTRO-013`](rules/astro.md#astro-013), [`ASTRO-014`](rules/astro.md#astro-014), [`AWS-S3-002`](rules/aws-sdk-client-s3.md#aws-s3-002), [`AWS-S3-003`](rules/aws-sdk-client-s3.md#aws-s3-003), [`AXIOS-001`](rules/axios.md#axios-001), [`AXIOS-002`](rules/axios.md#axios-002), [`BETTER-AUTH-001`](rules/better-auth.md#better-auth-001), [`BETTER-AUTH-002`](rules/better-auth.md#better-auth-002), [`BETTER-AUTH-006`](rules/better-auth.md#better-auth-006), [`BETTER-AUTH-007`](rules/better-auth.md#better-auth-007), [`BULLMQ-009`](rules/bullmq.md#bullmq-009), [`BULLMQ-011`](rules/bullmq.md#bullmq-011), [`BULLMQ-015`](rules/bullmq.md#bullmq-015), [`CLERK-NEXT-002`](rules/clerk-nextjs.md#clerk-next-002), [`CLERK-NEXT-003`](rules/clerk-nextjs.md#clerk-next-003), [`CLERK-NEXT-004`](rules/clerk-nextjs.md#clerk-next-004), [`COOKIE-PARSER-002`](rules/cookie-parser.md#cookie-parser-002), [`COOKIE-PARSER-005`](rules/cookie-parser.md#cookie-parser-005), [`DATEFNS-001`](rules/date-fns.md#datefns-001), [`DATEFNS-002`](rules/date-fns.md#datefns-002), [`DATEFNS-003`](rules/date-fns.md#datefns-003), [`DATEFNS-004`](rules/date-fns.md#datefns-004), [`DATEFNS-005`](rules/date-fns.md#datefns-005), [`DATEFNS-006`](rules/date-fns.md#datefns-006), [`DATEFNS-007`](rules/date-fns.md#datefns-007), [`DATEFNS-014`](rules/date-fns.md#datefns-014), [`DRIZZLE-011`](rules/drizzle-orm.md#drizzle-011), [`ELYSIA-001`](rules/elysia.md#elysia-001), [`ELYSIA-005`](rules/elysia.md#elysia-005), [`ELYSIA-007`](rules/elysia.md#elysia-007), [`ELYSIA-008`](rules/elysia.md#elysia-008), [`ELYSIA-009`](rules/elysia.md#elysia-009), [`EXPRESS-003`](rules/express.md#express-003), [`EXPRESS-006`](rules/express.md#express-006), [`EXPRESS-008`](rules/express.md#express-008), [`EXPRESS-009`](rules/express.md#express-009), [`EXPRESS-011`](rules/express.md#express-011), [`EXPRESS-016`](rules/express.md#express-016), [`EXPRESS-021`](rules/express.md#express-021), [`FASTIFY-001`](rules/fastify.md#fastify-001), [`FASTIFY-002`](rules/fastify.md#fastify-002), [`FASTIFY-009`](rules/fastify.md#fastify-009), [`FASTIFY-012`](rules/fastify.md#fastify-012), [`FASTIFY-022`](rules/fastify.md#fastify-022), [`GRAPHQL-002`](rules/graphql.md#graphql-002), [`GRAPHQL-003`](rules/graphql.md#graphql-003), [`GRAPHQL-004`](rules/graphql.md#graphql-004), [`GRAPHQL-005`](rules/graphql.md#graphql-005), [`GRAPHQL-006`](rules/graphql.md#graphql-006), [`GRAPHQL-007`](rules/graphql.md#graphql-007), [`GRAPHQL-008`](rules/graphql.md#graphql-008), [`GRAPHQL-009`](rules/graphql.md#graphql-009), [`GRAPHQL-010`](rules/graphql.md#graphql-010), [`GRAPHQL-011`](rules/graphql.md#graphql-011), [`GRAPHQL-012`](rules/graphql.md#graphql-012), [`GRAPHQL-013`](rules/graphql.md#graphql-013), [`GRAPHQL-021`](rules/graphql.md#graphql-021), [`GRAPHQL-023`](rules/graphql.md#graphql-023), [`HELMET-003`](rules/helmet.md#helmet-003), [`HELMET-004`](rules/helmet.md#helmet-004), [`HELMET-018`](rules/helmet.md#helmet-018), [`HELMET-019`](rules/helmet.md#helmet-019), [`HELMET-020`](rules/helmet.md#helmet-020), [`HELMET-021`](rules/helmet.md#helmet-021), [`HELMET-022`](rules/helmet.md#helmet-022), [`HELMET-023`](rules/helmet.md#helmet-023), [`HELMET-025`](rules/helmet.md#helmet-025), [`HONO-004`](rules/hono.md#hono-004), [`HONO-008`](rules/hono.md#hono-008), [`HONO-009`](rules/hono.md#hono-009), [`HONO-010`](rules/hono.md#hono-010), [`HONO-012`](rules/hono.md#hono-012), [`HONO-015`](rules/hono.md#hono-015), [`I18NEXT-004`](rules/i18next.md#i18next-004), [`IOREDIS-003`](rules/ioredis.md#ioredis-003), [`IOREDIS-007`](rules/ioredis.md#ioredis-007), [`IOREDIS-010`](rules/ioredis.md#ioredis-010), [`IOREDIS-011`](rules/ioredis.md#ioredis-011), [`IOREDIS-015`](rules/ioredis.md#ioredis-015), [`IOREDIS-020`](rules/ioredis.md#ioredis-020), [`JOSE-001`](rules/jose.md#jose-001), [`JOSE-003`](rules/jose.md#jose-003), [`JOSE-004`](rules/jose.md#jose-004), [`JOSE-005`](rules/jose.md#jose-005), [`JOSE-010`](rules/jose.md#jose-010), [`JWT-010`](rules/jsonwebtoken.md#jwt-010), [`KYSELY-005`](rules/kysely.md#kysely-005), [`MIKRO-005`](rules/mikro-orm.md#mikro-005), [`MIKRO-007`](rules/mikro-orm.md#mikro-007), [`MIKRO-008`](rules/mikro-orm.md#mikro-008), [`MIKRO-010`](rules/mikro-orm.md#mikro-010), [`MIKRO-014`](rules/mikro-orm.md#mikro-014), [`MIKRO-015`](rules/mikro-orm.md#mikro-015), [`MONGOOSE-002`](rules/mongoose.md#mongoose-002), [`MONGOOSE-003`](rules/mongoose.md#mongoose-003), [`MONGOOSE-004`](rules/mongoose.md#mongoose-004), [`NEST-CACHE-001`](rules/nest-cache-manager.md#nest-cache-001), [`NEST-CONTEXT-001`](rules/nestjs.md#nest-context-001), [`NEST-CQRS-001`](rules/nest-cqrs.md#nest-cqrs-001), [`NEST-CQRS-002`](rules/nest-cqrs.md#nest-cqrs-002), [`NEST-CTRL-003`](rules/nestjs.md#nest-ctrl-003), [`NEST-CTX-001`](rules/nestjs.md#nest-ctx-001), [`NEST-DISCOVERY-001`](rules/nestjs.md#nest-discovery-001), [`NEST-GLOBAL-001`](rules/nestjs.md#nest-global-001), [`NEST-GLOBAL-002`](rules/nestjs.md#nest-global-002), [`NEST-GQL-005`](rules/nest-graphql.md#nest-gql-005), [`NEST-GQL-006`](rules/nest-graphql.md#nest-gql-006), [`NEST-GRPC-001`](rules/nest-microservices.md#nest-grpc-001), [`NEST-GUARD-002`](rules/nestjs.md#nest-guard-002), [`NEST-HEALTH-002`](rules/nest-terminus.md#nest-health-002), [`NEST-HEALTH-003`](rules/nest-terminus.md#nest-health-003), [`NEST-HEALTH-004`](rules/nest-terminus.md#nest-health-004), [`NEST-HEALTH-007`](rules/nest-terminus.md#nest-health-007), [`NEST-HTTP-002`](rules/nestjs.md#nest-http-002), [`NEST-HTTP-004`](rules/nestjs.md#nest-http-004), [`NEST-INT-002`](rules/nestjs.md#nest-int-002), [`NEST-JWT-001`](rules/nest-jwt.md#nest-jwt-001), [`NEST-JWT-006`](rules/nest-jwt.md#nest-jwt-006), [`NEST-LAZY-001`](rules/nestjs.md#nest-lazy-001), [`NEST-LOG-001`](rules/nestjs.md#nest-log-001), [`NEST-MS-002`](rules/nest-microservices.md#nest-ms-002), [`NEST-OAS-001`](rules/nest-swagger.md#nest-oas-001), [`NEST-PASSPORT-002`](rules/nest-passport.md#nest-passport-002), [`NEST-PIPE-002`](rules/nestjs.md#nest-pipe-002), [`NEST-QUEUE-002`](rules/nest-bullmq.md#nest-queue-002), [`NEST-RESP-001`](rules/nestjs.md#nest-resp-001), [`NEST-RESP-002`](rules/nestjs.md#nest-resp-002), [`NEST-ROUTE-001`](rules/nestjs.md#nest-route-001), [`NEST-ROUTE-002`](rules/nestjs.md#nest-route-002), [`NEST-SCHED-001`](rules/nest-schedule.md#nest-sched-001), [`NEST-SCHED-002`](rules/nest-schedule.md#nest-sched-002), [`NEST-SCHED-003`](rules/nest-schedule.md#nest-sched-003), [`NEST-THROTTLE-001`](rules/nest-throttler.md#nest-throttle-001), [`NEST-UPLOAD-001`](rules/nest-fastify.md#nest-upload-001), [`NEST-UPLOAD-002`](rules/nest-fastify.md#nest-upload-002), [`NEST-UPLOAD-003`](rules/nest-fastify.md#nest-upload-003), [`NEXT-BUILD-001`](rules/nextjs.md#next-build-001), [`NEXT-EXPORT-API`](rules/nextjs.md#next-export-api), [`NEXT-FILE-001`](rules/nextjs.md#next-file-001), [`NEXT-ROUTER-001`](rules/nextjs.md#next-router-001), [`NEXT-TARGET-001`](rules/nextjs.md#next-target-001), [`NEXT-TEST-001`](rules/nextjs.md#next-test-001), [`NEXTAUTH-001`](rules/next-auth.md#nextauth-001), [`NEXTAUTH-003`](rules/next-auth.md#nextauth-003), [`NEXTAUTH-006`](rules/next-auth.md#nextauth-006), [`NODEMAILER-003`](rules/nodemailer.md#nodemailer-003), [`NODEMAILER-011`](rules/nodemailer.md#nodemailer-011), [`NUXT-005`](rules/nuxt.md#nuxt-005), [`NUXT-009`](rules/nuxt.md#nuxt-009), [`NUXT-010`](rules/nuxt.md#nuxt-010), [`OPENAI-008`](rules/openai.md#openai-008), [`OPENAI-010`](rules/openai.md#openai-010), [`OPENAI-012`](rules/openai.md#openai-012), [`OPENAI-013`](rules/openai.md#openai-013), [`OPENAPI-FETCH-003`](rules/openapi-fetch.md#openapi-fetch-003), [`OPENAPI-FETCH-010`](rules/openapi-fetch.md#openapi-fetch-010), [`PG-007`](rules/pg.md#pg-007), [`PG-008`](rules/pg.md#pg-008), [`PG-013`](rules/pg.md#pg-013), [`PG-014`](rules/pg.md#pg-014), [`PGBOSS-005`](rules/pg-boss.md#pgboss-005), [`PGBOSS-009`](rules/pg-boss.md#pgboss-009), [`PINO-004`](rules/pino.md#pino-004), [`PINO-005`](rules/pino.md#pino-005), [`PLAYWRIGHT-002`](rules/playwright.md#playwright-002), [`PRISMA-013`](rules/prisma-client.md#prisma-013), [`REACT-004`](rules/react.md#react-004), [`REACT-DOM-005`](rules/react-dom.md#react-dom-005), [`REACT-DOM-006`](rules/react-dom.md#react-dom-006), [`REACT-DOM-007`](rules/react-dom.md#react-dom-007), [`REACT-DOM-008`](rules/react-dom.md#react-dom-008), [`REACT-DOM-009`](rules/react-dom.md#react-dom-009), [`REACT-DOM-011`](rules/react-dom.md#react-dom-011), [`REACT-DOM-012`](rules/react-dom.md#react-dom-012), [`REACT-DOM-017`](rules/react-dom.md#react-dom-017), [`REACT-DOM-020`](rules/react-dom.md#react-dom-020), [`REACT-DOM-021`](rules/react-dom.md#react-dom-021), [`REACT-DOM-024`](rules/react-dom.md#react-dom-024), [`REACT-DOM-027`](rules/react-dom.md#react-dom-027), [`REACT-DOM-028`](rules/react-dom.md#react-dom-028), [`REACT-I18NEXT-001`](rules/react-i18next.md#react-i18next-001), [`REACT-I18NEXT-003`](rules/react-i18next.md#react-i18next-003), [`REACT-ROUTER-002`](rules/react-router.md#react-router-002), [`REACT-ROUTER-003`](rules/react-router.md#react-router-003), [`REACT-ROUTER-004`](rules/react-router.md#react-router-004), [`REACT-ROUTER-010`](rules/react-router.md#react-router-010), [`REDIS-004`](rules/redis.md#redis-004), [`REDIS-005`](rules/redis.md#redis-005), [`REDIS-006`](rules/redis.md#redis-006), [`REDIS-008`](rules/redis.md#redis-008), [`RESEND-006`](rules/resend.md#resend-006), [`RESEND-007`](rules/resend.md#resend-007), [`RESEND-008`](rules/resend.md#resend-008), [`RESEND-009`](rules/resend.md#resend-009), [`RESEND-010`](rules/resend.md#resend-010), [`RTK-006`](rules/redux-toolkit.md#rtk-006), [`RTK-007`](rules/redux-toolkit.md#rtk-007), [`RXJS-003`](rules/rxjs.md#rxjs-003), [`RXJS-004`](rules/rxjs.md#rxjs-004), [`RXJS-009`](rules/rxjs.md#rxjs-009), [`SENTRY-NODE-002`](rules/sentry-node.md#sentry-node-002), [`SENTRY-NODE-003`](rules/sentry-node.md#sentry-node-003), [`SENTRY-NODE-004`](rules/sentry-node.md#sentry-node-004), [`SENTRY-NODE-005`](rules/sentry-node.md#sentry-node-005), [`SENTRY-NODE-006`](rules/sentry-node.md#sentry-node-006), [`SEQUELIZE-008`](rules/sequelize.md#sequelize-008), [`SEQUELIZE-011`](rules/sequelize.md#sequelize-011), [`SOCKETIO-006`](rules/socketio.md#socketio-006), [`SOCKETIO-007`](rules/socketio.md#socketio-007), [`STRIPE-004`](rules/stripe.md#stripe-004), [`STRIPE-005`](rules/stripe.md#stripe-005), [`STRIPE-006`](rules/stripe.md#stripe-006), [`STRIPE-008`](rules/stripe.md#stripe-008), [`STRIPE-011`](rules/stripe.md#stripe-011), [`STRIPE-012`](rules/stripe.md#stripe-012), [`STRIPE-016`](rules/stripe.md#stripe-016), [`STRIPE-017`](rules/stripe.md#stripe-017), [`SUPABASE-004`](rules/supabase-js.md#supabase-004), [`SUPABASE-005`](rules/supabase-js.md#supabase-005), [`SUPERTEST-005`](rules/supertest.md#supertest-005), [`SUPERTEST-008`](rules/supertest.md#supertest-008), [`SVELTE-002`](rules/svelte.md#svelte-002), [`SVELTE-003`](rules/svelte.md#svelte-003), [`SVELTE-004`](rules/svelte.md#svelte-004), [`SVELTE-006`](rules/svelte.md#svelte-006), [`SVELTE-007`](rules/svelte.md#svelte-007), [`SVELTEKIT-004`](rules/sveltekit.md#sveltekit-004), [`SVELTEKIT-005`](rules/sveltekit.md#sveltekit-005), [`SVELTEKIT-006`](rules/sveltekit.md#sveltekit-006), [`SVELTEKIT-007`](rules/sveltekit.md#sveltekit-007), [`SVELTEKIT-008`](rules/sveltekit.md#sveltekit-008), [`SVELTEKIT-009`](rules/sveltekit.md#sveltekit-009), [`SVELTEKIT-011`](rules/sveltekit.md#sveltekit-011), [`TAILWIND-003`](rules/tailwindcss.md#tailwind-003), [`TQ-FORM-003`](rules/tanstack-react-form.md#tq-form-003), [`TQ-FORM-004`](rules/tanstack-react-form.md#tq-form-004), [`TQ-FORM-006`](rules/tanstack-react-form.md#tq-form-006), [`TQ-FORM-008`](rules/tanstack-react-form.md#tq-form-008), [`TQ-FORM-015`](rules/tanstack-react-form.md#tq-form-015), [`TQ-FORM-017`](rules/tanstack-react-form.md#tq-form-017), [`TQ-QUERY-009`](rules/tanstack-react-query.md#tq-query-009), [`TQ-ROUTER-004`](rules/tanstack-react-router.md#tq-router-004), [`TQ-TABLE-003`](rules/tanstack-react-table.md#tq-table-003), [`TQ-TABLE-006`](rules/tanstack-react-table.md#tq-table-006), [`TQ-TABLE-012`](rules/tanstack-react-table.md#tq-table-012), [`TRPC-001`](rules/trpc-server.md#trpc-001), [`TRPC-002`](rules/trpc-server.md#trpc-002), [`TRPC-015`](rules/trpc-server.md#trpc-015), [`TRPC-016`](rules/trpc-server.md#trpc-016), [`TRPC-019`](rules/trpc-server.md#trpc-019), [`TYPEORM-002`](rules/typeorm.md#typeorm-002), [`TYPEORM-003`](rules/typeorm.md#typeorm-003), [`TYPEORM-004`](rules/typeorm.md#typeorm-004), [`TYPEORM-005`](rules/typeorm.md#typeorm-005), [`TYPEORM-006`](rules/typeorm.md#typeorm-006), [`TYPEORM-008`](rules/typeorm.md#typeorm-008), [`TYPEORM-010`](rules/typeorm.md#typeorm-010), [`VALIBOT-001`](rules/valibot.md#valibot-001), [`VALIBOT-002`](rules/valibot.md#valibot-002), [`VALIBOT-003`](rules/valibot.md#valibot-003), [`VALIBOT-004`](rules/valibot.md#valibot-004), [`VALIBOT-005`](rules/valibot.md#valibot-005), [`VALIBOT-006`](rules/valibot.md#valibot-006), [`VALIBOT-007`](rules/valibot.md#valibot-007), [`VALIBOT-017`](rules/valibot.md#valibot-017), [`VITE-006`](rules/vite.md#vite-006), [`VITEST-006`](rules/vitest.md#vitest-006), [`VITEST-009`](rules/vitest.md#vitest-009), [`VUE-001`](rules/vue.md#vue-001), [`VUE-002`](rules/vue.md#vue-002), [`VUE-003`](rules/vue.md#vue-003), [`YUP-002`](rules/yup.md#yup-002), [`YUP-003`](rules/yup.md#yup-003), [`ZOD-041`](rules/zod.md#zod-041), [`ZOD-042`](rules/zod.md#zod-042), [`ZOD-043`](rules/zod.md#zod-043), [`ZOD-044`](rules/zod.md#zod-044), [`ZOD-045`](rules/zod.md#zod-045), [`ZOD-046`](rules/zod.md#zod-046), [`ZOD-047`](rules/zod.md#zod-047), [`ZOD-048`](rules/zod.md#zod-048), [`ZOD-051`](rules/zod.md#zod-051), [`ZOD-052`](rules/zod.md#zod-052), [`ZOD-053`](rules/zod.md#zod-053), [`ZOD-054`](rules/zod.md#zod-054), [`ZOD-055`](rules/zod.md#zod-055), [`ZOD-057`](rules/zod.md#zod-057), [`ZOD-058`](rules/zod.md#zod-058), [`ZUSTAND-002`](rules/zustand.md#zustand-002)

</details>

## Limits

- **Checks that passed were not reviewed.** A rule can overlook a mistake in real code, and we would not see it. The known mistakes show only that the rule catches these examples.
- **The known mistakes come from us.** The rule authors or a program wrote them, so they are simpler than many real mistakes. 40 tries with examples that need their own `package.json` could not be put into a project. They only run in the tests of the packs.
- **Older releases.** The review of a rule used one release of the library, named on its page. Projects often use an older release of the same major version. Where a rule starts later, its page says so, but we did not test every rule on every release.
- **An AI assistant did all reviews.** No person has checked them. In the lists, `read` means that the assistant read the code, and `checked` means that a script tested the condition of the rule on the line or that we ran the code.

## Libraries

| Library | Rules | Confirmed in real code | Known mistakes, with decisions | Known mistakes only | Right | Wrong | Unclear | Known mistakes caught |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| [`@anthropic-ai/sdk`](rules/anthropic-ai-sdk.md) | 8 | 0 | 8 | 0 | 0 | 2 | 12 | 84 of 84 |
| [`@apollo/server`](rules/apollo-server.md) | 30 | 2 | 23 | 5 | 1 | 0 | 0 | 192 of 192 |
| [`@aws-sdk/client-s3`](rules/aws-sdk-client-s3.md) | 8 | 2 | 4 | 2 | 3 | 0 | 0 | 339 of 339 |
| [`@clerk/nextjs`](rules/clerk-nextjs.md) | 11 | 1 | 7 | 3 | 4 | 0 | 0 | 92 of 92 |
| [`@mikro-orm/core`](rules/mikro-orm.md) | 16 | 1 | 9 | 6 | 109 | 0 | 0 | 3,387 of 3,387 |
| [`@mikro-orm/nestjs`](rules/nest-mikro-orm.md) | 2 | 0 | 2 | 0 | 0 | 0 | 0 | 13 of 15 |
| [`@mikro-orm/postgresql`](rules/mikro-orm-postgresql.md) | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`@nestjs/axios`](rules/nest-axios.md) | 3 | 0 | 3 | 0 | 0 | 0 | 0 | 20 of 21 |
| [`@nestjs/bullmq`](rules/nest-bullmq.md) | 5 | 0 | 4 | 1 | 0 | 0 | 0 | 33 of 33 |
| [`@nestjs/cache-manager`](rules/nest-cache-manager.md) | 2 | 0 | 1 | 1 | 0 | 0 | 0 | 12 of 12 |
| [`@nestjs/cli`](rules/nest-cli.md) | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`@nestjs/config`](rules/nest-config.md) | 5 | 0 | 5 | 0 | 0 | 0 | 0 | 36 of 36 |
| [`@nestjs/core`](rules/nestjs.md) | 53 | 0 | 36 | 17 | 0 | 0 | 0 | 275 of 284 |
| [`@nestjs/cqrs`](rules/nest-cqrs.md) | 5 | 0 | 3 | 2 | 0 | 0 | 0 | 30 of 30 |
| [`@nestjs/event-emitter`](rules/nest-event-emitter.md) | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`@nestjs/graphql`](rules/nest-graphql.md) | 6 | 0 | 4 | 2 | 0 | 0 | 0 | 54 of 54 |
| [`@nestjs/jwt`](rules/nest-jwt.md) | 6 | 0 | 4 | 2 | 0 | 0 | 0 | 36 of 36 |
| [`@nestjs/microservices`](rules/nest-microservices.md) | 4 | 0 | 2 | 2 | 0 | 0 | 0 | 18 of 18 |
| [`@nestjs/mongoose`](rules/nest-mongoose.md) | 6 | 0 | 6 | 0 | 0 | 0 | 0 | 45 of 45 |
| [`@nestjs/passport`](rules/nest-passport.md) | 2 | 0 | 1 | 1 | 0 | 0 | 0 | 18 of 18 |
| [`@nestjs/platform-fastify`](rules/nest-fastify.md) | 3 | 0 | 0 | 3 | 0 | 0 | 0 | 21 of 21 |
| [`@nestjs/schedule`](rules/nest-schedule.md) | 3 | 0 | 0 | 3 | 0 | 0 | 0 | 18 of 18 |
| [`@nestjs/sequelize`](rules/nest-sequelize.md) | 3 | 0 | 3 | 0 | 0 | 0 | 0 | 21 of 21 |
| [`@nestjs/serve-static`](rules/nest-serve-static.md) | 2 | 0 | 2 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`@nestjs/swagger`](rules/nest-swagger.md) | 6 | 0 | 5 | 1 | 0 | 0 | 0 | 24 of 24 |
| [`@nestjs/terminus`](rules/nest-terminus.md) | 6 | 0 | 2 | 4 | 0 | 0 | 0 | 35 of 39 |
| [`@nestjs/testing`](rules/nest-testing.md) | 2 | 0 | 2 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`@nestjs/throttler`](rules/nest-throttler.md) | 6 | 0 | 5 | 1 | 0 | 0 | 0 | 27 of 27 |
| [`@nestjs/typeorm`](rules/nest-typeorm.md) | 6 | 0 | 6 | 0 | 0 | 0 | 0 | 32 of 33 |
| [`@nestjs/websockets`](rules/nest-websockets.md) | 5 | 0 | 5 | 0 | 0 | 0 | 0 | 18 of 18 |
| [`@prisma/client`](rules/prisma-client.md) | 19 | 2 | 16 | 1 | 38 | 0 | 2 | 138 of 138 |
| [`@reduxjs/toolkit`](rules/redux-toolkit.md) | 16 | 0 | 14 | 2 | 0 | 0 | 0 | 84 of 84 |
| [`@sentry/node`](rules/sentry-node.md) | 9 | 2 | 2 | 5 | 3 | 0 | 0 | 126 of 126 |
| [`@supabase/supabase-js`](rules/supabase-js.md) | 6 | 0 | 4 | 2 | 0 | 0 | 0 | 39 of 39 |
| [`@sveltejs/kit`](rules/sveltekit.md) | 14 | 2 | 5 | 7 | 126 | 0 | 0 | 96 of 96 |
| [`@tanstack/react-form`](rules/tanstack-react-form.md) | 17 | 1 | 10 | 6 | 776 | 0 | 0 | 169 of 169 |
| [`@tanstack/react-query`](rules/tanstack-react-query.md) | 19 | 1 | 17 | 1 | 0 | 0 | 0 | 246 of 246 |
| [`@tanstack/react-router`](rules/tanstack-react-router.md) | 21 | 0 | 20 | 1 | 0 | 0 | 0 | 108 of 108 |
| [`@tanstack/react-table`](rules/tanstack-react-table.md) | 13 | 1 | 9 | 3 | 1 | 0 | 0 | 114 of 114 |
| [`@testing-library/react`](rules/testing-library-react.md) | 15 | 2 | 13 | 0 | 18 | 0 | 0 | 194 of 194 |
| [`@testing-library/user-event`](rules/testing-library-user-event.md) | 32 | 3 | 29 | 0 | 12 | 0 | 0 | 1,884 of 1,884 |
| [`@trpc/server`](rules/trpc-server.md) | 19 | 0 | 14 | 5 | 0 | 0 | 0 | 321 of 321 |
| [`@vitejs/plugin-react`](rules/vitejs-plugin-react.md) | 7 | 2 | 5 | 0 | 3 | 0 | 0 | 39 of 39 |
| [`ai`](rules/ai.md) | 9 | 1 | 4 | 4 | 1 | 0 | 0 | 117 of 117 |
| [`astro`](rules/astro.md) | 14 | 0 | 10 | 4 | 0 | 0 | 0 | 99 of 99 |
| [`axios`](rules/axios.md) | 13 | 2 | 9 | 2 | 6 | 0 | 0 | 1,041 of 1,041 |
| [`better-auth`](rules/better-auth.md) | 7 | 0 | 3 | 4 | 0 | 0 | 0 | 70 of 70 |
| [`bullmq`](rules/bullmq.md) | 17 | 1 | 13 | 3 | 2 | 0 | 0 | 120 of 120 |
| [`cookie-parser`](rules/cookie-parser.md) | 5 | 0 | 3 | 2 | 0 | 0 | 0 | 33 of 33 |
| [`cors`](rules/cors.md) | 3 | 1 | 2 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`date-fns`](rules/date-fns.md) | 16 | 0 | 8 | 8 | 0 | 0 | 0 | 135 of 135 |
| [`drizzle-orm`](rules/drizzle-orm.md) | 24 | 1 | 22 | 1 | 53 | 7 | 16 | 1,755 of 1,755 |
| [`elysia`](rules/elysia.md) | 9 | 0 | 4 | 5 | 0 | 0 | 0 | 88 of 88 |
| [`express`](rules/express.md) | 22 | 0 | 15 | 7 | 0 | 0 | 0 | 324 of 324 |
| [`fastify`](rules/fastify.md) | 23 | 0 | 18 | 5 | 0 | 0 | 0 | 417 of 417 |
| [`graphql`](rules/graphql.md) | 28 | 6 | 8 | 14 | 71 | 0 | 0 | 526 of 526 |
| [`helmet`](rules/helmet.md) | 25 | 0 | 16 | 9 | 0 | 0 | 0 | 243 of 243 |
| [`hono`](rules/hono.md) | 19 | 0 | 13 | 6 | 0 | 0 | 0 | 129 of 129 |
| [`i18next`](rules/i18next.md) | 14 | 0 | 13 | 1 | 0 | 0 | 0 | 165 of 165 |
| [`ioredis`](rules/ioredis.md) | 21 | 0 | 15 | 6 | 0 | 0 | 0 | 198 of 198 |
| [`jose`](rules/jose.md) | 13 | 0 | 8 | 5 | 0 | 0 | 0 | 234 of 234 |
| [`jsonwebtoken`](rules/jsonwebtoken.md) | 17 | 0 | 16 | 1 | 0 | 1 | 2 | 201 of 201 |
| [`kysely`](rules/kysely.md) | 6 | 1 | 4 | 1 | 2 | 1 | 2 | 126 of 126 |
| [`mongoose`](rules/mongoose.md) | 12 | 3 | 6 | 3 | 24 | 0 | 0 | 372 of 372 |
| [`multer`](rules/multer.md) | 9 | 0 | 9 | 0 | 0 | 0 | 0 | 54 of 54 |
| [`mysql2`](rules/mysql2.md) | 7 | 1 | 6 | 0 | 4 | 2 | 0 | 318 of 318 |
| [`next`](rules/nextjs.md) | 47 | 4 | 37 | 6 | 8 | 0 | 0 | 233 of 239 |
| [`next-auth`](rules/next-auth.md) | 8 | 0 | 5 | 3 | 0 | 0 | 0 | 54 of 54 |
| [`nodemailer`](rules/nodemailer.md) | 11 | 0 | 9 | 2 | 0 | 0 | 0 | 102 of 102 |
| [`nuxt`](rules/nuxt.md) | 12 | 1 | 8 | 3 | 4 | 0 | 0 | 108 of 108 |
| [`openai`](rules/openai.md) | 13 | 0 | 9 | 4 | 0 | 0 | 0 | 969 of 969 |
| [`openapi-fetch`](rules/openapi-fetch.md) | 11 | 1 | 8 | 2 | 0 | 0 | 0 | 162 of 162 |
| [`openapi-react-query`](rules/openapi-react-query.md) | 9 | 0 | 9 | 0 | 0 | 0 | 0 | 72 of 72 |
| [`passport`](rules/passport.md) | 6 | 0 | 6 | 0 | 0 | 0 | 0 | 93 of 93 |
| [`pg`](rules/pg.md) | 23 | 5 | 14 | 4 | 19 | 0 | 3 | 195 of 195 |
| [`pg-boss`](rules/pg-boss.md) | 9 | 0 | 7 | 2 | 0 | 0 | 0 | 54 of 54 |
| [`pino`](rules/pino.md) | 11 | 0 | 9 | 2 | 0 | 0 | 0 | 96 of 96 |
| [`playwright`](rules/playwright.md) | 9 | 1 | 7 | 1 | 1 | 0 | 0 | 1,485 of 1,485 |
| [`react`](rules/react.md) | 21 | 1 | 19 | 1 | 1 | 0 | 0 | 207 of 207 |
| [`react-dom`](rules/react-dom.md) | 28 | 2 | 13 | 13 | 7 | 0 | 0 | 342 of 342 |
| [`react-hook-form`](rules/react-hook-form.md) | 12 | 0 | 12 | 0 | 0 | 0 | 0 | 99 of 99 |
| [`react-i18next`](rules/react-i18next.md) | 7 | 1 | 4 | 2 | 2 | 0 | 0 | 33 of 33 |
| [`react-router`](rules/react-router.md) | 14 | 0 | 10 | 4 | 0 | 0 | 0 | 102 of 102 |
| [`redis`](rules/redis.md) | 10 | 0 | 6 | 4 | 0 | 0 | 0 | 207 of 207 |
| [`resend`](rules/resend.md) | 10 | 0 | 5 | 5 | 0 | 0 | 1 | 66 of 66 |
| [`rxjs`](rules/rxjs.md) | 11 | 2 | 6 | 3 | 2,534 | 0 | 4 | 69 of 69 |
| [`sequelize`](rules/sequelize.md) | 11 | 2 | 7 | 2 | 12 | 0 | 3 | 90 of 90 |
| [`socket.io`](rules/socketio.md) | 10 | 0 | 8 | 2 | 0 | 0 | 0 | 171 of 171 |
| [`stripe`](rules/stripe.md) | 19 | 0 | 11 | 8 | 0 | 0 | 0 | 558 of 558 |
| [`supertest`](rules/supertest.md) | 9 | 0 | 7 | 2 | 0 | 0 | 0 | 402 of 402 |
| [`svelte`](rules/svelte.md) | 8 | 0 | 3 | 5 | 0 | 0 | 0 | 75 of 75 |
| [`tailwindcss`](rules/tailwindcss.md) | 6 | 0 | 5 | 1 | 0 | 0 | 0 | 51 of 51 |
| [`typeorm`](rules/typeorm.md) | 13 | 1 | 5 | 7 | 5 | 0 | 0 | 282 of 297 |
| [`valibot`](rules/valibot.md) | 17 | 1 | 8 | 8 | 1 | 0 | 0 | 372 of 372 |
| [`vite`](rules/vite.md) | 7 | 0 | 6 | 1 | 0 | 0 | 0 | 42 of 42 |
| [`vitest`](rules/vitest.md) | 10 | 2 | 6 | 2 | 1 | 0 | 0 | 114 of 114 |
| [`vue`](rules/vue.md) | 11 | 0 | 8 | 3 | 0 | 0 | 0 | 174 of 174 |
| [`yup`](rules/yup.md) | 5 | 0 | 3 | 2 | 0 | 0 | 0 | 246 of 246 |
| [`zod`](rules/zod.md) | 50 | 2 | 33 | 15 | 14 | 0 | 0 | 2,588 of 2,588 |
| [`zustand`](rules/zustand.md) | 6 | 0 | 5 | 1 | 0 | 0 | 0 | 66 of 66 |

[Test report](report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

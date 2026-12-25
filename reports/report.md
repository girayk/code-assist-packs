# Test report: rule packs after v2026.12.24

We ran Code Assist on 1,909 public GitHub repositories to see how the rule packs behave on real code. It reported 6 errors and 3,918 warnings. Every one of them has a verdict: 3,866 are right, 13 are wrong and 45 are unclear. An AI assistant gave these verdicts. For 3,460 of the warnings, a script tested the condition of the rule on the line, and nobody read each of those places.

These repositories were also used to correct the rules, so new projects are the harder test. In [270 repositories that we had set aside](new-projects.md), 96 of 109 findings were right and 13 were wrong.

Every one of the 1,221 rules has its own verdict, with the evidence behind it: [Evidence for each rule](rules.md).

| | |
|---|---|
| Rule packs | commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24: 100 packs, 1,221 rules |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published) |
| Test dates | 2026-12-24 and 2026-12-25 (UTC) |
| Repositories | 1,909, each at a fixed commit |
| Source files | 1,268,980 JavaScript and TypeScript files |

## Results

A check is one rule applied to one place in the code. A rule can make several checks on one line, for example one per argument, so 248,035 checks repeat the rule, outcome, file and line of another. The following table counts all checks by outcome.

| Outcome | Checks | Share | Meaning |
|---|---:|---:|---|
| Failed | 3,924 | 0.1% | Code Assist found that the code breaks the rule: 6 errors and 3,918 warnings |
| Passed | 2,591,778 | 57.3% | The code follows the rule |
| Open | 511,090 | 11.3% | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,415,762 | 31.3% | The rule does not concern this place or the installed version |
| **Total** | **4,522,554** | | |

An open check is not a pass. Leaving out the checks that do not apply, Code Assist reached a decision in 83.5% of cases.

The following table counts repositories by their most serious result.

| Result | Repositories |
|---|---:|
| At least one error | 5 |
| Warnings only | 240 |
| Checked, nothing reported | 1,572 |
| No rule applied | 92 |
| Scan failed | 0 |
| **Total** | **1,909** |

## Errors

An error means that the code fails with the installed version. In an editor session, Code Assist stops such an edit. All of them are right.

| Repository | Rule | Location | Review |
|---|---|---|---|
| [ardatan/graphql-mesh](projects/ardatan__graphql-mesh.md) | `REACT-DOM-004` | [examples/graphql-file-upload-example/frontend/src/index.tsx:7](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/examples/graphql-file-upload-example/frontend/src/index.tsx#L7) | Confirmed by reading the code |
| [ardatan/graphql-mesh](projects/ardatan__graphql-mesh.md) | `REACT-DOM-004` | [examples/openapi-react-weatherbit/src/index.tsx:7](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/examples/openapi-react-weatherbit/src/index.tsx#L7) | Confirmed by reading the code |
| [henningsieh/next-growers](projects/henningsieh__next-growers.md) | `PRISMA-011` | [prisma/seed.ts:3](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/prisma/seed.ts#L3) | Confirmed by running the code |
| [lifefloating/nestjs-project-template](projects/lifefloating__nestjs-project-template.md) | `PRISMA-011` | [prisma/seed.ts:4](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/prisma/seed.ts#L4) | Confirmed by reading the code |
| [Regarddeb/nest-prisma-api-setup](projects/Regarddeb__nest-prisma-api-setup.md) | `PRISMA-011` | [prisma/seed.ts:8](https://github.com/Regarddeb/nest-prisma-api-setup/blob/23971be70d24bd305e52ca144fa0018915d36a11/prisma/seed.ts#L8) | Confirmed by reading the code |
| [yutna/rafelo](projects/yutna__rafelo.md) | `TQ-TABLE-005` | [spec/enforcement/fixtures/eslint/react\_hooks/incompatible\_library\_bad.tsx:4](https://github.com/yutna/rafelo/blob/32eb945bb0aaa461dd688868934e454625752949/spec/enforcement/fixtures/eslint/react_hooks/incompatible_library_bad.tsx#L4) | Confirmed by reading the code. A test fixture for another lint rule |

## Warnings

A warning marks code that is risky, deprecated or without effect, or that can fail when it runs. It also covers error rules on a version that the pack has not reviewed. Warnings never stop an edit.

The following table compares the warnings of the published packs with those of the corrected packs, on the same repositories.

| Verdict | v2026.12.24 | Now |
|---|---:|---:|
| Right | 3,860 | 3,860 |
| Wrong | 1,699 | 13 |
| Unclear | 85 | 45 |
| **Total** | **5,644** | **3,918** |

No warning that was right disappeared. [steps.md](steps.md) lists every correction. An unclear warning is one where both views can be defended, for example an SQL text that contains a constant. Every warning with its verdict is in the lists of the [libraries](rules.md#libraries).

The following table lists the ten most frequent rules.

| Rule | Library | Warnings | Repositories | Right | Wrong | Unclear |
|---|---|---:|---:|---:|---:|---:|
| [`RXJS-011`](rules/rxjs.md#rxjs-011) | `rxjs` | 2,527 | 115 | 2,523 | 0 | 4 |
| [`TQ-FORM-014`](rules/tanstack-react-form.md#tq-form-014) | `@tanstack/react-form` | 776 | 27 | 776 | 0 | 0 |
| [`SVELTEKIT-010`](rules/sveltekit.md#sveltekit-010) | `@sveltejs/kit` | 125 | 6 | 125 | 0 | 0 |
| [`MIKRO-016`](rules/mikro-orm.md#mikro-016) | `@mikro-orm/core` | 109 | 2 | 109 | 0 | 0 |
| [`DRIZZLE-008`](rules/drizzle-orm.md#drizzle-008) | `drizzle-orm` | 76 | 18 | 53 | 7 | 16 |
| [`GRAPHQL-027`](rules/graphql.md#graphql-027) | `graphql` | 50 | 8 | 50 | 0 | 0 |
| [`PRISMA-011`](rules/prisma-client.md#prisma-011) | `@prisma/client` | 27 | 5 | 27 | 0 | 0 |
| [`MONGOOSE-009`](rules/mongoose.md#mongoose-009) | `mongoose` | 23 | 4 | 23 | 0 | 0 |
| [`TLR-009`](rules/testing-library-react.md#tlr-009) | `@testing-library/react` | 17 | 4 | 17 | 0 | 0 |
| [`ANTHROPIC-004`](rules/anthropic-ai-sdk.md#anthropic-004) | `@anthropic-ai/sdk` | 12 | 1 | 0 | 0 | 12 |

Some warnings can point to a security weakness. For those, project pages give the rule and the number of places, but not the file and line.

## Performance

The following table shows how long a full scan took with Code Assist 0.1.0-pre.20. We did not measure the corrected version. Each figure is the median of 5 runs, one at a time, on a cloud machine with 4 CPU cores, 15 GB of memory and Node.js 22.24.

| Repository | Source files | Median | Fastest | Slowest |
|---|---:|---:|---:|---:|
| [henningsieh/next-growers](projects/henningsieh__next-growers.md) | 125 | 1.7 s | 1.6 s | 1.8 s |
| [Weaverse/pilot](projects/Weaverse__pilot.md) | 398 | 2.1 s | 2.1 s | 2.3 s |
| [cookiebiteorders-stack/cookie-bite](projects/cookiebiteorders-stack__cookie-bite.md) | 1,467 | 11.0 s | 10.0 s | 11.2 s |
| [bluesky-social/atproto](projects/bluesky-social__atproto.md) | 2,978 | 16.3 s | 15.5 s | 19.1 s |
| [marinoscar/EnterpriseAppBase](projects/marinoscar__EnterpriseAppBase.md) | 4,990 | 30.2 s | 29.7 s | 33.0 s |
| [ever-co/teams](projects/ever-co__teams.md) | 7,911 | 50.9 s | 48.7 s | 53.5 s |

## Limits

- **Not a random sample.** We picked repositories that use the supported libraries, have a lock file and mostly contain 30 to 3,000 source files. Later we added some that use rarely seen features. The figures describe these repositories, not all projects.
- **Copies.** 37 repositories are copies or close relatives of each other, in 11 groups: more than half of the rules and files in their checks are the same. The largest group has 14 repositories, `nestjs/nest` and its copies, and holds 576 of the warnings (14.7%).
- **No longer public.** We scanned four more repositories that have since been deleted or made private. They are not part of this report.
- **Used during development.** We corrected the rules on these repositories, so 13 wrong findings is a best case. The [test on new projects](new-projects.md) is the fairer figure, but it is small.
- **Missed problems.** We put known mistakes into real projects, and each rule caught at least one of them. 11 rules missed others. How many problems the rules overlook in real code is not measured, and nobody reviewed the checks that passed.
- **Rules without a decision.** 300 of the 1,221 rules never passed or failed in real code, here or in the new projects. Only known mistakes show that they work.
- **Not fully repeatable by others.** The rules, the commits and the lists of checks are public. The Code Assist repository is not, so outside readers can check single results but cannot run the scan.
- **Incomplete scans.** In 12 repositories, a package or file was not checked, for example because a lock file could not be read. Their pages say so.
- **Source code only.** We did not install or run the projects, unless a project page says so.

## Results by library

The following table shows the 15 libraries with the most checks. A repository counts if its installed major version is covered.

| Library | Repositories | Errors | Warnings | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|---:|---:|
| `next` | 377 | 0 | 8 | 73,410 | 137,461 | 848,583 |
| `@testing-library/react` | 313 | 0 | 18 | 512,932 | 906 | 112,439 |
| `zod` | 716 | 0 | 14 | 390,030 | 3,583 | 63,997 |
| `react` | 855 | 0 | 1 | 364,619 | 5,071 | 37,337 |
| `supertest` | 342 | 0 | 0 | 345,783 | 4,677 | 11,612 |
| `vitest` | 488 | 0 | 1 | 162,440 | 602 | 175,134 |
| `@testing-library/user-event` | 193 | 0 | 12 | 228,341 | 897 | 104 |
| `pg` | 463 | 0 | 22 | 56,768 | 132,126 | 33,699 |
| `@nestjs/core` | 267 | 0 | 0 | 106,293 | 51,729 | 37,607 |
| `@tanstack/react-query` | 350 | 0 | 0 | 103,041 | 77,010 | 88 |
| `drizzle-orm` | 242 | 0 | 76 | 36,729 | 2,849 | 6,278 |
| `express` | 293 | 0 | 0 | 16,498 | 8,337 | 14,271 |
| `valibot` | 126 | 0 | 1 | 9,500 | 21,969 | 100 |
| `@tanstack/react-router` | 149 | 0 | 0 | 18,540 | 3,241 | 0 |
| `@trpc/server` | 77 | 0 | 0 | 12,561 | 4,563 | 172 |

<details>
<summary>The other 85 libraries</summary>

| Library | Repositories | Errors | Warnings | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|---:|---:|
| `rxjs` | 375 | 0 | 2,538 | 13,339 | 729 | 7 |
| `axios` | 283 | 0 | 6 | 12,043 | 983 | 3,577 |
| `react-i18next` | 57 | 0 | 2 | 6,152 | 293 | 9,881 |
| `typeorm` | 99 | 0 | 5 | 1,718 | 10,567 | 2,811 |
| `react-hook-form` | 200 | 0 | 0 | 12,813 | 985 | 0 |
| `mongoose` | 76 | 0 | 24 | 8,915 | 389 | 4,122 |
| `graphql` | 78 | 0 | 71 | 8,010 | 1,797 | 1,923 |
| `ioredis` | 173 | 0 | 0 | 961 | 3,921 | 4,865 |
| `@nestjs/typeorm` | 80 | 0 | 0 | 5,289 | 785 | 3,611 |
| `jsonwebtoken` | 190 | 0 | 3 | 4,770 | 2,374 | 2,185 |
| `@prisma/client` | 137 | 3 | 37 | 4,693 | 1,245 | 3,266 |
| `vue` | 117 | 0 | 0 | 7,757 | 1,266 | 62 |
| `@nestjs/testing` | 232 | 0 | 0 | 6,631 | 219 | 1,768 |
| `fastify` | 181 | 0 | 0 | 3,091 | 2,696 | 2,227 |
| `kysely` | 41 | 0 | 5 | 2,079 | 313 | 5,007 |
| `react-dom` | 845 | 2 | 5 | 5,517 | 795 | 273 |
| `@vitejs/plugin-react` | 314 | 0 | 3 | 2,765 | 59 | 2,892 |
| `@aws-sdk/client-s3` | 210 | 0 | 3 | 1,178 | 3,128 | 925 |
| `jose` | 185 | 0 | 0 | 3,606 | 975 | 401 |
| `date-fns` | 255 | 0 | 0 | 1,169 | 2,906 | 677 |
| `@reduxjs/toolkit` | 52 | 0 | 0 | 3,194 | 644 | 126 |
| `bullmq` | 113 | 0 | 2 | 590 | 1,790 | 1,580 |
| `@tanstack/react-form` | 106 | 0 | 776 | 2,500 | 337 | 297 |
| `zustand` | 173 | 0 | 0 | 3,063 | 36 | 590 |
| `pino` | 161 | 0 | 0 | 972 | 868 | 1,617 |
| `helmet` | 53 | 0 | 0 | 772 | 141 | 2,498 |
| `@nestjs/throttler` | 117 | 0 | 0 | 1,283 | 1,843 | 47 |
| `ai` | 64 | 0 | 1 | 1,549 | 98 | 1,329 |
| `react-router` | 78 | 0 | 0 | 1,538 | 1,017 | 355 |
| `nodemailer` | 174 | 0 | 0 | 861 | 604 | 1,327 |
| `stripe` | 66 | 0 | 0 | 418 | 637 | 1,398 |
| `openapi-fetch` | 58 | 0 | 0 | 2,047 | 86 | 179 |
| `@sveltejs/kit` | 28 | 0 | 126 | 417 | 199 | 1,563 |
| `multer` | 106 | 0 | 0 | 1,171 | 890 | 134 |
| `@nestjs/cqrs` | 36 | 0 | 0 | 700 | 765 | 640 |
| `mysql2` | 124 | 0 | 6 | 1,396 | 625 | 16 |
| `playwright` | 165 | 0 | 1 | 1,625 | 62 | 165 |
| `@tanstack/react-table` | 66 | 1 | 0 | 807 | 236 | 763 |
| `@nestjs/config` | 169 | 0 | 0 | 1,278 | 108 | 398 |
| `@supabase/supabase-js` | 105 | 0 | 0 | 608 | 1,150 | 1 |
| `@mikro-orm/core` | 46 | 0 | 109 | 818 | 652 | 104 |
| `redis` | 83 | 0 | 0 | 428 | 189 | 1,041 |
| `@apollo/server` | 17 | 0 | 1 | 816 | 108 | 648 |
| `@nestjs/mongoose` | 40 | 0 | 0 | 373 | 559 | 515 |
| `sequelize` | 47 | 0 | 15 | 674 | 503 | 171 |
| `openai` | 69 | 0 | 0 | 454 | 294 | 562 |
| `@nestjs/graphql` | 54 | 0 | 0 | 334 | 186 | 775 |
| `svelte` | 110 | 0 | 0 | 339 | 692 | 227 |
| `next-auth` | 58 | 0 | 0 | 1,044 | 123 | 55 |
| `@anthropic-ai/sdk` | 36 | 0 | 14 | 647 | 103 | 432 |
| `@nestjs/jwt` | 100 | 0 | 0 | 310 | 381 | 459 |
| `i18next` | 74 | 0 | 0 | 500 | 132 | 513 |
| `@nestjs/websockets` | 56 | 0 | 0 | 697 | 257 | 173 |
| `vite` | 564 | 0 | 0 | 618 | 258 | 201 |
| `better-auth` | 154 | 0 | 0 | 449 | 247 | 271 |
| `@nestjs/sequelize` | 10 | 0 | 0 | 746 | 205 | 3 |
| `@nestjs/bullmq` | 53 | 0 | 0 | 453 | 340 | 155 |
| `socket.io` | 145 | 0 | 0 | 247 | 584 | 4 |
| `elysia` | 59 | 0 | 0 | 14 | 34 | 760 |
| `passport` | 124 | 0 | 0 | 707 | 41 | 8 |
| `resend` | 132 | 0 | 1 | 256 | 413 | 67 |
| `astro` | 90 | 0 | 0 | 618 | 50 | 62 |
| `openapi-react-query` | 9 | 0 | 0 | 711 | 13 | 0 |
| `cors` | 188 | 0 | 0 | 232 | 130 | 329 |
| `@clerk/nextjs` | 17 | 0 | 4 | 564 | 0 | 18 |
| `yup` | 53 | 0 | 0 | 129 | 233 | 174 |
| `@nestjs/event-emitter` | 33 | 0 | 0 | 396 | 0 | 122 |
| `@nestjs/swagger` | 163 | 0 | 0 | 224 | 28 | 178 |
| `pg-boss` | 48 | 0 | 0 | 325 | 81 | 1 |
| `nuxt` | 70 | 0 | 4 | 217 | 96 | 48 |
| `hono` | 55 | 0 | 0 | 95 | 44 | 197 |
| `@nestjs/cli` | 191 | 0 | 0 | 206 | 0 | 53 |
| `@nestjs/cache-manager` | 33 | 0 | 0 | 17 | 0 | 229 |
| `@nestjs/passport` | 79 | 0 | 0 | 5 | 141 | 48 |
| `@nestjs/terminus` | 83 | 0 | 0 | 3 | 120 | 39 |
| `@sentry/node` | 30 | 0 | 3 | 76 | 13 | 55 |
| `@nestjs/axios` | 37 | 0 | 0 | 25 | 80 | 15 |
| `@nestjs/schedule` | 73 | 0 | 0 | 0 | 71 | 46 |
| `@mikro-orm/postgresql` | 34 | 0 | 0 | 98 | 3 | 1 |
| `tailwindcss` | 671 | 0 | 0 | 61 | 7 | 30 |
| `cookie-parser` | 135 | 0 | 0 | 62 | 15 | 1 |
| `@nestjs/microservices` | 41 | 0 | 0 | 3 | 27 | 30 |
| `@mikro-orm/nestjs` | 20 | 0 | 0 | 13 | 33 | 11 |
| `@nestjs/serve-static` | 26 | 0 | 0 | 4 | 18 | 7 |
| `@nestjs/platform-fastify` | 71 | 0 | 0 | 0 | 4 | 0 |

</details>

## Projects

Each project page names the exact commit and lists the findings and the open checks. A CSV file next to it lists all checks with rule, file and line. Lists over 250 KB are compressed (`.csv.gz`).

| Repository | Libraries with rules | Files | Errors | Warnings | Passed | Open |
|---|---|---:|---:|---:|---:|---:|
| [0001Moksh/nyt-project-flow](projects/0001Moksh__nyt-project-flow.md) | @tanstack/react-query, @vitejs/plugin-react, axios, react and 3 more | 68 | 0 | 0 | 453 | 7 |
| [03axdov/review-bench-07-nest-claude](projects/03axdov__review-bench-07-nest-claude.md) | @nestjs/core, @nestjs/graphql, @nestjs/mongoose, @nestjs/platform-fastify and 16 more | 2,150 | 0 | 44 | 7,086 | 95 |
| [03axdov/review-bench-07-nest-greptile](projects/03axdov__review-bench-07-nest-greptile.md) | @nestjs/core, @nestjs/graphql, @nestjs/mongoose, @nestjs/platform-fastify and 16 more | 2,150 | 0 | 44 | 7,086 | 95 |
| [03axdov/review-bench-08-nest-claude](projects/03axdov__review-bench-08-nest-claude.md) | @nestjs/core, @nestjs/graphql, @nestjs/mongoose, @nestjs/platform-fastify and 16 more | 2,151 | 0 | 44 | 7,099 | 95 |
| [03axdov/review-bench-08-nest-greptile](projects/03axdov__review-bench-08-nest-greptile.md) | @nestjs/core, @nestjs/graphql, @nestjs/mongoose, @nestjs/platform-fastify and 16 more | 2,151 | 0 | 44 | 7,099 | 95 |
| [03axdov/review-bench-09-nest-claude](projects/03axdov__review-bench-09-nest-claude.md) | @nestjs/core, @nestjs/graphql, @nestjs/mongoose, @nestjs/platform-fastify and 16 more | 2,153 | 0 | 44 | 7,189 | 95 |
| [03axdov/review-bench-09-nest-greptile](projects/03axdov__review-bench-09-nest-greptile.md) | @nestjs/core, @nestjs/graphql, @nestjs/mongoose, @nestjs/platform-fastify and 16 more | 2,153 | 0 | 44 | 7,189 | 95 |
| [03axdov/review-bench-10-nest-greptile](projects/03axdov__review-bench-10-nest-greptile.md) | @nestjs/core, @nestjs/graphql, @nestjs/mongoose, @nestjs/platform-fastify and 16 more | 1,921 | 0 | 35 | 5,791 | 70 |
| [03axdov/review-bench-11-nest-claude](projects/03axdov__review-bench-11-nest-claude.md) | @nestjs/core, @nestjs/graphql, @nestjs/mongoose, @nestjs/platform-fastify and 16 more | 2,093 | 0 | 42 | 6,436 | 75 |
| [03axdov/review-bench-11-nest-greptile](projects/03axdov__review-bench-11-nest-greptile.md) | @nestjs/core, @nestjs/graphql, @nestjs/mongoose, @nestjs/platform-fastify and 16 more | 2,093 | 0 | 42 | 6,436 | 75 |
| [03axdov/review-bench-12-nest-greptile](projects/03axdov__review-bench-12-nest-greptile.md) | @nestjs/core, @nestjs/graphql, @nestjs/mongoose, @nestjs/platform-fastify and 15 more | 1,916 | 0 | 35 | 5,729 | 70 |
| [03axdov/review-bench-13-nest-claude](projects/03axdov__review-bench-13-nest-claude.md) | @nestjs/core, @nestjs/graphql, @nestjs/mongoose, @nestjs/platform-fastify and 16 more | 2,002 | 0 | 38 | 6,215 | 75 |
| [03axdov/review-bench-13-nest-greptile](projects/03axdov__review-bench-13-nest-greptile.md) | @nestjs/core, @nestjs/graphql, @nestjs/mongoose, @nestjs/platform-fastify and 16 more | 2,002 | 0 | 38 | 6,215 | 75 |
| [0dd431c8/groundwork](projects/0dd431c8__groundwork.md) |  | 79 | 0 | 0 | 0 | 0 |
| [0ffen/frontend-template](projects/0ffen__frontend-template.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, axios and 3 more | 34 | 0 | 0 | 7 | 2 |
| [0jar/profile](projects/0jar__profile.md) | astro, playwright | 19 | 0 | 0 | 27 | 2 |
| [0SSAM/MEDORA-Health-Care-Eco-System](projects/0SSAM__MEDORA-Health-Care-Eco-System.md) | @aws-sdk/client-s3, @tanstack/react-query, @trpc/server, @vitejs/plugin-react and 13 more | 649 | 0 | 0 | 4,580 | 357 |
| [0xaje/NimiqArena](projects/0xaje__NimiqArena.md) | @aws-sdk/client-s3, @tanstack/react-query, @trpc/server, axios and 8 more | 200 | 0 | 0 | 354 | 50 |
| [0xarg/openscope](projects/0xarg__openscope.md) | @prisma/client, axios, date-fns, next and 6 more | 154 | 0 | 0 | 597 | 73 |
| [0xChris-Defi/LuckyScan](projects/0xChris-Defi__LuckyScan.md) | @aws-sdk/client-s3, @tanstack/react-query, @trpc/server, axios and 10 more | 218 | 0 | 0 | 574 | 46 |
| [0xCodez/bastion](projects/0xCodez__bastion.md) | @anthropic-ai/sdk, openai, vite | 82 | 0 | 0 | 0 | 0 |
| [0xDxTz/WhatsMulti](projects/0xDxTz__WhatsMulti.md) |  | 121 | 0 | 0 | 0 | 0 |
| [0xPabloLI/aaveapy](projects/0xPabloLI__aaveapy.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, playwright and 5 more | 612 | 0 | 0 | 3,020 | 89 |
| [0xPolygon/proof-generation-api](projects/0xPolygon__proof-generation-api.md) | cors, express, supertest, zod | 39 | 0 | 0 | 60 | 2 |
| [0xvgd/sed-com](projects/0xvgd__sed-com.md) | @aws-sdk/client-s3, cookie-parser, pg, rxjs | 1,425 | 0 | 1 | 5 | 4 |
| [1045857717/off-duty-squad](projects/1045857717__off-duty-squad.md) | playwright, react, react-dom, socket.io | 190 | 0 | 0 | 291 | 7 |
| [10up/sanity-ignite](projects/10up__sanity-ignite.md) | @testing-library/react, next, react, react-dom and 2 more | 117 | 0 | 0 | 18 | 124 |
| [123joshuawu/seatfirst](projects/123joshuawu__seatfirst.md) | @aws-sdk/client-s3, @tanstack/react-query, @trpc/server, fastify and 6 more | 610 | 0 | 0 | 1,075 | 2,789 |
| [12anupa-baral/Mern3_Project2](projects/12anupa-baral__Mern3_Project2.md) | axios, cors, jsonwebtoken, pg and 1 more | 33 | 0 | 0 | 13 | 25 |
| [13axis/openapi-react](projects/13axis__openapi-react.md) | @tanstack/react-query, @testing-library/react, openapi-fetch, openapi-react-query and 3 more | 11 | 0 | 0 | 49 | 30 |
| [1gr14/point0](projects/1gr14__point0.md) | @prisma/client, @tanstack/react-query, @testing-library/react, @vitejs/plugin-react and 11 more | 532 | 0 | 0 | 1,053 | 217 |
| [1ih29c2002-max/ruknyio](projects/1ih29c2002-max__ruknyio.md) | @aws-sdk/client-s3, @nestjs/throttler, @prisma/client, @tanstack/react-query and 13 more | 466 | 0 | 2 | 519 | 239 |
| [2321Robin/xingchen-mall-db-lab](projects/2321Robin__xingchen-mall-db-lab.md) | nuxt | 6 | 0 | 0 | 3 | 0 |
| [36thchambersoftware/knabjam](projects/36thchambersoftware__knabjam.md) | @tanstack/react-query, better-auth, drizzle-orm, hono and 8 more | 48 | 0 | 0 | 125 | 119 |
| [3fuyang/libre-testing](projects/3fuyang__libre-testing.md) | @tanstack/react-router, react, react-dom, tailwindcss | 53 | 0 | 0 | 107 | 2 |
| [3s-Soft/bloodbank](projects/3s-Soft__bloodbank.md) | drizzle-orm, mysql2, next, next-auth and 5 more | 157 | 0 | 0 | 403 | 496 |
| [403errors/repomind](projects/403errors__repomind.md) | axios, next, react, react-dom and 2 more | 326 | 0 | 0 | 322 | 490 |
| [42Luanda-42Route/API](projects/42Luanda-42Route__API.md) | axios, fastify, jsonwebtoken, socket.io | 130 | 0 | 1 | 37 | 16 |
| [4cecoder/topster](projects/4cecoder__topster.md) | drizzle-orm, elysia, next, react and 2 more | 77 | 0 | 0 | 65 | 10 |
| [4onstudios/iris-agent](projects/4onstudios__iris-agent.md) | express | 172 | 0 | 0 | 75 | 23 |
| [4reha/nestjs-pg-boss](projects/4reha__nestjs-pg-boss.md) | @nestjs/core, @nestjs/testing, pg, pg-boss and 1 more | 32 | 0 | 0 | 8 | 12 |
| [4RTHURsantos/jingg.zapi](projects/4RTHURsantos__jingg.zapi.md) | bullmq, fastify, ioredis, pg and 1 more | 31 | 0 | 0 | 65 | 10 |
| [4ssh1/fitness-chatbot](projects/4ssh1__fitness-chatbot.md) | next, next-auth, react, react-dom and 2 more | 48 | 0 | 0 | 92 | 20 |
| [54nd339/omni-tool](projects/54nd339__omni-tool.md) | jose, next, react, react-dom and 2 more | 309 | 0 | 0 | 502 | 929 |
| [5pyj29s7cm-tech/LumiCore](projects/5pyj29s7cm-tech__LumiCore.md) | @supabase/supabase-js, @testing-library/react, axios, cookie-parser and 9 more | 2,869 | 0 | 0 | 4,955 | 492 |
| [6can/hixcode](projects/6can__hixcode.md) | axios, next, next-auth, react and 2 more | 111 | 0 | 0 | 298 | 126 |
| [732124645/qiwu-vue-admin](projects/732124645__qiwu-vue-admin.md) | @aws-sdk/client-s3, @nestjs/bullmq, @nestjs/cli, @nestjs/config and 23 more | 1,534 | 0 | 0 | 11,897 | 1,211 |
| [777genius/agent-teams-ai](projects/777genius__agent-teams-ai.md) | @tanstack/react-table, drizzle-orm, fastify, playwright and 4 more | 6,943 | 0 | 0 | 9,748 | 169 |
| [7ovr/shadcn-vite-starter](projects/7ovr__shadcn-vite-starter.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @tanstack/react-table and 10 more | 86 | 0 | 1 | 364 | 29 |
| [911218sky/Local_Responses_API_Router](projects/911218sky__Local_Responses_API_Router.md) | nuxt, vue | 50 | 0 | 0 | 11 | 16 |
| [91fapiao-cn/playwright-browser-skill](projects/91fapiao-cn__playwright-browser-skill.md) | playwright | 12 | 0 | 0 | 1 | 0 |
| [923aryan/server-github-copilot-hackathon](projects/923aryan__server-github-copilot-hackathon.md) | jsonwebtoken | 13 | 0 | 0 | 31 | 26 |
| [99apps-id/termigo](projects/99apps-id__termigo.md) | @vitejs/plugin-react, react, react-dom, tailwindcss and 3 more | 1,098 | 0 | 0 | 2,297 | 5 |
| [a-digital-arts-institute/adai-v1](projects/a-digital-arts-institute__adai-v1.md) | @aws-sdk/client-s3, express, multer, playwright | 219 | 0 | 0 | 306 | 271 |
| [A77AY/better-auth-mikro-orm](projects/A77AY__better-auth-mikro-orm.md) | @mikro-orm/core, @mikro-orm/postgresql, better-auth, pg | 32 | 0 | 0 | 5 | 2 |
| [aabhushanCD/spims](projects/aabhushanCD__spims.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 20 more | 763 | 0 | 1 | 1,994 | 262 |
| [aadityabhusal/logicflow](projects/aadityabhusal__logicflow.md) | @supabase/supabase-js, ai, date-fns, tailwindcss and 1 more | 145 | 0 | 0 | 190 | 6 |
| [Aam-Digital/replication-backend](projects/Aam-Digital__replication-backend.md) | @nestjs/axios, @nestjs/cli, @nestjs/config, @nestjs/core and 10 more | 127 | 0 | 1 | 904 | 136 |
| [aaronlin0122/start-todolist-server-fn](projects/aaronlin0122__start-todolist-server-fn.md) | @tanstack/react-query, @tanstack/react-router | 12 | 0 | 0 | 16 | 7 |
| [Aashish-po/ai-study-assistant](projects/Aashish-po__ai-study-assistant.md) |  | 86 | 0 | 0 | 0 | 0 |
| [aasumitro/tj](projects/aasumitro__tj.md) | @tanstack/react-form, @tanstack/react-query, axios, date-fns and 5 more | 177 | 0 | 0 | 274 | 21 |
| [aayusht115/WiseNet-AI](projects/aayusht115__WiseNet-AI.md) | cookie-parser, express, jsonwebtoken, pg and 3 more | 25 | 0 | 0 | 284 | 136 |
| [Abdallahhany/vartur-catalog-api](projects/Abdallahhany__vartur-catalog-api.md) | fastify, mysql2 | 23 | 0 | 0 | 2 | 3 |
| [AbdAlrahmanAlsaadi/apartment-booking-nestjs](projects/AbdAlrahmanAlsaadi__apartment-booking-nestjs.md) | @prisma/client, helmet, multer, pg and 2 more | 74 | 0 | 0 | 211 | 0 |
| [abdalrhmananter-hub/nestjs-ecommerce-backend](projects/abdalrhmananter-hub__nestjs-ecommerce-backend.md) | @nestjs/throttler, helmet, nodemailer, pg and 3 more | 49 | 0 | 0 | 132 | 10 |
| [Abdelghani-Adel/charities-backend-core](projects/Abdelghani-Adel__charities-backend-core.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/swagger and 10 more | 118 | 0 | 0 | 496 | 288 |
| [AbdelrahmanTaymour/StayHub.UI](projects/AbdelrahmanTaymour__StayHub.UI.md) | @tanstack/react-query, @tanstack/react-table, date-fns, next and 6 more | 391 | 0 | 0 | 467 | 334 |
| [AbdelrhmanElswah/service-request-backend](projects/AbdelrhmanElswah__service-request-backend.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/cqrs and 8 more | 64 | 0 | 0 | 259 | 80 |
| [Abdulberk/circuit-forge](projects/Abdulberk__circuit-forge.md) |  | 544 | 0 | 0 | 0 | 0 |
| [abhinavsinha107/job-web](projects/abhinavsinha107__job-web.md) |  | 290 | 0 | 0 | 0 | 0 |
| [abhirajkochale/ECHO-HEIST](projects/abhirajkochale__ECHO-HEIST.md) | react, react-dom, socket.io | 8 | 0 | 0 | 18 | 1 |
| [aboqer/fvme](projects/aboqer__fvme.md) | cors, date-fns, jsonwebtoken, multer and 4 more | 30 | 0 | 0 | 108 | 31 |
| [abqarimind/RD-PORTAGE](projects/abqarimind__RD-PORTAGE.md) | resend | 128 | 0 | 0 | 0 | 3 |
| [Academy-Diary/AcademyDiary_NEW](projects/Academy-Diary__AcademyDiary_NEW.md) | @nestjs/cli, @nestjs/core, @nestjs/testing, @nestjs/throttler and 15 more | 369 | 0 | 0 | 1,460 | 65 |
| [accessibilitysupported/a11ysupport.io](projects/accessibilitysupported__a11ysupport.io.md) | @tanstack/react-query, @vitejs/plugin-react, axios, react and 3 more | 108 | 0 | 0 | 311 | 0 |
| [Ace627/nestjs-admin-template](projects/Ace627__nestjs-admin-template.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/config, @nestjs/core and 17 more | 282 | 0 | 3 | 550 | 266 |
| [acets-team/ace](projects/acets-team__ace.md) | valibot, zod | 162 | 0 | 0 | 16 | 32 |
| [Acodehacked/er-project-hub](projects/Acodehacked__er-project-hub.md) | @aws-sdk/client-s3, drizzle-orm, mysql2, next and 5 more | 208 | 0 | 0 | 876 | 116 |
| [activenode/supabase-nextjs-image-api](projects/activenode__supabase-nextjs-image-api.md) | @supabase/supabase-js | 1 | 0 | 0 | 0 | 0 |
| [Ada40/super-ai-rfh](projects/Ada40__super-ai-rfh.md) | @aws-sdk/client-s3, @tanstack/react-query, @trpc/server, axios and 8 more | 103 | 0 | 0 | 92 | 18 |
| [Adamant-im/currencyinfo](projects/Adamant-im__currencyinfo.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/mongoose and 6 more | 72 | 0 | 1 | 157 | 54 |
| [adamstirtan/halton-spatial](projects/adamstirtan__halton-spatial.md) | vite, vue | 7 | 0 | 0 | 3 | 3 |
| [adelekecode/Nova](projects/adelekecode__Nova.md) | @vitejs/plugin-react, react, react-dom, redis and 2 more | 132 | 0 | 0 | 263 | 1 |
| [adham4/Smart_POS_v1.0](projects/adham4__Smart_POS_v1.0.md) | axios | 80 | 0 | 0 | 0 | 0 |
| [adityaibrar/api-wilayah-indonesia](projects/adityaibrar__api-wilayah-indonesia.md) | elysia, svelte, tailwindcss, vite | 9 | 0 | 0 | 0 | 1 |
| [Adjalma/instagram-automation-titan](projects/Adjalma__instagram-automation-titan.md) | @aws-sdk/client-s3, @tanstack/react-query, @trpc/server, axios and 8 more | 147 | 0 | 0 | 384 | 22 |
| [adminsyspro/proxcenter-ui](projects/adminsyspro__proxcenter-ui.md) |  | 6,739 | 0 | 0 | 0 | 0 |
| [adonisjs/lucid](projects/adonisjs__lucid.md) | mysql2, pg | 217 | 0 | 0 | 2 | 0 |
| [adonisjs/redis](projects/adonisjs__redis.md) | ioredis | 31 | 0 | 0 | 1 | 12 |
| [Advanced-Computer-Lab-2025/Multaqa](projects/Advanced-Computer-Lab-2025__Multaqa.md) |  | 1,494 | 0 | 0 | 0 | 0 |
| [aemal/nylas-poc](projects/aemal__nylas-poc.md) | axios, fastify | 6 | 0 | 0 | 15 | 11 |
| [aerixity-labs/vaulby](projects/aerixity-labs__vaulby.md) | date-fns | 30 | 0 | 0 | 3 | 3 |
| [Affolder-Creative/little-hint](projects/Affolder-Creative__little-hint.md) | @tanstack/react-query, @vitejs/plugin-react, better-auth, drizzle-orm and 10 more | 529 | 0 | 0 | 2,302 | 449 |
| [AFK-surf/Comma](projects/AFK-surf__Comma.md) | @tanstack/react-router, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 5 more | 3,766 | 0 | 0 | 14,283 | 277 |
| [africana1/ark-talk-hub](projects/africana1__ark-talk-hub.md) | cors, date-fns, jsonwebtoken, passport and 1 more | 77 | 0 | 0 | 16 | 4 |
| [AfroAg02/zas-sso-client](projects/AfroAg02__zas-sso-client.md) | @tanstack/react-query, jose, next, react and 1 more | 61 | 0 | 0 | 81 | 12 |
| [agama-project/agama](projects/agama-project__agama.md) | @tanstack/react-form, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 1 more | 764 | 0 | 0 | 1,104 | 253 |
| [AgentBull/open-ankole](projects/AgentBull__open-ankole.md) | @tanstack/react-query, @vitejs/plugin-react, astro, i18next and 10 more | 1,602 | 0 | 0 | 1,745 | 1,069 |
| [AgenticPilot/boilerplate-next](projects/AgenticPilot__boilerplate-next.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 8 more | 308 | 0 | 0 | 472 | 36 |
| [Agriculture-Intelligence/graphql-codegen-typescript-rtk-query-hook-name-bug](projects/Agriculture-Intelligence__graphql-codegen-typescript-rtk-query-hook-name-bug.md) | @reduxjs/toolkit | 3 | 0 | 0 | 1 | 1 |
| [AgricultureOperations/dashboard](projects/AgricultureOperations__dashboard.md) | @reduxjs/toolkit, axios, yup | 252 | 0 | 0 | 119 | 9 |
| [agumbe-ai/llm-gateway-community](projects/agumbe-ai__llm-gateway-community.md) | fastify, jsonwebtoken | 55 | 0 | 0 | 6 | 2 |
| [AHMED9937/headcv](projects/AHMED9937__headcv.md) | @aws-sdk/client-s3, @tanstack/react-form, @tanstack/react-query, @tanstack/react-router and 12 more | 902 | 0 | 0 | 1,426 | 256 |
| [AhmedAdel1998/HAC_PHARMA_Frontend](projects/AhmedAdel1998__HAC_PHARMA_Frontend.md) | express, rxjs | 76 | 0 | 4 | 6 | 0 |
| [AhmedAljohi/hr-analytics-frontend](projects/AhmedAljohi__hr-analytics-frontend.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 7 more | 98 | 0 | 0 | 203 | 7 |
| [AhmedElshenawy0/wonder2](projects/AhmedElshenawy0__wonder2.md) | @reduxjs/toolkit, axios, jsonwebtoken, next and 4 more | 108 | 0 | 0 | 290 | 92 |
| [ahmedkhaleel2004/gitdiagram](projects/ahmedkhaleel2004__gitdiagram.md) | @anthropic-ai/sdk, @aws-sdk/client-s3, @testing-library/react, next and 8 more | 1,684 | 0 | 0 | 5,574 | 448 |
| [ahmedsaturki/ORBIT-MARKETING-OS](projects/ahmedsaturki__ORBIT-MARKETING-OS.md) | @vitejs/plugin-react, express, next, react and 3 more | 255 | 0 | 0 | 123 | 25 |
| [AHOURMAROLAND/rres](projects/AHOURMAROLAND__rres.md) | @vitejs/plugin-react, cors, jsonwebtoken, pg and 4 more | 38 | 0 | 0 | 68 | 4 |
| [ahpxex/open-dashboard](projects/ahpxex__open-dashboard.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 9 more | 545 | 0 | 0 | 1,169 | 174 |
| [AHTTOH/ai-measurement](projects/AHTTOH__ai-measurement.md) | @vitejs/plugin-react, drizzle-orm, react, react-dom and 4 more | 202 | 0 | 0 | 248 | 4 |
| [aidanhibbard/nuxt-processor](projects/aidanhibbard__nuxt-processor.md) | bullmq, nuxt, vitest | 55 | 0 | 0 | 48 | 2 |
| [Aimagine-life/Betsy](projects/Aimagine-life__Betsy.md) | @aws-sdk/client-s3, drizzle-orm, pg, pg-boss and 5 more | 437 | 0 | 0 | 63 | 220 |
| [AInohogosya/Clio-Skills-Bot](projects/AInohogosya__Clio-Skills-Bot.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, @trpc/server and 10 more | 112 | 0 | 0 | 266 | 27 |
| [aitit-inc/leadace](projects/aitit-inc__leadace.md) | @supabase/supabase-js, drizzle-orm, jose, openai and 4 more | 459 | 0 | 0 | 1,191 | 15 |
| [Aivane08/BauExpress-BE](projects/Aivane08__BauExpress-BE.md) | @aws-sdk/client-s3, cors, express, helmet and 3 more | 25 | 0 | 0 | 70 | 14 |
| [Ajay01103/encore-betterauth-nextjs-starter](projects/Ajay01103__encore-betterauth-nextjs-starter.md) | @reduxjs/toolkit, @tanstack/react-form, @tanstack/react-query, better-auth and 7 more | 42 | 0 | 0 | 68 | 7 |
| [Ajeetsoni2002/livebusite](projects/Ajeetsoni2002__livebusite.md) | @aws-sdk/client-s3, @tanstack/react-query, @vitejs/plugin-react, axios and 14 more | 176 | 0 | 0 | 1,378 | 75 |
| [ak4zh/playpix](projects/ak4zh__playpix.md) | yup | 4 | 0 | 0 | 0 | 4 |
| [Akhilpanvi/Marq](projects/Akhilpanvi__Marq.md) | mongoose, next, nodemailer, react and 2 more | 168 | 0 | 0 | 475 | 128 |
| [akiomik/zod-nostr](projects/akiomik__zod-nostr.md) | vite, vitest, zod | 53 | 0 | 0 | 43 | 25 |
| [AkosKappel/BudgetMaster](projects/AkosKappel__BudgetMaster.md) | @anthropic-ai/sdk, @tanstack/react-form, @tanstack/react-query, @tanstack/react-router and 9 more | 236 | 0 | 0 | 950 | 368 |
| [akukettunen/valkku-backend](projects/akukettunen__valkku-backend.md) | cookie-parser, cors, jose, mysql2 and 3 more | 106 | 0 | 0 | 618 | 13 |
| [AladdinBiyabangerd/aI-Interviewer](projects/AladdinBiyabangerd__aI-Interviewer.md) | jose, next, openai, react and 2 more | 70 | 0 | 0 | 135 | 62 |
| [alan-turing-institute/AssurancePlatform](projects/alan-turing-institute__AssurancePlatform.md) | @prisma/client, @testing-library/react, @testing-library/user-event, date-fns and 9 more | 1,976 | 0 | 0 | 11,416 | 1,573 |
| [alan345/AI-Fullstack-SaaS-Boilerplate](projects/alan345__AI-Fullstack-SaaS-Boilerplate.md) | @tanstack/react-query, @trpc/server, axios, better-auth and 9 more | 76 | 0 | 0 | 92 | 79 |
| [alansahai/promptwars-legalai](projects/alansahai__promptwars-legalai.md) | @testing-library/react, cors, express, multer and 4 more | 44 | 0 | 0 | 133 | 8 |
| [Alayra-Systems-Pvt-Limited/Alayra-Nexus](projects/Alayra-Systems-Pvt-Limited__Alayra-Nexus.md) | @prisma/client, @testing-library/user-event, fastify, ioredis and 4 more | 689 | 0 | 0 | 1,164 | 80 |
| [albertshiney/higgsfieldclone](projects/albertshiney__higgsfieldclone.md) | @aws-sdk/client-s3, next, react, react-dom and 5 more | 241 | 0 | 0 | 473 | 70 |
| [albetrios/magnozy-be](projects/albetrios__magnozy-be.md) | @aws-sdk/client-s3, @sentry/node, bullmq, drizzle-orm and 10 more | 3,557 | 0 | 15 | 6,386 | 650 |
| [albinkarvling/outlet-test](projects/albinkarvling__outlet-test.md) | @tanstack/react-query, cookie-parser, cors, jsonwebtoken | 406 | 0 | 0 | 161 | 3 |
| [Albretsen/MCPEmails](projects/Albretsen__MCPEmails.md) | @supabase/supabase-js, @tanstack/react-query, @vitejs/plugin-react, next and 8 more | 3,120 | 0 | 0 | 1,486 | 2,961 |
| [AlecDusheck/carrier-explode](projects/AlecDusheck__carrier-explode.md) | @sveltejs/kit, hono, svelte, valibot and 3 more | 545 | 0 | 0 | 504 | 784 |
| [AleksandrHovhannisyan/fluid-type-scale-calculator](projects/AleksandrHovhannisyan__fluid-type-scale-calculator.md) |  | 16 | 0 | 0 | 0 | 0 |
| [aleksilassila/reiverr](projects/aleksilassila__reiverr.md) | @mikro-orm/core, @mikro-orm/nestjs, @nestjs/cache-manager, @nestjs/cli and 11 more | 256 | 0 | 0 | 651 | 242 |
| [Alergeek-Ventures/manfrod](projects/Alergeek-Ventures__manfrod.md) | @tanstack/react-table, ai, better-auth, drizzle-orm and 7 more | 663 | 0 | 0 | 1,499 | 391 |
| [AlessioBrillo/dominus](projects/AlessioBrillo__dominus.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 15 more | 1,134 | 0 | 1 | 5,617 | 364 |
| [AlexanderOI/oi-nestjs-template](projects/AlexanderOI__oi-nestjs-template.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/config, @nestjs/core and 10 more | 185 | 0 | 0 | 725 | 137 |
| [alexandrepedrosaai/AI-Writer-CherryGarden-Ressonance-Copilot-Meta-AI](projects/alexandrepedrosaai__AI-Writer-CherryGarden-Ressonance-Copilot-Meta-AI.md) |  | 120 | 0 | 0 | 0 | 0 |
| [alexandrocuma/backend-keep-challenge](projects/alexandrocuma__backend-keep-challenge.md) | pg | 25 | 0 | 0 | 5 | 4 |
| [AlexBatya/future-wife-server](projects/AlexBatya__future-wife-server.md) | axios, cors, jsonwebtoken, mysql2 and 2 more | 15 | 0 | 0 | 18 | 3 |
| [alexfisenkov/syntx-mcp](projects/alexfisenkov__syntx-mcp.md) | express, zod | 1,934 | 0 | 0 | 9,531 | 19 |
| [alexisb31/APITP](projects/alexisb31__APITP.md) | yup | 2 | 0 | 0 | 0 | 0 |
| [Alexrand1/charlie-api](projects/Alexrand1__charlie-api.md) | cors, jsonwebtoken | 32 | 0 | 0 | 15 | 4 |
| [AlexRtmSystems/tanstack-boilerplate](projects/AlexRtmSystems__tanstack-boilerplate.md) | @tanstack/react-query, @tanstack/react-router, better-auth, date-fns and 3 more | 92 | 0 | 0 | 42 | 29 |
| [alextheman231/components](projects/alextheman231__components.md) | @tanstack/react-form, date-fns, playwright, react and 3 more | 117 | 0 | 0 | 37 | 3 |
| [alexwox/genesis-template](projects/alexwox__genesis-template.md) | @aws-sdk/client-s3, @tanstack/react-query, @trpc/server, better-auth and 7 more | 135 | 0 | 0 | 343 | 58 |
| [ali-master/nestjs-hatchet](projects/ali-master__nestjs-hatchet.md) | @nestjs/cli, @nestjs/core, @nestjs/graphql, @nestjs/microservices and 11 more | 155 | 0 | 0 | 71 | 27 |
| [Alice39s/agent-stash](projects/Alice39s__agent-stash.md) | next, react, react-dom, tailwindcss and 2 more | 373 | 0 | 0 | 294 | 494 |
| [alirezanasseh/typescript-express-mongodb-multilingual-boilerplate](projects/alirezanasseh__typescript-express-mongodb-multilingual-boilerplate.md) | cookie-parser, cors | 49 | 0 | 0 | 2 | 0 |
| [AliSabet81/Project-Management-Client](projects/AliSabet81__Project-Management-Client.md) | @reduxjs/toolkit, axios, date-fns | 37 | 0 | 0 | 8 | 7 |
| [almeidazs/better-flows](projects/almeidazs__better-flows.md) | bullmq | 28 | 0 | 0 | 1 | 12 |
| [alperenweb3/findword](projects/alperenweb3__findword.md) | jose, next, react, react-dom and 1 more | 23 | 0 | 0 | 41 | 8 |
| [AlpinaBioTech-GmbH/alpina](projects/AlpinaBioTech-GmbH__alpina.md) | @supabase/supabase-js, next, pg, react and 5 more | 242 | 0 | 0 | 433 | 120 |
| [altano/alan.norbauer.com](projects/altano__alan.norbauer.com.md) | astro, react, react-dom | 92 | 0 | 0 | 15 | 2 |
| [Altinn/app-frontend-react](projects/Altinn__app-frontend-react.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, axios and 5 more | 1,193 | 0 | 0 | 2,716 | 282 |
| [Alvarez-P/tickets-handler](projects/Alvarez-P__tickets-handler.md) | @nestjs/core, @nestjs/cqrs, @nestjs/graphql, @nestjs/passport and 15 more | 214 | 0 | 0 | 503 | 71 |
| [AlvaroDavi5/Node_BackEnd_Boilerplate-TypeScript](projects/AlvaroDavi5__Node_BackEnd_Boilerplate-TypeScript.md) | @aws-sdk/client-s3, @nestjs/cli, @nestjs/config, @nestjs/core and 18 more | 224 | 0 | 0 | 435 | 193 |
| [Alvira-Parveen/Portfolio_1](projects/Alvira-Parveen__Portfolio_1.md) | @aws-sdk/client-s3, @tanstack/react-query, @trpc/server, axios and 8 more | 51 | 0 | 0 | 68 | 13 |
| [amaciasestevez/IOU-app](projects/amaciasestevez__IOU-app.md) | cors, express, jsonwebtoken, pg and 1 more | 7 | 0 | 0 | 71 | 24 |
| [amal795-max/print_it](projects/amal795-max__print_it.md) | @aws-sdk/client-s3, @nestjs/cli, @nestjs/config, @nestjs/core and 14 more | 265 | 0 | 0 | 963 | 267 |
| [amankumar0724/SkillView-Next-Project](projects/amankumar0724__SkillView-Next-Project.md) | date-fns, next, next-auth, react and 2 more | 79 | 0 | 0 | 155 | 25 |
| [amannn/graphql-filter-fragment](projects/amannn__graphql-filter-fragment.md) | graphql | 5 | 0 | 0 | 13 | 0 |
| [amanvermaweb/safe-tap](projects/amanvermaweb__safe-tap.md) | mongoose, next, react, react-dom and 3 more | 101 | 0 | 0 | 175 | 37 |
| [amatiasq/yup-zod-comparison](projects/amatiasq__yup-zod-comparison.md) | yup | 1 | 0 | 0 | 0 | 1 |
| [amiantos/lurker](projects/amiantos__lurker.md) | cookie-parser, cors, express, multer and 4 more | 1,311 | 0 | 0 | 2,199 | 445 |
| [aminya/mikro-typebox](projects/aminya__mikro-typebox.md) | @mikro-orm/core, zod | 29 | 0 | 71 | 0 | 0 |
| [amir-ghz/ScholarOS](projects/amir-ghz__ScholarOS.md) | astro, tailwindcss, vue | 440 | 0 | 0 | 28 | 1 |
| [amirAghayari/E-Commerce-Order-Fulfillment-Engine](projects/amirAghayari__E-Commerce-Order-Fulfillment-Engine.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/config, @nestjs/core and 11 more | 111 | 0 | 0 | 379 | 155 |
| [Ammaar-Alam/project-01-spatial-reasoning](projects/Ammaar-Alam__project-01-spatial-reasoning.md) | openai, zod | 24 | 0 | 0 | 27 | 2 |
| [amorimluiz/pareto-workflow-engine](projects/amorimluiz__pareto-workflow-engine.md) | pg, pg-boss | 16 | 0 | 0 | 27 | 6 |
| [amplication/amplication](projects/amplication__amplication.md) | axios, jsonwebtoken, rxjs | 3,335 | 0 | 2 | 21 | 0 |
| [amplifthq/openmeld](projects/amplifthq__openmeld.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, better-auth and 8 more | 8,252 | 0 | 0 | 18,938 | 4,320 |
| [Amund211/prism](projects/Amund211__prism.md) | @tanstack/react-query, @tanstack/react-router, @vitejs/plugin-react, playwright and 5 more | 157 | 0 | 0 | 211 | 87 |
| [amzn/amazon-lpg-api-sdk-js](projects/amzn__amazon-lpg-api-sdk-js.md) | jose, vitest | 93 | 0 | 0 | 48 | 9 |
| [An071003/Nova-Studio](projects/An071003__Nova-Studio.md) | @aws-sdk/client-s3, @nestjs/throttler, @tanstack/react-query, bullmq and 12 more | 229 | 0 | 0 | 1,511 | 284 |
| [Anastasiia-Iarokhovich/Backend-express](projects/Anastasiia-Iarokhovich__Backend-express.md) | cors, pg | 22 | 0 | 0 | 4 | 4 |
| [AndersonPalafoz/andersonpalafoz.github.io](projects/AndersonPalafoz__andersonpalafoz.github.io.md) | @supabase/supabase-js, @tanstack/react-query, @testing-library/react, @trpc/server and 9 more | 884 | 0 | 0 | 3,470 | 769 |
| [andibalo/meowhasiswa](projects/andibalo__meowhasiswa.md) | @reduxjs/toolkit, axios, react-hook-form, yup | 104 | 0 | 0 | 148 | 14 |
| [andrechristikan/ack-nestjs-boilerplate](projects/andrechristikan__ack-nestjs-boilerplate.md) | @aws-sdk/client-s3, @nestjs/bullmq, @nestjs/cache-manager, @nestjs/cli and 17 more | 1,130 | 0 | 6 | 3,506 | 572 |
| [andrei0x309/supabase-backup-action](projects/andrei0x309__supabase-backup-action.md) | @supabase/supabase-js | 10 | 0 | 0 | 1 | 2 |
| [andrewangelle/tsr-ws](projects/andrewangelle__tsr-ws.md) |  | 13 | 0 | 0 | 0 | 0 |
| [AndrewBrick56/Loreforge-Ai](projects/AndrewBrick56__Loreforge-Ai.md) | @supabase/supabase-js, next, openai, react and 2 more | 146 | 0 | 0 | 209 | 81 |
| [AndrewUsher/tanstack-start-template](projects/AndrewUsher__tanstack-start-template.md) | @tanstack/react-router | 7 | 0 | 0 | 3 | 1 |
| [Andrewy-gh/fittrack](projects/Andrewy-gh__fittrack.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 10 more | 405 | 0 | 2 | 3,088 | 436 |
| [andrey342/tramo](projects/andrey342__tramo.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/core, @nestjs/cqrs and 17 more | 732 | 0 | 0 | 4,132 | 1,037 |
| [Andy-K-Sparklight/Alicorn](projects/Andy-K-Sparklight__Alicorn.md) | @reduxjs/toolkit, @vitejs/plugin-react, react, react-dom and 2 more | 237 | 0 | 0 | 87 | 4 |
| [anelkabag/bag-ui](projects/anelkabag__bag-ui.md) | @supabase/supabase-js, next, react, react-dom and 3 more | 197 | 0 | 0 | 356 | 309 |
| [AngelParadaP/ChangeBook](projects/AngelParadaP__ChangeBook.md) | date-fns, drizzle-orm, next, next-auth and 6 more | 212 | 0 | 0 | 1,194 | 73 |
| [angler-ai/the-runbook-app](projects/angler-ai__the-runbook-app.md) | @anthropic-ai/sdk, @aws-sdk/client-s3, @tanstack/react-query, @tanstack/react-router and 16 more | 1,002 | 0 | 0 | 6,501 | 370 |
| [Anh1264/afterlight](projects/Anh1264__afterlight.md) | @vitejs/plugin-react, express, react, react-dom and 3 more | 95 | 0 | 0 | 69 | 20 |
| [Anirudh3434/nexusHR](projects/Anirudh3434__nexusHR.md) | axios, date-fns, jose, jsonwebtoken and 7 more | 518 | 0 | 8 | 2,159 | 685 |
| [Anixapp-Community/anixapp](projects/Anixapp-Community__anixapp.md) | playwright, svelte, vite | 460 | 0 | 0 | 0 | 7 |
| [ankimcp/anki-mcp-server](projects/ankimcp__anki-mcp-server.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/microservices and 5 more | 235 | 0 | 0 | 220 | 717 |
| [AnnenkovLabs/flecten](projects/AnnenkovLabs__flecten.md) | @vitejs/plugin-react, react, react-dom, svelte and 2 more | 2,782 | 0 | 0 | 6,640 | 46 |
| [anomalyco/sst](projects/anomalyco__sst.md) |  | 943 | 0 | 0 | 0 | 0 |
| [anomalyco/textjs](projects/anomalyco__textjs.md) | react, react-dom, zod | 971 | 0 | 0 | 733 | 58 |
| [anonrig/router](projects/anonrig__router.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, @vitejs/plugin-react and 4 more | 423 | 0 | 0 | 2,569 | 16 |
| [Anpes99/Reddit-Clone-Backend](projects/Anpes99__Reddit-Clone-Backend.md) | @aws-sdk/client-s3, axios, bullmq, cookie-parser and 10 more | 108 | 0 | 0 | 155 | 180 |
| [Ans1110/cheng-blog](projects/Ans1110__cheng-blog.md) | @tanstack/react-query, date-fns, drizzle-orm, mysql2 and 7 more | 205 | 0 | 0 | 1,051 | 75 |
| [ansthsys/elysia-boilerplate](projects/ansthsys__elysia-boilerplate.md) | better-auth, drizzle-orm, elysia, nodemailer and 2 more | 161 | 0 | 0 | 157 | 31 |
| [AntelopeJS/redis](projects/AntelopeJS__redis.md) | ioredis | 9 | 0 | 0 | 0 | 12 |
| [AnthonyBoschat/Kairos](projects/AnthonyBoschat__Kairos.md) | @reduxjs/toolkit, @tanstack/react-query, axios, jsonwebtoken and 5 more | 173 | 0 | 0 | 320 | 19 |
| [antoinersx/clawhost](projects/antoinersx__clawhost.md) | @aws-sdk/client-s3, @tanstack/react-query, react, resend and 1 more | 1,040 | 0 | 0 | 468 | 44 |
| [AntonyLeons/casper](projects/AntonyLeons__casper.md) | astro | 8 | 0 | 0 | 14 | 3 |
| [AntowQa/ai-for-developers-project-386](projects/AntowQa__ai-for-developers-project-386.md) | @vitejs/plugin-react, openapi-fetch, playwright, react and 3 more | 25 | 0 | 0 | 45 | 0 |
| [anuragbagri/fastify](projects/anuragbagri__fastify.md) | @prisma/client, fastify, pg | 8 | 0 | 0 | 8 | 0 |
| [AnzeKop/playwright-issue-33872](projects/AnzeKop__playwright-issue-33872.md) | fastify | 3 | 0 | 0 | 1 | 3 |
| [AoiTechDev/tailwind-from-css](projects/AoiTechDev__tailwind-from-css.md) | tailwindcss, vitest | 111 | 0 | 0 | 34 | 4 |
| [aolus-software/clean-elysia](projects/aolus-software__clean-elysia.md) | bullmq, drizzle-orm, elysia, ioredis and 3 more | 173 | 0 | 0 | 96 | 5 |
| [aolus-software/clean-nest-drizzle-pg](projects/aolus-software__clean-nest-drizzle-pg.md) | @nestjs/bullmq, @nestjs/cache-manager, @nestjs/cli, @nestjs/config and 19 more | 117 | 0 | 0 | 232 | 97 |
| [aolus-software/clean-nest-prisma-pg](projects/aolus-software__clean-nest-prisma-pg.md) | @nestjs/bullmq, @nestjs/cache-manager, @nestjs/cli, @nestjs/core and 18 more | 114 | 0 | 0 | 192 | 102 |
| [aon082910/AoNarr](projects/aon082910__AoNarr.md) | @aws-sdk/client-s3, cors, multer, pg and 2 more | 832 | 0 | 0 | 5,085 | 32 |
| [aortem/dartstream](projects/aortem__dartstream.md) | axios, nuxt, react, react-dom and 1 more | 84 | 0 | 0 | 21 | 14 |
| [ap-justin/irs-npos](projects/ap-justin__irs-npos.md) | axios, valibot | 13 | 0 | 0 | 6 | 23 |
| [apache/casbin-node-casbin-prisma-adapter](projects/apache__casbin-node-casbin-prisma-adapter.md) | @prisma/client, pg | 3 | 0 | 0 | 7 | 0 |
| [apaguilar25/catalogo-muestras-planetarias](projects/apaguilar25__catalogo-muestras-planetarias.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/graphql and 5 more | 22 | 0 | 0 | 26 | 20 |
| [apearson/southern-company-api](projects/apearson__southern-company-api.md) |  | 8 | 0 | 0 | 0 | 0 |
| [apelogic-ai/mcp-gw](projects/apelogic-ai__mcp-gw.md) | jose, pg | 210 | 0 | 0 | 211 | 23 |
| [apexlj1130/saas-template](projects/apexlj1130__saas-template.md) | @tanstack/react-query, better-auth, date-fns, next and 7 more | 543 | 0 | 0 | 749 | 480 |
| [apinizer/testnizer](projects/apinizer__testnizer.md) | @testing-library/react, axios, jose, playwright and 5 more | 2,392 | 0 | 0 | 6,121 | 55 |
| [apitally/apitally-js](projects/apitally__apitally-js.md) | @nestjs/core, @nestjs/platform-fastify, @sentry/node, elysia and 7 more | 115 | 0 | 0 | 316 | 38 |
| [Apollo-Deploy/tesseract](projects/Apollo-Deploy__tesseract.md) |  | 59 | 0 | 0 | 0 | 0 |
| [apollo-server-integrations/apollo-server-integration-express4](projects/apollo-server-integrations__apollo-server-integration-express4.md) | @apollo/server, cors, graphql, supertest | 7 | 0 | 0 | 170 | 18 |
| [apollo-server-integrations/apollo-server-integration-express5](projects/apollo-server-integrations__apollo-server-integration-express5.md) | @apollo/server, cors, express, graphql and 2 more | 6 | 0 | 0 | 177 | 21 |
| [apollographql/docs-examples](projects/apollographql__docs-examples.md) | @apollo/server, @testing-library/user-event, cors, express and 3 more | 114 | 0 | 1 | 126 | 10 |
| [ApollonDeParnasse/org-everywhere](projects/ApollonDeParnasse__org-everywhere.md) | @reduxjs/toolkit, @testing-library/user-event, date-fns | 148 | 0 | 0 | 20 | 27 |
| [app381/al-jwharah](projects/app381__al-jwharah.md) | cors, jsonwebtoken, react, react-dom and 4 more | 36 | 0 | 0 | 78 | 35 |
| [AppMorada/MoradaApp.registryApi](projects/AppMorada__MoradaApp.registryApi.md) | axios, cookie-parser, pg, rxjs | 475 | 0 | 1 | 1 | 0 |
| [Apu-Emdad/npm-sentinel-api](projects/Apu-Emdad__npm-sentinel-api.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/config, @nestjs/core and 12 more | 97 | 0 | 0 | 453 | 70 |
| [Arash3f/nestJs-core-graphql](projects/Arash3f__nestJs-core-graphql.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/graphql and 9 more | 87 | 0 | 0 | 181 | 37 |
| [ArashM0zd/auth-api](projects/ArashM0zd__auth-api.md) | fastify, pino, react, react-dom and 1 more | 50 | 0 | 0 | 31 | 0 |
| [arch-33/inkognito](projects/arch-33__inkognito.md) | @vitejs/plugin-react, date-fns, react, react-dom and 3 more | 42 | 0 | 0 | 65 | 2 |
| [ArcherGu/vite-react-nestjs-electron](projects/ArcherGu__vite-react-nestjs-electron.md) | @nestjs/core, @nestjs/microservices, @vitejs/plugin-react, react and 3 more | 11 | 0 | 0 | 8 | 0 |
| [Archway-AI/archway-commerce](projects/Archway-AI__archway-commerce.md) | ai, drizzle-orm, graphql, next and 8 more | 2,723 | 0 | 4 | 2,086 | 1,938 |
| [ardatan/graphql-mesh](projects/ardatan__graphql-mesh.md) | @testing-library/react, @testing-library/user-event, @vitejs/plugin-react, express and 12 more | 2,078 | 2 | 52 | 5,841 | 1,241 |
| [argyleink/gradient-style](projects/argyleink__gradient-style.md) |  | 56 | 0 | 0 | 0 | 0 |
| [arhamkhnz/next-shadcn-admin-dashboard](projects/arhamkhnz__next-shadcn-admin-dashboard.md) | @tanstack/react-table, date-fns, next, react and 5 more | 362 | 0 | 0 | 580 | 81 |
| [arihaaant/arihaaant.github.io](projects/arihaaant__arihaaant.github.io.md) | astro | 3 | 0 | 0 | 5 | 0 |
| [aristoteliss/ddd-cqrs](projects/aristoteliss__ddd-cqrs.md) | @mikro-orm/core, @mikro-orm/postgresql, @nestjs/core, @nestjs/cqrs and 12 more | 824 | 0 | 0 | 1,577 | 218 |
| [Arize-ai/phoenix](projects/Arize-ai__phoenix.md) | @anthropic-ai/sdk, @tanstack/react-table, @vitejs/plugin-react, ai and 14 more | 5,077 | 0 | 1 | 6,098 | 137 |
| [arkCyber/a3code-amuse](projects/arkCyber__a3code-amuse.md) | svelte, tailwindcss, vite | 435 | 0 | 0 | 0 | 1 |
| [ArkEcosystem/mainsail](projects/ArkEcosystem__mainsail.md) | date-fns, express, pg, pino and 2 more | 2,024 | 0 | 0 | 27 | 6 |
| [Armaroth/frontend-MovieRama-Stef_Palaiochoritis](projects/Armaroth__frontend-MovieRama-Stef_Palaiochoritis.md) | valibot | 10 | 0 | 0 | 11 | 24 |
| [arnesssr/Backendpms](projects/arnesssr__Backendpms.md) | @supabase/supabase-js, axios, cors, jsonwebtoken and 2 more | 194 | 0 | 0 | 111 | 40 |
| [arnobt78/Warehouse-Stock-Inventory-Management-System--NextJS-FullStack](projects/arnobt78__Warehouse-Stock-Inventory-Management-System--NextJS-FullStack.md) | @tanstack/react-query, axios, date-fns, jsonwebtoken and 5 more | 921 | 0 | 0 | 871 | 1,366 |
| [arpi09/grocery-manager](projects/arpi09__grocery-manager.md) | drizzle-orm, jose, resend, svelte and 2 more | 1,213 | 0 | 0 | 257 | 9 |
| [ARTFROST1/FreimSite](projects/ARTFROST1__FreimSite.md) | astro, playwright, react, react-dom and 3 more | 127 | 0 | 0 | 127 | 1 |
| [arthurfiorette/medicus](projects/arthurfiorette__medicus.md) | elysia, express, fastify, hono and 1 more | 35 | 0 | 0 | 15 | 3 |
| [ArtiGaund/studysprout-realtime-server](projects/ArtiGaund__studysprout-realtime-server.md) | axios, cors, express, jsonwebtoken and 3 more | 4 | 0 | 0 | 87 | 16 |
| [ArtradePro/WhatsAppEezy](projects/ArtradePro__WhatsAppEezy.md) | @supabase/supabase-js, axios, bullmq, cors and 8 more | 243 | 0 | 0 | 295 | 189 |
| [ASE2024-Yellow/thingy-api-Yellow](projects/ASE2024-Yellow__thingy-api-Yellow.md) | jsonwebtoken | 20 | 0 | 0 | 14 | 2 |
| [AsenaJs/hono-adapter](projects/AsenaJs__hono-adapter.md) | hono, zod | 87 | 0 | 0 | 82 | 25 |
| [Ashfak-Hossain/ryyvex](projects/Ashfak-Hossain__ryyvex.md) | @aws-sdk/client-s3, @sentry/node, @tanstack/react-table, better-auth and 13 more | 819 | 0 | 0 | 1,410 | 871 |
| [AshishKumar4/armada](projects/AshishKumar4__armada.md) | valibot | 143 | 0 | 0 | 317 | 878 |
| [ashneil12/hivra](projects/ashneil12__hivra.md) | @clerk/nextjs, @supabase/supabase-js, @testing-library/react, fastify and 7 more | 5,398 | 0 | 0 | 19,407 | 6,006 |
| [ashphy/jsonpath-online-evaluator](projects/ashphy__jsonpath-online-evaluator.md) | @vitejs/plugin-react, react, react-dom, tailwindcss and 3 more | 48 | 0 | 0 | 17 | 2 |
| [AsoBeast/asobeast](projects/AsoBeast__asobeast.md) | @nestjs/bullmq, @nestjs/config, @nestjs/core, @nestjs/jwt and 22 more | 4,923 | 0 | 0 | 7,384 | 6,142 |
| [aspectly-labs/Mikka](projects/aspectly-labs__Mikka.md) | @vitejs/plugin-react, ai, better-auth, drizzle-orm and 11 more | 5,892 | 0 | 0 | 26,620 | 60,271 |
| [astahmer/dadabase](projects/astahmer__dadabase.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @tanstack/react-table and 12 more | 713 | 0 | 4 | 1,220 | 414 |
| [atinux/nuxt-auth-utils](projects/atinux__nuxt-auth-utils.md) | jose, nuxt, zod | 198 | 0 | 0 | 19 | 3 |
| [atoms-studio/nuxt-swiftsearch](projects/atoms-studio__nuxt-swiftsearch.md) | nuxt | 79 | 0 | 0 | 0 | 0 |
| [Atopos1331/26-template-api](projects/Atopos1331__26-template-api.md) | fastify | 99 | 0 | 0 | 17 | 0 |
| [attila-huszar/bookshop-client](projects/attila-huszar__bookshop-client.md) | @reduxjs/toolkit, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 8 more | 348 | 0 | 0 | 2,371 | 23 |
| [Attraccess/Attraccess](projects/Attraccess__Attraccess.md) | @nestjs/config, @nestjs/core, @nestjs/event-emitter, @nestjs/passport and 29 more | 8,241 | 0 | 0 | 161 | 20 |
| [AUCB21/CC-Tracker](projects/AUCB21__CC-Tracker.md) | @supabase/supabase-js, next, react, react-dom and 1 more | 135 | 0 | 0 | 222 | 92 |
| [audibleblink/passdb-frontend](projects/audibleblink__passdb-frontend.md) | svelte | 50 | 0 | 0 | 0 | 1 |
| [Augani/openreel-video](projects/Augani__openreel-video.md) | @testing-library/react, @testing-library/user-event, react, react-dom and 1 more | 4,031 | 0 | 0 | 6,909 | 31 |
| [AutanaSoft/autana-full-stack-starter](projects/AutanaSoft__autana-full-stack-starter.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/event-emitter and 20 more | 185 | 0 | 0 | 658 | 105 |
| [AutanaSoft/autana-nest-fullstack-starter](projects/AutanaSoft__autana-nest-fullstack-starter.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/swagger and 21 more | 175 | 0 | 0 | 427 | 70 |
| [AutanaSoft/nestjs-api-boilerplate](projects/AutanaSoft__nestjs-api-boilerplate.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/jwt and 10 more | 161 | 0 | 0 | 1,271 | 23 |
| [authfill/authfill](projects/authfill__authfill.md) |  | 109 | 0 | 0 | 0 | 0 |
| [autobrr/autobrr](projects/autobrr__autobrr.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @tanstack/react-table and 11 more | 194 | 0 | 0 | 1,780 | 532 |
| [Automattic/jetpack](projects/Automattic__jetpack.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, @testing-library/user-event and 9 more | 10,310 | 0 | 0 | 36,268 | 427 |
| [Autonoma-AI/autonoma](projects/Autonoma-AI__autonoma.md) | @aws-sdk/client-s3, @prisma/client, @tanstack/react-query, @tanstack/react-router and 15 more | 2,483 | 0 | 1 | 3,970 | 829 |
| [avalon-initiative/pyn-web](projects/avalon-initiative__pyn-web.md) | openapi-fetch, vite, vitest, vue | 332 | 0 | 0 | 676 | 3 |
| [avifenesh/glide-mq](projects/avifenesh__glide-mq.md) | bullmq, express | 243 | 0 | 0 | 16 | 46 |
| [Avinash-1994/lunx](projects/Avinash-1994__lunx.md) | playwright, react, react-dom, svelte and 2 more | 2,240 | 0 | 0 | 132 | 2 |
| [aviskaar/open-context](projects/aviskaar__open-context.md) | @testing-library/react, @testing-library/user-event, express, multer and 6 more | 142 | 0 | 0 | 662 | 14 |
| [awesome-academy/fe_mock_project_trihn](projects/awesome-academy__fe_mock_project_trihn.md) |  | 115 | 0 | 0 | 0 | 0 |
| [AwesomeNiko/kafka-trail](projects/AwesomeNiko__kafka-trail.md) | bullmq, ioredis, pino, zod | 58 | 0 | 0 | 27 | 2 |
| [awilixify/awilixify](projects/awilixify__awilixify.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, bullmq and 8 more | 439 | 0 | 0 | 96 | 12 |
| [awizai/nestjs-saas-start](projects/awizai__nestjs-saas-start.md) | @aws-sdk/client-s3, @mikro-orm/core, @mikro-orm/postgresql, @nestjs/cli and 24 more | 702 | 0 | 0 | 655 | 36 |
| [aws/aws-advanced-nodejs-wrapper](projects/aws__aws-advanced-nodejs-wrapper.md) | axios, mysql2, pg | 408 | 0 | 0 | 21 | 6 |
| [aws/graph-explorer](projects/aws__graph-explorer.md) | @tanstack/react-form, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 12 more | 1,096 | 0 | 0 | 3,465 | 107 |
| [Axiumine/qpanel-admin-authenticated-resource](projects/Axiumine__qpanel-admin-authenticated-resource.md) | @apollo/server, graphql, kysely, pg and 3 more | 295 | 0 | 0 | 179 | 4 |
| [aydenspringer/ndo-server](projects/aydenspringer__ndo-server.md) | cors, jsonwebtoken | 9 | 0 | 0 | 7 | 17 |
| [AYDOAI/aydo-server](projects/AYDOAI__aydo-server.md) | cors, jsonwebtoken, sequelize | 67 | 0 | 0 | 7 | 15 |
| [ayesh156/senari-chinese-hotel-backend](projects/ayesh156__senari-chinese-hotel-backend.md) | cookie-parser, cors, express, jsonwebtoken and 1 more | 60 | 0 | 0 | 146 | 27 |
| [aymaneallaoui/elysia-mastra-adapter](projects/aymaneallaoui__elysia-mastra-adapter.md) | elysia | 21 | 0 | 0 | 0 | 0 |
| [ayunis-core/ayunis-core](projects/ayunis-core__ayunis-core.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/config, @nestjs/core and 29 more | 9,883 | 0 | 0 | 6,461 | 2,533 |
| [Ayush2927/HireGate](projects/Ayush2927__HireGate.md) | drizzle-orm, next, pg-boss, react and 6 more | 130 | 0 | 0 | 592 | 87 |
| [aziz-prasetyo/fizz-buzz](projects/aziz-prasetyo__fizz-buzz.md) |  | 19 | 0 | 0 | 0 | 0 |
| [Azure/azure-webpubsub](projects/Azure__azure-webpubsub.md) | axios, express, jsonwebtoken, socket.io and 2 more | 527 | 0 | 0 | 29 | 44 |
| [Azure/bicep-types-k8s](projects/Azure__bicep-types-k8s.md) | pino | 21 | 0 | 0 | 6 | 2 |
| [B-Jones-RFD/well-rested](projects/B-Jones-RFD__well-rested.md) | hono, vitest, zod | 51 | 0 | 0 | 47 | 0 |
| [b0ase/bitgit](projects/b0ase__bitgit.md) | @supabase/supabase-js | 13 | 0 | 0 | 2 | 2 |
| [b12k/the-boilerplate-vue](projects/b12k__the-boilerplate-vue.md) | axios, cookie-parser, express, helmet and 5 more | 82 | 0 | 0 | 43 | 6 |
| [BabulTech/babultech-crm](projects/BabulTech__babultech-crm.md) | @anthropic-ai/sdk, @supabase/supabase-js, next, pg and 4 more | 1,033 | 0 | 0 | 2,869 | 750 |
| [backupbrain/us-ssn-tools](projects/backupbrain__us-ssn-tools.md) | yup, zod | 17 | 0 | 0 | 3 | 0 |
| [badruti94/nest-boilerplate](projects/badruti94__nest-boilerplate.md) | @nestjs/axios, @nestjs/throttler, axios, passport and 5 more | 67 | 0 | 0 | 13 | 5 |
| [BAECHAN/link-sphere-admin](projects/BAECHAN__link-sphere-admin.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, @testing-library/user-event and 8 more | 57 | 0 | 0 | 119 | 15 |
| [Balastrong/confhub](projects/Balastrong__confhub.md) |  | 135 | 0 | 0 | 0 | 0 |
| [balazsorban44/openid-conformance-suite](projects/balazsorban44__openid-conformance-suite.md) | jose, next, react, react-dom and 2 more | 217 | 0 | 0 | 186 | 54 |
| [BallLightningAB/shipping-api-dojo](projects/BallLightningAB__shipping-api-dojo.md) | @tanstack/react-router, @testing-library/react, @vitejs/plugin-react, better-auth and 10 more | 166 | 0 | 0 | 178 | 17 |
| [bancof/bancof-server](projects/bancof__bancof-server.md) | @aws-sdk/client-s3, jsonwebtoken, rxjs | 39 | 0 | 0 | 23 | 11 |
| [BangDori/prowl](projects/BangDori__prowl.md) | @tanstack/react-query, @testing-library/react, playwright, zod | 145 | 0 | 0 | 190 | 16 |
| [Banshraj1/techedu](projects/Banshraj1__techedu.md) | @aws-sdk/client-s3, cookie-parser, cors, jsonwebtoken and 3 more | 38 | 0 | 0 | 164 | 30 |
| [baowenjin/ZenReader](projects/baowenjin__ZenReader.md) | @supabase/supabase-js, react, react-dom | 30 | 0 | 0 | 63 | 2 |
| [baphometnxg/aloha-fyi-mcp](projects/baphometnxg__aloha-fyi-mcp.md) | express, pg | 11 | 0 | 2 | 46 | 13 |
| [BarberoPablo/Staybnb](projects/BarberoPablo__Staybnb.md) | @supabase/supabase-js, @testing-library/react, date-fns, next and 5 more | 212 | 0 | 0 | 351 | 47 |
| [barockok/slaude](projects/barockok__slaude.md) |  | 1,816 | 0 | 0 | 0 | 0 |
| [BarSoapAng/resume-reviewer](projects/BarSoapAng__resume-reviewer.md) | @supabase/supabase-js, drizzle-orm, fastify, react and 3 more | 103 | 0 | 0 | 110 | 47 |
| [basecamp/basecamp-sdk](projects/basecamp__basecamp-sdk.md) | openapi-fetch, vitest | 328 | 0 | 0 | 150 | 5 |
| [BaseMax/TinderGraphQLTS](projects/BaseMax__TinderGraphQLTS.md) | @nestjs/graphql, rxjs, supertest | 35 | 0 | 0 | 0 | 1 |
| [BaseMax/TravelPlannerGraphQLTS](projects/BaseMax__TravelPlannerGraphQLTS.md) | @nestjs/graphql, rxjs, supertest | 42 | 0 | 0 | 0 | 1 |
| [BaseMax/WakatimeGraphQLTS](projects/BaseMax__WakatimeGraphQLTS.md) | @nestjs/graphql, pg, rxjs, supertest and 1 more | 41 | 0 | 0 | 0 | 1 |
| [basionwang-bot/HermesPet](projects/basionwang-bot__HermesPet.md) | @testing-library/react, axios, drizzle-orm, react and 4 more | 74 | 0 | 0 | 93 | 3 |
| [BastiDood/spectro](projects/BastiDood__spectro.md) | @sveltejs/kit, drizzle-orm, pg, svelte and 4 more | 148 | 0 | 0 | 115 | 183 |
| [batihandev/payment-pipeline-demo](projects/batihandev__payment-pipeline-demo.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/config, @nestjs/core and 15 more | 271 | 0 | 0 | 455 | 158 |
| [batuyilmazer/biramail](projects/batuyilmazer__biramail.md) | drizzle-orm, hono, nodemailer, react and 3 more | 276 | 0 | 0 | 1,113 | 17 |
| [bayusamudra014/konnek-app](projects/bayusamudra014__konnek-app.md) | axios, jsonwebtoken | 96 | 0 | 0 | 35 | 8 |
| [bcgov/common-notify](projects/bcgov__common-notify.md) | @aws-sdk/client-s3, @nestjs/cli, @nestjs/config, @nestjs/core and 21 more | 1,096 | 0 | 0 | 5,523 | 197 |
| [bcgov/nr-compliance-enforcement](projects/bcgov__nr-compliance-enforcement.md) | @reduxjs/toolkit, @tanstack/react-form, @tanstack/react-query, @testing-library/user-event and 8 more | 2,098 | 0 | 40 | 303 | 246 |
| [bcgov/nr-fom](projects/bcgov__nr-fom.md) | @aws-sdk/client-s3, @nestjs/axios, @nestjs/cli, @nestjs/config and 12 more | 425 | 0 | 9 | 158 | 62 |
| [bcgov/nr-old-growth](projects/bcgov__nr-old-growth.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/schedule and 9 more | 28 | 0 | 0 | 76 | 36 |
| [bcgov/nr-waste-plus](projects/bcgov__nr-waste-plus.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 8 more | 696 | 0 | 5 | 7,400 | 252 |
| [BCsabaEngine/svstate-kit](projects/BCsabaEngine__svstate-kit.md) | @trpc/server, svelte, tailwindcss, vite and 2 more | 29 | 0 | 0 | 40 | 4 |
| [bdougie/contributor.info](projects/bdougie__contributor.info.md) | @supabase/supabase-js, playwright | 1,427 | 0 | 0 | 4 | 6 |
| [BeardBourne/ra-data-trpc](projects/BeardBourne__ra-data-trpc.md) | @testing-library/react, @trpc/server, react, react-dom and 2 more | 35 | 0 | 0 | 350 | 22 |
| [BearStudio/start-ui-native](projects/BearStudio__start-ui-native.md) | @tanstack/react-form, @tanstack/react-query, better-auth, react and 4 more | 198 | 0 | 0 | 115 | 44 |
| [BearStudio/start-ui-web](projects/BearStudio__start-ui-web.md) | @prisma/client, @tanstack/react-query, @tanstack/react-router, @vitejs/plugin-react and 14 more | 359 | 0 | 0 | 404 | 551 |
| [BeastMasterGrinder/Qalb](projects/BeastMasterGrinder__Qalb.md) | @supabase/supabase-js, axios, date-fns, next and 2 more | 160 | 0 | 0 | 154 | 29 |
| [beatasavchenko/group-habit-tracker](projects/beatasavchenko__group-habit-tracker.md) |  | 101 | 0 | 0 | 0 | 0 |
| [beautifulrem/forge-neo-remi](projects/beautifulrem__forge-neo-remi.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 8 more | 769 | 0 | 0 | 4,857 | 524 |
| [bedstack/starter](projects/bedstack__starter.md) | elysia | 9 | 0 | 0 | 0 | 0 |
| [beeequeue/isthepatchout](projects/beeequeue__isthepatchout.md) | @sveltejs/kit, svelte, valibot, vite and 1 more | 24 | 0 | 0 | 22 | 18 |
| [belcoda/core](projects/belcoda__core.md) | @aws-sdk/client-s3, jose, svelte, valibot | 675 | 0 | 0 | 49 | 123 |
| [bengmathew/tpaw](projects/bengmathew__tpaw.md) | @apollo/server, @prisma/client, @sentry/node, cors and 8 more | 551 | 0 | 0 | 937 | 146 |
| [benjsicam/react-nestjs-graphql-microservices](projects/benjsicam__react-nestjs-graphql-microservices.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/graphql and 24 more | 512 | 0 | 0 | 1,302 | 374 |
| [benjsicam/react-nestjs-rest-microservices](projects/benjsicam__react-nestjs-rest-microservices.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/jwt and 24 more | 487 | 0 | 0 | 1,282 | 346 |
| [Benricheson101/mira](projects/Benricheson101__mira.md) | openai, zod | 18 | 0 | 0 | 16 | 4 |
| [berkaydenizyilmaz/nest-starter](projects/berkaydenizyilmaz__nest-starter.md) | @aws-sdk/client-s3, @nestjs/cli, @nestjs/config, @nestjs/core and 8 more | 122 | 0 | 0 | 442 | 125 |
| [bernoulliMukuna21/kingshire-v3](projects/bernoulliMukuna21__kingshire-v3.md) | @supabase/supabase-js, @vitejs/plugin-react, next, react and 3 more | 526 | 0 | 0 | 868 | 341 |
| [bestofjs/bestofjs](projects/bestofjs__bestofjs.md) | @tanstack/react-table, date-fns, drizzle-orm, next and 5 more | 780 | 0 | 0 | 980 | 90 |
| [Besty0728/fuwari](projects/Besty0728__fuwari.md) | react, react-dom, svelte | 41 | 0 | 0 | 14 | 0 |
| [betterlib/hono-feed](projects/betterlib__hono-feed.md) | hono, vitest | 89 | 0 | 0 | 11 | 0 |
| [bex-co/bex](projects/bex-co__bex.md) | @tanstack/react-router, @testing-library/react, @testing-library/user-event, date-fns and 6 more | 4,545 | 0 | 0 | 49,068 | 632 |
| [beyond-all-reason/bar-lobby](projects/beyond-all-reason__bar-lobby.md) | date-fns, jose, playwright | 653 | 0 | 0 | 12 | 7 |
| [beyondoss/openapi-react](projects/beyondoss__openapi-react.md) | @testing-library/react, openapi-fetch, react, react-dom | 13 | 0 | 0 | 38 | 6 |
| [bezaspace/chronos](projects/bezaspace__chronos.md) | date-fns, next, react, react-dom and 1 more | 11 | 0 | 0 | 48 | 41 |
| [Beziworld/pressa](projects/Beziworld__pressa.md) | astro, graphql, mysql2, nodemailer and 2 more | 703 | 0 | 2 | 55 | 39 |
| [bhimrazy/receipt-ocr-app](projects/bhimrazy__receipt-ocr-app.md) | @aws-sdk/client-s3, @sentry/node, ai, better-auth and 8 more | 1,053 | 0 | 3 | 1,345 | 402 |
| [bicher20/wisal-backend](projects/bicher20__wisal-backend.md) | bullmq, cookie-parser, cors, drizzle-orm and 11 more | 497 | 0 | 0 | 5,552 | 191 |
| [bickey666/replit-managed-ai-gateway](projects/bickey666__replit-managed-ai-gateway.md) | express | 12 | 0 | 0 | 19 | 1 |
| [biersoeckli/QuickStack](projects/biersoeckli__QuickStack.md) | @aws-sdk/client-s3, @prisma/client, @testing-library/react, @vitejs/plugin-react and 11 more | 870 | 0 | 0 | 2,526 | 91 |
| [bigbizze/semantic-values](projects/bigbizze__semantic-values.md) | zod | 39 | 0 | 0 | 109 | 5 |
| [bigfatboard/bfb](projects/bigfatboard__bfb.md) | better-auth, drizzle-orm, react, react-dom and 2 more | 151 | 0 | 0 | 45 | 3 |
| [bilalmohammed-prog/GDG_coding_contest](projects/bilalmohammed-prog__GDG_coding_contest.md) | bullmq, express, ioredis, pg and 2 more | 61 | 0 | 0 | 524 | 147 |
| [billymaulana/nuxt-actions](projects/billymaulana__nuxt-actions.md) | nuxt, valibot, vitest, vue and 1 more | 234 | 0 | 0 | 364 | 30 |
| [bimo-10/media-jaya-rak](projects/bimo-10__media-jaya-rak.md) | astro, react, react-dom, tailwindcss | 15 | 0 | 0 | 31 | 5 |
| [bimtheon-studio/ardha-app](projects/bimtheon-studio__ardha-app.md) | @aws-sdk/client-s3, @nestjs/bullmq, @nestjs/core, @nestjs/testing and 19 more | 286 | 0 | 0 | 2,041 | 98 |
| [binwiederhier/ntfy](projects/binwiederhier__ntfy.md) | @vitejs/plugin-react, i18next, react, react-dom and 3 more | 94 | 0 | 0 | 241 | 1 |
| [binx/beluga-v2](projects/binx__beluga-v2.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, drizzle-orm and 11 more | 286 | 0 | 0 | 1,896 | 224 |
| [binx/yesiwantaplatform](projects/binx__yesiwantaplatform.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, drizzle-orm and 11 more | 176 | 0 | 0 | 1,096 | 161 |
| [biomejs/biome](projects/biomejs__biome.md) | react, tailwindcss, vitest | 6,794 | 0 | 0 | 30 | 2 |
| [bitcoinbayfoundation/open-meetup](projects/bitcoinbayfoundation__open-meetup.md) | better-auth, next, pg, react and 4 more | 917 | 0 | 0 | 1,858 | 1,401 |
| [bitcoinjs/bip32](projects/bitcoinjs__bip32.md) | valibot | 18 | 0 | 0 | 8 | 44 |
| [bitcoinjs/bitcoinjs-lib](projects/bitcoinjs__bitcoinjs-lib.md) | valibot | 119 | 0 | 0 | 48 | 157 |
| [bitcoinjs/ecpair](projects/bitcoinjs__ecpair.md) | valibot | 17 | 0 | 0 | 12 | 40 |
| [Bitpify/Bitpify](projects/Bitpify__Bitpify.md) | astro, hono, jose | 310 | 0 | 0 | 9 | 10 |
| [bjohnson1279/graphql-api](projects/bjohnson1279__graphql-api.md) | @apollo/server, @prisma/client, cors, express and 7 more | 232 | 0 | 0 | 243 | 90 |
| [BjornMelin/contribux](projects/BjornMelin__contribux.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 12 more | 658 | 0 | 0 | 4,829 | 470 |
| [bjsi/open-recommender](projects/bjsi__open-recommender.md) | @trpc/server, cookie-parser, cors, passport | 182 | 0 | 0 | 8 | 2 |
| [bknd-io/bknd](projects/bknd-io__bknd.md) | @aws-sdk/client-s3, @tanstack/react-form, @testing-library/react, @vitejs/plugin-react and 8 more | 865 | 0 | 0 | 313 | 56 |
| [bkywksj/knowledge-base](projects/bkywksj__knowledge-base.md) | react, react-dom, tailwindcss, zustand | 496 | 0 | 0 | 1,613 | 7 |
| [bkywksj/ruoyi-plus-uniapp-docs](projects/bkywksj__ruoyi-plus-uniapp-docs.md) | astro, react, react-dom, tailwindcss and 1 more | 85 | 0 | 0 | 15 | 1 |
| [BlairCurrey/trpc-koa-adapter](projects/BlairCurrey__trpc-koa-adapter.md) | @trpc/server, supertest, zod | 8 | 0 | 0 | 91 | 0 |
| [BlankParticle/zod-memeory-leak-benchmark](projects/BlankParticle__zod-memeory-leak-benchmark.md) | valibot, zod | 3 | 0 | 0 | 0 | 13 |
| [blazetrailsdev/trails](projects/blazetrailsdev__trails.md) | @aws-sdk/client-s3, @sveltejs/kit, ioredis, mysql2 and 8 more | 12,069 | 0 | 0 | 1,090 | 71 |
| [blck-snwmn/playground-ts](projects/blck-snwmn__playground-ts.md) | date-fns, react, react-dom, valibot and 2 more | 49 | 0 | 0 | 30 | 15 |
| [blert-io/blert](projects/blert-io__blert.md) | @aws-sdk/client-s3, @testing-library/react, better-auth, cors and 8 more | 971 | 0 | 0 | 3,039 | 227 |
| [blinkospace/blinko](projects/blinkospace__blinko.md) | @aws-sdk/client-s3, @trpc/server, axios, cookie-parser and 7 more | 353 | 0 | 0 | 1,499 | 188 |
| [BlinkTagInc/node-gtfs](projects/BlinkTagInc__node-gtfs.md) | kysely, mysql2, pg | 541 | 0 | 0 | 210 | 54 |
| [blitzbugg/kazhutha](projects/blitzbugg__kazhutha.md) | @vitejs/plugin-react, express, react, react-dom and 3 more | 31 | 0 | 0 | 30 | 12 |
| [blizzhackers/limedrop](projects/blizzhackers__limedrop.md) | @tanstack/react-form, @vitejs/plugin-react, react, react-dom and 3 more | 64 | 0 | 0 | 155 | 4 |
| [Blockchain-Oracle/konkyo](projects/Blockchain-Oracle__konkyo.md) | @aws-sdk/client-s3, @tanstack/react-query, ai, better-auth and 8 more | 681 | 0 | 0 | 2,199 | 620 |
| [blockchainian/nestjs-cloudflare](projects/blockchainian__nestjs-cloudflare.md) | @nestjs/core, @nestjs/microservices, @nestjs/schedule, @nestjs/testing and 6 more | 117 | 0 | 0 | 130 | 20 |
| [Blockchains/Agentic-Economy](projects/Blockchains__Agentic-Economy.md) | @tanstack/react-router, @tanstack/react-table, @testing-library/react, @vitejs/plugin-react and 7 more | 4,088 | 0 | 0 | 10,822 | 226 |
| [Blockigaming/KovaGPT](projects/Blockigaming__KovaGPT.md) | @supabase/supabase-js, @tanstack/react-query, @tanstack/react-router, openai and 5 more | 3,621 | 0 | 0 | 3,019 | 89 |
| [blue2cat/openapi-http-validator](projects/blue2cat__openapi-http-validator.md) | cookie-parser, express, hono, supertest and 1 more | 148 | 0 | 0 | 296 | 6 |
| [bluesky-social/atproto](projects/bluesky-social__atproto.md) | @aws-sdk/client-s3, @tanstack/react-query, @tanstack/react-router, @vitejs/plugin-react and 10 more | 2,978 | 0 | 0 | 1,072 | 101 |
| [Blyphq/blyp](projects/Blyphq__blyp.md) | @aws-sdk/client-s3, better-auth, drizzle-orm, elysia and 4 more | 325 | 0 | 0 | 56 | 35 |
| [BoardGamesEmpire/backend](projects/BoardGamesEmpire__backend.md) | @aws-sdk/client-s3, @nestjs/bullmq, @nestjs/cache-manager, @nestjs/config and 23 more | 3,350 | 0 | 16 | 694 | 21 |
| [Bobliuuu/shopify-monolith](projects/Bobliuuu__shopify-monolith.md) | axios, cors, express, jsonwebtoken and 4 more | 13 | 0 | 1 | 53 | 40 |
| [BobSong-dev/finalexam-agent](projects/BobSong-dev__finalexam-agent.md) | next, openai, react, react-dom | 214 | 0 | 0 | 269 | 152 |
| [bogeychan/elysia-dev](projects/bogeychan__elysia-dev.md) | elysia | 46 | 0 | 0 | 0 | 0 |
| [bogeychan/elysia-logger](projects/bogeychan__elysia-logger.md) | elysia | 21 | 0 | 0 | 0 | 0 |
| [bogeychan/elysia-oauth2](projects/bogeychan__elysia-oauth2.md) | elysia | 14 | 0 | 0 | 0 | 0 |
| [BoilerPlateProjects/react-vite-tanstack-seo-opt-ssr](projects/BoilerPlateProjects__react-vite-tanstack-seo-opt-ssr.md) | @tanstack/react-router | 8 | 0 | 0 | 3 | 1 |
| [Bold322/bold-front-boiler](projects/Bold322__bold-front-boiler.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 6 more | 94 | 0 | 0 | 380 | 28 |
| [BOMBOMA-WRLD/cormery](projects/BOMBOMA-WRLD__cormery.md) | @nestjs/jwt, @nestjs/passport, @tanstack/react-query, axios and 9 more | 139 | 0 | 0 | 44 | 5 |
| [bonabrian/bonabrian.com](projects/bonabrian__bonabrian.com.md) | date-fns, next, next-auth, react and 2 more | 214 | 0 | 0 | 96 | 40 |
| [bonadio/tanstack-start-cloudflare-workers](projects/bonadio__tanstack-start-cloudflare-workers.md) | @tanstack/react-router, react, react-dom | 11 | 0 | 0 | 3 | 1 |
| [bookorbit/bookorbit](projects/bookorbit__bookorbit.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/jwt and 24 more | 5,604 | 0 | 9 | 14,010 | 688 |
| [boomNDS/elysia-v2-better-auth-template](projects/boomNDS__elysia-v2-better-auth-template.md) | better-auth, drizzle-orm, pg-boss, pino | 65 | 0 | 0 | 57 | 2 |
| [boostcamp-2020/Project09-B-Uber-Clone](projects/boostcamp-2020__Project09-B-Uber-Clone.md) |  | 128 | 0 | 0 | 0 | 0 |
| [boostmeapp/boost-backend](projects/boostmeapp__boost-backend.md) | @aws-sdk/client-s3, @nestjs/throttler, jsonwebtoken, passport and 3 more | 321 | 0 | 2 | 54 | 709 |
| [borgdev/anant-renal](projects/borgdev__anant-renal.md) | @vitejs/plugin-react, bullmq, drizzle-orm, fastify and 8 more | 787 | 0 | 0 | 957 | 253 |
| [BOSx821/ai-netsec](projects/BOSx821__ai-netsec.md) | @aws-sdk/client-s3, @tanstack/react-query, @trpc/server, axios and 8 more | 126 | 0 | 0 | 148 | 26 |
| [Botyoutggertert/Uchiro](projects/Botyoutggertert__Uchiro.md) |  | 69 | 0 | 0 | 0 | 0 |
| [BoundingBears/PersimmonReddit](projects/BoundingBears__PersimmonReddit.md) | svelte, vite | 88 | 0 | 0 | 0 | 0 |
| [box3lab/box3-local-engine](projects/box3lab__box3-local-engine.md) | react, react-dom | 3,757 | 0 | 0 | 1 | 0 |
| [BoyTay/ShowRoomCar3D](projects/BoyTay__ShowRoomCar3D.md) | @supabase/supabase-js, next, react, react-dom and 4 more | 359 | 0 | 0 | 395 | 471 |
| [bperel/socket-call](projects/bperel__socket-call.md) | socket.io, valibot, vite | 12 | 0 | 0 | 25 | 75 |
| [BrahimAbdelli/nestier](projects/BrahimAbdelli__nestier.md) | @nestjs/axios, @nestjs/cache-manager, @nestjs/cli, @nestjs/config and 10 more | 214 | 0 | 0 | 944 | 156 |
| [brainstorm4x/EQUA-FRONTEND](projects/brainstorm4x__EQUA-FRONTEND.md) | @tanstack/react-query, @testing-library/react, date-fns, next and 2 more | 170 | 0 | 0 | 802 | 102 |
| [BramLambertJansen/template](projects/BramLambertJansen__template.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, @vitejs/plugin-react and 12 more | 1,772 | 0 | 0 | 5,052 | 390 |
| [Brandon-Allshouse/Discord-Security-Bot](projects/Brandon-Allshouse__Discord-Security-Bot.md) | bullmq, drizzle-orm, fastify, ioredis and 3 more | 128 | 0 | 0 | 221 | 209 |
| [braposo/figma-graphql](projects/braposo__figma-graphql.md) | cors | 30 | 0 | 0 | 0 | 0 |
| [BRAVO68WEB/dpop-demo](projects/BRAVO68WEB__dpop-demo.md) |  | 24 | 0 | 0 | 0 | 0 |
| [BRAVO68WEB/jwks-poc](projects/BRAVO68WEB__jwks-poc.md) | jose, jsonwebtoken | 1 | 0 | 0 | 5 | 1 |
| [brawler2011/gate](projects/brawler2011__gate.md) | @tanstack/react-query, @testing-library/react, openapi-fetch, openapi-react-query and 2 more | 294 | 0 | 0 | 463 | 29 |
| [brendanxmac/hts-hero](projects/brendanxmac__hts-hero.md) | @supabase/supabase-js, @tanstack/react-table, axios, date-fns and 9 more | 1,740 | 0 | 0 | 3,104 | 1,157 |
| [brenovit/battlechip](projects/brenovit__battlechip.md) | express, socket.io, svelte, zod | 31 | 0 | 0 | 19 | 2 |
| [BrickDemanuelAgcopra/jeiger](projects/BrickDemanuelAgcopra__jeiger.md) | @aws-sdk/client-s3, @nestjs/bullmq, @nestjs/config, @nestjs/core and 31 more | 7,141 | 0 | 1 | 34,090 | 26,754 |
| [BrightKingsley/grow-game](projects/BrightKingsley__grow-game.md) | @reduxjs/toolkit, axios | 183 | 0 | 0 | 59 | 5 |
| [Brokenheart100/BKRedNote](projects/Brokenheart100__BKRedNote.md) | nuxt, react, react-dom, tailwindcss and 2 more | 19 | 0 | 0 | 13 | 3 |
| [broodlab/pizzaboy](projects/broodlab__pizzaboy.md) | @prisma/client, react, react-dom, react-router and 3 more | 236 | 0 | 0 | 81 | 26 |
| [brown2020/ragie-api-demo](projects/brown2020__ragie-api-demo.md) | ai, next, openai, playwright and 8 more | 90 | 0 | 0 | 137 | 20 |
| [BryanHogan/astro-starter-template](projects/BryanHogan__astro-starter-template.md) | astro | 19 | 0 | 0 | 7 | 0 |
| [bryanlundberg/NexusTimer](projects/bryanlundberg__NexusTimer.md) | @aws-sdk/client-s3, @testing-library/react, better-auth, mongoose and 10 more | 1,847 | 0 | 0 | 1,881 | 536 |
| [bubu629/Universal-License-Infrastructure](projects/bubu629__Universal-License-Infrastructure.md) | hono | 29 | 0 | 0 | 0 | 0 |
| [buildnbuzz/buzzform](projects/buildnbuzz__buzzform.md) | @tanstack/react-form, @testing-library/react, date-fns, next and 6 more | 547 | 0 | 0 | 777 | 140 |
| [built-for-devs/quiver](projects/built-for-devs__quiver.md) | @supabase/supabase-js | 311 | 0 | 0 | 2 | 4 |
| [Buqisir/pisvis](projects/Buqisir__pisvis.md) | valibot, vite | 64 | 0 | 0 | 33 | 60 |
| [buqiyuan/nest-admin](projects/buqiyuan__nest-admin.md) | @aws-sdk/client-s3, @nestjs/bullmq, @nestjs/cache-manager, @nestjs/cli and 22 more | 252 | 0 | 2 | 686 | 363 |
| [bussmann-io/discofetch](projects/bussmann-io__discofetch.md) | nuxt, openapi-fetch, vite, vue | 16 | 0 | 0 | 2 | 5 |
| [butekinselcuk/sepettakip](projects/butekinselcuk__sepettakip.md) | @tanstack/react-query, axios, date-fns, jsonwebtoken and 6 more | 549 | 0 | 0 | 597 | 118 |
| [bxmty/dotca](projects/bxmty__dotca.md) | @testing-library/react, @testing-library/user-event, next, react and 4 more | 358 | 0 | 0 | 1,212 | 21 |
| [bymaxone/nest-auth](projects/bymaxone__nest-auth.md) | @nestjs/core, @nestjs/graphql, @nestjs/jwt, @nestjs/microservices and 13 more | 1,437 | 0 | 0 | 4,707 | 238 |
| [bymaxone/nest-core](projects/bymaxone__nest-core.md) | @nestjs/core, @nestjs/platform-fastify, @nestjs/swagger, @nestjs/testing and 4 more | 488 | 0 | 0 | 1,387 | 30 |
| [Bynn-Intelligence/agemin-sdk](projects/Bynn-Intelligence__agemin-sdk.md) |  | 14 | 0 | 0 | 0 | 0 |
| [ByteSliceHQ/spools](projects/ByteSliceHQ__spools.md) | @tanstack/react-query, @tanstack/react-router, @vitejs/plugin-react, better-auth and 6 more | 468 | 0 | 0 | 939 | 38 |
| [bzr-sys/bazaar](projects/bzr-sys__bazaar.md) | @aws-sdk/client-s3, astro, axios, cors and 12 more | 484 | 0 | 0 | 1,555 | 160 |
| [c0dewhacker/Roomer](projects/c0dewhacker__Roomer.md) | @aws-sdk/client-s3, @prisma/client, @tanstack/react-query, @vitejs/plugin-react and 13 more | 234 | 0 | 0 | 2,350 | 180 |
| [C2verse/mikro-orm-soft-delete](projects/C2verse__mikro-orm-soft-delete.md) | @mikro-orm/core | 11 | 0 | 0 | 1 | 9 |
| [Cabeda/audiobook-generator](projects/Cabeda__audiobook-generator.md) | playwright, svelte, vite, vitest | 233 | 0 | 0 | 124 | 2 |
| [CaccaBOT/CaccaBOT](projects/CaccaBOT__CaccaBOT.md) | tailwindcss, vue | 161 | 0 | 0 | 2 | 7 |
| [cacheplane/threadplane](projects/cacheplane__threadplane.md) | @testing-library/react, next, openai, pg and 7 more | 5,170 | 0 | 6 | 6,243 | 958 |
| [cacic-fct/event-manager](projects/cacic-fct__event-manager.md) | @aws-sdk/client-s3, @nestjs/bullmq, @nestjs/config, @nestjs/core and 18 more | 2,925 | 0 | 2 | 1,996 | 593 |
| [Cadenway/cadenway-service-kit](projects/Cadenway__cadenway-service-kit.md) | @nestjs/core, @nestjs/terminus, @nestjs/testing, drizzle-orm and 10 more | 310 | 0 | 0 | 1,020 | 131 |
| [caesarakalaeii/Caterpillar](projects/caesarakalaeii__Caterpillar.md) | ioredis | 371 | 0 | 0 | 1 | 5 |
| [CaffeinatedCanine/Archivist](projects/CaffeinatedCanine__Archivist.md) | drizzle-orm, mysql2 | 63 | 0 | 0 | 63 | 9 |
| [cainseing/drop-api](projects/cainseing__drop-api.md) | fastify | 27 | 0 | 0 | 2 | 0 |
| [caiocampos/modular-server](projects/caiocampos__modular-server.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/jwt and 10 more | 9 | 0 | 0 | 16 | 11 |
| [CalebKiragu/tulivu-backend](projects/CalebKiragu__tulivu-backend.md) | drizzle-orm, fastify, nodemailer, pg | 64 | 0 | 0 | 57 | 23 |
| [camflan/valibot-openapi-generator](projects/camflan__valibot-openapi-generator.md) | valibot | 10 | 0 | 0 | 1 | 1 |
| [CanadianLukki/VRCOverlay](projects/CanadianLukki__VRCOverlay.md) | express | 4 | 0 | 0 | 12 | 8 |
| [candede/agent_control](projects/candede__agent_control.md) | @tanstack/react-query, @tanstack/react-table, @testing-library/react, @testing-library/user-event and 9 more | 972 | 0 | 0 | 14,130 | 479 |
| [CandeeGenerations/central-flock](projects/CandeeGenerations__central-flock.md) | @sentry/node, @tanstack/react-form, @tanstack/react-query, @tanstack/react-router and 12 more | 920 | 0 | 0 | 4,470 | 1,885 |
| [CaoMeiYouRen/cookie-cloudflare](projects/CaoMeiYouRen__cookie-cloudflare.md) | hono, vitest | 20 | 0 | 0 | 5 | 0 |
| [CaoMeiYouRen/hono-template](projects/CaoMeiYouRen__hono-template.md) | hono, vite, vitest | 19 | 0 | 0 | 3 | 0 |
| [CaoMeiYouRen/push-all-in-cloud](projects/CaoMeiYouRen__push-all-in-cloud.md) | axios, hono | 25 | 0 | 0 | 10 | 4 |
| [CaoMeiYouRen/rsshub-never-die](projects/CaoMeiYouRen__rsshub-never-die.md) | hono, vitest | 19 | 0 | 0 | 7 | 0 |
| [Cap-go/capgo.app](projects/Cap-go__capgo.app.md) | @aws-sdk/client-s3, hono, jose, jsonwebtoken and 5 more | 3,141 | 0 | 1 | 3,745 | 240 |
| [carbon-design-system/carbon-react-router-starter](projects/carbon-design-system__carbon-react-router-starter.md) | @testing-library/react, @testing-library/user-event, @vitejs/plugin-react, express and 7 more | 70 | 0 | 0 | 188 | 26 |
| [carlansley/swagger2-koa](projects/carlansley__swagger2-koa.md) | supertest | 7 | 0 | 0 | 76 | 0 |
| [carlos-hfc/next-saas-rbac](projects/carlos-hfc__next-saas-rbac.md) |  | 150 | 0 | 0 | 0 | 0 |
| [carlos-menezes/fc-clubs-api](projects/carlos-menezes__fc-clubs-api.md) | yup | 16 | 0 | 0 | 0 | 0 |
| [carlosmoliv/ddd-nestjs](projects/carlosmoliv__ddd-nestjs.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/cqrs and 6 more | 131 | 0 | 0 | 250 | 140 |
| [CarlosZiegler/fullstack-start-template](projects/CarlosZiegler__fullstack-start-template.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 10 more | 184 | 0 | 0 | 367 | 40 |
| [CartagoGit/api-source-tanit](projects/CartagoGit__api-source-tanit.md) | rxjs, svelte, zod | 1,101 | 0 | 0 | 494 | 0 |
| [cassidoo/pocketcal](projects/cassidoo__pocketcal.md) | date-fns, react, react-dom, zustand | 23 | 0 | 0 | 33 | 25 |
| [Castlenine/vite-plugin-console-stripper](projects/Castlenine__vite-plugin-console-stripper.md) | @vitejs/plugin-react, astro, rxjs, svelte and 3 more | 53 | 0 | 0 | 55 | 0 |
| [Castlenine/vite-plugin-remove-attribute](projects/Castlenine__vite-plugin-remove-attribute.md) | astro, rxjs, svelte, vite and 2 more | 62 | 0 | 0 | 15 | 1 |
| [catena-labs/web-identity-schemas](projects/catena-labs__web-identity-schemas.md) | valibot, zod | 98 | 0 | 0 | 350 | 394 |
| [CatsMiaow/nestjs-project-performance](projects/CatsMiaow__nestjs-project-performance.md) | @mikro-orm/core, @mikro-orm/nestjs, @nestjs/cli, @nestjs/config and 14 more | 49 | 0 | 0 | 29 | 10 |
| [CatsMiaow/nestjs-project-structure](projects/CatsMiaow__nestjs-project-structure.md) | @nestjs/axios, @nestjs/cli, @nestjs/config, @nestjs/core and 16 more | 119 | 0 | 0 | 62 | 18 |
| [catyugu/mini-harness](projects/catyugu__mini-harness.md) | react, react-dom | 568 | 0 | 0 | 193 | 18 |
| [cauvang32/tennisranking](projects/cauvang32__tennisranking.md) | @testing-library/react, @vitejs/plugin-react, bullmq, cookie-parser and 10 more | 103 | 0 | 0 | 212 | 233 |
| [CCCjson/email-relay](projects/CCCjson__email-relay.md) | @prisma/client, openai, pg, resend and 2 more | 47 | 0 | 0 | 51 | 15 |
| [cdimascio/express-openapi-validator](projects/cdimascio__express-openapi-validator.md) | cookie-parser, express, multer, rxjs and 1 more | 186 | 0 | 0 | 214 | 17 |
| [cdwv/ReviewPhin](projects/cdwv__ReviewPhin.md) | astro, fastify, pino, vitest and 1 more | 268 | 0 | 0 | 693 | 43 |
| [cellajs/cella-cli](projects/cellajs__cella-cli.md) | @aws-sdk/client-s3, playwright, tailwindcss, vite and 2 more | 652 | 0 | 0 | 740 | 10 |
| [Celo-HaiTi/celoht-backend](projects/Celo-HaiTi__celoht-backend.md) | @supabase/supabase-js, next, react, react-dom and 1 more | 124 | 0 | 0 | 235 | 82 |
| [Cereal38/rhova](projects/Cereal38__rhova.md) | next, react, react-dom, react-hook-form and 3 more | 97 | 0 | 0 | 60 | 109 |
| [cerebruminc/yates](projects/cerebruminc__yates.md) | @prisma/client, pg | 41 | 0 | 0 | 0 | 24 |
| [cerinoligutom/GraphQL-Starter](projects/cerinoligutom__GraphQL-Starter.md) | @apollo/server, cookie-parser, cors, express and 7 more | 119 | 0 | 0 | 164 | 30 |
| [CesarManzoCode/paridad](projects/CesarManzoCode__paridad.md) | react, react-dom, resend | 132 | 0 | 0 | 4 | 1 |
| [cesarwerlich/creator-intel-pipeline](projects/cesarwerlich__creator-intel-pipeline.md) | @supabase/supabase-js, axios, playwright | 16 | 0 | 0 | 11 | 4 |
| [cfahlgren1/parquet-xray](projects/cfahlgren1__parquet-xray.md) | svelte, tailwindcss, vite, vitest | 26 | 0 | 0 | 3 | 1 |
| [chad-loder/valibot-typed-regex](projects/chad-loder__valibot-typed-regex.md) | valibot | 19 | 0 | 0 | 3 | 54 |
| [Chandneeneem/auth-crud-app](projects/Chandneeneem__auth-crud-app.md) | @reduxjs/toolkit, @vitejs/plugin-react, react, react-dom and 2 more | 17 | 0 | 0 | 19 | 2 |
| [chaofanx/TripMap](projects/chaofanx__TripMap.md) | @prisma/client, @vitejs/plugin-react, better-auth, hono and 7 more | 146 | 0 | 0 | 678 | 10 |
| [chaotic-cx/chaotic-next](projects/chaotic-cx__chaotic-next.md) | @nestjs/axios, @nestjs/cache-manager, @nestjs/config, @nestjs/core and 18 more | 685 | 0 | 4 | 1,658 | 590 |
| [charlielockyer-rice/cabt-viewer](projects/charlielockyer-rice__cabt-viewer.md) | svelte, vite | 122 | 0 | 0 | 3 | 28 |
| [ChatbotXIO/chatbotx-mobile-app](projects/ChatbotXIO__chatbotx-mobile-app.md) | @tanstack/react-query, openapi-fetch, react, zustand | 373 | 0 | 0 | 461 | 53 |
| [chats-is/chats.is](projects/chats-is__chats.is.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @tanstack/react-table and 12 more | 479 | 0 | 20 | 2,305 | 613 |
| [chawinkn/quaso-grader](projects/chawinkn__quaso-grader.md) | @prisma/client, @tanstack/react-table, next, next-auth and 5 more | 112 | 0 | 0 | 370 | 81 |
| [cheerokee/vaulter_back](projects/cheerokee__vaulter_back.md) | @aws-sdk/client-s3, @nestjs/cli, @nestjs/config, @nestjs/core and 13 more | 1,026 | 0 | 0 | 4,042 | 323 |
| [chengdongqing/mishop-next](projects/chengdongqing__mishop-next.md) | drizzle-orm, mysql2, next, react and 4 more | 237 | 0 | 0 | 529 | 419 |
| [cheriot/electron-tanstack-demo](projects/cheriot__electron-tanstack-demo.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 6 more | 128 | 0 | 0 | 177 | 12 |
| [Chijex5/nextjs-commerce](projects/Chijex5__nextjs-commerce.md) | date-fns, drizzle-orm, next, next-auth and 5 more | 471 | 0 | 0 | 2,436 | 342 |
| [chikiball/cfp_web](projects/chikiball__cfp_web.md) | jose, next, openai, react and 3 more | 68 | 0 | 0 | 206 | 22 |
| [chimame/conform-to-valibot](projects/chimame__conform-to-valibot.md) | valibot | 56 | 0 | 0 | 219 | 206 |
| [ChiragS16/Ninsho-Chirag](projects/ChiragS16__Ninsho-Chirag.md) | cookie-parser, cors, express, fastify and 2 more | 190 | 0 | 0 | 54 | 20 |
| [chiragverma11/askdit](projects/chiragverma11__askdit.md) | axios, date-fns, next, next-auth and 3 more | 196 | 0 | 0 | 461 | 35 |
| [ChlorineFactory/congmiao-toolbox](projects/ChlorineFactory__congmiao-toolbox.md) | svelte, vite | 26 | 0 | 0 | 0 | 1 |
| [Chocobozzz/PeerTube](projects/Chocobozzz__PeerTube.md) | @aws-sdk/client-s3, bullmq, cookie-parser, cors and 10 more | 3,075 | 0 | 104 | 64 | 10 |
| [chorus-codes/chorus](projects/chorus-codes__chorus.md) | fastify, next, react, react-dom and 1 more | 334 | 0 | 0 | 162 | 17 |
| [chriscasper/startica](projects/chriscasper__startica.md) | @anthropic-ai/sdk, drizzle-orm, next, openai and 8 more | 495 | 0 | 0 | 1,703 | 58 |
| [ChrisDuran19/plataforma-comunicacion-inclusiva](projects/ChrisDuran19__plataforma-comunicacion-inclusiva.md) | axios, cors, jsonwebtoken, multer and 4 more | 59 | 0 | 0 | 62 | 11 |
| [chrisklop/playbook](projects/chrisklop__playbook.md) | svelte, vite | 33 | 0 | 0 | 0 | 2 |
| [Christian-dev2024/e-commerce_app](projects/Christian-dev2024__e-commerce_app.md) | axios, jose, next, react and 2 more | 107 | 0 | 0 | 199 | 24 |
| [ChristianQTs/expense-tracker](projects/ChristianQTs__expense-tracker.md) | @prisma/client, @vitejs/plugin-react, fastify, jsonwebtoken and 5 more | 38 | 0 | 0 | 43 | 8 |
| [chromaui/learnstorybook-code](projects/chromaui__learnstorybook-code.md) | @reduxjs/toolkit, playwright, react, react-dom | 22 | 0 | 0 | 13 | 10 |
| [chrona-core/chrona-module-web](projects/chrona-core__chrona-module-web.md) | @tanstack/react-query, i18next, react, react-dom and 2 more | 199 | 0 | 0 | 502 | 24 |
| [chuanghiduoc/nestjs-fastify-nx](projects/chuanghiduoc__nestjs-fastify-nx.md) | @aws-sdk/client-s3, @nestjs/bullmq, @nestjs/config, @nestjs/core and 25 more | 909 | 0 | 0 | 145 | 2 |
| [cisagov/crossfeed](projects/cisagov__crossfeed.md) | axios, cookie-parser, cors, jsonwebtoken and 1 more | 363 | 0 | 2 | 75 | 25 |
| [ciscoheat/sveltekit-superforms](projects/ciscoheat__sveltekit-superforms.md) | @sveltejs/kit, svelte, valibot, vite and 2 more | 484 | 0 | 3 | 375 | 101 |
| [CitizensFoundation/policy-synth](projects/CitizensFoundation__policy-synth.md) | @anthropic-ai/sdk, axios, bullmq, ioredis and 5 more | 914 | 0 | 1 | 81 | 62 |
| [cityssm/attendance-tracking](projects/cityssm__attendance-tracking.md) | cookie-parser, express | 388 | 0 | 0 | 164 | 18 |
| [cityssm/EMILE](projects/cityssm__EMILE.md) | cookie-parser, express, multer | 350 | 0 | 0 | 151 | 22 |
| [cityssm/lottery-licence-manager](projects/cityssm__lottery-licence-manager.md) | cookie-parser, express | 539 | 0 | 0 | 226 | 12 |
| [CivicTechWR/accessible-housing-portal](projects/CivicTechWR__accessible-housing-portal.md) | @tanstack/react-query, @testing-library/react, better-auth, date-fns and 9 more | 392 | 0 | 0 | 1,187 | 120 |
| [cjy93/ThreadMap](projects/cjy93__ThreadMap.md) | @aws-sdk/client-s3, better-auth, drizzle-orm, next and 8 more | 209 | 0 | 0 | 703 | 251 |
| [ckant/codemirror-markdown-tables](projects/ckant__codemirror-markdown-tables.md) | svelte | 202 | 0 | 0 | 1 | 2 |
| [ckt1031/obsidian-wordwise-plugin](projects/ckt1031__obsidian-wordwise-plugin.md) | ai, valibot, vite | 62 | 0 | 0 | 44 | 71 |
| [clansty/Q2TG](projects/clansty__Q2TG.md) | axios, date-fns, elysia, vue | 100 | 0 | 0 | 11 | 10 |
| [classmoji/classmoji](projects/classmoji__classmoji.md) | @aws-sdk/client-s3, @prisma/client, @sentry/node, ai and 18 more | 3,663 | 0 | 0 | 9,372 | 350 |
| [claude-dev-suite/claude-dev-suite](projects/claude-dev-suite__claude-dev-suite.md) | @testing-library/react, @testing-library/user-event, @vitejs/plugin-react, cors and 9 more | 1,043 | 0 | 3 | 4,585 | 107 |
| [ClaudioRibeiro2023/aero-template-base](projects/ClaudioRibeiro2023__aero-template-base.md) | @supabase/supabase-js, @tanstack/react-query, @testing-library/user-event, react-hook-form | 870 | 0 | 0 | 318 | 53 |
| [clearlydefined/service](projects/clearlydefined__service.md) | axios, cookie-parser, cors, express and 2 more | 197 | 0 | 0 | 32 | 96 |
| [cleclair-sudo/outline-main](projects/cleclair-sudo__outline-main.md) | @aws-sdk/client-s3, @vitejs/plugin-react, jsonwebtoken, nodemailer and 7 more | 2,519 | 0 | 1 | 1,007 | 43 |
| [clementguillot/graphoenix](projects/clementguillot__graphoenix.md) | nuxt, tailwindcss, vue, zod | 26 | 0 | 0 | 0 | 0 |
| [cliftonc/drizzle-cube](projects/cliftonc__drizzle-cube.md) | @anthropic-ai/sdk, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 18 more | 1,268 | 0 | 5 | 21,088 | 336 |
| [clotairedamy/artelieragency](projects/clotairedamy__artelieragency.md) | nuxt, vue | 42 | 0 | 0 | 2 | 1 |
| [Cloud-Native-Convivo/bff](projects/Cloud-Native-Convivo__bff.md) | @nestjs/axios, @nestjs/cli, @nestjs/config, @nestjs/core and 8 more | 63 | 0 | 0 | 142 | 77 |
| [cloudflare/vinext](projects/cloudflare__vinext.md) | @vitejs/plugin-react, date-fns, drizzle-orm, next and 7 more | 7,092 | 0 | 0 | 1,880 | 370 |
| [CloudNativeEntrepreneur/web3auth-service](projects/CloudNativeEntrepreneur__web3auth-service.md) | cors, pg, sequelize | 14 | 0 | 0 | 0 | 0 |
| [cloudwalkerfre/MDIO](projects/cloudwalkerfre__MDIO.md) | react, react-dom | 143 | 0 | 0 | 181 | 56 |
| [clownware/astro-performance-starter](projects/clownware__astro-performance-starter.md) | astro, tailwindcss | 142 | 0 | 0 | 19 | 1 |
| [club-1/webdav-drive](projects/club-1__webdav-drive.md) | svelte | 21 | 0 | 0 | 1 | 1 |
| [Cluster-Taek/create-next-claude-app](projects/Cluster-Taek__create-next-claude-app.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, next and 7 more | 103 | 0 | 0 | 158 | 29 |
| [CNSeniorious000/free-chat](projects/CNSeniorious000__free-chat.md) | astro, svelte, vite | 50 | 0 | 0 | 1 | 0 |
| [Co-Fism/O-API](projects/Co-Fism__O-API.md) | @aws-sdk/client-s3, @nestjs/cache-manager, @nestjs/config, @nestjs/core and 16 more | 606 | 0 | 1 | 1,080 | 420 |
| [cobaltcore-dev/aurora-dashboard](projects/cobaltcore-dev__aurora-dashboard.md) | @aws-sdk/client-s3, @tanstack/react-form, @tanstack/react-query, @tanstack/react-router and 9 more | 1,041 | 0 | 0 | 18,422 | 475 |
| [cobanov/autocut](projects/cobanov__autocut.md) | svelte | 8 | 0 | 0 | 0 | 1 |
| [Code-Hex/graphql-codegen-typescript-validation-schema](projects/Code-Hex__graphql-codegen-typescript-validation-schema.md) | graphql, valibot, vitest, yup and 1 more | 34 | 0 | 0 | 105 | 50 |
| [CodeCompasss/campus-student-app](projects/CodeCompasss__campus-student-app.md) | @testing-library/react, date-fns, next, pg and 2 more | 189 | 0 | 0 | 202 | 240 |
| [codefrydev/JsonPlayground](projects/codefrydev__JsonPlayground.md) | @tanstack/react-query, @testing-library/react, jose, react-hook-form | 155 | 0 | 0 | 5 | 4 |
| [Codeinwp/woocommerce-product-addon](projects/Codeinwp__woocommerce-product-addon.md) | @tanstack/react-form | 257 | 0 | 0 | 2 | 1 |
| [Codennnn/Green-Wall](projects/Codennnn__Green-Wall.md) | @tanstack/react-query, ai, better-auth, next and 4 more | 216 | 0 | 0 | 261 | 221 |
| [coder/code-server](projects/coder__code-server.md) | cookie-parser, express, i18next, playwright | 90 | 0 | 0 | 32 | 0 |
| [codersaadi/turborepo-shadcn](projects/codersaadi__turborepo-shadcn.md) | @aws-sdk/client-s3, @tanstack/react-query, @trpc/server, date-fns and 6 more | 260 | 0 | 0 | 297 | 104 |
| [codewpurpose/new_cwp](projects/codewpurpose__new_cwp.md) | @clerk/nextjs, @supabase/supabase-js, next, react and 3 more | 618 | 0 | 0 | 801 | 160 |
| [COG-GTM/sentry-GHSL-2025-130](projects/COG-GTM__sentry-GHSL-2025-130.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, react and 1 more | 8,377 | 0 | 0 | 18,821 | 132 |
| [cogitator-ai/Cogitator-AI](projects/cogitator-ai__Cogitator-AI.md) | ai, bullmq, express, fastify and 14 more | 3,134 | 0 | 0 | 10,045 | 524 |
| [Cognipeer/console](projects/Cognipeer__console.md) | @aws-sdk/client-s3, @tanstack/react-query, axios, fastify and 7 more | 3,676 | 0 | 0 | 5,654 | 131 |
| [coldsmirk/rust-web-starter](projects/coldsmirk__rust-web-starter.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, axios and 3 more | 44 | 0 | 0 | 42 | 5 |
| [colombia-evaluadora/front_colombia_evaluadora](projects/colombia-evaluadora__front_colombia_evaluadora.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @vitejs/plugin-react and 8 more | 1,269 | 0 | 2 | 3,367 | 517 |
| [come25136/loutrejs](projects/come25136__loutrejs.md) | @prisma/client, drizzle-orm, graphql, next and 6 more | 651 | 0 | 2 | 780 | 47 |
| [comfy-addons/comfy-station](projects/comfy-addons__comfy-station.md) |  | 270 | 0 | 0 | 0 | 0 |
| [commercefull/platform](projects/commercefull__platform.md) | @apollo/server, @aws-sdk/client-s3, axios, cors and 11 more | 3,695 | 0 | 0 | 1,345 | 275 |
| [components-web-app/cwa-nuxt-module](projects/components-web-app__cwa-nuxt-module.md) | nuxt, tailwindcss, vitest, vue | 1,078 | 0 | 0 | 4,216 | 76 |
| [compute-toys/compute.toys](projects/compute-toys__compute.toys.md) | @supabase/supabase-js, next, react, react-dom | 96 | 0 | 0 | 117 | 114 |
| [comvi-io/comvi-js](projects/comvi-io__comvi-js.md) | @testing-library/react, @vitejs/plugin-react, i18next, next and 10 more | 1,852 | 0 | 3 | 3,336 | 664 |
| [conao3/ts-apollo-server-integration-hono](projects/conao3__ts-apollo-server-integration-hono.md) | @apollo/server, graphql, hono | 7 | 0 | 0 | 245 | 17 |
| [conference-hall/conference-hall](projects/conference-hall__conference-hall.md) | @aws-sdk/client-s3, @prisma/client, better-auth, bullmq and 14 more | 950 | 0 | 0 | 867 | 224 |
| [Connectum-Framework/connectum](projects/Connectum-Framework__connectum.md) | ioredis, jose, zod | 833 | 0 | 0 | 104 | 118 |
| [connorshea/mergers-and-acquisitions](projects/connorshea__mergers-and-acquisitions.md) | @anthropic-ai/sdk, @vitejs/plugin-react, drizzle-orm, hono and 3 more | 168 | 0 | 0 | 833 | 39 |
| [connorshea/wikidata-discographer](projects/connorshea__wikidata-discographer.md) | @vitejs/plugin-react, drizzle-orm, mysql2, react and 1 more | 123 | 0 | 0 | 443 | 13 |
| [context-dot-dev/webdog](projects/context-dot-dev__webdog.md) | better-auth, drizzle-orm, next, pg and 2 more | 133 | 0 | 0 | 260 | 64 |
| [context-labs/HALO](projects/context-labs__HALO.md) | @tanstack/react-query, @tanstack/react-router, @trpc/server, @vitejs/plugin-react and 7 more | 238 | 0 | 0 | 711 | 46 |
| [conversa-projeto/conversa](projects/conversa-projeto__conversa.md) | elysia | 76 | 0 | 0 | 0 | 0 |
| [cookiebiteorders-stack/cookie-bite](projects/cookiebiteorders-stack__cookie-bite.md) | @supabase/supabase-js, @testing-library/react, @testing-library/user-event, date-fns and 8 more | 1,467 | 0 | 0 | 2,698 | 2,778 |
| [cookieyes/cookieyes](projects/cookieyes__cookieyes.md) | @tanstack/react-router, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 11 more | 1,113 | 0 | 0 | 1,608 | 242 |
| [cool-team-official/cool-uni](projects/cool-team-official__cool-uni.md) | vue | 46 | 0 | 0 | 13 | 4 |
| [CoolestProjectsBelgium/mono](projects/CoolestProjectsBelgium__mono.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/jwt and 20 more | 596 | 0 | 0 | 631 | 604 |
| [CoorenLabs/CoorenLabs](projects/CoorenLabs__CoorenLabs.md) | elysia | 120 | 0 | 0 | 0 | 1 |
| [core-marine-dev/devices](projects/core-marine-dev__devices.md) | valibot, vite, vitest | 275 | 0 | 0 | 38 | 43 |
| [CorgiCorner/bisibility](projects/CorgiCorner__bisibility.md) | @prisma/client, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 13 more | 11,075 | 0 | 0 | 30,433 | 6,630 |
| [corruptmods/SeerrAI](projects/corruptmods__SeerrAI.md) | axios, cookie-parser, express, next and 8 more | 2,049 | 0 | 0 | 4,935 | 1,311 |
| [cortexapps/engrams](projects/cortexapps__engrams.md) | @tanstack/react-query, @tanstack/react-router, @tanstack/react-table, @testing-library/react and 17 more | 1,230 | 0 | 0 | 5,721 | 107 |
| [CorySanin/seance](projects/CorySanin__seance.md) | express, nodemailer | 4 | 0 | 0 | 10 | 15 |
| [cossistantcom/cossistant](projects/cossistantcom__cossistant.md) | @aws-sdk/client-s3, @tanstack/react-query, @trpc/server, better-auth and 14 more | 1,915 | 0 | 0 | 3,919 | 1,533 |
| [costfluent/costfluent-typescript](projects/costfluent__costfluent-typescript.md) | openapi-fetch | 16 | 0 | 0 | 8 | 1 |
| [costinghub/costinghub_app2026](projects/costinghub__costinghub_app2026.md) | @supabase/supabase-js, express, pg | 307 | 0 | 0 | 26 | 21 |
| [CourtHive/courthive-hiveid](projects/CourtHive__courthive-hiveid.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/jwt and 7 more | 102 | 0 | 0 | 245 | 372 |
| [CQ-Fabrication/stl-shelf](projects/CQ-Fabrication__stl-shelf.md) | @aws-sdk/client-s3, @tanstack/react-form, @tanstack/react-query, @tanstack/react-router and 8 more | 448 | 0 | 0 | 1,066 | 66 |
| [CraigChat/craig](projects/CraigChat__craig.md) | @sentry/node, @sveltejs/kit, fastify, i18next and 8 more | 262 | 0 | 0 | 150 | 55 |
| [CRAJKUMARSINGH/PREET_ENGLISH](projects/CRAJKUMARSINGH__PREET_ENGLISH.md) | @supabase/supabase-js, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 4 more | 899 | 0 | 0 | 796 | 48 |
| [CrashBytes/ByteSizedExamples](projects/CrashBytes__ByteSizedExamples.md) | @testing-library/react, @testing-library/user-event, @vitejs/plugin-react, cors and 10 more | 360 | 0 | 0 | 348 | 8 |
| [CrawlerCode/redmine-time-tracking](projects/CrawlerCode__redmine-time-tracking.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @vitejs/plugin-react and 7 more | 178 | 0 | 0 | 252 | 152 |
| [crazeddd/leaderboard](projects/crazeddd__leaderboard.md) | cors, express, jsonwebtoken | 8 | 0 | 0 | 17 | 8 |
| [cresb-49/Proyecto1-SoftwareAvanzado-Front](projects/cresb-49__Proyecto1-SoftwareAvanzado-Front.md) | nuxt, tailwindcss, vue | 18 | 0 | 0 | 4 | 0 |
| [cresume87-spec/cvresume](projects/cresume87-spec__cvresume.md) |  | 160 | 0 | 0 | 0 | 0 |
| [cristian-boaventura/HidraControl](projects/cristian-boaventura__HidraControl.md) | @supabase/supabase-js | 14 | 0 | 0 | 1 | 2 |
| [cristiandrei1234/google-ads-mcp](projects/cristiandrei1234__google-ads-mcp.md) | @prisma/client, axios, better-auth, cookie-parser and 9 more | 181 | 0 | 0 | 901 | 15 |
| [crobinson42/hexok](projects/crobinson42__hexok.md) | astro, ioredis, jose, redis and 3 more | 405 | 0 | 0 | 251 | 400 |
| [croissantsam/croissant-electron](projects/croissantsam__croissant-electron.md) | @tanstack/react-form, @tanstack/react-router, @vitejs/plugin-react, date-fns and 5 more | 77 | 0 | 0 | 56 | 3 |
| [crosslink-ch/thechat](projects/crosslink-ch__thechat.md) | @aws-sdk/client-s3, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 12 more | 729 | 0 | 0 | 6,126 | 98 |
| [crouchingtiger10135/Mercant-Pre-MCM](projects/crouchingtiger10135__Mercant-Pre-MCM.md) | axios, cookie-parser, pg, react and 3 more | 30 | 0 | 0 | 169 | 3 |
| [CryptoSodi/whatsapp-otp-api](projects/CryptoSodi__whatsapp-otp-api.md) | fastify | 18 | 0 | 0 | 6 | 19 |
| [CSenshi/nestjs-redis](projects/CSenshi__nestjs-redis.md) | @nestjs/config, @nestjs/core, @nestjs/microservices, @nestjs/terminus and 6 more | 93 | 0 | 0 | 43 | 20 |
| [cuzknothz/instagram-nuxt3](projects/cuzknothz__instagram-nuxt3.md) | axios, jsonwebtoken, next-auth, rxjs and 1 more | 149 | 0 | 0 | 3 | 0 |
| [CybeDefend/cybedefend](projects/CybeDefend__cybedefend.md) | @aws-sdk/client-s3, @nestjs/axios, @nestjs/bullmq, @nestjs/cli and 24 more | 4,092 | 0 | 6 | 13,495 | 4,922 |
| [Cydonian10/template-nestjs-cqrs](projects/Cydonian10__template-nestjs-cqrs.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/cqrs and 10 more | 57 | 0 | 0 | 193 | 83 |
| [CygnusNetworks/tiqora](projects/CygnusNetworks__tiqora.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, react and 1 more | 1,552 | 0 | 0 | 15,436 | 518 |
| [CyranoB/mtl-gourmet-burger](projects/CyranoB__mtl-gourmet-burger.md) | next, react, react-dom, resend | 105 | 0 | 0 | 169 | 21 |
| [cyxou/firefly-iii-telegram-bot](projects/cyxou__firefly-iii-telegram-bot.md) | axios, ioredis, pino, valibot and 1 more | 380 | 0 | 0 | 16 | 21 |
| [d3xeldev/SkyShare-API](projects/d3xeldev__SkyShare-API.md) | fastify, jsonwebtoken, pg | 10 | 0 | 10 | 96 | 21 |
| [daanvangeloven/nuxt-realtime](projects/daanvangeloven__nuxt-realtime.md) | ioredis, nuxt, socket.io, tailwindcss and 1 more | 73 | 0 | 0 | 176 | 39 |
| [daetojecactus/report-daily](projects/daetojecactus__report-daily.md) | @anthropic-ai/sdk, @nestjs/bullmq, @nestjs/cli, @nestjs/config and 14 more | 510 | 0 | 0 | 384 | 43 |
| [Dahkenangnon/Parako.ID](projects/Dahkenangnon__Parako.ID.md) | @aws-sdk/client-s3, @prisma/client, cookie-parser, cors and 11 more | 1,268 | 0 | 0 | 2,049 | 620 |
| [Dailton-Bastos/note-taking-app](projects/Dailton-Bastos__note-taking-app.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/swagger and 12 more | 93 | 0 | 0 | 376 | 77 |
| [DaInfLoop/slack-osu-bot](projects/DaInfLoop__slack-osu-bot.md) | express | 16 | 0 | 0 | 1 | 1 |
| [danfry1/bonsai-js](projects/danfry1__bonsai-js.md) | pg, valibot, zod | 155 | 0 | 0 | 100 | 50 |
| [Danielchipilica43/vercel-pensador](projects/Danielchipilica43__vercel-pensador.md) | @prisma/client, date-fns, jsonwebtoken, next and 7 more | 135 | 0 | 0 | 398 | 191 |
| [DanielMaranhao/conrod-backend](projects/DanielMaranhao__conrod-backend.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/jwt and 17 more | 200 | 0 | 0 | 398 | 171 |
| [danielraab/time-data-tracker](projects/danielraab__time-data-tracker.md) | better-auth, date-fns, next, nodemailer and 4 more | 103 | 0 | 0 | 216 | 20 |
| [Daniyal00001/Skill-Bridge-backend](projects/Daniyal00001__Skill-Bridge-backend.md) | axios, cookie-parser, cors, express and 6 more | 115 | 0 | 6 | 336 | 64 |
| [Danny7d/MailDesk](projects/Danny7d__MailDesk.md) | drizzle-orm, fastify, next, next-auth and 7 more | 84 | 0 | 0 | 169 | 50 |
| [Danutu89/sedux](projects/Danutu89__sedux.md) |  | 30 | 0 | 0 | 0 | 0 |
| [darakuneko/gpk_fwbuilder](projects/darakuneko__gpk_fwbuilder.md) | @vitejs/plugin-react, axios, react, react-dom and 1 more | 47 | 0 | 0 | 76 | 6 |
| [dargmuesli/creal](projects/dargmuesli__creal.md) | @aws-sdk/client-s3, graphql, tailwindcss, vue | 48 | 0 | 0 | 3 | 6 |
| [darisgrokbot-cloud/schema-form](projects/darisgrokbot-cloud__schema-form.md) | nuxt, valibot, vitest, zod | 52 | 0 | 0 | 23 | 4 |
| [DASPRiD/mikro-orm-temporal](projects/DASPRiD__mikro-orm-temporal.md) | @mikro-orm/core, @mikro-orm/postgresql | 20 | 0 | 0 | 17 | 0 |
| [DataDog/browser-sdk](projects/DataDog__browser-sdk.md) | @tanstack/react-router, @vitejs/plugin-react, cors, express and 9 more | 1,284 | 0 | 0 | 994 | 14 |
| [DataDog/juice-shop](projects/DataDog__juice-shop.md) | cookie-parser, cors, mysql2, sequelize | 517 | 0 | 2 | 9 | 5 |
| [datahax/amagen](projects/datahax__amagen.md) | express | 3 | 0 | 0 | 3 | 4 |
| [datasektionen/damm2](projects/datasektionen__damm2.md) | @aws-sdk/client-s3, @vitejs/plugin-react, cors, express and 4 more | 138 | 0 | 0 | 179 | 74 |
| [DavideCarvalho/adonis-agora-durable](projects/DavideCarvalho__adonis-agora-durable.md) | @tanstack/react-query, @testing-library/react, @vitejs/plugin-react, bullmq and 11 more | 964 | 0 | 0 | 1,495 | 108 |
| [DavideCarvalho/adonis-agora-resilience](projects/DavideCarvalho__adonis-agora-resilience.md) | ioredis, mysql2, pg, vitest | 109 | 0 | 0 | 27 | 0 |
| [DavideCarvalho/nestjs-agent](projects/DavideCarvalho__nestjs-agent.md) | @mikro-orm/core, @mikro-orm/nestjs, @mikro-orm/postgresql, @nestjs/core and 21 more | 1,373 | 0 | 4 | 4,256 | 273 |
| [DavideCarvalho/nestjs-durable](projects/DavideCarvalho__nestjs-durable.md) | @mikro-orm/core, @mikro-orm/postgresql, @nestjs/core, @nestjs/event-emitter and 22 more | 988 | 0 | 0 | 1,742 | 303 |
| [dawsbot/eth-labels](projects/dawsbot__eth-labels.md) | elysia | 61 | 0 | 0 | 0 | 0 |
| [dbildungsplattform/dbildungs-iam-server](projects/dbildungsplattform__dbildungs-iam-server.md) | @mikro-orm/core, @mikro-orm/nestjs, @mikro-orm/postgresql, axios and 5 more | 1,646 | 0 | 0 | 1,032 | 216 |
| [DeadWaveWave/opencove](projects/DeadWaveWave__opencove.md) | @testing-library/react, @vitejs/plugin-react, drizzle-orm, react and 5 more | 5,944 | 0 | 0 | 9,806 | 41 |
| [DEEPANSHU-KUSHWAHA/cyber-law](projects/DEEPANSHU-KUSHWAHA__cyber-law.md) | drizzle-orm, next, pg, react and 2 more | 209 | 0 | 0 | 193 | 6 |
| [DeepanshuOP/FillScore](projects/DeepanshuOP__FillScore.md) | @sentry/node, axios, cookie-parser, cors and 10 more | 1,031 | 0 | 10 | 5,343 | 307 |
| [deepnovacore/NovaPersonalAgent](projects/deepnovacore__NovaPersonalAgent.md) | @testing-library/react, @testing-library/user-event, jose, pg and 4 more | 1,837 | 0 | 0 | 5,071 | 206 |
| [defaultkavy/danbooru-viewer](projects/defaultkavy__danbooru-viewer.md) | elysia | 40 | 0 | 0 | 0 | 0 |
| [dehypnosis/moleculer-api](projects/dehypnosis__moleculer-api.md) | cookie-parser, cors | 280 | 0 | 0 | 4 | 6 |
| [delf-08/ToDoProject-NLayer-ExpressRouting](projects/delf-08__ToDoProject-NLayer-ExpressRouting.md) | jsonwebtoken, pg, sequelize, supertest and 1 more | 40 | 0 | 0 | 27 | 1 |
| [demogxp-mig/nest](projects/demogxp-mig__nest.md) | @nestjs/core, @nestjs/platform-fastify, cors, express and 11 more | 1,914 | 0 | 35 | 5,645 | 22 |
| [DenisSergeevitch/chatgpt-portal](projects/DenisSergeevitch__chatgpt-portal.md) | playwright | 16 | 0 | 0 | 1 | 0 |
| [dennerparreiras/lifewatch](projects/dennerparreiras__lifewatch.md) | @testing-library/react, @testing-library/user-event, date-fns, tailwindcss and 1 more | 23 | 0 | 0 | 21 | 1 |
| [DestinyItemManager/DIM](projects/DestinyItemManager__DIM.md) | @testing-library/react, i18next, react, react-dom and 1 more | 861 | 0 | 0 | 657 | 8 |
| [dev-enoch/relay](projects/dev-enoch__relay.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/config, @nestjs/core and 9 more | 31 | 0 | 0 | 91 | 51 |
| [DevAbdelrahmanSayed/rest-vs-graphql-nestjs](projects/DevAbdelrahmanSayed__rest-vs-graphql-nestjs.md) | @nestjs/cache-manager, @nestjs/cli, @nestjs/core, @nestjs/graphql and 5 more | 24 | 0 | 0 | 197 | 23 |
| [develmts/boulangerie](projects/develmts__boulangerie.md) | nuxt, vue | 45 | 0 | 0 | 9 | 1 |
| [DeveloperMonirBD/prisma-blog-client](projects/DeveloperMonirBD__prisma-blog-client.md) | @tanstack/react-form, @tanstack/react-query, better-auth, next and 4 more | 93 | 0 | 0 | 187 | 17 |
| [developerpvg-dev/Pure-vedic-gems](projects/developerpvg-dev__Pure-vedic-gems.md) | @aws-sdk/client-s3, @supabase/supabase-js, ai, date-fns and 8 more | 1,244 | 0 | 0 | 4,861 | 4,066 |
| [Developits/PaperOffice](projects/Developits__PaperOffice.md) | pg, pg-boss, vitest, zod | 201 | 0 | 0 | 473 | 414 |
| [devjohnsonmwangi/wakili-app-client](projects/devjohnsonmwangi__wakili-app-client.md) | @reduxjs/toolkit, axios, react-hook-form, yup | 81 | 0 | 0 | 78 | 20 |
| [Dexbooru/dexbooru-web](projects/Dexbooru__dexbooru-web.md) | @aws-sdk/client-s3, @prisma/client, @sveltejs/kit, jsonwebtoken and 7 more | 678 | 0 | 0 | 651 | 43 |
| [dhatzipouflis/game-library-api](projects/dhatzipouflis__game-library-api.md) | @nestjs/axios, @nestjs/cache-manager, @nestjs/cli, @nestjs/config and 15 more | 91 | 0 | 0 | 287 | 107 |
| [DidoMarchet/vue-3-supabase](projects/DidoMarchet__vue-3-supabase.md) |  | 5 | 0 | 0 | 0 | 0 |
| [Diego-HC/SintoCheck-Backend](projects/Diego-HC__SintoCheck-Backend.md) | jsonwebtoken | 3 | 0 | 0 | 7 | 9 |
| [DiegoIpaez/pr-review-pulse](projects/DiegoIpaez__pr-review-pulse.md) | @prisma/client, @tanstack/react-query, axios, date-fns and 8 more | 146 | 0 | 0 | 353 | 37 |
| [DiegoMD4/finance_tracking](projects/DiegoMD4__finance_tracking.md) | @testing-library/react, @testing-library/user-event, @vitejs/plugin-react, date-fns and 8 more | 204 | 0 | 0 | 1,111 | 37 |
| [DIG-Network/dig-chrome-extension](projects/DIG-Network__dig-chrome-extension.md) | @reduxjs/toolkit, @testing-library/react, @testing-library/user-event | 713 | 0 | 0 | 1,187 | 6 |
| [DigiNodes/truthbounty-api](projects/DigiNodes__truthbounty-api.md) | @nestjs/axios, @nestjs/bullmq, @nestjs/cli, @nestjs/config and 21 more | 1,330 | 0 | 5 | 587 | 1,703 |
| [DigitalGuards/myqrlwallet-backend](projects/DigitalGuards__myqrlwallet-backend.md) | axios, cors, express, pino and 2 more | 53 | 0 | 0 | 28 | 10 |
| [DigitalHerencia/FleetFusion](projects/DigitalHerencia__FleetFusion.md) | @clerk/nextjs, @prisma/client, @tanstack/react-table, date-fns and 6 more | 521 | 0 | 0 | 1,228 | 43 |
| [dimension-studios-inc/better-bull-board](projects/dimension-studios-inc__better-bull-board.md) | @tanstack/react-query, bullmq, date-fns, drizzle-orm and 9 more | 315 | 0 | 0 | 996 | 192 |
| [DimitriGilbert/AI-Gents](projects/DimitriGilbert__AI-Gents.md) | @tanstack/react-form, date-fns, next, react and 4 more | 82 | 0 | 0 | 233 | 6 |
| [DimitriGilbert/LiteChat](projects/DimitriGilbert__LiteChat.md) | @tanstack/react-form, date-fns, react, react-dom and 3 more | 484 | 0 | 0 | 1,213 | 62 |
| [Dipsii1/absensi_sekolah](projects/Dipsii1__absensi_sekolah.md) | axios, bullmq, cookie-parser, cors and 4 more | 64 | 0 | 0 | 127 | 52 |
| [DishIs/fce-backend](projects/DishIs__fce-backend.md) | axios, cors, date-fns, express and 2 more | 72 | 0 | 0 | 58 | 40 |
| [div0ky/doxajs](projects/div0ky__doxajs.md) | astro, drizzle-orm, next, pg and 6 more | 315 | 0 | 0 | 389 | 1,273 |
| [Divinity-Labs/Lens](projects/Divinity-Labs__Lens.md) | fastify, openapi-fetch, pg, zod | 456 | 0 | 0 | 351 | 685 |
| [DoctorBracewell/mixer](projects/DoctorBracewell__mixer.md) | svelte | 8 | 0 | 0 | 0 | 1 |
| [Dokploy/dokploy](projects/Dokploy__dokploy.md) | @tanstack/react-query, @tanstack/react-router, @trpc/server, @vitejs/plugin-react and 11 more | 1,281 | 0 | 0 | 6,446 | 1,220 |
| [DontBeAlarmed/startpoint-cn](projects/DontBeAlarmed__startpoint-cn.md) | @tanstack/react-query, fastify, pg | 1,719 | 0 | 0 | 365 | 24 |
| [doocs/md](projects/doocs__md.md) | @aws-sdk/client-s3, express, hono, multer and 5 more | 587 | 0 | 0 | 153 | 12 |
| [dotpm/obsidian-pm](projects/dotpm__obsidian-pm.md) | hono, valibot, vitest | 238 | 0 | 0 | 45 | 86 |
| [doxa-innovations/doxa_plc_main_website](projects/doxa-innovations__doxa_plc_main_website.md) | next, nodemailer, react, react-dom and 3 more | 286 | 0 | 1 | 259 | 27 |
| [Draculabo/AntigravityManager](projects/Draculabo__AntigravityManager.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, @testing-library/user-event and 11 more | 2,472 | 0 | 0 | 6,959 | 200 |
| [Draggable/openrows](projects/Draggable__openrows.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, @testing-library/user-event and 12 more | 1,196 | 0 | 0 | 4,993 | 963 |
| [DrDustinEdwards/foxhound](projects/DrDustinEdwards__foxhound.md) | better-auth, drizzle-orm, playwright, react and 5 more | 1,111 | 0 | 0 | 1,386 | 176 |
| [DrewRidley/surrealguard](projects/DrewRidley__surrealguard.md) | svelte, tailwindcss | 86 | 0 | 0 | 0 | 0 |
| [Drishti-Rawat/codevector](projects/Drishti-Rawat__codevector.md) | cors, pg | 7 | 0 | 1 | 9 | 4 |
| [DrWrytaker/Library-Management-System-](projects/DrWrytaker__Library-Management-System-.md) | cors, ioredis, jsonwebtoken, mysql2 and 1 more | 44 | 0 | 0 | 25 | 4 |
| [dsaltares/finlight-electron](projects/dsaltares__finlight-electron.md) | @tanstack/react-query, @trpc/server, react-hook-form | 190 | 0 | 0 | 96 | 4 |
| [DSSD-Madison/oa-madison-2024](projects/DSSD-Madison__oa-madison-2024.md) | yup | 1 | 0 | 0 | 0 | 1 |
| [dstmrk/prezzi-carburante](projects/dstmrk__prezzi-carburante.md) | @tanstack/react-query, @vitejs/plugin-react, cors, express and 6 more | 73 | 0 | 0 | 233 | 8 |
| [dtschust/drews-little-helpers](projects/dtschust__drews-little-helpers.md) | fastify | 37 | 0 | 0 | 1 | 0 |
| [DUCAT-UNIT/unit-cashu-mint](projects/DUCAT-UNIT__unit-cashu-mint.md) | fastify, pg | 125 | 0 | 0 | 4 | 50 |
| [dusansimic/kako-pomoci](projects/dusansimic__kako-pomoci.md) | @tanstack/react-form, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 12 more | 186 | 0 | 0 | 1,059 | 15 |
| [Dushant-A-Banpurkar/ai-based-interview](projects/Dushant-A-Banpurkar__ai-based-interview.md) | @aws-sdk/client-s3, @reduxjs/toolkit, @tanstack/react-query, axios and 13 more | 92 | 0 | 0 | 228 | 78 |
| [dydals3440/korean-account](projects/dydals3440__korean-account.md) | valibot, vite, vitest, yup and 1 more | 171 | 0 | 0 | 30 | 21 |
| [DylanSolarteR/sigue-tu-cobro](projects/DylanSolarteR__sigue-tu-cobro.md) | @clerk/nextjs, @tanstack/react-query, @testing-library/react, @trpc/server and 8 more | 175 | 0 | 1 | 808 | 75 |
| [dyrector-io/dyrectorio](projects/dyrector-io__dyrectorio.md) | @nestjs/axios, @nestjs/cache-manager, @nestjs/cli, @nestjs/config and 18 more | 749 | 0 | 0 | 363 | 62 |
| [e-Learning-by-SSE/nm-self-learning](projects/e-Learning-by-SSE__nm-self-learning.md) | @aws-sdk/client-s3, @prisma/client, @tanstack/react-query, @testing-library/react and 12 more | 963 | 0 | 1 | 2,669 | 168 |
| [eastlondoner/mineflare](projects/eastlondoner__mineflare.md) | elysia | 39 | 0 | 0 | 0 | 0 |
| [ECH-ExcellenceCoachingHub/muzikax](projects/ECH-ExcellenceCoachingHub__muzikax.md) | @aws-sdk/client-s3, axios, cors, jsonwebtoken and 6 more | 571 | 0 | 0 | 978 | 78 |
| [EdenServer/eden-web](projects/EdenServer__eden-web.md) | axios, express, jsonwebtoken, mysql2 | 86 | 0 | 0 | 59 | 15 |
| [Edmounds/robviz](projects/Edmounds__robviz.md) | @vitejs/plugin-react, react, react-dom, vite and 1 more | 101 | 0 | 0 | 389 | 35 |
| [EduardoEB3/url-shortener-pro](projects/EduardoEB3__url-shortener-pro.md) | express, helmet, mongoose, supertest | 24 | 0 | 0 | 105 | 6 |
| [EduardvonBriesen/colab-dreamer-landing-page](projects/EduardvonBriesen__colab-dreamer-landing-page.md) | astro, tailwindcss | 5 | 0 | 0 | 4 | 3 |
| [educational-game-project/game-admin-panel](projects/educational-game-project__game-admin-panel.md) |  | 97 | 0 | 0 | 0 | 0 |
| [edwinedjokpa/flixershop-api](projects/edwinedjokpa__flixershop-api.md) | @nestjs/cache-manager, @nestjs/cli, @nestjs/config, @nestjs/core and 8 more | 216 | 0 | 2 | 411 | 137 |
| [EERamos/spendguard](projects/EERamos__spendguard.md) | fastify, vitest, zod | 35 | 0 | 0 | 138 | 57 |
| [Effect-TS/effect](projects/Effect-TS__effect.md) | @testing-library/react, jose, mysql2, nodemailer and 10 more | 3,557 | 0 | 0 | 200 | 77 |
| [eggai-tech/xstreamq-ts](projects/eggai-tech__xstreamq-ts.md) | ioredis, zod | 53 | 0 | 0 | 24 | 24 |
| [EhTagTranslation/Editor](projects/EhTagTranslation__Editor.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/platform-fastify and 9 more | 131 | 0 | 7 | 361 | 42 |
| [eigenweltlabs/legaloss](projects/eigenweltlabs__legaloss.md) | @clerk/nextjs, drizzle-orm, next, react and 2 more | 102 | 0 | 1 | 565 | 66 |
| [EinKRieGeR/VortexLib](projects/EinKRieGeR__VortexLib.md) | drizzle-orm, nuxt, vue | 39 | 0 | 0 | 9 | 0 |
| [el-djalalov/web-scrape](projects/el-djalalov__web-scrape.md) | @prisma/client, @tanstack/react-query, next, pg and 3 more | 217 | 0 | 0 | 485 | 17 |
| [elaheabdali/nova-admin-new](projects/elaheabdali__nova-admin-new.md) | @reduxjs/toolkit, axios, react, react-dom and 1 more | 35 | 0 | 0 | 54 | 4 |
| [ElAmir-Mansour/Marco-Polo](projects/ElAmir-Mansour__Marco-Polo.md) | drizzle-orm, next, pg, react and 2 more | 66 | 0 | 0 | 223 | 65 |
| [elderengineer/pg-workflow](projects/elderengineer__pg-workflow.md) | pg, pg-boss | 25 | 0 | 0 | 29 | 0 |
| [electerious/Ackee](projects/electerious__Ackee.md) | @apollo/server, date-fns, express, graphql and 4 more | 358 | 0 | 0 | 566 | 40 |
| [elirc/weatherdesk](projects/elirc__weatherdesk.md) | @aws-sdk/client-s3, @tanstack/react-table, better-auth, date-fns and 10 more | 358 | 0 | 0 | 1,462 | 136 |
| [Elisialaws/Elisialaws.github.io](projects/Elisialaws__Elisialaws.github.io.md) | svelte | 46 | 0 | 0 | 0 | 0 |
| [EllenMusik/sudoku_backend](projects/EllenMusik__sudoku_backend.md) | fastify | 1 | 0 | 0 | 13 | 10 |
| [EloSdev/lab-react](projects/EloSdev__lab-react.md) | @tanstack/react-form, @tanstack/react-router, @vitejs/plugin-react, react and 4 more | 31 | 0 | 0 | 28 | 2 |
| [elPyzi/zvyappy](projects/elPyzi__zvyappy.md) | @tanstack/react-query, axios, valibot, yup and 1 more | 209 | 0 | 0 | 83 | 87 |
| [Elvinoacer/piki](projects/Elvinoacer__piki.md) | @aws-sdk/client-s3, @prisma/client, date-fns, jose and 9 more | 428 | 0 | 4 | 741 | 158 |
| [elysiajs/elysia-html](projects/elysiajs__elysia-html.md) | elysia | 21 | 0 | 0 | 0 | 0 |
| [Emanuele-web04/synara](projects/Emanuele-web04__synara.md) | @tanstack/react-query, @tanstack/react-router, @vitejs/plugin-react, drizzle-orm and 11 more | 5,981 | 0 | 0 | 6,779 | 2,029 |
| [emil-devel/sveltekit-betterauth-prisma](projects/emil-devel__sveltekit-betterauth-prisma.md) | @prisma/client, better-auth, svelte, tailwindcss and 1 more | 21 | 0 | 0 | 33 | 57 |
| [emiliodominguez/tinkit](projects/emiliodominguez__tinkit.md) | date-fns, zod | 162 | 0 | 0 | 50 | 4 |
| [EmrysMz/BackEnd_Project](projects/EmrysMz__BackEnd_Project.md) | cors, pg, sequelize | 18 | 0 | 0 | 2 | 0 |
| [encolajs/encolajs-enforma](projects/encolajs__encolajs-enforma.md) | tailwindcss, valibot, vue, yup and 1 more | 138 | 0 | 0 | 160 | 68 |
| [Endika/Monete](projects/Endika__Monete.md) | @supabase/supabase-js, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 8 more | 158 | 0 | 0 | 697 | 2 |
| [Enove-nyc/Whiteglove](projects/Enove-nyc__Whiteglove.md) | @prisma/client, next, playwright, react and 2 more | 2,057 | 0 | 0 | 3,129 | 960 |
| [eoin-obrien/prisma-extension-kysely](projects/eoin-obrien__prisma-extension-kysely.md) | @prisma/client | 18 | 0 | 0 | 63 | 0 |
| [epam/ai-dial-chat](projects/epam__ai-dial-chat.md) | @nestjs/cache-manager, @nestjs/config, @nestjs/core, @nestjs/swagger and 16 more | 5,277 | 0 | 1 | 3,760 | 968 |
| [epenflow/tanstack-form-example](projects/epenflow__tanstack-form-example.md) | @tanstack/react-form, react, react-dom, tailwindcss | 18 | 0 | 0 | 15 | 1 |
| [EPrilipko/PureKanban](projects/EPrilipko__PureKanban.md) | @mikro-orm/core, @mikro-orm/nestjs, @mikro-orm/postgresql, @vitejs/plugin-react and 8 more | 440 | 0 | 0 | 77 | 69 |
| [EratoLab/erato](projects/EratoLab__erato.md) | @tanstack/react-query, @testing-library/react, date-fns, next and 6 more | 3,091 | 0 | 0 | 13,029 | 1,091 |
| [ErenayDev/viteplus-svelte](projects/ErenayDev__viteplus-svelte.md) | @sveltejs/kit, svelte | 5 | 0 | 0 | 0 | 0 |
| [EricCheng2222/vox-ambient-assistant](projects/EricCheng2222__vox-ambient-assistant.md) | @vitejs/plugin-react, date-fns, drizzle-orm, next and 6 more | 456 | 0 | 0 | 1,010 | 220 |
| [ErickCReis/glim-node](projects/ErickCReis__glim-node.md) | @aws-sdk/client-s3, drizzle-orm, hono, ioredis and 4 more | 71 | 0 | 0 | 55 | 4 |
| [erikputar/pg-boss-effect](projects/erikputar__pg-boss-effect.md) | pg-boss, vitest | 16 | 0 | 0 | 5 | 2 |
| [ERNICommunity/at11](projects/ERNICommunity__at11.md) | date-fns, express | 16 | 0 | 0 | 7 | 2 |
| [Eronmmer/valibot-fast-check](projects/Eronmmer__valibot-fast-check.md) | valibot | 17 | 0 | 1 | 68 | 253 |
| [Eronred/designspec](projects/Eronred__designspec.md) | @anthropic-ai/sdk, vitest, zod | 73 | 0 | 0 | 100 | 0 |
| [erpgap/storefront-ui](projects/erpgap__storefront-ui.md) | nuxt, tailwindcss, vitest, vue | 272 | 0 | 0 | 14 | 3 |
| [EskiMojo14/eskimojo](projects/EskiMojo14__eskimojo.md) | @reduxjs/toolkit, @tanstack/react-query, @tanstack/react-router, @vitejs/plugin-react and 5 more | 364 | 0 | 0 | 435 | 256 |
| [EskiMojo14/retrospecs-start](projects/EskiMojo14__retrospecs-start.md) | @reduxjs/toolkit, @supabase/supabase-js, @tanstack/react-query, @tanstack/react-router and 3 more | 161 | 0 | 0 | 126 | 342 |
| [EskoSalaka/mtg-gql-api](projects/EskoSalaka__mtg-gql-api.md) | @nestjs/axios, @nestjs/cli, @nestjs/config, @nestjs/core and 10 more | 89 | 0 | 0 | 234 | 159 |
| [espimarisa/hibiki](projects/espimarisa__hibiki.md) |  | 34 | 0 | 0 | 0 | 0 |
| [ethanlane1234/Device-Application-Management-System](projects/ethanlane1234__Device-Application-Management-System.md) | express | 3 | 0 | 0 | 2 | 0 |
| [ether/etherpad](projects/ether__etherpad.md) | @tanstack/react-query, @vitejs/plugin-react, cookie-parser, express and 18 more | 676 | 0 | 1 | 465 | 12 |
| [EUDIPLO/eudiplo](projects/EUDIPLO__eudiplo.md) | @aws-sdk/client-s3, @nestjs/axios, @nestjs/cli, @nestjs/config and 22 more | 2,887 | 0 | 9 | 17,367 | 647 |
| [EuphoriaTheme/backend](projects/EuphoriaTheme__backend.md) | axios, fastify, pg, redis | 36 | 0 | 0 | 61 | 139 |
| [EvanTrow/cloudflare-dns](projects/EvanTrow__cloudflare-dns.md) | axios, cors, sequelize | 24 | 0 | 0 | 60 | 6 |
| [eventail-scheduling/eventail](projects/eventail-scheduling__eventail.md) | @aws-sdk/client-s3, @mikro-orm/core, @mikro-orm/postgresql, @tanstack/react-query and 12 more | 618 | 0 | 0 | 1,615 | 657 |
| [EventoOrganization/evento-backend](projects/EventoOrganization__evento-backend.md) | @aws-sdk/client-s3, cookie-parser, cors, date-fns and 3 more | 151 | 0 | 0 | 34 | 43 |
| [ever-co/demand](projects/ever-co__demand.md) | @nestjs/core, @nestjs/cqrs, @nestjs/graphql, @nestjs/passport and 22 more | 1,756 | 0 | 259 | 523 | 65 |
| [ever-co/gauzy](projects/ever-co__gauzy.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/config, @nestjs/core and 27 more | 11,334 | 0 | 559 | 5,381 | 1,555 |
| [ever-co/teams](projects/ever-co__teams.md) | @tanstack/react-query, @testing-library/react, ai, axios and 14 more | 7,911 | 0 | 3 | 22,086 | 5,786 |
| [ever-co/traduora](projects/ever-co__traduora.md) | @nestjs/throttler, axios, helmet, ioredis and 10 more | 613 | 0 | 66 | 108 | 81 |
| [Everduin94/better-commits](projects/Everduin94__better-commits.md) | valibot | 67 | 0 | 0 | 37 | 209 |
| [Eververdants/AppAudioRouter](projects/Eververdants__AppAudioRouter.md) | react, react-dom, zustand | 173 | 0 | 0 | 166 | 1 |
| [EvoEsports/minicontrol](projects/EvoEsports__minicontrol.md) | mysql2, pg, sequelize | 104 | 0 | 0 | 8 | 8 |
| [EvolvingAgentsLabs/evolving-agents](projects/EvolvingAgentsLabs__evolving-agents.md) | @aws-sdk/client-s3, ai, date-fns, fastify and 4 more | 1,280 | 0 | 0 | 105 | 62 |
| [evorto-app/app](projects/evorto-app__app.md) | @testing-library/react, jose, kysely, mysql2 and 13 more | 5,849 | 0 | 2 | 1,354 | 1,265 |
| [ExchangeUnion/xud](projects/ExchangeUnion__xud.md) |  | 206 | 0 | 0 | 0 | 0 |
| [EXLS-1/boutiquecogi3](projects/EXLS-1__boutiquecogi3.md) | @prisma/client, @supabase/supabase-js, @testing-library/react, @testing-library/user-event and 15 more | 808 | 0 | 0 | 2,543 | 336 |
| [Eyevinn/intercom-manager](projects/Eyevinn__intercom-manager.md) | fastify | 71 | 0 | 0 | 35 | 23 |
| [Eyevinn/srt-whip-gateway](projects/Eyevinn__srt-whip-gateway.md) | fastify | 18 | 0 | 0 | 1 | 3 |
| [ez-kit/ez-kit](projects/ez-kit__ez-kit.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-table, @testing-library/react and 10 more | 1,810 | 0 | 0 | 1,528 | 1,227 |
| [Ezer015/pickacg](projects/Ezer015__pickacg.md) | better-auth, date-fns, next, react and 3 more | 44 | 0 | 0 | 54 | 14 |
| [FabianScheidt/did-document-solution](projects/FabianScheidt__did-document-solution.md) | express, supertest | 6 | 0 | 0 | 0 | 0 |
| [Fabr9193/users-api](projects/Fabr9193__users-api.md) | jsonwebtoken, mysql2, passport, sequelize | 15 | 0 | 0 | 0 | 3 |
| [Fabricio-P-Viana/nextjs-v16-authentication](projects/Fabricio-P-Viana__nextjs-v16-authentication.md) |  | 85 | 0 | 0 | 0 | 0 |
| [FadQode/ACCESS-Backend](projects/FadQode__ACCESS-Backend.md) | @supabase/supabase-js, drizzle-orm, elysia | 229 | 0 | 0 | 38 | 2 |
| [FaheemAhmed210/nestjs-cqrs-kafka-exchange](projects/FaheemAhmed210__nestjs-cqrs-kafka-exchange.md) | @nestjs/core, @nestjs/cqrs, @nestjs/testing, rxjs and 1 more | 28 | 0 | 0 | 45 | 4 |
| [FakeErrorX/errorx-forum](projects/FakeErrorX__errorx-forum.md) | @aws-sdk/client-s3, @prisma/client, date-fns, multer and 9 more | 255 | 0 | 0 | 961 | 361 |
| [Fakhripm/lptest-prime-nestjs](projects/Fakhripm__lptest-prime-nestjs.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/jwt and 14 more | 88 | 0 | 0 | 563 | 20 |
| [fakhrul62/pharmaflow](projects/fakhrul62__pharmaflow.md) | @nestjs/core, @tanstack/react-query, @vitejs/plugin-react, cookie-parser and 8 more | 38 | 0 | 0 | 144 | 3 |
| [Fangcbb/photography-website](projects/Fangcbb__photography-website.md) | @aws-sdk/client-s3, @tanstack/react-query, @trpc/server, better-auth and 11 more | 440 | 0 | 0 | 703 | 702 |
| [FaranMustafa/next-auth-ts-boilerplate](projects/FaranMustafa__next-auth-ts-boilerplate.md) | axios, next-auth, yup | 16 | 0 | 0 | 6 | 16 |
| [farazmunirgohar-vxa/Veroxa](projects/farazmunirgohar-vxa__Veroxa.md) | @supabase/supabase-js, @tanstack/react-query, @vitejs/plugin-react, cookie-parser and 10 more | 317 | 0 | 0 | 215 | 90 |
| [farshed/sage](projects/farshed__sage.md) | elysia | 2 | 0 | 0 | 0 | 0 |
| [fatal10110/js-redis-server](projects/fatal10110__js-redis-server.md) | ioredis, redis, vite | 898 | 0 | 0 | 71 | 188 |
| [fatihaljabar/splitbill](projects/fatihaljabar__splitbill.md) | drizzle-orm, mysql2, tailwindcss, vue | 27 | 0 | 0 | 25 | 3 |
| [fatihkunak/nichevo](projects/fatihkunak__nichevo.md) | @tanstack/react-query, @trpc/server, axios, drizzle-orm and 9 more | 163 | 0 | 0 | 362 | 65 |
| [fatihky/swagger-viewer](projects/fatihky__swagger-viewer.md) | express | 1 | 0 | 0 | 6 | 2 |
| [fcsouza/agent-skills](projects/fcsouza__agent-skills.md) | better-auth, bullmq, drizzle-orm, elysia and 2 more | 126 | 0 | 0 | 39 | 23 |
| [felix-berlin/webshaped-blog-astro](projects/felix-berlin__webshaped-blog-astro.md) | astro, graphql, vite, vitest and 1 more | 126 | 0 | 0 | 93 | 3 |
| [FelixB69/nocio-api](projects/FelixB69__nocio-api.md) | @nestjs/cli, @nestjs/core, @nestjs/cqrs, @nestjs/swagger and 9 more | 150 | 0 | 0 | 213 | 72 |
| [FellipeCastro/iron-ai](projects/FellipeCastro__iron-ai.md) | @clerk/nextjs, @sentry/node, drizzle-orm, next and 8 more | 309 | 0 | 0 | 403 | 256 |
| [FerriteFW/console](projects/FerriteFW__console.md) | svelte, vite | 260 | 0 | 0 | 1 | 3 |
| [FerroxLabs/wayland](projects/FerroxLabs__wayland.md) | @testing-library/react, @testing-library/user-event, axios, cookie-parser and 7 more | 4,192 | 0 | 1 | 12,933 | 52 |
| [fiberplane/cloudflare-fullstack-agents-starter](projects/fiberplane__cloudflare-fullstack-agents-starter.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 6 more | 112 | 0 | 0 | 167 | 26 |
| [fidlabs/fpv-indexer](projects/fidlabs__fpv-indexer.md) | @nestjs/axios, @nestjs/cache-manager, @nestjs/cli, @nestjs/config and 11 more | 51 | 0 | 0 | 446 | 65 |
| [FileXego/kotoba](projects/FileXego__kotoba.md) | @vitejs/plugin-react, drizzle-orm, elysia, react and 2 more | 82 | 0 | 0 | 118 | 3 |
| [FilPassOps/FilPass](projects/FilPassOps__FilPass.md) | axios, jsonwebtoken, pg, react-hook-form and 1 more | 212 | 0 | 0 | 137 | 19 |
| [finom/standard-tool](projects/finom__standard-tool.md) | @trpc/server, valibot, zod | 9 | 0 | 0 | 44 | 0 |
| [finos/FDC3](projects/finos__FDC3.md) | @vitejs/plugin-react, express, jose, react and 3 more | 474 | 0 | 0 | 54 | 32 |
| [firdausng/honeybear](projects/firdausng__honeybear.md) | jose, svelte, tailwindcss, valibot and 1 more | 46 | 0 | 0 | 30 | 37 |
| [florianjs/trackarr](projects/florianjs__trackarr.md) | drizzle-orm, ioredis, nuxt, pino and 4 more | 707 | 0 | 0 | 1,679 | 58 |
| [Flowinity/Flowinity](projects/Flowinity__Flowinity.md) | axios, cookie-parser, cors, elysia and 8 more | 551 | 0 | 3 | 125 | 30 |
| [fluid-design-io/payload-better-auth-starter](projects/fluid-design-io__payload-better-auth-starter.md) | @tanstack/react-form, better-auth, date-fns, next and 5 more | 206 | 0 | 1 | 58 | 240 |
| [Flux159/spanner-orm](projects/Flux159__spanner-orm.md) | pg, tailwindcss | 47 | 0 | 0 | 0 | 0 |
| [flyingsquirrel0419/date-light](projects/flyingsquirrel0419__date-light.md) | date-fns | 23 | 0 | 0 | 0 | 0 |
| [ForbesLindesay/atdatabases](projects/ForbesLindesay__atdatabases.md) | mysql2, next, pg, react and 3 more | 345 | 0 | 0 | 83 | 20 |
| [Forsakringskassan/docs-generator](projects/Forsakringskassan__docs-generator.md) | express, i18next, vitest, vue | 356 | 0 | 0 | 43 | 0 |
| [FOSWLY/summarize-backend](projects/FOSWLY__summarize-backend.md) | elysia | 12 | 0 | 0 | 0 | 0 |
| [Fraga9/NeoleoRuta](projects/Fraga9__NeoleoRuta.md) | @supabase/supabase-js, svelte, tailwindcss, zod | 32 | 0 | 0 | 7 | 6 |
| [FranciscoMoretti/chat-js](projects/FranciscoMoretti__chat-js.md) | @aws-sdk/client-s3, @tanstack/react-query, @trpc/server, ai and 12 more | 2,850 | 0 | 0 | 3,495 | 1,249 |
| [Frankie-Xu/threadport](projects/Frankie-Xu__threadport.md) | fastify, react, react-dom | 270 | 0 | 0 | 51 | 3 |
| [Frezzaroukos/anabasis](projects/Frezzaroukos__anabasis.md) | @testing-library/react, @vitejs/plugin-react, i18next, playwright and 3 more | 580 | 0 | 0 | 1,478 | 189 |
| [fringe4life/3dmodels](projects/fringe4life__3dmodels.md) | @testing-library/react, @testing-library/user-event, better-auth, elysia and 4 more | 316 | 0 | 0 | 357 | 302 |
| [fringe4life/dollar-holler](projects/fringe4life__dollar-holler.md) | @sveltejs/kit, better-auth, svelte, valibot and 1 more | 215 | 0 | 0 | 61 | 159 |
| [fringe4life/van-life](projects/fringe4life__van-life.md) | @testing-library/react, @testing-library/user-event, better-auth, react and 4 more | 465 | 0 | 0 | 207 | 72 |
| [FriskyDevelopments/open-stay-pass](projects/FriskyDevelopments__open-stay-pass.md) | @aws-sdk/client-s3, @supabase/supabase-js, @tanstack/react-query, @testing-library/react and 11 more | 216 | 0 | 0 | 367 | 40 |
| [FrkAk/piyaz](projects/FrkAk__piyaz.md) | @tanstack/react-query, better-auth, drizzle-orm, next and 4 more | 753 | 0 | 0 | 1,097 | 651 |
| [frontendnetwork/Veganify-API](projects/frontendnetwork__Veganify-API.md) | @nestjs/axios, @nestjs/cli, @nestjs/config, @nestjs/core and 7 more | 43 | 0 | 0 | 100 | 49 |
| [FrstF4ll/bun-todo-api-frstf4ll](projects/FrstF4ll__bun-todo-api-frstf4ll.md) | valibot | 5 | 0 | 0 | 4 | 14 |
| [Fuema/enterprise-core-app](projects/Fuema__enterprise-core-app.md) | @tanstack/react-query, @tanstack/react-router, @tanstack/react-table, @vitejs/plugin-react and 9 more | 179 | 0 | 0 | 452 | 291 |
| [FujiwaraChoki/mensa](projects/FujiwaraChoki__mensa.md) |  | 33 | 0 | 0 | 0 | 0 |
| [funador/react-auth-server](projects/funador__react-auth-server.md) | cors, passport, redis, socket.io | 5 | 0 | 0 | 16 | 5 |
| [Fx64b/learn](projects/Fx64b__learn.md) | @testing-library/react, ai, date-fns, drizzle-orm and 10 more | 251 | 0 | 0 | 607 | 361 |
| [GallaGit/GallaDev_workspace](projects/GallaGit__GallaDev_workspace.md) | @supabase/supabase-js, @tanstack/react-query, @tanstack/react-table, @testing-library/react and 10 more | 471 | 0 | 0 | 521 | 535 |
| [Ganesh172919/personal-finance](projects/Ganesh172919__personal-finance.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, axios and 11 more | 798 | 0 | 0 | 9,243 | 332 |
| [garageScript/c0d3-app](projects/garageScript__c0d3-app.md) | @testing-library/user-event, next-auth, yup | 555 | 0 | 0 | 765 | 1 |
| [Gaunasantii/TickeTI-DSW](projects/Gaunasantii__TickeTI-DSW.md) |  | 310 | 0 | 0 | 0 | 0 |
| [gauravdelhi1991/digital-ocean-test](projects/gauravdelhi1991__digital-ocean-test.md) | bullmq, fastify, ioredis, pg and 1 more | 19 | 0 | 0 | 94 | 143 |
| [gaurihonale80-ship-it/AI-image-analyzer](projects/gaurihonale80-ship-it__AI-image-analyzer.md) | next, openai, react, react-dom and 2 more | 5 | 0 | 0 | 16 | 2 |
| [Gbadebanjo/TopiT](projects/Gbadebanjo__TopiT.md) | cookie-parser, jsonwebtoken, sequelize | 13 | 0 | 0 | 7 | 9 |
| [GBeurier/nirs4all-studio](projects/GBeurier__nirs4all-studio.md) |  | 2,312 | 0 | 0 | 0 | 0 |
| [GBOHOUILI/mon_compagnon_api](projects/GBOHOUILI__mon_compagnon_api.md) | @aws-sdk/client-s3, @nestjs/cli, @nestjs/config, @nestjs/core and 9 more | 317 | 0 | 0 | 1,749 | 107 |
| [GELLIFY/acme-app](projects/GELLIFY__acme-app.md) | @tanstack/react-query, @tanstack/react-table, @testing-library/react, @testing-library/user-event and 14 more | 207 | 0 | 0 | 521 | 140 |
| [GenesysBrainLLD/brain_core](projects/GenesysBrainLLD__brain_core.md) | drizzle-orm, jose, zod | 1,815 | 0 | 7 | 93 | 159 |
| [gennadyyonov/hello-okta-spa](projects/gennadyyonov__hello-okta-spa.md) | @reduxjs/toolkit, @testing-library/react, @testing-library/user-event, graphql and 6 more | 80 | 0 | 0 | 93 | 11 |
| [GeovaneMT/Laborit-FinTechX-Chat](projects/GeovaneMT__Laborit-FinTechX-Chat.md) | @tanstack/react-form, @tanstack/react-query, @testing-library/react, next and 8 more | 296 | 0 | 0 | 323 | 36 |
| [getlago/lago-front](projects/getlago__lago-front.md) | @tanstack/react-form, @tanstack/react-table, @testing-library/react, @testing-library/user-event and 2 more | 3,773 | 0 | 284 | 26,273 | 43 |
| [getnao/nao](projects/getnao__nao.md) | @aws-sdk/client-s3, @tanstack/react-form, @tanstack/react-query, @tanstack/react-router and 12 more | 3,199 | 0 | 2 | 10,478 | 5,702 |
| [getsentry/sentry](projects/getsentry__sentry.md) | @sentry/node, @tanstack/react-form, @tanstack/react-query, @testing-library/react and 9 more | 11,225 | 0 | 0 | 16,871 | 6,895 |
| [getsentry/sentry-javascript](projects/getsentry__sentry-javascript.md) | @anthropic-ai/sdk, @aws-sdk/client-s3, @supabase/supabase-js, @testing-library/user-event and 17 more | 9,999 | 0 | 15 | 483 | 87 |
| [getshlink/shlink-dashboard](projects/getshlink__shlink-dashboard.md) | @mikro-orm/core, @mikro-orm/postgresql, @vitejs/plugin-react, express and 9 more | 164 | 0 | 0 | 70 | 19 |
| [GhaylStack/ghaylstack](projects/GhaylStack__ghaylstack.md) | @tanstack/react-query, @vitejs/plugin-react, i18next, react and 6 more | 432 | 0 | 0 | 2,281 | 77 |
| [giacomorebonato/mino-starter](projects/giacomorebonato__mino-starter.md) | @prisma/client, @tanstack/react-form, @tanstack/react-query, @tanstack/react-router and 7 more | 50 | 0 | 0 | 57 | 29 |
| [Gldywn/gatekeeper](projects/Gldywn__gatekeeper.md) | pg | 248 | 0 | 0 | 76 | 54 |
| [Globussoft-Technologies/caratflow](projects/Globussoft-Technologies__caratflow.md) | @aws-sdk/client-s3, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 11 more | 1,328 | 0 | 0 | 4,928 | 112 |
| [Gnathonic/mokuro-reader](projects/Gnathonic__mokuro-reader.md) | @sveltejs/kit, svelte, tailwindcss, vite and 1 more | 962 | 0 | 1 | 2,298 | 9 |
| [Goldii-locks/escrow-backend](projects/Goldii-locks__escrow-backend.md) | cors, express, helmet, nodemailer and 2 more | 343 | 0 | 0 | 6,289 | 240 |
| [Goldziher/interface-forge](projects/Goldziher__interface-forge.md) | @prisma/client, graphql, mongoose, react and 4 more | 54 | 0 | 2 | 749 | 0 |
| [golemui/golemui](projects/golemui__golemui.md) | @tanstack/react-router, astro, next, nuxt and 5 more | 2,067 | 0 | 0 | 29 | 4 |
| [golfvert/wis2hauler](projects/golfvert__wis2hauler.md) | ioredis | 163 | 0 | 0 | 8 | 14 |
| [google/adk-js](projects/google__adk-js.md) | @anthropic-ai/sdk, @mikro-orm/core, @mikro-orm/postgresql, cors and 2 more | 1,371 | 0 | 0 | 1,553 | 24 |
| [GoogleCloudPlatform/functions-framework-nodejs](projects/GoogleCloudPlatform__functions-framework-nodejs.md) | express, supertest | 45 | 0 | 0 | 2 | 0 |
| [googlemaps-samples/grounding-lite-mcp-sample-app](projects/googlemaps-samples__grounding-lite-mcp-sample-app.md) | axios, express, tailwindcss, zod | 23 | 0 | 0 | 55 | 7 |
| [gothinkster/node-express-realworld-example-app](projects/gothinkster__node-express-realworld-example-app.md) | axios, cors, jsonwebtoken | 38 | 0 | 0 | 9 | 1 |
| [govuk-one-login/di-account-management-frontend](projects/govuk-one-login__di-account-management-frontend.md) | cookie-parser, express, i18next, pino and 2 more | 375 | 0 | 0 | 896 | 162 |
| [grafana/grafana](projects/grafana__grafana.md) | @reduxjs/toolkit, @testing-library/react, @testing-library/user-event, date-fns and 8 more | 10,716 | 0 | 57 | 42,276 | 686 |
| [graphql-hive/graphql-yoga](projects/graphql-hive__graphql-yoga.md) | @nestjs/cli, @nestjs/core, @nestjs/graphql, @nestjs/platform-fastify and 16 more | 577 | 0 | 4 | 696 | 150 |
| [graphql/graphiql](projects/graphql__graphiql.md) | @testing-library/react, @testing-library/user-event, @vitejs/plugin-react, express and 12 more | 608 | 0 | 4 | 2,399 | 81 |
| [graphql/graphql-http](projects/graphql__graphql-http.md) | @apollo/server, express, fastify, graphql | 39 | 0 | 1 | 37 | 1 |
| [grayhex/cola](projects/grayhex__cola.md) | fastify, next, nodemailer, pg and 5 more | 1,207 | 0 | 0 | 6,102 | 2,384 |
| [grootbro/steelkeep](projects/grootbro__steelkeep.md) | @aws-sdk/client-s3, @tanstack/react-query, @tanstack/react-router, @vitejs/plugin-react and 12 more | 242 | 0 | 3 | 2,867 | 875 |
| [GuanRunhua/tenon](projects/GuanRunhua__tenon.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @tanstack/react-table and 12 more | 1,532 | 0 | 0 | 3,876 | 656 |
| [Guebbit/boilerplate-node-backend](projects/Guebbit__boilerplate-node-backend.md) | @aws-sdk/client-s3, cookie-parser, cors, express and 7 more | 912 | 0 | 0 | 1,755 | 68 |
| [Guebbit/poc-shop-backend](projects/Guebbit__poc-shop-backend.md) | @aws-sdk/client-s3, cookie-parser, cors, express and 8 more | 2,745 | 0 | 0 | 15,102 | 279 |
| [guidegram/guidegram](projects/guidegram__guidegram.md) | react, react-dom, zod | 921 | 0 | 0 | 934 | 2 |
| [GuilhemTardy/louvillard](projects/GuilhemTardy__louvillard.md) | next, react, react-dom, stripe and 1 more | 81 | 0 | 0 | 196 | 67 |
| [GuilhermeMth/admin-so](projects/GuilhermeMth__admin-so.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/terminus and 9 more | 35 | 0 | 0 | 60 | 52 |
| [Gustavo16378/stewer-agenda-app](projects/Gustavo16378__stewer-agenda-app.md) | @tanstack/react-query, date-fns, openapi-fetch, react and 1 more | 167 | 0 | 0 | 465 | 44 |
| [guyavrhm/orion](projects/guyavrhm__orion.md) | @vitejs/plugin-react, bullmq, express, ioredis and 5 more | 88 | 0 | 0 | 341 | 89 |
| [GWphua/Emp-Backend](projects/GWphua__Emp-Backend.md) |  | 31 | 0 | 0 | 0 | 0 |
| [HA0N1/detective-project](projects/HA0N1__detective-project.md) | @aws-sdk/client-s3, cookie-parser, passport, pg and 2 more | 113 | 0 | 0 | 3 | 9 |
| [Hack4Impact-UMD/seedmoney](projects/Hack4Impact-UMD__seedmoney.md) | @supabase/supabase-js, @tanstack/react-form, @tanstack/react-query, next and 3 more | 295 | 0 | 0 | 688 | 51 |
| [Hackdex-App/hackdex-website](projects/Hackdex-App__hackdex-website.md) | @supabase/supabase-js, next, react, react-dom and 2 more | 229 | 0 | 0 | 666 | 72 |
| [Hadia-Ghazanfar/Daybill](projects/Hadia-Ghazanfar__Daybill.md) |  | 170 | 0 | 0 | 0 | 0 |
| [hagopj13/node-express-boilerplate](projects/hagopj13__node-express-boilerplate.md) | cors | 50 | 0 | 0 | 1 | 0 |
| [hakanackgz/formExample](projects/hakanackgz__formExample.md) | @reduxjs/toolkit, axios, react, yup | 34 | 0 | 0 | 31 | 2 |
| [halqme/0w0-foo](projects/halqme__0w0-foo.md) | astro, hono | 59 | 0 | 0 | 11 | 0 |
| [hanielu/dnd-kit-svelte](projects/hanielu__dnd-kit-svelte.md) | @sveltejs/kit, svelte, vite | 33 | 0 | 0 | 0 | 0 |
| [haroldfandino/md-to-kindle](projects/haroldfandino__md-to-kindle.md) | nodemailer | 38 | 0 | 0 | 3 | 11 |
| [HarshYadav152/git-commits-track-chart](projects/HarshYadav152__git-commits-track-chart.md) | axios, cors, express, supertest | 25 | 0 | 0 | 58 | 7 |
| [hasdfa/nestjs-bun](projects/hasdfa__nestjs-bun.md) | @nestjs/core, @nestjs/microservices, @nestjs/platform-fastify, @nestjs/websockets and 6 more | 90 | 0 | 0 | 148 | 41 |
| [hashimaziz/autovideo](projects/hashimaziz__autovideo.md) | playwright | 64 | 0 | 0 | 2 | 1 |
| [HassanMalik-AI/Civic-Pulse](projects/HassanMalik-AI__Civic-Pulse.md) | @supabase/supabase-js, cors, react, react-dom and 2 more | 18 | 0 | 0 | 33 | 12 |
| [hazemelerefey/MCIT-Agent](projects/hazemelerefey__MCIT-Agent.md) | @aws-sdk/client-s3, drizzle-orm, vite, vitest and 1 more | 16,263 | 0 | 0 | 60 | 1 |
| [HCL-TECH-SOFTWARE/domino-rest-adminclient](projects/HCL-TECH-SOFTWARE__domino-rest-adminclient.md) | @reduxjs/toolkit, vite, vitest, yup | 407 | 0 | 0 | 492 | 14 |
| [hectorm/capek](projects/hectorm__capek.md) | @trpc/server, jose, kysely, nuxt and 7 more | 315 | 0 | 0 | 1,158 | 127 |
| [HeeroML/grammy_i18next](projects/HeeroML__grammy_i18next.md) | i18next | 50 | 0 | 0 | 12 | 0 |
| [HeiCg/device-farm](projects/HeiCg__device-farm.md) | date-fns, drizzle-orm, fastify, pg-boss and 4 more | 685 | 0 | 1 | 1,225 | 16 |
| [hellices/flow-atlas](projects/hellices__flow-atlas.md) | @nestjs/core, @reduxjs/toolkit, @sveltejs/kit, astro and 15 more | 520 | 0 | 0 | 231 | 39 |
| [HelpCode-ai/anythingmcp](projects/HelpCode-ai__anythingmcp.md) | @aws-sdk/client-s3, @nestjs/throttler, @prisma/client, axios and 12 more | 2,458 | 0 | 1 | 1,388 | 881 |
| [Hemdy/executive-reminder-Backend](projects/Hemdy__executive-reminder-Backend.md) | express, ioredis, passport, rxjs | 41 | 0 | 0 | 0 | 6 |
| [HemmaBo-se/hemmabo-mcp-server](projects/HemmaBo-se__hemmabo-mcp-server.md) | @supabase/supabase-js, zod | 215 | 0 | 0 | 16 | 22 |
| [henningsieh/next-growers](projects/henningsieh__next-growers.md) | @prisma/client, @tanstack/react-query, @trpc/server, axios and 8 more | 125 | 1 | 0 | 175 | 168 |
| [henrygd/ncaa-api](projects/henrygd__ncaa-api.md) | elysia, valibot | 10 | 0 | 0 | 13 | 15 |
| [hexlet-basics/hexlet-basics](projects/hexlet-basics__hexlet-basics.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @vitejs/plugin-react and 10 more | 262 | 0 | 0 | 1,207 | 555 |
| [HichemTab-tech/react-shared-states](projects/HichemTab-tech__react-shared-states.md) | @testing-library/react, @vitejs/plugin-react, react, react-dom and 1 more | 20 | 0 | 0 | 86 | 8 |
| [HildoBijl/stepwise](projects/HildoBijl__stepwise.md) | @testing-library/react, @vitejs/plugin-react, cookie-parser, cors and 10 more | 3,017 | 0 | 0 | 1,642 | 44 |
| [hiro-league/hirotaskmanager](projects/hiro-league__hirotaskmanager.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 5 more | 501 | 0 | 0 | 1,063 | 31 |
| [HIRO15254/sapphire2](projects/HIRO15254__sapphire2.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 12 more | 717 | 0 | 3 | 2,885 | 356 |
| [HitaBeeDev/shelfWise](projects/HitaBeeDev__shelfWise.md) | @nestjs/cli, @nestjs/core, @nestjs/swagger, @nestjs/terminus and 24 more | 3,233 | 0 | 0 | 3,874 | 1,082 |
| [Hitiro/AT-Field](projects/Hitiro__AT-Field.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/swagger and 12 more | 206 | 0 | 0 | 517 | 64 |
| [HK-SHAO/HK-SHAO.github.io](projects/HK-SHAO__HK-SHAO.github.io.md) | astro, playwright | 31 | 0 | 0 | 12 | 0 |
| [hmcts/civil-citizen-ui](projects/hmcts__civil-citizen-ui.md) | axios, cookie-parser, express, helmet and 4 more | 3,120 | 0 | 0 | 2,855 | 41 |
| [HoangNguyen0403/agent-skills-standard](projects/HoangNguyen0403__agent-skills-standard.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/swagger and 15 more | 722 | 0 | 1 | 1,043 | 39 |
| [hociatec/LemondeDeLila](projects/hociatec__LemondeDeLila.md) | @nestjs/config, @nestjs/core, @nestjs/swagger, @nestjs/terminus and 11 more | 2,094 | 0 | 0 | 3,351 | 439 |
| [hodfords-solutions/nestjs-api-gateway](projects/hodfords-solutions__nestjs-api-gateway.md) | @nestjs/axios, @nestjs/cache-manager, @nestjs/cli, @nestjs/core and 7 more | 100 | 0 | 0 | 21 | 18 |
| [hofstadter-io/hof](projects/hofstadter-io__hof.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 6 more | 163 | 0 | 1 | 107 | 6 |
| [HoltMansfield/long-covid-ai](projects/HoltMansfield__long-covid-ai.md) | react, react-dom | 62 | 0 | 0 | 0 | 0 |
| [Hombre2021/ashaac-nextjs](projects/Hombre2021__ashaac-nextjs.md) | next, openai, react, react-dom and 2 more | 144 | 0 | 0 | 435 | 103 |
| [Home-Maintenance-Solution/convex-svelte-helpers](projects/Home-Maintenance-Solution__convex-svelte-helpers.md) | svelte, valibot, vite | 12 | 0 | 0 | 2 | 2 |
| [honeyhiveai/typescript-api-client](projects/honeyhiveai__typescript-api-client.md) | axios, openapi-fetch | 16 | 0 | 0 | 6 | 6 |
| [honeyhiveai/typescript-control-plane-sdk](projects/honeyhiveai__typescript-control-plane-sdk.md) | axios, openapi-fetch | 16 | 0 | 0 | 4 | 6 |
| [HoosseinRahimi/ai-channel-publisher](projects/HoosseinRahimi__ai-channel-publisher.md) | @tanstack/react-query, @trpc/server, date-fns, drizzle-orm and 8 more | 171 | 0 | 0 | 318 | 13 |
| [House-of-Madmam/Czydojade](projects/House-of-Madmam__Czydojade.md) | @reduxjs/toolkit, fastify, jsonwebtoken, pg and 3 more | 158 | 0 | 0 | 44 | 6 |
| [HuakunShen/js-benchmark](projects/HuakunShen__js-benchmark.md) | elysia | 8 | 0 | 0 | 0 | 0 |
| [HuakunShen/tauri-plugin-system-info](projects/HuakunShen__tauri-plugin-system-info.md) | svelte | 12 | 0 | 0 | 0 | 0 |
| [HubertK05/banban](projects/HubertK05__banban.md) | svelte | 8 | 0 | 0 | 0 | 1 |
| [HuesTarun/geo-guesser](projects/HuesTarun__geo-guesser.md) | @aws-sdk/client-s3, @tanstack/react-query, @trpc/server, date-fns and 8 more | 125 | 0 | 0 | 364 | 47 |
| [HugoRCD/shelve](projects/HugoRCD__shelve.md) | better-auth, drizzle-orm, jsonwebtoken, nuxt and 4 more | 304 | 0 | 0 | 94 | 6 |
| [Hung1510/Eco-Faker](projects/Hung1510__Eco-Faker.md) | @tanstack/react-query, @testing-library/react, @trpc/server, @vitejs/plugin-react and 8 more | 195 | 0 | 1 | 141 | 44 |
| [HussienALfajer/vertex-digital](projects/HussienALfajer__vertex-digital.md) | @nestjs/cli, @nestjs/core, @nestjs/swagger, @nestjs/testing and 18 more | 1,723 | 0 | 9 | 6,922 | 2,446 |
| [hwang2005/countdown-studio-app](projects/hwang2005__countdown-studio-app.md) |  | 68 | 0 | 0 | 0 | 0 |
| [hydrogencms/hydrogen](projects/hydrogencms__hydrogen.md) | next, nuxt, react, react-dom and 3 more | 381 | 0 | 0 | 56 | 39 |
| [hyunbinseo/neis-school-info](projects/hyunbinseo__neis-school-info.md) | valibot | 17 | 0 | 0 | 40 | 70 |
| [i18next/next-i18next](projects/i18next__next-i18next.md) | @testing-library/react, i18next, next, react and 2 more | 143 | 0 | 0 | 104 | 3 |
| [IAliceBobI/sy-tomato-plugin](projects/IAliceBobI__sy-tomato-plugin.md) | svelte, vite | 281 | 0 | 0 | 30 | 83 |
| [iamhafa/nest-microservices-temporal](projects/iamhafa__nest-microservices-temporal.md) | @nestjs/axios, @nestjs/cli, @nestjs/config, @nestjs/core and 11 more | 243 | 0 | 2 | 450 | 359 |
| [iamkrishnagawade/playwright-cucumber-framework](projects/iamkrishnagawade__playwright-cucumber-framework.md) | playwright | 10 | 0 | 0 | 0 | 0 |
| [iamolegga/nestjs-gcp-pubsub](projects/iamolegga__nestjs-gcp-pubsub.md) | @nestjs/core, @nestjs/microservices, rxjs, vitest | 20 | 0 | 0 | 2 | 0 |
| [iamolegga/nestjs-pino](projects/iamolegga__nestjs-pino.md) | @nestjs/core, @nestjs/microservices, @nestjs/platform-fastify, @nestjs/testing and 4 more | 49 | 0 | 0 | 56 | 34 |
| [iamolegga/nestjs-saga](projects/iamolegga__nestjs-saga.md) | @nestjs/core, @nestjs/cqrs, rxjs, supertest and 1 more | 14 | 0 | 0 | 6 | 2 |
| [IAMSDR/MyAuthenticator](projects/IAMSDR__MyAuthenticator.md) | ioredis, nuxt, tailwindcss, vite and 3 more | 50 | 0 | 0 | 64 | 0 |
| [iblai/lms](projects/iblai__lms.md) | @reduxjs/toolkit, @tanstack/react-form, @testing-library/react, date-fns and 7 more | 1,073 | 0 | 2 | 11,786 | 651 |
| [IBRAHIM-CODEK/mui-redux-template](projects/IBRAHIM-CODEK__mui-redux-template.md) | @reduxjs/toolkit, @vitejs/plugin-react, react, react-dom and 3 more | 11 | 0 | 0 | 11 | 2 |
| [IcelandicIcecream/aphex](projects/IcelandicIcecream__aphex.md) | drizzle-orm, next, react, react-dom and 5 more | 849 | 0 | 0 | 510 | 77 |
| [icflorescu/trpc-sveltekit](projects/icflorescu__trpc-sveltekit.md) | @prisma/client, @sveltejs/kit, @trpc/server, jsonwebtoken and 4 more | 81 | 0 | 0 | 82 | 6 |
| [Ichicoro/paperlog](projects/Ichicoro__paperlog.md) |  | 7 | 0 | 0 | 0 | 0 |
| [ID-VerNe/slide-layout-editor](projects/ID-VerNe__slide-layout-editor.md) | @testing-library/react, react, react-dom, zod | 290 | 0 | 0 | 1,479 | 0 |
| [idoleg/blog-example](projects/idoleg__blog-example.md) | @tanstack/react-form, @tanstack/react-query, react, react-dom and 2 more | 137 | 0 | 0 | 65 | 49 |
| [idolize/revenuecat-api](projects/idolize__revenuecat-api.md) | openapi-fetch | 3 | 0 | 0 | 2 | 3 |
| [iethree/liturgy-of-the-hours](projects/iethree__liturgy-of-the-hours.md) | date-fns | 38 | 0 | 0 | 6 | 1 |
| [ifdotpy/layr-studio](projects/ifdotpy__layr-studio.md) | openapi-fetch, playwright, react, react-dom and 3 more | 1,736 | 0 | 0 | 2,731 | 61 |
| [iftiarrafi/Food-Delivery-NestJS-Backend](projects/iftiarrafi__Food-Delivery-NestJS-Backend.md) | @nestjs/cache-manager, @nestjs/cli, @nestjs/config, @nestjs/core and 8 more | 51 | 0 | 0 | 152 | 49 |
| [IGNE-Agency/react-native-ui](projects/IGNE-Agency__react-native-ui.md) | @tanstack/react-form, react, zod | 166 | 0 | 6 | 84 | 12 |
| [IgrPhillipe/boilerplate-nest](projects/IgrPhillipe__boilerplate-nest.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/jwt and 12 more | 92 | 0 | 0 | 175 | 39 |
| [IjjS/emuforge](projects/IjjS__emuforge.md) | @aws-sdk/client-s3, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 6 more | 2,730 | 0 | 0 | 19,829 | 812 |
| [ilyanosovsky/larder](projects/ilyanosovsky__larder.md) | @tanstack/react-query, @trpc/server, better-auth, drizzle-orm and 6 more | 326 | 0 | 0 | 629 | 538 |
| [IlyaSemenov/nuxt-vitest-shared-app](projects/IlyaSemenov__nuxt-vitest-shared-app.md) | nuxt, vitest, vue | 115 | 0 | 0 | 30 | 2 |
| [imanali2237/notifyhub](projects/imanali2237__notifyhub.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/config, @nestjs/core and 23 more | 254 | 0 | 0 | 881 | 153 |
| [IMaxNohave/Backend](projects/IMaxNohave__Backend.md) | @aws-sdk/client-s3, axios, better-auth, elysia and 1 more | 40 | 0 | 0 | 7 | 3 |
| [ImGoodBai/goodable](projects/ImGoodBai__goodable.md) | drizzle-orm, next, react, react-dom | 239 | 0 | 0 | 553 | 91 |
| [ImJustNon/Erika-Bot-Project](projects/ImJustNon__Erika-Bot-Project.md) | @testing-library/user-event, axios, cors, mysql2 and 2 more | 584 | 0 | 0 | 16 | 26 |
| [immich-app/discord-bot](projects/immich-app__discord-bot.md) | @nestjs/cli, @nestjs/core, @nestjs/schedule, @nestjs/swagger and 7 more | 169 | 0 | 0 | 411 | 9 |
| [immich-app/immich](projects/immich-app__immich.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/core, @nestjs/schedule and 26 more | 1,300 | 0 | 4 | 4,122 | 929 |
| [Imminently/interview-sdk](projects/Imminently__interview-sdk.md) | axios, date-fns, react, react-dom and 3 more | 148 | 0 | 0 | 136 | 19 |
| [InahJoer/DataNexus](projects/InahJoer__DataNexus.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/jwt and 16 more | 370 | 0 | 0 | 1,088 | 224 |
| [InduniPalliyaguru/Credit-Book-App](projects/InduniPalliyaguru__Credit-Book-App.md) | @reduxjs/toolkit, i18next, react, react-dom and 1 more | 62 | 0 | 0 | 126 | 5 |
| [infinite-industries/infinite](projects/infinite-industries__infinite.md) | @aws-sdk/client-s3, @nestjs/cli, @nestjs/config, @nestjs/core and 12 more | 263 | 0 | 0 | 1,349 | 123 |
| [Infisical/infisical](projects/Infisical__infisical.md) | @aws-sdk/client-s3, @tanstack/react-query, @tanstack/react-router, @vitejs/plugin-react and 16 more | 10,738 | 0 | 0 | 10,219 | 3,049 |
| [Inkloom-art/inkloom](projects/Inkloom-art__inkloom.md) | better-auth, drizzle-orm, pg, playwright and 7 more | 263 | 0 | 0 | 355 | 28 |
| [InsForge/InsForge](projects/InsForge__InsForge.md) | @aws-sdk/client-s3, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 18 more | 1,066 | 0 | 0 | 6,081 | 316 |
| [intelligo-dev/intelligo](projects/intelligo-dev__intelligo.md) | @testing-library/react, @testing-library/user-event, ai, astro and 11 more | 2,188 | 0 | 0 | 3,106 | 1,029 |
| [Intevel/h3-valibot](projects/Intevel__h3-valibot.md) | supertest, valibot | 12 | 0 | 0 | 17 | 30 |
| [inulivion/inusidian](projects/inulivion__inusidian.md) | @vitejs/plugin-react, drizzle-orm, hono, next and 6 more | 100 | 0 | 0 | 145 | 13 |
| [Io666777/ai-analyst](projects/Io666777__ai-analyst.md) | nuxt, vue | 109 | 0 | 0 | 17 | 2 |
| [IreliaTable/irelia](projects/IreliaTable__irelia.md) | cookie-parser, pg | 780 | 0 | 0 | 1 | 0 |
| [Irfan14k/aurelia-reserve](projects/Irfan14k__aurelia-reserve.md) | @supabase/supabase-js, react, react-dom, tailwindcss | 101 | 0 | 0 | 195 | 3 |
| [ironlam/poligraph-mcp](projects/ironlam__poligraph-mcp.md) | cors, express, zod | 27 | 0 | 0 | 65 | 0 |
| [ISnackable/saf-duty](projects/ISnackable__saf-duty.md) | @supabase/supabase-js, date-fns, next, react and 2 more | 169 | 0 | 0 | 340 | 249 |
| [isoplay/ExclusivArt](projects/isoplay__ExclusivArt.md) |  | 154 | 0 | 0 | 0 | 0 |
| [iter-idea/IDEA-AWS](projects/iter-idea__IDEA-AWS.md) | @aws-sdk/client-s3, nodemailer | 23 | 0 | 0 | 9 | 20 |
| [ItsCoding/neod](projects/ItsCoding__neod.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, @testing-library/user-event and 13 more | 4,801 | 0 | 0 | 38,170 | 984 |
| [itsyoboieltr/bender-stack](projects/itsyoboieltr__bender-stack.md) | @tanstack/react-form, @tanstack/react-query, @trpc/server, better-auth and 4 more | 50 | 0 | 0 | 73 | 17 |
| [ivan-microservices-lab/nestjs-client-gatway](projects/ivan-microservices-lab__nestjs-client-gatway.md) | @nestjs/cli, @nestjs/core, @nestjs/microservices, @nestjs/swagger and 3 more | 21 | 0 | 0 | 31 | 13 |
| [ivcap-works/pihanga_remote](projects/ivcap-works__pihanga_remote.md) | @reduxjs/toolkit, @vitejs/plugin-react, react, react-dom and 3 more | 42 | 0 | 0 | 24 | 0 |
| [iwpnd/tile38-ts](projects/iwpnd__tile38-ts.md) | ioredis | 87 | 0 | 0 | 1 | 7 |
| [ixartz/Next-js-Boilerplate](projects/ixartz__Next-js-Boilerplate.md) |  | 63 | 0 | 0 | 0 | 0 |
| [jackeddisciple/jaroku.app](projects/jackeddisciple__jaroku.app.md) | ioredis, pg, react, react-dom and 1 more | 1,369 | 0 | 0 | 1,017 | 23 |
| [jacobhumston/roblox-openapi-ts](projects/jacobhumston__roblox-openapi-ts.md) | openapi-fetch | 3 | 0 | 0 | 1 | 3 |
| [jacobsidford/react-timecalendar](projects/jacobsidford__react-timecalendar.md) |  | 17 | 0 | 0 | 0 | 0 |
| [Jagmohan-Prajapati/pinnacle-gst-dashboard](projects/Jagmohan-Prajapati__pinnacle-gst-dashboard.md) |  | 363 | 0 | 0 | 0 | 0 |
| [Jahia/javascript-modules](projects/Jahia__javascript-modules.md) | graphql, react, react-dom, vite | 200 | 0 | 0 | 11 | 2 |
| [Jakeminator123/sajtmaskin](projects/Jakeminator123__sajtmaskin.md) | @testing-library/react, date-fns, drizzle-orm, next and 9 more | 4,366 | 0 | 0 | 14,813 | 4,389 |
| [jamcalli/Pulsarr](projects/jamcalli__Pulsarr.md) | @tanstack/react-form, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 14 more | 2,011 | 0 | 67 | 8,660 | 140 |
| [jamesbattersby/vscode-loginterleaver](projects/jamesbattersby__vscode-loginterleaver.md) | date-fns | 8 | 0 | 0 | 12 | 3 |
| [janhesters/react-router-saas-template](projects/janhesters__react-router-saas-template.md) | @aws-sdk/client-s3, @prisma/client, @supabase/supabase-js, @tanstack/react-table and 14 more | 487 | 0 | 2 | 747 | 80 |
| [Jatin-Roopchandani/LORE](projects/Jatin-Roopchandani__LORE.md) | @testing-library/react, @testing-library/user-event | 263 | 0 | 0 | 2,368 | 1 |
| [jay-sahnan/signal](projects/jay-sahnan__signal.md) | @clerk/nextjs, @supabase/supabase-js, @testing-library/react, @vitejs/plugin-react and 6 more | 550 | 0 | 0 | 784 | 148 |
| [Jazee6/easy-auth](projects/Jazee6__easy-auth.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @tanstack/react-table and 11 more | 203 | 0 | 0 | 253 | 167 |
| [JBernard90/boursedutemps1](projects/JBernard90__boursedutemps1.md) | @supabase/supabase-js, jose, jsonwebtoken, pg and 1 more | 83 | 0 | 0 | 21 | 14 |
| [JDIZM/supabase-express-api](projects/JDIZM__supabase-express-api.md) | @sentry/node, @supabase/supabase-js, cors, drizzle-orm and 8 more | 83 | 0 | 0 | 1,298 | 35 |
| [JeanMeche/ssr-v19](projects/JeanMeche__ssr-v19.md) | elysia, fastify, rxjs | 14 | 0 | 0 | 1 | 3 |
| [JeffreyHyer/grandmaster](projects/JeffreyHyer__grandmaster.md) | date-fns, nodemailer, redis | 27 | 0 | 0 | 10 | 5 |
| [Jeffreyjacob/circlepot_api](projects/Jeffreyjacob__circlepot_api.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/config, @nestjs/core and 12 more | 109 | 0 | 0 | 460 | 130 |
| [Jeffreyjacob/trustcart_api](projects/Jeffreyjacob__trustcart_api.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/config, @nestjs/core and 16 more | 80 | 0 | 0 | 156 | 64 |
| [JeffreyNijs/mimlet](projects/JeffreyNijs__mimlet.md) | graphql, rxjs, valibot, vite and 2 more | 321 | 0 | 0 | 466 | 109 |
| [Jeffrhua/Beacon](projects/Jeffrhua__Beacon.md) | better-auth, playwright, resend, svelte and 1 more | 37 | 0 | 0 | 1 | 2 |
| [jellydn/next-validations](projects/jellydn__next-validations.md) | @testing-library/react, next, react, react-dom and 3 more | 25 | 0 | 0 | 14 | 2 |
| [Jeremi-hennge/TanStack-Form-Snap](projects/Jeremi-hennge__TanStack-Form-Snap.md) | @tanstack/react-form, react, react-dom, tailwindcss and 1 more | 12 | 0 | 1 | 31 | 0 |
| [JesunAhmadUshno/PRISM](projects/JesunAhmadUshno__PRISM.md) | @testing-library/react, @vitejs/plugin-react, vite, vitest | 43 | 0 | 0 | 60 | 1 |
| [JesusP2/tetres](projects/JesusP2__tetres.md) |  | 163 | 0 | 0 | 0 | 0 |
| [JetseVerschuren/Hermes](projects/JetseVerschuren__Hermes.md) | jsonwebtoken | 21 | 0 | 0 | 1 | 8 |
| [jetstreamapp/jetstream](projects/jetstreamapp__jetstream.md) | @aws-sdk/client-s3, @prisma/client, @sentry/node, @tanstack/react-table and 25 more | 4,316 | 0 | 3 | 5,211 | 403 |
| [jilio/telebugs-mcp](projects/jilio__telebugs-mcp.md) | express, react, react-dom, tailwindcss | 32 | 0 | 0 | 14 | 0 |
| [Jim-NestJS-Admin/server](projects/Jim-NestJS-Admin__server.md) | @anthropic-ai/sdk, @aws-sdk/client-s3, @nestjs/bullmq, @nestjs/cli and 17 more | 648 | 0 | 0 | 4,731 | 335 |
| [jins-coder/uReact](projects/jins-coder__uReact.md) | react, react-dom | 110 | 0 | 0 | 151 | 37 |
| [JiunMHsu/nest-project-template](projects/JiunMHsu__nest-project-template.md) | @nestjs/axios, @nestjs/cli, @nestjs/config, @nestjs/event-emitter and 13 more | 68 | 0 | 0 | 22 | 0 |
| [JJWayne119/taller-3-muestras-planetarias](projects/JJWayne119__taller-3-muestras-planetarias.md) | @nestjs/cli, @nestjs/core, @nestjs/graphql, @nestjs/serve-static and 4 more | 17 | 0 | 0 | 74 | 30 |
| [JLAcostaEC/fluentui-svelte](projects/JLAcostaEC__fluentui-svelte.md) | @sveltejs/kit, playwright, svelte, vite and 1 more | 358 | 0 | 0 | 36 | 1 |
| [jln13x/ui.jln.dev](projects/jln13x__ui.jln.dev.md) | @tanstack/react-query, @trpc/server, drizzle-orm, mysql2 and 4 more | 292 | 0 | 0 | 357 | 143 |
| [jmilinovich/grove](projects/jmilinovich__grove.md) | @anthropic-ai/sdk, vitest, zod | 49 | 0 | 0 | 94 | 0 |
| [JoanRoucoux/react-starter-web](projects/JoanRoucoux__react-starter-web.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 10 more | 89 | 0 | 0 | 193 | 18 |
| [Jobflow-io/effect-playwright](projects/Jobflow-io__effect-playwright.md) | playwright, vite, vitest | 43 | 0 | 0 | 0 | 0 |
| [joecohens/epoch](projects/joecohens__epoch.md) | date-fns, next, react, react-dom and 1 more | 30 | 0 | 0 | 66 | 3 |
| [joergkrause/rxjs-workshop](projects/joergkrause__rxjs-workshop.md) | rxjs | 73 | 0 | 43 | 6 | 0 |
| [johanguse/cloudflare-fullstack-boilerplate](projects/johanguse__cloudflare-fullstack-boilerplate.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @trpc/server and 13 more | 162 | 0 | 0 | 348 | 27 |
| [Johnyyy1/agentorchestrator](projects/Johnyyy1__agentorchestrator.md) | drizzle-orm, next, pg, pg-boss and 4 more | 151 | 0 | 0 | 651 | 100 |
| [JoinTheAlliance/discord-docsbot](projects/JoinTheAlliance__discord-docsbot.md) | @supabase/supabase-js | 9 | 0 | 0 | 1 | 2 |
| [jokull/blog](projects/jokull__blog.md) | @tanstack/react-router, @vitejs/plugin-react, kysely, react and 4 more | 171 | 0 | 0 | 99 | 57 |
| [jokull/db-result](projects/jokull__db-result.md) | kysely, mysql2, pg | 41 | 0 | 0 | 63 | 8 |
| [jokull/openapi-safe-fetch](projects/jokull__openapi-safe-fetch.md) | openapi-fetch, zod | 23 | 0 | 0 | 22 | 0 |
| [jokull/rvkfoodie](projects/jokull__rvkfoodie.md) | @tanstack/react-router, @vitejs/plugin-react, better-auth, graphql and 6 more | 174 | 0 | 0 | 41 | 53 |
| [JonasBaeumer/AgentWallet](projects/JonasBaeumer__AgentWallet.md) | bullmq, fastify, pino | 130 | 0 | 0 | 38 | 5 |
| [jooosi-project/windpress](projects/jooosi-project__windpress.md) | @vitejs/plugin-react, react, react-dom, tailwindcss and 3 more | 161 | 0 | 0 | 71 | 20 |
| [JoostKiens/fahsai](projects/JoostKiens__fahsai.md) | @supabase/supabase-js, @tanstack/react-query, @vitejs/plugin-react, astro and 9 more | 481 | 0 | 0 | 306 | 47 |
| [josegoval/nif-dni-nie-cif-validation](projects/josegoval__nif-dni-nie-cif-validation.md) | @vitejs/plugin-react, astro, express, next and 8 more | 182 | 0 | 0 | 74 | 69 |
| [josehdez01/torero-mq](projects/josehdez01__torero-mq.md) | bullmq, ioredis, vitest, zod | 23 | 0 | 0 | 68 | 9 |
| [josephgodwinkimani/tRPC-fastify-starter](projects/josephgodwinkimani__tRPC-fastify-starter.md) |  | 10 | 0 | 0 | 0 | 0 |
| [JSisques/nestjs-kit](projects/JSisques__nestjs-kit.md) | @mikro-orm/core, @mikro-orm/nestjs, @mikro-orm/postgresql, @nestjs/core and 5 more | 77 | 0 | 0 | 78 | 32 |
| [jskits/openapi-chain](projects/jskits__openapi-chain.md) | @tanstack/react-query, axios, next, openapi-fetch and 6 more | 188 | 0 | 0 | 42 | 89 |
| [JSPrismarine/JSPrismarine](projects/JSPrismarine__JSPrismarine.md) | jose, vite | 6,186 | 0 | 0 | 10 | 118 |
| [Jubstaaa/hono-telescope](projects/Jubstaaa__hono-telescope.md) | @tanstack/react-query, @tanstack/react-table, @testing-library/react, @vitejs/plugin-react and 8 more | 119 | 0 | 0 | 88 | 5 |
| [JuerGenie/valiload](projects/JuerGenie__valiload.md) | valibot | 17 | 0 | 0 | 0 | 5 |
| [JuhG/zero-openauth-tanstack](projects/JuhG__zero-openauth-tanstack.md) | @tanstack/react-router, react, react-dom, valibot | 22 | 0 | 0 | 9 | 1 |
| [JulesNsenda/ezsign](projects/JulesNsenda__ezsign.md) | @aws-sdk/client-s3, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 10 more | 373 | 0 | 0 | 974 | 1,954 |
| [julia-script/effectmq](projects/julia-script__effectmq.md) | next, react, react-dom, redis and 2 more | 84 | 0 | 0 | 16 | 46 |
| [julianmaggio/mantou](projects/julianmaggio__mantou.md) |  | 57 | 0 | 0 | 0 | 0 |
| [julianmaggio/personal-website](projects/julianmaggio__personal-website.md) | @vitejs/plugin-react, elysia, react, react-dom and 2 more | 61 | 0 | 0 | 44 | 12 |
| [julianpoemp/nestjs-redox](projects/julianpoemp__nestjs-redox.md) | @nestjs/core, @nestjs/platform-fastify, @nestjs/serve-static, @nestjs/swagger and 5 more | 38 | 0 | 0 | 17 | 10 |
| [jurismind-dev/LawClaw](projects/jurismind-dev__LawClaw.md) | @testing-library/react, react, react-dom, zustand | 466 | 0 | 0 | 420 | 0 |
| [justinwaite/tanstack-form-utils](projects/justinwaite__tanstack-form-utils.md) | @tanstack/react-form, @vitejs/plugin-react, playwright, react and 3 more | 43 | 0 | 7 | 117 | 6 |
| [JWhite212/medication-tracker](projects/JWhite212__medication-tracker.md) | drizzle-orm, jose, playwright, resend and 5 more | 528 | 0 | 2 | 1,284 | 100 |
| [k-mesniankin/smart-home-media-assistant-telegram-bot](projects/k-mesniankin__smart-home-media-assistant-telegram-bot.md) | @mikro-orm/core | 92 | 0 | 38 | 1 | 0 |
| [KairuiLiu/buy-me-a-big-mac](projects/KairuiLiu__buy-me-a-big-mac.md) | svelte, vite | 57 | 0 | 0 | 2 | 1 |
| [Kak0ytachel/BattleshipBackend](projects/Kak0ytachel__BattleshipBackend.md) | fastify, pg | 4 | 0 | 0 | 1 | 0 |
| [kamaal111/hono-standard-openapi](projects/kamaal111__hono-standard-openapi.md) | hono, valibot, vitest, zod | 38 | 0 | 0 | 196 | 10 |
| [kamishakerian-alt/agent-working-like-comet-browser](projects/kamishakerian-alt__agent-working-like-comet-browser.md) | playwright, zod | 7 | 0 | 0 | 180 | 0 |
| [kanaru-ssk/kanaru-jp](projects/kanaru-ssk__kanaru-jp.md) | hono | 18 | 0 | 0 | 1 | 0 |
| [kanaru-ssk/trinity-study](projects/kanaru-ssk__trinity-study.md) | hono, zod | 30 | 0 | 0 | 24 | 0 |
| [Kanttiinit/web](projects/Kanttiinit__web.md) | date-fns | 73 | 0 | 0 | 3 | 11 |
| [Kareem411/TriCache](projects/Kareem411__TriCache.md) | @nestjs/cache-manager, @nestjs/core, @tanstack/react-table, drizzle-orm and 9 more | 366 | 0 | 0 | 112 | 115 |
| [karlomikus/vue-salt-rim](projects/karlomikus__vue-salt-rim.md) | openapi-fetch, vue | 68 | 0 | 0 | 156 | 18 |
| [KarthikAravindR/infinite-canvas](projects/KarthikAravindR__infinite-canvas.md) | @vitejs/plugin-react, playwright, react, react-dom and 2 more | 26 | 0 | 0 | 42 | 1 |
| [Katty020/AMS](projects/Katty020__AMS.md) | axios, jsonwebtoken, mysql2, next and 3 more | 22 | 0 | 0 | 30 | 23 |
| [KauanCerqueira/Arc.](projects/KauanCerqueira__Arc..md) | @tanstack/react-query, axios, next, react and 1 more | 166 | 0 | 0 | 793 | 27 |
| [KazeTachinuu/gladia-to-obs](projects/KazeTachinuu__gladia-to-obs.md) | elysia, svelte, tailwindcss, zod | 40 | 0 | 0 | 4 | 1 |
| [KD-MM2/crock](projects/KD-MM2__crock.md) | react, react-dom, tailwindcss, zod and 1 more | 101 | 0 | 0 | 213 | 0 |
| [keithagroves/Elysia-mcp](projects/keithagroves__Elysia-mcp.md) |  | 2 | 0 | 0 | 0 | 0 |
| [Kered13/wits-and-wagers](projects/Kered13__wits-and-wagers.md) | cors, rxjs, valibot | 119 | 0 | 0 | 64 | 168 |
| [kerwanp/adonis-cockpit](projects/kerwanp__adonis-cockpit.md) | @tanstack/react-form, @tanstack/react-query, date-fns, react and 2 more | 227 | 0 | 0 | 76 | 33 |
| [Kesowa/Aru-Server](projects/Kesowa__Aru-Server.md) | cors, rxjs, socket.io | 239 | 0 | 0 | 6 | 64 |
| [kevboutin/affirm](projects/kevboutin__affirm.md) | hono, jose, mongoose, pino and 2 more | 61 | 0 | 0 | 174 | 9 |
| [keverw/unirend](projects/keverw__unirend.md) | @vitejs/plugin-react, fastify, react, react-dom and 2 more | 422 | 0 | 0 | 172 | 121 |
| [kevinbioj/bus-tracker-2](projects/kevinbioj__bus-tracker-2.md) | @tanstack/react-query, @tanstack/react-router, @vitejs/plugin-react, drizzle-orm and 8 more | 468 | 0 | 0 | 1,702 | 773 |
| [KevinBonnoron/sirene](projects/KevinBonnoron__sirene.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, react and 3 more | 229 | 0 | 0 | 364 | 40 |
| [khadka27/commix](projects/khadka27__commix.md) | @prisma/client, axios, date-fns, next and 6 more | 101 | 0 | 10 | 409 | 49 |
| [KhaledSaeed18/team-flow](projects/KhaledSaeed18__team-flow.md) | @tanstack/react-query, @tanstack/react-router, @vitejs/plugin-react, astro and 10 more | 294 | 0 | 0 | 541 | 434 |
| [khangpt2k6/-CaresLink](projects/khangpt2k6__-CaresLink.md) | @clerk/nextjs, @vitejs/plugin-react, date-fns, express and 7 more | 231 | 0 | 0 | 814 | 272 |
| [khilesh321/toolix-ai](projects/khilesh321__toolix-ai.md) | @clerk/nextjs, axios, next, react and 3 more | 48 | 0 | 0 | 155 | 2 |
| [khusenov/frontend-boilerplate](projects/khusenov__frontend-boilerplate.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 9 more | 271 | 0 | 0 | 1,030 | 50 |
| [kibertoad/layered-loader](projects/kibertoad__layered-loader.md) | fastify, ioredis, pg, vitest and 1 more | 141 | 0 | 0 | 117 | 96 |
| [KilDoomWise/notcode](projects/KilDoomWise__notcode.md) | elysia, zod | 32 | 0 | 0 | 96 | 0 |
| [Kimbatt/torrent-creator](projects/Kimbatt__torrent-creator.md) | svelte, vite | 13 | 0 | 0 | 0 | 1 |
| [kindaiau/kindai-estimating-suite](projects/kindaiau__kindai-estimating-suite.md) | @aws-sdk/client-s3, @supabase/supabase-js, @tanstack/react-query, @trpc/server and 14 more | 316 | 0 | 0 | 1,524 | 116 |
| [KingCosmic/BardsBallad](projects/KingCosmic__BardsBallad.md) | @tanstack/react-form, @tanstack/react-query, axios, react and 3 more | 303 | 0 | 0 | 369 | 4 |
| [KingPin/Garrul](projects/KingPin__Garrul.md) | hono, vitest | 479 | 0 | 0 | 407 | 0 |
| [KingSand08/GameTrees](projects/KingSand08__GameTrees.md) |  | 197 | 0 | 0 | 0 | 0 |
| [KingsIke/flutterwave](projects/KingsIke__flutterwave.md) | axios, pg, sequelize | 42 | 0 | 0 | 9 | 0 |
| [Kiranism/next-shadcn-dashboard-starter](projects/Kiranism__next-shadcn-dashboard-starter.md) | @clerk/nextjs, @tanstack/react-form, @tanstack/react-query, @tanstack/react-table and 8 more | 330 | 0 | 0 | 406 | 390 |
| [kiranojhanp/pgbuddy](projects/kiranojhanp__pgbuddy.md) | drizzle-orm, kysely, valibot, yup and 1 more | 77 | 0 | 0 | 226 | 9 |
| [kiranojhanp/prapti](projects/kiranojhanp__prapti.md) | valibot, yup | 20 | 0 | 0 | 2 | 0 |
| [KirillMikhailov442/id-api](projects/KirillMikhailov442__id-api.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/cqrs and 12 more | 556 | 0 | 0 | 1,494 | 259 |
| [kitschpatrol/astro-media-kit](projects/kitschpatrol__astro-media-kit.md) | astro, playwright, vitest | 181 | 0 | 0 | 152 | 1 |
| [Kitsuden/kitsuden](projects/Kitsuden__kitsuden.md) | @anthropic-ai/sdk, @aws-sdk/client-s3, @sveltejs/kit, astro and 11 more | 1,443 | 0 | 13 | 2,123 | 198 |
| [KJ-devs/supportHelperv2](projects/KJ-devs__supportHelperv2.md) | @aws-sdk/client-s3, @tanstack/react-query, axios, jsonwebtoken and 6 more | 830 | 0 | 7 | 51 | 86 |
| [KJ-Script/framework](projects/KJ-Script__framework.md) | playwright | 7 | 0 | 0 | 4 | 3 |
| [klerick/nestjs-json-api](projects/klerick__nestjs-json-api.md) | @mikro-orm/core, @mikro-orm/nestjs, @mikro-orm/postgresql, axios and 3 more | 704 | 0 | 4 | 22 | 3 |
| [Klorenn/Nurea-App](projects/Klorenn__Nurea-App.md) | @prisma/client, @supabase/supabase-js, @tanstack/react-query, @testing-library/react and 9 more | 601 | 0 | 0 | 1,718 | 2,244 |
| [koii-network/koii-node](projects/koii-network__koii-node.md) | @aws-sdk/client-s3, @testing-library/user-event, axios, cookie-parser and 2 more | 1,255 | 0 | 0 | 108 | 24 |
| [KoZsombat/money-management-app](projects/KoZsombat__money-management-app.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/throttler and 13 more | 121 | 0 | 0 | 432 | 108 |
| [KrakeKrake/P92-GeoTab-Road-Compliance](projects/KrakeKrake__P92-GeoTab-Road-Compliance.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, @testing-library/user-event and 3 more | 300 | 0 | 0 | 3,138 | 15 |
| [Kreedzt/imgproxy-saver](projects/Kreedzt__imgproxy-saver.md) | fastify | 21 | 0 | 0 | 7 | 3 |
| [kriasoft/react-starter-kit](projects/kriasoft__react-starter-kit.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, @testing-library/user-event and 15 more | 136 | 0 | 0 | 167 | 58 |
| [KRTirtho/schoolacious](projects/KRTirtho__schoolacious.md) |  | 253 | 0 | 0 | 0 | 0 |
| [KS-archive/next-spork-x](projects/KS-archive__next-spork-x.md) | @aws-sdk/client-s3, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 8 more | 544 | 0 | 0 | 280 | 353 |
| [kschrade/apollo-connectors-apollo-server](projects/kschrade__apollo-connectors-apollo-server.md) | @apollo/server, graphql, vitest | 9 | 0 | 0 | 22 | 0 |
| [kubuno/core](projects/kubuno__core.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 7 more | 1,187 | 0 | 0 | 910 | 43 |
| [kwy404/Raiko.js](projects/kwy404__Raiko.js.md) | elysia, next, react, react-dom and 2 more | 107 | 0 | 0 | 7 | 2 |
| [KyroHub/CopticCompass](projects/KyroHub__CopticCompass.md) | @supabase/supabase-js, next, react, react-dom and 3 more | 776 | 0 | 0 | 1,020 | 266 |
| [Kyubey-kub/Web-Based-Car-Showroom-Management-System](projects/Kyubey-kub__Web-Based-Car-Showroom-Management-System.md) | cors, date-fns, jsonwebtoken, pg | 50 | 0 | 0 | 473 | 26 |
| [labcabrera/rmu-api-attack-tables](projects/labcabrera__rmu-api-attack-tables.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/cqrs and 9 more | 108 | 0 | 0 | 443 | 79 |
| [labcabrera/rmu-api-core](projects/labcabrera__rmu-api-core.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/cqrs and 12 more | 582 | 0 | 0 | 5,601 | 465 |
| [labcabrera/rmu-api-items](projects/labcabrera__rmu-api-items.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/cqrs and 12 more | 196 | 0 | 0 | 772 | 129 |
| [labcabrera/rmu-api-media](projects/labcabrera__rmu-api-media.md) | @aws-sdk/client-s3, @nestjs/cli, @nestjs/config, @nestjs/core and 12 more | 127 | 0 | 0 | 519 | 104 |
| [labcabrera/rmu-api-npcs](projects/labcabrera__rmu-api-npcs.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/cqrs and 12 more | 126 | 0 | 0 | 514 | 96 |
| [labcabrera/rmu-api-spells](projects/labcabrera__rmu-api-spells.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/cqrs and 12 more | 168 | 0 | 0 | 1,803 | 119 |
| [labcabrera/rmu-api-strategic](projects/labcabrera__rmu-api-strategic.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/cqrs and 12 more | 789 | 0 | 0 | 2,905 | 431 |
| [labcabrera/rmu-api-tactical](projects/labcabrera__rmu-api-tactical.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/cqrs and 12 more | 756 | 0 | 0 | 1,825 | 329 |
| [labcabrera/rmu-api-tactical-board](projects/labcabrera__rmu-api-tactical-board.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/cqrs and 12 more | 62 | 0 | 0 | 240 | 60 |
| [labcabrera/rmu-api-users](projects/labcabrera__rmu-api-users.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/cqrs and 11 more | 226 | 0 | 0 | 1,062 | 170 |
| [Lachee/reddit-download](projects/Lachee__reddit-download.md) | redis, svelte, tailwindcss, vite and 2 more | 53 | 0 | 0 | 209 | 0 |
| [Laosing/cute-cat-avatars](projects/Laosing__cute-cat-avatars.md) | elysia | 8 | 0 | 0 | 0 | 0 |
| [Lapis0875/hackathon-fe-vite](projects/Lapis0875__hackathon-fe-vite.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, openapi-fetch and 5 more | 28 | 0 | 0 | 52 | 2 |
| [Larrybin/saas_template](projects/Larrybin__saas_template.md) | @aws-sdk/client-s3, @tanstack/react-query, @testing-library/react, better-auth and 10 more | 669 | 0 | 0 | 546 | 618 |
| [LarsLrn/orcai](projects/LarsLrn__orcai.md) | @aws-sdk/client-s3, @tanstack/react-form, @tanstack/react-query, @tanstack/react-router and 14 more | 2,147 | 0 | 0 | 2,774 | 1,321 |
| [lastshotlabs/slingshot](projects/lastshotlabs__slingshot.md) | @aws-sdk/client-s3, @tanstack/react-router, bullmq, drizzle-orm and 6 more | 2,856 | 0 | 0 | 4,832 | 552 |
| [laststance/nsx](projects/laststance__nsx.md) | @prisma/client, @reduxjs/toolkit, @sentry/node, @testing-library/react and 20 more | 286 | 0 | 1 | 890 | 61 |
| [LBDavid98/pgboss-scheduler](projects/LBDavid98__pgboss-scheduler.md) | fastify, pg, pg-boss | 18 | 0 | 0 | 16 | 58 |
| [leaderboardsgg/leaderboard-site](projects/leaderboardsgg__leaderboard-site.md) | nuxt, tailwindcss, vite, vue | 104 | 0 | 0 | 5 | 1 |
| [LeagueToolkit/ltk-manager](projects/LeagueToolkit__ltk-manager.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @tanstack/react-table and 9 more | 3,197 | 0 | 0 | 11,131 | 2,566 |
| [leanprover/vscode-lean4](projects/leanprover__vscode-lean4.md) | react, react-dom | 178 | 0 | 0 | 130 | 7 |
| [Leejere/guitar-helper](projects/Leejere__guitar-helper.md) | svelte, vite | 20 | 0 | 0 | 0 | 1 |
| [LeGeRyChEeSe/luavault](projects/LeGeRyChEeSe__luavault.md) | svelte, tailwindcss | 110 | 0 | 0 | 0 | 1 |
| [leggedrobotics/kleinkram](projects/leggedrobotics__kleinkram.md) | @aws-sdk/client-s3, @nestjs/cli, @nestjs/config, @nestjs/core and 21 more | 1,008 | 0 | 1 | 1,607 | 1,089 |
| [Lemao81/claude-online-courses-app](projects/Lemao81__claude-online-courses-app.md) | @aws-sdk/client-s3, @tanstack/react-form, @tanstack/react-query, @tanstack/react-router and 10 more | 178 | 0 | 0 | 207 | 43 |
| [lenneTech/nest-server](projects/lenneTech__nest-server.md) | @aws-sdk/client-s3, @nestjs/cli, @nestjs/core, @nestjs/graphql and 28 more | 1,170 | 0 | 7 | 3,585 | 469 |
| [LeoMartinDev/voy](projects/LeoMartinDev__voy.md) |  | 189 | 0 | 0 | 0 | 0 |
| [Leoymstudio/Leoymstudio.github.io](projects/Leoymstudio__Leoymstudio.github.io.md) | astro | 17 | 0 | 0 | 4 | 0 |
| [Leppy-oss/Leppy-oss.github.io](projects/Leppy-oss__Leppy-oss.github.io.md) | astro, tailwindcss | 14 | 0 | 0 | 9 | 2 |
| [leprekonsg/beat-the-scalper](projects/leprekonsg__beat-the-scalper.md) | @vitejs/plugin-react, playwright, react, react-dom and 3 more | 94 | 0 | 0 | 221 | 1 |
| [Levidavidspublic/pomelo](projects/Levidavidspublic__pomelo.md) | ai, ioredis, react, react-dom and 1 more | 1,845 | 0 | 0 | 2,045 | 204 |
| [lfnovo/open-notebook](projects/lfnovo__open-notebook.md) | @tanstack/react-query, @testing-library/react, axios, date-fns and 10 more | 298 | 0 | 0 | 2,036 | 80 |
| [lfpoulain/Cornelius](projects/lfpoulain__Cornelius.md) | @vitejs/plugin-react, fastify, openai, react and 3 more | 403 | 0 | 0 | 461 | 22 |
| [LibirSoft/elysia-adapter](projects/LibirSoft__elysia-adapter.md) | elysia | 90 | 0 | 0 | 4 | 4 |
| [lidofinance/csm-prover-tool](projects/lidofinance__csm-prover-tool.md) | @nestjs/config, @nestjs/terminus, rxjs, supertest | 92 | 0 | 0 | 3 | 2 |
| [lifefloating/nestjs-project-template](projects/lifefloating__nestjs-project-template.md) | @aws-sdk/client-s3, @nestjs/cli, @nestjs/config, @nestjs/core and 13 more | 48 | 1 | 2 | 158 | 31 |
| [light-cloud-com/tutorial-saas-starter](projects/light-cloud-com__tutorial-saas-starter.md) | better-auth, drizzle-orm, next, openai and 8 more | 132 | 0 | 0 | 409 | 91 |
| [ligtas-labs/safety-first-web](projects/ligtas-labs__safety-first-web.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 8 more | 157 | 0 | 0 | 1,193 | 36 |
| [linhgrr/rinkuzu](projects/linhgrr__rinkuzu.md) | @aws-sdk/client-s3, @testing-library/react, @testing-library/user-event, mongoose and 8 more | 2,596 | 0 | 0 | 9,149 | 2,436 |
| [linuxfoundation/lfx-self-serve](projects/linuxfoundation__lfx-self-serve.md) | @aws-sdk/client-s3, date-fns, playwright, rxjs and 2 more | 6,089 | 0 | 9 | 2,799 | 117 |
| [linxule/mcp-music-studio](projects/linxule__mcp-music-studio.md) | cors, express, vite, vitest and 1 more | 349 | 0 | 0 | 219 | 4 |
| [LisovskiyIvan/captioncraft-frontend](projects/LisovskiyIvan__captioncraft-frontend.md) | vue | 7 | 0 | 0 | 2 | 6 |
| [LizAinslie/waku-tanstack-poc](projects/LizAinslie__waku-tanstack-poc.md) |  | 9 | 0 | 0 | 0 | 0 |
| [LMartinsSS/api-gateway](projects/LMartinsSS__api-gateway.md) | fastify | 8 | 0 | 0 | 17 | 2 |
| [lmatosevic/appweaver](projects/lmatosevic__appweaver.md) | @prisma/client, @tanstack/react-query, bullmq, fastify and 7 more | 1,984 | 0 | 0 | 5 | 0 |
| [lobehub/lobe-chat](projects/lobehub__lobe-chat.md) | @aws-sdk/client-s3, drizzle-orm, vite, vitest and 1 more | 14,190 | 0 | 0 | 72 | 1 |
| [Logan2234/loomkeep](projects/Logan2234__loomkeep.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/event-emitter and 23 more | 2,431 | 0 | 0 | 9,128 | 234 |
| [Lokeshchowdary11-ux/tomato-live](projects/Lokeshchowdary11-ux__tomato-live.md) | @vitejs/plugin-react, bullmq, cors, helmet and 9 more | 49 | 0 | 2 | 296 | 15 |
| [Lokicoule/nestjs-cognito](projects/Lokicoule__nestjs-cognito.md) | @nestjs/config, @nestjs/core, @nestjs/graphql, @nestjs/jwt and 6 more | 225 | 0 | 0 | 30 | 16 |
| [Lomray-Software/vite-ssr-boost](projects/Lomray-Software__vite-ssr-boost.md) | @testing-library/react, express, fastify, react and 4 more | 363 | 0 | 0 | 517 | 54 |
| [lossofgenerality/ccn-tv](projects/lossofgenerality__ccn-tv.md) | @aws-sdk/client-s3, bullmq, cookie-parser, cors and 10 more | 2,808 | 0 | 100 | 67 | 9 |
| [Louvin-dev/gtps-login-backend](projects/Louvin-dev__gtps-login-backend.md) | cors, express | 1 | 0 | 0 | 17 | 0 |
| [lpgera/dirigera-web](projects/lpgera__dirigera-web.md) | @apollo/server, @vitejs/plugin-react, express, graphql and 5 more | 54 | 0 | 0 | 63 | 13 |
| [lpreaux/invoice-app](projects/lpreaux__invoice-app.md) | @tanstack/react-query, @trpc/server, drizzle-orm, mysql2 and 4 more | 31 | 0 | 0 | 51 | 18 |
| [lubiah/better-auth-mikro-orm](projects/lubiah__better-auth-mikro-orm.md) | @mikro-orm/core, better-auth, vitest | 16 | 0 | 0 | 23 | 0 |
| [LUCABOTT/RouteMind](projects/LUCABOTT__RouteMind.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/jwt and 16 more | 151 | 0 | 0 | 225 | 17 |
| [Lucas-Cast/college-API](projects/Lucas-Cast__college-API.md) | cors, pg, sequelize | 16 | 0 | 0 | 0 | 3 |
| [LucasFSouza552/role-play-game-api](projects/LucasFSouza552__role-play-game-api.md) | cors, express, jsonwebtoken, pg and 1 more | 120 | 0 | 0 | 32 | 39 |
| [LuckyTheGre8/AEGIS-SRE](projects/LuckyTheGre8__AEGIS-SRE.md) | next, react, react-dom, stripe and 2 more | 68 | 0 | 0 | 281 | 28 |
| [LuisChavezz/lazzar-erp](projects/LuisChavezz__lazzar-erp.md) | @tanstack/react-form, @tanstack/react-query, axios, date-fns and 7 more | 3,666 | 0 | 0 | 4,206 | 1,858 |
| [luisignaciocc/ytmusic-scrobbler-web](projects/luisignaciocc__ytmusic-scrobbler-web.md) | @anthropic-ai/sdk, next-auth, resend, rxjs and 1 more | 147 | 0 | 0 | 15 | 21 |
| [LuisNSantana/cleo-agent](projects/LuisNSantana__cleo-agent.md) | @supabase/supabase-js, @tanstack/react-query, date-fns, next and 4 more | 919 | 0 | 0 | 1,096 | 922 |
| [LuisSky/nodejs-login-api](projects/LuisSky__nodejs-login-api.md) | jsonwebtoken, pg | 48 | 0 | 0 | 7 | 1 |
| [LuizGuimaraesz/nest-aws-terraform](projects/LuizGuimaraesz__nest-aws-terraform.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/jwt and 4 more | 21 | 0 | 0 | 111 | 37 |
| [LukasCS/party-finder](projects/LukasCS__party-finder.md) | @nestjs/cli, @nestjs/core, @nestjs/jwt, @nestjs/serve-static and 9 more | 25 | 0 | 0 | 175 | 22 |
| [lukeol11/dog-food-monitor](projects/lukeol11__dog-food-monitor.md) | @nestjs/cache-manager, @nestjs/cli, @nestjs/config, @nestjs/core and 9 more | 118 | 0 | 0 | 633 | 45 |
| [lukevella/rallly](projects/lukevella__rallly.md) | @aws-sdk/client-s3, @prisma/client, @tanstack/react-query, @testing-library/react and 13 more | 1,443 | 0 | 0 | 2,412 | 90 |
| [LuluDeer/AutoCodeFlow](projects/LuluDeer__AutoCodeFlow.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/config, @nestjs/core and 32 more | 5,113 | 0 | 4 | 26,368 | 4,112 |
| [luomus/lajistore](projects/luomus__lajistore.md) | @nestjs/axios, @nestjs/cache-manager, @nestjs/cli, @nestjs/core and 10 more | 336 | 0 | 16 | 61 | 78 |
| [lviardcretat/recepto-old](projects/lviardcretat__recepto-old.md) | nuxt, tailwindcss, vue | 149 | 0 | 0 | 0 | 0 |
| [lynx-r/nestjs-cqrs-starter](projects/lynx-r__nestjs-cqrs-starter.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/cqrs and 7 more | 42 | 0 | 0 | 67 | 35 |
| [M0RAKINY0/moraq](projects/M0RAKINY0__moraq.md) | ioredis, redis, vitest | 41 | 0 | 0 | 9 | 12 |
| [m9tdev/effect-prisma-generator](projects/m9tdev__effect-prisma-generator.md) | @prisma/client | 8 | 0 | 0 | 0 | 0 |
| [maazkhaled/TenderFit](projects/maazkhaled__TenderFit.md) | playwright | 159 | 0 | 0 | 0 | 0 |
| [MaciejGarncarski/twitch-chat-bot](projects/MaciejGarncarski__twitch-chat-bot.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, @vitejs/plugin-react and 8 more | 185 | 0 | 0 | 292 | 55 |
| [MaddyUnderStars/shoot](projects/MaddyUnderStars__shoot.md) | @aws-sdk/client-s3, bullmq, cors, jsonwebtoken and 5 more | 252 | 0 | 0 | 697 | 31 |
| [MadeiraVitor/groundshirts-api](projects/MadeiraVitor__groundshirts-api.md) | @prisma/client, fastify, pg, vitest and 1 more | 35 | 0 | 0 | 101 | 6 |
| [maevsi/vibetype](projects/maevsi__vibetype.md) | @aws-sdk/client-s3, graphql, ioredis, jose and 6 more | 378 | 0 | 0 | 267 | 14 |
| [MaggieAppleton/elves](projects/MaggieAppleton__elves.md) | cors, supertest, zod | 267 | 0 | 0 | 1,490 | 6 |
| [MahdiHassanGo/FixIt-Frontend](projects/MahdiHassanGo__FixIt-Frontend.md) | jsonwebtoken, next, react, react-dom and 2 more | 87 | 0 | 0 | 277 | 51 |
| [MahmoudDahdouh/musdash](projects/MahmoudDahdouh__musdash.md) | drizzle-orm, elysia, pino, zod | 144 | 0 | 0 | 217 | 2 |
| [mahmudul-elahi/salamatinnovation-backend](projects/mahmudul-elahi__salamatinnovation-backend.md) | @nestjs/bullmq, @nestjs/cache-manager, @nestjs/cli, @nestjs/config and 22 more | 855 | 0 | 2 | 6,959 | 298 |
| [MahmutSibal/KaraHan](projects/MahmutSibal__KaraHan.md) | nuxt | 7 | 0 | 0 | 3 | 0 |
| [Maintainerr/Maintainerr](projects/Maintainerr__Maintainerr.md) | @nestjs/cli, @nestjs/core, @nestjs/event-emitter, @nestjs/schedule and 19 more | 913 | 0 | 0 | 2,943 | 691 |
| [maioradv/nestjs-core](projects/maioradv__nestjs-core.md) | @aws-sdk/client-s3, @nestjs/config, @nestjs/graphql, @nestjs/swagger and 3 more | 88 | 0 | 0 | 22 | 13 |
| [maizoro87/MCP-Debugger-Browserless](projects/maizoro87__MCP-Debugger-Browserless.md) | playwright | 12 | 0 | 0 | 5 | 1 |
| [mako-ai/mako](projects/mako-ai__mako.md) | @testing-library/react, @testing-library/user-event, @vitejs/plugin-react, ai and 19 more | 2,741 | 0 | 0 | 7,358 | 340 |
| [Malicounda/app](projects/Malicounda__app.md) | @aws-sdk/client-s3, @tanstack/react-query, axios, cors and 10 more | 745 | 0 | 1 | 3,201 | 329 |
| [ManatoYamashita/setagayafes-archive](projects/ManatoYamashita__setagayafes-archive.md) | astro, playwright, tailwindcss | 60 | 0 | 0 | 40 | 1 |
| [Mangu-Communications/alice_chains](projects/Mangu-Communications__alice_chains.md) | @tanstack/react-query, @trpc/server, date-fns, mysql2 and 3 more | 272 | 0 | 0 | 314 | 78 |
| [Manogel/jwe-playground](projects/Manogel__jwe-playground.md) | jose | 6 | 0 | 0 | 6 | 1 |
| [Manuel-Antunes/apigw-ws-nest](projects/Manuel-Antunes__apigw-ws-nest.md) | @nestjs/core, @nestjs/graphql, @nestjs/platform-fastify, @nestjs/websockets and 4 more | 65 | 0 | 1 | 103 | 10 |
| [Manuel-Antunes/mikro-orm-neo4j](projects/Manuel-Antunes__mikro-orm-neo4j.md) | @mikro-orm/core, @mikro-orm/nestjs, react, react-dom and 1 more | 123 | 0 | 0 | 6 | 1 |
| [ManuelAngel99/reverse_engineering_v0](projects/ManuelAngel99__reverse_engineering_v0.md) | axios, date-fns, react, react-dom and 3 more | 218 | 0 | 0 | 85 | 9 |
| [ManuelR-T/paperplay](projects/ManuelR-T__paperplay.md) | next, openai, react, react-dom and 2 more | 583 | 0 | 0 | 2,264 | 223 |
| [MapColonies/metatile-queue-populator](projects/MapColonies__metatile-queue-populator.md) | pg-boss, supertest | 40 | 0 | 0 | 13 | 0 |
| [MarcBuzatto/Projeto-Teste](projects/MarcBuzatto__Projeto-Teste.md) | axios, nuxt, passport, rxjs and 3 more | 32 | 0 | 0 | 10 | 6 |
| [marcospcmartins/event-driven-audit-pipeline](projects/marcospcmartins__event-driven-audit-pipeline.md) | @nestjs/core, @nestjs/cqrs, @nestjs/testing, rxjs and 3 more | 46 | 0 | 0 | 76 | 4 |
| [MARIE-js/MARIE.js](projects/MARIE-js__MARIE.js.md) | svelte | 10 | 0 | 0 | 0 | 1 |
| [marinoscar/appbase](projects/marinoscar__appbase.md) | @aws-sdk/client-s3, @prisma/client, @testing-library/react, @testing-library/user-event and 11 more | 1,807 | 0 | 2 | 17,615 | 100 |
| [marinoscar/EnterpriseAppBase](projects/marinoscar__EnterpriseAppBase.md) | @aws-sdk/client-s3, @prisma/client, @testing-library/react, @testing-library/user-event and 12 more | 4,990 | 0 | 2 | 28,789 | 232 |
| [marinoscar/evopath](projects/marinoscar__evopath.md) | @aws-sdk/client-s3, @prisma/client, @testing-library/react, @testing-library/user-event and 11 more | 3,366 | 0 | 2 | 29,838 | 300 |
| [marklai1998/graphql-guard](projects/marklai1998__graphql-guard.md) | @apollo/server, graphql, vitest | 72 | 0 | 0 | 98 | 75 |
| [MarkNjunge/nest-boilerplate](projects/MarkNjunge__nest-boilerplate.md) | @nestjs/cli, @nestjs/core, @nestjs/platform-fastify, @nestjs/swagger and 9 more | 130 | 0 | 1 | 726 | 22 |
| [Markrodriguez1105/werewolf-online](projects/Markrodriguez1105__werewolf-online.md) | express, react, react-dom, socket.io | 17 | 0 | 0 | 20 | 3 |
| [martinhrvn/hive-pal](projects/martinhrvn__hive-pal.md) | @aws-sdk/client-s3, @nestjs/axios, @nestjs/cli, @nestjs/config and 29 more | 1,347 | 0 | 2 | 5,939 | 609 |
| [MartinsOnuoha/countriesNowAPI](projects/MartinsOnuoha__countriesNowAPI.md) | elysia | 52 | 0 | 0 | 0 | 0 |
| [maryamjafari15/react-firebase-authentication](projects/maryamjafari15__react-firebase-authentication.md) | @reduxjs/toolkit, tailwindcss, yup | 12 | 0 | 0 | 13 | 1 |
| [mashateayoub/folio](projects/mashateayoub__folio.md) | better-auth, drizzle-orm, next, nodemailer and 6 more | 138 | 0 | 0 | 458 | 118 |
| [Mastermindzh/react-cookie-consent](projects/Mastermindzh__react-cookie-consent.md) | @vitejs/plugin-react, react, react-dom, vite | 26 | 0 | 0 | 8 | 0 |
| [MatesEngineer/schemasset](projects/MatesEngineer__schemasset.md) | valibot | 29 | 0 | 0 | 10 | 18 |
| [MathewSachin/MathewSachin.GitHub.io](projects/MathewSachin__MathewSachin.GitHub.io.md) | astro, svelte | 74 | 0 | 0 | 9 | 0 |
| [matrv/validation-lib-benchmark](projects/matrv__validation-lib-benchmark.md) | valibot | 5 | 0 | 0 | 4 | 7 |
| [Matt4401/area](projects/Matt4401__area.md) | @nestjs/config, @nestjs/core, @nestjs/microservices, @nestjs/platform-fastify and 18 more | 452 | 0 | 0 | 943 | 29 |
| [MattZ6/my-connection](projects/MattZ6__my-connection.md) | i18next, react, react-i18next | 186 | 0 | 0 | 186 | 0 |
| [maurolores92/kanban-board-back](projects/maurolores92__kanban-board-back.md) | @nestjs/cli, @nestjs/core, @nestjs/jwt, @nestjs/sequelize and 12 more | 86 | 0 | 0 | 353 | 70 |
| [maurolores92/rbac-auth-system-backend](projects/maurolores92__rbac-auth-system-backend.md) | @nestjs/cli, @nestjs/core, @nestjs/jwt, @nestjs/sequelize and 11 more | 68 | 0 | 0 | 243 | 64 |
| [Mavis47/Frontend-Social-Media](projects/Mavis47__Frontend-Social-Media.md) | axios | 36 | 0 | 1 | 70 | 3 |
| [MaxAst/expo-share-extension](projects/MaxAst__expo-share-extension.md) | react, valibot | 29 | 0 | 0 | 8 | 12 |
| [maxgaurav/nestjs-framework-template](projects/maxgaurav__nestjs-framework-template.md) | @mikro-orm/core, @mikro-orm/nestjs, @mikro-orm/postgresql, @nestjs/cli and 15 more | 403 | 0 | 13 | 879 | 83 |
| [MaxTechnics/backstage](projects/MaxTechnics__backstage.md) | @supabase/supabase-js | 40 | 0 | 0 | 1 | 2 |
| [mbifulco/blog](projects/mbifulco__blog.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, @trpc/server and 11 more | 324 | 0 | 0 | 962 | 29 |
| [mc-911/MChatRESTApiServer](projects/mc-911__MChatRESTApiServer.md) | @aws-sdk/client-s3, cookie-parser, cors, jsonwebtoken and 2 more | 21 | 0 | 0 | 11 | 40 |
| [mchestr/plex-manager](projects/mchestr__plex-manager.md) | @prisma/client, @tanstack/react-query, @tanstack/react-table, @testing-library/react and 11 more | 3,678 | 0 | 0 | 18,154 | 591 |
| [MCJack123/remote.craftos-pc.cc](projects/MCJack123__remote.craftos-pc.cc.md) | express | 3 | 0 | 0 | 12 | 3 |
| [mechane-ai/mechane](projects/mechane-ai__mechane.md) | @anthropic-ai/sdk, @tanstack/react-router, @vitejs/plugin-react, jose and 6 more | 2,250 | 0 | 0 | 277 | 16 |
| [Mechanical-Advantage/AdvantageScout2](projects/Mechanical-Advantage__AdvantageScout2.md) | svelte, tailwindcss | 26 | 0 | 0 | 0 | 2 |
| [megistusXYZ/relay-outpost](projects/megistusXYZ__relay-outpost.md) | @tanstack/react-query, cors, drizzle-orm, express and 3 more | 1,896 | 0 | 0 | 216 | 22 |
| [Mehdi-Messaoudene/SocialPlug](projects/Mehdi-Messaoudene__SocialPlug.md) | @prisma/client, @supabase/supabase-js, next, pg and 5 more | 127 | 0 | 0 | 103 | 38 |
| [MennahFarag/openapi-contract-validation-api](projects/MennahFarag__openapi-contract-validation-api.md) | @prisma/client, express, helmet, jsonwebtoken and 3 more | 24 | 0 | 0 | 72 | 23 |
| [meodai/design-book](projects/meodai__design-book.md) | astro, vite, vitest | 214 | 0 | 0 | 31 | 0 |
| [MerlinStacks/overseek](projects/MerlinStacks__overseek.md) | @prisma/client, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 12 more | 1,958 | 0 | 9 | 8,658 | 240 |
| [meteocool/core](projects/meteocool__core.md) | date-fns, openapi-fetch, svelte | 788 | 0 | 0 | 62 | 7 |
| [MeteorProxy/meteor-old](projects/MeteorProxy__meteor-old.md) | fastify | 35 | 0 | 0 | 1 | 0 |
| [mfts/papermark](projects/mfts__papermark.md) | @aws-sdk/client-s3, jsonwebtoken, next-auth, react-hook-form and 1 more | 1,379 | 0 | 0 | 296 | 43 |
| [mgd1984/blackblend-build-north-2026](projects/mgd1984__blackblend-build-north-2026.md) | @vitejs/plugin-react, drizzle-orm, jose, next and 6 more | 145 | 0 | 0 | 422 | 54 |
| [MH-Shawon/rentzquip-frontend](projects/MH-Shawon__rentzquip-frontend.md) | @tanstack/react-form, @tanstack/react-query, date-fns, next and 4 more | 142 | 0 | 0 | 392 | 20 |
| [mhsnook/sunlo](projects/mhsnook__sunlo.md) | @supabase/supabase-js, @tanstack/react-form, @tanstack/react-query, @tanstack/react-router and 10 more | 553 | 0 | 0 | 1,116 | 120 |
| [mhsouza88/tsara-cigana](projects/mhsouza88__tsara-cigana.md) | @testing-library/react, @vitejs/plugin-react, i18next, react and 5 more | 48 | 0 | 0 | 69 | 1 |
| [micaelcf/clinipay](projects/micaelcf__clinipay.md) | @tanstack/react-form, @tanstack/react-router, @tanstack/react-table, @vitejs/plugin-react and 6 more | 308 | 0 | 1 | 155 | 29 |
| [Michael-Za/StreamVault](projects/Michael-Za__StreamVault.md) | @aws-sdk/client-s3, @tanstack/react-query, better-auth, date-fns and 9 more | 262 | 0 | 0 | 376 | 445 |
| [michael/editable](projects/michael__editable.md) | @sveltejs/kit, svelte, tailwindcss, valibot and 2 more | 204 | 0 | 1 | 169 | 53 |
| [Michu19/products-app](projects/Michu19__products-app.md) | @reduxjs/toolkit, @testing-library/react, @testing-library/user-event, axios and 3 more | 34 | 0 | 1 | 46 | 2 |
| [midday-ai/midday](projects/midday-ai__midday.md) | @supabase/supabase-js, @tanstack/react-query, @tanstack/react-router, @trpc/server and 16 more | 2,027 | 0 | 1 | 4,482 | 2,583 |
| [middleapi/orpc](projects/middleapi__orpc.md) | @nestjs/cli, @nestjs/core, @nestjs/platform-fastify, @nestjs/testing and 19 more | 1,181 | 0 | 0 | 1,852 | 670 |
| [MikeDev75015/mongodb-dynamic-api](projects/MikeDev75015__mongodb-dynamic-api.md) | @nestjs/cache-manager, @nestjs/cli, @nestjs/core, @nestjs/jwt and 11 more | 600 | 0 | 0 | 69 | 259 |
| [mikemajesty/nestjs-microservice-boilerplate-api](projects/mikemajesty__nestjs-microservice-boilerplate-api.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/event-emitter and 17 more | 427 | 0 | 1 | 1,570 | 228 |
| [MikePresman/supabase-rr-middleware](projects/MikePresman__supabase-rr-middleware.md) | @supabase/supabase-js | 6 | 0 | 0 | 0 | 0 |
| [mikro-orm/nestjs](projects/mikro-orm__nestjs.md) | @mikro-orm/core, @nestjs/core, @nestjs/testing, rxjs and 3 more | 20 | 0 | 0 | 59 | 4 |
| [mikro-orm/nestjs-realworld-example-app](projects/mikro-orm__nestjs-realworld-example-app.md) | @mikro-orm/core, @mikro-orm/nestjs, @nestjs/cli, @nestjs/core and 8 more | 44 | 0 | 0 | 84 | 51 |
| [MillionSend/millionsend](projects/MillionSend__millionsend.md) | @aws-sdk/client-s3, @sentry/node, @tanstack/react-query, @trpc/server and 13 more | 1,313 | 0 | 0 | 3,209 | 2,633 |
| [Minas990/clean_shop](projects/Minas990__clean_shop.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/cqrs and 5 more | 126 | 0 | 0 | 240 | 134 |
| [MinBZK/par-dpia-form](projects/MinBZK__par-dpia-form.md) | drizzle-orm, fastify, jose, playwright and 3 more | 294 | 0 | 0 | 1,001 | 21 |
| [Minn01/au-helpdesk-backend](projects/Minn01__au-helpdesk-backend.md) | @prisma/client, @supabase/supabase-js, cookie-parser, cors and 5 more | 74 | 0 | 0 | 68 | 48 |
| [minuth/open-api-portal](projects/minuth__open-api-portal.md) | drizzle-orm, jose | 101 | 0 | 0 | 210 | 40 |
| [mitsuhiko/playwrightess-mcp](projects/mitsuhiko__playwrightess-mcp.md) | playwright | 3 | 0 | 0 | 2 | 0 |
| [mitsuki245748C/machine-timer](projects/mitsuki245748C__machine-timer.md) | @supabase/supabase-js, date-fns, next, nodemailer and 3 more | 63 | 0 | 0 | 154 | 40 |
| [miZyind/nestjs-demo](projects/miZyind__nestjs-demo.md) | @nestjs/cli, @nestjs/core, @nestjs/jwt, @nestjs/microservices and 5 more | 64 | 0 | 0 | 143 | 65 |
| [mkizka/linkat](projects/mkizka__linkat.md) | drizzle-orm, express, i18next, pg and 9 more | 248 | 0 | 0 | 262 | 29 |
| [mkusaka/octolimit](projects/mkusaka__octolimit.md) | hono, react, react-dom, tailwindcss and 1 more | 10 | 0 | 0 | 13 | 0 |
| [mmkal/trpc-cli](projects/mmkal__trpc-cli.md) | @trpc/server, valibot, zod | 836 | 0 | 0 | 1,093 | 65 |
| [mmm-05610/ordessa](projects/mmm-05610__ordessa.md) | react, react-dom, vite | 838 | 0 | 0 | 31 | 12 |
| [moayyadfaris/Kuybi](projects/moayyadfaris__Kuybi.md) | @aws-sdk/client-s3, @nestjs/bullmq, @nestjs/cache-manager, @nestjs/cli and 22 more | 618 | 0 | 4 | 4,411 | 895 |
| [mogretici/nestlens](projects/mogretici__nestlens.md) | @nestjs/axios, @nestjs/bullmq, @nestjs/cache-manager, @nestjs/cli and 28 more | 865 | 0 | 6 | 4,325 | 351 |
| [MohaElder/openenlarge](projects/MohaElder__openenlarge.md) | svelte | 138 | 0 | 0 | 0 | 0 |
| [MohamedEnara2003/nest-auth-starter](projects/MohamedEnara2003__nest-auth-starter.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/config, @nestjs/core and 16 more | 392 | 0 | 0 | 2,922 | 247 |
| [mohamedhabibwork/queuekit](projects/mohamedhabibwork__queuekit.md) | bullmq, redis | 62 | 0 | 0 | 2 | 0 |
| [mohamedmasoud3030-tech/nilesys](projects/mohamedmasoud3030-tech__nilesys.md) | @nestjs/core, @nestjs/platform-fastify, @nestjs/swagger, @nestjs/testing and 5 more | 167 | 0 | 0 | 340 | 61 |
| [Mohammed-Poolwla/structuring-next13](projects/Mohammed-Poolwla__structuring-next13.md) |  | 51 | 0 | 0 | 0 | 0 |
| [MohdAnas007/BatchProcessing](projects/MohdAnas007__BatchProcessing.md) | axios, bullmq, ioredis, next and 6 more | 24 | 0 | 0 | 56 | 26 |
| [Mohsen-Hussen/bnpl-checkout](projects/Mohsen-Hussen__bnpl-checkout.md) | @reduxjs/toolkit, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 7 more | 24 | 0 | 0 | 89 | 6 |
| [molgenis/molgenis-emx2](projects/molgenis__molgenis-emx2.md) | axios, nuxt, react, react-dom and 2 more | 640 | 0 | 0 | 184 | 62 |
| [Molunerfinn/PicGo](projects/Molunerfinn__PicGo.md) | @aws-sdk/client-s3, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 5 more | 441 | 0 | 2 | 566 | 19 |
| [MonadIAM/access-control-service](projects/MonadIAM__access-control-service.md) | @mikro-orm/core, @mikro-orm/nestjs, @mikro-orm/postgresql, @nestjs/throttler and 8 more | 689 | 0 | 0 | 292 | 58 |
| [MonadIAM/identity-service](projects/MonadIAM__identity-service.md) | @mikro-orm/core, @mikro-orm/nestjs, @mikro-orm/postgresql, @nestjs/throttler and 8 more | 687 | 0 | 1 | 83 | 69 |
| [MonadIAM/notification-service](projects/MonadIAM__notification-service.md) | @mikro-orm/core, @mikro-orm/nestjs, @mikro-orm/postgresql, @nestjs/throttler and 8 more | 437 | 0 | 0 | 63 | 70 |
| [MonadIAM/template-service](projects/MonadIAM__template-service.md) | @mikro-orm/core, @mikro-orm/nestjs, @mikro-orm/postgresql, @nestjs/throttler and 8 more | 268 | 0 | 0 | 53 | 58 |
| [Mooshieblob1/MooshieUI](projects/Mooshieblob1__MooshieUI.md) |  | 460 | 0 | 0 | 0 | 0 |
| [Moro-JS/moro](projects/Moro-JS__moro.md) | graphql, socket.io, supertest, zod | 499 | 0 | 0 | 474 | 82 |
| [MoroccoAPI/MoroccoAPI](projects/MoroccoAPI__MoroccoAPI.md) | fastify | 208 | 0 | 0 | 12 | 0 |
| [Mortvola/spendcraft](projects/Mortvola__spendcraft.md) | @vitejs/plugin-react, bullmq, jose, jsonwebtoken and 5 more | 677 | 0 | 0 | 137 | 19 |
| [mosab3482/wasla](projects/mosab3482__wasla.md) | @tanstack/react-query, @vitejs/plugin-react, express, helmet and 7 more | 79 | 0 | 0 | 363 | 22 |
| [Motues/Momo](projects/Motues__Momo.md) | astro, svelte, tailwindcss, vite | 178 | 0 | 0 | 14 | 8 |
| [mountain-loop/yaak](projects/mountain-loop__yaak.md) | @tanstack/react-query, @tanstack/react-router, @vitejs/plugin-react, date-fns and 6 more | 1,074 | 0 | 0 | 1,149 | 56 |
| [moznion/openapi-fetch-gen](projects/moznion__openapi-fetch-gen.md) | openapi-fetch | 9 | 0 | 0 | 0 | 16 |
| [Mrbaeksang/developer-community](projects/Mrbaeksang__developer-community.md) | @supabase/supabase-js, @tanstack/react-query, date-fns, next and 6 more | 237 | 0 | 0 | 899 | 171 |
| [MrEkinox/ultimabase](projects/MrEkinox__ultimabase.md) | @prisma/client, @sentry/node, drizzle-orm, graphql and 12 more | 1,311 | 0 | 0 | 1,748 | 849 |
| [MrHassaanX/ibis](projects/MrHassaanX__ibis.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 8 more | 860 | 0 | 51 | 3,734 | 1,000 |
| [MrOnlineCoder/SeamlessNodejsTemplate](projects/MrOnlineCoder__SeamlessNodejsTemplate.md) | fastify, pg | 29 | 0 | 0 | 7 | 0 |
| [MrOnlineCoder/TestingSoftware](projects/MrOnlineCoder__TestingSoftware.md) | drizzle-orm, fastify, vite, vue | 81 | 0 | 0 | 23 | 6 |
| [mrwatts88/playmaker](projects/mrwatts88__playmaker.md) | next, pg, react, react-dom and 1 more | 71 | 0 | 1 | 93 | 15 |
| [Mrymindigo/nova-admin](projects/Mrymindigo__nova-admin.md) | @reduxjs/toolkit, @vitejs/plugin-react, axios, react and 3 more | 99 | 0 | 0 | 65 | 4 |
| [mswjs/msw](projects/mswjs__msw.md) | axios, express, fastify, graphql and 1 more | 461 | 0 | 0 | 55 | 11 |
| [mtdvlpr-org/jw-api](projects/mtdvlpr-org__jw-api.md) | nuxt, pino, zod | 105 | 0 | 0 | 199 | 0 |
| [mubarakar95/huffaz-api](projects/mubarakar95__huffaz-api.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/core, @nestjs/jwt and 14 more | 35 | 0 | 0 | 153 | 161 |
| [MuditUpadhyay04/HackUTD](projects/MuditUpadhyay04__HackUTD.md) | ai, elysia, next, react and 2 more | 195 | 0 | 0 | 326 | 17 |
| [MuhammadZaeem500/pulmo-ai](projects/MuhammadZaeem500__pulmo-ai.md) | axios, date-fns, next, playwright and 4 more | 175 | 0 | 0 | 650 | 20 |
| [multiversx/mx-sdk-nestjs](projects/multiversx__mx-sdk-nestjs.md) | @nestjs/config, @nestjs/core, @nestjs/swagger, axios and 3 more | 254 | 0 | 9 | 32 | 24 |
| [Musenxi/Astro-Theme-Mori](projects/Musenxi__Astro-Theme-Mori.md) | astro, tailwindcss | 88 | 0 | 0 | 12 | 2 |
| [MyCI8/natural-nurture-network](projects/MyCI8__natural-nurture-network.md) | @supabase/supabase-js, @tanstack/react-query, react-hook-form | 441 | 0 | 0 | 871 | 46 |
| [Mykyta-G/Newsly](projects/Mykyta-G__Newsly.md) | next, openai, react, react-dom and 3 more | 28 | 0 | 0 | 105 | 29 |
| [MyRSI-org/open-myrsi-org](projects/MyRSI-org__open-myrsi-org.md) | @supabase/supabase-js, @testing-library/react, @vitejs/plugin-react, express and 5 more | 1,044 | 0 | 0 | 4,491 | 55 |
| [nabre/Registro](projects/nabre__Registro.md) | react, react-dom, valibot | 1,462 | 0 | 0 | 298 | 24 |
| [NaftaliHolland/me](projects/NaftaliHolland__me.md) | astro, tailwindcss | 4 | 0 | 0 | 4 | 0 |
| [Nagomu0128/eyday-paper](projects/Nagomu0128__eyday-paper.md) | @vitejs/plugin-react, better-auth, drizzle-orm, react and 4 more | 117 | 0 | 0 | 134 | 5 |
| [nakita628/hono-advent-calendar-2026-12-18](projects/nakita628__hono-advent-calendar-2026-12-18.md) | hono, valibot | 46 | 0 | 0 | 83 | 310 |
| [namanh1909/ecommerce-app](projects/namanh1909__ecommerce-app.md) |  | 229 | 0 | 0 | 0 | 0 |
| [Nano-DevCode/nestjs-backend-core](projects/Nano-DevCode__nestjs-backend-core.md) | @aws-sdk/client-s3, @nestjs/bullmq, @nestjs/core, @nestjs/jwt and 22 more | 364 | 0 | 2 | 1,188 | 377 |
| [narduk-enterprises/narduk-libs](projects/narduk-enterprises__narduk-libs.md) | @supabase/supabase-js, drizzle-orm, jose, nuxt and 4 more | 2,658 | 0 | 0 | 944 | 126 |
| [NarraFork/NarraFork](projects/NarraFork__NarraFork.md) | @tanstack/react-query, @tanstack/react-router, @vitejs/plugin-react, drizzle-orm and 5 more | 7,812 | 0 | 1 | 16,131 | 980 |
| [nasa/aegis](projects/nasa__aegis.md) | @mikro-orm/core, @mikro-orm/postgresql, @reduxjs/toolkit, @vitejs/plugin-react and 11 more | 1,189 | 0 | 0 | 2,860 | 145 |
| [Nasus20202/atu-ekartoteka](projects/Nasus20202__atu-ekartoteka.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @tanstack/react-table and 13 more | 1,413 | 0 | 15 | 6,867 | 657 |
| [NatalieButr/nest-shop-microservices](projects/NatalieButr__nest-shop-microservices.md) | @nestjs/throttler, axios, cookie-parser, helmet and 4 more | 283 | 0 | 11 | 38 | 9 |
| [NathanaelGT/web-animeh](projects/NathanaelGT__web-animeh.md) | @tanstack/react-query, @tanstack/react-router, @trpc/server, tailwindcss | 213 | 0 | 0 | 24 | 8 |
| [nathonius/obsidian-trello](projects/nathonius__obsidian-trello.md) | rxjs | 25 | 0 | 10 | 17 | 1 |
| [Natsume-197/Nadeshiko](projects/Natsume-197__Nadeshiko.md) | @aws-sdk/client-s3, better-auth, cors, express and 10 more | 1,852 | 0 | 0 | 6,481 | 563 |
| [Navani001/tatainnovant](projects/Navani001__tatainnovant.md) | axios, fastify | 17 | 0 | 0 | 26 | 6 |
| [NavasardianMichael/bookie](projects/NavasardianMichael__bookie.md) | axios, cookie-parser, cors, express and 8 more | 804 | 0 | 0 | 764 | 599 |
| [NavasardianMichael/cv-builder](projects/NavasardianMichael__cv-builder.md) | axios, cookie-parser, cors, express and 7 more | 370 | 0 | 0 | 256 | 314 |
| [NavasardianMichael/who-wants-to-be-a-millionaire](projects/NavasardianMichael__who-wants-to-be-a-millionaire.md) | axios, cookie-parser, cors, express and 9 more | 353 | 0 | 0 | 553 | 248 |
| [navikt/aksel](projects/navikt__aksel.md) | @testing-library/react, @testing-library/user-event, @vitejs/plugin-react, date-fns and 12 more | 2,216 | 0 | 0 | 2,241 | 608 |
| [Naviora/naviora-system-fe](projects/Naviora__naviora-system-fe.md) | @tanstack/react-query, axios, date-fns, next and 5 more | 317 | 0 | 0 | 1,607 | 268 |
| [nbelyh/editsvgcode](projects/nbelyh__editsvgcode.md) | @testing-library/react, @vitejs/plugin-react, react, react-dom and 2 more | 237 | 0 | 0 | 334 | 2 |
| [Ndifreke000/stellar-insights](projects/Ndifreke000__stellar-insights.md) | @prisma/client, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 12 more | 660 | 0 | 0 | 2,747 | 484 |
| [NeaByteLab/Stateless-JS](projects/NeaByteLab__Stateless-JS.md) | svelte, vue | 15 | 0 | 0 | 0 | 0 |
| [nebulajs-com/nebulajs-cloud](projects/nebulajs-com__nebulajs-cloud.md) | axios, sequelize, socket.io | 234 | 0 | 0 | 11 | 19 |
| [neko-dream/web](projects/neko-dream__web.md) | openapi-fetch, react, react-dom, react-router and 4 more | 280 | 0 | 0 | 181 | 54 |
| [nellavio/nellavio](projects/nellavio__nellavio.md) | @tanstack/react-table, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 10 more | 460 | 0 | 0 | 823 | 145 |
| [Neo-XD/nocturne-music](projects/Neo-XD__nocturne-music.md) | @vitejs/plugin-react, react, react-dom, svelte and 2 more | 95 | 0 | 0 | 17 | 0 |
| [neondatabase/neon-pkgs](projects/neondatabase__neon-pkgs.md) | @aws-sdk/client-s3, @testing-library/react, better-auth, drizzle-orm and 8 more | 1,940 | 0 | 0 | 4,279 | 928 |
| [NeoVand/GradientDescent](projects/NeoVand__GradientDescent.md) | svelte, vite | 91 | 0 | 0 | 0 | 1 |
| [neovateai/neovate-code](projects/neovateai__neovate-code.md) | fastify, react, zod, zustand | 376 | 0 | 0 | 578 | 20 |
| [nest-boot/nest-boot](projects/nest-boot__nest-boot.md) | @aws-sdk/client-s3, @mikro-orm/core, @mikro-orm/nestjs, @mikro-orm/postgresql and 27 more | 3,269 | 0 | 0 | 3,314 | 544 |
| [nestjs/authentication](projects/nestjs__authentication.md) | @nestjs/core, @nestjs/graphql, @nestjs/microservices, @nestjs/platform-fastify and 10 more | 196 | 0 | 0 | 2,870 | 25 |
| [nestjs/graphql](projects/nestjs__graphql.md) | @nestjs/core, @nestjs/platform-fastify, @nestjs/testing, fastify and 4 more | 843 | 0 | 0 | 288 | 29 |
| [nestjs/nest](projects/nestjs__nest.md) | @nestjs/core, @nestjs/graphql, @nestjs/mongoose, @nestjs/platform-fastify and 16 more | 2,404 | 0 | 47 | 9,672 | 1,754 |
| [nestjs/observe](projects/nestjs__observe.md) | @mikro-orm/core, @mikro-orm/postgresql, @nestjs/bullmq, @nestjs/core and 17 more | 330 | 0 | 0 | 1,351 | 57 |
| [nestjs/outbox](projects/nestjs__outbox.md) | @mikro-orm/core, @mikro-orm/postgresql, @nestjs/core, @nestjs/microservices and 13 more | 141 | 0 | 0 | 234 | 66 |
| [nestjs/store-kit](projects/nestjs__store-kit.md) | @mikro-orm/core, @mikro-orm/postgresql, @prisma/client, drizzle-orm and 6 more | 114 | 0 | 0 | 195 | 41 |
| [nestjs/swagger](projects/nestjs__swagger.md) | @nestjs/core, @nestjs/platform-fastify, express, fastify and 6 more | 305 | 0 | 0 | 457 | 78 |
| [nestjs/throttler](projects/nestjs__throttler.md) | @nestjs/cli, @nestjs/core, @nestjs/graphql, @nestjs/platform-fastify and 8 more | 41 | 0 | 0 | 77 | 12 |
| [netbymatt/ws3kp](projects/netbymatt__ws3kp.md) | express | 42 | 0 | 0 | 0 | 10 |
| [netlify/examples](projects/netlify__examples.md) | @anthropic-ai/sdk, @supabase/supabase-js, @vitejs/plugin-react, astro and 13 more | 308 | 0 | 0 | 124 | 4 |
| [Nevercold/caldav-provider-server](projects/Nevercold__caldav-provider-server.md) | fastify, vitest | 40 | 0 | 0 | 3 | 4 |
| [nextgraph-org/nextgraph-rs](projects/nextgraph-org__nextgraph-rs.md) | react, react-dom, svelte, tailwindcss and 2 more | 303 | 0 | 0 | 50 | 2 |
| [nextjs/saas-starter](projects/nextjs__saas-starter.md) | jose, next, react, react-dom and 1 more | 42 | 0 | 0 | 77 | 27 |
| [NickolasBenakis/hookgres](projects/NickolasBenakis__hookgres.md) | @mikro-orm/core, @mikro-orm/postgresql, drizzle-orm, kysely and 6 more | 74 | 0 | 0 | 201 | 181 |
| [NickyMeuleman/brood](projects/NickyMeuleman__brood.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, date-fns and 5 more | 114 | 0 | 0 | 213 | 27 |
| [Niek/chatgpt-web](projects/Niek__chatgpt-web.md) | svelte, vite | 7 | 0 | 0 | 0 | 1 |
| [nifrajs/nifra](projects/nifrajs__nifra.md) | @vitejs/plugin-react, drizzle-orm, elysia, express and 10 more | 4,141 | 0 | 0 | 622 | 113 |
| [nikobojs/manuscrape_nuxt](projects/nikobojs__manuscrape_nuxt.md) | @aws-sdk/client-s3, @sentry/node, date-fns, drizzle-orm and 8 more | 173 | 0 | 0 | 130 | 19 |
| [nimbalyst/nimbalyst](projects/nimbalyst__nimbalyst.md) | cors, express, playwright, react and 2 more | 7,881 | 0 | 0 | 8,984 | 78 |
| [ninoseki/mitaka](projects/ninoseki__mitaka.md) | tailwindcss, valibot, vitest, vue | 137 | 0 | 0 | 19 | 30 |
| [niraj-khatiwada/ultimate-nestjs-client](projects/niraj-khatiwada__ultimate-nestjs-client.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, better-auth and 1 more | 82 | 0 | 0 | 101 | 28 |
| [Nirmal991/social_media_backend](projects/Nirmal991__social_media_backend.md) |  | 34 | 0 | 0 | 0 | 0 |
| [nirnejak/nextjs-typescript-saas](projects/nirnejak__nextjs-typescript-saas.md) | better-auth, drizzle-orm, next, react and 4 more | 67 | 0 | 0 | 57 | 11 |
| [nissumoncode/ecocycle-server](projects/nissumoncode__ecocycle-server.md) | better-auth, cookie-parser, cors, express and 7 more | 97 | 0 | 6 | 417 | 41 |
| [nitrojs-dev/nitro](projects/nitrojs-dev__nitro.md) | @vitejs/plugin-react, react, react-dom, react-router and 2 more | 34 | 0 | 0 | 28 | 11 |
| [nitrojs/nitro](projects/nitrojs__nitro.md) | @tanstack/react-router, @trpc/server, @vitejs/plugin-react, elysia and 12 more | 1,260 | 0 | 0 | 532 | 14 |
| [niyati34/college-meme-page](projects/niyati34__college-meme-page.md) | @testing-library/react, axios, cors, jsonwebtoken and 3 more | 56 | 0 | 0 | 44 | 12 |
| [Nlkomaru/blog.nikomaru.dev](projects/Nlkomaru__blog.nikomaru.dev.md) | better-auth, react, react-dom, tailwindcss | 40 | 0 | 0 | 11 | 1 |
| [Noah-Goodman/portfolio](projects/Noah-Goodman__portfolio.md) | astro | 19 | 0 | 0 | 5 | 0 |
| [noemaru1011/my-ui-catalog](projects/noemaru1011__my-ui-catalog.md) | @tanstack/react-query, @tanstack/react-table, @testing-library/react, @testing-library/user-event and 12 more | 172 | 0 | 0 | 1,773 | 14 |
| [Noobmaster169/retina](projects/Noobmaster169__retina.md) | bullmq, express, multer, next and 8 more | 887 | 0 | 0 | 3,722 | 227 |
| [norandiaconu/angular-fundamentals](projects/norandiaconu__angular-fundamentals.md) | rxjs | 47 | 0 | 4 | 6 | 0 |
| [nordeim/LuxeVerse-Quantum](projects/nordeim__LuxeVerse-Quantum.md) |  | 57 | 0 | 0 | 0 | 0 |
| [NormanSMA/hotel-el-pantano](projects/NormanSMA__hotel-el-pantano.md) | astro, tailwindcss | 15 | 0 | 0 | 2 | 0 |
| [notiz-dev/nestjs-prisma-starter](projects/notiz-dev__nestjs-prisma-starter.md) | rxjs | 49 | 0 | 0 | 0 | 0 |
| [notrab/headless-dropshipping-starter](projects/notrab__headless-dropshipping-starter.md) | astro, stripe, tailwindcss, vitest | 47 | 0 | 0 | 41 | 7 |
| [NotRohanPaul/share-world](projects/NotRohanPaul__share-world.md) | @reduxjs/toolkit, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 8 more | 228 | 0 | 0 | 254 | 52 |
| [NOUNOU199/TwentyAcademy-ERPeducation](projects/NOUNOU199__TwentyAcademy-ERPeducation.md) | @prisma/client, date-fns, next, next-auth and 5 more | 52 | 0 | 0 | 145 | 45 |
| [nuagemagique-dev/pili-dashboard](projects/nuagemagique-dev__pili-dashboard.md) | graphql, nuxt, tailwindcss | 172 | 0 | 0 | 13 | 9 |
| [Nucleify/Nucleify](projects/Nucleify__Nucleify.md) | @supabase/supabase-js, next, nuxt, svelte and 1 more | 440 | 0 | 0 | 9 | 0 |
| [Nutlope/llamacoder](projects/Nutlope__llamacoder.md) | @aws-sdk/client-s3, date-fns, next, playwright and 2 more | 213 | 0 | 0 | 184 | 29 |
| [Nutlope/whisper](projects/Nutlope__whisper.md) | @clerk/nextjs, @tanstack/react-query, @trpc/server, date-fns and 5 more | 50 | 0 | 0 | 128 | 80 |
| [nuxt-modules/i18n](projects/nuxt-modules__i18n.md) | nuxt, vue | 277 | 0 | 0 | 14 | 8 |
| [nuxt/content](projects/nuxt__content.md) | drizzle-orm, nuxt, valibot, vite and 1 more | 195 | 0 | 0 | 120 | 2 |
| [nuxt/scripts](projects/nuxt__scripts.md) | nuxt, valibot, vite, vitest and 1 more | 373 | 0 | 0 | 467 | 276 |
| [nuxt/ui](projects/nuxt__ui.md) | ai, nuxt, tailwindcss, valibot and 5 more | 659 | 0 | 0 | 407 | 32 |
| [obiwan007/TrackMyDay](projects/obiwan007__TrackMyDay.md) | nuxt, vue | 29 | 0 | 0 | 0 | 0 |
| [oborodice/meep](projects/oborodice__meep.md) | drizzle-orm, hono, playwright, svelte and 4 more | 352 | 0 | 0 | 403 | 4 |
| [OccipTera/occiptera-cv-ui](projects/OccipTera__occiptera-cv-ui.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, @testing-library/user-event and 8 more | 354 | 0 | 0 | 4,737 | 711 |
| [Ocelot-Social-Community/Ocelot-Social](projects/Ocelot-Social-Community__Ocelot-Social.md) | @aws-sdk/client-s3, @sentry/node, express, helmet and 8 more | 1,728 | 0 | 0 | 1,298 | 50 |
| [OdyseeTeam/odysee-frontend](projects/OdyseeTeam__odysee-frontend.md) | @reduxjs/toolkit, @vitejs/plugin-react, vite | 1,677 | 0 | 0 | 22 | 5 |
| [OffchainLabs/retryables_tracker](projects/OffchainLabs__retryables_tracker.md) | cors, pg, sequelize | 14 | 0 | 0 | 1 | 3 |
| [OfficialEseosa/panther-watch](projects/OfficialEseosa__panther-watch.md) | @anthropic-ai/sdk, drizzle-orm, jose, next and 6 more | 439 | 0 | 0 | 1,276 | 176 |
| [OfficialSubham/Self-Life-Household-Inventory-Tracker](projects/OfficialSubham__Self-Life-Household-Inventory-Tracker.md) | drizzle-orm, jsonwebtoken, next, pg and 5 more | 55 | 0 | 0 | 113 | 43 |
| [ogarich89/iso](projects/ogarich89__iso.md) | @tanstack/react-query, @testing-library/react, @vitejs/plugin-react, axios and 9 more | 91 | 0 | 0 | 191 | 34 |
| [Okan-wqm/aquaculture_platform](projects/Okan-wqm__aquaculture_platform.md) | @aws-sdk/client-s3, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 13 more | 9,338 | 0 | 11 | 15,587 | 688 |
| [oktomusic/oktomusic](projects/oktomusic__oktomusic.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/config, @nestjs/core and 21 more | 381 | 0 | 0 | 748 | 88 |
| [Oleksandr-Perekhrest/inventory-react-rtk](projects/Oleksandr-Perekhrest__inventory-react-rtk.md) | @reduxjs/toolkit, @tanstack/react-form, @tanstack/react-router, @tanstack/react-table and 9 more | 216 | 0 | 0 | 1,621 | 17 |
| [olekspolk/travel-app](projects/olekspolk__travel-app.md) | @nestjs/core, @nestjs/testing, @reduxjs/toolkit, i18next and 5 more | 184 | 0 | 0 | 205 | 6 |
| [Omar-Sa6ry/nest-starter](projects/Omar-Sa6ry__nest-starter.md) | @aws-sdk/client-s3, @nestjs/bullmq, @nestjs/cli, @nestjs/config and 20 more | 266 | 0 | 3 | 873 | 316 |
| [omegaup/website-OFMI](projects/omegaup__website-OFMI.md) | jsonwebtoken, next-auth | 164 | 0 | 0 | 8 | 13 |
| [OmeluLabs/npc-innovation-hub-bn](projects/OmeluLabs__npc-innovation-hub-bn.md) | cors, express, jsonwebtoken, multer and 6 more | 189 | 0 | 0 | 1,809 | 190 |
| [OmMaBaMiHong/open-skoob](projects/OmMaBaMiHong__open-skoob.md) | @aws-sdk/client-s3, pg, react, react-dom and 3 more | 2,886 | 0 | 0 | 1,904 | 569 |
| [OmniTrustILM/fe-administrator](projects/OmniTrustILM__fe-administrator.md) | @reduxjs/toolkit, react, react-dom, react-hook-form and 4 more | 2,593 | 0 | 120 | 7,321 | 183 |
| [omunite215/Project_Foodz](projects/omunite215__Project_Foodz.md) | @aws-sdk/client-s3, @prisma/client, @tanstack/react-form, @tanstack/react-query and 14 more | 1,679 | 0 | 43 | 6,006 | 1,072 |
| [ONEARMY/community-platform](projects/ONEARMY__community-platform.md) | @supabase/supabase-js, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 11 more | 1,396 | 0 | 0 | 2,391 | 34 |
| [OneMana-Soft/OneCamp-fe](projects/OneMana-Soft__OneCamp-fe.md) | @reduxjs/toolkit, @testing-library/react, axios, date-fns and 4 more | 7,232 | 0 | 0 | 38,111 | 541 |
| [OnlyGergo/MindustryStatsNode](projects/OnlyGergo__MindustryStatsNode.md) | @tanstack/react-router, @vitejs/plugin-react, elysia, pg and 6 more | 260 | 0 | 0 | 529 | 103 |
| [ONLYOFFICE/docspace-mcp](projects/ONLYOFFICE__docspace-mcp.md) | cors, express, jsonwebtoken, zod | 109 | 0 | 0 | 568 | 20 |
| [Onurlulardan/ForgeStart](projects/Onurlulardan__ForgeStart.md) | @aws-sdk/client-s3, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 13 more | 351 | 0 | 0 | 895 | 531 |
| [oofengoo/nestjs-admin-mikroorm](projects/oofengoo__nestjs-admin-mikroorm.md) | @mikro-orm/core, @mikro-orm/nestjs, passport, rxjs and 1 more | 65 | 0 | 0 | 7 | 44 |
| [Open-Dev-Society/OpenStock](projects/Open-Dev-Society__OpenStock.md) | @vitejs/plugin-react, better-auth, next, nodemailer and 5 more | 278 | 0 | 0 | 184 | 291 |
| [open-pencil/open-pencil](projects/open-pencil__open-pencil.md) | @aws-sdk/client-s3, @vitejs/plugin-react, ai, better-auth and 12 more | 8,433 | 0 | 0 | 4,098 | 6,301 |
| [Open-Trader/opentrader](projects/Open-Trader__opentrader.md) | @trpc/server, fastify | 482 | 0 | 0 | 27 | 22 |
| [open4good/open4goods](projects/open4good__open4goods.md) | date-fns, nuxt, vitest, vue | 1,091 | 0 | 0 | 998 | 16 |
| [open5e/open5e](projects/open5e__open5e.md) | axios, nuxt, vue | 82 | 0 | 0 | 38 | 0 |
| [openapi-typesafe/openapi-typesafe](projects/openapi-typesafe__openapi-typesafe.md) | @sveltejs/kit, @tanstack/react-query, @testing-library/react, @vitejs/plugin-react and 12 more | 1,386 | 0 | 0 | 484 | 74 |
| [OpenAPITools/openapi-generator](projects/OpenAPITools__openapi-generator.md) | @nestjs/axios, @nestjs/core, axios, cookie-parser and 2 more | 2,445 | 0 | 4 | 14 | 0 |
| [OpenBeta/open-tacos](projects/OpenBeta__open-tacos.md) | @testing-library/user-event, axios, jose, next-auth and 2 more | 655 | 0 | 0 | 802 | 18 |
| [opencirclehq/open-circle](projects/opencirclehq__open-circle.md) | @aws-sdk/client-s3, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 3 more | 386 | 0 | 0 | 4,021 | 118 |
| [OpenCTI-Platform/opencti](projects/OpenCTI-Platform__opencti.md) | @aws-sdk/client-s3, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 18 more | 6,647 | 0 | 5 | 13,066 | 261 |
| [opengovsg/GoGovSG](projects/opengovsg__GoGovSG.md) | @aws-sdk/client-s3, cookie-parser, date-fns, express and 6 more | 539 | 0 | 0 | 126 | 53 |
| [OpenHikmah/openhikmah-web](projects/OpenHikmah__openhikmah-web.md) | @testing-library/react, @vitejs/plugin-react, drizzle-orm, ioredis and 5 more | 632 | 0 | 0 | 2,054 | 753 |
| [openma-ai/open-managed-agents](projects/openma-ai__open-managed-agents.md) | @anthropic-ai/sdk, @aws-sdk/client-s3, @tanstack/react-query, @testing-library/react and 14 more | 4,071 | 0 | 0 | 5,706 | 86 |
| [opensendhq/opensend](projects/opensendhq__opensend.md) | @tanstack/react-query, @trpc/server, ai, better-auth and 12 more | 4,418 | 0 | 0 | 2,592 | 1,118 |
| [orcachillin/homelab-search](projects/orcachillin__homelab-search.md) | @mikro-orm/core, @mikro-orm/postgresql, cookie-parser, express and 2 more | 62 | 0 | 0 | 9 | 0 |
| [orcachillin/katie](projects/orcachillin__katie.md) | @mikro-orm/core, @mikro-orm/postgresql, cookie-parser, express and 2 more | 66 | 0 | 0 | 11 | 0 |
| [orcachillin/nitr](projects/orcachillin__nitr.md) | @mikro-orm/core, @mikro-orm/postgresql, cookie-parser, express and 2 more | 47 | 0 | 0 | 9 | 0 |
| [Osiris-Balonga/persona](projects/Osiris-Balonga__persona.md) | fastify, vitest | 211 | 0 | 0 | 44 | 63 |
| [OsmanTunahan/anizu-party](projects/OsmanTunahan__anizu-party.md) | socket.io | 21 | 0 | 0 | 1 | 1 |
| [outsideris/citizen](projects/outsideris__citizen.md) | @aws-sdk/client-s3, cors | 49 | 0 | 0 | 4 | 6 |
| [overdare/diligent](projects/overdare__diligent.md) | @anthropic-ai/sdk, @vitejs/plugin-react, ai, openai and 4 more | 914 | 0 | 0 | 1,881 | 8 |
| [Owen-Delisle/chess](projects/Owen-Delisle__chess.md) |  | 109 | 0 | 0 | 0 | 0 |
| [OxyHQ/Mention](projects/OxyHQ__Mention.md) | bullmq, drizzle-orm, express, helmet and 7 more | 2,467 | 0 | 0 | 16,211 | 570 |
| [p-fedyukovich/nestjs-google-pubsub-microservice](projects/p-fedyukovich__nestjs-google-pubsub-microservice.md) | @nestjs/core, @nestjs/microservices, @nestjs/testing, rxjs and 2 more | 40 | 0 | 2 | 186 | 0 |
| [pa4080/spasov-me](projects/pa4080__spasov-me.md) | @aws-sdk/client-s3, next, react, react-dom and 3 more | 339 | 0 | 0 | 662 | 228 |
| [PabloViniegra/platinum-gold-frontend](projects/PabloViniegra__platinum-gold-frontend.md) | @tanstack/react-query, @vitejs/plugin-react, astro, react and 4 more | 88 | 0 | 0 | 58 | 4 |
| [PalmDevs/website](projects/PalmDevs__website.md) | astro, fastify | 25 | 0 | 0 | 4 | 0 |
| [pandarudra/true-mail](projects/pandarudra__true-mail.md) | @prisma/client, better-auth, express, next and 8 more | 266 | 0 | 1 | 361 | 197 |
| [panva/node-oidc-provider](projects/panva__node-oidc-provider.md) | express, fastify, helmet, jose and 1 more | 437 | 0 | 0 | 463 | 81 |
| [Paper1988/DoContrib](projects/Paper1988__DoContrib.md) | @supabase/supabase-js, @tanstack/react-query, axios, next and 5 more | 134 | 0 | 0 | 255 | 49 |
| [PaperMC/fill-ui](projects/PaperMC__fill-ui.md) | @sveltejs/kit, graphql, svelte, tailwindcss and 1 more | 41 | 0 | 0 | 1 | 2 |
| [PaperMC/patch-roulette](projects/PaperMC__patch-roulette.md) | svelte, tailwindcss, valibot, vite | 25 | 0 | 0 | 18 | 27 |
| [Papooch/nestjs-cls](projects/Papooch__nestjs-cls.md) | @nestjs/cli, @nestjs/core, @nestjs/graphql, @nestjs/platform-fastify and 11 more | 154 | 0 | 0 | 302 | 85 |
| [pararell/eshop_mean](projects/pararell__eshop_mean.md) | @nestjs/axios, @nestjs/cli, @nestjs/config, @nestjs/core and 14 more | 289 | 0 | 19 | 229 | 63 |
| [parse-community/parse-server-example](projects/parse-community__parse-server-example.md) | express | 11 | 0 | 0 | 5 | 5 |
| [parviz003/Graphql](projects/parviz003__Graphql.md) | @nestjs/config, @nestjs/graphql, @prisma/client, graphql and 2 more | 23 | 0 | 0 | 3 | 1 |
| [pastelsky/tsdocs](projects/pastelsky__tsdocs.md) | axios, fastify, next | 51 | 0 | 0 | 57 | 0 |
| [Patito003/typescript-layered-backend](projects/Patito003__typescript-layered-backend.md) | cors, express, helmet, jsonwebtoken and 3 more | 48 | 0 | 0 | 62 | 18 |
| [payload-auth/payload-auth](projects/payload-auth__payload-auth.md) | @tanstack/react-form, @tanstack/react-query, better-auth, jose and 6 more | 312 | 0 | 0 | 135 | 164 |
| [payloadcms/website](projects/payloadcms__website.md) | next, react, react-dom | 882 | 0 | 0 | 625 | 928 |
| [Pbarnett/github-link-up-buddy](projects/Pbarnett__github-link-up-buddy.md) |  | 679 | 0 | 0 | 0 | 0 |
| [Pearfit/aiclothingstartup](projects/Pearfit__aiclothingstartup.md) |  | 58 | 0 | 0 | 0 | 0 |
| [pedot123456/pmx-digital-solutions-games](projects/pedot123456__pmx-digital-solutions-games.md) | @vitejs/plugin-react, fastify, pg, react and 5 more | 31 | 0 | 0 | 44 | 12 |
| [Pedroaruana/lazy-skills-harness](projects/Pedroaruana__lazy-skills-harness.md) | @vitejs/plugin-react, hono, react, react-dom and 4 more | 58 | 0 | 0 | 38 | 0 |
| [PeerDB-io/peerdb](projects/PeerDB-io__peerdb.md) | date-fns, next, next-auth, react and 2 more | 305 | 0 | 0 | 485 | 35 |
| [PelleNybe/Post-Pilot](projects/PelleNybe__Post-Pilot.md) | @aws-sdk/client-s3, @nestjs/throttler, axios, cookie-parser and 10 more | 723 | 0 | 0 | 67 | 35 |
| [peltmonger/stardrive](projects/peltmonger__stardrive.md) | astro, tailwindcss | 32 | 0 | 0 | 16 | 0 |
| [PercyGFX/datebridge](projects/PercyGFX__datebridge.md) | drizzle-orm, pg, vitest, yup and 1 more | 25 | 0 | 0 | 24 | 0 |
| [permacommons/lib.reviews](projects/permacommons__lib.reviews.md) | cookie-parser, express, multer, passport and 4 more | 180 | 0 | 0 | 566 | 38 |
| [peterbud/nuxt-aegis](projects/peterbud__nuxt-aegis.md) | jose, nuxt, vue | 151 | 0 | 0 | 8 | 2 |
| [Phalcode/gamevault-backend](projects/Phalcode__gamevault-backend.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/event-emitter and 17 more | 298 | 0 | 2 | 94 | 40 |
| [phil-r/stats](projects/phil-r__stats.md) | @nestjs/core, @nestjs/platform-fastify, elysia, express and 2 more | 24 | 0 | 0 | 22 | 28 |
| [PhilGloves/philglov.es](projects/PhilGloves__philglov.es.md) | astro, jose, vitest | 199 | 0 | 0 | 47 | 4 |
| [Phoenix05420/Aanur-textile](projects/Phoenix05420__Aanur-textile.md) | axios, cors, express, mongoose and 5 more | 142 | 0 | 0 | 469 | 4 |
| [Pidzzzz/vigil](projects/Pidzzzz__vigil.md) | better-auth, drizzle-orm, next, pg and 6 more | 65 | 0 | 1 | 933 | 19 |
| [pigulla/nestjs-nats-memory](projects/pigulla__nestjs-nats-memory.md) | @nestjs/core, @nestjs/microservices, @nestjs/testing, rxjs and 2 more | 46 | 0 | 0 | 40 | 1 |
| [pikkujs/pikku](projects/pikkujs__pikku.md) | @aws-sdk/client-s3, @tanstack/react-query, @tanstack/react-router, @vitejs/plugin-react and 22 more | 5,154 | 0 | 1 | 4,236 | 391 |
| [PineaFan/Uni-Leave-booking](projects/PineaFan__Uni-Leave-booking.md) | date-fns, drizzle-orm, jose, next and 4 more | 115 | 0 | 0 | 248 | 21 |
| [Pipkip/browserviceserviceservice](projects/Pipkip__browserviceserviceservice.md) | elysia | 6 | 0 | 0 | 0 | 0 |
| [Piyush-949/SIH_PROJECT](projects/Piyush-949__SIH_PROJECT.md) | @tanstack/react-query, axios, jsonwebtoken, react-hook-form and 1 more | 119 | 0 | 0 | 8 | 4 |
| [PlakarKorp/plakar](projects/PlakarKorp__plakar.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @tanstack/react-table and 8 more | 577 | 0 | 0 | 827 | 439 |
| [platformatic/platformatic](projects/platformatic__platformatic.md) | @nestjs/cli, @nestjs/core, @nestjs/platform-fastify, @sentry/node and 14 more | 2,038 | 0 | 0 | 459 | 287 |
| [Plovatto/PetLand](projects/Plovatto__PetLand.md) | @vitejs/plugin-react, i18next, react, react-dom and 4 more | 33 | 0 | 0 | 29 | 1 |
| [Plovatto/Portfolio](projects/Plovatto__Portfolio.md) | @vitejs/plugin-react, i18next, react, react-dom and 3 more | 88 | 0 | 0 | 100 | 0 |
| [Plovatto/SparkChat](projects/Plovatto__SparkChat.md) | @testing-library/react, @vitejs/plugin-react, date-fns, i18next and 5 more | 1,003 | 0 | 0 | 3,154 | 29 |
| [plumpslabs/fennec](projects/plumpslabs__fennec.md) | playwright | 240 | 0 | 0 | 2 | 0 |
| [Pointauc/pointauc_frontend](projects/Pointauc__pointauc_frontend.md) | @tanstack/react-form, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 5 more | 914 | 0 | 0 | 1,746 | 154 |
| [Polyth/Polyth](projects/Polyth__Polyth.md) | react, react-dom | 6,557 | 0 | 0 | 3,523 | 146 |
| [PongooDev/Arcane-Backend-V4](projects/PongooDev__Arcane-Backend-V4.md) | fastify, jsonwebtoken | 94 | 0 | 0 | 5 | 20 |
| [poozlehq/poozle](projects/poozlehq__poozle.md) | axios, cookie-parser, pg, rxjs | 509 | 0 | 0 | 161 | 39 |
| [Pop-Code/nestjs-authentication](projects/Pop-Code__nestjs-authentication.md) | @nestjs/core, @nestjs/graphql, @nestjs/microservices, @nestjs/passport and 7 more | 102 | 0 | 0 | 905 | 67 |
| [Pouria-Hjt/ali-ui](projects/Pouria-Hjt__ali-ui.md) | @tanstack/react-query, @tanstack/react-router, axios, react and 3 more | 15 | 0 | 0 | 8 | 3 |
| [prabug-pixel/Survey-AI](projects/prabug-pixel__Survey-AI.md) | @reduxjs/toolkit, @vitejs/plugin-react, cors, express and 5 more | 170 | 0 | 0 | 175 | 5 |
| [Pratiikpy/merit](projects/Pratiikpy__merit.md) | @supabase/supabase-js, next, react, react-dom and 1 more | 329 | 0 | 0 | 269 | 233 |
| [prinpo/stack](projects/prinpo__stack.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, @vitejs/plugin-react and 6 more | 279 | 0 | 0 | 306 | 22 |
| [PriscilleEkanga/orm-backend](projects/PriscilleEkanga__orm-backend.md) |  | 50 | 0 | 0 | 0 | 0 |
| [prisma/create-prisma](projects/prisma__create-prisma.md) |  | 77 | 0 | 0 | 0 | 0 |
| [Pritamchaurasiya/Learning_Hub](projects/Pritamchaurasiya__Learning_Hub.md) | @aws-sdk/client-s3, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 16 more | 1,286 | 0 | 0 | 3,458 | 186 |
| [processfocus/processfocus](projects/processfocus__processfocus.md) | @tanstack/react-form, @tanstack/react-query, date-fns, graphql and 10 more | 2,067 | 0 | 3 | 931 | 745 |
| [productdevbook/hamur](projects/productdevbook__hamur.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, @testing-library/user-event and 17 more | 24,340 | 0 | 0 | 7,996 | 594 |
| [ProtocolSage/Luna-Agent](projects/ProtocolSage__Luna-Agent.md) | @supabase/supabase-js, axios, cookie-parser, cors and 2 more | 243 | 0 | 0 | 33 | 14 |
| [proyecto26/projectx](projects/proyecto26__projectx.md) | @aws-sdk/client-s3, @nestjs/axios, @nestjs/cli, @nestjs/config and 26 more | 542 | 0 | 0 | 644 | 121 |
| [PsychArch/jina-mcp-tools](projects/PsychArch__jina-mcp-tools.md) | express, supertest, zod | 24 | 0 | 0 | 61 | 2 |
| [pterodactyl/panel](projects/pterodactyl__panel.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 7 more | 822 | 0 | 51 | 3,506 | 983 |
| [public/ducat](projects/public__ducat.md) | @prisma/client, drizzle-orm, kysely, mysql2 and 4 more | 494 | 0 | 0 | 131 | 54 |
| [QCCareerSchool-Org/info.qcmakeupacademy.com](projects/QCCareerSchool-Org__info.qcmakeupacademy.com.md) | @testing-library/react, jose, next, react and 2 more | 132 | 0 | 0 | 125 | 17 |
| [QCCareerSchool-Org/www.pawparentacademy.com](projects/QCCareerSchool-Org__www.pawparentacademy.com.md) | @testing-library/react, jose, next, react and 1 more | 190 | 0 | 0 | 258 | 77 |
| [QCCareerSchool-Org/www.qceventplanning.com](projects/QCCareerSchool-Org__www.qceventplanning.com.md) | @testing-library/react, jose, next, react and 1 more | 417 | 0 | 0 | 669 | 118 |
| [QCCareerSchool-Org/www.winghill.com](projects/QCCareerSchool-Org__www.winghill.com.md) | @testing-library/react, jose, next, react and 1 more | 198 | 0 | 0 | 281 | 72 |
| [qch7/resume-maker](projects/qch7__resume-maker.md) | react, react-dom | 346 | 0 | 0 | 32 | 1 |
| [qdrant/demo-code-search](projects/qdrant__demo-code-search.md) | axios, vite | 32 | 0 | 0 | 5 | 0 |
| [qlitre/honox-kakeibo](projects/qlitre__honox-kakeibo.md) | hono, tailwindcss, vite, zod | 131 | 0 | 0 | 67 | 1 |
| [quixote15/nestjs-template](projects/quixote15__nestjs-template.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/jwt and 6 more | 54 | 0 | 0 | 231 | 95 |
| [quotumapp/quotum](projects/quotumapp__quotum.md) | better-auth, drizzle-orm, elysia, jose and 3 more | 1,078 | 0 | 0 | 4,117 | 139 |
| [ra00d/nestjs-template](projects/ra00d__nestjs-template.md) |  | 225 | 0 | 0 | 0 | 0 |
| [rafazafar/openmimi](projects/rafazafar__openmimi.md) | @vitejs/plugin-react, hono, react, react-dom and 2 more | 121 | 0 | 0 | 313 | 7 |
| [Rafiul001/Govt-Project-2-Demo](projects/Rafiul001__Govt-Project-2-Demo.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @vitejs/plugin-react and 9 more | 227 | 0 | 2 | 470 | 59 |
| [Raj10203/nest-ims](projects/Raj10203__nest-ims.md) | @nestjs/cache-manager, @nestjs/cli, @nestjs/core, @nestjs/event-emitter and 13 more | 176 | 0 | 0 | 494 | 153 |
| [RajivAnandKhanal/LatitudeLord](projects/RajivAnandKhanal__LatitudeLord.md) | axios, cors, jsonwebtoken, react and 3 more | 188 | 0 | 0 | 125 | 7 |
| [rakibjpi/uday](projects/rakibjpi__uday.md) | @prisma/client, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 9 more | 860 | 0 | 6 | 2,298 | 77 |
| [rakshit432/Job_hunt_mcp](projects/rakshit432__Job_hunt_mcp.md) | @supabase/supabase-js, express, pg, zod | 25 | 0 | 0 | 164 | 8 |
| [raouf-b-dev/ecommerce-store-api](projects/raouf-b-dev__ecommerce-store-api.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/config, @nestjs/core and 19 more | 1,224 | 0 | 3 | 2,041 | 353 |
| [RasulovN/avtocrm-backend](projects/RasulovN__avtocrm-backend.md) | fastify, jsonwebtoken, socket.io | 171 | 0 | 0 | 34 | 9 |
| [Ratimon/openquok-monorepo](projects/Ratimon__openquok-monorepo.md) | @aws-sdk/client-s3, @supabase/supabase-js, cookie-parser, cors and 9 more | 3,281 | 0 | 0 | 2,736 | 383 |
| [RatLoopz/sahidawa-india](projects/RatLoopz__sahidawa-india.md) | @supabase/supabase-js, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 15 more | 719 | 0 | 0 | 3,879 | 686 |
| [RbnMach/svexvalid](projects/RbnMach__svexvalid.md) | @sveltejs/kit, playwright, svelte, tailwindcss and 4 more | 57 | 0 | 0 | 177 | 226 |
| [react-hook-form/resolvers](projects/react-hook-form__resolvers.md) | @testing-library/react, @testing-library/user-event, react, react-dom and 3 more | 160 | 0 | 0 | 0 | 0 |
| [reake/tanstack-start-i18n-template](projects/reake__tanstack-start-i18n-template.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, @vitejs/plugin-react and 5 more | 53 | 0 | 0 | 74 | 2 |
| [ReBoticsAI/GodMode](projects/ReBoticsAI__GodMode.md) | @testing-library/react, cors, multer, playwright and 3 more | 1,253 | 0 | 0 | 1,371 | 5 |
| [redfoxes8/inctagram-backend](projects/redfoxes8__inctagram-backend.md) | @aws-sdk/client-s3, @prisma/client, cookie-parser, date-fns and 6 more | 846 | 0 | 0 | 1,231 | 67 |
| [Regalijan/Virgil](projects/Regalijan__Virgil.md) | @sentry/node, ioredis | 82 | 0 | 0 | 14 | 0 |
| [Regarddeb/nest-prisma-api-setup](projects/Regarddeb__nest-prisma-api-setup.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/swagger and 9 more | 62 | 1 | 0 | 164 | 58 |
| [relative23/payload-live-preview](projects/relative23__payload-live-preview.md) | @sveltejs/kit, @testing-library/react, @vitejs/plugin-react, astro and 7 more | 1,218 | 0 | 0 | 121 | 157 |
| [RelistenNet/relisten-web](projects/RelistenNet__relisten-web.md) | @reduxjs/toolkit, @vitejs/plugin-react, date-fns, react and 5 more | 224 | 0 | 0 | 162 | 20 |
| [remcoros/chaingraph](projects/remcoros__chaingraph.md) | @testing-library/react, @vitejs/plugin-react, express, react and 4 more | 587 | 0 | 0 | 1,737 | 40 |
| [remix01/remix01](projects/remix01__remix01.md) | @aws-sdk/client-s3, @supabase/supabase-js, express, next and 5 more | 1,206 | 0 | 0 | 1,058 | 7,186 |
| [Remocn/remocn](projects/Remocn__remocn.md) | @anthropic-ai/sdk, @testing-library/react, @testing-library/user-event, date-fns and 7 more | 3,557 | 0 | 0 | 2,014 | 712 |
| [remorses/spiceflow](projects/remorses__spiceflow.md) | @vitejs/plugin-react, better-auth, next, react and 4 more | 332 | 0 | 0 | 495 | 38 |
| [remorses/tuitube](projects/remorses__tuitube.md) |  | 9 | 0 | 0 | 0 | 0 |
| [RemTypes/kclmc-portal](projects/RemTypes__kclmc-portal.md) | @supabase/supabase-js, better-auth, kysely, next and 4 more | 147 | 0 | 0 | 515 | 92 |
| [renatobh83/server-fast](projects/renatobh83__server-fast.md) | axios, date-fns, fastify, jsonwebtoken and 4 more | 384 | 0 | 7 | 117 | 57 |
| [ReseauEntourage/entourage-job-back](projects/ReseauEntourage__entourage-job-back.md) | @anthropic-ai/sdk, @aws-sdk/client-s3, @nestjs/bullmq, @nestjs/cli and 19 more | 1,025 | 0 | 4 | 6,966 | 2,113 |
| [resend/react-email](projects/resend__react-email.md) | @supabase/supabase-js, @testing-library/react, next, playwright and 5 more | 1,203 | 0 | 1 | 694 | 101 |
| [restyjs/resty](projects/restyjs__resty.md) | @nestjs/core, astro, cors, drizzle-orm and 9 more | 176 | 0 | 0 | 189 | 42 |
| [RexaDB/RexaDB](projects/RexaDB__RexaDB.md) |  | 1,316 | 0 | 0 | 0 | 0 |
| [rhyek/nestjs-endpoints](projects/rhyek__nestjs-endpoints.md) | @nestjs/cli, @nestjs/core, @nestjs/platform-fastify, @nestjs/swagger and 19 more | 794 | 0 | 0 | 1,875 | 117 |
| [RhysSullivan/fastergh](projects/RhysSullivan__fastergh.md) | @testing-library/react, better-auth, next, react and 3 more | 313 | 0 | 0 | 279 | 149 |
| [RhysSullivan/nextjs-mobile-app-template](projects/RhysSullivan__nextjs-mobile-app-template.md) | @tanstack/react-query, date-fns, next, react and 3 more | 68 | 0 | 0 | 207 | 78 |
| [RideControlOrg/RideControl](projects/RideControlOrg__RideControl.md) | @tanstack/react-form, @tanstack/react-router, @vitejs/plugin-react, react and 4 more | 238 | 0 | 0 | 618 | 18 |
| [RidhuanDEV/modular-react](projects/RidhuanDEV__modular-react.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @tanstack/react-table and 8 more | 59 | 0 | 0 | 182 | 80 |
| [Rifqiadityaa/movie-website](projects/Rifqiadityaa__movie-website.md) | @tanstack/react-query, date-fns, react, react-dom and 1 more | 799 | 0 | 0 | 13 | 30 |
| [rileyhins17/axiom-revenue-engine](projects/rileyhins17__axiom-revenue-engine.md) | better-auth, next, playwright, react and 3 more | 211 | 0 | 0 | 443 | 149 |
| [Rimelight-Entertainment/rimelight](projects/Rimelight-Entertainment__rimelight.md) | hono | 1,060 | 0 | 0 | 10 | 5 |
| [Risevestacademy/campus-web](projects/Risevestacademy__campus-web.md) | @tanstack/react-query, @testing-library/react, @vitejs/plugin-react, next and 7 more | 1,212 | 0 | 0 | 2,627 | 117 |
| [Rixouu/braze-liquid-tool](projects/Rixouu__braze-liquid-tool.md) | date-fns, tailwindcss | 35 | 0 | 0 | 1 | 3 |
| [rizznme/midone-ui](projects/rizznme__midone-ui.md) | @vitejs/plugin-react, astro, playwright, react and 5 more | 257 | 0 | 0 | 198 | 8 |
| [rmyndharis/OpenWA](projects/rmyndharis__OpenWA.md) | @aws-sdk/client-s3, @nestjs/throttler, @tanstack/react-query, @tanstack/react-table and 18 more | 2,323 | 0 | 0 | 5,108 | 1,529 |
| [RobinMillford/Ai-Finance](projects/RobinMillford__Ai-Finance.md) | @testing-library/react, @testing-library/user-event, axios, date-fns and 9 more | 224 | 0 | 0 | 641 | 457 |
| [RobinTail/express-zod-api](projects/RobinTail__express-zod-api.md) |  | 181 | 0 | 0 | 0 | 0 |
| [rogerpadilla/ts-orm-benchmark](projects/rogerpadilla__ts-orm-benchmark.md) | @mikro-orm/core, @mikro-orm/postgresql, drizzle-orm, pg and 2 more | 74 | 0 | 0 | 51 | 9 |
| [rogers-group-inc/polaris](projects/rogers-group-inc__polaris.md) | @anthropic-ai/sdk, @prisma/client, express, helmet and 8 more | 2,835 | 0 | 0 | 9,917 | 687 |
| [Rohithgilla12/data-peek](projects/Rohithgilla12__data-peek.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, @testing-library/user-event and 9 more | 892 | 0 | 0 | 1,494 | 532 |
| [Ross-Lyndon-Naidoo/Izaflow](projects/Ross-Lyndon-Naidoo__Izaflow.md) | @prisma/client, @supabase/supabase-js, @tanstack/react-form, @tanstack/react-query and 9 more | 351 | 0 | 0 | 308 | 9 |
| [Roviq-HQ/roviq](projects/Roviq-HQ__roviq.md) | @aws-sdk/client-s3, @nestjs/config, @nestjs/core, @nestjs/graphql and 26 more | 3,456 | 0 | 0 | 1,263 | 709 |
| [roxybrowserlabs/roxybrowser-playwright-mcp](projects/roxybrowserlabs__roxybrowser-playwright-mcp.md) | playwright, vite, zod | 414 | 0 | 0 | 254 | 0 |
| [rschaniel/rxjs_in_x_lessons](projects/rschaniel__rxjs_in_x_lessons.md) | cors, express, rxjs | 201 | 0 | 153 | 30 | 2 |
| [RSSNext/Folo](projects/RSSNext__Folo.md) | @tanstack/react-query, @vitejs/plugin-react, ai, axios and 13 more | 2,878 | 0 | 0 | 4,338 | 245 |
| [rsxdalv/TTS-WebUI](projects/rsxdalv__TTS-WebUI.md) |  | 849 | 0 | 0 | 0 | 0 |
| [rtayag0725/rtayag-base-express-project](projects/rtayag0725__rtayag-base-express-project.md) | express, pg | 2 | 0 | 0 | 29 | 18 |
| [rubiin/ultimate-nest](projects/rubiin__ultimate-nest.md) | @mikro-orm/core, @mikro-orm/nestjs, @mikro-orm/postgresql, @nestjs/axios and 17 more | 371 | 0 | 2 | 587 | 270 |
| [Rukshan2000/passkey-kit](projects/Rukshan2000__passkey-kit.md) | express, fastify, ioredis, mysql2 and 3 more | 41 | 0 | 0 | 24 | 7 |
| [runtipi/runtipi](projects/runtipi__runtipi.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/serve-static and 21 more | 562 | 0 | 0 | 1,362 | 259 |
| [rutbergphilip/nuxt-safe-action](projects/rutbergphilip__nuxt-safe-action.md) | nuxt, valibot, vue, yup | 80 | 0 | 0 | 21 | 18 |
| [RvDstudio/nextjs_drizzle_better-auth](projects/RvDstudio__nextjs_drizzle_better-auth.md) | better-auth, next, pg, react and 3 more | 87 | 0 | 0 | 179 | 18 |
| [rxap-mirror/packages](projects/rxap-mirror__packages.md) | @nestjs/axios, @nestjs/cache-manager, @nestjs/config, @nestjs/core and 24 more | 4,862 | 0 | 2 | 18 | 4 |
| [ryaker/appstore-connect-mcp](projects/ryaker__appstore-connect-mcp.md) | @supabase/supabase-js, axios, cors, jsonwebtoken | 42 | 0 | 0 | 59 | 15 |
| [ryantsai/KKTerm](projects/ryantsai__KKTerm.md) | @vitejs/plugin-react, i18next, react, react-dom and 4 more | 1,232 | 0 | 0 | 2,326 | 22 |
| [RyasniyIlya/court-booking-api](projects/RyasniyIlya__court-booking-api.md) | cors, express, jsonwebtoken, supertest and 1 more | 434 | 0 | 0 | 4,673 | 483 |
| [S-kkipie/ccapi](projects/S-kkipie__ccapi.md) | @anthropic-ai/sdk, openai | 45 | 0 | 0 | 31 | 9 |
| [S-meghana-max/nestjs-lms-api](projects/S-meghana-max__nestjs-lms-api.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/serve-static and 8 more | 59 | 0 | 0 | 427 | 44 |
| [SaadAslam55/money-flow-fyp](projects/SaadAslam55__money-flow-fyp.md) | @supabase/supabase-js, @tanstack/react-query, @testing-library/user-event, mysql2 and 4 more | 647 | 0 | 4 | 867 | 289 |
| [sabvivan-cmyk/freight-auction-test](projects/sabvivan-cmyk__freight-auction-test.md) | @tanstack/react-query, @tanstack/react-router, openapi-fetch, react and 4 more | 120 | 0 | 0 | 145 | 37 |
| [sadmann7/skateshop](projects/sadmann7__skateshop.md) | @clerk/nextjs, @tanstack/react-table, drizzle-orm, next and 7 more | 822 | 0 | 0 | 1,535 | 233 |
| [SadraShameli/sadra.nl](projects/SadraShameli__sadra.nl.md) | @tanstack/react-query, @tanstack/react-table, @trpc/server, better-auth and 12 more | 3,142 | 0 | 0 | 6,263 | 4,204 |
| [saeeddehghan450/extractor](projects/saeeddehghan450__extractor.md) | @anthropic-ai/sdk, @aws-sdk/client-s3, @nestjs/core, @nestjs/websockets and 9 more | 109 | 0 | 0 | 207 | 21 |
| [safe-global/safe-client-gateway](projects/safe-global__safe-client-gateway.md) | @aws-sdk/client-s3, @nestjs/bullmq, @nestjs/cache-manager, @nestjs/config and 20 more | 2,418 | 0 | 0 | 13,633 | 68 |
| [safe-global/safe-events-service](projects/safe-global__safe-events-service.md) | @nestjs/cache-manager, @nestjs/cli, @nestjs/config, @nestjs/core and 9 more | 73 | 0 | 0 | 350 | 96 |
| [SagarBiswas-MultiHAT/promptVault](projects/SagarBiswas-MultiHAT__promptVault.md) | @supabase/supabase-js, react, react-dom, tailwindcss | 80 | 0 | 0 | 110 | 3 |
| [Sai-guru/NestJS-Microservices-Riders](projects/Sai-guru__NestJS-Microservices-Riders.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/microservices and 5 more | 50 | 0 | 0 | 116 | 57 |
| [SaintsGlobal/sentryscreen-web](projects/SaintsGlobal__sentryscreen-web.md) | fastify, pg | 20 | 0 | 0 | 7 | 3 |
| [sajeelhasan14/redpen_web](projects/sajeelhasan14__redpen_web.md) | ioredis, next, pg, playwright and 4 more | 109 | 0 | 0 | 275 | 55 |
| [sajjad-alinia/alphacrm-ui-playground](projects/sajjad-alinia__alphacrm-ui-playground.md) | @tanstack/react-table, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 5 more | 38 | 0 | 0 | 363 | 1 |
| [Sakshampardesi5831/phone-based-booking](projects/Sakshampardesi5831__phone-based-booking.md) | @aws-sdk/client-s3, fastify, mysql2 | 3 | 0 | 0 | 3 | 12 |
| [salamaashoush/tanstack-template](projects/salamaashoush__tanstack-template.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 8 more | 96 | 0 | 0 | 165 | 91 |
| [SamTV12345/PodFetch](projects/SamTV12345__PodFetch.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 10 more | 579 | 0 | 0 | 1,626 | 43 |
| [sandeep-miriyala/repo-sentinel](projects/sandeep-miriyala__repo-sentinel.md) | @tanstack/react-query, @tanstack/react-table, astro, react and 3 more | 19 | 0 | 0 | 36 | 2 |
| [sandeshpangrekar9/nest-mysql-sequelize-app](projects/sandeshpangrekar9__nest-mysql-sequelize-app.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/jwt and 12 more | 55 | 0 | 0 | 99 | 36 |
| [sanidhyy/yt-clone](projects/sanidhyy__yt-clone.md) | @clerk/nextjs, @tanstack/react-query, @trpc/server, date-fns and 8 more | 188 | 0 | 1 | 666 | 155 |
| [sanity-io/sanity](projects/sanity-io__sanity.md) | @anthropic-ai/sdk, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 10 more | 7,165 | 0 | 153 | 21,351 | 196 |
| [Sannabs/nest-starter](projects/Sannabs__nest-starter.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/config, @nestjs/core and 9 more | 26 | 0 | 0 | 109 | 58 |
| [Santa-Technologies/multirotor-ops](projects/Santa-Technologies__multirotor-ops.md) | @supabase/supabase-js, drizzle-orm, next, react and 5 more | 207 | 0 | 1 | 353 | 37 |
| [Santyxd353/SI2_Examen1](projects/Santyxd353__SI2_Examen1.md) | cookie-parser, jsonwebtoken, multer, pg and 6 more | 57 | 0 | 0 | 919 | 59 |
| [Sarthak816/NextFlow](projects/Sarthak816__NextFlow.md) | @clerk/nextjs, date-fns, next, react and 4 more | 32 | 0 | 0 | 58 | 10 |
| [SASUKE40/pi-daemon](projects/SASUKE40__pi-daemon.md) | @testing-library/react, @testing-library/user-event, fastify, jose and 2 more | 52 | 0 | 0 | 307 | 13 |
| [Satoshi-Engineering/tipcards](projects/Satoshi-Engineering__tipcards.md) | @trpc/server, axios, cookie-parser, cors and 8 more | 551 | 0 | 0 | 857 | 97 |
| [SatvikPraveen/Nextjs-Ecommerce](projects/SatvikPraveen__Nextjs-Ecommerce.md) | @aws-sdk/client-s3, @testing-library/react, date-fns, next and 7 more | 102 | 0 | 0 | 483 | 52 |
| [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](projects/sawtooth-works__saas-and-ecommerce-boilerplate-nestjs.md) | @nestjs/bullmq, @nestjs/cache-manager, @nestjs/cli, @nestjs/config and 15 more | 192 | 0 | 0 | 1,216 | 84 |
| [sayedatiqurrahman/IIUC-ARMS-v2](projects/sayedatiqurrahman__IIUC-ARMS-v2.md) | @prisma/client, next, next-auth, zustand | 588 | 0 | 0 | 797 | 653 |
| [schoero/eslint-plugin-better-tailwindcss](projects/schoero__eslint-plugin-better-tailwindcss.md) | svelte, tailwindcss, valibot, vitest | 197 | 0 | 0 | 73 | 229 |
| [ScienceLiveHub/science-live-platform](projects/ScienceLiveHub__science-live-platform.md) |  | 353 | 0 | 0 | 0 | 0 |
| [scottyzen/woonuxt](projects/scottyzen__woonuxt.md) | nuxt, tailwindcss | 33 | 0 | 0 | 0 | 0 |
| [ScoutsVosselaar/scoutsvosselaar](projects/ScoutsVosselaar__scoutsvosselaar.md) | astro, tailwindcss, vite, vitest | 41 | 0 | 0 | 36 | 1 |
| [Scrapest-Org/geo-benchmark](projects/Scrapest-Org__geo-benchmark.md) | express, jose, pg, valibot | 98 | 0 | 0 | 13 | 16 |
| [ScreenTechnicals/mastodon-next-template](projects/ScreenTechnicals__mastodon-next-template.md) | @tanstack/react-query, date-fns, next, next-auth and 3 more | 44 | 0 | 0 | 189 | 29 |
| [Scrumrot/formationjs](projects/Scrumrot__formationjs.md) | @tanstack/react-form, @testing-library/react, @testing-library/user-event, astro and 10 more | 2,178 | 0 | 49 | 5,083 | 163 |
| [SD-inst/cozyui](projects/SD-inst__cozyui.md) | @reduxjs/toolkit, @tanstack/react-query, @testing-library/react, react-hook-form | 534 | 0 | 0 | 684 | 19 |
| [Sebas200702/ai-service](projects/Sebas200702__ai-service.md) | @supabase/supabase-js, better-auth, cors, elysia and 3 more | 72 | 0 | 0 | 50 | 3 |
| [sebastianluczak/nest-terminus-leak](projects/sebastianluczak__nest-terminus-leak.md) | @nestjs/axios, @nestjs/cli, @nestjs/core, @nestjs/terminus and 4 more | 13 | 0 | 0 | 30 | 21 |
| [SecondThundeR/nestjs-test-project](projects/SecondThundeR__nestjs-test-project.md) | @nestjs/cache-manager, @nestjs/cli, @nestjs/config, @nestjs/core and 15 more | 220 | 0 | 0 | 815 | 314 |
| [secretkeylabs/xverse-core](projects/secretkeylabs__xverse-core.md) | axios, valibot | 279 | 0 | 0 | 110 | 40 |
| [seedypod/core](projects/seedypod__core.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, @trpc/server and 5 more | 645 | 0 | 0 | 4,815 | 143 |
| [Seeroy/kubek-minecraft-dashboard](projects/Seeroy__kubek-minecraft-dashboard.md) |  | 1,862 | 0 | 0 | 0 | 0 |
| [sejator/wabot-api](projects/sejator__wabot-api.md) | @nestjs/axios, @nestjs/cli, @nestjs/core, @nestjs/schedule and 8 more | 107 | 0 | 1 | 350 | 89 |
| [self1027/tt-junglegaming-backend](projects/self1027__tt-junglegaming-backend.md) | @mikro-orm/core, @mikro-orm/nestjs, @mikro-orm/postgresql, rxjs | 166 | 0 | 0 | 13 | 0 |
| [Semkoo/niko-table-registry](projects/Semkoo__niko-table-registry.md) | @tanstack/react-query, @tanstack/react-table, @testing-library/react, @testing-library/user-event and 10 more | 1,303 | 0 | 0 | 5,580 | 76 |
| [SereyodamChek/AURUM-Store-PayWay-SandBox](projects/SereyodamChek__AURUM-Store-PayWay-SandBox.md) | drizzle-orm, mysql2, next, react and 1 more | 32 | 0 | 0 | 104 | 22 |
| [SergKazakov/orm-comparison](projects/SergKazakov__orm-comparison.md) | @mikro-orm/core, @mikro-orm/postgresql, @prisma/client, drizzle-orm and 3 more | 13 | 0 | 0 | 101 | 6 |
| [sermas-eu/sermas-api](projects/sermas-eu__sermas-api.md) | @nestjs/cache-manager, @nestjs/config, @nestjs/core, @nestjs/event-emitter and 10 more | 412 | 0 | 0 | 194 | 154 |
| [sf-yuzifu/kivotos-logo-engine](projects/sf-yuzifu__kivotos-logo-engine.md) | elysia, vite, vue | 34 | 0 | 0 | 4 | 1 |
| [SGI-Ingenieria/Acad-IA](projects/SGI-Ingenieria__Acad-IA.md) | @supabase/supabase-js, @tanstack/react-form, @tanstack/react-query, @tanstack/react-router and 6 more | 681 | 0 | 72 | 2,176 | 378 |
| [shadcn-ui/taxonomy](projects/shadcn-ui__taxonomy.md) |  | 129 | 0 | 0 | 0 | 0 |
| [shadcn-ui/ui](projects/shadcn-ui__ui.md) | @tanstack/react-form, @tanstack/react-router, @tanstack/react-table, @vitejs/plugin-react and 13 more | 4,594 | 0 | 0 | 6,497 | 11,384 |
| [ShadeyShadezz/LAUNCHPAD-MISSION-CTRL](projects/ShadeyShadezz__LAUNCHPAD-MISSION-CTRL.md) | cors, jsonwebtoken, next, resend | 60 | 0 | 0 | 164 | 51 |
| [shakacode/react_on_rails_rsc](projects/shakacode__react_on_rails_rsc.md) | react, react-dom | 311 | 0 | 0 | 81 | 15 |
| [Shakeelkhan8/fintech-reconciliation-platform](projects/Shakeelkhan8__fintech-reconciliation-platform.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/core, @nestjs/testing and 9 more | 118 | 0 | 0 | 593 | 93 |
| [Sharma-IT/story-diff](projects/Sharma-IT__story-diff.md) | playwright | 45 | 0 | 0 | 1 | 0 |
| [Sherifsalam/E-commerce-App](projects/Sherifsalam__E-commerce-App.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/testing and 4 more | 36 | 0 | 0 | 88 | 69 |
| [shiladityamajumder/healthcare-platform-nest-js](projects/shiladityamajumder__healthcare-platform-nest-js.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/cqrs and 7 more | 846 | 0 | 0 | 537 | 55 |
| [ShoAdachi01/supabase-select-2026](projects/ShoAdachi01__supabase-select-2026.md) | @supabase/supabase-js, playwright, react, react-dom | 39 | 0 | 0 | 64 | 3 |
| [Shooteger/nuxt-stripe](projects/Shooteger__nuxt-stripe.md) | nuxt, stripe, vitest, vue | 23 | 0 | 0 | 28 | 5 |
| [shpaw415/bunext](projects/shpaw415__bunext.md) | react, react-dom, tailwindcss | 132 | 0 | 0 | 84 | 6 |
| [Shriyash-Bajpai/Auther-Backend](projects/Shriyash-Bajpai__Auther-Backend.md) | @prisma/client, axios, cors, express and 8 more | 148 | 0 | 0 | 97 | 11 |
| [Shubham-rawat0/WorkWeave](projects/Shubham-rawat0__WorkWeave.md) | @prisma/client, ai, bullmq, ioredis and 7 more | 180 | 0 | 0 | 561 | 14 |
| [Shubhdeep12/resend-cli](projects/Shubhdeep12__resend-cli.md) | pino, resend | 73 | 0 | 0 | 1 | 15 |
| [Sidhant0707/codeautopsy](projects/Sidhant0707__codeautopsy.md) | @supabase/supabase-js, next, react, react-dom and 2 more | 227 | 0 | 0 | 545 | 91 |
| [sidsurakanti/finance-analytics-app](projects/sidsurakanti__finance-analytics-app.md) | date-fns, next, react, react-dom and 1 more | 107 | 0 | 0 | 243 | 10 |
| [Signal-Lynx/sveltekit-saas-starter](projects/Signal-Lynx__sveltekit-saas-starter.md) | @aws-sdk/client-s3, @supabase/supabase-js, @sveltejs/kit, stripe and 5 more | 148 | 0 | 14 | 130 | 29 |
| [SignalPilot-Labs/SignalPilot](projects/SignalPilot-Labs__SignalPilot.md) | date-fns, next, react, react-dom and 4 more | 1,746 | 0 | 0 | 3,240 | 4,703 |
| [Silent-Watcher/connect-redis-ioredis](projects/Silent-Watcher__connect-redis-ioredis.md) | ioredis, vitest | 9 | 0 | 0 | 18 | 24 |
| [silverbucket/secure-store-redis](projects/silverbucket__secure-store-redis.md) | ioredis | 3 | 0 | 0 | 38 | 12 |
| [Simon19921/kitchen-inventory](projects/Simon19921__kitchen-inventory.md) | @supabase/supabase-js, @testing-library/react, @vitejs/plugin-react, i18next and 7 more | 416 | 0 | 0 | 2,981 | 26 |
| [simonstaton/AgentManager](projects/simonstaton__AgentManager.md) | express, next, react, react-dom and 1 more | 237 | 0 | 0 | 637 | 47 |
| [simplexai-labs/linger](projects/simplexai-labs__linger.md) | @tanstack/react-query, @testing-library/react, @vitejs/plugin-react, openapi-fetch and 6 more | 3,152 | 0 | 0 | 12,174 | 1,722 |
| [sipwise/ngcp-rest-api](projects/sipwise__ngcp-rest-api.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/jwt and 13 more | 1,100 | 0 | 6 | 7,195 | 68 |
| [SirMuuo18/Kejani](projects/SirMuuo18__Kejani.md) | axios, multer, pg, react and 2 more | 59 | 0 | 0 | 167 | 4 |
| [sisques-labs/beacon-api](projects/sisques-labs__beacon-api.md) | @nestjs/axios, @nestjs/bullmq, @nestjs/cli, @nestjs/config and 15 more | 181 | 0 | 0 | 83 | 25 |
| [sisques-labs/nestjs-template](projects/sisques-labs__nestjs-template.md) | @nestjs/cli, @nestjs/config, @nestjs/cqrs, @nestjs/jwt and 8 more | 55 | 0 | 0 | 46 | 1 |
| [sisques-labs/quita-api](projects/sisques-labs__quita-api.md) | @nestjs/cli, @nestjs/config, @nestjs/cqrs, @nestjs/jwt and 8 more | 55 | 0 | 0 | 46 | 1 |
| [Skautoteka/crm-backend](projects/Skautoteka__crm-backend.md) | cookie-parser, cors, jsonwebtoken, mysql2 and 1 more | 95 | 0 | 0 | 12 | 6 |
| [Skill-Issue-Studios-LLC/starpod](projects/Skill-Issue-Studios-LLC__starpod.md) | astro, better-auth, drizzle-orm, react and 5 more | 389 | 0 | 0 | 212 | 208 |
| [sklinkert/ts-ddd](projects/sklinkert__ts-ddd.md) | @mikro-orm/core, @mikro-orm/nestjs, @mikro-orm/postgresql, @nestjs/cli and 9 more | 98 | 0 | 0 | 396 | 76 |
| [Sky-walkerX/LockIn](projects/Sky-walkerX__LockIn.md) | @prisma/client, @tanstack/react-query, date-fns, next and 7 more | 457 | 0 | 0 | 1,274 | 365 |
| [Skynetiks/Maps-Scrapper](projects/Skynetiks__Maps-Scrapper.md) | pg | 7 | 0 | 0 | 0 | 0 |
| [SmetDenis/obsidian-frontmatter-date-manager](projects/SmetDenis__obsidian-frontmatter-date-manager.md) | date-fns | 126 | 0 | 0 | 3 | 8 |
| [smonn/ids](projects/smonn__ids.md) | @mikro-orm/core, @prisma/client, astro, drizzle-orm and 5 more | 205 | 0 | 1 | 196 | 21 |
| [sneg55/warpdrive](projects/sneg55__warpdrive.md) | @aws-sdk/client-s3, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 14 more | 3,736 | 0 | 1 | 13,616 | 1,704 |
| [SnowingFox/ai-skills](projects/SnowingFox__ai-skills.md) | @tanstack/react-query, better-auth, date-fns, jose and 8 more | 515 | 0 | 0 | 524 | 472 |
| [socketio/socket.io-mongo-emitter](projects/socketio__socket.io-mongo-emitter.md) | socket.io | 4 | 0 | 0 | 0 | 1 |
| [socketio/socket.io-redis-adapter](projects/socketio__socket.io-redis-adapter.md) | socket.io | 8 | 0 | 0 | 1 | 1 |
| [socketio/socket.io-redis-emitter](projects/socketio__socket.io-redis-emitter.md) | socket.io | 5 | 0 | 0 | 0 | 2 |
| [SocketSomeone/nestjs-cqrs-extra](projects/SocketSomeone__nestjs-cqrs-extra.md) | @nestjs/core, @nestjs/microservices, @nestjs/testing, rxjs and 1 more | 27 | 0 | 0 | 2 | 0 |
| [Sohaib-Abid/query-analyzer](projects/Sohaib-Abid__query-analyzer.md) | date-fns, sequelize | 9 | 0 | 0 | 1 | 1 |
| [soluling/I18N](projects/soluling__I18N.md) | @vitejs/plugin-react, i18next, next, react and 5 more | 453 | 0 | 1 | 47 | 26 |
| [sonastea/misorter](projects/sonastea__misorter.md) | @tanstack/react-query, @tanstack/react-router, @trpc/server, @vitejs/plugin-react and 6 more | 181 | 0 | 0 | 241 | 230 |
| [sooomoo/nuxt-web](projects/sooomoo__nuxt-web.md) |  | 24 | 0 | 0 | 0 | 0 |
| [sophieships/fermplot](projects/sophieships__fermplot.md) | @tanstack/react-query, @tanstack/react-router, @tanstack/react-table, @testing-library/react and 9 more | 1,253 | 0 | 0 | 14,151 | 377 |
| [SoraDimichi/node-server](projects/SoraDimichi__node-server.md) | pg | 18 | 0 | 0 | 1 | 0 |
| [SoraLabsOSS/email](projects/SoraLabsOSS__email.md) | resend | 13 | 0 | 0 | 2 | 2 |
| [Soverius-AI/pi-kit](projects/Soverius-AI__pi-kit.md) | @nestjs/core, @nestjs/swagger, @nestjs/testing, drizzle-orm and 10 more | 2,821 | 0 | 0 | 2,483 | 1,245 |
| [speced/respec-web-services](projects/speced__respec-web-services.md) | cors, express, helmet | 128 | 0 | 0 | 46 | 36 |
| [Speicherstadt/kontext](projects/Speicherstadt__kontext.md) | @anthropic-ai/sdk, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 13 more | 1,963 | 0 | 0 | 5,233 | 489 |
| [squareboat/nestjs-boilerplate](projects/squareboat__nestjs-boilerplate.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/jwt and 6 more | 101 | 0 | 1 | 35 | 5 |
| [srg-kostyrko/obsidian-journal](projects/srg-kostyrko__obsidian-journal.md) | @testing-library/user-event, valibot, vite, vitest and 1 more | 1,542 | 0 | 0 | 4,791 | 1,401 |
| [stackrb/ai](projects/stackrb__ai.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/platform-fastify and 21 more | 421 | 0 | 0 | 943 | 84 |
| [StefandeBakker/aurebesh](projects/StefandeBakker__aurebesh.md) | react, react-dom, rxjs, vitest and 1 more | 189 | 0 | 0 | 29 | 0 |
| [steve192/opencookbook-frontend](projects/steve192__opencookbook-frontend.md) | @reduxjs/toolkit, @testing-library/react, astro, axios and 6 more | 578 | 0 | 0 | 672 | 13 |
| [steveesamson/appbee](projects/steveesamson__appbee.md) | @sveltejs/kit, bullmq, cors, date-fns and 9 more | 215 | 0 | 0 | 59 | 9 |
| [steven-tey/precedent](projects/steven-tey__precedent.md) |  | 35 | 0 | 0 | 0 | 0 |
| [StirStudios/nuxtjs-drupal-stir](projects/StirStudios__nuxtjs-drupal-stir.md) | nuxt, tailwindcss, valibot, vitest and 1 more | 693 | 0 | 0 | 393 | 157 |
| [sto-info-app/sto-info-backend](projects/sto-info-app__sto-info-backend.md) | @aws-sdk/client-s3, @nestjs/bullmq, @nestjs/cli, @nestjs/config and 22 more | 2,092 | 0 | 1 | 1,320 | 808 |
| [storybookjs/vitest-plugin-rsc](projects/storybookjs__vitest-plugin-rsc.md) | @prisma/client, @testing-library/react, @vitejs/plugin-react, better-auth and 13 more | 832 | 0 | 0 | 837 | 114 |
| [streetmix/streetmix](projects/streetmix__streetmix.md) | @reduxjs/toolkit, @testing-library/react, @testing-library/user-event, axios and 14 more | 584 | 0 | 1 | 909 | 75 |
| [sun0225SUN/camlife.app](projects/sun0225SUN__camlife.app.md) |  | 174 | 0 | 0 | 0 | 0 |
| [Suntory-N-Water/sui-blog](projects/Suntory-N-Water__sui-blog.md) | astro | 32 | 0 | 0 | 3 | 1 |
| [Supernova3339/changerawr](projects/Supernova3339__changerawr.md) | @tanstack/react-query, cors, date-fns, express and 5 more | 658 | 0 | 0 | 2,520 | 665 |
| [SuperYoshi10000/posteditapi](projects/SuperYoshi10000__posteditapi.md) | express, jsonwebtoken, pg | 2 | 0 | 1 | 73 | 7 |
| [surafelwondimu11-oss/pharmacys](projects/surafelwondimu11-oss__pharmacys.md) | @reduxjs/toolkit, cookie-parser, express, jsonwebtoken and 5 more | 66 | 0 | 0 | 188 | 41 |
| [svecosystem/runed](projects/svecosystem__runed.md) | @sveltejs/kit, @testing-library/user-event, playwright, svelte and 4 more | 128 | 0 | 0 | 40 | 4 |
| [sveltejs/svelte.dev](projects/sveltejs__svelte.dev.md) | @supabase/supabase-js, @sveltejs/kit, @testing-library/user-event, svelte and 4 more | 310 | 0 | 9 | 38 | 29 |
| [SveltyCMS/SveltyCMS](projects/SveltyCMS__SveltyCMS.md) | @aws-sdk/client-s3, @sveltejs/kit, drizzle-orm, graphql and 9 more | 3,182 | 0 | 100 | 4,261 | 1,548 |
| [Sweta1G/system-poll](projects/Sweta1G__system-poll.md) | @tanstack/react-query, cors, date-fns, express and 2 more | 35 | 0 | 0 | 25 | 8 |
| [SyedHassamJan/BrainFella_Backend](projects/SyedHassamJan__BrainFella_Backend.md) | @nestjs/throttler, helmet, passport, rxjs and 1 more | 192 | 0 | 0 | 38 | 0 |
| [Synapse-Club-WiDS-ACEEC/techincal_webiste-](projects/Synapse-Club-WiDS-ACEEC__techincal_webiste-.md) |  | 27 | 0 | 0 | 0 | 0 |
| [Sync-in/server](projects/Sync-in__server.md) | @nestjs/axios, @nestjs/cli, @nestjs/core, @nestjs/jwt and 17 more | 1,051 | 0 | 37 | 635 | 108 |
| [synzen/MonitoRSS](projects/synzen__MonitoRSS.md) | @aws-sdk/client-s3, @mikro-orm/core, @tanstack/react-query, @tanstack/react-table and 15 more | 1,685 | 0 | 0 | 4,929 | 229 |
| [syxolk/euro2024](projects/syxolk__euro2024.md) | axios, express, nodemailer, passport and 3 more | 78 | 0 | 0 | 198 | 23 |
| [syzygyhack/open-foundry](projects/syzygyhack__open-foundry.md) | @apollo/server, cors, express, graphql and 5 more | 340 | 0 | 0 | 291 | 286 |
| [szerintedmi/callsitter](projects/szerintedmi__callsitter.md) | drizzle-orm, hono, openai, zod | 151 | 0 | 0 | 305 | 8 |
| [t3r/mpmap.js](projects/t3r__mpmap.js.md) | express, supertest | 30 | 0 | 0 | 47 | 3 |
| [tada5hi/redis-extension](projects/tada5hi__redis-extension.md) | ioredis, vitest | 36 | 0 | 0 | 20 | 18 |
| [Takashi-Matsumura/oidc-demo](projects/Takashi-Matsumura__oidc-demo.md) | jose, next, react, react-dom and 1 more | 45 | 0 | 0 | 118 | 40 |
| [TanishSen/Learn-Scope](projects/TanishSen__Learn-Scope.md) | @tanstack/react-query, drizzle-orm, helmet, passport and 4 more | 57 | 0 | 0 | 310 | 2 |
| [TanStack/table](projects/TanStack__table.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 13 more | 3,170 | 0 | 0 | 1,307 | 106 |
| [TanyaSamal/BE-Api-Gateway](projects/TanyaSamal__BE-Api-Gateway.md) | @nestjs/graphql, @nestjs/schedule, @nestjs/swagger, @nestjs/throttler and 15 more | 112 | 0 | 2 | 88 | 18 |
| [tarampampam/webhook-tester](projects/tarampampam__webhook-tester.md) | @testing-library/react, @testing-library/user-event, openapi-fetch, react and 1 more | 61 | 0 | 0 | 96 | 4 |
| [TarekM-7/inventory-management-client](projects/TarekM-7__inventory-management-client.md) | @vitejs/plugin-react, axios, react, react-dom and 4 more | 30 | 0 | 0 | 38 | 25 |
| [Tauromachian/buying-list](projects/Tauromachian__buying-list.md) | @tanstack/react-query, jsonwebtoken, next, pg and 5 more | 61 | 0 | 0 | 173 | 59 |
| [TCGTVV/SubTracked](projects/TCGTVV__SubTracked.md) | @testing-library/react, date-fns, react, react-dom and 1 more | 95 | 0 | 0 | 383 | 48 |
| [tcm151/dox](projects/tcm151__dox.md) | nodemailer, nuxt, stripe, vite and 1 more | 519 | 0 | 0 | 135 | 4 |
| [teableio/teable](projects/teableio__teable.md) | @aws-sdk/client-s3, @nestjs/axios, @nestjs/bullmq, @nestjs/cli and 30 more | 9,002 | 0 | 2 | 19,096 | 2,349 |
| [Team-MaRo/weleda-webcenter-text-export](projects/Team-MaRo__weleda-webcenter-text-export.md) | @testing-library/react, i18next, react, react-dom and 5 more | 45 | 0 | 0 | 38 | 3 |
| [Team-MaRo/wundexpertinplus](projects/Team-MaRo__wundexpertinplus.md) | @testing-library/react, i18next, react, react-dom and 5 more | 44 | 0 | 0 | 31 | 3 |
| [TeamX-457/teaching-backend](projects/TeamX-457__teaching-backend.md) | better-auth, fastify, zod | 16 | 0 | 0 | 8 | 3 |
| [techmefr/HeryJs](projects/techmefr__HeryJs.md) | @aws-sdk/client-s3, @nestjs/bullmq, @nestjs/cli, @nestjs/core and 19 more | 1,611 | 0 | 0 | 5,339 | 281 |
| [tecmie/rettiwt](projects/tecmie__rettiwt.md) | @tanstack/react-query, @trpc/server, next, next-auth and 5 more | 129 | 0 | 0 | 159 | 35 |
| [tedix-hq/tedix](projects/tedix-hq__tedix.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @vitejs/plugin-react and 13 more | 14,464 | 0 | 27 | 34,860 | 7,532 |
| [tejastn10/ember](projects/tejastn10__ember.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/mongoose and 10 more | 50 | 0 | 1 | 23 | 18 |
| [tejastn10/hearth](projects/tejastn10__hearth.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/mongoose and 10 more | 47 | 0 | 1 | 23 | 19 |
| [Testausserveri/testauslogo-generator](projects/Testausserveri__testauslogo-generator.md) | fastify | 1 | 0 | 0 | 2 | 4 |
| [textbee/textbee](projects/textbee__textbee.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/event-emitter and 30 more | 904 | 0 | 0 | 4,459 | 759 |
| [tgdrive/teldrive](projects/tgdrive__teldrive.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @vitejs/plugin-react and 9 more | 136 | 0 | 2 | 406 | 87 |
| [tgriesser/db-loader-utils](projects/tgriesser__db-loader-utils.md) | ioredis, kysely, redis, vitest | 30 | 0 | 0 | 20 | 16 |
| [ThalesMMS/dicom-viewer-mcp-app](projects/ThalesMMS__dicom-viewer-mcp-app.md) | cors, express, react, react-dom and 1 more | 4 | 0 | 0 | 15 | 0 |
| [ThallesP/nestjs-better-auth](projects/ThallesP__nestjs-better-auth.md) | @nestjs/core, @nestjs/graphql, @nestjs/platform-fastify, @nestjs/testing and 5 more | 55 | 0 | 0 | 800 | 7 |
| [ThallesP/typedhook](projects/ThallesP__typedhook.md) | @mikro-orm/core, @mikro-orm/postgresql, drizzle-orm, elysia and 7 more | 82 | 0 | 0 | 68 | 41 |
| [ThankYouBoss/astro-cv](projects/ThankYouBoss__astro-cv.md) | astro, tailwindcss | 9 | 0 | 0 | 6 | 2 |
| [The-AIE/Conference-OS](projects/The-AIE__Conference-OS.md) | @anthropic-ai/sdk, @clerk/nextjs, @prisma/client, @testing-library/react and 10 more | 3,359 | 0 | 1 | 8,171 | 3,104 |
| [The-Engineer545/mejengas-api](projects/The-Engineer545__mejengas-api.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/jwt and 7 more | 27 | 0 | 0 | 68 | 49 |
| [the0neWhoKnocks/boilerplate.react.spa.full-server](projects/the0neWhoKnocks__boilerplate.react.spa.full-server.md) | cookie-parser | 97 | 0 | 0 | 0 | 0 |
| [thedackss/auth.zar.mx](projects/thedackss__auth.zar.mx.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/core, @nestjs/serve-static and 19 more | 184 | 0 | 1 | 548 | 53 |
| [TheDadi/as-integration-koa](projects/TheDadi__as-integration-koa.md) | @apollo/server, graphql, supertest, vitest | 4 | 0 | 0 | 47 | 18 |
| [thedaviddias/ai-vs-human](projects/thedaviddias__ai-vs-human.md) | @tanstack/react-query, better-auth, jose, next and 3 more | 260 | 0 | 0 | 263 | 21 |
| [TheDecipherist/tersejson](projects/TheDecipherist__tersejson.md) | mysql2, sequelize | 31 | 0 | 0 | 2 | 0 |
| [theg1239/the-everything-assistant](projects/theg1239__the-everything-assistant.md) | @aws-sdk/client-s3, @prisma/client, @tanstack/react-query, ai and 16 more | 516 | 0 | 0 | 2,702 | 399 |
| [ThePawject/animal-registry-frontend](projects/ThePawject__animal-registry-frontend.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 5 more | 196 | 0 | 15 | 337 | 42 |
| [thesarwars/nominara-api](projects/thesarwars__nominara-api.md) | @aws-sdk/client-s3, bullmq, drizzle-orm, fastify and 8 more | 2,349 | 0 | 1 | 5,534 | 28,829 |
| [thevladbog/idento](projects/thevladbog__idento.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, @testing-library/user-event and 12 more | 591 | 0 | 0 | 10,258 | 136 |
| [theweekendprojects/emdash-better-auth](projects/theweekendprojects__emdash-better-auth.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-table, astro and 6 more | 94 | 0 | 0 | 57 | 12 |
| [thinkalpha/socket.io-amqp0](projects/thinkalpha__socket.io-amqp0.md) | rxjs, socket.io | 5 | 0 | 0 | 6 | 9 |
| [thinkvp/ViTransfer-TVP](projects/thinkvp__ViTransfer-TVP.md) | @anthropic-ai/sdk, @aws-sdk/client-s3, @prisma/client, jsonwebtoken and 8 more | 801 | 0 | 1 | 4,341 | 1,052 |
| [thisismydesign/next-nest](projects/thisismydesign__next-nest.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/graphql and 17 more | 65 | 0 | 0 | 187 | 76 |
| [ThomasOvO2/graphql-api-server](projects/ThomasOvO2__graphql-api-server.md) | @apollo/server, graphql | 8 | 0 | 1 | 23 | 5 |
| [ThousandBirdsInc/chidori](projects/ThousandBirdsInc__chidori.md) | next, react, react-dom, tailwindcss | 276 | 0 | 0 | 77 | 40 |
| [ThreadLearn/ThreadLearn_WEB_BE](projects/ThreadLearn__ThreadLearn_WEB_BE.md) | axios, cors, express, jsonwebtoken and 2 more | 617 | 0 | 0 | 79 | 34 |
| [TIBHannover/orkg-frontend](projects/TIBHannover__orkg-frontend.md) | @reduxjs/toolkit, @testing-library/react, @testing-library/user-event, next and 8 more | 1,459 | 0 | 0 | 1,785 | 614 |
| [timelessnesses/accountery](projects/timelessnesses__accountery.md) | jose, resend, svelte, tailwindcss and 1 more | 96 | 0 | 0 | 3 | 1 |
| [timgit/pg-boss](projects/timgit__pg-boss.md) | @prisma/client, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 10 more | 446 | 0 | 0 | 2,303 | 803 |
| [TimIsOverpowered/archive](projects/TimIsOverpowered__archive.md) | bullmq, fastify, ioredis, kysely and 3 more | 278 | 0 | 0 | 335 | 270 |
| [timredd/solid-quickstart](projects/timredd__solid-quickstart.md) |  | 113 | 0 | 0 | 0 | 0 |
| [tivanov/nestjs-angular-starter](projects/tivanov__nestjs-angular-starter.md) | @nestjs/axios, @nestjs/cli, @nestjs/config, @nestjs/core and 17 more | 363 | 0 | 3 | 315 | 34 |
| [TK87tech/notify-hub](projects/TK87tech__notify-hub.md) | @sentry/node, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 16 more | 146 | 0 | 0 | 1,045 | 53 |
| [tkc310/yorozuya](projects/tkc310__yorozuya.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 7 more | 189 | 0 | 1 | 179 | 183 |
| [TNG/virtual-office](projects/TNG__virtual-office.md) | @testing-library/react, @testing-library/user-event, @vitejs/plugin-react, axios and 7 more | 104 | 0 | 0 | 82 | 19 |
| [TokenNotIncluded/lmm-api-source](projects/TokenNotIncluded__lmm-api-source.md) | @tanstack/react-query, @tanstack/react-router, @tanstack/react-table, ai and 9 more | 2,412 | 0 | 0 | 8,739 | 328 |
| [ToniR7/express-typescript-starter](projects/ToniR7__express-typescript-starter.md) | cors, express, helmet, jose and 3 more | 55 | 0 | 0 | 144 | 5 |
| [TP-Prepare/openapi-playground](projects/TP-Prepare__openapi-playground.md) | openapi-fetch | 7 | 0 | 0 | 31 | 1 |
| [Trifonraykov/Vincera](projects/Trifonraykov__Vincera.md) | @aws-sdk/client-s3, @supabase/supabase-js, date-fns, drizzle-orm and 11 more | 955 | 0 | 0 | 1,888 | 1,253 |
| [triggerdotdev/trigger.dev](projects/triggerdotdev__trigger.dev.md) | @aws-sdk/client-s3, ai, date-fns, drizzle-orm and 13 more | 7,428 | 0 | 0 | 12,467 | 665 |
| [TriPSs/nestjs-query](projects/TriPSs__nestjs-query.md) | @nestjs/cli, @nestjs/core, @nestjs/graphql, @nestjs/jwt and 16 more | 1,160 | 0 | 0 | 8,725 | 430 |
| [Trombach/astro-homepage](projects/Trombach__astro-homepage.md) | astro, graphql, resend, svelte and 1 more | 19 | 0 | 0 | 17 | 1 |
| [TrueRou/UsagiPass](projects/TrueRou__UsagiPass.md) | nuxt, pg, tailwindcss, vue and 1 more | 45 | 0 | 0 | 0 | 0 |
| [Trungnc273/Tiem_cua_may_be](projects/Trungnc273__Tiem_cua_may_be.md) | @aws-sdk/client-s3, drizzle-orm, fastify, pg and 1 more | 27 | 0 | 0 | 141 | 14 |
| [TryCaspian/Caspian](projects/TryCaspian__Caspian.md) | @tanstack/react-query, @tanstack/react-router, @trpc/server, better-auth and 10 more | 677 | 0 | 0 | 1,434 | 54 |
| [Trysac/l11-ref-web-vue](projects/Trysac__l11-ref-web-vue.md) | @testing-library/user-event, openapi-fetch, vite, vitest and 1 more | 67 | 0 | 0 | 49 | 4 |
| [TrySita/AutoDocs](projects/TrySita__AutoDocs.md) | @aws-sdk/client-s3, @tanstack/react-query, @trpc/server, jose and 5 more | 110 | 0 | 0 | 166 | 100 |
| [TrySound/weareonhire](projects/TrySound__weareonhire.md) | kysely, svelte, valibot, vite | 104 | 0 | 0 | 49 | 150 |
| [tsega/restaculous](projects/tsega__restaculous.md) | zod | 44 | 0 | 0 | 56 | 0 |
| [tsg-ut/slackbot](projects/tsg-ut__slackbot.md) | axios, fastify | 343 | 0 | 1 | 163 | 21 |
| [tulioanesio/food-service-api](projects/tulioanesio__food-service-api.md) | @nestjs/jwt, @nestjs/passport, @nestjs/schedule, @nestjs/throttler and 7 more | 130 | 0 | 0 | 533 | 4 |
| [TurkishMagikarp/AgentDeck-Public](projects/TurkishMagikarp__AgentDeck-Public.md) | @anthropic-ai/sdk, zod | 197 | 0 | 0 | 19 | 1 |
| [TVRCloud/unitide](projects/TVRCloud__unitide.md) | @supabase/supabase-js, @tanstack/react-query, axios, date-fns and 10 more | 251 | 0 | 0 | 934 | 210 |
| [Twahil/SOKO](projects/Twahil__SOKO.md) | @tanstack/react-query, @tanstack/react-router, better-auth, date-fns and 10 more | 93 | 0 | 0 | 145 | 3 |
| [twinstae/coaching-sospeso](projects/twinstae__coaching-sospeso.md) | @testing-library/react, @testing-library/user-event, better-auth, date-fns and 7 more | 156 | 0 | 0 | 156 | 73 |
| [Twisuki/iotabox](projects/Twisuki__iotabox.md) | @vitejs/plugin-react, react, react-dom, vite and 1 more | 314 | 0 | 0 | 177 | 3 |
| [Twisuki/resumic](projects/Twisuki__resumic.md) | @prisma/client, @tanstack/react-query, ai, jose and 6 more | 263 | 0 | 0 | 294 | 179 |
| [Tyler34Durden/Remino-card-game](projects/Tyler34Durden__Remino-card-game.md) | @vitejs/plugin-react, express, react, react-dom and 3 more | 48 | 0 | 0 | 137 | 9 |
| [typehero/typehero](projects/typehero__typehero.md) | @tanstack/react-query, @trpc/server, next, react and 2 more | 846 | 0 | 1 | 945 | 550 |
| [TYPO3-Headless/nuxt-typo3](projects/TYPO3-Headless__nuxt-typo3.md) | nuxt, playwright | 63 | 0 | 1 | 6 | 1 |
| [uhsear/festie](projects/uhsear__festie.md) | @sentry/node, @tanstack/react-query, @tanstack/react-router, @testing-library/react and 20 more | 3,010 | 0 | 0 | 29,582 | 5,669 |
| [UI5/sample-webcomponents-svelte](projects/UI5__sample-webcomponents-svelte.md) | svelte | 9 | 0 | 0 | 0 | 1 |
| [ujwalp198/Enterprise-AI-Knowledge-Assistant-](projects/ujwalp198__Enterprise-AI-Knowledge-Assistant-.md) | @vitejs/plugin-react, axios, cors, express and 8 more | 46 | 0 | 0 | 107 | 10 |
| [UK-Export-Finance/mdm-api](projects/UK-Export-Finance__mdm-api.md) | @nestjs/axios, @nestjs/cli, @nestjs/config, @nestjs/core and 12 more | 490 | 0 | 2 | 64 | 24 |
| [UK-Export-Finance/tfs-api](projects/UK-Export-Finance__tfs-api.md) | @nestjs/axios, @nestjs/cache-manager, @nestjs/cli, @nestjs/config and 9 more | 814 | 0 | 2 | 186 | 23 |
| [UllrAI/SaaS-Starter](projects/UllrAI__SaaS-Starter.md) | @aws-sdk/client-s3, @testing-library/react, ai, better-auth and 10 more | 578 | 0 | 0 | 962 | 687 |
| [Ulysse2211/PronoteStats](projects/Ulysse2211__PronoteStats.md) | nuxt, tailwindcss | 14 | 0 | 0 | 0 | 0 |
| [UMSSY/umssy-app](projects/UMSSY__umssy-app.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/jwt and 25 more | 6,242 | 0 | 1 | 22,222 | 1,578 |
| [ungdev/etu-utt-api](projects/ungdev__etu-utt-api.md) | @nestjs/axios, @nestjs/cli, @nestjs/config, @nestjs/core and 9 more | 292 | 0 | 0 | 563 | 81 |
| [UNIwise/socket.io-prometheus-metrics](projects/UNIwise__socket.io-prometheus-metrics.md) | express, socket.io | 1 | 0 | 0 | 2 | 0 |
| [unorouter/unorouter](projects/unorouter__unorouter.md) | @tanstack/react-query, @tanstack/react-table, ai, drizzle-orm and 9 more | 1,243 | 0 | 0 | 787 | 1,244 |
| [upJiang/DiFlow](projects/upJiang__DiFlow.md) |  | 61 | 0 | 0 | 0 | 0 |
| [ur-apps/common](projects/ur-apps__common.md) | @nestjs/cli, @nestjs/core, @nestjs/microservices, @nestjs/swagger and 7 more | 133 | 0 | 1 | 135 | 7 |
| [UrielCh/remote-droid](projects/UrielCh__remote-droid.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/jwt and 10 more | 118 | 0 | 0 | 170 | 19 |
| [Use-Tusk/drift-node-sdk](projects/Use-Tusk__drift-node-sdk.md) | axios, express, jsonwebtoken, mysql2 and 3 more | 295 | 0 | 0 | 154 | 29 |
| [usebondery/bondery](projects/usebondery__bondery.md) | @aws-sdk/client-s3, @prisma/client, @tanstack/react-query, @vitejs/plugin-react and 19 more | 3,406 | 0 | 0 | 3,148 | 367 |
| [usememos/memos](projects/usememos__memos.md) | @tanstack/react-query, @testing-library/react, @vitejs/plugin-react, i18next and 6 more | 752 | 0 | 0 | 5,299 | 143 |
| [UsmanDev24/subtledoc-api](projects/UsmanDev24__subtledoc-api.md) | @aws-sdk/client-s3, better-auth, hono, pg and 2 more | 55 | 0 | 0 | 42 | 59 |
| [UTDNebula/utd-clubs](projects/UTDNebula__utd-clubs.md) | @tanstack/react-form, @tanstack/react-query, @trpc/server, better-auth and 8 more | 326 | 0 | 11 | 598 | 645 |
| [valhalla/web-app](projects/valhalla__web-app.md) | @tanstack/react-query, @tanstack/react-router, @testing-library/react, @testing-library/user-event and 3 more | 189 | 0 | 0 | 3,107 | 14 |
| [vanhung504/engage.shouldit.com](projects/vanhung504__engage.shouldit.com.md) | drizzle-orm, next, react, react-dom and 2 more | 74 | 0 | 0 | 321 | 78 |
| [Varalakshmi-Kanagavel/technotronz26](projects/Varalakshmi-Kanagavel__technotronz26.md) | date-fns, jose, jsonwebtoken, next and 4 more | 64 | 0 | 0 | 208 | 44 |
| [vaseem148/property-rental-platform-be](projects/vaseem148__property-rental-platform-be.md) | @anthropic-ai/sdk, @nestjs/cli, @nestjs/config, @nestjs/core and 13 more | 116 | 0 | 0 | 704 | 43 |
| [vasilistotskas/grooveshop-media-stream](projects/vasilistotskas__grooveshop-media-stream.md) | @aws-sdk/client-s3, @nestjs/axios, @nestjs/cli, @nestjs/config and 11 more | 236 | 0 | 0 | 705 | 32 |
| [VastBlast/authenticator-2fa](projects/VastBlast__authenticator-2fa.md) | svelte, tailwindcss, vite, vitest | 70 | 0 | 0 | 19 | 1 |
| [VastBlast/custom-auto-refresh](projects/VastBlast__custom-auto-refresh.md) | svelte, tailwindcss, vite, vitest | 18 | 0 | 0 | 0 | 1 |
| [Vazone/Marklite](projects/Vazone__Marklite.md) | svelte, vite | 272 | 0 | 0 | 16 | 89 |
| [Veilpayapp/Veilpay-Website](projects/Veilpayapp__Veilpay-Website.md) | @testing-library/react, @testing-library/user-event, @vitejs/plugin-react, react and 3 more | 91 | 0 | 0 | 186 | 1 |
| [venables/typed-route-handler](projects/venables__typed-route-handler.md) | next, valibot, zod | 12 | 0 | 0 | 21 | 13 |
| [venetanji/tetrilaunch](projects/venetanji__tetrilaunch.md) | jose, playwright | 179 | 0 | 0 | 68 | 0 |
| [vercel/ai-chatbot](projects/vercel__ai-chatbot.md) | ai, date-fns, drizzle-orm, next and 5 more | 156 | 0 | 0 | 528 | 163 |
| [vercel/next-forge](projects/vercel__next-forge.md) | @clerk/nextjs, @prisma/client, @testing-library/react, date-fns and 7 more | 381 | 0 | 0 | 223 | 302 |
| [VeriTeknik/pluggedin-app](projects/VeriTeknik__pluggedin-app.md) | @testing-library/react, date-fns, drizzle-orm, jose and 6 more | 1,131 | 0 | 0 | 3,447 | 1,557 |
| [vertesia/llumiverse](projects/vertesia__llumiverse.md) | @anthropic-ai/sdk, @aws-sdk/client-s3, openai, vitest and 1 more | 370 | 0 | 0 | 645 | 16 |
| [Vertias3u/PassControl](projects/Vertias3u__PassControl.md) | @supabase/supabase-js, @testing-library/react, jose, next and 2 more | 1,380 | 0 | 0 | 699 | 119 |
| [VicenteM325/Practica_10_BD1](projects/VicenteM325__Practica_10_BD1.md) | @nestjs/cli, @nestjs/core, @nestjs/testing, @nestjs/typeorm and 5 more | 24 | 0 | 0 | 42 | 62 |
| [viclafouch/petit-meme](projects/viclafouch__petit-meme.md) | @prisma/client, @tanstack/react-form, @tanstack/react-query, @tanstack/react-router and 13 more | 1,122 | 0 | 1 | 1,434 | 435 |
| [VictorMinemu/mailmcp](projects/VictorMinemu__mailmcp.md) | jose, nodemailer, zod | 53 | 0 | 0 | 253 | 8 |
| [videoq-jp/videoq](projects/videoq-jp__videoq.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, @trpc/server and 16 more | 2,683 | 0 | 1 | 10,641 | 2,478 |
| [vidya1926/PlaywrightFramework](projects/vidya1926__PlaywrightFramework.md) | axios, playwright | 17 | 0 | 1 | 14 | 0 |
| [vidya1926/PWFramework](projects/vidya1926__PWFramework.md) | axios, playwright | 33 | 0 | 0 | 14 | 0 |
| [Vignesh881/hjgfh](projects/Vignesh881__hjgfh.md) | cors, express, multer, mysql2 and 1 more | 83 | 0 | 0 | 90 | 17 |
| [vik-koch/b2b-catalog-platform](projects/vik-koch__b2b-catalog-platform.md) | @nestjs/core, @nestjs/jwt, @nestjs/testing, @nestjs/throttler and 9 more | 1,816 | 0 | 1 | 3,572 | 2,508 |
| [Villy-P/vscode-webview-extension-svelte](projects/Villy-P__vscode-webview-extension-svelte.md) | svelte | 6 | 0 | 0 | 0 | 1 |
| [ViniciusCestarii/modular-pets](projects/ViniciusCestarii__modular-pets.md) | elysia, jose, pg | 177 | 0 | 0 | 11 | 0 |
| [ViniMTrevisan/Kybernus-CLI](projects/ViniMTrevisan__Kybernus-CLI.md) | @aws-sdk/client-s3, @tanstack/react-query, @testing-library/react, @testing-library/user-event and 9 more | 366 | 0 | 0 | 1,278 | 30 |
| [VisheshBansal/Portfolio-Website](projects/VisheshBansal__Portfolio-Website.md) | astro | 45 | 0 | 0 | 3 | 1 |
| [vishwajit-vm/strutvane-ui](projects/vishwajit-vm__strutvane-ui.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-table, @testing-library/react and 4 more | 155 | 0 | 0 | 1,745 | 41 |
| [VisionBoardOrg/VisionBoard-Frontend](projects/VisionBoardOrg__VisionBoard-Frontend.md) | next, nodemailer, react, react-dom and 3 more | 340 | 0 | 0 | 926 | 351 |
| [Visual-Regression-Tracker/backend](projects/Visual-Regression-Tracker__backend.md) | @aws-sdk/client-s3, @nestjs/cli, @nestjs/config, @nestjs/core and 17 more | 315 | 0 | 0 | 334 | 35 |
| [VitorMRodovalho/panorama](projects/VitorMRodovalho__panorama.md) | @aws-sdk/client-s3, @nestjs/cli, @nestjs/config, @nestjs/core and 20 more | 289 | 0 | 0 | 1,198 | 396 |
| [vldslv-a/nestjs-todo-app](projects/vldslv-a__nestjs-todo-app.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/jwt and 10 more | 77 | 0 | 0 | 181 | 62 |
| [VodTinker/portfolio-daniel](projects/VodTinker__portfolio-daniel.md) | axios, react, react-dom | 95 | 0 | 0 | 134 | 0 |
| [voktty/voktty](projects/voktty__voktty.md) | @vitejs/plugin-react, ai, react, react-dom and 5 more | 3,049 | 0 | 0 | 8,535 | 103 |
| [vouchington/vouchington](projects/vouchington__vouchington.md) | @anthropic-ai/sdk, @aws-sdk/client-s3, @sentry/node, @testing-library/react and 16 more | 20,957 | 0 | 0 | 20,287 | 3,525 |
| [VPKSoft/pwa-template-react-antd-biome-i18next-styled-fa](projects/VPKSoft__pwa-template-react-antd-biome-i18next-styled-fa.md) | @testing-library/react, @testing-library/user-event, @vitejs/plugin-react, i18next and 5 more | 25 | 0 | 0 | 70 | 0 |
| [VPKSoftOrg/tauri_react_vite_ts_script_antd_i18next_tokio_styled_v2](projects/VPKSoftOrg__tauri_react_vite_ts_script_antd_i18next_tokio_styled_v2.md) | @vitejs/plugin-react, i18next, react, react-dom and 2 more | 28 | 0 | 0 | 93 | 0 |
| [vriteio/andesine](projects/vriteio__andesine.md) | @aws-sdk/client-s3, astro, better-auth, bullmq and 13 more | 1,972 | 0 | 0 | 2,439 | 61 |
| [VuTV-dev/base_nuxt4](projects/VuTV-dev__base_nuxt4.md) | nuxt, vue | 41 | 0 | 0 | 4 | 0 |
| [vvisionnn/kelp](projects/vvisionnn__kelp.md) | @tanstack/react-form, @tanstack/react-query, @tanstack/react-router, @tanstack/react-table and 8 more | 399 | 0 | 0 | 1,863 | 754 |
| [Vytral/harly](projects/Vytral__harly.md) | @aws-sdk/client-s3, ai, date-fns, drizzle-orm and 10 more | 2,629 | 0 | 1 | 7,449 | 3,191 |
| [w3bdesign/nuxtjs-woocommerce](projects/w3bdesign__nuxtjs-woocommerce.md) | graphql, nuxt, rxjs, tailwindcss and 4 more | 33 | 0 | 0 | 14 | 0 |
| [w3c/spec-generator](projects/w3c__spec-generator.md) | express | 10 | 0 | 0 | 6 | 1 |
| [w3nest/webpm-externals](projects/w3nest__webpm-externals.md) | rxjs | 314 | 0 | 5 | 0 | 0 |
| [w3tecch/express-typescript-boilerplate](projects/w3tecch__express-typescript-boilerplate.md) | cors | 79 | 0 | 0 | 1 | 0 |
| [Waledbadr/01erp](projects/Waledbadr__01erp.md) |  | 230 | 0 | 0 | 0 | 0 |
| [WalterEst/backend-runestore](projects/WalterEst__backend-runestore.md) | @aws-sdk/client-s3, @nestjs/throttler, cookie-parser, mysql2 and 5 more | 192 | 0 | 0 | 39 | 534 |
| [WangShuo2000/astro-blog](projects/WangShuo2000__astro-blog.md) | astro | 51 | 0 | 0 | 10 | 1 |
| [watt-mind/coach](projects/watt-mind__coach.md) | @prisma/client, ai, date-fns, next-auth and 8 more | 1,924 | 0 | 14 | 1,740 | 47 |
| [WaveringAna/wisp.place-monorepo](projects/WaveringAna__wisp.place-monorepo.md) | @tanstack/react-query, astro, elysia, playwright and 3 more | 677 | 0 | 0 | 264 | 56 |
| [wcmc-its/ReCiter-Publication-Manager](projects/wcmc-its__ReCiter-Publication-Manager.md) | date-fns, jsonwebtoken, mysql2, next and 3 more | 514 | 0 | 0 | 289 | 191 |
| [Weaverse/pilot](projects/Weaverse__pilot.md) | graphql, react, react-dom, react-router and 2 more | 398 | 0 | 0 | 225 | 43 |
| [web-agent-master/google-search](projects/web-agent-master__google-search.md) | playwright | 4 | 0 | 0 | 22 | 1 |
| [Web-SyncPlay/Web-SyncPlay](projects/Web-SyncPlay__Web-SyncPlay.md) | next, playwright, react, react-dom and 3 more | 548 | 0 | 0 | 781 | 117 |
| [WebDevCaptain/node-validation-playground](projects/WebDevCaptain__node-validation-playground.md) | valibot, zod | 13 | 0 | 0 | 29 | 14 |
| [Wecamp13/wecamp-be](projects/Wecamp13__wecamp-be.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/config, @nestjs/core and 14 more | 169 | 0 | 1 | 1,850 | 219 |
| [WFCD/warframe-status](projects/WFCD__warframe-status.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/event-emitter and 6 more | 91 | 0 | 0 | 16 | 0 |
| [WhiteLiquorice/BridgewayV2](projects/WhiteLiquorice__BridgewayV2.md) | @supabase/supabase-js, @tanstack/react-query, @vitejs/plugin-react, cors and 4 more | 347 | 0 | 0 | 80 | 14 |
| [wicksipedia/wicksipedia.com](projects/wicksipedia__wicksipedia.com.md) | astro, react, react-dom, tailwindcss and 2 more | 55 | 0 | 0 | 2 | 1 |
| [WIKA-Group/javascript_parsers](projects/WIKA-Group__javascript_parsers.md) | valibot, vite | 276 | 0 | 0 | 331 | 878 |
| [wikibrain-app/wikibrain](projects/wikibrain-app__wikibrain.md) | @vitejs/plugin-react, better-auth, express, multer and 7 more | 159 | 0 | 0 | 667 | 1,762 |
| [winc1980/akibi-sai-26](projects/winc1980__akibi-sai-26.md) | react, react-dom, tailwindcss, valibot | 48 | 0 | 0 | 20 | 33 |
| [WireCatLabs/cli-base](projects/WireCatLabs__cli-base.md) | valibot, vitest | 256 | 0 | 0 | 216 | 541 |
| [With-the-Ranks/mailer](projects/With-the-Ranks__mailer.md) | @prisma/client, @testing-library/react, date-fns, next and 8 more | 334 | 0 | 0 | 479 | 626 |
| [Woewal/peer-host-multiplayer](projects/Woewal__peer-host-multiplayer.md) |  | 4 | 0 | 0 | 0 | 0 |
| [Wooohan/mail-backend-3](projects/Wooohan__mail-backend-3.md) | jsonwebtoken, pg | 4 | 0 | 0 | 8 | 3 |
| [WORD-MATE/wordmate-backend](projects/WORD-MATE__wordmate-backend.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/config, @nestjs/core and 14 more | 454 | 0 | 0 | 2,748 | 165 |
| [wpnuxt/wpnuxt](projects/wpnuxt__wpnuxt.md) | nuxt, tailwindcss, vitest, vue | 120 | 0 | 0 | 51 | 0 |
| [x51xxx/bun-nestjs-adapter](projects/x51xxx__bun-nestjs-adapter.md) | @nestjs/core, @nestjs/graphql, @nestjs/platform-fastify, @nestjs/testing and 4 more | 133 | 0 | 1 | 122 | 125 |
| [xantiagoma/xyte](projects/xantiagoma__xyte.md) | express, ioredis, playwright | 85 | 0 | 0 | 9 | 1 |
| [Xdabier/themerchantengine](projects/Xdabier__themerchantengine.md) | @aws-sdk/client-s3, @nestjs/bullmq, @nestjs/cli, @nestjs/config and 14 more | 2,510 | 0 | 9 | 4,547 | 462 |
| [Xenossolitarius/mariner](projects/Xenossolitarius__mariner.md) | @tanstack/react-router, @vitejs/plugin-react, express, next and 9 more | 977 | 0 | 0 | 1,219 | 46 |
| [XeroAPI/xero-node-sso-app](projects/XeroAPI__xero-node-sso-app.md) |  | 3 | 0 | 0 | 0 | 0 |
| [XKMai/ScribeMaster-Backend](projects/XKMai__ScribeMaster-Backend.md) | express, fastify, pg, socket.io | 23 | 0 | 0 | 5 | 7 |
| [xmreur/neoorm](projects/xmreur__neoorm.md) | @tanstack/react-table, @vitejs/plugin-react, mysql2, pg and 5 more | 369 | 0 | 0 | 129 | 144 |
| [xRookieFight/jsonforge](projects/xRookieFight__jsonforge.md) | @vitejs/plugin-react, react, react-dom, vite and 1 more | 104 | 0 | 0 | 89 | 0 |
| [xtrinch/nestjs-dj-admin](projects/xtrinch__nestjs-dj-admin.md) | @mikro-orm/core, @mikro-orm/nestjs, @mikro-orm/postgresql, @prisma/client and 8 more | 230 | 0 | 0 | 192 | 47 |
| [xynolog/images](projects/xynolog__images.md) |  | 141 | 0 | 0 | 0 | 0 |
| [Y-RyuZU/MinecraftModsLocalizer](projects/Y-RyuZU__MinecraftModsLocalizer.md) | @testing-library/react, @testing-library/user-event, next, openai and 5 more | 178 | 0 | 0 | 405 | 6 |
| [YaGRRusso/profile-info](projects/YaGRRusso__profile-info.md) | @nestjs/throttler, @tanstack/react-form, @tanstack/react-query, @tanstack/react-router and 12 more | 611 | 0 | 0 | 660 | 107 |
| [yaklang/ytray](projects/yaklang__ytray.md) | jose, next, react, react-dom and 3 more | 313 | 0 | 0 | 795 | 874 |
| [yamadashy/repomix](projects/yamadashy__repomix.md) | hono, valibot, vite, vitest and 1 more | 470 | 0 | 0 | 396 | 192 |
| [Yang-Yiming/yang-yiming.github.io](projects/Yang-Yiming__yang-yiming.github.io.md) | astro | 16 | 0 | 0 | 7 | 1 |
| [yang991178/fluent-reader](projects/yang991178__fluent-reader.md) | drizzle-orm, react, react-dom | 101 | 0 | 0 | 186 | 4 |
| [YaroslavBerkuta/woorkroom-server](projects/YaroslavBerkuta__woorkroom-server.md) | axios, cookie-parser, pg, rxjs and 1 more | 247 | 0 | 0 | 135 | 0 |
| [YatoVoid/FullHearts](projects/YatoVoid__FullHearts.md) | next, react, react-dom, stripe | 200 | 0 | 0 | 370 | 44 |
| [yc-software/qm](projects/yc-software__qm.md) | @aws-sdk/client-s3, date-fns, fastify, jose and 7 more | 2,885 | 0 | 0 | 922 | 1,282 |
| [Yeltsin-MC/MayoristaPro-B2B-ArquitSoft](projects/Yeltsin-MC__MayoristaPro-B2B-ArquitSoft.md) | axios, pg, redis, rxjs | 124 | 0 | 0 | 76 | 126 |
| [Yevhenbk/pharmchat](projects/Yevhenbk__pharmchat.md) | @testing-library/react, next, next-auth, playwright and 4 more | 355 | 0 | 0 | 994 | 55 |
| [yhay81/parapdf](projects/yhay81__parapdf.md) | @vitejs/plugin-react, astro, next, playwright and 3 more | 259 | 0 | 0 | 286 | 11 |
| [yikenman/nestjs-kitchen](projects/yikenman__nestjs-kitchen.md) | cookie-parser, fastify, jsonwebtoken, pg and 2 more | 272 | 0 | 1 | 1,111 | 64 |
| [YinFengWindy/Shiori-Agent](projects/YinFengWindy__Shiori-Agent.md) | @aws-sdk/client-s3, astro, playwright, react and 1 more | 1,916 | 0 | 0 | 912 | 104 |
| [yiqu/react-starwars](projects/yiqu__react-starwars.md) | rxjs | 171 | 0 | 0 | 17 | 0 |
| [yjl9903/AnimeGarden](projects/yjl9903__AnimeGarden.md) | @aws-sdk/client-s3, @tanstack/react-query, @tanstack/react-router, @vitejs/plugin-react and 8 more | 478 | 0 | 0 | 318 | 172 |
| [yordan-kanchelov/nestjs-axios-undici](projects/yordan-kanchelov__nestjs-axios-undici.md) | @nestjs/axios, @nestjs/core, @nestjs/testing, axios and 2 more | 149 | 0 | 8 | 581 | 33 |
| [youssef509/Platinum-Drive](projects/youssef509__Platinum-Drive.md) | @clerk/nextjs, next, react, react-dom and 2 more | 199 | 0 | 0 | 432 | 164 |
| [ysbjlzlx/toolbox](projects/ysbjlzlx__toolbox.md) | @tanstack/react-table, @vitejs/plugin-react, date-fns, i18next and 11 more | 175 | 0 | 0 | 235 | 11 |
| [YU000jp/logseq-plugin-show-weekday-and-week-number](projects/YU000jp__logseq-plugin-show-weekday-and-week-number.md) | date-fns, react, react-dom | 51 | 0 | 0 | 49 | 58 |
| [YunTaoLin/Rock-Paper-Scissors-Online](projects/YunTaoLin__Rock-Paper-Scissors-Online.md) |  | 11 | 0 | 0 | 0 | 0 |
| [yupiicct-cmyk/yupied-aula](projects/yupiicct-cmyk__yupied-aula.md) | @supabase/supabase-js, @tanstack/react-query, @testing-library/react, i18next and 9 more | 115 | 0 | 0 | 285 | 48 |
| [Yusseiin/WeightTracker](projects/Yusseiin__WeightTracker.md) | date-fns, next, react, react-dom and 3 more | 178 | 0 | 0 | 396 | 163 |
| [yutna/rafelo](projects/yutna__rafelo.md) | @tanstack/react-table, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 8 more | 594 | 1 | 1 | 814 | 6 |
| [Yuvalheiman1/voice-agent-builder](projects/Yuvalheiman1__voice-agent-builder.md) | @supabase/supabase-js, ai, next, react and 4 more | 78 | 0 | 0 | 113 | 46 |
| [yxx4c/prisma-extension-redis](projects/yxx4c__prisma-extension-redis.md) | @prisma/client, ioredis | 67 | 0 | 0 | 72 | 0 |
| [z1m1n/glyphnav](projects/z1m1n__glyphnav.md) | @sveltejs/kit, @tanstack/react-router, @testing-library/react, @vitejs/plugin-react and 11 more | 128 | 0 | 0 | 411 | 26 |
| [Zaid-maker/npc-adventure-bot](projects/Zaid-maker__npc-adventure-bot.md) | sequelize | 53 | 0 | 0 | 6 | 0 |
| [Zakkaus/doona](projects/Zakkaus__doona.md) | openapi-fetch, react, react-dom, vite and 1 more | 1,258 | 0 | 0 | 1,924 | 70 |
| [zanelladev/alvesting](projects/zanelladev__alvesting.md) | @nestjs/cli, @nestjs/core, @nestjs/swagger, @nestjs/testing and 13 more | 693 | 0 | 0 | 1,795 | 537 |
| [zazazaxky-m/ReLoop](projects/zazazaxky-m__ReLoop.md) | next, react, react-dom, tailwindcss and 1 more | 620 | 0 | 0 | 1,328 | 357 |
| [Zhe-nU/zhe-nu-tools-frontend](projects/Zhe-nU__zhe-nu-tools-frontend.md) | @tanstack/react-form, @tanstack/react-query, axios, better-auth and 5 more | 282 | 0 | 0 | 421 | 135 |
| [ZhminkoRoman/Hobby-Hub](projects/ZhminkoRoman__Hobby-Hub.md) | jsonwebtoken, next, react, react-dom | 45 | 0 | 1 | 90 | 11 |
| [zhoujingfighting/blog](projects/zhoujingfighting__blog.md) |  | 15 | 0 | 0 | 0 | 0 |
| [zhuzhe1983/playwright-mcp](projects/zhuzhe1983__playwright-mcp.md) | playwright | 10 | 0 | 0 | 5 | 0 |
| [zintesar/nestjs_core](projects/zintesar__nestjs_core.md) |  | 59 | 0 | 0 | 0 | 0 |
| [Ziyadin23/Hookrelay](projects/Ziyadin23__Hookrelay.md) | @nestjs/bullmq, @nestjs/cli, @nestjs/config, @nestjs/core and 11 more | 205 | 0 | 0 | 328 | 91 |
| [zk1tty/rebrowse-app](projects/zk1tty__rebrowse-app.md) | @supabase/supabase-js, @tanstack/react-query, openapi-react-query, react and 3 more | 156 | 0 | 0 | 33 | 5 |
| [zonelessdev/zoneless](projects/zonelessdev__zoneless.md) | axios, cors, jsonwebtoken, mongoose and 3 more | 946 | 0 | 0 | 123 | 243 |
| [zxeenu/paperless](projects/zxeenu__paperless.md) | @tanstack/react-query, @testing-library/react, @testing-library/user-event, @vitejs/plugin-react and 6 more | 158 | 0 | 0 | 491 | 6 |
| [zyhnbyyds/nest-admin-ts](projects/zyhnbyyds__nest-admin-ts.md) | @nestjs/cli, @nestjs/config, @nestjs/core, @nestjs/platform-fastify and 11 more | 219 | 0 | 0 | 998 | 27 |

## How the review works

So far, an AI assistant did all reviews. No person has checked them. For 3,460 of the 3,918 warnings, a script tested the stated condition on the line, for example the installed version and the imported names. The reviewer read the code of the other 458.

Each finding on a project page has one of these review states:

- **Confirmed by running the code:** we ran the project and saw the problem.
- **Confirmed by reading the code:** a reviewer read the code and the installed version of the library.
- **Confirmed by a script:** a script tested the condition that the rule states.
- **Wrong finding:** a reviewer found that the code is fine. The finding stays in the report.
- **Unclear:** a reviewer could not say for certain.

Maintainers can [report a mistake or ask us to remove a page](https://github.com/girayk/code-assist-packs/issues).

## About this format

[FORMAT.md](FORMAT.md) defines the format.

The report format follows these sources:

- [SARIF 2.1.0](https://docs.oasis-open.org/sarif/sarif/v2.1.0/sarif-v2.1.0.html), the OASIS standard for static analysis results, for the four outcomes. Its names are `fail`, `pass`, `open` and `notApplicable`.
- [Crater](https://forge.rust-lang.org/release/crater.html), which tests Rust releases on public packages, for separating confirmed results from unreviewed ones.
- [ruff-ecosystem](https://github.com/astral-sh/ruff/tree/main/python/ruff-ecosystem), which tests the Ruff linter on real projects, for results per project with long lists folded.
- [SIGPLAN Empirical Evaluation Guidelines](https://www.sigplan.org/Resources/EmpiricalEvaluation) for stating the limits next to the claims.
- [ACM Artifact Review and Badging](https://www.acm.org/publications/policies/artifact-review-and-badging-current) for fixed versions, raw data and commands next to the results.

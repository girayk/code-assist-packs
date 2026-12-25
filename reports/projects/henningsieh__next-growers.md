# henningsieh/next-growers

The scan found one error, and running the project's own command confirmed it: the database seed script stops at startup. The website itself does not use that script.

| | |
|---|---|
| Project | [henningsieh/next-growers](https://github.com/henningsieh/next-growers), GrowAGram, a community site for home growers |
| Commit | [`80f39ac`](https://github.com/henningsieh/next-growers/tree/80f39ac0d3ce16ce51695254bed40e52e4effbde) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 (UTC) |
| Source files | 125 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 969 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 175 | The code follows the rule |
| Open | 168 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 625 | The rule does not concern this place or the installed version |
| **Total** | **969** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed with its rule, file, line and outcome in [henningsieh__next-growers.csv](henningsieh__next-growers.csv).

## Findings

### 1. The seed script creates a Prisma client without a database adapter

| | |
|---|---|
| Rule | `PRISMA-011` ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266)) |
| Severity | Error |
| Location | [prisma/seed.ts:3](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/prisma/seed.ts#L3) |
| Review | Confirmed by running the code |

```ts
const prisma = new PrismaClient();
```

**Problem.** The project installs Prisma 7.10.1. In that release, `new PrismaClient()` needs either a driver adapter (`adapter`) or `accelerateUrl`. This call passes neither.

**Impact.** `npx prisma db seed` stops before it writes any data. The website is not affected: it creates its client in [`src/server/db.ts`](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/db.ts#L13), which passes an adapter.

**Fix.** Pass an adapter, as `src/server/db.ts` already does:

```ts
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });
```

**Evidence.** We installed the project and ran its own seed command. `DATABASE_URL` pointed to an address with no database, so no data could be touched.

```text
$ npx prisma db seed
Running seed command `ts-node --compiler-options {"module":"CommonJS"} prisma/seed.ts` ...
PrismaClientInitializationError: PrismaClient was instantiated without any options.
A driver adapter is required to connect to your database.
```

With the fix, the error is gone. The script then gets as far as the database connection and stops there, as expected with that address (`Can't reach database server at 127.0.0.1:1`).

## Open checks

The following table shows why checks stayed open. We tested each cause on a copy of the project by removing it and running the scan again.

| Cause | Checks |
|---|---:|
| The Next.js configuration cannot be read | 73 |
| The call sits behind a condition about the same value | 58 |
| The value is only known when the program runs | 36 |
| The page is wrapped by other functions | 1 |
| **Total** | **168** |

### The Next.js configuration cannot be read

[`next.config.ts`](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/next.config.ts) ends with this line:

```ts
export default isDev ? config : withSentryConfig(config, sentryOptions);
```

`withSentryConfig` builds the final configuration, so its values are not visible in the source. They also decide which files count as pages, which is why the page rules stay open too. Some of those rules check each dynamic part of a path, so a file can appear more than once in the list.

**Test:** with a plain configuration in its place, 44 of these 73 checks passed and 29 did not apply. None failed.

<details>
<summary>All 73 checks</summary>

| # | Rule | Location |
|---:|---|---|
| 1 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/next.config.ts#L1) |
| 2 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/next.config.ts#L1) |
| 3 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/next.config.ts#L1) |
| 4 | `NEXT-DYN-001` | [src/pages/account/grows/edit/\[reportId\]/\[activeTab\].tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/account/grows/edit/%5BreportId%5D/%5BactiveTab%5D.tsx#L1) |
| 5 | `NEXT-DYN-001` | [src/pages/account/grows/edit/\[reportId\]/\[activeTab\].tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/account/grows/edit/%5BreportId%5D/%5BactiveTab%5D.tsx#L1) |
| 6 | `NEXT-DYN-001` | [src/pages/account/grows/edit/\[reportId\]/update/\[postId\].tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/account/grows/edit/%5BreportId%5D/update/%5BpostId%5D.tsx#L1) |
| 7 | `NEXT-DYN-001` | [src/pages/account/grows/edit/\[reportId\]/update/\[postId\].tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/account/grows/edit/%5BreportId%5D/update/%5BpostId%5D.tsx#L1) |
| 8 | `NEXT-DYN-001` | [src/pages/grow/\[reportId\]/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/grow/%5BreportId%5D/index.tsx#L1) |
| 9 | `NEXT-DYN-001` | [src/pages/grow/\[reportId\]/update/\[postId\]/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/grow/%5BreportId%5D/update/%5BpostId%5D/index.tsx#L1) |
| 10 | `NEXT-DYN-001` | [src/pages/grow/\[reportId\]/update/\[postId\]/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/grow/%5BreportId%5D/update/%5BpostId%5D/index.tsx#L1) |
| 11 | `NEXT-DYN-001` | [src/pages/profile/\[userId\]/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/profile/%5BuserId%5D/index.tsx#L1) |
| 12 | `NEXT-DYN-002` | [src/pages/account/grows/edit/\[reportId\]/\[activeTab\].tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/account/grows/edit/%5BreportId%5D/%5BactiveTab%5D.tsx#L1) |
| 13 | `NEXT-DYN-002` | [src/pages/account/grows/edit/\[reportId\]/\[activeTab\].tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/account/grows/edit/%5BreportId%5D/%5BactiveTab%5D.tsx#L1) |
| 14 | `NEXT-DYN-002` | [src/pages/account/grows/edit/\[reportId\]/update/\[postId\].tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/account/grows/edit/%5BreportId%5D/update/%5BpostId%5D.tsx#L1) |
| 15 | `NEXT-DYN-002` | [src/pages/account/grows/edit/\[reportId\]/update/\[postId\].tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/account/grows/edit/%5BreportId%5D/update/%5BpostId%5D.tsx#L1) |
| 16 | `NEXT-DYN-002` | [src/pages/grow/\[reportId\]/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/grow/%5BreportId%5D/index.tsx#L1) |
| 17 | `NEXT-DYN-002` | [src/pages/grow/\[reportId\]/update/\[postId\]/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/grow/%5BreportId%5D/update/%5BpostId%5D/index.tsx#L1) |
| 18 | `NEXT-DYN-002` | [src/pages/grow/\[reportId\]/update/\[postId\]/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/grow/%5BreportId%5D/update/%5BpostId%5D/index.tsx#L1) |
| 19 | `NEXT-DYN-002` | [src/pages/profile/\[userId\]/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/profile/%5BuserId%5D/index.tsx#L1) |
| 20 | `NEXT-DYN-003` | [src/pages/account/grows/edit/\[reportId\]/\[activeTab\].tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/account/grows/edit/%5BreportId%5D/%5BactiveTab%5D.tsx#L1) |
| 21 | `NEXT-DYN-003` | [src/pages/account/grows/edit/\[reportId\]/\[activeTab\].tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/account/grows/edit/%5BreportId%5D/%5BactiveTab%5D.tsx#L1) |
| 22 | `NEXT-DYN-003` | [src/pages/account/grows/edit/\[reportId\]/update/\[postId\].tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/account/grows/edit/%5BreportId%5D/update/%5BpostId%5D.tsx#L1) |
| 23 | `NEXT-DYN-003` | [src/pages/grow/\[reportId\]/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/grow/%5BreportId%5D/index.tsx#L1) |
| 24 | `NEXT-DYN-003` | [src/pages/grow/\[reportId\]/update/\[postId\]/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/grow/%5BreportId%5D/update/%5BpostId%5D/index.tsx#L1) |
| 25 | `NEXT-DYN-003` | [src/pages/profile/\[userId\]/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/profile/%5BuserId%5D/index.tsx#L1) |
| 26 | `NEXT-EXPORT-001` | [next.config.ts:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/next.config.ts#L1) |
| 27 | `NEXT-EXPORT-API` | [src/pages/api/auth/\[...nextauth\].ts:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/api/auth/%5B...nextauth%5D.ts#L1) |
| 28 | `NEXT-EXPORT-API` | [src/pages/api/cloudinary-signature.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/api/cloudinary-signature.tsx#L1) |
| 29 | `NEXT-EXPORT-API` | [src/pages/api/multiple-upload.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/api/multiple-upload.tsx#L1) |
| 30 | `NEXT-EXPORT-API` | [src/pages/api/resolveAmazonUrl.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/api/resolveAmazonUrl.tsx#L1) |
| 31 | `NEXT-EXPORT-API` | [src/pages/api/send-email.ts:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/api/send-email.ts#L1) |
| 32 | `NEXT-EXPORT-API` | [src/pages/api/trpc/\[trpc\].ts:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/api/trpc/%5Btrpc%5D.ts#L1) |
| 33 | `NEXT-EXPORT-API` | [src/pages/api/upload.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/api/upload.tsx#L1) |
| 34 | `NEXT-EXPORT-SSR` | [src/pages/account/grows/create/index.tsx:26](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/account/grows/create/index.tsx#L26) |
| 35 | `NEXT-EXPORT-SSR` | [src/pages/account/grows/edit/\[reportId\]/\[activeTab\].tsx:54](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/account/grows/edit/%5BreportId%5D/%5BactiveTab%5D.tsx#L54) |
| 36 | `NEXT-EXPORT-SSR` | [src/pages/account/grows/edit/\[reportId\]/update/\[postId\].tsx:43](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/account/grows/edit/%5BreportId%5D/update/%5BpostId%5D.tsx#L43) |
| 37 | `NEXT-EXPORT-SSR` | [src/pages/account/grows/index.tsx:59](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/account/grows/index.tsx#L59) |
| 38 | `NEXT-EXPORT-SSR` | [src/pages/grow/\[reportId\]/index.tsx:37](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/grow/%5BreportId%5D/index.tsx#L37) |
| 39 | `NEXT-EXPORT-SSR` | [src/pages/grow/\[reportId\]/update/\[postId\]/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/grow/%5BreportId%5D/update/%5BpostId%5D/index.tsx#L1) |
| 40 | `NEXT-EXPORT-SSR` | [src/pages/grows/index.tsx:53](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/grows/index.tsx#L53) |
| 41 | `NEXT-EXPORT-SSR` | [src/pages/how-to-manual-anleitung-wie-geht-das.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/how-to-manual-anleitung-wie-geht-das.tsx#L1) |
| 42 | `NEXT-EXPORT-SSR` | [src/pages/imprint/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/imprint/index.tsx#L1) |
| 43 | `NEXT-EXPORT-SSR` | [src/pages/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/index.tsx#L1) |
| 44 | `NEXT-EXPORT-SSR` | [src/pages/info/tech-stack/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/info/tech-stack/index.tsx#L1) |
| 45 | `NEXT-EXPORT-SSR` | [src/pages/privacy/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/privacy/index.tsx#L1) |
| 46 | `NEXT-EXPORT-SSR` | [src/pages/profile/\[userId\]/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/profile/%5BuserId%5D/index.tsx#L1) |
| 47 | `NEXT-EXPORT-SSR` | [src/pages/profile/edit/index.tsx:78](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/profile/edit/index.tsx#L78) |
| 48 | `NEXT-EXPORT-SSR` | [src/pages/tos/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/tos/index.tsx#L1) |
| 49 | `NEXT-INSTRUMENT-001` | [src/instrumentation.ts:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/instrumentation.ts#L1) |
| 50 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/next.config.ts#L1) |
| 51 | `NEXT-PAGES-001` | [src/pages/account/grows/create/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/account/grows/create/index.tsx#L1) |
| 52 | `NEXT-PAGES-001` | [src/pages/account/grows/edit/\[reportId\]/\[activeTab\].tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/account/grows/edit/%5BreportId%5D/%5BactiveTab%5D.tsx#L1) |
| 53 | `NEXT-PAGES-001` | [src/pages/account/grows/edit/\[reportId\]/update/\[postId\].tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/account/grows/edit/%5BreportId%5D/update/%5BpostId%5D.tsx#L1) |
| 54 | `NEXT-PAGES-001` | [src/pages/account/grows/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/account/grows/index.tsx#L1) |
| 55 | `NEXT-PAGES-001` | [src/pages/grow/\[reportId\]/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/grow/%5BreportId%5D/index.tsx#L1) |
| 56 | `NEXT-PAGES-001` | [src/pages/grow/\[reportId\]/update/\[postId\]/index.tsx:253](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/grow/%5BreportId%5D/update/%5BpostId%5D/index.tsx#L253) |
| 57 | `NEXT-PAGES-001` | [src/pages/grows/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/grows/index.tsx#L1) |
| 58 | `NEXT-PAGES-001` | [src/pages/how-to-manual-anleitung-wie-geht-das.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/how-to-manual-anleitung-wie-geht-das.tsx#L1) |
| 59 | `NEXT-PAGES-001` | [src/pages/imprint/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/imprint/index.tsx#L1) |
| 60 | `NEXT-PAGES-001` | [src/pages/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/index.tsx#L1) |
| 61 | `NEXT-PAGES-001` | [src/pages/info/tech-stack/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/info/tech-stack/index.tsx#L1) |
| 62 | `NEXT-PAGES-001` | [src/pages/privacy/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/privacy/index.tsx#L1) |
| 63 | `NEXT-PAGES-001` | [src/pages/profile/\[userId\]/index.tsx:406](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/profile/%5BuserId%5D/index.tsx#L406) |
| 64 | `NEXT-PAGES-001` | [src/pages/profile/edit/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/profile/edit/index.tsx#L1) |
| 65 | `NEXT-PAGES-001` | [src/pages/tos/index.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/tos/index.tsx#L1) |
| 66 | `NEXT-PROXY-001` | [src/proxy.ts:3](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/proxy.ts#L3) |
| 67 | `NEXT-PROXY-002` | [src/proxy.ts:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/proxy.ts#L1) |
| 68 | `NEXT-RSC-001` | [sentry.edge.config.ts:5](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/sentry.edge.config.ts#L5) |
| 69 | `NEXT-RSC-001` | [sentry.server.config.ts:4](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/sentry.server.config.ts#L4) |
| 70 | `NEXT-RSC-001` | [src/instrumentation.ts:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/instrumentation.ts#L1) |
| 71 | `NEXT-RSC-001` | [src/proxy.ts:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/proxy.ts#L1) |
| 72 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/next.config.ts#L1) |
| 73 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/next.config.ts#L1) |

</details>

### The call sits behind a condition about the same value

For example: `if (error instanceof TRPCError) throw new TRPCError(...)`. The condition concerns the same value as the call, so Code Assist cannot rule out that it protects the call.

**Test:** with an unrelated condition in its place, all 58 checks passed. The code is fine here, and Code Assist is more cautious than it needs to be.

<details>
<summary>All 58 checks</summary>

| # | Rule | Location | Reason |
|---:|---|---|---|
| 1 | `PRISMA-011` | [src/server/db.ts:13](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/db.ts#L13) | Condition: `globalForPrisma.prisma` |
| 2 | `PRISMA-012` | [src/server/db.ts:13](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/db.ts#L13) | Condition: `globalForPrisma.prisma` |
| 3 | `PRISMA-015` | [src/server/db.ts:13](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/db.ts#L13) | Condition: `globalForPrisma.prisma` |
| 4 | `PRISMA-016` | [src/server/db.ts:13](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/db.ts#L13) | Condition: `globalForPrisma.prisma` |
| 5 | `PRISMA-017` | [src/server/db.ts:13](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/db.ts#L13) | Condition: `globalForPrisma.prisma` |
| 6 | `PRISMA-018` | [src/server/db.ts:13](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/db.ts#L13) | Condition: `globalForPrisma.prisma` |
| 7 | `PRISMA-019` | [src/server/db.ts:13](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/db.ts#L13) | Condition: `globalForPrisma.prisma` |
| 8 | `TRPC-010` | [src/pages/api/multiple-upload.tsx:27](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/api/multiple-upload.tsx#L27) | Condition: `!session` |
| 9 | `TRPC-010` | [src/server/api/routers/image.ts:72](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/image.ts#L72) | Condition: `error.code === "P2002"` and `error instanceof PrismaClientKnownRequestError` |
| 10 | `TRPC-010` | [src/server/api/routers/image.ts:79](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/image.ts#L79) | Condition: `error instanceof TRPCError` and `error instanceof PrismaClientKnownRequestError` |
| 11 | `TRPC-010` | [src/server/api/routers/posts.ts:278](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/posts.ts#L278) | Condition: `error.code === "P2002"` and `error instanceof Prisma.PrismaClientKnownRequestError` |
| 12 | `TRPC-010` | [src/server/api/routers/posts.ts:285](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/posts.ts#L285) | Condition: `error instanceof TRPCError` and `error instanceof Prisma.PrismaClientKnownRequestError` |
| 13 | `TRPC-010` | [src/server/api/routers/report.ts:700](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/report.ts#L700) | Condition: `!reportFromDb` |
| 14 | `TRPC-010` | [src/server/api/routers/strains.ts:221](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/strains.ts#L221) | Condition: `error.code === "P2002"` and `error instanceof Prisma.PrismaClientKnownRequestError` |
| 15 | `TRPC-010` | [src/server/api/routers/strains.ts:228](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/strains.ts#L228) | Condition: `error instanceof TRPCError` and `error instanceof Prisma.PrismaClientKnownRequestError` |
| 16 | `TRPC-010` | [src/server/api/routers/strains.ts:342](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/strains.ts#L342) | Condition: `error instanceof Prisma.PrismaClientKnownRequestError` |
| 17 | `TRPC-010` | [src/server/api/routers/user.ts:59](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L59) | Condition: `error.code === "P2002"` and `error instanceof Prisma.PrismaClientKnownRequestError` |
| 18 | `TRPC-010` | [src/server/api/routers/user.ts:66](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L66) | Condition: `error instanceof TRPCError` and `error instanceof Prisma.PrismaClientKnownRequestError` |
| 19 | `TRPC-010` | [src/server/api/routers/user.ts:608](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L608) | Condition: `error instanceof Error` and `error instanceof TRPCError` |
| 20 | `TRPC-010` | [src/server/api/routers/user.ts:614](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L614) | Condition: `error instanceof Error` and `error instanceof TRPCError` |
| 21 | `TRPC-011` | [src/pages/api/multiple-upload.tsx:27](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/api/multiple-upload.tsx#L27) | Condition: `!session` |
| 22 | `TRPC-011` | [src/server/api/routers/image.ts:72](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/image.ts#L72) | Condition: `error.code === "P2002"` and `error instanceof PrismaClientKnownRequestError` |
| 23 | `TRPC-011` | [src/server/api/routers/image.ts:79](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/image.ts#L79) | Condition: `error instanceof TRPCError` and `error instanceof PrismaClientKnownRequestError` |
| 24 | `TRPC-011` | [src/server/api/routers/posts.ts:278](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/posts.ts#L278) | Condition: `error.code === "P2002"` and `error instanceof Prisma.PrismaClientKnownRequestError` |
| 25 | `TRPC-011` | [src/server/api/routers/posts.ts:285](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/posts.ts#L285) | Condition: `error instanceof TRPCError` and `error instanceof Prisma.PrismaClientKnownRequestError` |
| 26 | `TRPC-011` | [src/server/api/routers/report.ts:700](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/report.ts#L700) | Condition: `!reportFromDb` |
| 27 | `TRPC-011` | [src/server/api/routers/strains.ts:221](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/strains.ts#L221) | Condition: `error.code === "P2002"` and `error instanceof Prisma.PrismaClientKnownRequestError` |
| 28 | `TRPC-011` | [src/server/api/routers/strains.ts:228](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/strains.ts#L228) | Condition: `error instanceof TRPCError` and `error instanceof Prisma.PrismaClientKnownRequestError` |
| 29 | `TRPC-011` | [src/server/api/routers/strains.ts:342](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/strains.ts#L342) | Condition: `error instanceof Prisma.PrismaClientKnownRequestError` |
| 30 | `TRPC-011` | [src/server/api/routers/user.ts:59](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L59) | Condition: `error.code === "P2002"` and `error instanceof Prisma.PrismaClientKnownRequestError` |
| 31 | `TRPC-011` | [src/server/api/routers/user.ts:66](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L66) | Condition: `error instanceof TRPCError` and `error instanceof Prisma.PrismaClientKnownRequestError` |
| 32 | `TRPC-011` | [src/server/api/routers/user.ts:608](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L608) | Condition: `error instanceof Error` and `error instanceof TRPCError` |
| 33 | `TRPC-011` | [src/server/api/routers/user.ts:614](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L614) | Condition: `error instanceof Error` and `error instanceof TRPCError` |
| 34 | `TRPC-012` | [src/pages/api/multiple-upload.tsx:27](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/api/multiple-upload.tsx#L27) | Condition: `!session` |
| 35 | `TRPC-012` | [src/pages/tos/index.tsx:56](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/tos/index.tsx#L56) | Condition: `error instanceof TRPCError` |
| 36 | `TRPC-012` | [src/server/api/routers/image.ts:72](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/image.ts#L72) | Condition: `error.code === "P2002"` and `error instanceof PrismaClientKnownRequestError` |
| 37 | `TRPC-012` | [src/server/api/routers/image.ts:79](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/image.ts#L79) | Condition: `error instanceof TRPCError` and `error instanceof PrismaClientKnownRequestError` |
| 38 | `TRPC-012` | [src/server/api/routers/posts.ts:278](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/posts.ts#L278) | Condition: `error.code === "P2002"` and `error instanceof Prisma.PrismaClientKnownRequestError` |
| 39 | `TRPC-012` | [src/server/api/routers/posts.ts:285](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/posts.ts#L285) | Condition: `error instanceof TRPCError` and `error instanceof Prisma.PrismaClientKnownRequestError` |
| 40 | `TRPC-012` | [src/server/api/routers/report.ts:700](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/report.ts#L700) | Condition: `!reportFromDb` |
| 41 | `TRPC-012` | [src/server/api/routers/strains.ts:81](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/strains.ts#L81) | Condition: `error instanceof TRPCError` |
| 42 | `TRPC-012` | [src/server/api/routers/strains.ts:221](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/strains.ts#L221) | Condition: `error.code === "P2002"` and `error instanceof Prisma.PrismaClientKnownRequestError` |
| 43 | `TRPC-012` | [src/server/api/routers/strains.ts:228](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/strains.ts#L228) | Condition: `error instanceof TRPCError` and `error instanceof Prisma.PrismaClientKnownRequestError` |
| 44 | `TRPC-012` | [src/server/api/routers/strains.ts:288](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/strains.ts#L288) | Condition: `error instanceof TRPCError` |
| 45 | `TRPC-012` | [src/server/api/routers/strains.ts:342](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/strains.ts#L342) | Condition: `error instanceof Prisma.PrismaClientKnownRequestError` |
| 46 | `TRPC-012` | [src/server/api/routers/strains.ts:349](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/strains.ts#L349) | Condition: `error instanceof TRPCError` and `error instanceof Prisma.PrismaClientKnownRequestError` |
| 47 | `TRPC-012` | [src/server/api/routers/tos.ts:30](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/tos.ts#L30) | Condition: `error instanceof TRPCError` |
| 48 | `TRPC-012` | [src/server/api/routers/user.ts:59](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L59) | Condition: `error.code === "P2002"` and `error instanceof Prisma.PrismaClientKnownRequestError` |
| 49 | `TRPC-012` | [src/server/api/routers/user.ts:66](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L66) | Condition: `error instanceof TRPCError` and `error instanceof Prisma.PrismaClientKnownRequestError` |
| 50 | `TRPC-012` | [src/server/api/routers/user.ts:197](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L197) | Condition: `error instanceof TRPCError` |
| 51 | `TRPC-012` | [src/server/api/routers/user.ts:226](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L226) | Condition: `error instanceof TRPCError` |
| 52 | `TRPC-012` | [src/server/api/routers/user.ts:257](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L257) | Condition: `error instanceof TRPCError` |
| 53 | `TRPC-012` | [src/server/api/routers/user.ts:352](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L352) | Condition: `error instanceof TRPCError` |
| 54 | `TRPC-012` | [src/server/api/routers/user.ts:418](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L418) | Condition: `error instanceof TRPCError` |
| 55 | `TRPC-012` | [src/server/api/routers/user.ts:464](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L464) | Condition: `error instanceof TRPCError` |
| 56 | `TRPC-012` | [src/server/api/routers/user.ts:510](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L510) | Condition: `error instanceof TRPCError` |
| 57 | `TRPC-012` | [src/server/api/routers/user.ts:608](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L608) | Condition: `error instanceof Error` and `error instanceof TRPCError` |
| 58 | `TRPC-012` | [src/server/api/routers/user.ts:614](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L614) | Condition: `error instanceof Error` and `error instanceof TRPCError` |

</details>

### The value is only known when the program runs

Examples are a link target from a variable and an error code taken from a caught error.

**Test:** for 12 of these 36 checks we wrote the value directly into the code, and all 12 passed. The other 24 take their code from a caught error (`error.code`). We did not test those further.

<details>
<summary>All 36 checks</summary>

| # | Rule | Location | Reason |
|---:|---|---|---|
| 1 | `NEXT-IMAGE-001` | [src/components/Atom/DragAndSortGrid.tsx:115](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/components/Atom/DragAndSortGrid.tsx#L115) | The image address comes from a variable |
| 2 | `NEXT-IMAGE-001` | [src/components/Atom/UserAvatar.tsx:80](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/components/Atom/UserAvatar.tsx#L80) | The image address comes from a variable |
| 3 | `NEXT-IMAGE-001` | [src/components/ImagesSlider/index.tsx:121](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/components/ImagesSlider/index.tsx#L121) | The image address comes from a variable |
| 4 | `NEXT-IMAGE-001` | [src/components/User/SessionPanel/index.tsx:121](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/components/User/SessionPanel/index.tsx#L121) | The image address comes from a variable |
| 5 | `NEXT-IMAGE-001` | [src/pages/profile/edit/index.tsx:582](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/profile/edit/index.tsx#L582) | The image address comes from a variable |
| 6 | `NEXT-LINK-001` | [src/components/Atom/Footer.tsx:53](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/components/Atom/Footer.tsx#L53) | The link target comes from a variable |
| 7 | `NEXT-LINK-001` | [src/components/Atom/Footer.tsx:85](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/components/Atom/Footer.tsx#L85) | The link target comes from a variable |
| 8 | `NEXT-LINK-001` | [src/components/Atom/Footer.tsx:105](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/components/Atom/Footer.tsx#L105) | The link target comes from a variable |
| 9 | `NEXT-LINK-001` | [src/components/StaticPages/Technology/index.tsx:259](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/components/StaticPages/Technology/index.tsx#L259) | The link target comes from a variable |
| 10 | `NEXTAUTH-002` | [src/pages/api/auth/\[...nextauth\].ts:5](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/api/auth/%5B...nextauth%5D.ts#L5) | The options come from another file, `~/server/auth` |
| 11 | `NODEMAILER-009` | [src/utils/sendEmail.ts:19](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/utils/sendEmail.ts#L19) | The value is computed from an environment setting |
| 12 | `TRPC-009` | [src/server/api/trpc.ts:76](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/trpc.ts#L76) | The value comes from the `superjson` package |
| 13 | `TRPC-010` | [src/pages/tos/index.tsx:56](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/tos/index.tsx#L56) | The error code comes from a caught error |
| 14 | `TRPC-010` | [src/server/api/routers/strains.ts:81](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/strains.ts#L81) | The error code comes from a caught error |
| 15 | `TRPC-010` | [src/server/api/routers/strains.ts:288](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/strains.ts#L288) | The error code comes from a caught error |
| 16 | `TRPC-010` | [src/server/api/routers/strains.ts:349](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/strains.ts#L349) | The error code comes from a caught error |
| 17 | `TRPC-010` | [src/server/api/routers/tos.ts:30](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/tos.ts#L30) | The error code comes from a caught error |
| 18 | `TRPC-010` | [src/server/api/routers/user.ts:197](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L197) | The error code comes from a caught error |
| 19 | `TRPC-010` | [src/server/api/routers/user.ts:226](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L226) | The error code comes from a caught error |
| 20 | `TRPC-010` | [src/server/api/routers/user.ts:257](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L257) | The error code comes from a caught error |
| 21 | `TRPC-010` | [src/server/api/routers/user.ts:352](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L352) | The error code comes from a caught error |
| 22 | `TRPC-010` | [src/server/api/routers/user.ts:418](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L418) | The error code comes from a caught error |
| 23 | `TRPC-010` | [src/server/api/routers/user.ts:464](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L464) | The error code comes from a caught error |
| 24 | `TRPC-010` | [src/server/api/routers/user.ts:510](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L510) | The error code comes from a caught error |
| 25 | `TRPC-011` | [src/pages/tos/index.tsx:56](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/tos/index.tsx#L56) | The error code comes from a caught error |
| 26 | `TRPC-011` | [src/server/api/routers/strains.ts:81](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/strains.ts#L81) | The error code comes from a caught error |
| 27 | `TRPC-011` | [src/server/api/routers/strains.ts:288](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/strains.ts#L288) | The error code comes from a caught error |
| 28 | `TRPC-011` | [src/server/api/routers/strains.ts:349](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/strains.ts#L349) | The error code comes from a caught error |
| 29 | `TRPC-011` | [src/server/api/routers/tos.ts:30](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/tos.ts#L30) | The error code comes from a caught error |
| 30 | `TRPC-011` | [src/server/api/routers/user.ts:197](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L197) | The error code comes from a caught error |
| 31 | `TRPC-011` | [src/server/api/routers/user.ts:226](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L226) | The error code comes from a caught error |
| 32 | `TRPC-011` | [src/server/api/routers/user.ts:257](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L257) | The error code comes from a caught error |
| 33 | `TRPC-011` | [src/server/api/routers/user.ts:352](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L352) | The error code comes from a caught error |
| 34 | `TRPC-011` | [src/server/api/routers/user.ts:418](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L418) | The error code comes from a caught error |
| 35 | `TRPC-011` | [src/server/api/routers/user.ts:464](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L464) | The error code comes from a caught error |
| 36 | `TRPC-011` | [src/server/api/routers/user.ts:510](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/server/api/routers/user.ts#L510) | The error code comes from a caught error |

</details>

### The page is wrapped by other functions

`_app.tsx` exports `api.withTRPC(appWithTranslation(GrowAGram))`, and Code Assist does not know what these two functions return.

**Test:** without the wrappers, the rule did not apply, because the file has no `<Script>`.

<details>
<summary>The check</summary>

| # | Rule | Location |
|---:|---|---|
| 1 | `NEXT-SCRIPT-001` | [src/pages/\_app.tsx:1](https://github.com/henningsieh/next-growers/blob/80f39ac0d3ce16ce51695254bed40e52e4effbde/src/pages/_app.tsx#L1) |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Rules | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|---:|
| `next` | 16.4.3 | 47 | 0 | 30 | 83 | 455 |
| `zod` | 3.25.76 | 50 | 0 | 0 | 0 | 161 |
| `@trpc/server` | 11.19.0 | 19 | 0 | 59 | 76 | 0 |
| `react` | 19.3.1 | 21 | 0 | 60 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 19 | 1 | 6 | 7 | 0 |
| `axios` | 1.20.0 | 13 | 0 | 7 | 0 | 5 |
| `next-auth` | 4.24.15 | 8 | 0 | 9 | 1 | 0 |
| `nodemailer` | 10.2.1 | 11 | 0 | 4 | 1 | 4 |
| `cors` | 2.8.6 | 3 | 0 | 0 | 0 | 0 |
| `i18next` | 26.5.10 | 15 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 23 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 28 | 0 | 0 | 0 | 0 |
| `react-i18next` | 17.1.8 | 7 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 6 | 0 | 0 | 0 | 0 |
| `@tanstack/react-query` | 5.104.5 | 19 | 0 | 0 | 0 | 0 |
| **Total** | | **289** | **1** | **175** | **168** | **625** |

<details>
<summary>Results by rule (66 rules)</summary>

| Rule | Requirement | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `AXIOS-003` | Every method alias of the default axios object (get, delete, head, options, post, put, patch, query, postForm, putForm, patchForm) and axios.request are async and return the promise from this.request() | 0 | 3 | 0 | 0 |
| `AXIOS-006` | The config argument of axios.get/delete/head/options is checked for spelling on dispatch: baseUrl and withXsrfToken only produce a console warning ('baseUrl is likely a misspelling of baseURL') and are otherwise ignored, so the per-request base URL or XSRF setting never reaches the request | 0 | 1 | 0 | 0 |
| `AXIOS-007` | The config argument of axios.post/put/patch/query/postForm/putForm/patchForm is checked for spelling on dispatch: baseUrl and withXsrfToken only produce a console warning and are otherwise ignored, so the per-request base URL or XSRF setting silently has no effect | 0 | 2 | 0 | 0 |
| `AXIOS-009` | A per-request transitional object is validated with validators.boolean on dispatch, so a non-boolean value such as 'false' or 0 throws AxiosError 'option &lt;key> must be a boolean' with code ERR_BAD_OPTION_VALUE before the request is sent | 0 | 0 | 0 | 1 |
| `AXIOS-010` | A per-request transitional object on a data-carrying method is validated with validators.boolean on dispatch, so a non-boolean value such as 'true' throws AxiosError 'option &lt;key> must be a boolean' with code ERR_BAD_OPTION_VALUE | 0 | 1 | 0 | 1 |
| `AXIOS-012` | A per-request validateStatus is called as a function by settle() whenever it is truthy | 0 | 0 | 0 | 1 |
| `AXIOS-013` | A per-request validateStatus on a data-carrying method is called as a function by settle() whenever it is truthy | 0 | 0 | 0 | 2 |
| `NEXT-ACTION-001` | Only async functions may be exported at runtime from a use server module | 0 | 0 | 0 | 214 |
| `NEXT-BUILD-001` | The default build fails with custom Webpack and no Turbopack configuration | 0 | 0 | 0 | 1 |
| `NEXT-CACHE-001` | Cached functions and components must be async with Cache Components enabled | 0 | 0 | 0 | 214 |
| `NEXT-CONFIG-001` | An explicit pageExtensions list must be a non-empty array of strings | 0 | 0 | 1 | 0 |
| `NEXT-CONFIG-002` | An explicit build output directory must be a non-blank string | 0 | 0 | 1 | 0 |
| `NEXT-CONFIG-003` | A non-empty basePath must start with a slash and must not end with one | 0 | 0 | 1 | 0 |
| `NEXT-DYN-001` | A catch-all must be the last segment | 0 | 0 | 8 | 0 |
| `NEXT-DYN-002` | Each dynamic parameter name must be unique along a route | 0 | 0 | 8 | 0 |
| `NEXT-DYN-003` | Dynamic segments sharing a node must use the same parameter name | 0 | 0 | 6 | 0 |
| `NEXT-EXPORT-001` | Static output does not support Cache Components or Partial Prefetching | 0 | 0 | 1 | 0 |
| `NEXT-EXPORT-API` | Static output cannot serve Pages API routes | 0 | 0 | 7 | 0 |
| `NEXT-EXPORT-SSR` | Static output cannot run getServerSideProps | 0 | 0 | 15 | 0 |
| `NEXT-IMAGE-001` | A remote image needs both dimensions unless fill is enabled | 0 | 0 | 5 | 11 |
| `NEXT-INSTRUMENT-001` | The Node.js server calls a truthy register export during instrumentation startup | 0 | 0 | 1 | 0 |
| `NEXT-LINK-001` | Link requires href | 0 | 29 | 4 | 0 |
| `NEXT-LOCALE-001` | Built-in internationalized routing conflicts with static output | 0 | 0 | 1 | 0 |
| `NEXT-MIG-001` | The upgrade guide lists TypeScript 5.1.0 as the minimum | 0 | 1 | 0 | 0 |
| `NEXT-PAGES-001` | A page exporting getStaticPaths must export getStaticProps and cannot also export getServerSideProps | 0 | 0 | 15 | 0 |
| `NEXT-PROXY-001` | A Proxy entry requires a default or named proxy function | 0 | 0 | 1 | 0 |
| `NEXT-PROXY-002` | Proxy does not support a runtime export | 0 | 0 | 1 | 0 |
| `NEXT-RSC-001` | Client hooks and other client-only exports of react, react-dom, next/navigation and next/link cannot be imported in a Server Component | 0 | 0 | 4 | 0 |
| `NEXT-SCRIPT-001` | Early scripts belong in a root layout or the Pages document | 0 | 0 | 1 | 15 |
| `NEXT-TARGET-001` | A truthy legacy deployment target other than server is unsupported | 0 | 0 | 1 | 0 |
| `NEXT-WORKSPACE-001` | A package cannot be both transpiled and externalized by the same application | 0 | 0 | 1 | 0 |
| `NEXTAUTH-002` | NextAuth(options) loops over options.providers on every request; an options object without a providers array makes every auth request fail with 'options.providers is not iterable' | 0 | 0 | 1 | 0 |
| `NEXTAUTH-005` | getServerSession() is declared async and returns Promise&lt;Session \| null>; without await, session.user is undefined and an if (!session) check never stops a signed-out visitor | 0 | 9 | 0 | 0 |
| `NODEMAILER-002` | createTransport() requires a transport configuration, connection URL or transport instance | 0 | 1 | 0 | 0 |
| `NODEMAILER-003` | createTransport() throws an ECONFIG error "Using legacy SES configuration, expecting @aws-sdk/client-sesv2" when the SES option still carries both the Nodemailer 6 keys ses and aws | 0 | 0 | 0 | 1 |
| `NODEMAILER-004` | createTransport({ SES }) throws an ECONFIG error "Missing SES configuration, expecting { sesClient, SendEmailCommand } from @aws-sdk/client-sesv2" when the SES object has no sesClient | 0 | 0 | 0 | 1 |
| `NODEMAILER-005` | transporter.sendMail() returns a Promise when no callback is passed; a bare statement drops the rejection and the sent message info | 0 | 1 | 0 | 0 |
| `NODEMAILER-007` | createTransport() tests only whether the pool option is truthy, so pool: { maxConnections: 5 } or pool: 'yes' also enables the pooled transport, but one that ignores the nested settings | 0 | 1 | 0 | 0 |
| `NODEMAILER-008` | createTransport() dispatches on pool first: with pool set to a truthy value the sendmail, streamTransport, jsonTransport and SES options are silently ignored and an SMTP pool is built instead | 0 | 0 | 0 | 1 |
| `NODEMAILER-009` | secure is coerced with !!options.secure, so a non-boolean value such as secure: 'false' or secure: 'no' still opens a TLS-first connection and connects to the wrong port mode | 0 | 0 | 1 | 0 |
| `NODEMAILER-010` | The tls option is a tls.ConnectionOptions object merged into the socket options; a boolean or string such as tls: true is silently dropped by Object.assign and the intended TLS settings never reach the socket | 0 | 1 | 0 | 0 |
| `NODEMAILER-011` | A message with an otp option fails the send with an EOTP error unless otp.code is a non-empty string and otp.origin is an absolute URL; a missing field throws "The otp code must be a non-empty string of printable ASCII characters" or "The otp origin must be an absolute https URL" | 0 | 0 | 0 | 1 |
| `PRISMA-011` | new PrismaClient() requires exactly one of adapter or accelerateUrl; providing neither or both throws | 1 | 0 | 1 | 0 |
| `PRISMA-012` | datasourceUrl and datasources were removed in v7; any unknown constructor property throws | 0 | 1 | 1 | 0 |
| `PRISMA-015` | new PrismaClient() rejects unknown constructor options at runtime: any key outside knownProperties throws an Unknown property error from the PrismaClient constructor | 0 | 1 | 1 | 0 |
| `PRISMA-016` | The comments option must be an array of SQL commenter plugin functions; strings, objects and null throw an Invalid value error for comments that expects an array of SQL commenter plugins | 0 | 1 | 1 | 0 |
| `PRISMA-017` | queryPlanCacheMaxSize must be an integer greater than or equal to 0; negative numbers, floats, strings and null throw from the PrismaClient constructor | 0 | 1 | 1 | 0 |
| `PRISMA-018` | When provided, accelerateUrl must be a non-empty string; non-string values and blank strings throw an Invalid value error for accelerateUrl | 0 | 1 | 1 | 0 |
| `PRISMA-019` | The omit option must be an object: a string, number, boolean or function throws that the omit option is expected to be an object, and null throws that the omit option cannot be null | 0 | 1 | 1 | 0 |
| `REACT-005` | useContext requires a supplied context | 0 | 1 | 0 | 0 |
| `REACT-016` | React calls the first argument of an effect hook when the component mounts, so a value that is not a function throws a TypeError | 0 | 28 | 0 | 0 |
| `REACT-017` | useMemo requires a supplied calculation callback | 0 | 1 | 0 | 0 |
| `REACT-018` | When a dependency list is passed to a hook, it must be an array | 0 | 30 | 0 | 0 |
| `TRPC-005` | The create() call at the end of the initTRPC.context&lt;T>() / .meta&lt;T>() chain takes the same RuntimeConfigOptions object as initTRPC.create(): transformer, errorFormatter, allowOutsideOfServer, isServer, isDev, defaultMeta, sse, jsonl, pathSeparator and experimental | 0 | 1 | 0 | 0 |
| `TRPC-007` | The chained create() stores errorFormatter as it is and calls it for every failed procedure | 0 | 1 | 0 | 0 |
| `TRPC-009` | create() reads transformer with 'input' in transformer | 0 | 0 | 1 | 0 |
| `TRPC-010` | TRPCError.code must be one of the 21 keys of TRPC_ERROR_CODES_BY_KEY (PARSE_ERROR, BAD_REQUEST, INTERNAL_SERVER_ERROR, NOT_IMPLEMENTED, BAD_GATEWAY, SERVICE_UNAVAILABLE, GATEWAY_TIMEOUT, UNAUTHORIZED, PAYMENT_REQUIRED, FORBIDDEN, NOT_FOUND, METHOD_NOT_SUPPORTED, TIMEOUT, CONFLICT, PRECONDITION_FAILED, PAYLOAD_TOO_LARGE, UNSUPPORTED_MEDIA_TYPE, UNPROCESSABLE_CONTENT, PRECONDITION_REQUIRED, TOO_MANY_REQUESTS, CLIENT_CLOSED_REQUEST) | 0 | 19 | 25 | 0 |
| `TRPC-011` | The TRPCError constructor always assigns this.code = opts.code, so an options object without a code produces an error whose code is undefined and which serialises as an unknown 500 | 0 | 19 | 25 | 0 |
| `TRPC-012` | The TRPCError constructor reads opts.cause, so new TRPCError() and new TRPCError(null) throw TypeError: Cannot read properties of undefined (reading 'cause') instead of making a TRPCError | 0 | 19 | 25 | 0 |
| `ZOD-015` | union expects an array of member schemas | 0 | 0 | 0 | 1 |
| `ZOD-023` | preprocess expects a callable transform | 0 | 0 | 0 | 1 |
| `ZOD-025` | preprocess expects a target schema as its second argument | 0 | 0 | 0 | 1 |
| `ZOD-027` | When supplied, the typed object shape is an object mapping property names to schemas | 0 | 0 | 0 | 32 |
| `ZOD-029` | enum() reads the entries of its first argument while the schema is created and throws a TypeError without it | 0 | 0 | 0 | 4 |
| `ZOD-031` | array expects an element schema | 0 | 0 | 0 | 2 |
| `ZOD-056` | Zod 4 dropped the errorMap, invalid_type_error and required_error params; the unified error param replaces all three | 0 | 0 | 0 | 120 |

</details>

## Not covered

- **Other major versions.** The rules cover i18next 27, react-i18next 18 and zod 4. This project uses i18next 26, react-i18next 17 and zod 3, so these three libraries were not checked.
- **No matching code.** 223 of the 289 rules found no place to check. For `cors`, `pg`, `react-dom`, `tailwindcss` and `@tanstack/react-query`, that is every rule. This does not mean that their use is correct.
- **No rule pack.** 98 dependencies have no rules yet.

<details>
<summary>All 98 dependencies without rules</summary>

`@emotion/react`, `@emotion/server`, `@eslint/eslintrc`, `@mantine/carousel`, `@mantine/core`, `@mantine/dates`, `@mantine/dropzone`, `@mantine/ds`, `@mantine/form`, `@mantine/hooks`, `@mantine/modals`, `@mantine/next`, `@mantine/notifications`, `@mantine/nprogress`, `@mantine/prism`, `@mantine/spotlight`, `@mantine/styles`, `@mantine/tiptap`, `@next-auth/prisma-adapter`, `@prisma/adapter-pg`, `@react-spring/web`, `@sentry/cli`, `@sentry/nextjs`, `@t3-oss/env-nextjs`, `@tabler/icons-react`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@tiptap/extension-bullet-list`, `@tiptap/extension-highlight`, `@tiptap/extension-link`, `@tiptap/extension-list-item`, `@tiptap/extension-subscript`, `@tiptap/extension-superscript`, `@tiptap/extension-text-align`, `@tiptap/extension-underline`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@trivago/prettier-plugin-sort-imports`, `@trpc/client`, `@trpc/next`, `@trpc/react-query`, `@types/eslint`, `@types/formidable`, `@types/html-to-text`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `@types/react-scroll`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `array-move`, `autoprefixer`, `cloudinary`, `country-flag-icons`, `dayjs`, `dotenv`, `embla-carousel-react`, `emoji-picker-react`, `eslint`, `eslint-config-next`, `eslint-plugin-react-hooks`, `formidable`, `framer-motion`, `html-entities`, `html-to-text`, `husky`, `lint-staged`, `mdast-util-to-hast`, `next-connect`, `next-i18next`, `next-sitemap`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `prisma`, `react-cookie-consent`, `react-easy-sort`, `react-google-charts`, `react-icons`, `react-scroll`, `rehype`, `rehype-parse`, `remark`, `remark-breaks`, `remark-html`, `remark-parse`, `sharp`, `superjson`, `tall`, `ts-node`, `tsconfig-paths`, `twitter-api-v2`, `typescript`, `unified`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/henningsieh/next-growers.git
cd next-growers
git checkout 80f39ac0d3ce16ce51695254bed40e52e4effbde
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

You can confirm the seed script error without Code Assist:

```bash
corepack pnpm install --frozen-lockfile --ignore-scripts
export DATABASE_URL="postgresql://nobody:nobody@127.0.0.1:1/none"
npx prisma generate
npx prisma db seed
```

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)

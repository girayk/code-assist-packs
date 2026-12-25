# Rules for @prisma/client

This page shows the evidence for each of the 19 rules for `@prisma/client`. The rules were reviewed for release 7.10.1. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 2 |
| Catches known mistakes, decides in real code | 16 |
| Catches known mistakes, no decision in real code | 1 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`PRISMA-001`](#prisma-001) | Error | Catches known mistakes, decides in real code | 192 | 322 | 0 | 0 | 0 | 12 of 12 |
| [`PRISMA-002`](#prisma-002) | Error | Catches known mistakes, decides in real code | 6 | 17 | 0 | 0 | 0 | 6 of 6 |
| [`PRISMA-003`](#prisma-003) | Error | Catches known mistakes, decides in real code | 2 | 7 | 0 | 0 | 0 | 6 of 6 |
| [`PRISMA-004`](#prisma-004) | Warning | Catches known mistakes, decides in real code | 27 | 18 | 0 | 0 | 0 | 3 of 3 |
| [`PRISMA-005`](#prisma-005) | Warning | Catches known mistakes, decides in real code | 51 | 307 | 0 | 0 | 0 | 3 of 3 |
| [`PRISMA-006`](#prisma-006) | Warning | Catches known mistakes, decides in real code | 67 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`PRISMA-007`](#prisma-007) | Error | Catches known mistakes, decides in real code | 6 | 17 | 0 | 0 | 0 | 6 of 6 |
| [`PRISMA-008`](#prisma-008) | Error | Catches known mistakes, decides in real code | 2 | 7 | 0 | 0 | 0 | 6 of 6 |
| [`PRISMA-009`](#prisma-009) | Warning | Confirmed in real code | 7 | 29 | 8 | 0 | 1 | 3 of 3 |
| [`PRISMA-010`](#prisma-010) | Warning | Catches known mistakes, decides in real code | 20 | 337 | 0 | 0 | 1 | 3 of 3 |
| [`PRISMA-011`](#prisma-011) | Error | Confirmed in real code | 569 | 34 | 30 | 0 | 0 | 12 of 12 |
| [`PRISMA-012`](#prisma-012) | Error | Catches known mistakes, decides in real code | 608 | 25 | 0 | 0 | 0 | 12 of 12 |
| [`PRISMA-013`](#prisma-013) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`PRISMA-014`](#prisma-014) | Warning | Catches known mistakes, decides in real code | 96 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`PRISMA-015`](#prisma-015) | Error | Catches known mistakes, decides in real code | 608 | 25 | 0 | 0 | 0 | 9 of 9 |
| [`PRISMA-016`](#prisma-016) | Error | Catches known mistakes, decides in real code | 608 | 25 | 0 | 0 | 0 | 9 of 9 |
| [`PRISMA-017`](#prisma-017) | Error | Catches known mistakes, decides in real code | 608 | 25 | 0 | 0 | 0 | 9 of 9 |
| [`PRISMA-018`](#prisma-018) | Error | Catches known mistakes, decides in real code | 608 | 25 | 0 | 0 | 0 | 9 of 9 |
| [`PRISMA-019`](#prisma-019) | Error | Catches known mistakes, decides in real code | 608 | 25 | 0 | 0 | 0 | 9 of 9 |

## PRISMA-001

$transaction() requires an array of promises or an interactive transaction callback. ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 192 checks passed and 322 stayed open. The rule reached a decision in 31 repositories.
- **New projects:** 22 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 7.10.1: 4 of 4, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 7.10.0: 4 of 4, [unjs/db0](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) with release 7.10.1: 4 of 4).

## PRISMA-002

$queryRaw is a tag function and requires the SQL template. ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L719-L735))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 6 checks passed and 17 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 6 of 6 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 7.10.1: 2 of 2, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 7.10.0: 2 of 2, [unjs/db0](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) with release 7.10.1: 2 of 2).

## PRISMA-003

$executeRaw is a tag function and requires the SQL template. ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L620-L643))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 7 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 7.10.1: 2 of 2, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 7.10.0: 2 of 2, [unjs/db0](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) with release 7.10.1: 2 of 2).

## PRISMA-004

$queryRawUnsafe() requires a SQL string. ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 27 checks passed and 18 stayed open. The rule reached a decision in 7 repositories.
- **Known mistakes:** 3 of 3 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 7.10.1: 1 of 1, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 7.10.0: 1 of 1, [unjs/db0](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) with release 7.10.1: 1 of 1).

## PRISMA-005

$executeRawUnsafe() requires a SQL string. ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 51 checks passed and 307 stayed open. The rule reached a decision in 10 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 7.10.1: 1 of 1, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 7.10.0: 1 of 1, [unjs/db0](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) with release 7.10.1: 1 of 1).

## PRISMA-006

The declared Node.js range must overlap the range supported by this release of @prisma/client. ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 67 checks passed and 0 stayed open. The rule reached a decision in 49 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 7.10.1: 1 of 1, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 7.10.0: 1 of 1, [unjs/db0](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) with release 7.10.1: 1 of 1).

## PRISMA-007

$queryRaw is a tag function: it accepts a template array or Prisma.sql, not a plain string. ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L719-L735))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 6 checks passed and 17 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 6 of 6 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 7.10.1: 2 of 2, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 7.10.0: 2 of 2, [unjs/db0](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) with release 7.10.1: 2 of 2).

## PRISMA-008

$executeRaw is a tag function: it accepts a template array or Prisma.sql, not a plain string. ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L620-L643))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 7 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 7.10.1: 2 of 2, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 7.10.0: 2 of 2, [unjs/db0](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) with release 7.10.1: 2 of 2).

## PRISMA-009

$queryRawUnsafe() receives the SQL text verbatim, so interpolated runtime values bypass parameter binding. ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766))

- **Verdict:** Confirmed in real code.
- **Real code:** 7 checks passed and 29 stayed open. The rule reached a decision in 5 repositories.
- **Findings:** 8 right, 1 unclear.
- **Corrected:** with v2026.12.24, 9 findings were wrong. Now it is 0.
- **Known mistakes:** 3 of 3 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 7.10.1: 1 of 1, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 7.10.0: 1 of 1, [unjs/db0](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) with release 7.10.1: 1 of 1).

## PRISMA-010

$executeRawUnsafe() receives the SQL text verbatim, so interpolated runtime values bypass parameter binding. ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 20 checks passed and 337 stayed open. The rule reached a decision in 6 repositories.
- **Findings:** 1 unclear.
- **Corrected:** with v2026.12.24, 29 findings were wrong. Now it is 0.
- **Known mistakes:** 3 of 3 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 7.10.1: 1 of 1, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 7.10.0: 1 of 1, [unjs/db0](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) with release 7.10.1: 1 of 1).

## PRISMA-011

new PrismaClient() requires exactly one of adapter or accelerateUrl; providing neither or both throws. ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266))

- **Verdict:** Confirmed in real code.
- **Real code:** 569 checks passed and 34 stayed open. The rule reached a decision in 93 repositories.
- **Findings:** 30 right.
- **New projects:** 18 decisions, 3 findings: 3 right.
- **Known mistakes:** 12 of 12 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 7.10.1: 4 of 4, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 7.10.0: 4 of 4, [unjs/db0](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) with release 7.10.1: 4 of 4).

## PRISMA-012

datasourceUrl and datasources were removed in v7; any unknown constructor property throws. ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 608 checks passed and 25 stayed open. The rule reached a decision in 98 repositories.
- **New projects:** 18 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 7.10.1: 4 of 4, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 7.10.0: 4 of 4, [unjs/db0](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) with release 7.10.1: 4 of 4).

## PRISMA-013

$use middleware was removed in v7; calling it is a TypeError. ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/core/types/exported/itxClientDenyList.ts#L1))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 7.10.1: 2 of 2, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 7.10.0: 2 of 2, [unjs/db0](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) with release 7.10.1: 2 of 2).

## PRISMA-014

Raw query methods return lazy PrismaPromises: a bare statement never sends the query. ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/core/request/createPrismaPromise.ts#L24-L74))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 96 checks passed and 0 stayed open. The rule reached a decision in 16 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 7.10.1: 4 of 4, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 7.10.0: 4 of 4, [unjs/db0](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) with release 7.10.1: 4 of 4).

## PRISMA-015

new PrismaClient() rejects unknown constructor options at runtime: any key outside knownProperties throws an Unknown property error from the PrismaClient constructor. ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 608 checks passed and 25 stayed open. The rule reached a decision in 98 repositories.
- **New projects:** 18 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 7.10.1: 3 of 3, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 7.10.0: 3 of 3, [unjs/db0](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) with release 7.10.1: 3 of 3).

## PRISMA-016

The comments option must be an array of SQL commenter plugin functions; strings, objects and null throw an Invalid value error for comments that expects an array of SQL commenter plugins. ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 608 checks passed and 25 stayed open. The rule reached a decision in 98 repositories.
- **New projects:** 18 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 7.10.1: 3 of 3, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 7.10.0: 3 of 3, [unjs/db0](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) with release 7.10.1: 3 of 3).

## PRISMA-017

queryPlanCacheMaxSize must be an integer greater than or equal to 0; negative numbers, floats, strings and null throw from the PrismaClient constructor. ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 608 checks passed and 25 stayed open. The rule reached a decision in 98 repositories.
- **New projects:** 18 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 7.10.1: 3 of 3, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 7.10.0: 3 of 3, [unjs/db0](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) with release 7.10.1: 3 of 3).

## PRISMA-018

When provided, accelerateUrl must be a non-empty string; non-string values and blank strings throw an Invalid value error for accelerateUrl. ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 608 checks passed and 25 stayed open. The rule reached a decision in 98 repositories.
- **New projects:** 18 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 7.10.1: 3 of 3, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 7.10.0: 3 of 3, [unjs/db0](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) with release 7.10.1: 3 of 3).

## PRISMA-019

The omit option must be an object: a string, number, boolean or function throws that the omit option is expected to be an object, and null throws that the omit option cannot be null. ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 608 checks passed and 25 stayed open. The rule reached a decision in 98 repositories.
- **New projects:** 18 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 7.10.1: 3 of 3, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 7.10.0: 3 of 3, [unjs/db0](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) with release 7.10.1: 3 of 3).

Every finding with its verdict is listed in [prisma-client.csv](prisma-client.csv).

[All rules](../rules.md)

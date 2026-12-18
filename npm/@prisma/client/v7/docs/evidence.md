# Release evidence for 7.10.1

The npm release [7.10.1](https://registry.npmjs.org/@prisma/client/7.10.1) publishes no `gitHead`. The GitHub tag `7.10.1` is annotated and peels to commit [`97ea359250335c1a174504c9b2b7e5fe030ab937`](https://github.com/prisma/orm/commit/97ea359250335c1a174504c9b2b7e5fe030ab937) in the `prisma/orm` repository. The monorepo manifest uses a placeholder version for unpublished packages, so the pin is the tag target plus the published npm tarball rather than a manifest version string.

| Rule | Status | Detail |
| --- | --- | --- |
| PRISMA-001 | Hold | [`$transaction`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) forwards a non-callable input to `_transactionWithArray`, which reads `promises.length` and `promises.map`. A missing or nullish argument throws. The selector reports a missing or nullish first argument and accepts an opaque value. |
| PRISMA-002 | Hold | [`$queryRaw`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L719-L735) reads `query.raw` and `query.sql` and throws a `PrismaClientValidationError` when the argument is not a template strings array or `Sql`. The selector only reports a missing or nullish argument; a plain string remains unresolved. Tagged template usage is not a call and is not reported. |
| PRISMA-003 | Hold | [`$executeRaw`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L620-L643) has the same tag-function contract and validation error. |
| PRISMA-004 | Hold | [`$queryRawUnsafe`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766) forwards the query string and values to the raw query path. A missing query is rejected when the request is serialized. No upstream rejection assertion was found, so this rule is advisory. |
| PRISMA-005 | Hold | [`$executeRawUnsafe`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658) follows the same path. |
| PRISMA-006 | Manifest | [`packages/client/package.json`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) declares Node.js `^20.19`, `^22.12` or `>=24.0`. The check compares declared semver ranges. A missing declaration is inapplicable and an unrecognized range is unresolved. |

The `rawSql` entry marks `$queryRaw`, `$queryRawUnsafe`, `$executeRaw` and `$executeRawUnsafe` on a `PrismaClient` receiver, plus the `$queryRaw` and `$executeRaw` template tags, for the raw SQL policy check.

## Synthetic examples

The snippets import `PrismaClient` and `Prisma` from `@prisma/client` and construct `const prisma = new PrismaClient()`.

| API | Violation | Valid neighbor | Unresolved |
| --- | --- | --- | --- |
| `$transaction` | `prisma.$transaction()` | `prisma.$transaction([])` | `prisma.$transaction(condition ? [] : undefined)` |
| `$queryRaw` | `prisma.$queryRaw()` | `prisma.$queryRaw\`SELECT 1\`` | `prisma.$queryRaw(condition ? Prisma.sql\`SELECT 1\` : undefined)` |
| `$executeRaw` | `prisma.$executeRaw()` | `prisma.$executeRaw\`UPDATE t SET a = 1\`` | `prisma.$executeRaw(condition ? Prisma.sql\`UPDATE t SET a = 1\` : undefined)` |
| `$queryRawUnsafe` | `prisma.$queryRawUnsafe()` | `prisma.$queryRawUnsafe('SELECT 1')` | `prisma.$queryRawUnsafe(condition ? 'SELECT 1' : undefined)` |
| `$executeRawUnsafe` | `prisma.$executeRawUnsafe()` | `prisma.$executeRawUnsafe('UPDATE t SET a = 1')` | `prisma.$executeRawUnsafe(condition ? 'UPDATE t SET a = 1' : undefined)` |
| Node range | `18.x` | `>=20.19` | `vendor-runtime` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Removed `$use` middleware | Prohibit `prisma.$use(...)`. The `prohibit` contract is not accepted on instance selectors, and a call selector cannot resolve a method on a constructed client. |
| Tag-function shape | Reject `prisma.$queryRaw('SELECT 1')` and `prisma.$executeRaw('UPDATE ...')`, which throw a validation error at runtime, while accepting `Prisma.sql` and tagged templates. The argument test cannot require a template strings array or a `Sql` value. |
| Unsafe interpolation | Detect interpolated values in `$queryRawUnsafe` and `$executeRawUnsafe` strings. The engine does not inspect how a string argument was assembled. |
| Constructor options | Reject invalid `new PrismaClient({ ... })` options. The engine cannot test fields of a constructor argument. |
| Raw SQL receiver from construction | Resolve `const prisma = new PrismaClient()` for the `rawSql` policy. Raw SQL receiver resolution follows annotations and property-access calls, not a constructor initializer, although the selector receiver does follow constructors. |
| Generated model delegates | Track the model delegates generated from `schema.prisma`. They are not declared through a call, so `entities` metadata cannot describe them. |

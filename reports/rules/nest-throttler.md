# Rules for @nestjs/throttler

This page shows the evidence for each of the 6 rules for `@nestjs/throttler`. The rules were reviewed for release 6.8.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 5 |
| Catches known mistakes, no decision in real code | 1 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-THROTTLE-001`](#nest-throttle-001) | Error | Catches known mistakes, no decision in real code | 0 | 1,779 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-THROTTLE-002`](#nest-throttle-002) | Error | Catches known mistakes, decides in real code | 65 | 2 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-THROTTLE-003`](#nest-throttle-003) | Warning | Catches known mistakes, decides in real code | 53 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-THROTTLE-004`](#nest-throttle-004) | Warning | Catches known mistakes, decides in real code | 64 | 3 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-THROTTLE-005`](#nest-throttle-005) | Warning | Catches known mistakes, decides in real code | 570 | 10 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-THROTTLE-006`](#nest-throttle-006) | Warning | Catches known mistakes, decides in real code | 531 | 49 | 0 | 0 | 0 | 3 of 3 |

## NEST-THROTTLE-001

ThrottlerGuard throws an error like 'Invalid "limit" for the "default" throttler: expected a number' on every request to the route when limit, ttl or blockDuration is not a number or a numeric text. ([source](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.guard.ts#L328-L349))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 1,779 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([MarkNjunge/nest-boilerplate](https://github.com/MarkNjunge/nest-boilerplate/tree/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb) with release 6.7.1: 2 of 2, [aolus-software/clean-nest-prisma-pg](https://github.com/aolus-software/clean-nest-prisma-pg/tree/14a7730285e72555ad71c7ae09aeed52a1ceb721) with release 6.7.1: 2 of 2, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 6.8.0: 2 of 2).

## NEST-THROTTLE-002

ThrottlerModule.forRootAsync has no default for its options and reads options.imports immediately, so calling it without an argument throws while the module is defined. ([source](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 65 checks passed and 2 stayed open. The rule reached a decision in 64 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([MarkNjunge/nest-boilerplate](https://github.com/MarkNjunge/nest-boilerplate/tree/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb) with release 6.7.1: 3 of 3, [aolus-software/clean-nest-prisma-pg](https://github.com/aolus-software/clean-nest-prisma-pg/tree/14a7730285e72555ad71c7ae09aeed52a1ceb721) with release 6.7.1: 3 of 3, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 6.8.0: 3 of 3).

## NEST-THROTTLE-003

The consumer Node.js engine declaration must overlap the range declared by @nestjs/throttler 6: ^20.19.0 \|\| ^22.12.0 \|\| >=24.0.0. ([source](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 53 checks passed and 0 stayed open. The rule reached a decision in 53 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([MarkNjunge/nest-boilerplate](https://github.com/MarkNjunge/nest-boilerplate/tree/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb) with release 6.7.1: 1 of 1, [aolus-software/clean-nest-prisma-pg](https://github.com/aolus-software/clean-nest-prisma-pg/tree/14a7730285e72555ad71c7ae09aeed52a1ceb721) with release 6.7.1: 1 of 1, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 6.8.0: 1 of 1).

## NEST-THROTTLE-004

ThrottlerModule.forRootAsync() without useFactory, useClass or useExisting has nothing to build its options from. Nest cannot resolve THROTTLER:MODULE_OPTIONS and the application does not start. ([source](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 64 checks passed and 3 stayed open. The rule reached a decision in 63 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([MarkNjunge/nest-boilerplate](https://github.com/MarkNjunge/nest-boilerplate/tree/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb) with release 6.7.1: 1 of 1, [aolus-software/clean-nest-prisma-pg](https://github.com/aolus-software/clean-nest-prisma-pg/tree/14a7730285e72555ad71c7ae09aeed52a1ceb721) with release 6.7.1: 1 of 1, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 6.8.0: 1 of 1).

## NEST-THROTTLE-005

Since v5 @Throttle() takes one object keyed by throttler name; setThrottlerMetadata walks it with for...in, so the removed two-parameter form @Throttle(limit, ttl) registers no metadata and the override is silently ignored. ([source](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 570 checks passed and 10 stayed open. The rule reached a decision in 61 repositories.
- **New projects:** 60 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([MarkNjunge/nest-boilerplate](https://github.com/MarkNjunge/nest-boilerplate/tree/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb) with release 6.7.1: 1 of 1, [aolus-software/clean-nest-prisma-pg](https://github.com/aolus-software/clean-nest-prisma-pg/tree/14a7730285e72555ad71c7ae09aeed52a1ceb721) with release 6.7.1: 1 of 1, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 6.8.0: 1 of 1).

## NEST-THROTTLE-006

Each named throttler in @Throttle() must be an object. A number, a text or a list has no limit or ttl, so the override is ignored. null throws a TypeError while the class is defined. ([source](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 531 checks passed and 49 stayed open. The rule reached a decision in 61 repositories.
- **New projects:** 60 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([MarkNjunge/nest-boilerplate](https://github.com/MarkNjunge/nest-boilerplate/tree/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb) with release 6.7.1: 1 of 1, [aolus-software/clean-nest-prisma-pg](https://github.com/aolus-software/clean-nest-prisma-pg/tree/14a7730285e72555ad71c7ae09aeed52a1ceb721) with release 6.7.1: 1 of 1, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 6.8.0: 1 of 1).

[All rules](../rules.md)

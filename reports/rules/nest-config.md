# Rules for @nestjs/config

This page shows the evidence for each of the 5 rules for `@nestjs/config`. The rules were reviewed for release 12.1.1. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 5 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-CONFIG-001`](#nest-config-001) | Warning | Catches known mistakes, decides in real code | 381 | 12 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-CONFIG-002`](#nest-config-002) | Error | Catches known mistakes, decides in real code | 25 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-CONFIG-003`](#nest-config-003) | Error | Catches known mistakes, decides in real code | 238 | 1 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-CONFIG-004`](#nest-config-004) | Error | Catches known mistakes, decides in real code | 370 | 23 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-CONFIG-005`](#nest-config-005) | Error | Catches known mistakes, decides in real code | 264 | 72 | 0 | 0 | 0 | 6 of 6 |

## NEST-CONFIG-001

When both options are set, @nestjs/config 12.1.1 calls validate and ignores validationSchema without a warning. ([source](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 381 checks passed and 12 stayed open. The rule reached a decision in 155 repositories.
- **New projects:** 36 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.0.1: 1 of 1, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 12.0.1: 1 of 1, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 12.1.1: 1 of 1).

## NEST-CONFIG-002

ConfigModule.forFeature requires a config factory; it reads the factory KEY property, so a missing factory throws a TypeError. ([source](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/create-config-factory.util.ts#L10-L18))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 25 checks passed and 0 stayed open. The rule reached a decision in 6 repositories.
- **New projects:** 8 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.0.1: 3 of 3, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 12.0.1: 3 of 3, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 12.1.1: 3 of 3).

## NEST-CONFIG-003

registerAs requires a config factory; it defines properties on the factory, so a missing factory throws a TypeError. ([source](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 238 checks passed and 1 stayed open. The rule reached a decision in 26 repositories.
- **New projects:** 21 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.0.1: 3 of 3, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 12.0.1: 3 of 3, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 12.1.1: 3 of 3).

## NEST-CONFIG-004

ConfigModule.forRoot() calls every truthy validate value as a function, so another value fails with "options.validate is not a function" when the module is created. ([source](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 370 checks passed and 23 stayed open. The rule reached a decision in 153 repositories.
- **New projects:** 34 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.0.1: 3 of 3, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 12.0.1: 3 of 3, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 12.1.1: 3 of 3).

## NEST-CONFIG-005

ConfigModule.forRoot() reads validationSchema["~standard"].validate when validate is not set. A plain object has no such property, so the module fails with "Cannot read properties of undefined (reading 'validate')". ([source](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 264 checks passed and 72 stayed open. The rule reached a decision in 91 repositories.
- **New projects:** 21 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.0.1: 2 of 2, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 12.0.1: 2 of 2, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 12.1.1: 2 of 2).
- **Not counted:** 3 tries, because forRoot({}) without a validationSchema starts.

[All rules](../rules.md)

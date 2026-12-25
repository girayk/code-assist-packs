# Rules for @mikro-orm/core

This page shows the evidence for each of the 16 rules for `@mikro-orm/core`. The rules were reviewed for release 7.2.15. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 1 |
| Catches known mistakes, decides in real code | 9 |
| Catches known mistakes, no decision in real code | 6 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`MIKRO-001`](#mikro-001) | Error | Catches known mistakes, decides in real code | 39 | 5 | 0 | 0 | 0 | 6 of 6 |
| [`MIKRO-002`](#mikro-002) | Warning | Catches known mistakes, decides in real code | 39 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`MIKRO-003`](#mikro-003) | Error | Catches known mistakes, decides in real code | 83 | 1 | 0 | 0 | 0 | 6 of 6 |
| [`MIKRO-004`](#mikro-004) | Error | Catches known mistakes, decides in real code | 27 | 11 | 0 | 0 | 0 | 6 of 6 |
| [`MIKRO-005`](#mikro-005) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`MIKRO-006`](#mikro-006) | Error | Catches known mistakes, decides in real code | 133 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`MIKRO-007`](#mikro-007) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`MIKRO-008`](#mikro-008) | Error | Catches known mistakes, no decision in real code | 0 | 44 | 0 | 0 | 0 | 6 of 6 |
| [`MIKRO-009`](#mikro-009) | Warning | Catches known mistakes, decides in real code | 24 | 20 | 0 | 0 | 0 | 6 of 6 |
| [`MIKRO-010`](#mikro-010) | Error | Catches known mistakes, no decision in real code | 0 | 4 | 0 | 0 | 0 | 6 of 6 |
| [`MIKRO-011`](#mikro-011) | Warning | Catches known mistakes, decides in real code | 2 | 2 | 0 | 0 | 0 | 6 of 6 |
| [`MIKRO-012`](#mikro-012) | Error | Catches known mistakes, decides in real code | 468 | 545 | 0 | 0 | 0 | 1443 of 1443 |
| [`MIKRO-013`](#mikro-013) | Error | Catches known mistakes, decides in real code | 3 | 17 | 0 | 0 | 0 | 243 of 243 |
| [`MIKRO-014`](#mikro-014) | Error | Catches known mistakes, no decision in real code | 0 | 3 | 0 | 0 | 0 | 243 of 243 |
| [`MIKRO-015`](#mikro-015) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 483 of 483 |
| [`MIKRO-016`](#mikro-016) | Error | Confirmed in real code | 0 | 0 | 109 | 0 | 0 | 912 of 912 |

## MIKRO-001

MikroORM.init() requires an explicit configuration argument. ([source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L263-L272))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 39 checks passed and 5 stayed open. The rule reached a decision in 7 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 6 of 6 caught ([mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 7.1.11: 2 of 2, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 7.2.16: 2 of 2, [milad-codes/nest-booking-service](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) with release 7.2.5: 2 of 2).

## MIKRO-002

The declared Node.js range must overlap the supported range for this release of @mikro-orm/core. ([source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 39 checks passed and 0 stayed open. The rule reached a decision in 28 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 7.1.11: 1 of 1, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 7.2.16: 1 of 1, [milad-codes/nest-booking-service](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) with release 7.2.5: 1 of 1).

## MIKRO-003

defineEntity() reads the entries of properties and throws a TypeError when properties is missing. ([source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/entity/defineEntity.ts#L1561-L1574))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 83 checks passed and 1 stayed open. The rule reached a decision in 12 repositories.
- **New projects:** 36 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 7.1.11: 2 of 2, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 7.2.16: 2 of 2, [milad-codes/nest-booking-service](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) with release 7.2.5: 2 of 2).

## MIKRO-004

RequestContext.create() runs its second argument, so a value that is not a function throws a TypeError. ([source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/RequestContext.ts#L21-L33))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 27 checks passed and 11 stayed open. The rule reached a decision in 6 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 7.1.11: 2 of 2, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 7.2.16: 2 of 2, [milad-codes/nest-booking-service](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) with release 7.2.5: 2 of 2).

## MIKRO-005

MikroORM.initSync was removed in MikroORM 7. ([source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L254-L261))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 7.1.11: 2 of 2, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 7.2.16: 2 of 2, [milad-codes/nest-booking-service](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) with release 7.2.5: 2 of 2).

## MIKRO-006

new EntitySchema() reads its metadata argument and throws a TypeError without it. ([source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/metadata/EntitySchema.ts#L97-L116))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 133 checks passed and 0 stayed open. The rule reached a decision in 16 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 6 of 6 caught ([mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 7.1.11: 2 of 2, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 7.2.16: 2 of 2, [milad-codes/nest-booking-service](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) with release 7.2.5: 2 of 2).

## MIKRO-007

ArrayCollection was removed in MikroORM 7. ([source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L487-L489))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 7.1.11: 2 of 2, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 7.2.16: 2 of 2, [milad-codes/nest-booking-service](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) with release 7.2.5: 2 of 2).

## MIKRO-008

The @mikro-orm/core MikroORM requires an explicit `driver` option; a config without it throws 'No driver specified, please fill in the `driver` option...'. ([source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L556-L560))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 44 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 7.1.11: 2 of 2, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 7.2.16: 2 of 2, [milad-codes/nest-booking-service](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) with release 7.2.5: 2 of 2).

## MIKRO-009

MikroORM.init() throws 'No database specified, please fill in `dbName` or `clientUrl` option' when neither dbName nor clientUrl is set in the options or through the MIKRO_ORM_DB_NAME or MIKRO_ORM_CLIENT_URL environment variable. ([source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L563-L565))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 24 checks passed and 20 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 6 of 6 caught ([mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 7.1.11: 2 of 2, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 7.2.16: 2 of 2, [milad-codes/nest-booking-service](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) with release 7.2.5: 2 of 2).

## MIKRO-010

new MikroORM(options) from @mikro-orm/core validates the configuration immediately and throws 'No driver specified...' when the driver option is missing. ([source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L556-L560))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 4 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 7.1.11: 2 of 2, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 7.2.16: 2 of 2, [milad-codes/nest-booking-service](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) with release 7.2.5: 2 of 2).

## MIKRO-011

new MikroORM(options) throws 'No database specified, please fill in `dbName` or `clientUrl` option' when neither dbName nor clientUrl is set in the options or through the MIKRO_ORM_DB_NAME or MIKRO_ORM_CLIENT_URL environment variable. ([source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L563-L565))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 2 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 7.1.11: 2 of 2, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 7.2.16: 2 of 2, [milad-codes/nest-booking-service](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) with release 7.2.5: 2 of 2).

## MIKRO-012

EntityManager.prepareOptions() throws ValidationError 'Cannot combine `fields` and `exclude` option.' when a find options object sets both. ([source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 468 checks passed and 545 stayed open. The rule reached a decision in 11 repositories.
- **Known mistakes:** 1443 of 1443 caught ([mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 7.1.11: 481 of 481, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 7.2.16: 481 of 481, [milad-codes/nest-booking-service](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) with release 7.2.5: 481 of 481).

## MIKRO-013

em.findAll(entity, options) takes its options as the second argument and throws ValidationError 'Cannot combine `fields` and `exclude` option.' when both are set. ([source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 17 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 243 of 243 caught ([mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 7.1.11: 81 of 81, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 7.2.16: 81 of 81, [milad-codes/nest-booking-service](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) with release 7.2.5: 81 of 81).

## MIKRO-014

em.findByCursor() throws 'Explicit `orderBy` option required' when the options object carries no orderBy (cursor pagination needs a deterministic order). ([source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L1152-L1154))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 3 stayed open. The rule reached no decision.
- **Known mistakes:** 243 of 243 caught ([mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 7.1.11: 81 of 81, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 7.2.16: 81 of 81, [milad-codes/nest-booking-service](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) with release 7.2.5: 81 of 81).

## MIKRO-015

em.persistAndFlush() and em.removeAndFlush() were removed in MikroORM 7; the methods no longer exist on the EntityManager. ([source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L110-L112))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 483 of 483 caught ([mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 7.1.11: 161 of 161, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 7.2.16: 161 of 161, [milad-codes/nest-booking-service](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) with release 7.2.5: 161 of 161).

## MIKRO-016

MikroORM 7 has no decorators in @mikro-orm/core and the driver packages. The import fails, or the decorator is not a function. ([source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L49-L65))

- **Verdict:** Confirmed in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached a decision in 2 repositories.
- **Findings:** 109 right.
- **Known mistakes:** 912 of 912 caught ([mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 7.1.11: 304 of 304, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 7.2.16: 304 of 304, [milad-codes/nest-booking-service](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) with release 7.2.5: 304 of 304).

Every finding with its verdict is listed in [mikro-orm.csv](mikro-orm.csv).

[All rules](../rules.md)

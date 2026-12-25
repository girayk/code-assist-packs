# Rules for @mikro-orm/nestjs

This page shows the evidence for each of the 2 rules for `@mikro-orm/nestjs`. The rules were reviewed for release 7.1.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-MIKRO-001`](#nest-mikro-001) | Error | Catches known mistakes, decides in real code | 4 | 5 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-MIKRO-002`](#nest-mikro-002) | Error | Catches known mistakes, decides in real code | 9 | 28 | 0 | 0 | 0 | 4 of 6 |

## NEST-MIKRO-001

MikroOrmModule.forRoot() requires an explicit configuration argument. ([source](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L57-L60))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4 checks passed and 5 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 9 of 9 caught ([mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 7.0.2: 3 of 3, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 7.1.0: 3 of 3, [milad-codes/nest-booking-service](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) with release 7.1.0: 3 of 3).

## NEST-MIKRO-002

Every entity injected with @InjectRepository() must be registered with MikroOrmModule.forFeature() for the matching context in the owning module scope. ([source](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L83-L119))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 9 checks passed and 28 stayed open. The rule reached a decision in 3 repositories.
- **New projects:** 30 decisions, no findings.
- **Known mistakes:** 4 of 6 caught ([mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 7.0.2: 2 of 2, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 7.1.0: 0 of 2, [milad-codes/nest-booking-service](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) with release 7.1.0: 2 of 2).
- **Missed known mistakes:** 2 stayed open.

[All rules](../rules.md)

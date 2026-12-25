# Rules for @mikro-orm/postgresql

This page shows the evidence for each of the 1 rule for `@mikro-orm/postgresql`. The rules were reviewed for release 7.2.13. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 1 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`MIKRO-PG-001`](#mikro-pg-001) | Warning | Catches known mistakes, decides in real code | 98 | 3 | 0 | 0 | 0 | 3 of 3 |

## MIKRO-PG-001

The PostgreSQL TypeScript signature for MikroORM.init() expects an explicit options argument. ([source](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 98 checks passed and 3 stayed open. The rule reached a decision in 25 repositories.
- **New projects:** 16 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([klerick/nestjs-json-api](https://github.com/klerick/nestjs-json-api/tree/e4de41736a5a177afcffd7307b81208b01bb7a5b) with release 7.1.11: 1 of 1, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 7.2.16: 1 of 1, [milad-codes/nest-booking-service](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) with release 7.2.5: 1 of 1).

[All rules](../rules.md)

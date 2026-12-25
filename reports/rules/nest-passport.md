# Rules for @nestjs/passport

This page shows the evidence for each of the 2 rules for `@nestjs/passport`. The rules were reviewed for release 12.0.2. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 1 |
| Catches known mistakes, no decision in real code | 1 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-PASSPORT-001`](#nest-passport-001) | Error | Catches known mistakes, decides in real code | 5 | 141 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-PASSPORT-002`](#nest-passport-002) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |

## NEST-PASSPORT-001

PassportStrategy() creates a class that extends its argument, so a value that is not a class throws "Class extends value ... is not a constructor or null" while the file is loaded. ([source](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5 checks passed and 141 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 9 of 9 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.0.0: 3 of 3, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 12.0.0: 3 of 3, [secanis/ssl-check-dashboard](https://github.com/secanis/ssl-check-dashboard/tree/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce) with release 12.0.2: 3 of 3).

## NEST-PASSPORT-002

PassportModule.registerAsync reads options.imports and options.useFactory immediately and requires a non-nullish options object. ([source](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport.module.ts#L22-L29))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.0.0: 3 of 3, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 12.0.0: 3 of 3, [secanis/ssl-check-dashboard](https://github.com/secanis/ssl-check-dashboard/tree/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce) with release 12.0.2: 3 of 3).

[All rules](../rules.md)

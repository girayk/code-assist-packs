# Rules for @nestjs/schedule

This page shows the evidence for each of the 3 rules for `@nestjs/schedule`. The rules were reviewed for release 12.0.4. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, no decision in real code | 3 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-SCHED-001`](#nest-sched-001) | Error | Catches known mistakes, no decision in real code | 0 | 70 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-SCHED-002`](#nest-sched-002) | Error | Catches known mistakes, no decision in real code | 0 | 1 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-SCHED-003`](#nest-sched-003) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |

## NEST-SCHED-001

Two active @Cron jobs with the same name stop the startup with "Cron Job with the given name (...) already exists". ([source](https://github.com/nestjs/schedule/blob/3c29c582c4ce17a080d0e9451f64a91c4ccb7cc1/lib/scheduler.orchestrator.ts#L133-L165))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 70 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.0.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.0.4: 2 of 2, [gumilmo/wallet-test-task](https://github.com/gumilmo/wallet-test-task/tree/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326) with release 12.0.4: 2 of 2).

## NEST-SCHED-002

Two active @Interval jobs with the same name stop the startup with "Interval with the given name (...) already exists". ([source](https://github.com/nestjs/schedule/blob/3c29c582c4ce17a080d0e9451f64a91c4ccb7cc1/lib/scheduler.orchestrator.ts#L133-L165))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 1 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.0.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.0.4: 2 of 2, [gumilmo/wallet-test-task](https://github.com/gumilmo/wallet-test-task/tree/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326) with release 12.0.4: 2 of 2).

## NEST-SCHED-003

Two active @Timeout jobs with the same name stop the startup with "Timeout with the given name (...) already exists". ([source](https://github.com/nestjs/schedule/blob/3c29c582c4ce17a080d0e9451f64a91c4ccb7cc1/lib/scheduler.orchestrator.ts#L133-L165))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.0.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.0.4: 2 of 2, [gumilmo/wallet-test-task](https://github.com/gumilmo/wallet-test-task/tree/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326) with release 12.0.4: 2 of 2).

[All rules](../rules.md)

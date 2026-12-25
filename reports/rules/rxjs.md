# Rules for rxjs

This page shows the evidence for each of the 11 rules for `rxjs`. The rules were reviewed for release 7.8.2. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 2 |
| Catches known mistakes, decides in real code | 6 |
| Catches known mistakes, no decision in real code | 3 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`RXJS-001`](#rxjs-001) | Error | Catches known mistakes, decides in real code | 11 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`RXJS-002`](#rxjs-002) | Error | Catches known mistakes, decides in real code | 301 | 2 | 0 | 0 | 0 | 6 of 6 |
| [`RXJS-003`](#rxjs-003) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`RXJS-004`](#rxjs-004) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`RXJS-005`](#rxjs-005) | Error | Catches known mistakes, decides in real code | 527 | 10 | 0 | 0 | 0 | 6 of 6 |
| [`RXJS-006`](#rxjs-006) | Error | Catches known mistakes, decides in real code | 5,250 | 230 | 0 | 0 | 0 | 9 of 9 |
| [`RXJS-007`](#rxjs-007) | Error | Catches known mistakes, decides in real code | 2,380 | 111 | 0 | 0 | 0 | 6 of 6 |
| [`RXJS-008`](#rxjs-008) | Warning | Confirmed in real code | 4,859 | 325 | 11 | 0 | 0 | 3 of 3 |
| [`RXJS-009`](#rxjs-009) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`RXJS-010`](#rxjs-010) | Warning | Catches known mistakes, decides in real code | 11 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`RXJS-011`](#rxjs-011) | Warning | Confirmed in real code | 0 | 51 | 2,523 | 0 | 4 | 3 of 3 |

## RXJS-001

pluck() requires at least one property name. ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/pluck.ts#L89-L93))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 11 checks passed and 0 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 7.8.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 7.8.2: 2 of 2, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 7.8.2: 2 of 2).

## RXJS-002

timeout() requires a timeout duration, date or configuration object. ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 301 checks passed and 2 stayed open. The rule reached a decision in 56 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 7.8.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 7.8.2: 2 of 2, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 7.8.2: 2 of 2).

## RXJS-003

timeoutWith() requires a timeout duration, date or configuration. ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeoutWith.ts#L105-L108))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 7.8.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 7.8.2: 2 of 2, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 7.8.2: 2 of 2).

## RXJS-004

timeoutWith() requires the observable to switch to. ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeoutWith.ts#L99-L103))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 7.8.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 7.8.2: 2 of 2, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 7.8.2: 2 of 2).

## RXJS-005

defer() requires an observable factory. ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 527 checks passed and 10 stayed open. The rule reached a decision in 49 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 7.8.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 7.8.2: 2 of 2, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 7.8.2: 2 of 2).

## RXJS-006

firstValueFrom() requires an observable source. ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5,250 checks passed and 230 stayed open. The rule reached a decision in 106 repositories.
- **New projects:** 51 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 7.8.2: 3 of 3, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 7.8.2: 3 of 3, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 7.8.2: 3 of 3).

## RXJS-007

lastValueFrom() requires an observable source. ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2,380 checks passed and 111 stayed open. The rule reached a decision in 109 repositories.
- **New projects:** 38 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 7.8.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 7.8.2: 2 of 2, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 7.8.2: 2 of 2).

## RXJS-008

throwError() should receive an error factory; passing an error value is deprecated in RxJS 7. ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108))

- **Verdict:** Confirmed in real code.
- **Real code:** 4,859 checks passed and 325 stayed open. The rule reached a decision in 116 repositories.
- **Findings:** 11 right.
- **New projects:** 32 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 7.8.2: 1 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 7.8.2: 1 of 1, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 7.8.2: 1 of 1).

## RXJS-009

RxJS 7.8.2 does not publish an 'rxjs/Rx' entry: the package exports map only lists '.', './ajax', './fetch', './operators', './testing', './webSocket', './internal/*' and './package.json', so importing 'rxjs/Rx' fails module resolution. ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/package.json#L17-L68))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 7.8.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 7.8.2: 2 of 2, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 7.8.2: 2 of 2).

## RXJS-010

ajax() with no argument subscribes with an undefined url and throws TypeError('url is required'). No upstream rejection test asserts this message, so the rule is advisory. ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/ajax/ajax.ts#L310-L314))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 11 checks passed and 0 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 12 of 12 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 7.8.2: 4 of 4, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 7.8.2: 4 of 4, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 7.8.2: 4 of 4).

## RXJS-011

Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory. ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30))

- **Verdict:** Confirmed in real code.
- **Applies from** release 7.2.0 on.
- **Real code:** 0 checks passed and 51 stayed open. The rule reached a decision in 115 repositories.
- **Findings:** 2,523 right, 4 unclear.
- **New projects:** 32 decisions, 32 findings: 32 right.
- **Known mistakes:** 3 of 3 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 7.8.2: 1 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 7.8.2: 1 of 1, [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) with release 7.8.2: 1 of 1).

Every finding with its verdict is listed in [rxjs.csv](rxjs.csv).

[All rules](../rules.md)

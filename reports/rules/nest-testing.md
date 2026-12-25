# Rules for @nestjs/testing

This page shows the evidence for each of the 2 rules for `@nestjs/testing`. The rules were reviewed for release 12.7.2. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-TEST-001`](#nest-test-001) | Error | Catches known mistakes, decides in real code | 200 | 192 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-TEST-002`](#nest-test-002) | Error | Catches known mistakes, decides in real code | 6,431 | 27 | 0 | 0 | 0 | 6 of 6 |

## NEST-TEST-001

A compiled test context can retrieve only static providers with get. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 200 checks passed and 192 stayed open. The rule reached a decision in 26 repositories.
- **New projects:** 24 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 12.3.2: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 12.7.3: 2 of 2).

## NEST-TEST-002

createTestingModule() reads the keys of its metadata and throws a TypeError when it is null or undefined. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 6,431 checks passed and 27 stayed open. The rule reached a decision in 212 repositories.
- **New projects:** 511 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 12.3.2: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 12.7.3: 2 of 2).

[All rules](../rules.md)

# Rules for openapi-react-query

This page shows the evidence for each of the 9 rules for `openapi-react-query`. The rules were reviewed for release 0.5.4. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 9 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`OPENAPI-RQ-001`](#openapi-rq-001) | Error | Catches known mistakes, decides in real code | 9 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`OPENAPI-RQ-002`](#openapi-rq-002) | Warning | Catches known mistakes, decides in real code | 188 | 10 | 0 | 0 | 0 | 6 of 6 |
| [`OPENAPI-RQ-003`](#openapi-rq-003) | Warning | Catches known mistakes, decides in real code | 15 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`OPENAPI-RQ-004`](#openapi-rq-004) | Warning | Catches known mistakes, decides in real code | 1 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`OPENAPI-RQ-005`](#openapi-rq-005) | Warning | Catches known mistakes, decides in real code | 166 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`OPENAPI-RQ-006`](#openapi-rq-006) | Warning | Catches known mistakes, decides in real code | 83 | 1 | 0 | 0 | 0 | 6 of 6 |
| [`OPENAPI-RQ-007`](#openapi-rq-007) | Error | Catches known mistakes, decides in real code | 1 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`OPENAPI-RQ-008`](#openapi-rq-008) | Warning | Catches known mistakes, decides in real code | 83 | 1 | 0 | 0 | 0 | 12 of 12 |
| [`OPENAPI-RQ-009`](#openapi-rq-009) | Warning | Catches known mistakes, decides in real code | 165 | 1 | 0 | 0 | 0 | 12 of 12 |

## OPENAPI-RQ-001

createClient() requires the openapi-fetch client it should wrap for TanStack Query. ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L191-L195))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 9 checks passed and 0 stayed open. The rule reached a decision in 7 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 0.5.4: 3 of 3, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 0.5.0: 3 of 3, [treadmill-tb/treadmill](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) with release 0.5.4: 3 of 3).

## OPENAPI-RQ-002

useQuery() takes the HTTP method as its first positional argument; the wrapper reads it from the call arguments, uppercases it to pick the fetch-client method and keeps the literal in the query key. ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L223-L224))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 188 checks passed and 10 stayed open. The rule reached a decision in 4 repositories.
- **New projects:** 60 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 0.5.4: 2 of 2, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 0.5.0: 2 of 2, [treadmill-tb/treadmill](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) with release 0.5.4: 2 of 2).

## OPENAPI-RQ-003

useSuspenseQuery() takes the HTTP method as its first positional argument before the schema path, exactly like useQuery(). ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L225-L226))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 15 checks passed and 0 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 6 of 6 caught ([tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 0.5.4: 2 of 2, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 0.5.0: 2 of 2, [treadmill-tb/treadmill](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) with release 0.5.4: 2 of 2).

## OPENAPI-RQ-004

useInfiniteQuery() takes the HTTP method as its first positional argument; the wrapper builds the query key from that literal and passes it as [method, path, init]. ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L227-L229))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 0.5.4: 2 of 2, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 0.5.0: 2 of 2, [treadmill-tb/treadmill](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) with release 0.5.4: 2 of 2).

## OPENAPI-RQ-005

useMutation() takes the HTTP method as its first positional argument and builds mutationKey [method, path] from it. ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L259-L260))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 166 checks passed and 0 stayed open. The rule reached a decision in 4 repositories.
- **New projects:** 18 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 0.5.4: 2 of 2, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 0.5.0: 2 of 2, [treadmill-tb/treadmill](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) with release 0.5.4: 2 of 2).

## OPENAPI-RQ-006

queryOptions() takes the HTTP method as its first positional argument; it becomes the first element of the generated queryKey [method, path, init?]. ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L211-L219))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 83 checks passed and 1 stayed open. The rule reached a decision in 4 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 0.5.4: 2 of 2, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 0.5.0: 2 of 2, [treadmill-tb/treadmill](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) with release 0.5.4: 2 of 2).

## OPENAPI-RQ-007

useInfiniteQuery() reads pageParamName from its fourth argument and throws a TypeError while rendering when it is null or undefined. ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L228-L228))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 9 of 9 caught ([tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 0.5.4: 3 of 3, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 0.5.0: 3 of 3, [treadmill-tb/treadmill](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) with release 0.5.4: 3 of 3).

## OPENAPI-RQ-008

queryOptions() spreads the trailing options object last, so a queryKey or queryFn inside it silently replaces the generated key/fetcher and breaks the [method, path, init] key contract the fetcher destructures. ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L211-L219))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 83 checks passed and 1 stayed open. The rule reached a decision in 4 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 0.5.4: 4 of 4, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 0.5.0: 4 of 4, [treadmill-tb/treadmill](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) with release 0.5.4: 4 of 4).

## OPENAPI-RQ-009

useMutation() spreads its options object after the generated mutationKey/mutationFn, so mutationFn or mutationKey in that object silently replaces the wrapper's fetcher and key. ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L259-L276))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 165 checks passed and 1 stayed open. The rule reached a decision in 4 repositories.
- **New projects:** 18 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 0.5.4: 4 of 4, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 0.5.0: 4 of 4, [treadmill-tb/treadmill](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) with release 0.5.4: 4 of 4).

[All rules](../rules.md)

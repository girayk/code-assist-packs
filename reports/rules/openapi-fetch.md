# Rules for openapi-fetch

This page shows the evidence for each of the 11 rules for `openapi-fetch`. The rules were reviewed for release 0.17.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 1 |
| Catches known mistakes, decides in real code | 8 |
| Catches known mistakes, no decision in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`OPENAPI-FETCH-001`](#openapi-fetch-001) | Error | Catches known mistakes, decides in real code | 4 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`OPENAPI-FETCH-002`](#openapi-fetch-002) | Error | Catches known mistakes, decides in real code | 3 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`OPENAPI-FETCH-003`](#openapi-fetch-003) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`OPENAPI-FETCH-004`](#openapi-fetch-004) | Warning | Confirmed in real code | 1,895 | 0 | 0 | 0 | 0 | 72 of 72 |
| [`OPENAPI-FETCH-005`](#openapi-fetch-005) | Warning | Catches known mistakes, decides in real code | 25 | 30 | 0 | 0 | 0 | 9 of 9 |
| [`OPENAPI-FETCH-006`](#openapi-fetch-006) | Warning | Catches known mistakes, decides in real code | 5 | 19 | 0 | 0 | 0 | 9 of 9 |
| [`OPENAPI-FETCH-007`](#openapi-fetch-007) | Warning | Catches known mistakes, decides in real code | 9 | 16 | 0 | 0 | 0 | 9 of 9 |
| [`OPENAPI-FETCH-008`](#openapi-fetch-008) | Warning | Catches known mistakes, decides in real code | 73 | 9 | 0 | 0 | 0 | 9 of 9 |
| [`OPENAPI-FETCH-009`](#openapi-fetch-009) | Warning | Catches known mistakes, decides in real code | 32 | 10 | 0 | 0 | 0 | 18 of 18 |
| [`OPENAPI-FETCH-010`](#openapi-fetch-010) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 15 of 15 |
| [`OPENAPI-FETCH-011`](#openapi-fetch-011) | Error | Catches known mistakes, decides in real code | 1 | 2 | 0 | 0 | 0 | 3 of 3 |

## OPENAPI-FETCH-001

wrapAsPathBasedClient() requires the openapi-fetch client it should wrap. ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L386-L388))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4 checks passed and 0 stayed open. The rule reached a decision in 4 repositories.
- **Known mistakes:** 6 of 6 caught ([tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 0.17.0: 2 of 2, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 0.17.0: 2 of 2, [treadmill-tb/treadmill](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) with release 0.17.0: 2 of 2).

## OPENAPI-FETCH-002

createFinalURL() requires an options object that provides the base URL and serializers. ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L639-L641))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 0 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 6 of 6 caught ([tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 0.17.0: 2 of 2, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 0.17.0: 2 of 2, [treadmill-tb/treadmill](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) with release 0.17.0: 2 of 2).

## OPENAPI-FETCH-003

removeTrailingSlash() requires a URL string. ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L684-L688))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 0.17.0: 2 of 2, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 0.17.0: 2 of 2, [treadmill-tb/treadmill](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) with release 0.17.0: 2 of 2).

## OPENAPI-FETCH-004

openapi-fetch request methods (GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS, TRACE) are async wrappers around coreFetch and resolve to { data, error, response }; a discarded call never observes the result. ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312))

- **Verdict:** Confirmed in real code.
- **Real code:** 1,895 checks passed and 0 stayed open. The rule reached a decision in 39 repositories.
- **New projects:** 42 decisions, 10 findings: 10 right.
- **Known mistakes:** 72 of 72 caught ([tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 0.17.0: 24 of 24, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 0.17.0: 24 of 24, [treadmill-tb/treadmill](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) with release 0.17.0: 24 of 24).

## OPENAPI-FETCH-005

The createClient fetch option must be a function (a fetch-compatible implementation or a test spy); coreFetch calls it for every request. ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 25 checks passed and 30 stayed open. The rule reached a decision in 20 repositories.
- **Known mistakes:** 9 of 9 caught ([tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 0.17.0: 3 of 3, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 0.17.0: 3 of 3, [treadmill-tb/treadmill](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) with release 0.17.0: 3 of 3).

## OPENAPI-FETCH-006

bodySerializer must be a function (body, headers) => any; coreFetch calls it for every request that defines a body. ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5 checks passed and 19 stayed open. The rule reached a decision in 5 repositories.
- **Known mistakes:** 9 of 9 caught ([tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 0.17.0: 3 of 3, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 0.17.0: 3 of 3, [treadmill-tb/treadmill](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) with release 0.17.0: 3 of 3).

## OPENAPI-FETCH-007

querySerializer must be a serializer function or a QuerySerializerOptions object ({ array, object, allowReserved }); any other value is passed to createQuerySerializer() and silently ignored. ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 9 checks passed and 16 stayed open. The rule reached a decision in 7 repositories.
- **Known mistakes:** 9 of 9 caught ([tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 0.17.0: 3 of 3, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 0.17.0: 3 of 3, [treadmill-tb/treadmill](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) with release 0.17.0: 3 of 3).

## OPENAPI-FETCH-008

createClient() takes a single options object; any other value is spread into an empty object, so a URL string passed as the first argument is silently dropped and baseUrl stays empty. ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 73 checks passed and 9 stayed open. The rule reached a decision in 52 repositories.
- **New projects:** 9 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 0.17.0: 3 of 3, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 0.17.0: 3 of 3, [treadmill-tb/treadmill](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) with release 0.17.0: 3 of 3).

## OPENAPI-FETCH-009

client.use() requires a middleware object with at least one of onRequest, onResponse or onError; any other value that is not falsy makes use() throw (Middleware must be an object with one of onRequest(), onResponse() or onError()). ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L314-L324))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 32 checks passed and 10 stayed open. The rule reached a decision in 24 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 18 of 18 caught ([tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 0.17.0: 6 of 6, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 0.17.0: 6 of 6, [treadmill-tb/treadmill](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) with release 0.17.0: 6 of 6).

## OPENAPI-FETCH-010

A path-based client resolves every property through the Proxy URL forwarder, so use() and eject() on the object returned by createPathBasedClient()/wrapAsPathBasedClient() are not the middleware API and fail at runtime. ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L374-L405))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 0.17.0: 5 of 5, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 0.17.0: 5 of 5, [treadmill-tb/treadmill](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) with release 0.17.0: 5 of 5).

## OPENAPI-FETCH-011

serializePrimitiveParam() throws (Deeply-nested arrays/objects aren't supported) when the value is an object; only primitives and null/undefined are accepted. ([source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L422-L432))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 2 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 3 of 3 caught ([tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 0.17.0: 1 of 1, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 0.17.0: 1 of 1, [treadmill-tb/treadmill](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) with release 0.17.0: 1 of 1).

[All rules](../rules.md)

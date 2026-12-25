# Rules for valibot

This page shows the evidence for each of the 17 rules for `valibot`. The rules were reviewed for release 1.6.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 1 |
| Catches known mistakes, decides in real code | 8 |
| Catches known mistakes, no decision in real code | 8 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`VALIBOT-001`](#valibot-001) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`VALIBOT-002`](#valibot-002) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`VALIBOT-003`](#valibot-003) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`VALIBOT-004`](#valibot-004) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 15 of 15 |
| [`VALIBOT-005`](#valibot-005) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 57 of 57 |
| [`VALIBOT-006`](#valibot-006) | Error | Catches known mistakes, no decision in real code | 0 | 3,164 | 0 | 0 | 0 | 24 of 24 |
| [`VALIBOT-007`](#valibot-007) | Warning | Catches known mistakes, no decision in real code | 0 | 4,619 | 0 | 0 | 0 | 3 of 3 |
| [`VALIBOT-008`](#valibot-008) | Warning | Catches known mistakes, decides in real code | 26 | 4,593 | 0 | 0 | 0 | 3 of 3 |
| [`VALIBOT-009`](#valibot-009) | Warning | Catches known mistakes, decides in real code | 8 | 322 | 0 | 0 | 0 | 3 of 3 |
| [`VALIBOT-010`](#valibot-010) | Warning | Catches known mistakes, decides in real code | 1,696 | 133 | 0 | 0 | 0 | 54 of 54 |
| [`VALIBOT-011`](#valibot-011) | Error | Catches known mistakes, decides in real code | 1,375 | 404 | 0 | 0 | 0 | 21 of 21 |
| [`VALIBOT-012`](#valibot-012) | Warning | Catches known mistakes, decides in real code | 35 | 13 | 0 | 0 | 0 | 6 of 6 |
| [`VALIBOT-013`](#valibot-013) | Warning | Catches known mistakes, decides in real code | 474 | 87 | 0 | 0 | 0 | 6 of 6 |
| [`VALIBOT-014`](#valibot-014) | Warning | Catches known mistakes, decides in real code | 45 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`VALIBOT-015`](#valibot-015) | Warning | Confirmed in real code | 0 | 8,216 | 1 | 0 | 0 | 72 of 72 |
| [`VALIBOT-016`](#valibot-016) | Warning | Catches known mistakes, decides in real code | 5,841 | 166 | 0 | 0 | 0 | 24 of 24 |
| [`VALIBOT-017`](#valibot-017) | Warning | Catches known mistakes, no decision in real code | 0 | 252 | 0 | 0 | 0 | 57 of 57 |

## VALIBOT-001

coerce() was removed when the array-of-actions API was dropped; valibot 1.6.0 exports no coerce, so v.coerce(...) throws a TypeError at runtime. ([source](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/website/src/routes/guides/(migration)/migrate-to-v0.31.0/index.mdx#L156-L169))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 1.5.0: 2 of 2, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 1.6.0: 2 of 2, [git-bug/git-bug](https://github.com/git-bug/git-bug/tree/890105628b776b45c226852c292981493d37c1d4) with release 1.5.0: 2 of 2).

## VALIBOT-002

merge() was removed because there are four object schemas; valibot 1.6.0 exports no merge, so v.merge([...]) throws a TypeError at runtime. ([source](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/website/src/routes/guides/(migration)/migrate-to-v0.31.0/index.mdx#L121-L137))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 1.5.0: 2 of 2, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 1.6.0: 2 of 2, [git-bug/git-bug](https://github.com/git-bug/git-bug/tree/890105628b776b45c226852c292981493d37c1d4) with release 1.5.0: 2 of 2).

## VALIBOT-003

special() and specialAsync() were renamed; valibot 1.6.0 exports neither, so calling them throws a TypeError at runtime. ([source](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/website/src/routes/guides/(migration)/migrate-to-v0.31.0/index.mdx#L74-L75))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 1.5.0: 3 of 3, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 1.6.0: 3 of 3, [git-bug/git-bug](https://github.com/git-bug/git-bug/tree/890105628b776b45c226852c292981493d37c1d4) with release 1.5.0: 3 of 3).

## VALIBOT-004

toCustom(), toTrimmed(), toTrimmedStart() and toTrimmedEnd() were renamed; valibot 1.6.0 exports none of them, so calling them throws a TypeError at runtime. ([source](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/website/src/routes/guides/(migration)/migrate-to-v0.31.0/index.mdx#L81-L84))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 1.5.0: 5 of 5, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 1.6.0: 5 of 5, [git-bug/git-bug](https://github.com/git-bug/git-bug/tree/890105628b776b45c226852c292981493d37c1d4) with release 1.5.0: 5 of 5).

## VALIBOT-005

The synchronous *Async primitive schemas were removed; valibot 1.6.0 exports only the sync names, so e.g. v.stringAsync() throws a TypeError at runtime. ([source](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/website/src/routes/guides/(migration)/migrate-to-v0.31.0/index.mdx#L52-L85))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 57 of 57 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 1.5.0: 19 of 19, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 1.6.0: 19 of 19, [git-bug/git-bug](https://github.com/git-bug/git-bug/tree/890105628b776b45c226852c292981493d37c1d4) with release 1.5.0: 19 of 19).

## VALIBOT-006

parse, safeParse, assert, is and their async variants call schema['~run'](...) on argument 1. A plain object of entries, a string or a missing schema has no ~run method, so the call throws (or rejects with) a TypeError such as schema.~run is not a function. ([source](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 3,164 stayed open. The rule reached no decision.
- **Known mistakes:** 24 of 24 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 1.5.0: 8 of 8, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 1.6.0: 8 of 8, [git-bug/git-bug](https://github.com/git-bug/git-bug/tree/890105628b776b45c226852c292981493d37c1d4) with release 1.5.0: 8 of 8).

## VALIBOT-007

pipe(schema, ...actions) copies the first argument and stores it as pipe[0]; the first argument must be a Valibot schema object with the internal ~run method. ([source](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 4,619 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 1.5.0: 1 of 1, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 1.6.0: 1 of 1, [git-bug/git-bug](https://github.com/git-bug/git-bug/tree/890105628b776b45c226852c292981493d37c1d4) with release 1.5.0: 1 of 1).

## VALIBOT-008

pipe() reads item.kind and item['~run'] for every item after the schema, so each argument must be a schema, action or transformation object; an omitted item list is allowed. ([source](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 26 checks passed and 4,593 stayed open. The rule reached a decision in 6 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 1.5.0: 1 of 1, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 1.6.0: 1 of 1, [git-bug/git-bug](https://github.com/git-bug/git-bug/tree/890105628b776b45c226852c292981493d37c1d4) with release 1.5.0: 1 of 1).

## VALIBOT-009

regex(requirement) calls requirement.test(value) for every typed string. A pattern string has no test method: the schema is created, but the first string that it parses throws TypeError: this.requirement.test is not a function. ([source](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 8 checks passed and 322 stayed open. The rule reached a decision in 5 repositories.
- **Known mistakes:** 3 of 3 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 1.5.0: 1 of 1, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 1.6.0: 1 of 1, [git-bug/git-bug](https://github.com/git-bug/git-bug/tree/890105628b776b45c226852c292981493d37c1d4) with release 1.5.0: 1 of 1).

## VALIBOT-010

These length, byte, size and count actions compare the measured value with argument 1. The min and max actions convert a numeric string, but a missing value never fails the check, and length, bytes, entries, graphemes, codePoints and size use !== and reject every input. ([source](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,696 checks passed and 133 stayed open. The rule reached a decision in 73 repositories.
- **New projects:** 50 decisions, no findings.
- **Known mistakes:** 54 of 54 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 1.5.0: 18 of 18, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 1.6.0: 18 of 18, [git-bug/git-bug](https://github.com/git-bug/git-bug/tree/890105628b776b45c226852c292981493d37c1d4) with release 1.5.0: 18 of 18).

## VALIBOT-011

union, unionAsync, intersect, intersectAsync and picklist call options.map() on argument 1 when the schema is created. A string, a number, null or a missing argument throws a TypeError such as options.map is not a function. ([source](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,375 checks passed and 404 stayed open. The rule reached a decision in 71 repositories.
- **New projects:** 19 decisions, no findings.
- **Known mistakes:** 21 of 21 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 1.5.0: 7 of 7, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 1.6.0: 7 of 7, [git-bug/git-bug](https://github.com/git-bug/git-bug/tree/890105628b776b45c226852c292981493d37c1d4) with release 1.5.0: 7 of 7).

## VALIBOT-012

enum_(enum__) reads the options from the keys of a TypeScript enum or a const object. A missing value, null or a number has no options, so the schema rejects every input. An array works at runtime, but its type is not accepted. ([source](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/enum/enum.ts#L120-L134))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 35 checks passed and 13 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 6 of 6 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 1.5.0: 2 of 2, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 1.6.0: 2 of 2, [git-bug/git-bug](https://github.com/git-bug/git-bug/tree/890105628b776b45c226852c292981493d37c1d4) with release 1.5.0: 2 of 2).

## VALIBOT-013

transform(operation) and check(requirement) call argument 1 with the pipeline value. A value that is not a function does not fail when the schema is created; the first valid input throws a TypeError such as this.operation is not a function. ([source](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 474 checks passed and 87 stayed open. The rule reached a decision in 61 repositories.
- **New projects:** 37 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 1.5.0: 2 of 2, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 1.6.0: 2 of 2, [git-bug/git-bug](https://github.com/git-bug/git-bug/tree/890105628b776b45c226852c292981493d37c1d4) with release 1.5.0: 2 of 2).

## VALIBOT-014

parseAsync and safeParseAsync are async functions returning a promise; a bare statement discards the result and leaves a rejection unhandled. ([source](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parseAsync.ts#L21-L38))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 45 checks passed and 0 stayed open. The rule reached a decision in 10 repositories.
- **Known mistakes:** 6 of 6 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 1.5.0: 2 of 2, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 1.6.0: 2 of 2, [git-bug/git-bug](https://github.com/git-bug/git-bug/tree/890105628b776b45c226852c292981493d37c1d4) with release 1.5.0: 2 of 2).

## VALIBOT-015

These factories call the ~run method of argument 1 (item, wrapped, key or value) when they parse a value, so a plain object of entries is not a schema. optional, nullable, nullish, exactOptional and undefinedable throw at once for a missing or null argument. ([source](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101))

- **Verdict:** Confirmed in real code.
- **Real code:** 0 checks passed and 8,216 stayed open. The rule reached a decision in 1 repository.
- **Findings:** 1 right.
- **Known mistakes:** 72 of 72 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 1.5.0: 24 of 24, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 1.6.0: 24 of 24, [git-bug/git-bug](https://github.com/git-bug/git-bug/tree/890105628b776b45c226852c292981493d37c1d4) with release 1.5.0: 24 of 24).

## VALIBOT-016

The object family reads its keys from the entries object. An array gives the index keys "0", "1" and so on, and a missing or simple value gives no keys or throws at the first parse, so the schema does not describe the intended object. ([source](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5,841 checks passed and 166 stayed open. The rule reached a decision in 110 repositories.
- **New projects:** 156 decisions, no findings.
- **Known mistakes:** 24 of 24 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 1.5.0: 8 of 8, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 1.6.0: 8 of 8, [git-bug/git-bug](https://github.com/git-bug/git-bug/tree/890105628b776b45c226852c292981493d37c1d4) with release 1.5.0: 8 of 8).

## VALIBOT-017

Schema helpers such as parser, partial, omit, fallback and getDefault expect a Valibot schema as argument 1. With another value most of them return at once and the result fails later or validates nothing. ([source](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/partial/partial.ts#L280-L298))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 252 stayed open. The rule reached no decision.
- **Known mistakes:** 57 of 57 caught ([Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall/tree/0de07fee73c242a5e7b437bc7f766b0447f697db) with release 1.5.0: 19 of 19, [yamadashy/repomix](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) with release 1.6.0: 19 of 19, [git-bug/git-bug](https://github.com/git-bug/git-bug/tree/890105628b776b45c226852c292981493d37c1d4) with release 1.5.0: 19 of 19).

Every finding with its verdict is listed in [valibot.csv](valibot.csv).

[All rules](../rules.md)

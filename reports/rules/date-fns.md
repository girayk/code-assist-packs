# Rules for date-fns

This page shows the evidence for each of the 16 rules for `date-fns`. The rules were reviewed for release 4.4.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 8 |
| Catches known mistakes, no decision in real code | 8 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`DATEFNS-001`](#datefns-001) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`DATEFNS-002`](#datefns-002) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`DATEFNS-003`](#datefns-003) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`DATEFNS-004`](#datefns-004) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`DATEFNS-005`](#datefns-005) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 15 of 15 |
| [`DATEFNS-006`](#datefns-006) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 18 of 18 |
| [`DATEFNS-007`](#datefns-007) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 15 of 15 |
| [`DATEFNS-008`](#datefns-008) | Error | Catches known mistakes, decides in real code | 741 | 1,632 | 0 | 0 | 0 | 15 of 15 |
| [`DATEFNS-009`](#datefns-009) | Error | Catches known mistakes, decides in real code | 23 | 633 | 0 | 0 | 0 | 12 of 12 |
| [`DATEFNS-010`](#datefns-010) | Warning | Catches known mistakes, decides in real code | 296 | 336 | 0 | 0 | 0 | 6 of 6 |
| [`DATEFNS-011`](#datefns-011) | Warning | Catches known mistakes, decides in real code | 51 | 27 | 0 | 0 | 0 | 3 of 3 |
| [`DATEFNS-012`](#datefns-012) | Warning | Catches known mistakes, decides in real code | 1 | 48 | 0 | 0 | 0 | 6 of 6 |
| [`DATEFNS-013`](#datefns-013) | Warning | Catches known mistakes, decides in real code | 1 | 15 | 0 | 0 | 0 | 6 of 6 |
| [`DATEFNS-014`](#datefns-014) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`DATEFNS-015`](#datefns-015) | Error | Catches known mistakes, decides in real code | 50 | 206 | 0 | 0 | 0 | 6 of 6 |
| [`DATEFNS-016`](#datefns-016) | Warning | Catches known mistakes, decides in real code | 6 | 9 | 0 | 0 | 0 | 3 of 3 |

## DATEFNS-001

date-fns 4.4.0 publishes a flat exports map with no './esm' subpath (the v2 esm layout was replaced in v3), so 'date-fns/esm' cannot be resolved: Node fails with ERR_PACKAGE_PATH_NOT_EXPORTED and bundlers fail the build. ([source](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/package.json#L15-L26))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.1.0: 3 of 3, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.4.0: 3 of 3, [howion/anatolia-19th](https://github.com/howion/anatolia-19th/tree/8e148643f4b9bab6e7d9706fe197b71c89859b72) with release 4.4.0: 3 of 3).

## DATEFNS-002

The v2 FP subpath 'date-fns/esm/fp' is not in the 4.4.0 exports map, so it cannot be resolved: Node fails with ERR_PACKAGE_PATH_NOT_EXPORTED and bundlers fail the build. The curried variants are exposed only at 'date-fns/fp' and 'date-fns/fp/&lt;fn>'. ([source](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/CHANGELOG.md#L281-L285))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.1.0: 2 of 2, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.4.0: 2 of 2, [howion/anatolia-19th](https://github.com/howion/anatolia-19th/tree/8e148643f4b9bab6e7d9706fe197b71c89859b72) with release 4.4.0: 2 of 2).

## DATEFNS-003

date-fns 4.4.0 has no 'date-fns/tz' subpath, so the import cannot be resolved: Node fails with ERR_PACKAGE_PATH_NOT_EXPORTED and bundlers fail the build. Time-zone support ships in the separate '@date-fns/tz' package (tz, TZDate, TZDateMini). ([source](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/docs/timeZones.md#L1-L8))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.1.0: 2 of 2, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.4.0: 2 of 2, [howion/anatolia-19th](https://github.com/howion/anatolia-19th/tree/8e148643f4b9bab6e7d9706fe197b71c89859b72) with release 4.4.0: 2 of 2).

## DATEFNS-004

date-fns 4.4.0 has no 'date-fns/utc' subpath, so the import cannot be resolved: Node fails with ERR_PACKAGE_PATH_NOT_EXPORTED and bundlers fail the build. UTCDate and UTCDateMini ship in the separate '@date-fns/utc' package. ([source](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/utc/README.md#L1-L10))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.1.0: 2 of 2, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.4.0: 2 of 2, [howion/anatolia-19th](https://github.com/howion/anatolia-19th/tree/8e148643f4b9bab6e7d9706fe197b71c89859b72) with release 4.4.0: 2 of 2).

## DATEFNS-005

distanceInWords, distanceInWordsStrict and distanceInWordsToNow were renamed in v2 to formatDistance, formatDistanceStrict and formatDistanceToNow; the first two also swapped their date arguments. 4.4.0 does not export the old names: ESM and bundlers reject the named import, and a call through a namespace or CommonJS throws TypeError 'is not a function'. ([source](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/CHANGELOG.md#L1422-L1430))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.1.0: 5 of 5, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.4.0: 5 of 5, [howion/anatolia-19th](https://github.com/howion/anatolia-19th/tree/8e148643f4b9bab6e7d9706fe197b71c89859b72) with release 4.4.0: 5 of 5).

## DATEFNS-006

The pre-v2 range helpers were renamed to areIntervalsOverlapping, eachDayOfInterval, getOverlappingDaysInIntervals and isWithinInterval, and now take an { start, end } interval object instead of two date arguments. 4.4.0 does not export the old names: ESM and bundlers reject the named import, and a call through a namespace or CommonJS throws TypeError 'is not a function'. ([source](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/CHANGELOG.md#L1355-L1370))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 18 of 18 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.1.0: 6 of 6, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.4.0: 6 of 6, [howion/anatolia-19th](https://github.com/howion/anatolia-19th/tree/8e148643f4b9bab6e7d9706fe197b71c89859b72) with release 4.4.0: 6 of 6).

## DATEFNS-007

'ISO year' helpers were renamed to 'ISO week year' helpers in v2: addISOWeekYears, subISOWeekYears, setISOWeekYear, lastDayOfISOWeekYear. 4.4.0 does not export the old names: ESM and bundlers reject the named import, and a call through a namespace or CommonJS throws TypeError 'is not a function'. ([source](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/CHANGELOG.md#L1339-L1348))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.1.0: 5 of 5, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.4.0: 5 of 5, [howion/anatolia-19th](https://github.com/howion/anatolia-19th/tree/8e148643f4b9bab6e7d9706fe197b71c89859b72) with release 4.4.0: 5 of 5).

## DATEFNS-008

format(date, formatStr, options) checks the date and then calls formatStr.match(...).map(...). A missing, null or empty format string throws TypeError ('Cannot read properties of undefined (reading 'match')'), and so does a value of another type ('formatStr.match is not a function'). The second argument has been required since v2. ([source](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 741 checks passed and 1,632 stayed open. The rule reached a decision in 105 repositories.
- **New projects:** 44 decisions, no findings.
- **Known mistakes:** 15 of 15 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.1.0: 5 of 5, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.4.0: 5 of 5, [howion/anatolia-19th](https://github.com/howion/anatolia-19th/tree/8e148643f4b9bab6e7d9706fe197b71c89859b72) with release 4.4.0: 5 of 5).

## DATEFNS-009

parseISO(dateStr, options) hands its first argument straight to splitDateString(), which calls dateStr.split(). A missing, null or non-string value, such as a timestamp or a Date, throws TypeError. A string that is not ISO 8601, also an empty one, returns Invalid Date. ([source](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 23 checks passed and 633 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 12 of 12 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.1.0: 4 of 4, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.4.0: 4 of 4, [howion/anatolia-19th](https://github.com/howion/anatolia-19th/tree/8e148643f4b9bab6e7d9706fe197b71c89859b72) with release 4.4.0: 4 of 4).

## DATEFNS-010

addDays(date, amount, options) returns an Invalid Date as soon as isNaN(amount) is true, so a missing amount or a text without a number silently produces Invalid Date. null counts as 0, and a numeric text is joined to the day number: '3' moves January 2 to January 23. Since v3 the functions no longer check the number of arguments. ([source](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 296 checks passed and 336 stayed open. The rule reached a decision in 55 repositories.
- **New projects:** 9 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.1.0: 2 of 2, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.4.0: 2 of 2, [howion/anatolia-19th](https://github.com/howion/anatolia-19th/tree/8e148643f4b9bab6e7d9706fe197b71c89859b72) with release 4.4.0: 2 of 2).

## DATEFNS-011

parse(dateStr, formatStr, referenceDate, options) starts from referenceDate and overrides only the tokens present in formatStr. With no reference date, toDate(referenceDate) is Invalid Date, so parse returns Invalid Date also for a correct input. null counts as 1970-01-01, so the missing fields come from that date. ([source](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 51 checks passed and 27 stayed open. The rule reached a decision in 24 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.1.0: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.4.0: 1 of 1, [howion/anatolia-19th](https://github.com/howion/anatolia-19th/tree/8e148643f4b9bab6e7d9706fe197b71c89859b72) with release 4.4.0: 1 of 1).

## DATEFNS-012

eachDayOfInterval({ start, end }, options) reads interval.start and interval.end through normalizeInterval(). A missing bound becomes Invalid Date and the loop never runs, so the call silently yields [] instead of an error. A null bound counts as 1970-01-01, and a call without an interval throws TypeError. ([source](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/eachDayOfInterval/index.ts#L60-L89))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 48 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.1.0: 2 of 2, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.4.0: 2 of 2, [howion/anatolia-19th](https://github.com/howion/anatolia-19th/tree/8e148643f4b9bab6e7d9706fe197b71c89859b72) with release 4.4.0: 2 of 2).

## DATEFNS-013

intervalToDuration({ start, end }, options) reads interval.start and interval.end via normalizeInterval(). A missing bound becomes Invalid Date and the result is an empty Duration instead of an error. A null bound counts as 1970-01-01 and gives a wrong Duration. A call without an interval throws TypeError. ([source](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/intervalToDuration/index.ts#L37-L42))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 15 stayed open. The rule reached a decision in 1 repository.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.1.0: 2 of 2, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.4.0: 2 of 2, [howion/anatolia-19th](https://github.com/howion/anatolia-19th/tree/8e148643f4b9bab6e7d9706fe197b71c89859b72) with release 4.4.0: 2 of 2).

## DATEFNS-014

interval(start, end, options) throws TypeError('End date is invalid') when the second argument normalizes to an invalid date, including when it is omitted. null is not rejected: it counts as 1970-01-01. Use interval() instead of hand-written { start, end } objects so bad bounds fail at the call site. ([source](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/interval/index.ts#L50-L71))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.1.0: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.4.0: 1 of 1, [howion/anatolia-19th](https://github.com/howion/anatolia-19th/tree/8e148643f4b9bab6e7d9706fe197b71c89859b72) with release 4.4.0: 1 of 1).

## DATEFNS-015

formatDistanceToNow(date, options) delegates to formatDistance(date, constructNow(date), options). With a missing or undefined date the comparison is NaN and formatDistance throws RangeError('Invalid time value'). null does not throw, it counts as 1970-01-01. ([source](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 50 checks passed and 206 stayed open. The rule reached a decision in 34 repositories.
- **New projects:** 10 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.1.0: 2 of 2, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.4.0: 2 of 2, [howion/anatolia-19th](https://github.com/howion/anatolia-19th/tree/8e148643f4b9bab6e7d9706fe197b71c89859b72) with release 4.4.0: 2 of 2).
- **Not counted:** 3 tries, because formatDistanceToNow() accepts a number as a date.

## DATEFNS-016

isMatch(dateStr, formatStr, options) is isValid(parse(dateStr, formatStr, new Date(), options)). With an absent or empty pattern parse returns Invalid Date (or the reference date), so the call silently answers false/true instead of failing. ([source](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/isMatch/index.ts#L304-L310))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 6 checks passed and 9 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.1.0: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.4.0: 1 of 1, [howion/anatolia-19th](https://github.com/howion/anatolia-19th/tree/8e148643f4b9bab6e7d9706fe197b71c89859b72) with release 4.4.0: 1 of 1).

[All rules](../rules.md)

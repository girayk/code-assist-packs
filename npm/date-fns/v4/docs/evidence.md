# date-fns v4 - evidence ledger

Pinned package: `date-fns@4.4.0`. Upstream repository `date-fns/date-fns` at commit
`cd53d2538cfa318404eff7ade6449b49bf34562e`. The tree is a monorepo: the published
package is `pkgs/core` (`pkgs/core/package.json` is the published manifest, the
sources are `pkgs/core/src/<fn>/index.ts`, the tests `pkgs/core/src/<fn>/test.ts`,
the release notes `pkgs/core/CHANGELOG.md`), and the time-zone companions v4 points
at are `pkgs/tz` (`@date-fns/tz`) and `pkgs/utc` (`@date-fns/utc`). Every line
range below was checked against that commit; every citation in this pack is a
pinned blob URL from the same commit (the archive holds no web pages for this
package).

`date-fns` declares **no `engines` field** (manifest `engines: null`,
`pkgs/core/package.json` has no `engines` block), so this pack has **no
`manifest` block** and no Node engine rule at all.

## 1. Deterministic rules

| Rule | Source (pinned blob) | Upstream test | Verified contract |
| --- | --- | --- | --- |
| `DATEFNS-001` (blocking, import prohibit) | [package.json L15-L26](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/package.json#L15-L26), [CHANGELOG.md L281-L285](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/CHANGELOG.md#L281-L285) | none exists - the `test` field carries the pinned v3.0.0 changelog block that records the removal (see below) | The published `exports` map of 4.4.0 has 741 keys and **no `./esm` entry** (verified against the archive manifest exports and against `pkgs/core/package.json`); `pkgs/core/src` has no `esm` directory and no file mentions `date-fns/esm`. `import ... from 'date-fns/esm'` therefore fails module resolution. |
| `DATEFNS-002` (advisory, import prohibit) | [CHANGELOG.md L281-L285](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/CHANGELOG.md#L281-L285) | none | Same exports map: the FP variants exist only as `./fp` and `./fp/<fn>` (`pkgs/core/package.json` L25, and the 741 published keys contain no `./esm/fp`). |
| `DATEFNS-003` (advisory, import prohibit) | [timeZones.md L1-L8](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/docs/timeZones.md#L1-L8) | none | `date-fns/tz` is not a subpath: time-zone support is delivered by the separate `@date-fns/tz` package (`pkgs/tz/package.json`, name `@date-fns/tz`, version 1.5.0, exporting `TZDate`, `TZDateMini`, `tz`, `tzOffset`, `tzName`, ...). The 741 exported keys of `date-fns` contain no `./tz`. |
| `DATEFNS-004` (advisory, import prohibit) | [@date-fns/utc README L1-L10](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/utc/README.md#L1-L10) | none | `date-fns/utc` is not a subpath: `UTCDate`/`UTCDateMini` ship in `@date-fns/utc` (`pkgs/utc/package.json`, version 2.1.1). No `./utc` key in the published exports map. |
| `DATEFNS-005` (advisory, call prohibit) | [CHANGELOG.md L1422-L1426](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/CHANGELOG.md#L1422-L1426) | none | `distanceInWords`, `distanceInWordsStrict`, `distanceInWordsToNow` were renamed to `formatDistance`, `formatDistanceStrict`, `formatDistanceToNow` (and the argument order was swapped). Grepping `pkgs/core/src` and the 741 published export keys finds zero occurrences of the old names. |
| `DATEFNS-006` (advisory, call prohibit) | [CHANGELOG.md L1355-L1359](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/CHANGELOG.md#L1355-L1359) | none | `areRangesOverlapping`, `eachDay`, `getOverlappingDaysInRanges`, `isWithinRange` became `areIntervalsOverlapping`, `eachDayOfInterval`, `getOverlappingDaysInIntervals`, `isWithinInterval`, which take an `{ start, end }` interval object. Zero occurrences of the old names in `pkgs/core/src` or the export keys. |
| `DATEFNS-007` (advisory, call prohibit) | [CHANGELOG.md L1339-L1342](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/CHANGELOG.md#L1339-L1342) | none | `addISOYears`, `subISOYears`, `setISOYear`, `lastDayOfISOYear` were renamed to `addISOWeekYears`, `subISOWeekYears`, `setISOWeekYear`, `lastDayOfISOWeekYear`. Zero occurrences of the old names in `pkgs/core/src` or the export keys. |
| `DATEFNS-008` (advisory, argumentContract) | [format/index.ts L346-L376](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | none asserts a failure for a missing pattern | `format` reads `formatStr.match(longFormattingTokensRegExp)!` before touching the date: a missing second argument throws `TypeError` (`undefined.match`), an empty one throws on `null.map`. The second argument became mandatory in v2 ([CHANGELOG.md L1329](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/CHANGELOG.md#L1329)). |
| `DATEFNS-009` (advisory, argumentContract) | [parseISO/index.ts L52-L59](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | [parseISO/index.ts L124-L126](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L124-L126) (the `split` that throws) | `parseISO` calls `splitDateString(argument)` immediately, which does `dateString.split(patterns.dateTimeDelimiter)`: a missing or non-string argument throws `TypeError`; an empty string yields no date part and falls through to `invalidDate()`. |
| `DATEFNS-010` (advisory, argumentContract) | [addDays/index.ts L53-L68](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | none (a silent `Invalid Date`, not a throw) | `if (isNaN(amount)) return constructFrom(options?.in \|\| date, NaN);` - a missing or non-numeric `amount` returns `Invalid Date`. v3 removed the runtime argument-count checks ([CHANGELOG.md L291](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/CHANGELOG.md#L291)). |
| `DATEFNS-011` (advisory, argumentContract) | [parse/index.ts L361-L389](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | [parse/index.ts L512-L518](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L512-L518) (base-date branch) | `parse` builds its base with `toDate(referenceDate, options?.in)` and returns `invalidDate()` when that is `NaN`: a missing reference date makes every parse return `Invalid Date`. |
| `DATEFNS-012` (advisory, checks) | [eachDayOfInterval/index.ts L60-L89](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/eachDayOfInterval/index.ts#L60-L89) | none (silent empty array) | `normalizeInterval(options?.in, interval)` reads `interval.start`/`interval.end`; with a bound missing both normalize to `Invalid Date`, `+date <= endTime` is false on the first test and the function returns `[]`. |
| `DATEFNS-013` (advisory, checks) | [intervalToDuration/index.ts L37-L42](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/intervalToDuration/index.ts#L37-L42) | none (silent wrong duration) | Same `normalizeInterval` read of `interval.start`/`interval.end`; every following `differenceIn*` operates on the normalized values, so a missing bound yields an empty or wrong `Duration`. |
| `DATEFNS-014` (advisory, argumentContract) | [interval/index.ts L50-L71](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/interval/index.ts#L50-L71) | [interval/test.ts L22-L44](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/interval/test.ts#L22-L44) | `interval(start, end, options)` throws `TypeError("End date is invalid")` when `+_end` is `NaN` - which is the case for an omitted second argument, since `normalizeDates` builds the missing value with `new Date(undefined)`. The upstream test asserts the identical error for `new Date(NaN)` as the end; the argument condition (omitted vs explicit NaN) is why the rule stays advisory. |
| `DATEFNS-015` (advisory, argumentContract) | [formatDistance/index.ts L100-L112](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | [formatDistanceToNow/test.ts L183-L185](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistanceToNow/test.ts#L183-L185) | `formatDistanceToNow(date, options)` is `formatDistance(date, constructNow(date), options)` ([formatDistanceToNow/index.ts L93-L98](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistanceToNow/index.ts#L93-L98)); with no date, `compareAsc` returns `NaN` and `formatDistance` throws `RangeError("Invalid time value")`. The upstream test asserts that `RangeError` for `new Date(NaN)`, not for a missing argument. |
| `DATEFNS-016` (advisory, argumentContract) | [isMatch/index.ts L304-L310](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/isMatch/index.ts#L304-L310) | none (silent boolean) | `isMatch(dateStr, formatStr, options)` is `isValid(parse(dateStr, formatStr, new Date(), options))`. `parse` returns `invalidDate()` when `formatStr` is falsy and `dateStr` is non-empty (so `isMatch` is `false`), and returns the reference date when both are empty (so `isMatch` is `true`). |

### Why only one blocking rule

This pack has exactly one blocking rule, `DATEFNS-001`, because it is the only
contract that satisfies the blocking bar *and* can be expressed without false
positives:

* **`DATEFNS-001` is a removed, unresolvable subpath.** The published tarball
  resolves through an explicit 741-key `exports` map with no `./esm` entry, and
  the v3.0.0 changelog records that the flat layout replaced the v2 paths
  (`CHANGELOG.md` L281-L285). There is no valid program that imports
  `date-fns/esm`, so a `prohibit` rule on that specifier cannot fire on working
  code. The engine requires a `test` permalink on non-advisory `prohibit` rules;
  here it carries the pinned changelog block that documents the removal, because
  a module-resolution failure is a build-time event that no upstream unit test
  asserts. That substitution is called out deliberately rather than papered over.
* **`DATEFNS-002` .. `DATEFNS-004`** are equally unresolvable subpaths but are
  *not* "official removed symbols" in the sense of the bar: `date-fns/esm/fp` was
  never a documented entry of 4.4.0 (and cannot be generalised - see the engine
  gap below), and `date-fns/tz` / `date-fns/utc` never existed at all (the code
  lives in `@date-fns/tz` and `@date-fns/utc`). They stay advisory.
* **`DATEFNS-005` .. `DATEFNS-007`** prohibit calls to officially renamed v2
  symbols, which does qualify as "removed surface", but no upstream test asserts
  the resulting runtime `TypeError` (`distanceInWords is not a function`), and the
  rule only sees *calls* - a removed name passed as a callback value is not
  caught. Advisory keeps the rule honest about that partial coverage.
* **`DATEFNS-008` .. `DATEFNS-016`** are argument-shape rules. `DATEFNS-008`,
  `DATEFNS-010`, `DATEFNS-011`, `DATEFNS-012`, `DATEFNS-013`, `DATEFNS-016` fail
  silently (`TypeError` on `undefined`/`null`, `Invalid Date`, `[]`, `false`);
  `DATEFNS-009`, `DATEFNS-014`, `DATEFNS-015` do throw, but the paired upstream
  tests assert the error for an `Invalid Date` argument, not for the
  missing/empty argument the selector matches. None of them therefore meets
  condition (c) of the blocking bar.

## 2. Manual verification notes

* **Published surface / `engines` / `exports`** - read `manifest.json`
  (`engines: null`, `peerDependencies: null`, `dependencies: null`,
  `type: "module"`, `main: index.cjs`, `module: index.js`) and
  `pkgs/core/package.json` L1-L30 (no `engines` block; `"type": "module"`,
  `"sideEffects": false`, the source `exports` map starts at L20). Enumerated the
  741 published export keys: zero keys under `./esm`, and no `./tz` or `./utc`.
* **Removed v2 names** - grepped `pkgs/core/src` (excluding `test.ts`) and the
  published export keys for `distanceInWords`, `distanceInWordsStrict`,
  `distanceInWordsToNow`, `areRangesOverlapping`, `eachDay`,
  `getOverlappingDaysInRanges`, `isWithinRange`, `addISOYears`, `subISOYears`,
  `setISOYear`, `lastDayOfISOYear`, `getTimeSinceMidnight`, `parseString`,
  `dateToISOString`: **0 hits** each. `toDate` is *not* removed (it is exported at
  `./toDate`), so it is deliberately not part of any prohibit rule.
* **`format`** - read `pkgs/core/src/format/index.ts` L346-L405: `toDate` ->
  `!isValid(originalDate)` -> `throw new RangeError("Invalid time value")`
  (L371); then `formatStr.match(...)!` (L374-L375) and the token loop whose
  unescaped-letter branch throws at L402-L406. Read `format/test.ts` L741-L745
  (`RangeError` for `new Date(NaN)`) and L809-L855 (unescaped latin letter, and
  the four protected tokens with their `useAdditional*` escape hatches).
* **Protected tokens** - read `pkgs/core/src/_lib/protectedTokens/index.ts`
  L1-L27: `throwTokens = ["D", "DD", "YY", "YYYY"]`, `warnOrThrowProtectedError`
  logs then throws for those four, and only warns for the longer variants.
* **`parse`** - read `pkgs/core/src/parse/index.ts` L361-L389 (signature, the
  `if (!formatStr)` early return), L418-L455 (protected-token guard and the two
  incompatible-token `RangeError`s), L470-L474 (unescaped latin letter) and
  L512-L518 (`toDate(referenceDate)` -> `invalidDate()` when `NaN`). Read
  `parse/test.ts` L1194-L1215 (asserts `RangeError` for `H` + `a` and friends),
  and `parse/_lib/parsers/AMPMParser.ts` L61 (`incompatibleTokens = ["b", "B",
  "H", "k", "t", "T"]`, so `HH` + `a` throws while `hh` + `a` is legal).
* **`parseISO`** - read `pkgs/core/src/parseISO/index.ts` L52-L59 and the
  `splitDateString` helper at L124-L126 (`dateString.split(...)` is the first
  thing that touches the argument).
* **Interval helpers** - read `pkgs/core/src/_lib/normalizeInterval/index.ts`
  L1-L10 and `_lib/normalizeDates/index.ts` L1-L28; `normalizeDates` builds
  missing values with `constructFrom(..., undefined)` -> `new Date(undefined)` ->
  `Invalid Date`. Read `eachDayOfInterval/index.ts` L60-L89 (empty loop on
  `Invalid Date`), `intervalToDuration/index.ts` L37-L42 (zero units skipped, see
  `CHANGELOG.md` L306) and `interval/index.ts` L65-L71 (the three `TypeError`s),
  plus `interval/test.ts` L22-L44.
* **`addDays` / `isValid` / `isMatch` / `formatDistanceToNow`** - read
  `addDays/index.ts` L53-L68, `isValid/index.ts` L35-L37,
  `isMatch/index.ts` L304-L310, `formatDistanceToNow/index.ts` L93-L98 together
  with `formatDistance/index.ts` L100-L112 and `compareAsc/index.ts` L35-L44
  (`compareAsc` returns the `NaN` difference, which is what `formatDistance`
  tests with `isNaN(comparison)`).
* **Time zones** - read `pkgs/core/docs/timeZones.md` (L1-L8 intro, L18-L72 the
  `TZDate`/`UTCDate` section, L74-L94 the `in` option, L96-L117 `transpose`),
  `pkgs/tz/README.md` L1-L180 and `pkgs/utc/README.md` L1-L60, then confirmed in
  `pkgs/tz/package.json` (name `@date-fns/tz`, version 1.5.0, subpaths `.`,
  `./tz`, `./date`, `./tzOffset`, `./tzScan`, `./tzName`, `./constants`,
  `./date/mini`) and `pkgs/utc/package.json` (name `@date-fns/utc`, version
  2.1.1) that neither is reachable through `date-fns` itself.
* **Constants** - read `pkgs/core/src/constants/index.ts` L1-L216. The exported
  names are `daysInWeek`, `daysInYear`, `maxTime`, `minTime`,
  `millisecondsInWeek/Day/Minute/Hour/Second`, `minutesIn*`, `monthsIn*`,
  `quartersInYear`, `secondsIn*` and `constructFromSymbol`. Note that the brief
  that produced this pack mentioned `MS_PER_*` names: **no such names exist** in
  v4.4.0, and the best practice cites the real `millisecondsIn*` names. Since v3
  the constants are not re-exported from the package root
  (`CHANGELOG.md` L289).
* **Defaults / locales / fp** - read `setDefaultOptions/index.ts` L52-L77 (merge
  semantics, `undefined` deletes a key), `getDefaultOptions/index.ts` L28-L30
  (`Object.assign({}, ...)` returns a copy), `_lib/defaultOptions/index.ts`
  L13-L20 (module-global `let`), `locale/index.ts` (98 lines of
  `export * from "./<code>/index.ts"`), `locale/en-GB/index.ts` L14-L23
  (`export const enGB`), `fp/index.ts` L1-L5 (generated barrel, every
  `*WithOptions` variant re-exported) and `docs/fp.md` L13-L42.
* **`format`/`parse` edge behaviour of the other formatters** - grepped
  `RangeError` across `pkgs/core/src/**/index.ts`: thrown by `format`,
  `lightFormat`, `formatISO`, `formatISO9075`, `formatRFC3339`, `formatRFC7231`,
  `formatRelative`, `formatDistance`, `formatDistanceStrict`, `interval`
  (`TypeError`) and via the token guard in `format`/`parse`/`lightFormat`.
  `intlFormat` and `intlFormatDistance` delegate the invalid-date check to the
  runtime's `Intl` implementation and throw `RangeError` in the tests
  (`intlFormat/test.ts` L91-L93).
* **Engine probes** (real engine, ad-hoc pack): confirmed that
  `import { format } from 'date-fns/format'` is tracked when the selector's
  `from` is `["date-fns", "date-fns/format"]`; that `argumentContract.test.kind:
  "present"` does **not** fire for a literal `0` (`parse(s, f, 0)` is silent) but
  **does** fire for a literal `null`/`undefined`; that `import { format as f }`
  is not tracked (false negative, harmless); that a locally declared
  `function distanceInWords()` never fires `DATEFNS-005`; and that
  `import * as df from 'date-fns'; df.format(new Date())` does fire
  `DATEFNS-008`.

## 3. Engine gaps / deliberate omissions

Contracts verified in the pinned tree that are deliberately **not** encoded:

1. **The `format` token traps (`YYYY` vs `yyyy`, `DD` vs `dd`, `YY`, `D`).** The
   guard is real and throws: `protectedTokens/index.ts` L17-L24 plus tests at
   `format/test.ts` L813-L855. But `format`'s second argument is a string whose
   *content* decides the outcome, and the engine has no string-literal content
   matcher (`argumentTest` offers only `prefix`, `nonEmptyString`, `oneOf`,
   `notEquals`, `noInterpolatedString`, ... - see `src/pack.ts` L362-L497), so
   "contains `YYYY`" cannot be expressed. Documented as `DATEFNS-BP-007`,
   `DATEFNS-BP-008`, contract rows 5-7.
2. **`RangeError("Invalid time value")` on `Invalid Date`.** Every throw site
   (`format/index.ts` L371, `formatISO/index.ts` L53, `formatISO9075/index.ts`
   L54, `formatRFC3339/index.ts` L48, `formatRFC7231/index.ts` L47,
   `lightFormat/index.ts` L94, `formatRelative/index.ts` L76,
   `formatDistanceStrict/index.ts` L134) depends on the *runtime value* of the
   date argument, not on the call shape. A selector cannot tell
   `format(new Date('2024-01-01'), fmt)` from `format(new Date('nope'), fmt)`.
   Covered by `DATEFNS-BP-002`, `DATEFNS-BP-016` and contract rows 1-2, 8.
3. **`parse` incompatible-token `RangeError`** (`parse/index.ts` L443-L455, tests
   `parse/test.ts` L1194-L1215). Same reason: the trigger is the token
   combination inside a string literal. Covered by `DATEFNS-BP-015`, contract
   rows 10-11.
4. **`interval(start, end)` invalid-date throws** (`interval/index.ts` L67-L68)
   for `new Date(NaN)` arguments: value-dependent, so only the missing-argument
   half is encoded (`DATEFNS-014`). Contract rows 24-25.
5. **The `in` context option values.** `{ in: tz('America/New_York') }` vs
   `{ in: 'America/New_York' }` vs `{ in: new Date() }`: `in` must be a context
   *function* or a Date extension (`types.ts`, `normalizeDates`), so passing a
   bare string silently falls back to the ambient zone. `checks` could require
   the field to be present, but it cannot distinguish a valid context function
   from a string built by a variable, and `{ in: someVar }` must stay silent -
   the false-positive risk is not worth it. Covered by `DATEFNS-BP-005`,
   `DATEFNS-BP-021`, contract row 33.
6. **`date-fns/esm/<anything>` beyond the two encoded specifiers.** The engine
   matches `from` **exactly** (verified: `from: "date-fns/esm"` does not fire on
   `date-fns/esm/format`, and neither `"date-fns/esm/*"` nor `"date-fns/esm/"`
   is treated as a prefix - and `kind: "import"` accepts only one exact `from`
   with `names: ["*"]`, see `src/pack.ts` L876-L879). With ~700 subpaths there is
   nothing to enumerate, so only the barrel (`DATEFNS-001`) and the most common
   v2 deep form (`date-fns/esm/fp`, `DATEFNS-002`) are encoded.
7. **Removed names used as values.** `DATEFNS-005` .. `DATEFNS-007` use
   `kind: "call"`, the only shape that fires for the removed identifiers
   (a `kind: "reference"` probe with `from: "date-fns"` produced no finding for
   `import { distanceInWords } from 'date-fns'`). `const f = distanceInWords;`
   is therefore not caught.
8. **`isValid` argument presence.** A rule on `isValid`'s first argument looked
   attractive, but the engine's `present` test also fires on explicit `null` and
   `undefined`, and `isValid(null)` is a documented, valid call (`isValid` takes
   `unknown` and returns `false`). Dropped: the probe showed it firing on
   `isValid(null)`, which would be a false positive.
9. **`setDefaultOptions` leakage**, **`getDefaultOptions()` copy semantics** and
   **`parseJSON`'s date-only rejection** are real, verified contracts but are
   architectural/behavioural rather than call-shape provable. Covered by
   `DATEFNS-BP-028` and contract rows 20 and 14.
10. **v3 "no argument-count checks"** (`CHANGELOG.md` L291) means most
    missing-argument cases are silent (`Invalid Date`) rather than throws. Only
    the nine cases where the pinned source reads the missing argument
    unconditionally (`DATEFNS-008` .. `DATEFNS-016`) are encoded; the dozens of
    other helpers would each need their own rule id for the same silent
    `Invalid Date`, which would inflate the pack without adding signal. Covered
    by contract row 3 and `DATEFNS-BP-016`.
11. **CDN deprecation / `@date-fns/cdn`** (`CHANGELOG.md` L15-L29) and the
    ESM-first cut-over (`CHANGELOG.md` L121) are release facts, not call shapes;
    they live in `DATEFNS-BP-006` and contract row 38.
12. **`@date-fns/tz` / `@date-fns/utc` internals** (`TZDate.tz`, `withTimeZone`,
    `TZDateMini`, `UTCDateMini`, the Hermes/FormatJS polyfills) belong to
    companion packages, not to `date-fns`; they are cited for the best practices
    but produce no selector (the pack's dependency is `date-fns`).

## 4. Best-practices coverage

30 entries, `DATEFNS-BP-001` .. `DATEFNS-BP-030`, all 13 required fields
populated.

| Topic | Entries | Primary sources used |
| --- | --- | --- |
| `core` | 6 | [README.md L16-L22](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/README.md#L16-L22), [isValid/index.ts L35-L37](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/isValid/index.ts#L35-L37), [interval/index.ts L50-L71](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/interval/index.ts#L50-L71), [normalizeDates/index.ts L1-L28](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/_lib/normalizeDates/index.ts#L1-L28), [timeZones.md L56-L94](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/docs/timeZones.md#L56-L94), [package.json L15-L26](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/package.json#L15-L26) |
| `formatting-and-tokens` | 6 | [unicodeTokens.md L1-L47](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/docs/unicodeTokens.md#L1-L47), [protectedTokens/index.ts L1-L27](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/_lib/protectedTokens/index.ts#L1-L27), [format/index.ts L390-L405](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L390-L405), [formatISO/index.ts L44-L56](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatISO/index.ts#L44-L56), [formatDuration/index.ts L86-L113](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDuration/index.ts#L86-L113), [format/index.ts L346-L376](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) |
| `parsing-and-validation` | 6 | [parseISO/index.ts L52-L59](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59), [parse/index.ts L361-L389](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389), [parse/index.ts L418-L452](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L418-L452), [parse/test.ts L1194-L1215](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/test.ts#L1194-L1215), [format/index.ts L369-L373](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L369-L373), [isSameDay/index.ts L39-L50](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/isSameDay/index.ts#L39-L50), [differenceInDays/index.ts L63-L90](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/differenceInDays/index.ts#L63-L90) |
| `timezones-and-v4` | 7 | [timeZones.md L1-L8](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/docs/timeZones.md#L1-L8), [timeZones.md L18-L40](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/docs/timeZones.md#L18-L40), [timeZones.md L56-L94](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/docs/timeZones.md#L56-L94), [timeZones.md L96-L117](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/docs/timeZones.md#L96-L117), [@date-fns/tz README L1-L10](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/tz/README.md#L1-L10), [@date-fns/utc README L1-L10](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/utc/README.md#L1-L10), [transpose/index.ts L32-L50](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/transpose/index.ts#L32-L50), [constructNow/index.ts L32-L37](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/constructNow/index.ts#L32-L37), [CHANGELOG.md L306-L308](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/CHANGELOG.md#L306-L308) |
| `locales-and-tree-shaking` | 5 | [i18n.md L9-L35](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/docs/i18n.md#L9-L35), [webpack.md L1-L10](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/docs/webpack.md#L1-L10), [locale/en-GB/index.ts L14-L23](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/locale/en-GB/index.ts#L14-L23), [intlFormat/index.ts L66-L69](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/intlFormat/index.ts#L66-L69), [setDefaultOptions/index.ts L52-L77](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/setDefaultOptions/index.ts#L52-L77), [fp.md L13-L42](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/docs/fp.md#L13-L42), [constants/index.ts L1-L25](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/constants/index.ts#L1-L25) |

Examples are TypeScript for the pinned 4.x surface (`import { format } from
"date-fns"`, `{ in: tz(...) }`, `interval(start, end)`, `parse(value, pattern,
referenceDate)`). No best practice duplicates a deterministic rule's wiring
instructions: the rules own the call-shape contracts, the best practices own
architecture, lifecycle, zone handling, locale/tree-shaking and cross-cutting
decisions.

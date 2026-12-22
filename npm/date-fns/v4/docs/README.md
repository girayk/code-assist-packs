# date-fns v4 code-assist pack

Pinned package: **date-fns@4.4.0** (npm, modern JavaScript date utility library).
Upstream repository `date-fns/date-fns`, pinned commit
`cd53d2538cfa318404eff7ade6449b49bf34562e`. The pinned tree is a monorepo: the
published `date-fns` package lives at `pkgs/core` (`pkgs/core/package.json` is the
published manifest, the sources are `pkgs/core/src/<fn>/index.ts` with tests next
to them as `pkgs/core/src/<fn>/test.ts`, the release notes are
`pkgs/core/CHANGELOG.md`). The two sibling packages that v4 points at for time
zones, `@date-fns/tz` (`pkgs/tz`) and `@date-fns/utc` (`pkgs/utc`), are cited from
the same commit. Every source citation below therefore carries the `pkgs/core/...`
path prefix.

`date-fns` publishes **no `engines` field** (the archive manifest has
`engines: null`, and `pkgs/core/package.json` has no `engines` block), so this pack
declares **no Node engine rule** and carries no `manifest` block at all. It does
declare `"type": "module"`, `"sideEffects": false` and a 741-entry flat `exports`
map, which is what several rules and best practices are built on.

This pack teaches an assistant to write correct code against date-fns v4.4.0 - the
immutable pure-function core and its `DateArg` normalization, `format` and `parse`
with Unicode tokens (and the `D`/`DD`/`YY`/`YYYY` guard that throws), the
`{ start, end }` interval shape and the `interval()` validator, `isValid` /
`Invalid Date` propagation, the v4 time-zone model (`in` context option plus the
`@date-fns/tz` and `@date-fns/utc` packages), and the locale/fp/constants
subpaths behind the flat ESM-first exports map. It ships 16 deterministic AST
rules for the contracts that are provable in the pinned source, plus 30
best-practice entries organised into 5 topics; see `evidence.md` for the rule
ledger and `sdk-contracts.md` for the full contract inventory.

## Deterministic rules

16 rules: **10 blocking** (`DATEFNS-001` ... `DATEFNS-009` and `DATEFNS-015`) and
**6 advisory**. Every input that a blocking rule reports was run with the real
package and fails: the import does not resolve, or the call throws. Each advisory
rule also reports an input that still runs. `evidence.md` explains each decision.

| ID | Kind | Blocking? | Contract |
| --- | --- | --- | --- |
| DATEFNS-001 | import `prohibit` | blocking | `date-fns` 4.4.0 publishes a flat exports map with no `./esm` subpath; `import ... from 'date-fns/esm'` cannot resolve (ERR_PACKAGE_PATH_NOT_EXPORTED). |
| DATEFNS-002 | import `prohibit` | blocking | The v2 FP subpath `date-fns/esm/fp` does not exist; the curried helpers live at `date-fns/fp` and `date-fns/fp/<fn>`. |
| DATEFNS-003 | import `prohibit` | blocking | There is no `date-fns/tz` subpath: `tz()`/`TZDate` ship in the separate `@date-fns/tz` package. |
| DATEFNS-004 | import `prohibit` | blocking | There is no `date-fns/utc` subpath: `UTCDate` ships in the separate `@date-fns/utc` package. |
| DATEFNS-005 | call `prohibit` | blocking | `distanceInWords`, `distanceInWordsStrict`, `distanceInWordsToNow` were renamed in v2 to `formatDistance`, `formatDistanceStrict`, `formatDistanceToNow`. 4.4.0 does not export them: the named import fails in ESM and bundlers, other calls throw `TypeError`. |
| DATEFNS-006 | call `prohibit` | blocking | `areRangesOverlapping`, `eachDay`, `getOverlappingDaysInRanges`, `isWithinRange` became the `*Interval` helpers and take an `{ start, end }` object. |
| DATEFNS-007 | call `prohibit` | blocking | `addISOYears`, `subISOYears`, `setISOYear`, `lastDayOfISOYear` were renamed to the `*ISOWeekYear` helpers. |
| DATEFNS-008 | call `argumentContract` | blocking | `format(date, formatStr, options)` checks the date and then calls `formatStr.match()`; a missing, `null`, empty or non-string second argument throws `TypeError`. |
| DATEFNS-009 | call `argumentContract` | blocking | `parseISO(dateStr, options)` calls `dateStr.split()` first; a missing, `null` or non-string argument throws `TypeError`. An empty string returns `Invalid Date` and is not reported. |
| DATEFNS-010 | call `argumentContract` | advisory | `addDays(date, amount, options)` returns `Invalid Date` when `isNaN(amount)` is true, for example without an amount. `null` counts as 0 and a numeric text is joined to the day number. |
| DATEFNS-011 | call `argumentContract` | advisory | `parse(dateStr, formatStr, referenceDate, options)` derives the result from `referenceDate`; without it the call returns `Invalid Date`. `null` counts as 1970-01-01. |
| DATEFNS-012 | call `checks` | advisory | `eachDayOfInterval({ start, end }, options)` requires both `start` and `end`; a missing bound normalizes to `Invalid Date` and returns `[]`. A `null` bound counts as 1970-01-01. |
| DATEFNS-013 | call `checks` | advisory | `intervalToDuration({ start, end }, options)` requires both `start` and `end`; a missing bound yields `{}` and a `null` bound counts as 1970-01-01. |
| DATEFNS-014 | call `argumentContract` | advisory | `interval(start, end, options)` throws `TypeError('End date is invalid')` when `end` is missing or not a valid date. `null` is accepted as 1970-01-01. |
| DATEFNS-015 | call `argumentContract` | blocking | `formatDistanceToNow(date, options)` delegates to `formatDistance(date, constructNow(date), options)`, which throws `RangeError` when `date` is missing or `undefined`. `null` runs and is not reported. |
| DATEFNS-016 | call `argumentContract` | advisory | `isMatch(dateStr, formatStr, options)` is `isValid(parse(dateStr, formatStr, new Date(), options))`; an absent pattern quietly answers `false`/`true`. |

Rule sources:

- `DATEFNS-001` cites the published layout in [package.json L15-L26](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/package.json#L15-L26) (`type`, `sideEffects`, the start of the `exports` map) and the v3.0.0 breaking-change block that replaced the v2 layout, [CHANGELOG.md L281-L285](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/CHANGELOG.md#L281-L285).
- `DATEFNS-002` cites the same layout block; `DATEFNS-003` cites the time-zone guide [timeZones.md L1-L8](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/docs/timeZones.md#L1-L8); `DATEFNS-004` cites [@date-fns/utc README L1-L10](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/utc/README.md#L1-L10).
- `DATEFNS-005` .. `DATEFNS-007` cite the v2.0.0 rename lists in [CHANGELOG.md L1422-L1430](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/CHANGELOG.md#L1422-L1430), [L1355-L1370](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/CHANGELOG.md#L1355-L1370) and [L1339-L1348](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/CHANGELOG.md#L1339-L1348).
- `DATEFNS-008` .. `DATEFNS-016` cite the pinned implementation of the function they constrain - [format/index.ts L346-L376](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376), [parseISO/index.ts L52-L59](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59), [addDays/index.ts L53-L68](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68), [parse/index.ts L361-L389](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389), [eachDayOfInterval/index.ts L60-L89](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/eachDayOfInterval/index.ts#L60-L89), [intervalToDuration/index.ts L37-L42](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/intervalToDuration/index.ts#L37-L42), [interval/index.ts L50-L71](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/interval/index.ts#L50-L71), [formatDistance/index.ts L100-L112](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) and [isMatch/index.ts L304-L310](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/isMatch/index.ts#L304-L310).

## Best practices

30 entries (`DATEFNS-BP-001` ... `DATEFNS-BP-030`), every one with the full
13-field shape.

| Topic | Entries |
| --- | --- |
| `core` | 6 |
| `formatting-and-tokens` | 6 |
| `parsing-and-validation` | 6 |
| `timezones-and-v4` | 7 |
| `locales-and-tree-shaking` | 5 |
| **total** | **30** |

### How `core` renders

The 6 `core` entries render inline in the main guide produced by
`renderGuide(pack)`, together with every deterministic rule ID (blocking and
advisory) and an index of the other topics. The four non-core topics render as
separate topic guides through `renderTopicGuides(pack)`: `formatting-and-tokens`,
`parsing-and-validation`, `timezones-and-v4` and `locales-and-tree-shaking`. Each
topic guide carries its own entries with guidance, avoid/prefer pairs, checklists,
examples and citations.

## Files in this pack

- `pack.json` - catalog entry: pinned evidence list, selectors and best practices.
- `docs/README.md` - this overview.
- `docs/evidence.md` - per-rule evidence ledger, manual verification notes, engine gaps and best-practice coverage.
- `docs/sdk-contracts.md` - 42 numbered contracts (runtime throws, removed surface, type constraints, silent behaviour and limits) with pinned citations.

## Citations

Every URL in this pack is a pinned GitHub blob at commit
`cd53d2538cfa318404eff7ade6449b49bf34562e` with an in-range line anchor, pointing at
the `pkgs/core` package, the sibling `pkgs/tz` / `pkgs/utc` packages or the
repository README in that commit. There are no archived web pages for this
package (the archive holds 110 pinned repo markdown pages, of which the locale
`snapshot.md` pages are ignored here). Package metadata is also published at
https://registry.npmjs.org/date-fns/4.4.0.

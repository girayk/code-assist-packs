# Rules for mongoose

This page shows the evidence for each of the 12 rules for `mongoose`. The rules were reviewed for release 9.13.6. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 3 |
| Catches known mistakes, decides in real code | 6 |
| Catches known mistakes, no decision in real code | 3 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`MONGOOSE-001`](#mongoose-001) | Warning | Catches known mistakes, decides in real code | 62 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`MONGOOSE-002`](#mongoose-002) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`MONGOOSE-003`](#mongoose-003) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`MONGOOSE-004`](#mongoose-004) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`MONGOOSE-005`](#mongoose-005) | Error | Catches known mistakes, decides in real code | 297 | 22 | 0 | 0 | 0 | 9 of 9 |
| [`MONGOOSE-006`](#mongoose-006) | Warning | Catches known mistakes, decides in real code | 640 | 33 | 0 | 0 | 0 | 24 of 24 |
| [`MONGOOSE-007`](#mongoose-007) | Warning | Catches known mistakes, decides in real code | 2,323 | 147 | 0 | 0 | 0 | 78 of 78 |
| [`MONGOOSE-008`](#mongoose-008) | Warning | Catches known mistakes, decides in real code | 3,670 | 0 | 0 | 0 | 0 | 156 of 156 |
| [`MONGOOSE-009`](#mongoose-009) | Warning | Confirmed in real code | 117 | 15 | 23 | 0 | 0 | 36 of 36 |
| [`MONGOOSE-010`](#mongoose-010) | Warning | Confirmed in real code | 994 | 71 | 0 | 0 | 0 | 6 of 6 |
| [`MONGOOSE-011`](#mongoose-011) | Warning | Confirmed in real code | 520 | 74 | 1 | 0 | 0 | 24 of 24 |
| [`MONGOOSE-012`](#mongoose-012) | Error | Catches known mistakes, decides in real code | 292 | 27 | 0 | 0 | 0 | 12 of 12 |

## MONGOOSE-001

The declared Node.js range must overlap the supported range for mongoose 9.13.6, which requires Node.js 20.19.0 or newer. ([source](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 62 checks passed and 0 stayed open. The rule reached a decision in 48 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 3 of 3 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.9.2: 1 of 1, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 9.1.6: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 9.13.6: 1 of 1).

## MONGOOSE-002

Model.remove() was removed in Mongoose 7; the call throws "is not a function" unless the schema defines a static with this name. ([source](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_7.md#L52-L54))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.9.2: 2 of 2, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 9.1.6: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 9.13.6: 2 of 2).

## MONGOOSE-003

findOneAndRemove() and findByIdAndRemove() were removed in Mongoose 8; the call throws "is not a function" unless the schema defines a static with this name. ([source](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_8.md#L84-L92))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.9.2: 4 of 4, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 9.1.6: 4 of 4, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 9.13.6: 4 of 4).

## MONGOOSE-004

Model.count() was removed in Mongoose 8; the call throws "is not a function" unless the schema defines a static with this name. ([source](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_8.md#L93-L95))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.9.2: 2 of 2, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 9.1.6: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 9.13.6: 2 of 2).

## MONGOOSE-005

Mongoose accepts no callbacks since version 7; a function as the third argument makes connect() reject with MongooseError 'Mongoose.prototype.connect() no longer accepts a callback'. ([source](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 297 checks passed and 22 stayed open. The rule reached a decision in 29 repositories.
- **New projects:** 8 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.9.2: 3 of 3, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 9.1.6: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 9.13.6: 3 of 3).

## MONGOOSE-006

Mongoose accepts no callbacks since version 7; a function as the fourth argument of find(), findOneAndUpdate(), findByIdAndUpdate() or findOneAndReplace() throws MongooseError '&lt;Method>() no longer accepts a callback'. ([source](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2135-L2139))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 640 checks passed and 33 stayed open. The rule reached a decision in 15 repositories.
- **New projects:** 54 decisions, no findings.
- **Known mistakes:** 24 of 24 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.9.2: 8 of 8, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 9.1.6: 8 of 8, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 9.13.6: 8 of 8).

## MONGOOSE-007

Mongoose accepts no callbacks since version 7; a function as the third argument of these model methods throws MongooseError '&lt;Method>() no longer accepts a callback'. ([source](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2,323 checks passed and 147 stayed open. The rule reached a decision in 15 repositories.
- **New projects:** 473 decisions, no findings.
- **Known mistakes:** 78 of 78 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.9.2: 26 of 26, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 9.1.6: 26 of 26, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 9.13.6: 26 of 26).

## MONGOOSE-008

A Mongoose query or aggregate runs only when it is awaited or consumed, so a bare Model.find() or Model.updateOne() statement never reaches MongoDB. create(), insertMany(), bulkWrite() and the index helpers start at once, but their errors become unhandled rejections. ([source](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4981-L4983))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3,670 checks passed and 0 stayed open. The rule reached a decision in 18 repositories.
- **New projects:** 616 decisions, no findings.
- **Known mistakes:** 156 of 156 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.9.2: 52 of 52, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 9.1.6: 52 of 52, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 9.13.6: 52 of 52).

## MONGOOSE-009

The `new` and `returnOriginal` options of findOneAndUpdate(), findByIdAndUpdate() and findOneAndReplace() are deprecated since Mongoose 9.2.0 and print a runtime deprecation warning. ([source](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L95-L114))

- **Verdict:** Confirmed in real code.
- **Real code:** 117 checks passed and 15 stayed open. The rule reached a decision in 11 repositories.
- **Findings:** 23 right.
- **New projects:** 2 decisions, 2 findings: 2 right.
- **Known mistakes:** 36 of 36 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.9.2: 12 of 12, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 9.1.6: 12 of 12, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 9.13.6: 12 of 12).

## MONGOOSE-010

Mongoose 9 no longer supports the `background` option on Schema.prototype.index(); MongoDB dropped the option in 4.2 and the setting is ignored. ([source](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118))

- **Verdict:** Confirmed in real code.
- **Real code:** 994 checks passed and 71 stayed open. The rule reached a decision in 23 repositories.
- **New projects:** 30 decisions, 2 findings: 2 right.
- **Known mistakes:** 6 of 6 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.9.2: 2 of 2, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 9.1.6: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 9.13.6: 2 of 2).

## MONGOOSE-011

Update pipelines (an array as the update argument) throw MongooseError 'Cannot pass an array to query updates unless the `updatePipeline` option is set.' unless updatePipeline is enabled per query or globally. ([source](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L3605-L3612))

- **Verdict:** Confirmed in real code.
- **Real code:** 520 checks passed and 74 stayed open. The rule reached a decision in 13 repositories.
- **Findings:** 1 right.
- **New projects:** 9 decisions, no findings.
- **Known mistakes:** 24 of 24 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.9.2: 8 of 8, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 9.1.6: 8 of 8, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 9.13.6: 8 of 8).

## MONGOOSE-012

mongoose.connect(uri, callback) throws MongooseError 'Mongoose.prototype.connect() no longer accepts a callback' because the second argument is now the options object. ([source](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 292 checks passed and 27 stayed open. The rule reached a decision in 29 repositories.
- **New projects:** 7 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 9.9.2: 4 of 4, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 9.1.6: 4 of 4, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 9.13.6: 4 of 4).

Every finding with its verdict is listed in [mongoose.csv](mongoose.csv).

[All rules](../rules.md)

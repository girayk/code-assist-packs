# Release evidence for 9.13.6

The npm release [9.13.6](https://registry.npmjs.org/mongoose/9.13.6) publishes `gitHead` `afe43c422f9fd707ebeb02faf25b989c9d7ef02f`, which is the pin for every GitHub permalink below. `package.json` at that commit declares version 9.13.6 and `engines.node` `>=20.19.0`.

| Rule | Status | Detail |
| --- | --- | --- |
| MONGOOSE-001 | Hold | [`package.json`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) declares `engines.node: ">=20.19.0"`, matching the migration guide statement that Mongoose 9 requires Node.js 20.19.0 or higher. The manifest check compares the consumer's declared range with semver `intersects`, so only ranges that cannot satisfy 20.19.0 are reported. Advisory: the check only compares declared version ranges. |
| MONGOOSE-002 | Hold | [`docs/migrating_to_7.md`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_7.md#L52-L54): "The `remove()` method on documents and models has been removed." `lib/model.js` at this commit defines no `remove` helper, so a call fails with a missing-method error. The selector matches `remove` on instances created through `mongoose.model()`. Blocking: official removal expressed as `prohibit`. |
| MONGOOSE-003 | Hold | [`docs/migrating_to_8.md`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_8.md#L84-L92) removes `findOneAndRemove()` and `findByIdAndRemove()` in favour of `findOneAndDelete()`/`findByIdAndDelete()`. No such helper exists in `lib/model.js` at this commit. Blocking: official removal. |
| MONGOOSE-004 | Hold | [`docs/migrating_to_8.md`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_8.md#L93-L95): "`Model.count()` and `Query.prototype.count()` were removed in Mongoose 8." Blocking: official removal. |
| MONGOOSE-005 | Hold | [`Mongoose.prototype.connect`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) throws `Mongoose.prototype.connect() no longer accepts a callback` when `options` is a function or when a third argument is a function. The selector probes argument index 2 with `notFunction` (`allowMissing`). Advisory: the repository contains no test that asserts this throw, so the rule does not meet the blocking bar. |
| MONGOOSE-006 | Hold | [`Model.find`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2135-L2139) rejects a function in any of arguments 0–3; [`Model.findOneAndUpdate`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2489-L2493), `findByIdAndUpdate` and [`findOneAndReplace`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2702-L2708) guard the same four positions. The selector probes argument index 3. Advisory (no upstream rejection test). |
| MONGOOSE-007 | Hold | [`Model.countDocuments`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330), `findOne`, `findById`, `distinct`, `deleteOne`, `deleteMany`, `exists`, `aggregate`, `create`, `findOneAndDelete`, `findByIdAndDelete`, `insertMany` and `bulkWrite` guard arguments 0–2 and throw `<Method>() no longer accepts a callback`. The selector probes argument index 2 for those 13 members. Advisory (no upstream rejection test). |
| MONGOOSE-008 | Hold | [`Query.prototype.then`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4981-L4983) delegates to `exec()`, so a Query only runs when it is awaited or consumed. `requireAwait` lists the 26 terminal model/document helpers that return a Query or a promise; a bare statement such as `User.find({})` is reported. Advisory: a dropped query is a silent no-op, not a throw. |
| MONGOOSE-009 | Hold | [`docs/migrating_to_9.md`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L95-L114): `new` and `returnOriginal` are deprecated since 9.2.0 and print a runtime warning; `returnDocument: 'after'`/`'before'` replace them. The check requires both keys to be absent from the options argument of `findOneAndUpdate`/`findOneAndReplace`. Advisory: deprecation warning, not an error. |
| MONGOOSE-010 | Hold | [`docs/migrating_to_9.md`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118): Mongoose 9 "no longer supports setting the `background` option on `Schema.prototype.index()`". The check requires `background` to be absent from the options argument. Advisory: the option is ignored, so nothing throws. |
| MONGOOSE-011 | Hold | [`lib/query.js`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L3605-L3612) throws `Cannot pass an array to query updates unless the \`updatePipeline\` option is set.` when the update argument is an array and `updatePipeline` is falsy; 9.13's [`test/model.test.js`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/test/model.test.js#L7446-L7449) asserts the throw. The argument contract requires a plain object at index 1 unless argument 2 sets `updatePipeline: true`. Advisory despite the paired test: `mongoose.set('updatePipeline', true)` enables pipelines globally, which the engine cannot see, so a blocking finding would be a false positive. |
| MONGOOSE-012 | Hold | The same [`connect`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) guard rejects `mongoose.connect(uri, callback)`: the second argument is the options object in Mongoose 9. The selector probes argument index 1 with `notFunction`. Advisory (no upstream rejection test). |

## Synthetic examples

Every snippet imports from `mongoose`. `Schema`/`model` are used as named imports for MONGOOSE-010 because the engine resolves constructor origins through named or namespace imports.

| API | Violation | Valid neighbor | Unresolved |
| --- | --- | --- | --- |
| `Model.remove` | `User.remove({})` | `await User.deleteOne({})` | n/a (`prohibit` fires on any match) |
| `Model.findOneAndRemove` / `findByIdAndRemove` | `User.findOneAndRemove({})` | `await User.findOneAndDelete({})` | n/a |
| `Model.count` | `User.count({})` | `await User.countDocuments({})` | n/a |
| `mongoose.connect` | `mongoose.connect(uri, {}, cb)` / `mongoose.connect(uri, cb)` | `await mongoose.connect(uri, { maxPoolSize: 10 })` | `mongoose.connect(uri, handler)` with an opaque `handler` |
| `Model.find` callback | `User.find({}, {}, {}, cb)` | `await User.find({}, {}, {})` | `User.find(filter, projection, options)` where `options` is an opaque value |
| `Model.findOne` callback | `User.findOne({}, {}, cb)` | `await User.findOne({}, {})` | opaque `options` |
| bare query | `User.find({})` | `await User.find({})` | annotation receivers are inapplicable |
| `findOneAndUpdate` options | `User.findOneAndUpdate({}, {}, { new: true })` | `User.findOneAndUpdate({}, {}, { returnDocument: 'after' })` | `User.findOneAndUpdate(f, u, opts)` with opaque `opts` |
| `Schema.index` | `schema.index({ email: 1 }, { background: true })` | `schema.index({ email: 1 })` | `schema.index(fields, opts)` with opaque `opts` |
| update pipeline | `User.updateOne({}, [{ $set: { a: 1 } }])` | `User.updateOne({}, [{ $set: { a: 1 } }], { updatePipeline: true })` | `User.updateOne(f, pipeline)` with opaque `pipeline` |

## Pack shape decisions

- **No `rawSql`.** Mongoose is a MongoDB ODM; it exposes no SQL entry point to mark for the raw SQL policy check. Aggregation pipelines are BSON documents, not SQL text.
- **No `entities`.** The project-map entity reader expects a declaration call whose first argument is an object literal carrying a name field and a field map. `mongoose.model(name, schema)` takes a positional name and a `Schema` instance, and `new Schema(definition)` carries no name, so neither fits the reader cleanly.
- **No `manifest.packages`.** The pack pins a single dependency and declares no companion package minimums.

## Deferred and limits

| Candidate | Remaining work |
| --- | --- |
| Callback at argument 0 and 1 | The guard accepts a function in any leading position, but `argumentContract` covers one index per selector and rule IDs cannot repeat inside a pack. The trailing-position probes cover the documented shapes (`find(f, p, o, cb)`, `countDocuments(f, o, cb)`); a callback in the filter position is a deferred shape. |
| `useDb(name, { noListener: true })` | Documented as a `TypeError` in the migration guide; the 9.13.6 source keeps no reference to `noListener`, so the removal is documented-only and no throw site exists to cite. |
| `mongoose.isValidObjectId(number)` returning `false` | Confirmed by [`test/index.test.js`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/test/index.test.js#L893-L900), but the argument-test vocabulary has no "is a number" rejection for literals, so the call cannot be flagged without a false positive. |
| `validateSync()` deprecation | [`lib/document.js`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/document.js#L3492-L3498) warns instead of throwing. The engine cannot resolve the receiver of a document returned from `await Model.findOne()`, so the selector never forms a site; the guidance lives in MONGOOSE-BP-024. |
| `mongoose.Schema` constructed through a default import | `new mongoose.Schema()` only resolves through a named or namespace import, because constructor origin confirmation compares a resolved module origin. Documented in the synthetic examples table. |
| `Schema.index()` called inside a function body | The instance-construction confirmation requires the call site at module scope; schema modules that declare `schema.index()` at top level are covered. |

# Mongoose 9.13.6 SDK & runtime contracts (34 contracts)

An **engine-independent** inventory of the runtime contracts `mongoose` 9.13.6
actually enforces, independent of what the deterministic engine can express
today. Every row carries a real code pattern, the failure it produces, and a
permalink pinned to `Automattic/mongoose` commit
`afe43c422f9fd707ebeb02faf25b989c9d7ef02f` (`gitHead` of the 9.13.6 release).
Rows that cite `docs/migrating_to_*.md` describe behaviour the migration guide
documents; they have no single throw site at this commit.

**Failure vocabulary**

| Term | Meaning |
| --- | --- |
| `throws` | runtime exception on the call (`MongooseError`, `TypeError`, `OverwriteModelError`, `MissingSchemaError`) |
| `rejects` | the returned promise rejects after awaiting (`openUri`, `connect`, `save`) |
| `silent` | no error; the code sends the wrong thing or nothing at all |
| `breaking` | API removed or behaviour changed in Mongoose 9 |

**Total: 34 contracts** — 8 connection, 14 removed callbacks, 5 removed APIs,
4 options and validation, 3 typing and packaging.

## A. Connection and model compilation (8)

| ID | Contract | Code pattern | Failure | Pinned source |
| --- | --- | --- | --- | --- |
| C-01 | `connect()` rejects a callback in either position | `mongoose.connect(uri, {}, cb)` / `mongoose.connect(uri, cb)` | rejects `MongooseError: Mongoose.prototype.connect() no longer accepts a callback` | [mongoose.js#L472-L476](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) |
| C-02 | `openUri()` ignores a callback, because `_validateArgs.apply(arguments)` passes no arguments to the check | `connection.openUri(uri, options, cb)` | silent: the connection opens and the callback is never called; the same with `createConnection(uri, {}, cb)` | [connection.js#L1094-L1102](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/connection.js#L1094-L1102), [connection.js#L1183-L1189](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/connection.js#L1183-L1189) |
| C-03 | `Connection.prototype.destroy()` takes only a boolean `force` | `connection.destroy(cb)` | rejects `MongooseError: Connection.prototype.destroy() no longer accepts a callback` | [connection.js#L1214-L1217](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/connection.js#L1214-L1217) |
| C-04 | `mongoose.model(name)` with one argument only looks the model up | `mongoose.model('User')` before compilation | throws `MissingSchemaError` | [mongoose.js#L605-L612](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L605-L612) |
| C-05 | The second argument must be a `Schema`, a POJO or a collection string | `mongoose.model('User', 42)` | throws `MongooseError: The 2nd parameter to \`mongoose.model()\` should be a schema or a POJO` | [mongoose.js#L615-L620](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L615-L620) |
| C-06 | A falsy schema for a new model name fails | `mongoose.model('User', undefined)` | throws `MissingSchemaError` | [mongoose.js#L653-L656](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L653-L656) |
| C-07 | Re-registering a name with a different schema throws | `mongoose.model('User', otherSchema)` after `User` exists | throws `OverwriteModelError` | [mongoose.js#L630-L640](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L630-L640) |
| C-08 | Model names are used as plain-object keys | `mongoose.model('__proto__', schema)` | throws `MongooseError: Model name "__proto__" is not allowed` | [mongoose.js#L678-L683](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L678-L683) |

## B. Removed callback parameters (14)

Every method below except `updateOne`/`updateMany` (C-15) tests `typeof arguments[i] === 'function'` and throws
`MongooseError: <Api>() no longer accepts a callback` before doing any work.

| ID | Contract | Code pattern | Failure | Pinned source |
| --- | --- | --- | --- | --- |
| C-09 | `Model.find(conditions, projection, options)` — no callback at 0–3 | `User.find({}, (err, docs) => {})` | throws `Model.find() no longer accepts a callback` | [model.js#L2135-L2139](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2135-L2139) |
| C-10 | `Model.findOne(conditions, projection, options)` — no callback at 0–2 | `User.findOne({}, {}, (err, doc) => {})` | throws `Model.findOne() no longer accepts a callback` | [model.js#L2263-L2267](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2263-L2267) |
| C-11 | `Model.findById(id, projection, options)` — no callback at 0–2 | `User.findById(id, projection, cb)` | throws `Model.findById() no longer accepts a callback` | [model.js#L2225-L2229](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2225-L2229) |
| C-12 | `Model.countDocuments(conditions, options)` — no callback at 0–2 | `User.countDocuments({}, (err, n) => {})` | throws `Model.countDocuments() no longer accepts a callback` | [model.js#L2326-L2330](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330) |
| C-13 | `Model.distinct(field, conditions, options)` — no callback at 0–2 | `User.distinct('email', {}, cb)` | throws `Model.distinct() no longer accepts a callback` | [model.js#L2356-L2360](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2356-L2360) |
| C-14 | `Model.exists(filter, options)` — callback only at index 2 | `User.exists({}, {}, cb)` | throws `Model.exists() no longer accepts a callback`; at index 1 the call fails with `MongooseError: Options must be an object, got "() => {}"` | [model.js#L956-L960](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L956-L960) |
| C-15 | `Model.updateOne`/`updateMany` delegate through `_update` without a callback guard | `User.updateOne({}, { $set: { a: 1 } }, cb)` | rejects: an unhandled `MongooseError: Query.prototype.exec() no longer accepts a callback`, which ends the Node.js process by default | [model.js#L4267-L4283](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L4267-L4283), [query.js#L4824-L4827](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4824-L4827) |
| C-16 | `Model.findOneAndUpdate(conditions, update, options)` — no callback at 0–3 | `User.findOneAndUpdate({}, {}, {}, cb)` | throws `Model.findOneAndUpdate() no longer accepts a callback` | [model.js#L2489-L2493](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2489-L2493) |
| C-17 | `Model.findOneAndReplace(filter, replacement, options)` — no callback at 0–3 | `User.findOneAndReplace({}, {}, {}, cb)` | throws `Model.findOneAndReplace() no longer accepts a callback` | [model.js#L2702-L2708](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2702-L2708) |
| C-18 | `Model.create(doc, options)` — no callback at 1–2 | `User.create({ email }, {}, cb)` | rejects `Model.create() no longer accepts a callback` | [model.js#L2751-L2755](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2751-L2755) |
| C-19 | `Model.insertMany(arr, options)` — no callback at 1–2 | `User.insertMany([{ email }], {}, cb)` | rejects `Model.insertMany() no longer accepts a callback` | [model.js#L3091-L3094](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L3091-L3094) |
| C-20 | `Model.bulkWrite(ops, options)` — no callback at 1–2 | `User.bulkWrite(ops, {}, cb)` | rejects `Model.bulkWrite() no longer accepts a callback` | [model.js#L3489-L3492](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L3489-L3492) |
| C-21 | `Model.aggregate(pipeline, options)` — callback only at index 1–2 | `User.aggregate([], cb)` | throws `Model.aggregate() no longer accepts a callback` | [model.js#L4330-L4334](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L4330-L4334) |
| C-22 | Document and index helpers reject callbacks the same way | `doc.save(cb)`, `Model.init(cb)`, `Model.syncIndexes(cb)` | throws `<Api>() no longer accepts a callback` (guards at `save` index 0–1, `init` index 0, `syncIndexes`/`createCollection`/`listIndexes`/`ensureIndexes`/`createIndexes` index 0–1) | [model.js#L646-L649](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L646-L649) |

## C. Removed APIs (5)

| ID | Contract | Code pattern | Failure | Pinned source |
| --- | --- | --- | --- | --- |
| C-23 | `remove()` was removed from models and documents | `doc.remove()` / `User.remove({})` | throws `TypeError: … is not a function` | [migrating_to_7.md#L52-L54](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_7.md#L52-L54) |
| C-24 | `findOneAndRemove()` and `findByIdAndRemove()` were removed | `User.findByIdAndRemove(id)` | throws `TypeError: … is not a function` | [migrating_to_8.md#L84-L92](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_8.md#L84-L92) |
| C-25 | `count()` was removed | `User.count({})` | throws `TypeError: … is not a function` | [migrating_to_8.md#L93-L95](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_8.md#L93-L95) |
| C-26 | `promiseOrCallback` helper was removed | `const { promiseOrCallback } = require('mongoose')` | silent: the import is `undefined`, calling it throws `TypeError: promiseOrCallback is not a function` | [migrating_to_9.md#L240-L248](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L240-L248) |
| C-27 | `SchemaType#caster` / `casterConstructor` were removed | `schema.path('arr').caster` | silent: property is `undefined`; use `embeddedSchemaType` / `Constructor` | [migrating_to_9.md#L335-L358](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L335-L358) |

## D. Options, middleware and validation (4)

| ID | Contract | Code pattern | Failure | Pinned source |
| --- | --- | --- | --- | --- |
| C-28 | Update pipelines (array update) require `updatePipeline` | `User.updateOne({}, [{ $set: { a: 1 } }])` | throws MongooseError "Cannot pass an array to query updates unless the `updatePipeline` option is set."; enabled per query with `{ updatePipeline: true }` or globally with `mongoose.set('updatePipeline', true)` | [query.js#L3605-L3612](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L3605-L3612) |
| C-29 | Pre middleware receives no `next()`; `isAsync` middleware with `(next, done)` is unsupported | `schema.pre('save', function (next) { next(); })` | breaking: the save rejects with `TypeError: next is not a function`; return a promise or use an `async` hook | [migrating_to_9.md#L21-L44](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L21-L44) |
| C-30 | `validateSync()` is deprecated and skips middleware and async validators | `doc.validateSync()` | silent: prints a deprecation warning and skips validate middleware and async validators | [document.js#L3492-L3498](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/document.js#L3492-L3498) |
| C-31 | `sanitizeFilter` wraps nested operators in `$eq` and rejects top-level `$` keys that are not trusted | `User.find({ pwd: { $ne: null } }).setOptions({ sanitizeFilter: true })` | rejects `CastError: Cast to string failed for value "{ '$ne': null }"` unless the object is wrapped in `mongoose.trusted()`; a top-level key such as `$where` gives `MongooseError: $where is not allowed with sanitizeFilter` | [sanitizeFilter.js#L8-L38](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/helpers/query/sanitizeFilter.js#L8-L38) |

## E. Typing, IDs and packaging (3)

| ID | Contract | Code pattern | Failure | Pinned source |
| --- | --- | --- | --- | --- |
| C-32 | `isValidObjectId()` returns `false` for numbers and numeric ids no longer construct | `mongoose.isValidObjectId(6)` / `new mongoose.Types.ObjectId(6)` | silent (`false`); the constructor throws from the BSON `ObjectId` | [index.test.js#L893-L900](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/test/index.test.js#L893-L900), [mongoose.js#L1126-L1129](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L1126-L1129) |
| C-33 | TypeScript: `FilterQuery` → `QueryFilter`, `create()`/`insertOne()` lost their generic, `Document.id` is typed | `TestModel.create<MyType>({ ... })` | breaking at compile time (TS error) | [migrating_to_9.md#L380-L440](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L380-L440) |
| C-34 | Node.js runtime floor | `engines.node: ">=18"` in the consumer manifest | breaking at install/runtime: Mongoose 9 requires Node.js 20.19.0+ | [package.json#L121-L123](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) |

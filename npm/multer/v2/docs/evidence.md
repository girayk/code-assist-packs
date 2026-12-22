# Release evidence for multer 2.5.0

The npm release 2.5.0 is pinned to commit `2c380d06cdaacc68bbef8b36244493a3d33d6b88`, which is the prefix of every GitHub permalink below. `package.json` at that commit declares version 2.5.0 and `engines.node` `">= 10.16.0"`.

Multer validates its options at construction time (`multer(opts)` and `new Multer(opts)`), which is what makes the rules below blocking: each one pairs the throw site with the upstream test that asserts the same error. "Reproduced" means that the failure was run with the real package.

| Rule | Blocking | Detail |
| --- | --- | --- |
| MULTER-001 | no | [`package.json`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) declares `engines.node: ">= 10.16.0"`, matching the 2.0.0 changelog entry "The minimum supported Node version is now 10.16.0". Manifest-declared runtime requirement. |
| MULTER-002 | yes, reproduced | [`multer()`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) returns `new Multer({})` for `undefined`, constructs for any non-null object, and otherwise throws `TypeError('Expected object for argument options')`. An array is such an object, so `multer([])` works and is not reported. [`test/error-handling.js`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/test/error-handling.js#L650-L664) asserts the throw for `null` and `'invalid'`. |
| MULTER-003 | yes, reproduced | [`Multer`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) throws `TypeError('Expected streamHandler to be a function')` when `streamHandler !== undefined` and is not a function, so `null` throws as well. [`test/stream-handler.js`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/test/stream-handler.js#L127-L131) asserts the throw for a string. |
| MULTER-004..007 | yes, reproduced | [`validateLimits`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) throws `TypeError('Expected limits.<key> to be a non-negative integer or Infinity')` for any limit value that is neither a non-negative integer nor `Infinity`. [`test/error-handling.js`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/test/error-handling.js#L618-L639) asserts the throw for `fileSize: 1024.5`, `parts: 2.5`, `files: -1` and `fields: '3'`, and [`test/error-handling.js`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/test/error-handling.js#L641-L648) asserts that integers, `Infinity` and unset limits do not throw. |
| MULTER-008 | no (advisory) | [`Multer`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) only calls `validateLimits` when `limits` is truthy and not a function. A non-empty string therefore throws `TypeError` for its first character, but a number, `true` or `[]` has no keys: Multer accepts it and sets no limit. The rule stays advisory because these values run. |
| MULTER-009 | no (advisory) | [`Multer`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) stores `options.fileFilter \|\| allowAll` without validating it, so a truthy non-function fails at request time rather than at construction. A falsy value (including `null`) silently falls back to accept-all - which is why the check allows `null`. No upstream rejection exists, so the rule is advisory. |

## Synthetic examples

Every snippet imports the default export from `multer`. The manifest case edits `package.json` `engines.node`.

| API | Violation | Valid neighbor | Unresolved |
| --- | --- | --- | --- |
| manifest `engines.node` | `">=10 <10.16"` | `">=18"` | a range semver cannot parse |
| `multer(options)` | `multer(null)`, `multer("invalid")` | `multer()`, `multer({})`, `multer([])`, `multer({ dest: "uploads/" })` | `multer(loadOptions())` |
| `streamHandler` | `multer({ streamHandler: "nope" })`, `multer({ streamHandler: null })` | `multer({ streamHandler: (req, busboy) => busboy.end() })` | `multer({ streamHandler: handlerVar })` |
| `limits.*` | `{ limits: { fileSize: 1024.5 } }`, `{ limits: { parts: 2.5 } }`, `{ limits: { files: -1 } }`, `{ limits: { fields: "3" } }` | `{ limits: { fileSize: 1024 } }`, `{ limits: { fields: 0 } }`, `{ limits: { parts: Infinity } }` (unresolved, not flagged) | `{ limits: { fileSize: maxSize } }` |
| `limits` type | `multer({ limits: "1000" })`, `multer({ limits: 42 })` | `multer({ limits: { fileSize: 10 } })`, `multer({ limits: (req) => ({ fileSize: 10 }) })`, `multer({ limits: null })` | `multer({ limits: sharedLimits })` |
| `fileFilter` | `multer({ fileFilter: "allow all" })` | `multer({ fileFilter: (req, file, cb) => cb(null, true) })`, `multer({ fileFilter: null })` | `multer({ fileFilter: filterVar })` |

All of the above were executed against the real engine: 31 smoke cases covering every rule with a violating call, a valid neighbour and the unresolved `Infinity` boundary.

## Pack shape decisions

- **No `rawSql`, `entities`, `http`, `features`, `scope`, `participants`, `files`.** Multer is a middleware factory that validates its own options; it declares no SQL, entity or route projection.
- **No `manifest.packages`.** The pack pins a single dependency.
- **Two check selectors on the same factory.** `checks` entries share an `enabled` flag, so an unresolved check disables the ones after it. The middleware checks (`streamHandler`, `fileFilter`) and the limits checks therefore live in separate selectors, and `limits.fileSize` - the value most often written as a variable or `Infinity` - is evaluated last in its selector.
- **`Infinity` is deliberately not treated as a violation.** The upstream suite accepts `limits: { fileSize: Infinity }` and `{ parts: Infinity }`; the engine cannot resolve the `Infinity` identifier, so those calls surface as unresolved rather than clean.

## Deferred and limits

| Candidate | Remaining work |
| --- | --- |
| `multer({ storage, dest })` — `dest` silently ignored | [`index.js`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L83-L89) prefers `storage` over `dest`. An `exclusiveKeys` check would need both values statically known; with the idiomatic `storage: multer.diskStorage({ ... })` the storage value is a call, so the check reported every such call as unresolved and disabled the remaining checks. The rule was dropped rather than shipped as noise; the behaviour is recorded in the SDK contracts. |
| `upload.single()` without a field name | A missing `name` makes every file fail with `LIMIT_UNEXPECTED_FILE`. The engine has no origin for the object returned by `multer()`, so `upload.single(...)` is never matched. |
| `limits.fieldSize`, `fieldNameSize`, `headerPairs`, `fieldNestingDepth`, `fieldArrayIndexLimit` | `validateLimits` validates every key, but the upstream test only asserts `fileSize`, `parts`, `files` and `fields`. The other five throw the same `TypeError` for `1.5` (reproduced); there is no rule for them yet. |
| `limits` as a function returning bad values | The function form is not checked at construction ([`index.js`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L91)); the returned object is checked with `validateLimits` for every request and an error goes to `next(err)` ([`lib/make-middleware.js`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/make-middleware.js#L85-L95)). |
| DiskStorage option types | `destination`, `filename` and `flush` are never validated: a non-function `filename` fails at request time. No upstream rejection exists. |

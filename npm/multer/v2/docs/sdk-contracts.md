# Multer 2.5.0 SDK & runtime contracts (32 contracts)

An **engine-independent** inventory of the runtime contracts `multer` 2.5.0 enforces,
independent of what the deterministic engine can express today. Every row carries a real
code pattern, the failure it produces, and a permalink pinned to `expressjs/multer` commit
`2c380d06cdaacc68bbef8b36244493a3d33d6b88`.

**Failure vocabulary**

| Term | Meaning |
| --- | --- |
| `throws` | synchronous exception while the middleware or storage is being constructed |
| `next(err)` | the error reaches the Express error handler, as a `MulterError` when a code is named |
| `silent` | no error; a limit, file or option is ignored |
| `insecure` | no error; client-supplied data is trusted or persisted |

**Total: 32 contracts** — 9 construction, 7 field strategies, 5 error surface, 7 storage, 4
documented 2.4/2.5 boundaries.

## Construction

| # | Contract | Pattern | Failure | Evidence |
| --- | --- | --- | --- | --- |
| 1 | `multer()` with no arguments is valid | `multer()` | `silent`; MemoryStorage is used | [index.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L239) |
| 2 | A non-object options argument throws | `multer(null)`, `multer("invalid")` | `throws` `TypeError: Expected object for argument options` | [index.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L241-L246), [test/error-handling.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/test/error-handling.js#L650-L664) |
| 3 | Storage resolution order is `storage`, then `dest`, then memory | `multer({ dest: "uploads/" })` | `silent`; `dest` is wrapped in `diskStorage({ destination: dest })` | [index.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L82-L89) |
| 4 | `dest` is ignored when `storage` is present | `multer({ storage, dest: "uploads/" })` | `silent` | [index.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L83-L89) |
| 5 | Limits are validated at construction | `multer({ limits: { fileSize: 1024.5 } })` | `throws` `TypeError: Expected limits.fileSize to be a non-negative integer or Infinity` | [lib/validate-limits.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L1-L12), [test/error-handling.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/test/error-handling.js#L618-L639) |
| 6 | Integers, `Infinity`, `null` and unset limits are accepted | `multer({ limits: { parts: Infinity, fileSize2: null } })` | works | [test/error-handling.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/test/error-handling.js#L641-L648) |
| 7 | `limits` may be a function of the request | `multer({ limits: (req) => ({ fileSize: req.user.maxUploadSize }) })` | works; the result is validated for every request, a wrong value goes to `next(err)` as a `TypeError`, and `undefined` means no limit | [lib/make-middleware.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/make-middleware.js#L85-L95), [README.md](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/README.md#L287-L297) |
| 8 | A non-function `streamHandler` throws | `multer({ streamHandler: "nope" })` | `throws` `TypeError: Expected streamHandler to be a function` | [index.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105), [test/stream-handler.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/test/stream-handler.js#L127-L131) |
| 9 | `fileFilter` is never validated | `multer({ fileFilter: "allow all" })` | `next(err)` `TypeError: fileFilter is not a function` when a file is sent; a falsy value falls back to allow-all | [index.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) |

## Field strategies

| # | Contract | Pattern | Failure | Evidence |
| --- | --- | --- | --- | --- |
| 10 | `.single(name)` stores one file in `req.file` | `upload.single("avatar")` | `next(err)` `LIMIT_UNEXPECTED_FILE` for a second file | [index.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L167-L169) |
| 11 | `.array(name, maxCount)` stores files in `req.files` | `upload.array("photos", 8)` | `next(err)` `LIMIT_UNEXPECTED_FILE` past `maxCount`; unbounded when `maxCount` is omitted | [index.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L179-L181) |
| 12 | `.fields([{ name, maxCount }])` keys `req.files` by field name | `upload.fields([{ name: "avatar", maxCount: 1 }])` | `next(err)` `LIMIT_UNEXPECTED_FILE` for an unknown field or an excess file | [index.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L190-L192) |
| 13 | `.none()` rejects every file | `upload.none()` | `next(err)` `LIMIT_UNEXPECTED_FILE` | [index.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L199-L201) |
| 14 | `.any()` accepts every file | `upload.any()` | `silent`; the README warns against mounting it globally | [index.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L205-L226), [README.md](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/README.md#L194-L202) |
| 15 | A missing field name rejects every file | `upload.single()` | `next(err)` `LIMIT_UNEXPECTED_FILE` for every upload | [index.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L113-L124) |
| 16 | Files skipped by `fileFilter` do not consume a `maxCount` slot | `cb(null, false)` inside `fileFilter` | `silent`; the slot is released | [index.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L126-L141), [CHANGELOG.md](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/CHANGELOG.md#L25-L25) |

## Error surface

| # | Contract | Pattern | Failure | Evidence |
| --- | --- | --- | --- | --- |
| 17 | Errors carry a `code`, not a message contract | `err.code === "LIMIT_FILE_SIZE"` | `next(err)`; the README says to check `err.code` | [lib/multer-error.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/multer-error.js#L18-L34) |
| 18 | Twelve codes are mapped | `LIMIT_PART_COUNT`, `LIMIT_FILE_SIZE`, `LIMIT_FILE_COUNT`, `LIMIT_FIELD_KEY`, `LIMIT_FIELD_VALUE`, `LIMIT_FIELD_COUNT`, `LIMIT_UNEXPECTED_FILE`, `MISSING_FIELD_NAME`, `LIMIT_FIELD_NESTING`, `LIMIT_FIELD_ARRAY_INDEX`, `STREAM_DESTROYED`, `INVALID_FIELD_NAME` | `silent`; an unmapped code gets `Unknown error: <code>` | [lib/multer-error.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/multer-error.js#L3-L16) |
| 19 | `MulterError` exposes `code`, `field` and `filename` | `err instanceof multer.MulterError` | `silent`; `filename` is client-supplied and untrusted | [lib/multer-error.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/multer-error.js#L35-L42), [README.md](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/README.md#L383-L386) |
| 20 | `LIMIT_UNEXPECTED_FILE` message changed in 2.4.0 | matching on `'Unexpected field'` | `silent`; the message is now `Unexpected file field` | [CHANGELOG.md](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/CHANGELOG.md#L26-L26) |
| 21 | DiskStorage reports `STREAM_DESTROYED` when the file stream is destroyed before the file is opened | client aborts while `destination` or `filename` is still working | `STREAM_DESTROYED` from the storage engine; a client that aborts during the upload gives `Error: Request aborted` in `next(err)` | [storage/disk.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/storage/disk.js#L71-L71) |

## Storage

| # | Contract | Pattern | Failure | Evidence |
| --- | --- | --- | --- | --- |
| 22 | DiskStorage accepts `destination`, `filename` and `flush` | `multer.diskStorage({ destination, filename, flush: true })` | `silent` | [storage/disk.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/storage/disk.js#L46-L58), [README.md](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/README.md#L228-L230) |
| 23 | A string `destination` is created recursively | `destination: "/var/app/uploads"` | works; `fs.mkdirSync(..., { recursive: true })` | [storage/disk.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/storage/disk.js#L52-L54) |
| 24 | A function `destination` must create the directory itself | `destination(req, file, cb)` | `next(err)` `ENOENT` from the write stream | [README.md](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/README.md#L237-L239) |
| 25 | The default filename is a random hex string with no extension | `multer.diskStorage({})` | `silent`; Multer never appends an extension | [storage/disk.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/storage/disk.js#L24-L28), [README.md](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/README.md#L245-L246) |
| 26 | The default destination is `os.tmpdir()` | `multer.diskStorage({})` | `silent` | [storage/disk.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/storage/disk.js#L30-L32) |
| 27 | `flush: true` fsyncs the file before the handler runs | `diskStorage({ flush: true })` | `silent`; contents only, the directory entry is not synced | [storage/disk.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/storage/disk.js#L101-L119), [README.md](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/README.md#L258-L264) |
| 28 | MemoryStorage buffers the whole file | `multer({ storage: multer.memoryStorage() })` | `silent`; `file.buffer` holds the bytes and large uploads exhaust memory | [storage/memory.js](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/storage/memory.js#L9-L24), [README.md](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/README.md#L276-L281) |

## Boundaries and 2.x changes

| # | Contract | Pattern | Failure | Evidence |
| --- | --- | --- | --- | --- |
| 29 | A `fieldSize` value equal to the limit is accepted (2.5.0) | `limits: { fieldSize: 1048576 }` with a 1048576-byte field | `silent`; `LIMIT_FIELD_VALUE` fires only when exceeded | [CHANGELOG.md](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/CHANGELOG.md#L9-L9) |
| 30 | A request with exactly `limits.parts` parts is accepted (2.4.0) | `limits: { parts: 3 }` with 3 parts | `silent`; `LIMIT_PART_COUNT` fires only when exceeded | [CHANGELOG.md](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/CHANGELOG.md#L24-L24) |
| 31 | Engine floor is Node 10.16.0 (2.0.0) | `engines.node: ">= 10.16.0"` | `silent`; older Node is unsupported | [package.json](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45), [CHANGELOG.md](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/CHANGELOG.md#L78-L78) |
| 32 | `fieldNestingDepth` and `fieldArrayIndexLimit` bound crafted field names | `limits: { fieldNestingDepth: 2, fieldArrayIndexLimit: 100 }` | `next(err)` `LIMIT_FIELD_NESTING` / `LIMIT_FIELD_ARRAY_INDEX` | [README.md](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/README.md#L313-L314), [CHANGELOG.md](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/CHANGELOG.md#L40-L40) |

# Multer

The [pack](../pack.json) pins [Multer](https://expressjs.com/en/resources/middleware/multer.html) 2.5.0 (repository commit `2c380d06cdaacc68bbef8b36244493a3d33d6b88`). It checks for a Node.js range that overlaps `engines.node: ">= 10.16.0"` (advisory), blocks the construction-time rejections Multer performs (an options argument that is no object, a non-function `streamHandler`, and non-integer `limits`), and adds twelve inline best practices for limits, storage, error handling and the file-strategy API.

Every blocking rule was reproduced with the real package and carries the upstream test that asserts the same error: `multer()` argument validation and the `limits` validators live in [`test/error-handling.js`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/test/error-handling.js#L618-L664), the `streamHandler` type check in [`test/stream-handler.js`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/test/stream-handler.js#L127-L131).

The [evidence](evidence.md) records the upstream lines, the synthetic examples and the contracts the engine cannot express. The [SDK contracts](sdk-contracts.md) inventory the runtime behaviour of 2.5.0, including parts the deterministic engine does not cover.

## Rules

| Rule | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| MULTER-001 | manifest `engines.node` | no | Consumer Node range must overlap `>=10.16.0`. |
| MULTER-002 | `argumentContract` (`anyOf`) | yes | `multer(null)` and `multer("invalid")` throw `TypeError: Expected object for argument options`; `multer()` is valid, and an array is accepted as an object. |
| MULTER-003 | `checks` (`function`) | yes | `streamHandler` must be a function; `null` throws too. |
| MULTER-004..007 | `checks` (`number`, integer, min 0) | yes | `limits.fileSize`, `limits.parts`, `limits.files` and `limits.fields` must be non-negative integers (or `Infinity`, or absent). |
| MULTER-008 | `checks` (`anyOf`) | no | `limits` must be an object or a function of the request. |
| MULTER-009 | `checks` (`function`) | no | `fileFilter` must be a function; `null` falls back to allow-all, and a wrong value fails only when a file is sent. |

`Infinity` and other non-literal limit values are reported through the engine's unresolved channel, never as violations: the upstream suite explicitly accepts `limits: { fileSize: Infinity }` and `parts: Infinity`.

## Best practices

12 inline entries (`topic: "core"`), rendered directly in the generated guide.

| Range | Subject |
| --- | --- |
| MULTER-BP-001..002 | Bounding uploads with `limits`, and which limits count per file (`fileSize`) or per request. |
| MULTER-BP-003..005 | Never mounting multer globally, treating file names as untrusted input, and branching on `MulterError.code`. |
| MULTER-BP-006..008 | Memory vs. disk storage, the `destination`/`filename` contract, and the field strategies. |
| MULTER-BP-009..012 | Integral limits and the per-request function form, `fileFilter` semantics, DiskStorage `flush`, and `streamHandler`. |

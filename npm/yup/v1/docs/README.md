# yup pack (v1)

Deterministic checks, production best practices, and an engine-independent
SDK/API contract inventory for `yup`, pinned to **yup 1.7.1** (upstream
`jquense/yup` commit `b413bf65ecdbea965a8e22060a16b5caa9b2c39b`, resolved from npm
`gitHead` and verified against GitHub).

`yup` 1.7.1 publishes no `engines` field in its `package.json`, so this pack has
no manifest compatibility rule. Every deterministic check is an argument or
configuration contract verified against the pinned `src/**` sources and run
with the published package. A rule blocks only when every reported call throws. See [evidence.md](evidence.md)
for the rule ledger, the smoke-test matrix and the engine-gap list, and
[sdk-contracts.md](sdk-contracts.md) for the full engine-independent contract
inventory.

## Deterministic rules (5: 3 blocking, 2 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| YUP-001 | call `ref(key)` argument 0 | yes | `ref()` requires a non-empty string key; a non-string or `''` throws `TypeError`. |
| YUP-002 | instance `array().of(schema)` argument 0 | yes | `array().of()` throws `` `array.of()` sub-schema must be a valid yup schema not: … `` for non-schema literals and a missing argument. |
| YUP-003 | instance `schema.test(options)` | yes | `test({ exclusive: true })` as the only argument and without `name` throws ``Exclusive tests must provide a unique `name` identifying the test``. |
| YUP-004 | instance `schema.when(keys, config)` argument 1 | no | A `when()` options object without `then` or `otherwise` throws ``either `then:` or `otherwise:` is required for `when()` conditions``. |
| YUP-005 | instance `schema.test()` argument 0 | no | A `test()` call whose first argument is missing or null throws a `TypeError` when there is no second argument. `test()` gives `` `test` is a required parameters ``, `test(undefined)` a native error. |

The complete, engine-independent inventory of 45 catalogued rows (module surface,
cast/validate options, runtime throws, conditional schemas and v1 behaviour
changes) is in [sdk-contracts.md](sdk-contracts.md), including the engine gaps
that the current AST engine cannot express without false positives.

## Best practices (18 across 4 topics)

`core` renders inline in `guides/yup.md`; the other three topics render as
`guides/yup/<topic>.md` with a compact index in the main guide (topic-split
mode). Each entry gives concrete API names, defaults, a `checklist` and a short
`example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 5 | `validate`/`validateSync`, coercion and strict mode, `abortEarly`/`inner`, unknown-key stripping, immutable schema builders. |
| schemas-and-coercion | 5 | `required`/`nullable`/`optional`/`defined`, `default()`, transforms, object composition (`shape`/`concat`/`partial`), arrays, tuples and `lazy()`. |
| async-validation-and-errors | 4 | Async `test()` and `ctx.createError`, `ValidationError` shape, `when()` conditions, `ref()` comparisons. |
| typescript-and-v1 | 4 | `InferType` and `strictNullChecks`, `reach`/`validateAt`, `setLocale` messages, the 0.x→1.0 migration audit. |

## Scope boundaries

- Form-library integration (react-hook-form, formik) belongs to those packs; this
  pack only documents yup's own API.
- Schema design choices (field naming, DTO boundaries) are covered as best
  practices, not rules.
- `StandardSchemaProps` / standard-schema interop surface is documented upstream
  and not duplicated here.

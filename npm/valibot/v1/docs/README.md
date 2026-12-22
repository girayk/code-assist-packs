# valibot v1.6.0 — code-assist pack

Pack for the tree-shakable, schema-object API of `valibot` 1.6.0 (`v.pipe(schema, ...actions)`),
pinned to `open-circle/valibot` @ `8bf78616c34fb9d2fa15eae497f4877f1af8335b`.

- **Rule ids**: `VALIBOT-001` … `VALIBOT-017` (blocking: 001–006 and 011, advisory: 007–010 and 012–017)
- **Best-practice ids**: `VALIBOT-BP-001` … `VALIBOT-BP-036`
- **Companion docs**: [evidence.md](evidence.md) (per-rule status + pinned links),
  [sdk-contracts.md](sdk-contracts.md) (60 numbered runtime contracts)

The package ships **no** `engines.node` field (`engines: null` in the registry metadata, absent from
`library/package.json`) and declares only the `"."` export, so this pack has no `manifest` block, no
engines rule and no subpath rules.

## Why 10 of the 17 rules are advisory

`library/src` throws a `ValiError` in seven places: `parse`, `parseAsync`, `assert` and the `args`/`returns`
actions. The JSON actions rethrow unknown errors. Valibot never asserts its arguments, so a wrong value fails
with a native `TypeError` or not at all. Three groups fail at the call: the removed symbols, `parse` and the
other functions that call `schema['~run']` at once (006), and `union`, `intersect` and `picklist`, which call
`options.map()` (011). These rules block. The other argument mistakes fail only when a matching input is parsed, or never, so
those rules are shipped as `advisory: true`.

## Rules

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| `VALIBOT-001` | `call` + `prohibit` | yes | `v.coerce` was removed from the export surface; use a union plus `v.toDate()` or another checked conversion in a pipe. |
| `VALIBOT-002` | `call` + `prohibit` | yes | `v.merge` was removed; spread `.entries` into `v.object({ ...A.entries, ...B.entries })`. |
| `VALIBOT-003` | `call` + `prohibit` | yes | `special` / `specialAsync` no longer exist; use `v.custom` / `v.customAsync` (schema) or `v.check` / `v.checkAsync` (action). |
| `VALIBOT-004` | `call` + `prohibit` | yes | `toCustom`, `toTrimmed`, `toTrimmedStart`, `toTrimmedEnd` are now `transform`, `trim`, `trimStart`, `trimEnd`. |
| `VALIBOT-005` | `call` + `prohibit` | yes | The synchronous `*Async` primitive schemas (`stringAsync`, `numberAsync`, `enumAsync`, …) are folded into the sync names. |
| `VALIBOT-006` | `call` + `checks` | yes | `parse`, `safeParse`, `parseAsync`, `safeParseAsync`, `assert` and `is` need a schema (an object with a `~run` function) as argument 1. |
| `VALIBOT-007` | `call` + `checks` | no | `pipe(schema, ...items)` requires a schema as its first argument. |
| `VALIBOT-008` | `call` + `argumentContract` | no | Every `pipe` item after the schema must be a schema/action object; `null`, strings, numbers and arrays are rejected, an omitted item list is fine. |
| `VALIBOT-009` | `call` + `argumentContract` | no | `regex(requirement)` takes a `RegExp`, not a pattern string (no string overload in 1.6.0). |
| `VALIBOT-010` | `call` + `argumentContract` | no | The length/byte/size/count actions (`minLength`, `maxLength`, `length`, `minBytes`, `maxBytes`, `bytes`, `minEntries`, `maxEntries`, `entries`, `minGraphemes`, `maxGraphemes`, `graphemes`, `minCodePoints`, `maxCodePoints`, `codePoints`, `minSize`, `maxSize`, `size`) require a numeric first argument. |
| `VALIBOT-011` | `call` + `argumentContract` | yes | `union`, `unionAsync`, `intersect`, `intersectAsync` and `picklist` require an options array; a string, number, `null` or missing argument throws. An empty array and an object literal are not reported. |
| `VALIBOT-012` | `call` + `argumentContract` | no | `enum_` (also exported as `enum`) requires a plain object (TS enum / const object). The types reject an array, although the runtime reads its values. |
| `VALIBOT-013` | `call` + `argumentContract` | no | `transform` and `check` require a callback as their first argument. |
| `VALIBOT-014` | `call` + `requireAwait` | no | `parseAsync` and `safeParseAsync` return promises; a bare call statement discards the result. |
| `VALIBOT-015` | `call` + `checks` | no | Wrapper and collection factories (`array`, `set`, `record`, `map`, `optional`, `exactOptional`, `nullable`, `nullish`, `nonOptional`, … and their `*Async` twins) require a schema (an object with a `~run` function) as argument 1. |
| `VALIBOT-016` | `call` + `argumentContract` | no | The object family (`object`, `looseObject`, `strictObject`, `objectWithRest` and `*Async`) requires a plain entries object; an array literal is reported because its index keys become the object keys. |
| `VALIBOT-017` | `call` + `checks` | no | `parser`, `safeParser`, `partial`, `required`, `omit`, `pick`, `keyof`, `unwrap`, `cache`, `config`, `fallback` and `get*` need a schema as argument 1. |

All selectors target `from: "valibot"` (the only published entry point), so `import { parse } from 'valibot'`,
`import * as v from 'valibot'; v.parse(...)` and aliased imports all resolve to the same site origin.

## Best practices

36 entries across the seven required topics, `core` first.

| Topic | Entries | Focus |
| --- | --- | --- |
| `core` | 5 | Boundary parsing, entry-point choice, module-scope schemas, inferred types, the v1 mental model |
| `schemas-and-primitives` | 5 | Object variants, optionality wrappers, `record` vs `object`, closed value sets, `unknown`/`any`/`never` |
| `pipelines-and-actions` | 6 | `pipe` anatomy, ordering, `check`/`partialCheck`/`forward`, `regex` flags, structured issues, metadata |
| `transformations-and-async` | 5 | `transform` as a pipe item, minimal async trees, awaiting async parse, `brand`/`flavor`, defaults and `fallback` |
| `error-formatting-and-i18n` | 5 | `flatten`/`summarize`, `issue.path`/`getDotPath`, message precedence, `lang` + `@valibot/i18n`, stable assertions |
| `bundle-size-and-tree-shaking` | 5 | Root-entry imports, `is()` guards, `abortEarly`/`abortPipeEarly`, per-feature schema placement vs. shared registries, keeping async out of shared code |
| `v1-migration` | 5 | Array-of-actions → `pipe`, `coerce` replacement, `rest` argument replacement, `merge`/`*Async` removal, `flatten`/`brand`/`transform` updates |

Every entry carries `source` (plus optional `sources`) as either an archived `https://valibot.dev/...`
guide/API page (`.md` suffix preserved) or a pinned GitHub blob permalink.

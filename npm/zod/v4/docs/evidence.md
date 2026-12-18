# Release evidence for 4.6.7

| Rule | Status | Detail |
| --- | --- | --- |
| ZOD-001, ZOD-002, ZOD-003, ZOD-004, ZOD-005, ZOD-006 | Hold | The [public TypeScript signature](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) takes a key schema and a value schema. The implementation also accepts the single-argument JavaScript shorthand. The [upstream compatibility test](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/tests/record.test.ts#L791-L811) asserts the default string key, numeric value parsing and successful JSON Schema conversion. The advisory recommends the typed two-schema form. |
| ZOD-007, ZOD-008, ZOD-009, ZOD-010, ZOD-011, ZOD-012 | Hold | The [public codec constructor](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2581-L2595) supplies the options' two handlers to the codec. The [upstream round-trip assertions](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/tests/codec.test.ts#L125-L139) check a decoded number and an encoded string with both handlers configured. A matching upstream rejection assertion for incomplete options remains to be established. |

## Synthetic examples

Run each cell with its row's import at module level. Use the following shared setup for either entry point. The declared functions stand in for values supplied at runtime.

The isolated npm release probe accepts both record forms. The static evaluator detects a missing value argument, and the result for supplied Zod factory values remains unknown. The codec examples with two inline handlers pass the static check. In the release probe, a codec with only `decode` decoded successfully and raised `TypeError` when asked to encode.

```ts
import { string, number } from 'zod'

const input = string()
const output = number()
const both = { decode: (value: string) => Number(value), encode: (value: number) => String(value) }

declare function loadValueSchema(): typeof output
declare function loadHandlers(): typeof both
```

The bare factory and the namespace import share a resolved origin. For its namespace example, use the same arguments with the `z.` qualifier.

| Import | Rule | Advisory finding | Valid neighbor | Unresolved |
| --- | --- | --- | --- | --- |
| `import { z } from 'zod'` | ZOD-001 | `z.record(output)` | `z.record(input, output)` | `z.record(input, loadValueSchema())` |
| `import { record } from 'zod'` or `import * as z from 'zod'` | ZOD-002 | `record(output)` | `record(input, output)` | `record(input, loadValueSchema())` |
| `import z from 'zod'` | ZOD-003 | `z.record(output)` | `z.record(input, output)` | `z.record(input, loadValueSchema())` |
| `import { z } from 'zod/v4'` | ZOD-004 | `z.record(output)` | `z.record(input, output)` | `z.record(input, loadValueSchema())` |
| `import { record } from 'zod/v4'` or `import * as z from 'zod/v4'` | ZOD-005 | `record(output)` | `record(input, output)` | `record(input, loadValueSchema())` |
| `import z from 'zod/v4'` | ZOD-006 | `z.record(output)` | `z.record(input, output)` | `z.record(input, loadValueSchema())` |
| `import { z } from 'zod'` | ZOD-007 | `z.codec(input, output, {})` | `z.codec(input, output, both)` | `z.codec(input, output, loadHandlers())` |
| `import { codec } from 'zod'` or `import * as z from 'zod'` | ZOD-008 | `codec(input, output, {})` | `codec(input, output, both)` | `codec(input, output, loadHandlers())` |
| `import z from 'zod'` | ZOD-009 | `z.codec(input, output, {})` | `z.codec(input, output, both)` | `z.codec(input, output, loadHandlers())` |
| `import { z } from 'zod/v4'` | ZOD-010 | `z.codec(input, output, {})` | `z.codec(input, output, both)` | `z.codec(input, output, loadHandlers())` |
| `import { codec } from 'zod/v4'` or `import * as z from 'zod/v4'` | ZOD-011 | `codec(input, output, {})` | `codec(input, output, both)` | `codec(input, output, loadHandlers())` |
| `import z from 'zod/v4'` | ZOD-012 | `z.codec(input, output, {})` | `z.codec(input, output, both)` | `z.codec(input, output, loadHandlers())` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Schema shapes and format metadata | Resolve object fields, refinements, transforms, and schema factories across aliases for use as observations. |
| Asynchronous parsing | Follow a resolved schema's refinements and transforms through wrappers to its parsing call. See the [async refinement requirement](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/api.mdx#L2615-L2629) and [async transform requirement](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/api.mdx#L3120-L3123). |
| Discriminated unions | Resolve each member and its effective discriminator values. The [upstream assertions](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/tests/discriminated-unions.test.ts#L911-L923) reject duplicate values in parsing and encoding. |
| JSON Schema conversion | Resolve input schema kinds and converter options before judging representability. See the [unsupported schema assertions](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/tests/to-json-schema.test.ts#L327-L340). |
| Dialects and typed applicability | Track the consumer's TypeScript mode for typed recommendations and verify the public APIs for Zod Mini and other entry points before extending the checks. |

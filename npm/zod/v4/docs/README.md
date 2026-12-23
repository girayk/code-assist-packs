# Zod

The [pack](../pack.json) pins [Zod](https://registry.npmjs.org/zod/4.6.7) at its [release commit](https://github.com/colinhacks/zod/commit/b500a2ee95134f81d74da7911d7378dd2853d042). It groups named, namespace, and default forms of each check under one rule ID per import entry point, `zod` or `zod/v4`.

The pack detects removed factory and constructor APIs and advises on schema arguments, transform callbacks, typed object and collection options, and the still-supported record shorthand. See the [release evidence, examples, and remaining work](evidence.md).

## Best practices

54 entries across 8 topics, ordered `core` first. The guide renderer prints the six `core`
invariants inline and splits the remaining seven topics into per-topic guides.

| Topic | Entries | Range |
| --- | --- | --- |
| `core` | 6 | ZOD-BP-001 – ZOD-BP-006 |
| `parsing-and-errors` | 7 | ZOD-BP-007 – ZOD-BP-013 |
| `objects-and-strictness` | 7 | ZOD-BP-014 – ZOD-BP-020 |
| `transforms-and-coercion` | 7 | ZOD-BP-021 – ZOD-BP-027 |
| `unions-and-recursion` | 6 | ZOD-BP-028 – ZOD-BP-033 |
| `type-inference` | 7 | ZOD-BP-034 – ZOD-BP-040 |
| `v4-migration` | 7 | ZOD-BP-041 – ZOD-BP-047 |
| `performance-and-mini` | 7 | ZOD-BP-048 – ZOD-BP-054 |
| **total** | **54** | ZOD-BP-001 – ZOD-BP-054 |

New deterministic rules (identical across both the `zod` and `zod/v4` entry points):

| ID | Requirement |
| --- | --- |
| ZOD-055 | `z.string()` has no `ip()` or `cidr()` method in Zod 4; use `ipv4()`/`ipv6()` and `cidrv4()`/`cidrv6()` (or the top-level factories). |
| ZOD-056 | Schema factories must not be given the dropped Zod 3 params `errorMap`, `invalid_type_error` or `required_error`; use `error`. |
| ZOD-057 | Object schemas have no `.nonstrict()` or `.deepPartial()` method in Zod 4; use `z.object(A.shape)` and `z.deepPartial(A)`. |
| ZOD-058 | `pick()`, `omit()`, `partial()`, `exactPartial()` and `merge()` throw on an object schema with `refine()` or `superRefine()`. Select from the plain object and refine the result. |

See the [SDK and API contract inventory](sdk-contracts.md) for the full list of v4 contracts, option
conflicts, removed APIs and the contracts deferred because of current engine gaps.

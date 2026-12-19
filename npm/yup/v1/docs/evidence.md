# Release evidence for 1.7.1

The pinned repository checkout is `jquense/yup` @
`b413bf65ecdbea965a8e22060a16b5caa9b2c39b` (npm `yup@1.7.1`, resolved from npm
`gitHead`). The published manifest declares no `engines` field and no `exports`
map ([package.json#L3-L8](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/package.json#L3-L8)), so no manifest rule exists. All paths below are
relative to the repository root.

| Rule | Status | Evidence |
| --- | --- | --- |
| YUP-001 | Document (advisory) | `new Reference(key)` throws `TypeError('ref must be a string, got: ' + key)` for a non-string key ([src/Reference.ts#L33-L34](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/Reference.ts#L33-L34)) and `TypeError('ref must be a non-empty string')` for `''` ([src/Reference.ts#L38-L38](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/Reference.ts#L38-L38)). No upstream test asserts either message, so the rule is advisory: argument 0 with `nonEmptyString`, which flags `''` and definite non-string literals while leaving identifiers unresolved. |
| YUP-002 | Document (advisory) | `ArraySchema.of()` throws `TypeError('`array.of()` sub-schema must be a valid yup schema not: ' + printValue(schema))` when `isSchema(schema)` is false ([src/array.ts#L193-L198](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/array.ts#L193-L198)). No paired upstream test exists (searches for `sub-schema` find nothing), so the rule is advisory: argument 0 with `plainObject`. Object literals pass the test (the runtime would reject them), identifiers stay unresolved, and literal strings, numbers, booleans, arrays and null are reported. |
| YUP-003 | Test (blocking) | After resolving the overloads, `test()` throws `TypeError('Exclusive tests must provide a unique `name` identifying the test')` when `opts.exclusive` is truthy and `opts.name` is falsy ([src/schema.ts#L790-L796](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L790-L796)). The paired upstream test asserts that `mixed().test({ message: 'invalid', exclusive: true, test: noop })` throws ([test/mixed.ts#L434-L438](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/test/mixed.ts#L434-L438)). The `checks` entry requires `name` (`expect: "present"`) only when `exclusive` is truthy and `objectOnly` keeps the positional overloads (`test(name, fn)`, `test(name, message, fn)`) valid. |
| YUP-004 | Document (advisory) | `Condition.fromOptions()` throws `TypeError('either `then:` or `otherwise:` is required for `when()` conditions')` when the config has neither branch ([src/Condition.ts#L30-L34](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/Condition.ts#L30-L34)). No paired upstream test exists, so the rule is advisory: argument 1 with `expect: "atLeastOnePresent"` over `then`/`otherwise` and `objectOnly`, which leaves the function form `when(keys, ([values], schema) => …)` untouched. |
| YUP-005 | Document (advisory) | `test()` throws `TypeError('`test` is a required parameters')` when the resolved `opts.test` is not a function ([src/schema.ts#L782-L784](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L782-L784)); a zero-argument call resolves no test function at all. No paired upstream test exists, so the rule is advisory: argument 0 with `expect: "present"`, which only fires on the empty call. |

### Scope and examples

Every rule was smoke-tested against the real `analyze()` engine with a violating
fixture, valid neighbours and an unresolved/edge fixture (5 rules × 4-6 cases =
25 fixtures, all matching the expected rule set):

| Rule | Invalid input | Valid neighbours | Unresolved / edge input |
| --- | --- | --- | --- |
| YUP-001 | `yup.ref('')`; `yup.ref(123)` | `yup.ref('other')`; `ref('a.b')` | `yup.ref(key)` |
| YUP-002 | `array().of('nope')`; `array().of()`; `array().of(null)` | `array().of(yup.string())`; `array().of(SomeSchema)` | `array().of({})` (no finding; runtime would throw), `array().of(schema)` |
| YUP-003 | `string().test({ test: (v) => true, exclusive: true })`; the same inside `object({ a: … })` with named imports | `test({ name: 'x', test: fn, exclusive: true })`; `test({ test: fn })`; `test('name', 'msg', fn)` | `test({ test: fn, exclusive: flag })` |
| YUP-004 | `string().when('a', { is: true })` | `when('a', { is: true, then: fn })`; `when('a', { is: true, otherwise: fn })`; function form | `string().when('a', cfg)` |
| YUP-005 | `string().test()` | `test((v) => true)`; `test({ name: 'x', test: fn })`; `object({ a: string().required() })` | `test(readValue())` |

## Engine gaps (contracts verified but not expressible without false positives)

| Contract | Why the current engine cannot check it | Pinned source |
| --- | --- | --- |
| `number().round(method)` restricted values | The method is normalised with `method?.toLowerCase()` before the check, so `round('CEIL')` is valid and a case-sensitive `oneOf` would false-positive on uppercase literals. Paired test exists (`test/number.ts#L37-L40`) and the contract is catalogued as row 18. | [src/number.ts#L138-L148](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/number.ts#L138-L148) |
| `date().min()/max()` argument must be castable to a Date | Strings such as `'2020-01-01'` are valid while `'hello'` throws; the decision depends on `new Date(value)` at runtime, not on the literal's type. | [src/date.ts#L62-L72](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/date.ts#L62-L72) |
| `string().concat(otherSchema)` rejects different schema types | Requires knowing the type of the argument expression (a call such as `object()`), which no argument test resolves. | [src/schema.ts#L280-L291](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L280-L291) |
| `lazy(builder)` must return a schema | The check inspects the builder's return value at runtime (`Lazy.resolve`), which is not a static argument shape. | [src/Lazy.ts#L87-L88](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/Lazy.ts#L87-L88) |
| `oneOf`/`notOneOf` non-array argument | The failure is a native `forEach is not a function` with no message contract; the `array` test would need `allowMissing`/`allowNull` tuning for every overload of the method and no paired upstream test asserts it. | [src/schema.ts#L864-L900](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L864-L900) |
| Cyclic `when()` dependencies | Detected by the topological sort over the whole shape ([src/util/sortFields.ts#L34-L34](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/util/sortFields.ts#L34-L34)); requires cross-field graph analysis rather than a selector. | [src/util/sortFields.ts#L28-L35](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/util/sortFields.ts#L28-L35) |
| `addMethod(schemaType, name, fn)` argument guards | `addMethod` is called with a class/constructor value rather than a literal shape; `mixed` and `Schema` are identifiers, so no argument test can distinguish valid from invalid without resolving the import. | [src/index.ts#L54-L64](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/index.ts#L54-L64) |
| `strict()` builder default mismatch | Source default is `true` while the README documents `enabled = false`; the option-level contract is documented (YUP-BP-002) rather than guessed into a rule. | [src/schema.ts#L688-L690](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L688-L690) |
| `nullable(message)` documented signature | Source `nullable()` takes no message argument; the README still documents `nullable(message?)`. Not a throw, documented as a doc gap. | [src/schema.ts#L723-L725](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L723-L725) |

## Skipped (runtime-only / silent / doc-only)

- `schema.cast()` result assertions depend on the value under cast, not on syntax ([src/schema.ts#L390-L407](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L390-L407)).
- Async tests behind `validateSync()` depend on the test body, not on the call shape.
- `setLocale` accepts any object; unknown type keys fail with a native `TypeError` only when the locale object is created with `Object.create(null)` ([src/locale.ts#L166-L166](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/locale.ts#L166-L166)).
- `reach()` path failures depend on the schema graph and the path string's content, not on its type.
- `object().shape({ a: 'not a schema' })` has no guard at construction time and fails later during validation; not a throw contract.

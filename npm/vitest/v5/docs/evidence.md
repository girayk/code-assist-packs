# Release evidence for 5.1.2

| Rule | Status | Detail |
| --- | --- | --- |
| VITEST-001 | Document | `spyOn` asserts that the first argument is defined before reading any property. The release test asserts the exact rejection message for both `undefined` and `null`. Primitives are also rejected, but the presence check only flags the verified nullish cases. [Source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) and [upstream assertion](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/test/unit/test/mocking/vi-spyOn.test.ts#L811-L818). |
| VITEST-002 | Document | Each lifecycle hook asserts that its callback is a function. The e2e suite runs fixture files that pass a string to each hook and snapshots the exact `TypeError` messages. [Source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203), [assertion runner](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/test/e2e/test/fails.test.ts#L10-L32), [snapshot](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/test/e2e/test/__snapshots__/fails.test.ts.snap#L31-L37) and [fixture](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/test/e2e/fixtures/fails/hooks-fail-beforeEach.test.ts#L1-L7). |
| VITEST-003 | Hold | `vi.hoisted` asserts the factory type and then calls it. The release tests only exercise successful factories, so the contract stays advisory. [Source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) and [upstream usage](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/test/unit/test/mocking/hoisted.test.ts#L7-L26). |
| VITEST-004 | Hold | `vi.mock`, `vi.unmock`, `vi.doMock` and `vi.doUnmock` throw a `TypeError` when the path is not a string, which includes a missing argument. The hoister rewrites `import()` expressions to string paths before runtime, so the presence check never flags that documented form. No release test asserts the rejection, so the contract stays advisory. [Source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) and [upstream usage](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/test/unit/test/do-mock.test.ts#L7-L15). |
| VITEST-005 | Document | The migration guide states that `bench` is no longer a top-level import and that `bench.skip`, `bench.only` and `bench.todo` are removed. The published main entry exports none of them. [Source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270) and [export surface](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/public/index.ts#L67-L77). |
| VITEST-006 | Document | The migration guide removes `test.sequential`, `describe.sequential` and the `sequential` option. The published chainable keys for tests are `concurrent`, `skip`, `only`, `todo`, `fails` and for suites `concurrent`, `shuffle`, `skip`, `only`, `todo`; `it` aliases `test` and `describe` aliases `suite`. [Source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L380-L400), [test chain](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/suite.ts#L951-L953) and [suite chain](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/suite.ts#L728-L731). |
| VITEST-007 | Document | The package declares `engines.node` as `^22.12.0 || ^24.0.0 || >=26.0.0`; the manifest rule compares the consumer declaration with that range. [Source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116). |

## Additional upstream evidence

- [Public export surface](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/public/index.ts#L67-L77): the entry exports the lifecycle hooks and the `describe`, `it`, `suite`, `test` collectors.
- [Type assertion helper](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/utils/src/helpers.ts#L38-L44) produces the `TypeError` messages asserted by the hook snapshots.
- [Package identity](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L1-L6) matches the pinned release.

## Synthetic examples

The [pack selectors](../pack.json) use the named public imports. Each row gives an invalid input, a valid neighbor, and an unresolved input. `input()` represents an opaque value; `worker` is a plain object with a method.

| API | Rule | Invalid | Valid | Unresolved |
| --- | --- | --- | --- | --- |
| `vi.spyOn` | VITEST-001 | `vi.spyOn(null, 'run')` | `vi.spyOn(worker, 'run')` | `vi.spyOn(input() ? worker : undefined, 'run')` |
| `beforeEach` | VITEST-002 | `beforeEach('fail')` | `beforeEach(() => {})` | `beforeEach(input())` |
| `vi.hoisted` | VITEST-003 | `vi.hoisted(null)` | `vi.hoisted(() => ({ value: 1 }))` | `vi.hoisted(input())` |
| `vi.mock` | VITEST-004 | `vi.mock()` | `vi.mock('./module')` | `vi.mock(input() ? './module' : undefined)` |
| `bench` | VITEST-005 | `bench('sort', () => {})` | `test('sort', () => {})` | `input()('sort', () => {})` |
| `test.sequential` | VITEST-006 | `test.sequential('a', () => {})` | `test('a', { concurrent: false }, () => {})` | `input().sequential('a', () => {})` |

## Deferred

| Candidate | Reason |
| --- | --- |
| `describe` / `it` / `test` / `suite` names | The collector coerces any name with `String(name)` and treats a name-only call as a todo, so empty or non-string names are not rejected. [Implementation](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/suite.ts#L957-L959). |
| `expect` | The assertion factory accepts any actual value; there is no static argument contract. |
| `vi.stubEnv` / `vi.stubGlobal` | Both accept any key, and `vi.stubEnv(name, undefined)` is a documented deletion form, so presence or string contracts would reject valid calls. |
| `vi.importActual` / `vi.importMock` | The wrappers forward the path without a type assertion; rejection happens later in module resolution and is not verified for this release. |
| `vitest/config` helpers | `defineConfig` and `defineProject` return their input unchanged and accept objects, functions and promises; `mergeConfig` is a re-export of Vite's helper, whose contract belongs to the Vite pack. |
| Removed deprecated entrypoints | The migration guide removes entries such as `vitest/suite` and `vitest/runners`, but the current selectors prohibit named calls, not whole-module imports. |
| `aroundAll` / `aroundEach` callbacks | The same type assertion applies, but no rejection fixture ships for these newer hooks; add them with the hook rule once an upstream assertion exists. |
# Release evidence for 5.1.2

| Rule | Status | Detail |
| --- | --- | --- |
| VITEST-001 | Document | `spyOn` asserts that the first argument is defined before reading any property. The release test asserts the exact rejection message for both `undefined` and `null`. Primitives are also rejected, but the presence check only flags the verified nullish cases. [Source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) and [upstream assertion](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/test/unit/test/mocking/vi-spyOn.test.ts#L811-L818). |
| VITEST-002 | Document | Each lifecycle hook asserts that its callback is a function. The e2e suite runs fixture files that pass a string to each hook and snapshots the exact `TypeError` messages. [Source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203), [assertion runner](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/test/e2e/test/fails.test.ts#L10-L32), [snapshot](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/test/e2e/test/__snapshots__/fails.test.ts.snap#L31-L37) and [fixture](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/test/e2e/fixtures/fails/hooks-fail-beforeEach.test.ts#L1-L7). |
| VITEST-003 | Blocking | `vi.hoisted` asserts the factory type and then calls it. The release tests only exercise successful factories, so the failure was run with the published release. [Source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) and [upstream usage](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/test/unit/test/mocking/hoisted.test.ts#L7-L26). |
| VITEST-004 | Blocking | `vi.mock`, `vi.unmock`, `vi.doMock` and `vi.doUnmock` throw a `TypeError` when the path is not a string, which includes a missing argument. The hoister rewrites `import()` expressions to string paths before runtime, so the presence check never flags that documented form. No release test asserts the rejection, so the failure was run with the published release. [Source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) and [upstream usage](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/test/unit/test/do-mock.test.ts#L7-L15). |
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

## Best-practice evidence basis

The 54 best practices (`VITEST-BP-001`…`VITEST-BP-054`) were read from the documentation that ships
inside the pinned commit `a718e12109d7b98bac10c9f376dfeb6fe1ec309f` (tag `v5.1.2`), not from a newer
docs site:

- [Guide](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/index.md) pages for projects, parallelism, test environments, mocking, snapshots, coverage, reporters and the CLI: [projects](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/projects.md), [parallelism](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/parallelism.md), [mocking](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/mocking.md), [modules](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/mocking/modules.md), [timers](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/mocking/timers.md), [browser mode](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/browser/index.md).
- [Config reference](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/config/pool.md) for the defaults quoted in the pool, isolation, fake timer, snapshot, coverage and reporter practices (`pool`, `maxWorkers`, `fileParallelism`, `isolate`, `maxConcurrency`, `vmMemoryLimit`, `clearMocks`, `restoreMocks`, `unstubEnvs`, `fakeTimers`, `update`, `changed`, `allowOnly`, `expect`, `resolveSnapshotPath`, `coverage`).
- [API reference](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/api/vi.md) for the `vi.*` contracts (`useFakeTimers`, `setTimerTickMode`, `setSystemTime`, `hoisted`, `waitFor`, `waitUntil`, `when`, `clearAllMocks`/`restoreAllMocks`) plus [expect](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/api/expect.md) and [mock](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/api/mock.md).
- [Migration guide](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md) for every v5 default change, removal and error message used by the `v5-upgrades` topic.
- [Browser API](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/api/browser/assertions.md) and the browser context for `expect.element`, strict locators and `toMatchTextContent`.

## Added rules (this pass)

| Rule | Status | Evidence |
| --- | --- | --- |
| VITEST-008 | Document | `vi.useFakeTimers()` forwards both `toFake` and `toNotFake` to the fake-timer install when both are supplied, which throws `[TypeError: config.toFake and config.toNotFake cannot be used together]`. The check is an `exclusiveKeys` predicate on the options argument, so a call that passes only one of them, or an unresolved options object, produces no finding. [Source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193), [upstream assertion](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/test/unit/test/fixtures/timers.suite.ts#L216-L235) and [API note](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/api/vi.md#L1230). |
| VITEST-009 | Document | The v5 exports map no longer contains `./coverage`, `./reporters`, `./environments`, `./snapshot`, `./runners`, `./suite`, `./mocker` or `./internal/module-runner`, so an import of those subpaths fails to resolve. The selector prohibits whole-module imports of the eight specifiers; the replacement entry points (`vitest/node`, `vitest/runtime`, `vitest`, the `@vitest/mocker` package) are not matched. [Source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L33-L97) and [removal note](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L634-L645). |
| VITEST-010 | Blocking | `setTimerTickMode()` handles `manual`, `nextTimerAsync` and `interval` and throws `Invalid tick mode: <value>` for anything else, so the first argument is checked with a `oneOf` argument contract. No rejection test ships for this helper, so the row cites the implementation and the API signature instead of a fixture; a non-literal argument is left unresolved and produces no finding. [Source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L246-L258) and [API signature](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/api/vi.md#L1240-L1242). Reproduced with the published release. |

## Deferred contract candidates

| Candidate | Reason |
| --- | --- |
| `vi.mock` / `vi.unmock` / `vi.hoisted` nested outside the module top level | v5 throws (`… was defined outside of the module's top level scope`), but a selector matches a call site, not the lexical scope around it; no engine predicate tests that the enclosing function is the module body. Documented in the `v5-upgrades` and `mocking-and-spies` topics and in the contract inventory. [Source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/mocker/src/node/hoistMocks.ts#L550-L575). |
| `vi.useFakeTimers({ toFake: ['nextTick'] })` inside `node:child_process` | The guard is pool-dependent, so a file-level rule would false-positive on `--pool=threads`, where mocking `nextTick` is supported. [Source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L497-L508). |
| `vi.setTimerTickMode()` without fake timers | The mode check only runs after the fake-timer installation check, which throws a different error first; a rule keyed on the mode value alone would describe the wrong failure. |
| `expect.soft`, `expect.poll` matcher support, unawaited asynchronous assertions | The first two depend on the matcher actually chained on the assertion object, and the third depends on the expression statement's context; none is an argument contract on an imported call. Documented as practices `VITEST-BP-023`, `VITEST-BP-037` and `VITEST-BP-002`. |
| Duplicate project names and root-only options in project configs | Both are properties of the resolved `test.projects` graph rather than of a single call site; the engine has no cross-entry uniqueness rule for config arrays. Documented in `VITEST-BP-007` and `VITEST-BP-008`. |
| `browser.api` deprecation and the `.vitest/` artifact move | Deprecations that only log a warning and default-path changes fall outside the throw/removed/validated-conflict set, and the config call has no indexed owner in this pack. |
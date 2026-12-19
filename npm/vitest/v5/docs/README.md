# Vitest

The [pack](../pack.json) pins [Vitest](https://registry.npmjs.org/vitest/5.1.2) using the release tag and the [source commit](https://github.com/vitest-dev/vitest/commit/a718e12109d7b98bac10c9f376dfeb6fe1ec309f).

The checks cover the `vi.spyOn` target, lifecycle hook callbacks, the `vi.hoisted` factory, module-mocking path arguments, and the v5 removals of the top-level `bench` API and the `sequential` chains. A manifest rule compares the consumer Node.js engine range with the declared support. See the [release evidence, synthetic examples, and deferred contracts](evidence.md).

## Best practices

54 entries (`VITEST-BP-001`…`VITEST-BP-054`) across 8 topics, rendered by the guide renderer; `core` is always inline.

| Topic | Entries | Range |
| --- | --- | --- |
| core | 6 | VITEST-BP-001…VITEST-BP-006 |
| config-and-environments | 7 | VITEST-BP-007…VITEST-BP-013 |
| mocking-and-spies | 8 | VITEST-BP-014…VITEST-BP-021 |
| async-and-timers | 6 | VITEST-BP-022…VITEST-BP-027 |
| isolation-and-pools | 6 | VITEST-BP-028…VITEST-BP-033 |
| snapshots-and-assertions | 6 | VITEST-BP-034…VITEST-BP-039 |
| coverage-and-ci | 8 | VITEST-BP-040…VITEST-BP-047 |
| v5-upgrades | 7 | VITEST-BP-048…VITEST-BP-054 |

### Added rules

| ID | Requirement |
| --- | --- |
| VITEST-008 | `vi.useFakeTimers()` accepts `toFake` or `toNotFake`, never both; passing both throws `TypeError: config.toFake and config.toNotFake cannot be used together`. |
| VITEST-009 | The `vitest/coverage`, `vitest/reporters`, `vitest/environments`, `vitest/snapshot`, `vitest/runners`, `vitest/suite`, `vitest/mocker` and `vitest/internal/module-runner` entrypoints were removed in v5 and cannot be imported. |
| VITEST-010 | `vi.setTimerTickMode()` accepts only `manual`, `nextTimerAsync` or `interval`; any other value throws `Invalid tick mode: <value>`. |

The contract inventory for these and the deferred upstream contracts lives in [sdk-contracts.md](sdk-contracts.md).
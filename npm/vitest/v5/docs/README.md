# Vitest

The [pack](../pack.json) pins [Vitest](https://registry.npmjs.org/vitest/5.1.2) using the release tag and the [source commit](https://github.com/vitest-dev/vitest/commit/a718e12109d7b98bac10c9f376dfeb6fe1ec309f).

The checks cover the `vi.spyOn` target, lifecycle hook callbacks, the `vi.hoisted` factory, module-mocking path arguments, and the v5 removals of the top-level `bench` API and the `sequential` chains. A manifest rule compares the consumer Node.js engine range with the declared support. See the [release evidence, synthetic examples, and deferred contracts](evidence.md).
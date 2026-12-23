# nest-testing evidence

Pinned release: `@nestjs/testing` `12.7.2` (`@nestjs/nest` tag `v12.7.2`).

## Rules

| Rule | Decision | Upstream source | Counterexample |
| --- | --- | --- | --- |
| `NEST-TEST-001` | Reproduced (blocking) | [abstract-instance-resolver.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | `compile()` then `get(SCOPED_PROVIDER)` cannot resolve a request-scoped provider; use `resolve`. Checked at the top level and inside `describe`, `it`, `test`, `beforeEach` and `beforeAll`. Skipped tests, test options, early returns and mocked modules stay unreported. |
| `NEST-TEST-002` | Reproduced (blocking) | [test.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | `Test.createTestingModule()` passes `undefined` to `Module()`, which reads `Object.keys(metadata)`. |

Both rules were also run with 12.6.3 and are listed in the [12.6.3 pin](../releases/12.6.3.json).

## Deferred

- **Returned-object method calls are not followed.** `overrideProvider(token).useFactory(options)` reads `options.factory` ([testing-module.builder.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/testing-module.builder.ts#L164-L167)); the engine does not track the `OverrideBy` object returned by `overrideProvider`. Impact: medium. Smallest primitive: a result-type member selector.

# nest-testing evidence

Pinned release: `@nestjs/testing` `12.7.2` (`@nestjs/nest` tag `v12.7.2`).

## Rules

| Rule | Upstream source | Counterexample |
| --- | --- | --- |
| `NEST-TEST-001` | [testing-module.builder.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/testing-module.builder.ts#L92-L183) | `compile()` then `get(SCOPED_PROVIDER)` cannot resolve a request-scoped provider; use `resolve`. Checked at the top level and inside `describe`, `it`, `test`, `beforeEach` and `beforeAll`. Skipped tests, test options, early returns and mocked modules stay unreported. |
| `NEST-TEST-002` | [test.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | `Test.createTestingModule()` passes `undefined` to `Module()`, which reads `Object.keys(metadata)`. |

## Deferred

- **Returned-object method calls are not followed.** `overrideProvider(token).useFactory(options)` reads `options.factory` ([testing-module.builder.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/testing-module.builder.ts#L164-L167)); the engine does not track the `OverrideBy` object returned by `overrideProvider`. Impact: medium. Smallest primitive: a result-type member selector.

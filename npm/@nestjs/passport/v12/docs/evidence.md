# nest-passport evidence

Pinned release: `@nestjs/passport` `12.0.2` (commit `4740e76`).

## Rules

| Rule | Decision | Upstream source | Counterexample |
| --- | --- | --- | --- |
| `NEST-PASSPORT-001` | Reproduced (blocking) | [passport.strategy.ts](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | `PassportStrategy()` has no strategy to extend. |
| `NEST-PASSPORT-002` | Reproduced (blocking) | [passport.module.ts](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport.module.ts#L22-L29) | `PassportModule.registerAsync()` reads `options.imports` of `undefined`. |

Both rules block: the call throws a `TypeError`, reproduced with the pinned release.

## Deferred

- **Abstract members are not checked.** `PassportSerializer` subclasses must implement `serializeUser` and `deserializeUser` ([passport.serializer.ts](https://github.com/nestjs/passport/blob/4740e765685085ca35ed9b0f34dda6429b3992cf/lib/passport/passport.serializer.ts#L6-L8)), and the mixin requires `validate`. The engine cannot require inherited abstract members. Impact: medium. Smallest primitive: an abstract-member contract on `extends`.
- **Union argument is not expressible.** The third `PassportStrategy` argument is `true | number` ([passport.strategy.ts](https://github.com/nestjs/passport/blob/4740e765685085ca35ed9b0f34dda6429b3992cf/lib/passport/passport.strategy.ts#L71-L71)); a non-numeric string reaches `Object.defineProperty(callback, 'length', ...)` and throws. Impact: medium. Smallest primitive: a literal-set (`oneOf`) argument test.

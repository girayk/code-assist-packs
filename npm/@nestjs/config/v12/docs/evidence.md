# nest-config evidence (`@nestjs/config` 12.1.1)

Pinned upstream: `nestjs/config` at `1800f52c537aa74c7c3ae1fd5b32dce88aed2152`.

| ID | API | kind | mode | why |
| --- | --- | --- | --- | --- |
| NEST-CONFIG-001 | `ConfigModule.forRoot` | exclusiveTruthy (`validate`, `validationSchema`) | blocking | `prepareEnv` throws when both are set; covered by the e2e validate-function spec. |
| NEST-CONFIG-002 | `ConfigModule.forFeature` arg 0 | present | advisory | `forFeature` passes the factory to `createConfigProvider`, which reads `factory.KEY` without a guard; a missing factory throws a TypeError ([config.module.ts L167-L170](https://github.com/nestjs/config/blob/1800f52c537aa74c7c3ae1fd5b32dce88aed2152/lib/config.module.ts#L167-L170), [create-config-factory.util.ts L10-L18](https://github.com/nestjs/config/blob/1800f52c537aa74c7c3ae1fd5b32dce88aed2152/lib/utils/create-config-factory.util.ts#L10-L18)). |
| NEST-CONFIG-003 | `registerAs` arg 1 | present | advisory | `registerAs` calls `Object.defineProperty` on the factory, which throws a TypeError for a missing factory ([register-as.util.ts L28-L45](https://github.com/nestjs/config/blob/1800f52c537aa74c7c3ae1fd5b32dce88aed2152/lib/utils/register-as.util.ts#L28-L45)). |

## Deferred

- `ConfigService.setEnvFilePaths` / `ConfigService.setParser` deprecations (`@deprecated` JSDoc in `lib/config.service.ts` L328-L348). These would be advisory. A `member` selector with `prohibit` did not fire on injected `ConfigService` instances (`this.config.setParser(...)`) in a smoke test. The schema does not allow `prohibit` on `instance` selectors. The rule cannot be expressed exactly, so it is deferred.
- `ConfigService.getOrThrow`: throws only when the resolved value is undefined at runtime (L284-L288). That depends on runtime configuration, not on a static argument shape.
- `ConfigService.get`: has no argument guards.
- `ConfigService.set`: throws only when variable expansion grows past a size limit, which is a runtime-data condition.
- `ConfigModule.forRoot` options: defaults to `{}`, so a missing argument is valid. Validation errors (L353-L380) depend on environment contents.
- `registerAs` token type: `string | symbol` is a type-level constraint only, with no runtime guard, and `getConfigToken` accepts any value.
- `forFeature` / `registerAs` non-function factories: no explicit type guard (a non-function only fails later at provider instantiation), so `function` checks are skipped.

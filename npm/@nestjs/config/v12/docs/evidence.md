# nest-config evidence (`@nestjs/config` 12.1.1)

Pinned upstream: `nestjs/config` at `0b7e9b25c2993547c8c8276d18af6976980455c7` (published
release `12.1.1`). Every link below is either a pinned `blob/<sha>/...#Lx-Ly` permalink or the
archived official documentation section `https://docs.nestjs.com/llms-full.txt#configuration`.
Status meanings:

- **Block** — allowed to fail a build: a `prohibit` on a symbol proven absent, the manifest
  `engines.node` match, or a runtime `throw` with a paired upstream test.
- **Document** — a real contract that is not provable under the blocking bar; shipped as
  `advisory`.
- **Hold** — contract known but deliberately not encoded as a rule (reason given).

The three selectors this pack already shipped (NEST-CONFIG-001 … 003) are preserved
byte-identically, including their original permalinks, which point at the earlier upstream
release `1800f52c537aa74c7c3ae1fd5b32dce88aed2152`. Where the pinned checkout moved, the
equivalent pinned locations are given below. No `manifest` rule is added: the archive reports
`"engines": null` for this release.

## Rule rows

| Rule | Status | Why | Source / test |
| --- | --- | --- | --- |
| NEST-CONFIG-001 | Block (c), preserved | `ConfigModule.forRoot` must not receive both `validate` and `validationSchema`. In the earlier release the combination threw from `prepareEnv` (the preserved permalink and the `validate-function` spec). In the pinned release the same condition is an `if` / `else if` pair, so the schema is silently ignored — the premise (pick one) is unchanged. | [config.module.ts#L214-L223](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/config.module.ts#L214-L223); test [validate-function.spec.ts#L12-L33](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/tests/e2e/validate-function.spec.ts#L12-L33) |
| NEST-CONFIG-002 | Document (advisory), preserved | `forFeature` passes its argument to `createConfigProvider`, which reads `factory.KEY` without a guard, so a missing factory throws a `TypeError`. | [config.module.ts#L118-L121](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/config.module.ts#L118-L121), [create-config-factory.util.ts#L10-L18](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/utils/create-config-factory.util.ts#L10-L18) |
| NEST-CONFIG-003 | Document (advisory), preserved | `registerAs` calls `Object.defineProperty` on the factory, which throws a `TypeError` for a missing factory. | [register-as.util.ts#L28-L51](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/utils/register-as.util.ts#L28-L51) |
| NEST-CONFIG-004 | Document (advisory), new | `loadEnv()` runs `options.validate(config)` whenever `validate` is truthy, so a truthy non-function throws a `TypeError` while the application bootstraps. No upstream test asserts that exact condition, so it does not meet the blocking bar. | [config.module.ts#L214-L223](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/config.module.ts#L214-L223), [config-module-options.interface.ts#L41-L51](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/interfaces/config-module-options.interface.ts#L41-L51) |
| NEST-CONFIG-005 | Document (advisory), new | `validationSchema` is consumed as a Standard Schema: `validateWithStandardSchema` calls `schema['~standard'].validate(...)`, so a schema object without `~standard` (a plain map, a Joi schema older than 18) throws a `TypeError`. Upstream tests only exercise real library schemas, so it stays advisory. | [validate-with-schema.util.ts#L35-L43](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/utils/validate-with-schema.util.ts#L35-L43), [config.module.ts#L217-L227](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/config.module.ts#L217-L227) |

## NEST-CONFIG-004 — `validate` must be a function when truthy

- **Shape**: `kind: "call"`, `names: ["ConfigModule.forRoot"]`, `checks[0]`: `argument: 0`,
  `fields: ["validate"]`, `expect: "function"`, `allowMissing: true`,
  `when: { field: "validate", truthy: true }`.
- **Grounding**: `if (options.validate) { validatedEnvConfig = await options.validate(config); }`
  ([config.module.ts#L214-L216](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/config.module.ts#L214-L216));
  the option type is
  [`validate?: (config) => Record | Promise<Record>`](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/interfaces/config-module-options.interface.ts#L41-L51).
- **Why `when.truthy` (not `present`)**: upstream only branches on truthiness. A falsy `validate`
  is ignored, so `validate: false` or `validate: undefined` must not report.
- **Why zero false positives**: an omitted option makes the check inactive; a function
  declaration, function expression or arrow function resolves to a closure and passes; a spread in
  the options object, an imported identifier or a function call leaves the value unknown, and
  unknown never becomes a finding.
- **Known reach**: the engine evaluates `checks` only at statically evaluable call sites (variable
  initializer, return statement, assignment). `ConfigModule.forRoot({...})` written inline inside
  `@Module({ imports: [...] })` reports the value as unknown rather than as a finding — quieter,
  never wrong.
- **Smoke** (16-case authoring suite, `cases.json`):
  `validate: { PORT: 'number' }` fires NEST-CONFIG-004; a `validate` function declaration and a
  no-argument `forRoot()` stay empty; `forRoot(buildOptions())` and `{ ...shared }` report unknown
  with no finding.

## NEST-CONFIG-005 — `validationSchema` must carry `~standard`

- **Shape**: `kind: "call"`, `names: ["ConfigModule.forRoot"]`, `checks[0]`: `argument: 0`,
  `fields: ["validationSchema.~standard"]`, `expect: "present"`,
  `when: { field: "validationSchema", truthy: true }`.
- **Grounding**: `const result = await schema['~standard'].validate(config, ...)`
  ([validate-with-schema.util.ts#L35-L43](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/utils/validate-with-schema.util.ts#L35-L43)),
  reached from
  [config.module.ts#L217-L227](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/config.module.ts#L217-L227);
  the option is typed `StandardSchemaV1`
  ([config-module-options.interface.ts#L72-L76](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/interfaces/config-module-options.interface.ts#L72-L76)).
  The documentation records the same requirement for Joi ("Joi v18 or later, which implements the
  Standard Schema specification") and for Zod/Valibot/ArkType.
- **Why zero false positives**: only an inline object literal assigned to `validationSchema` is
  inspected, and only for the presence of the `~standard` key. A library schema
  (`z.object(...)`, `Joi.object(...)`) is a call expression and stays unknown; a schema bound to an
  imported constant stays unknown; an object literal that does carry `~standard` passes.
- **Smoke**: an inline `{ PORT: { type: 'number' } }` schema fires NEST-CONFIG-005; `z.object(...)`,
  a hand-written `{ '~standard': {...} }` object and a helper-call schema stay empty, the last one
  reporting unknown.

## Held contracts (deliberately not encoded as rules)

| Contract | Status | Why it is held | Evidence |
| --- | --- | --- | --- |
| `ConfigService.getOrThrow` throws `TypeError: Configuration key "<path>" does not exist` | Hold | Depends on whether the key resolves at runtime, not on the argument shape. Covered by `NEST-CONFIG-BP-006`. | [config.service.ts#L250-L266](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/config.service.ts#L250-L266) |
| `ConfigService.set` throws past 128 KiB after re-expanding referencing variables | Hold | Runtime data condition (`Environment variable "<key>" is too long after variable expansion`). | [config.service.ts#L25](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/config.service.ts#L25), [config.service.ts#L424-L464](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/config.service.ts#L424-L464) |
| `ConfigService.setEnvFilePaths` / `setParser` are deprecated | Hold | A `member` selector with `prohibit` did not fire on an injected `ConfigService` (`this.config.setParser(...)`), and the schema does not allow `prohibit` on `instance` selectors. | [config.service.ts#L301-L320](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/config.service.ts#L301-L320) |
| `ConfigService.get(path, { infer: true })` treats an object with extra keys as a default value | Hold | Needs a rule on the second argument's key count; the pack ships it as `NEST-CONFIG-BP-005`. | [config.service.ts#L376-L380](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/config.service.ts#L376-L380) |
| Validation failures depend on environment contents | Hold | `Config validation error: …` fires from data, not from source shape. | [config.module.ts#L217-L227](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/config.module.ts#L217-L227) |
| `forFeature` / `registerAs` non-function factories | Hold | No runtime guard: a non-function factory only fails later at provider instantiation. Only the missing-argument case is proven (NEST-CONFIG-002/003). | [create-config-factory.util.ts#L10-L18](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/utils/create-config-factory.util.ts#L10-L18) |
| `registerAs` token type (`string \| symbol`) | Hold | Type-level constraint only; `getConfigToken` accepts any value. | [get-config-token.util.ts#L4-L6](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/utils/get-config-token.util.ts#L4-L6) |
| `ConditionalModule.registerWhen` condition must be a string or a function | Hold | Provable only for a literal non-string non-function, never measured against the engine, so no rule is shipped. Documented in `NEST-CONFIG-BP-024`. | [conditional.module.ts#L34-L38](https://github.com/nestjs/config/blob/0b7e9b25c2993547c8c8276d18af6976980455c7/lib/conditional.module.ts#L34-L38) |

## Deferred / deliberately omitted

The brief allows at most two new selector rules for this pack, and both slots went to
NEST-CONFIG-004 and NEST-CONFIG-005. The option-type checks below were prototyped against the real
engine during authoring (fixtures under `src/` in an authoring case set) so the measured behaviour is
recorded here for a future revision:

| Candidate | Measured behaviour | Decision |
| --- | --- | --- |
| `load: "array"` on `forRoot` arg 0 | `load: () => ({ port: 1 })`, `load: configFactory` (parameter) and `load: sharedConfigs` (imported constant) all resolve to unknown — no finding. The common mistake (`load: configFn`) is therefore never reported, so the rule would be inert. | Omitted (ineffective, not a false-positive risk). Contract documented as row 26 of [`sdk-contracts.md`](sdk-contracts.md). |
| `envFilePath`: `anyOf` (`nonEmptyString`, `array`) + `itemExpect` (`nonEmptyString`) | `envFilePath: envPaths` (identifier) unknown; a single string and an array of strings pass. Only a literal number/object would fire, which is rare. | Omitted (low value). Documented as row 4 of [`sdk-contracts.md`](sdk-contracts.md). |
| `ignoreEnvFile`: `boolean` | `ignoreEnvFile: 'true'` fires; an identifier stays unknown (zero false positives). | Deferred (rule budget used). Documented as row 10. |
| `expandVariables`: `anyOf` (`boolean`, `plainObject`) | `expandVariables: 'true'` fires; an options object and a boolean pass; an identifier stays unknown. | Deferred (rule budget used). Documented as row 11. |
| `parser`: `function` with `when.present` | `parser: 'dotenv'` fires; `parser: JSON.parse` passes; identifiers stay unknown. | Deferred (rule budget used). Documented as row 9. |
| `validationOptions`: `plainObject` | `validationOptions: 'strict'` fires; an object literal passes; identifiers stay unknown. | Deferred (rule budget used). Documented as row 22. |
| `validatePredefined` / `override` / `cache` / `isGlobal`: `boolean` | Same shape as `ignoreEnvFile`; not separately measured. | Omitted (rule budget used, and these are pure type contracts). |
| `ConfigService.getOrThrow` argument presence | Instance-member resolution on an injected `ConfigService` could not be proven in smoke, the same limitation that already blocks the deprecation rule. | Deferred. |
| `ConfigModule.forRoot` argument must be a plain object | `argumentContract` with `plainObject` is expressible, but a bare `forRoot()` is valid (`options = {}`), and the useful field checks already cover the risky options. | Omitted. |
| `engines.node` compatibility rule | The archive manifest reports `"engines": null`, so no range exists to compare against. | Omitted (not allowed). |

## Verification summary

- `node verify.cjs` — every line for this pack prints `ok`: `parsePack ok`, `3 preserved
  selectors, 2 appended`, `62 URLs verified offline (4 pre-existing paths)`, `2 new selector rules
  (2 advisory), blocking bar checked`, `25 entries, topics {"core":6,"namespaces-and-typing":5,
  "validation-and-schemas":6,"env-files-and-caching":8}`, guide rendered with 25 best practices
  across the 4 topics, `sdk-contracts.md rows 46`, `0 leaks`.
- `node smoke.cjs cases.json` — 16 cases, **all passed**: violating, valid-neighbour and
  opaque fixtures for NEST-CONFIG-004 and NEST-CONFIG-005, regression fixtures for
  NEST-CONFIG-001, NEST-CONFIG-002 and NEST-CONFIG-003 (violating and valid each), and one full
  valid application setup.

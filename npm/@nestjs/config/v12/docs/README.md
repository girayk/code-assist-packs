# nest-config (`@nestjs/config` v12)

Deterministic rules and reviewed best practices for **`@nestjs/config@12.1.1`** (repo
`nestjs/config`, pinned checkout `0b7e9b25c2993547c8c8276d18af6976980455c7`). Everything in this
pack is derived from that pinned checkout and the archived official documentation; every citation
is a pinned `blob/<sha>/...#Lx-Ly` permalink or an archived docs URL
(`https://docs.nestjs.com/llms-full.txt#configuration`).

- Rules: **5** unique ids, prefix `NEST-CONFIG-` — **4 blocking**, **1 advisory**.
- Best practices: **25** entries, prefix `NEST-CONFIG-BP-`, across the 4 required topics.
- Engine-independent contract inventory: **46** numbered rows in [`sdk-contracts.md`](sdk-contracts.md).
- Per-rule status and justification: [`evidence.md`](evidence.md).
- The archive reports `"engines": null` for this release, so the pack declares **no** `manifest`
  compatibility rule.

## Rule table

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| NEST-CONFIG-001 | `argumentContract` `exclusiveTruthy` (`validate`, `validationSchema`) on `ConfigModule.forRoot` arg 0, inside `@Module({ imports })` | no | `validate` and `validationSchema` are alternatives; with both set, 12.1.1 calls `validate` and ignores the schema. |
| NEST-CONFIG-002 | `argumentContract` `present` on `ConfigModule.forFeature` arg 0 | yes | `forFeature` needs a config factory: it reads `factory.KEY` without a guard, so a missing factory throws a `TypeError`. |
| NEST-CONFIG-003 | `argumentContract` `present` on `registerAs` arg 1 | yes | `registerAs` defines the token, `KEY` and `asProvider()` on the factory, so a missing factory throws a `TypeError`. |
| NEST-CONFIG-004 | `argumentContract` `function` on path `validate` of `ConfigModule.forRoot` arg 0, `whenTruthy` | yes | `loadEnv()` calls `options.validate(config)` whenever `validate` is truthy, so a truthy non-function throws during bootstrap. |
| NEST-CONFIG-005 | `argumentContract` on path `validationSchema.~standard.validate` of `ConfigModule.forRoot` arg 0, `whenTruthy` | yes | `validationSchema` is read as a Standard Schema: `schema['~standard'].validate(...)` is called, so a schema without `~standard` throws during bootstrap. |

## Best-practice topics

| Topic | Entries | Focus |
| --- | --- | --- |
| `core` | 6 | One `forRoot()` in the root module with `isGlobal`, awaiting `envVariablesLoaded`, reading values through `ConfigService`, the two `ConfigService` generics, the single-key `{ infer: true }` options object, `getOrThrow()`. |
| `namespaces-and-typing` | 5 | `registerAs()` files in `load`, `@Inject(nsConfig.KEY)` with `ConfigType`, converting env strings in the factory, `asProvider()` for other modules, where a factory is merged (token vs root). |
| `validation-and-schemas` | 6 | Choosing `validate` or `validationSchema`, Standard Schema libraries, `validationOptions.libraryOptions`, keeping Joi messages redacted, the shape of a `validate` function, validation covering env variables only. |
| `env-files-and-caching` | 8 | `envFilePath` order, process.env precedence with `override` / `validatePredefined` / `skipProcessEnv`, `cache: true`, secrets and `ignoreEnvFile`, the `parser` option, `expandVariables`, `ConditionalModule.registerWhen()` gating, runtime `set()` with `changes$`. |

## Files

- [`evidence.md`](evidence.md) — one row per rule id: Block / Document / Hold, the reason, the
  pinned source plus upstream test permalinks, a section per new rule, and the deferred list.
- [`sdk-contracts.md`](sdk-contracts.md) — 46 numbered, engine-independent contract rows for
  `@nestjs/config@12.1.1` with the observation pattern that would detect each one.
- `../pack.json` — the machine-readable pack: 5 selectors and 25 best-practice entries.

## Zero-false-positive notes

- NEST-CONFIG-001 is advisory: the pinned
  `loadEnv()` keeps `validate` and `validationSchema` as an `if` / `else if` pair, so a schema
  passed next to a validator is silently ignored. Version 12.1.2
  rejects both options.
- NEST-CONFIG-004 and NEST-CONFIG-005 block. Both read the `forRoot()` options object, also
  inside `@Module({ imports })`. An unproven value — an imported identifier, a function call, a
  spread — is reported as unknown instead of as a finding.
- NEST-CONFIG-005 reads the path `validationSchema.~standard.validate` and is skipped when
  `validate` is set, so a schema built by a
  library call (`z.object(...)`, `Joi.object(...)`) or bound to a variable from another module
  stays unknown; only an inline object literal that provably lacks `~standard` is reported.
- Both rules only apply to a truthy option, as upstream does, so `ConfigModule.forRoot()` with no argument never reports.
- Options that arrive through spread (`{ ...options }`) mark the whole object opaque; every check
  in this pack stays silent on it.
- Candidates that could not be expressed with zero false positives (including the option-type
  checks measured during authoring) are listed under "Deferred / deliberately omitted" in
  [`evidence.md`](evidence.md).

## Related research notes

- [nestjs-ext-config.md](https://github.com/girayk/code-assist/blob/main/docs/research/nestjs-ext-config.md)
- [nestjs-integrations-coverage.md](https://github.com/girayk/code-assist/blob/main/docs/research/framework-inventory/nestjs-integrations-coverage.md)

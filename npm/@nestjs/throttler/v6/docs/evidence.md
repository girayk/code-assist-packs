# Evidence — `@nestjs/throttler` v6.8.0 pack

Pinned checkout: `nestjs/throttler` @ `919f9c7613d8eec5b991a1ec65630a506749d98d` (release 6.8.0). Every
link below is either a pinned `blob/<sha>/...#Lx-Ly` permalink or an archived official documentation
page ([rate-limiting.md](https://docs.nestjs.com/security/rate-limiting.md),
[llms-full.txt#rate-limiting](https://docs.nestjs.com/llms-full.txt#rate-limiting)). The two
pre-existing rule rows still reference the earlier pin `df6ae5a3c4cf495480354d677cc5a50f4bb32abd`
written by the pack's first author; they are kept verbatim. Status meanings:

- **Block** — allowed to fail a build: manifest `engines.node` match, `prohibit` on an entry point or
  symbol verified absent from the pinned package, or a runtime `throw` with a paired upstream test.
- **Document** — real contract but not provable under the blocking bar; shipped as `advisory`.
- **Hold** — contract known but deliberately not encoded as a rule (reason given).

## Rule rows

| Rule | Status | Why | Source / test |
| --- | --- | --- | --- |
| NEST-THROTTLE-001 | Block (c) | Participants `numericOptions`: the guard coerces effective `limit`/`ttl`/`blockDuration` with `toNumber` and throws `Invalid "<option>" for the "<name>" throttler: expected a number, got …` for anything that is not a number or a non-blank numeric string; the upstream spec asserts the same rejection. | [guard](https://github.com/nestjs/throttler/blob/df6ae5a3c4cf495480354d677cc5a50f4bb32abd/src/throttler.guard.ts#L328-L349), [test](https://github.com/nestjs/throttler/blob/df6ae5a3c4cf495480354d677cc5a50f4bb32abd/src/throttler.guard.spec.ts#L231-L247) |
| NEST-THROTTLE-002 | Document (advisory) | `forRootAsync` has no default for its parameter and dereferences `options.imports` immediately, so a call without an argument throws a TypeError while the module is defined. No dedicated guard and no upstream test pinning the message. | [module](https://github.com/nestjs/throttler/blob/df6ae5a3c4cf495480354d677cc5a50f4bb32abd/src/throttler.module.ts#L31-L39) |
| NEST-THROTTLE-003 | Block (a) | `package.json` declares `engines.node: "^20.19.0 \|\| ^22.12.0 \|\| >=24.0.0"`; the manifest declaration rule requires the consumer range to overlap it. | [package.json#L23-L25](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25), [CHANGELOG.md#L39-L45](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/CHANGELOG.md#L39-L45) |
| NEST-THROTTLE-004 | Document (advisory) | `createAsyncProviders`/`createAsyncOptionsProvider` build the options provider from `useFactory`, else from `useExisting`/`useClass`. With none of the three the provider is `{ provide: THROTTLER_OPTIONS, useFactory: …, inject: [options.useExisting \|\| options.useClass] }`, whose single injection token resolves to nothing, so the options token cannot be constructed at bootstrap. The failure surfaces in Nest's injector rather than as a throttler throw with an upstream rejection test, so the rule is advisory. | [throttler.module.ts#L41-L68](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68), [throttler-module-options.interface.ts#L124-L142](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler-module-options.interface.ts#L124-L142) |
| NEST-THROTTLE-005 | Document (advisory) | Since v5 `@Throttle()` takes a single object keyed by throttler name; `setThrottlerMetadata` walks it with `for...in` and reads `options[name].ttl` etc. The removed v4 two-parameter form `@Throttle(limit, ttl)` therefore iterates nothing: no metadata is defined, no error is raised, and the route silently keeps the module defaults. | [throttler.decorator.ts#L45-L60](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60), [README.md#L463-L475](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/README.md#L463-L475), [CHANGELOG.md#L146-L147](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/CHANGELOG.md#L146-L147) |
| NEST-THROTTLE-006 | Document (advisory) | `setThrottlerMetadata` reads `options[name].ttl`, `.limit`, `.blockDuration`, `.getTracker` and `.generateKey`, so a non-object entry such as `{ default: 3 }` yields no metadata and the override disappears without an error. | [throttler.decorator.ts#L25-L36](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36), [throttler.decorator.ts#L38-L44](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L38-L44) |

## NEST-THROTTLE-003 — manifest `engines.node` (blocking, bar (a))

- Declaration: `manifest.declarations[0] = { feature: "nodeEngineCompatibility", field: "engines",
  member: "node", compatibility: { range: "^20.19.0 || ^22.12.0 || >=24.0.0", rule: NEST-THROTTLE-003 } }`;
  `manifest` contains only that `declarations` array.
- Grounding: `repo/package.json` lines 23-25 declare `engines.node` with that exact range, added in
  6.6.0 ("Declare the supported Node versions in `engines`, matching the range the CI matrix tests",
  [CHANGELOG.md#L39-L45](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/CHANGELOG.md#L39-L45)).
- Behaviour: the manifest check runs for every consumer whose `package.json` declares `engines`;
  `engines.node` is compared with `semver.intersects`. A missing `engines` field or a missing
  `engines.node` makes the declaration inapplicable (no finding), and a range semver cannot parse is
  reported as unresolved rather than as a violation.
- Smoke: `engines.node: "^18.19.0"` fires NEST-THROTTLE-003; `">=22.12 <23"` is clean;
  `"current-lts"` is unresolved and reports no finding. Note that `">=18"` is *not* a violation,
  because it intersects `^20.19.0 || ^22.12.0 || >=24.0.0`.
- Adjacent non-encoded contract: the peer dependency ranges
  ([package.json#L96-L100](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L96-L100))
  are documented in `sdk-contracts.md` row 2 and `NEST-THROTTLE-BP-005`, not encoded as a rule.

## NEST-THROTTLE-004 — `forRootAsync` without a provider source (advisory)

- Selector: `{ feature: "rateLimit", kind: "call", names: ["ThrottlerModule.forRootAsync"],
  from: "@nestjs/throttler", argumentContract: { argument: 0, test: { kind: "atLeastOnePresent",
  fields: ["useFactory", "useClass", "useExisting"], allowMissing: true }, within: { decorator:
  { name: "Module", from: "@nestjs/common" }, field: "imports" } } }`.
- Grounding: [throttler.module.ts#L41-L68](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68)
  — `createAsyncProviders` returns the factory provider only when `options.useExisting || options.useFactory`,
  and `createAsyncOptionsProvider` otherwise always produces `inject: [options.useExisting || options.useClass]`.
- Zero-false-positive reasoning: `atLeastOnePresent` returns true when any of the three fields is
  present; `allowMissing: true` keeps `forRootAsync()` (no argument) on NEST-THROTTLE-002 only, so the
  two rules do not double-report. A field whose value cannot be resolved is still "present" when the
  expression is guaranteed to produce a value (a class reference, a function expression, a call), and
  an object with a spread stays unresolved instead of firing.
- Rejected alternative: `exactlyOneTruthy` / `exclusiveTruthy` were considered and rejected —
  `useFactory` together with `useClass` is redundant but not an error (`createAsyncProviders` simply
  ignores `useClass`), so those tests would overclaim.
- Smoke: `{ imports: [] }` fires NEST-THROTTLE-004; `{ useClass: ThrottlerConfigService }` is clean;
  `forRootAsync(asyncOptions)` stays unresolved.

## NEST-THROTTLE-005 — `@Throttle()` argument is not an options object (advisory)

- Selector: `{ feature: "rateLimit", kind: "decorator", names: ["Throttle"], from: "@nestjs/throttler",
  targets: ["class", "method"], argumentContract: { argument: 0, test: { kind: "plainObject",
  allowMissing: true, allowNull: true } } }`.
- Grounding: [throttler.decorator.ts#L45-L60](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60)
  and the v5 migration table in
  [README.md#L463-L475](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/README.md#L463-L475)
  (`@Throttle(10, 60)` before v5 becomes `@Throttle({ default: { limit: 10, ttl: 60000 } })`).
- Zero-false-positive reasoning: a missing argument and a `null` argument are both allowed, because
  `for...in` over `undefined`/`null` defines no metadata and throws nothing; the guard then simply
  falls back to the module values, exactly as for an empty object. Only a provably non-object
  argument (number, string, boolean, array, or a value that resolves to one of those) is reported.
- Coverage limit: an imported or computed argument stays unresolved, so `@Throttle(options)` is never
  a finding.
- Smoke: `@Throttle(3, 60000)` fires NEST-THROTTLE-005; `@Throttle({ default: { limit: 3, ttl: 60000 } })`
  is clean; `@Throttle(throttleOptions)` (imported) stays unresolved.

## NEST-THROTTLE-006 — `@Throttle({ <name>: … })` value is not an object (advisory)

- Selector: `{ feature: "rateLimit", kind: "decorator", names: ["Throttle"], from: "@nestjs/throttler",
  targets: ["class", "method"], checks: [{ argument: 0, objectOnly: true, fields: ["default"],
  expect: "plainObject", allowMissing: true }] }`.
- Grounding: [throttler.decorator.ts#L25-L36](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36)
  reads five properties off every entry, so a primitive entry produces `undefined` metadata that the
  guard then ignores ([throttler.guard.ts#L110-L152](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.guard.ts#L110-L152))
  and, for a `null` entry, a TypeError while the decorator runs.
- Zero-false-positive reasoning: `objectOnly: true` makes the check inactive for a non-object
  argument, leaving that case to NEST-THROTTLE-005 (no double reporting). `allowMissing: true` keeps
  `@Throttle({ short: { … } })` (no `default` key) clean. The check inspects only the `default` key,
  because the selector engine cannot iterate arbitrary keys of the options object — an alias such as
  `@Throttle({ short: 3 })` is therefore not detected, which is a false negative, not a false
  positive.
- Known false negative: an explicit `{ default: undefined }` would throw while the decorator runs,
  but `allowMissing` (needed for the no-`default` case) lets it pass.
- Smoke: `@Throttle({ default: 3 })` fires NEST-THROTTLE-006; `@Throttle({ short: { limit: 5, ttl: 1000 } })`
  is clean; `@Throttle({ default: shortLimit })` with an imported value stays unresolved.

## Deferred / deliberately omitted

- `ThrottlerModule.forRoot` argument shape (for example the object form without a `throttlers`
  array, which makes `onModuleInit` call `.sort()` on nothing, or the v4 object form
  `{ ttl, limit }` whose keys are silently ignored): the engine only evaluates a `checks` selector on
  call sites outside decorators, and `ThrottlerModule.forRoot(...)` inside `@Module({ imports: [...] })`
  is not such a site; `argumentContract` cannot express "array, or object with an array field" and
  `forRoot()` with no argument is valid (`options = []`). Left to `NEST-THROTTLE-BP-001` and
  `sdk-contracts.md` rows 3, 9 and 34.
- `@SkipThrottle(...)` argument shape: not encoded on purpose. The decorator defaults to
  `{ default: true }` and iterates the argument with `for...in`, so a bare literal such as
  `@SkipThrottle(true)` or `@SkipThrottle(false)` registers nothing — but the upstream README
  documents `@SkipThrottle(true)` as valid usage, so flagging it would contradict the published
  contract. Covered by `NEST-THROTTLE-BP-008`.
- `@Throttle({ <name>: … })` values for names other than `default`: not expressible with `checks`
  (no iteration over unknown keys). Documented in NEST-THROTTLE-006 above.
- `getTracker` / `generateKey` / `skipIf` non-function values: they do throw at request time
  (`getTracker(req, context)` and `generateKey(context, tracker, name)` are called unconditionally),
  but only in the object form of the module options, and the same three fields also exist per
  throttler and per route, so a single `checks` rule would need `objectOnly` plus
  `allowMissing`/`allowNull` bookkeeping for one rarely-wrong configuration; left to
  `sdk-contracts.md` rows 25-30 and `NEST-THROTTLE-BP-011`/`BP-022`.
- `ThrottlerModule.forRoot(null)`: crashes the storage provider (`options.storage`), but only
  `nonNullish` could express it and supplied-argument checks must use `present`; `forRoot()` with no
  argument is valid.
- Empty throttler list (`forRoot([])`): only a logger warning in `onModuleInit`; no test kind
  expresses "non-empty array" without flagging dynamic configurations.
- Duplicate throttler names: two entries with the same `name` share metadata keys and storage keys,
  but nothing in `onModuleInit` rejects them; no call-site rule can see the runtime list.
- `forRootAsync` with several of `useFactory`/`useClass`/`useExisting`: redundant but harmless, so no
  `exactlyOneTruthy`/`exclusiveTruthy` rule (see NEST-THROTTLE-004).
- `ipv6SubnetPrefix` outside 0-128 is clamped and a non-finite value falls back to 64 rather than
  throwing, so there is nothing to report.
- `setHeaders` / `errorMessage` with a wrong type: both are truthiness- and `typeof`-guarded and
  degrade silently; not provable as a violation.
- WebSocket/GraphQL guard wiring, `trust proxy`, and shared-storage topology: deployment facts, not
  call-site facts. Covered by `NEST-THROTTLE-BP-012`, `BP-017` and `BP-019`.
- Peer dependency ranges (`@nestjs/core`, `@nestjs/common`, `reflect-metadata`): the manifest schema
  in this pack format only declares `engines.node` compatibility; the ranges are documented in
  `sdk-contracts.md` row 2.
